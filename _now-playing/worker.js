/* Studio Lavan — what we're listening to.

   A small Cloudflare Worker between lavan.studio and Spotify. The site asks it /now; it asks Spotify what is
   playing on the studio's account (or, if nothing is, what played last) and answers with only the title, the
   artist, a link to the song and its cover. Answers are kept for 20 seconds, so Spotify is asked at most three
   times a minute however many people are on the site.

   Nothing secret lives in this file. The Spotify app's Client ID and secret are Worker secrets you add in
   Cloudflare (SPOTIFY_CLIENT_ID, SPOTIFY_CLIENT_SECRET). Your sign-in is kept in a KV store bound as LAVAN_NOW,
   after you sign in once at /login. The first Spotify account to sign in owns the connector: after that,
   only the same account can sign in again (to renew it). See README.md for the steps. */

const SITES = ['https://lavan.studio', 'https://www.lavan.studio'];   // who may read /now, plus localhost for previews
const SCOPES = 'user-read-currently-playing user-read-recently-played';
const KEEP = 20;   // seconds an answer is reused

const allowed = (origin) => !!origin && (SITES.includes(origin) || /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin));
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const page = (title, text, status = 200) => new Response(
  `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>${esc(title)}</title>`
  + `<body style="font:17px/1.5 system-ui,sans-serif;max-width:34em;margin:16vh auto;padding:0 1.2em"><h1 style="font-weight:500">${esc(title)}</h1><p>${text}</p>`,
  { status, headers: { 'content-type': 'text/html; charset=utf-8' } });

async function token(env, params) {
  const r = await fetch('https://accounts.spotify.com/api/token', {
    method: 'POST',
    headers: { authorization: 'Basic ' + btoa(`${env.SPOTIFY_CLIENT_ID}:${env.SPOTIFY_CLIENT_SECRET}`), 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams(params),
  });
  if (!r.ok) throw new Error(`Spotify token ${r.status}`);
  return r.json();
}

/* a short-lived pass for Spotify, renewed from the stored sign-in about once an hour */
async function access(env) {
  const kept = await env.LAVAN_NOW.get('access', 'json');
  if (kept && kept.expires > Date.now() + 60000) return kept.token;
  const refresh = await env.LAVAN_NOW.get('refresh');
  if (!refresh) return null;
  const t = await token(env, { grant_type: 'refresh_token', refresh_token: refresh });
  if (t.refresh_token) await env.LAVAN_NOW.put('refresh', t.refresh_token);
  await env.LAVAN_NOW.put('access', JSON.stringify({ token: t.access_token, expires: Date.now() + t.expires_in * 1000 }));
  return t.access_token;
}

/* only what the site shows: title, artist (or the podcast), link, the smallest cover */
const shape = (item, playing) => {
  if (!item) return null;
  const who = item.artists ? item.artists.map((a) => a.name).join(', ') : item.show ? item.show.name : '';
  const pics = (item.album || item).images || [];
  return { playing, title: item.name, artist: who, url: item.external_urls && item.external_urls.spotify, image: pics.length ? pics[pics.length - 1].url : null };
};

async function listening(env) {
  const pass = await access(env);
  if (!pass) return { playing: false, error: 'not connected' };
  const auth = { authorization: `Bearer ${pass}` };
  const cur = await fetch('https://api.spotify.com/v1/me/player/currently-playing?additional_types=track,episode', { headers: auth });
  if (cur.status === 200) {
    const d = await cur.json();
    if (d && d.is_playing && d.item) return shape(d.item, true);
  }
  const rec = await fetch('https://api.spotify.com/v1/me/player/recently-played?limit=1', { headers: auth });
  if (rec.ok) {
    const d = await rec.json();
    const last = d.items && d.items[0];
    if (last) return { ...shape(last.track, false), at: last.played_at };
  }
  return { playing: false };
}

export default {
  async fetch(req, env, ctx) {
    const url = new URL(req.url);
    const origin = req.headers.get('origin');

    if (url.pathname === '/now') {
      const key = new Request(`${url.origin}/now`);
      let res = await caches.default.match(key);
      if (!res) {
        let data;
        try { data = await listening(env); } catch (err) { data = { playing: false, error: 'spotify unavailable' }; }
        res = new Response(JSON.stringify(data), { headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': `public, max-age=${KEEP}` } });
        ctx.waitUntil(caches.default.put(key, res.clone()));
      }
      const out = new Response(res.body, res);
      out.headers.set('vary', 'Origin');
      if (allowed(origin)) out.headers.set('access-control-allow-origin', origin);
      return out;
    }

    if (url.pathname === '/login') {
      const state = crypto.randomUUID();
      const q = new URLSearchParams({ response_type: 'code', client_id: env.SPOTIFY_CLIENT_ID, scope: SCOPES, redirect_uri: `${url.origin}/callback`, state });
      return new Response(null, { status: 302, headers: {
        location: `https://accounts.spotify.com/authorize?${q}`,
        'set-cookie': `lavan_state=${state}; Path=/callback; HttpOnly; Secure; SameSite=Lax; Max-Age=600`,
      } });
    }

    if (url.pathname === '/callback') {
      const sent = (req.headers.get('cookie') || '').match(/(?:^|;\s*)lavan_state=([\w-]+)/);
      if (!sent || sent[1] !== url.searchParams.get('state')) return page('Try again', 'That sign-in had expired. Open <a href="/login">/login</a> again.', 400);
      if (url.searchParams.get('error')) return page('Not connected', `Spotify said: ${esc(url.searchParams.get('error'))}.`, 400);
      const t = await token(env, { grant_type: 'authorization_code', code: url.searchParams.get('code'), redirect_uri: `${url.origin}/callback` });
      const meRes = await fetch('https://api.spotify.com/v1/me', { headers: { authorization: `Bearer ${t.access_token}` } });
      if (!meRes.ok) return page('Not connected', `Spotify would not say whose account this is (${meRes.status}). If the app is in development mode, add this account under User Management in the Spotify dashboard, then try again.`, 400);
      const me = await meRes.json();
      const owner = await env.LAVAN_NOW.get('owner');
      if (owner && owner !== me.id) return page('Not connected', 'This connector already belongs to another Spotify account.', 403);
      await env.LAVAN_NOW.put('owner', me.id);
      await env.LAVAN_NOW.put('refresh', t.refresh_token);
      await env.LAVAN_NOW.put('access', JSON.stringify({ token: t.access_token, expires: Date.now() + t.expires_in * 1000 }));
      return page('Connected', `lavan.studio can now show what ${esc(me.display_name || me.id)} is listening to. Check <a href="/now">/now</a>, then close this tab.`);
    }

    return new Response('Studio Lavan: what we are listening to. Ask /now.', { status: 404, headers: { 'content-type': 'text/plain; charset=utf-8' } });
  },
};
