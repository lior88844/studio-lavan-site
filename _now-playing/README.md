# What we're listening to

The line at the top right of lavan.studio ("Listening to …", or "Last played …" when nothing is on) comes
from the studio's Spotify through `worker.js`, a small Cloudflare Worker. The website itself is static and
can't keep a Spotify sign-in, so the Worker keeps it and tells the site only the song, the artist and a link.

Free on both sides. About 15 minutes, once.

## 1. Cloudflare: make the Worker

1. Sign in at dash.cloudflare.com (a free account is enough).
2. **Workers & Pages → Create → Create Worker.** Name it `lavan-now`, then **Deploy**.
3. **Edit code**, replace everything with the contents of `worker.js`, then **Deploy**.
4. Note the Worker's address, e.g. `https://lavan-now.YOUR-NAME.workers.dev`.

## 2. Spotify: make an app

1. Sign in at developer.spotify.com/dashboard with the Spotify account whose music should show.
2. **Create app.** Name: `Studio Lavan`. Description: anything.
   Redirect URI: the Worker's address followed by `/callback`, e.g. `https://lavan-now.YOUR-NAME.workers.dev/callback`.
   Tick **Web API**, agree, **Save**.
3. In the app's **Settings** you'll find the **Client ID** and, under **View client secret**, the **Client secret**.
   You'll paste them into Cloudflare in the next step. Don't send them to anyone, including us in chat.

## 3. Cloudflare: give the Worker the keys and a place to keep the sign-in

1. In the `lavan-now` Worker: **Settings → Variables and Secrets → Add.**
   Type **Secret**, name `SPOTIFY_CLIENT_ID`, value: the Client ID. Add a second one,
   `SPOTIFY_CLIENT_SECRET`, with the Client secret. **Deploy.**
2. **Storage & Databases → KV → Create** a namespace called `lavan-now`.
3. Back in the Worker: **Settings → Bindings → Add → KV namespace.** Variable name `LAVAN_NOW`,
   namespace `lavan-now`. **Deploy.**

## 4. Connect your Spotify

1. Open `https://lavan-now.YOUR-NAME.workers.dev/login`, sign in to Spotify and agree.
   You should see **Connected**. The first Spotify account to connect owns the Worker; nobody else can take it over.
2. Open `https://lavan-now.YOUR-NAME.workers.dev/now`: it should show the song that's playing, or the last one.

## 5. Put it on the site

Set `NOW_URL` in `_build/build.py` to the Worker's address followed by `/now`, rebuild and publish.
(The address isn't secret; the keys stay in Cloudflare.)

## Good to know

- It's live: anyone on the site sees what's playing on that account, within about 20 seconds. Spotify's
  **Private session** hides it; when nothing has played for a while the site shows the last song.
- It reads only two things: what's playing now and what played last (Spotify permissions
  `user-read-currently-playing` and `user-read-recently-played`). It can't play, change or see anything else.
- If Spotify says the account isn't registered for the app, add it under **User Management** in the app's settings.
- To disconnect: delete the Worker, or remove the app's access at spotify.com/account/apps.

## Keeping it connected

Live at https://lavan-now.lavan-studio.workers.dev (Cloudflare account: Lior's own, Worker `lavan-now`).
Spotify's sign-in lasts about 180 days. When the line disappears from the site, open
https://lavan-now.lavan-studio.workers.dev/login and agree again. Chrome may warn that the address
"looks fake" because it resembles lavan.studio: it is ours, click Ignore.
