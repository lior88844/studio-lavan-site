/* Studio Lavan — behaviour. No libraries. Without this script the home page shows the work at
   full size, and project pages read top to bottom with their captions. */
(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  /* where the system asks for less motion the site holds still; add ?motion to an address to see it all move in this tab (?motion=off ends it) */
  const reduce = !doc.classList.contains('moves');
  /* what is drawn, and the films, move for everyone, also where the system asks for less motion: Windows with its animation
     effects off asks for that. Only ?motion=off stops them. The slides and glides of whole sections follow the system (reduce). */
  const drawn = doc.classList.contains('drawn');
  const body = document.body;
  const isPhone = () => innerWidth <= 760;
  const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
  /* visitor counts (Umami, cookie-free): a named action, sent only when the counter is on the page */
  const track = (name, data) => { try { if (window.umami) window.umami.track(name, data); } catch (err) { /* never block the site */ } };

  /* the studio's two clocks: Arnon's in Tel Aviv, Lior's in Boston */
  const clocks = [...document.querySelectorAll('[data-clock]')].map((c) => [c, new Intl.DateTimeFormat('en-US', { timeZone: c.dataset.clock, hour: 'numeric', minute: '2-digit' })]);
  if (clocks.length) {
    const tick = () => clocks.forEach(([c, fmt]) => { c.textContent = fmt.format(new Date()); });
    tick(); setInterval(tick, 15000);
  }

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

  /* the laundry line: it travels on its own, slows down to a stop under the pointer or the keyboard, and can be pulled along.
     The washing hangs back when the line moves fast. */
  document.querySelectorAll('.line').forEach((line) => {
    const list = line.querySelector('ul'), own = [...list.children];
    const PACE = drawn ? -42 : 0;                       /* pixels a second, to the left */
    let set = 0, x = 0, v = PACE, lean = 0, last = 0, raf = 0, near = false, over = false, held = null;
    line.classList.add('is-moving');
    const fill = () => {
      const was = set;
      set = own.reduce((w, li) => w + li.getBoundingClientRect().width, 0);
      if (was && set) x *= set / was;
      const need = own.length * (Math.ceil(line.clientWidth / set) + 1);
      while (list.children.length < need) {
        const li = own[list.children.length % own.length].cloneNode(true);
        li.setAttribute('aria-hidden', 'true');          /* the copies open their project too, but keyboards and screen readers meet each client once */
        li.querySelectorAll('a').forEach((a) => { a.tabIndex = -1; });
        list.append(li);
      }
    };
    const draw = () => {
      x = ((x % set) - set) % set;
      list.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
      line.style.setProperty('--lean', lean.toFixed(2) + 'deg');
    };
    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!held) {
        v += ((over ? 0 : PACE) - v) * (1 - Math.exp(-dt * 2.6));
        x += v * dt;
      } else if (now - held.t > 60) v *= Math.exp(-dt * 12);
      lean += (Math.max(-13, Math.min(13, -v / 75)) - lean) * (1 - Math.exp(-dt * 7));
      draw();
      raf = near ? requestAnimationFrame(tick) : 0;
    };
    const go = () => { if (near && !raf) { last = performance.now(); raf = requestAnimationFrame(tick); } };
    fill(); draw();
    addEventListener('resize', () => { fill(); draw(); });
    new IntersectionObserver(([e]) => { near = e.isIntersecting; line.classList.toggle('is-away', !near); go(); }, { rootMargin: '80px' }).observe(line);
    line.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') over = true; });
    line.addEventListener('pointerleave', () => { over = false; });
    line.addEventListener('focusin', (e) => {
      if (!e.target.matches(':focus-visible')) return;
      over = true; line.scrollLeft = 0;
      const b = e.target.getBoundingClientRect();
      if (b.left < 20 || b.right > line.clientWidth - 20) { x += (line.clientWidth - b.width) / 2 - b.left; v = 0; draw(); }
    });
    line.addEventListener('focusout', () => { over = false; });
    line.addEventListener('scroll', () => { line.scrollLeft = 0; });
    line.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      if (e.pointerType === 'mouse') { e.stopPropagation(); stopGlide(); }     /* here the hand pulls the line, not the page */
      held = { id: e.pointerId, from: e.clientX, x: e.clientX, t: performance.now(), on: false };
    });
    addEventListener('pointermove', (e) => {
      if (!held || e.pointerId !== held.id) return;
      if (e.pointerType === 'mouse' && !(e.buttons & 1)) { drop(); return; }
      if (!held.on) {
        if (Math.abs(e.clientX - held.from) < 6) return;
        held.on = true; held.x = e.clientX; line.classList.add('is-held');
        return;
      }
      const now = performance.now(), d = e.clientX - held.x, dt = Math.max(now - held.t, 4) / 1000;
      x += d; v = v * 0.6 + Math.max(-2600, Math.min(2600, d / dt)) * 0.4;
      held.x = e.clientX; held.t = now;
    });
    const drop = () => {
      if (!held) return;
      const pulled = held.on;
      held = null; line.classList.remove('is-held');
      if (!pulled) return;
      const eat = (c) => { c.preventDefault(); c.stopPropagation(); };         /* letting go is not a click */
      addEventListener('click', eat, { capture: true, once: true });
      setTimeout(() => removeEventListener('click', eat, { capture: true }), 0);
    };
    addEventListener('pointerup', drop);
    addEventListener('pointercancel', drop);
  });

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

  requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('is-ready')));

  /* home: each piece rises as it arrives; a project's box gets its colours, and plays its film, while you point at it */
  if (body.classList.contains('home')) {
    const rise = [...document.querySelectorAll('.rise')], boxes = [...document.querySelectorAll('.k-item')];
    const light = (box, on) => {
      box.classList.toggle('is-lit', on);
      const film = box.querySelector('video');
      if (!film || !drawn) return;
      if (on) film.play().catch(() => {}); else { film.pause(); film.classList.remove('is-playing'); }
    };
    boxes.forEach((box) => {
      const film = box.querySelector('video');
      if (film) film.addEventListener('playing', () => film.classList.add('is-playing'));
      box.addEventListener('focus', () => { if (box.matches(':focus-visible')) light(box, true); });
      box.addEventListener('blur', () => light(box, false));
      box.addEventListener('pointerenter', (e) => { if (e.pointerType === 'mouse') light(box, true); });
      box.addEventListener('pointerleave', (e) => { if (e.pointerType === 'mouse' && !box.classList.contains('is-going')) light(box, false); });
    });
    if (matchMedia('(hover: none)').matches && 'IntersectionObserver' in window) {   /* no pointer: the box crossing the middle of the screen */
      const middle = new IntersectionObserver((es) => es.forEach((en) => light(en.target, en.isIntersecting)), { rootMargin: '-50% 0px -50% 0px' });
      boxes.forEach((box) => middle.observe(box));
    }
    /* the headline follows the film, and visitors choose what Arnon becomes */
    const h1 = document.querySelector('h1[data-ends]'), hero = document.querySelector('.hero'), picks = [...document.querySelectorAll('[data-become]')];
    const ends = JSON.parse(h1.dataset.ends), first = h1.querySelector('.h-start'), end = h1.querySelector('.h-end');
    hero.addEventListener('moment', (e) => {
      const { now, open } = e.detail, words = ends[now];
      hero.parentElement.classList.toggle('is-open', open);   /* the choices show only in the scene where he changes */
      picks.forEach((b) => b.setAttribute('aria-pressed', String(open && b.dataset.become === now)));
      if (!words || words === end.textContent) return;
      const was = first.getBoundingClientRect().left;
      end.textContent = words;
      if (!drawn || !end.animate) return;
      const by = was - first.getBoundingClientRect().left, ease = 'cubic-bezier(.2,.8,.2,1)';
      if (by) first.animate([{ transform: `translateX(${by}px)` }, { transform: 'none' }], { duration: 420, easing: ease });
      end.animate([{ transform: `translate(${by}px, 0.35em) rotate(3deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 420, easing: ease });
    });
    const left = document.querySelector('.left'), secs = left.querySelector('b');
    hero.addEventListener('left', (e) => {   /* the ten seconds, counted down */
      const n = String(Math.min(10, Math.ceil(e.detail)));
      left.style.setProperty('--left', Math.min(1, e.detail / 10).toFixed(3));
      if (secs.textContent !== n) secs.textContent = n;
    });
    picks.forEach((b) => b.addEventListener('click', () => hero.heroAnimation && hero.heroAnimation.become(b.dataset.become)));
    hero.addEventListener('click', () => hero.heroAnimation && hero.heroAnimation.become());   /* a tap on the drawing: the next one */
    document.querySelector('.big-button').addEventListener('click', (e) => {   /* glide down to the work */
      const to = document.getElementById('work-title');
      e.preventDefault();
      to.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
      to.tabIndex = -1; to.focus({ preventScroll: true });
    });
    if (!('IntersectionObserver' in window)) rise.forEach((el) => el.classList.add('is-seen'));
    else {
      const io = new IntersectionObserver((es) => es.forEach((en) => {
        if (!en.isIntersecting && en.boundingClientRect.top > 0) return;   /* already scrolled past counts as seen */
        en.target.classList.add('is-seen'); io.unobserve(en.target);
      }), { rootMargin: '0px 0px -10% 0px' });
      rise.forEach((el) => io.observe(el));
    }
  }

  /* ---------------- project page ---------------- */
  const story = document.querySelector('.case-main');
  if (story) {
    const seen = (els, opts, fn) => {
      if (!('IntersectionObserver' in window)) { els.forEach((el) => fn(el, true)); return; }
      const io = new IntersectionObserver((entries) => entries.forEach((en) => fn(en.target, en.isIntersecting, io)), opts);
      els.forEach((el) => io.observe(el));
    };
    /* each chapter rises as it comes into view */
    seen([...story.querySelectorAll('.s-item')], { rootMargin: '0px 0px -12% 0px' }, (el, on, io) => { if (on) { el.classList.add('is-seen'); if (io) io.unobserve(el); } });

    /* the loops play only while they are on screen; with reduced motion they have controls too, to stop them */
    const loops = [...story.querySelectorAll('video:not(.film)')];
    if (reduce) loops.forEach((v) => { v.controls = true; });
    if (!drawn) loops.forEach((v) => { v.removeAttribute('autoplay'); v.pause(); });
    else seen(loops, { threshold: 0.2 }, (v, on) => { if (on) v.play().catch(() => {}); else v.pause(); });
    /* a film (with sound, played by hand) stops when you scroll past it */
    seen([...story.querySelectorAll('video.film')], {}, (v, on) => { if (!on && !v.paused && !document.fullscreenElement) v.pause(); });

    /* choose a colour: the page takes it and its code is copied. Scroll on and the page is white again */
    const palette = story.querySelector('.s-palette');
    if (palette) {
      const bands = [...palette.querySelectorAll('.band')], ro = palette.querySelector('.p-readout');
      const readout = (b) => { ro.innerHTML = `${b.dataset.name}: ${b.dataset.hex}, ${b.dataset.share}% of the system<br>${b.dataset.note}`; };
      const clear = () => { body.style.removeProperty('--flood'); body.style.removeProperty('--flood-ink'); bands.forEach((x) => x.classList.remove('is-on')); };
      readout(bands[0]);
      seen([palette], { rootMargin: '-25% 0px' }, (el, on) => { if (!on) clear(); });
      bands.forEach((b) => {
        b.addEventListener('mouseenter', () => readout(b));
        b.addEventListener('focus', () => readout(b));
        b.addEventListener('click', () => {
          bands.forEach((x) => x.classList.toggle('is-on', x === b));
          track('Colour', { project: location.pathname.split('/')[2] || '', colour: b.dataset.name });
          body.style.setProperty('--flood', b.dataset.hex);
          body.style.setProperty('--flood-ink', b.dataset.ink);
          readout(b);
          if (navigator.clipboard) {
            navigator.clipboard.writeText(b.dataset.hex).then(() => {
              const hex = b.querySelector('.hex');
              hex.textContent = 'Copied';
              setTimeout(() => { hex.textContent = b.dataset.hex; }, 1100);
            }).catch(() => {});
          }
        });
      });
    }
  }
})();
