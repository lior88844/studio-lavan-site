/* Studio Lavan — behaviour. No libraries. Without this script the home page shows the work at
   full size, and project pages read top to bottom with their captions. */
(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  /* where the system asks for less motion the site holds still; add ?motion to an address to see it all move in this tab (?motion=off ends it) */
  const reduce = !doc.classList.contains('moves');
  const body = document.body;
  const isPhone = () => innerWidth <= 760;
  const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
  /* visitor counts (Umami, cookie-free): a named action, sent only when the counter is on the page */
  const track = (name, data) => { try { if (window.umami) window.umami.track(name, data); } catch (err) { /* never block the site */ } };

  /* what we're listening to, top right: from our Spotify, through the small connector in _now-playing/.
     Something playing: "Listening to", with moving bars. Otherwise the last thing played. If the connector
     can't be reached, the line simply stays hidden. Checked again every 30 seconds while the page is open. */
  const now = document.querySelector('[data-now]');
  if (now && window.fetch) {
    const what = now.querySelector('.now-what');
    const track = now.querySelector('.now-track');
    const load = () => fetch(now.dataset.now, { cache: 'no-store' }).then((r) => (r.ok ? r.json() : null)).then((d) => {
      if (!d || !d.title) { now.hidden = true; return; }
      const label = d.playing ? 'Listening to' : 'Last played';
      const text = d.artist ? `${d.title} — ${d.artist}` : d.title;
      const changed = !now.hidden && track.textContent !== text;
      what.textContent = label;
      track.textContent = text;
      now.href = d.url || 'https://open.spotify.com/';
      now.title = `${text}. Open in Spotify`;
      now.setAttribute('aria-label', `${label} on Spotify: ${d.title}${d.artist ? ` by ${d.artist}` : ''}`);
      now.classList.toggle('is-playing', !!d.playing);
      now.hidden = false;
      if (changed && !reduce && track.animate) track.animate([{ opacity: 0, transform: 'translateY(0.6em)' }, { opacity: 1, transform: 'none' }], { duration: 600, easing: 'cubic-bezier(0.22, 1, 0.36, 1)' });
    }).catch(() => {});
    let timer = 0;
    const start = () => { clearInterval(timer); load(); timer = setInterval(load, 30000); };
    document.addEventListener('visibilitychange', () => (document.hidden ? clearInterval(timer) : start()));
    start();
  }

  /* tab icon: the L draws itself (upright, then foot), holds, and starts again. Same geometry as favicon.svg,
     scaled to 64px. Without script, or with reduced motion, the still favicon.svg stays. */
  if (!reduce) {
    const c = Object.assign(document.createElement('canvas'), { width: 64, height: 64 });
    const g = c.getContext('2d');
    if (g && c.toDataURL) {
      document.querySelectorAll('link[rel~="icon"]').forEach((l) => l.remove());
      const icon = document.head.appendChild(Object.assign(document.createElement('link'), { rel: 'icon', type: 'image/png' }));
      let f = 0;
      const frame = () => {
        const k = f++ % 40; // 40 frames x 80ms: 1s to draw, 2.2s to hold
        g.clearRect(0, 0, 64, 64);
        g.fillStyle = '#111';
        g.beginPath();
        if (g.roundRect) g.roundRect(0, 0, 64, 64, 14); else g.rect(0, 0, 64, 64);
        g.fill();
        g.fillStyle = '#fff';
        g.fillRect(20, 15, 9, Math.round(34 * Math.min(k / 8, 1)));
        if (k >= 8) g.fillRect(20, 40, Math.round(23 * Math.min((k - 8) / 5, 1)), 9);
        icon.href = c.toDataURL('image/png');
      };
      frame();
      setInterval(frame, 80);
    }
  }

  const marks = document.querySelector('.marks');
  const setMarks = (w, h, x = 0, y = 0) => {
    if (!marks) return;
    marks.style.setProperty('--fw', `${Math.round(w)}px`);
    marks.style.setProperty('--fh', `${Math.round(h)}px`);
    marks.style.setProperty('--fx', `${Math.round(x)}px`);
    marks.style.setProperty('--fy', `${Math.round(y)}px`);
  };

  /* text that changes rolls: the old words lift away, the new ones rise in */
  const roll = (el, apply) => {
    if (reduce || !el.animate) { apply(); return; }
    el.getAnimations().forEach((a) => a.cancel());
    const out = el.animate([{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 -0.55em' }], { duration: 170, easing: 'ease-in', fill: 'forwards' });
    out.onfinish = () => {
      apply(); out.cancel();
      el.animate([{ opacity: 0, translate: '0 0.7em' }, { opacity: 1, translate: '0 0' }], { duration: 480, easing: EASE });
    };
  };
  const swapText = (el, text) => {
    if (!el) return;
    if ((el.dataset.to ?? el.textContent) === text) return;
    el.dataset.to = text;
    roll(el, () => { el.textContent = el.dataset.to; });
  };

  /* the wordmark's letters turn over when pointed at */
  document.querySelectorAll('.wordmark').forEach((w) => w.addEventListener('mouseenter', () => {
    if (reduce || !w.animate || !body.classList.contains('is-ready')) return;
    w.querySelectorAll('.name span').forEach((s, i) => s.animate([
      { transform: 'none' }, { transform: 'translateY(-105%)', offset: 0.45 }, { transform: 'translateY(105%)', offset: 0.4501 }, { transform: 'none' },
    ], { duration: 640, delay: i * 45, easing: 'cubic-bezier(0.65, 0, 0.35, 1)' }));
  }));

  /* leaving: everything but the wordmark and the chosen picture steps back, then the next page loads.
     Browsers with cross-document view transitions carry the wordmark and the picture across. */
  let leaving = false;
  const leave = (href, carrier) => {
    if (leaving) return;
    leaving = true;
    if (carrier && carrier.querySelector('img')) { carrier.classList.add('is-going'); body.classList.add('has-going'); }
    const m = href.match(/\/work\/([^/]+)\//);
    if (m) track('Open project', { project: m[1], from: body.classList.contains('home') ? 'home' : body.classList.contains('case') ? 'next project' : 'about' });
    body.classList.add('is-leaving');
    setTimeout(() => { location.href = href; }, reduce ? 0 : 360);
  };
  document.addEventListener('click', (e) => {
    const a = e.target.closest('a[href]');
    if (!a || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || a.target || a.hasAttribute('download')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || (url.pathname === location.pathname && url.search === location.search)) return;
    e.preventDefault();
    leave(url.href, a);
  });
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = false;
    body.classList.remove('is-leaving', 'has-going');
    document.querySelectorAll('.is-going').forEach((x) => x.classList.remove('is-going'));
  });

  /* the drawn people always move, also where the system asks for less motion (a studio decision).
     They still rest while they are off screen or the tab is in the background. */
  document.addEventListener('DOMContentLoaded', () => document.querySelectorAll('[data-hero-animation], [data-scene]').forEach((el) => {
    if (el.heroAnimation) el.heroAnimation.play();
  }));

  /* hold the mouse button and move it to scroll, as with a finger; let go and the page glides to a stop */
  let drag = null, glide = 0;
  const stopGlide = () => { cancelAnimationFrame(glide); glide = 0; };
  addEventListener('pointerdown', (e) => {
    stopGlide();
    drag = null;
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.clientX >= doc.clientWidth || e.target.closest('video[controls], input, textarea, select')) return;
    drag = { id: e.pointerId, y0: e.clientY, from: scrollY, on: false, y: e.clientY, t: e.timeStamp, v: 0 };
  });
  addEventListener('pointermove', (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    if (!(e.buttons & 1)) { endDrag(e); return; }
    if (!drag.on) {
      if (Math.abs(e.clientY - drag.y0) < 6) return;
      drag.on = true; drag.y0 = e.clientY; drag.from = scrollY;
      doc.classList.add('is-dragging');
      getSelection().removeAllRanges();
    }
    const dt = e.timeStamp - drag.t;
    if (dt > 0) { drag.v = drag.v * 0.6 + ((drag.y - e.clientY) / dt) * 0.4; drag.y = e.clientY; drag.t = e.timeStamp; }
    scrollTo({ top: drag.from + drag.y0 - e.clientY, behavior: 'instant' });
  });
  const endDrag = (e) => {
    const d = drag;
    drag = null;
    if (!d || !d.on) return;
    doc.classList.remove('is-dragging');
    /* the click that ends a drag is not a click on what lies under the pointer */
    const eat = (c) => { c.preventDefault(); c.stopPropagation(); };
    addEventListener('click', eat, { capture: true, once: true });
    setTimeout(() => removeEventListener('click', eat, { capture: true }), 0);
    let v = e.timeStamp - d.t > 80 ? 0 : d.v, y = scrollY, last = performance.now();
    if (reduce || Math.abs(v) < 0.05) return;
    const step = (now) => {
      const dt = Math.min(Math.max(now - last, 0), 50);
      last = now;
      y += v * dt; v *= Math.exp(-dt / 325);
      scrollTo({ top: y, behavior: 'instant' });
      glide = Math.abs(v) > 0.02 ? requestAnimationFrame(step) : 0;
    };
    glide = requestAnimationFrame(step);
  };
  addEventListener('pointerup', endDrag);
  addEventListener('pointercancel', endDrag);
  addEventListener('wheel', stopGlide, { passive: true });
  addEventListener('keydown', stopGlide);
  document.addEventListener('dragstart', (e) => { if (e.target.closest && e.target.closest('a, img')) e.preventDefault(); });

  /* Escape goes back to the homepage; from a project, to that project's place on it */
  addEventListener('keydown', (e) => {
    if (e.key !== 'Escape' || e.defaultPrevented || document.fullscreenElement || body.classList.contains('home')) return;
    const home = document.querySelector('.p-back') || document.querySelector('.wordmark');
    if (home) leave(home.href);
  });

  /* copy the address */
  document.querySelectorAll('[data-copy]').forEach((b) => {
    if (!navigator.clipboard) { b.hidden = true; return; }
    const label = b.textContent;
    b.setAttribute('aria-live', 'polite');
    b.addEventListener('click', () => navigator.clipboard.writeText(b.dataset.copy).then(() => {
      track('Copy email');
      b.textContent = 'Copied';
      setTimeout(() => { b.textContent = label; }, 1600);
    }).catch(() => {}));
  });

  requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('is-ready')));

  /* home: only the project you are on is large. It grows when it reaches the middle of the window and goes back to small
     when you leave it; the growing itself is a CSS transition, so scrolling can't make it stutter. Its film, if it has one, plays meanwhile. */
  const works = [...document.querySelectorAll('.w-item')];
  if (works.length && !reduce) {
    let on = null, waiting = false;
    const setOn = (el) => {
      if (el === on) return;
      const was = on && on.querySelector('video'), now = el && el.querySelector('video');
      if (on) on.classList.remove('is-on');
      if (el) el.classList.add('is-on');
      on = el;
      if (was) was.pause();
      if (now) now.play().catch(() => {});
    };
    const look = () => {
      waiting = false;
      const vh = innerHeight, mid = vh / 2;
      const far = (el) => { const r = el.getBoundingClientRect(); return Math.max(r.top - mid, mid - r.bottom, 0); };
      let best = null, bd = Infinity;
      works.forEach((el) => { const d = far(el); if (d < bd) { bd = d; best = el; } });
      if (on && best !== on && far(on) < bd + 24) best = on;   /* resting between two, it doesn't flicker */
      setOn(bd < vh * 0.15 ? best : null);
    };
    const ask = () => { if (!waiting) { waiting = true; requestAnimationFrame(look); } };
    works.forEach((el) => { const v = el.querySelector('video'); if (v) v.addEventListener('playing', () => v.classList.add('is-playing')); });
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    addEventListener('pageshow', ask);
    ask();
  }

  /* ---------------- project page: the stream ---------------- */
  const stream = document.querySelector('.stream');
  if (stream) {
    const items = [...stream.querySelectorAll('.s-item')];
    const chapter = document.querySelector('.p-chapter');
    const count = document.querySelector('.p-count');
    const bands = [...stream.querySelectorAll('.band')];
    let cur = -1, shownCap = 0, ticking = false, marksOn = false;
    const pad = (n) => String(n).padStart(2, '0');
    const shape = (el) => el.querySelector('.s-frame, .bands, .s-type-card, .s-next img, .s-range, .s-row, .s-facts, video.film, img') || el;

    const placeMarks = () => {
      if (!marks || !marksOn || cur < 0 || isPhone()) return;
      const r = shape(items[cur]).getBoundingClientRect();
      const tx = parseFloat(getComputedStyle(stream).translate) || 0;   /* aim where the picture lands, not where it is mid-slide */
      setMarks(r.width, Math.min(r.height, innerHeight * 0.74), r.left - tx + r.width / 2 - innerWidth / 2, 0);
    };
    const readout = (b) => {
      const ro = chapter && chapter.querySelector('.p-readout');
      if (ro && b) ro.innerHTML = `<strong>${b.dataset.name}</strong>${b.dataset.hex} · ${b.dataset.share}% of the system<br>${b.dataset.note}`;
    };
    const unflood = () => { body.style.removeProperty('--flood'); body.style.removeProperty('--flood-ink'); bands.forEach((x) => x.classList.remove('is-on')); };
    const setCur = (i) => {
      cur = i;
      const el = items[i];
      items.forEach((x) => x.classList.toggle('is-on', x === el));
      /* a film (with sound, played by hand) stops when you scroll past it */
      items.forEach((x) => { const f = x !== el && x.querySelector('video.film'); if (f && !f.paused) f.pause(); });
      if (count) count.textContent = `${pad(i + 1)}/${pad(items.length)}`;
      const cap = el.querySelector('.s-cap');
      if (chapter && cap && i !== shownCap) {
        shownCap = i;
        roll(chapter, () => {
          const now = items[shownCap];
          chapter.innerHTML = now.querySelector('.s-cap').innerHTML + (now.classList.contains('s-palette') ? '<p class="p-readout" aria-live="polite"></p>' : '');
          if (now.classList.contains('s-palette')) readout(bands.find((b) => b.classList.contains('is-on')) || bands[0]);
        });
      }
      if (!el.classList.contains('s-palette')) unflood();
      placeMarks();
    };
    const update = () => {
      ticking = false;
      const mid = innerHeight / 2;
      let best = 0, bd = Infinity;
      items.forEach((el, i) => {
        const r = shape(el).getBoundingClientRect();
        const d = r.top <= mid && r.bottom >= mid ? 0 : Math.min(Math.abs(r.top - mid), Math.abs(r.bottom - mid));
        if (d < bd) { bd = d; best = i; }
      });
      if (best !== cur) setCur(best);
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    addEventListener('resize', () => { update(); placeMarks(); });
    update();

    /* each picture rises as it comes into view; the marks re-measure once it has landed */
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) { en.target.classList.add('is-seen'); io.unobserve(en.target); }
      }), { rootMargin: '0px 0px -6% 0px' });
      items.forEach((x) => { if (!x.classList.contains('is-seen')) io.observe(x); });
    } else items.forEach((x) => x.classList.add('is-seen'));
    items.forEach((x) => x.addEventListener('transitionend', (e) => { if (e.target === x && items[cur] === x) placeMarks(); }));

    /* the loops play only while they are on screen; with reduced motion they wait, with controls, until asked */
    const vids = [...stream.querySelectorAll('video:not(.film)')];   /* films wait for their play button */
    if (reduce) vids.forEach((v) => { v.removeAttribute('autoplay'); v.pause(); v.controls = true; });
    else if ('IntersectionObserver' in window) {
      const vo = new IntersectionObserver((entries) => entries.forEach((en) => {
        if (en.isIntersecting) en.target.play().catch(() => {}); else en.target.pause();
      }), { threshold: 0.2 });
      vids.forEach((v) => vo.observe(v));
    }
    stream.addEventListener('transitionend', (e) => { if (e.target === stream) placeMarks(); });

    /* the marks start as a small square in the middle of the screen and travel to the first picture */
    if (marks && !reduce) marks.classList.add('is-intro');
    setTimeout(() => { marksOn = true; placeMarks(); setTimeout(() => marks && marks.classList.remove('is-intro'), 1400); }, reduce ? 0 : 420);

    bands.forEach((b) => {
      b.addEventListener('mouseenter', () => readout(b));
      b.addEventListener('focus', () => readout(b));
      b.addEventListener('click', () => {
        bands.forEach((x) => x.classList.toggle('is-on', x === b));
        track('Colour', { project: location.pathname.split('/')[2] || '', colour: b.dataset.name });
        body.style.setProperty('--flood', b.dataset.hex);
        body.style.setProperty('--flood-ink', b.dataset.ink);
        readout(b);
        setTimeout(placeMarks, 650);
        if (navigator.clipboard) {
          navigator.clipboard.writeText(b.dataset.hex).then(() => {
            const hex = b.querySelector('.hex');
            const before = hex.textContent;
            hex.textContent = 'Copied';
            setTimeout(() => { hex.textContent = before; }, 1100);
          }).catch(() => {});
        }
      });
    });
  }
})();
