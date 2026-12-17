/* Studio Lavan — behaviour. No libraries. Without this script the home page falls back to the grid,
   and project pages read top to bottom with their captions. */
(() => {
  const doc = document.documentElement;
  doc.classList.add('js');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const body = document.body;
  const isPhone = () => innerWidth <= 760;
  const EASE = 'cubic-bezier(0.22, 1, 0.36, 1)';
  /* visitor counts (Umami, cookie-free): a named action, sent only when the counter is on the page */
  const track = (name, data) => { try { if (window.umami) window.umami.track(name, data); } catch (err) { /* never block the site */ } };

  /* glow test (?glow, switched on in the page head): the stylesheet draws the HDR white from the first frame. Here an HDR
     video of the same white goes over it, for browsers that show HDR video but not HDR pictures, breathing on the same
     six-second clock (the clock started when the glow was switched on, so the breath carries on from page to page). */
  if (doc.classList.contains('glow') && document.currentScript) {
    const g = new URL('../assets/glow/', document.currentScript.src).href;
    let since = Date.now();
    try { since = Number(sessionStorage.getItem('lavan-glow')) || since; } catch (err) { /* no storage: this page's clock */ }
    const layer = document.createElement('div');
    layer.className = 'glow-layer';
    layer.setAttribute('aria-hidden', 'true');
    layer.style.animationDelay = `${-((Date.now() - since) % 6000) / 1000}s`;
    layer.innerHTML = '<video muted loop playsinline disablepictureinpicture disableremoteplayback>'
      + `<source src="${g}white-pq-hevc.mp4" type='video/mp4; codecs="hvc1.2.4.L93.B0"'>`
      + `<source src="${g}white-pq-av1.mp4" type='video/mp4; codecs="av01.0.04M.10.0.112.09.16.09.0"'></video>`;
    body.prepend(layer);
    const v = layer.querySelector('video');
    v.muted = true;
    v.addEventListener('playing', () => doc.classList.add('glow-video'), { once: true });
    const playing = v.play();
    if (playing) playing.catch(() => {}); // no autoplay (low power mode): the stylesheet's still white carries the glow
  }

  /* studio clock */
  const clocks = document.querySelectorAll('[data-clock]');
  if (clocks.length) {
    const fmt = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Jerusalem', hour: 'numeric', minute: '2-digit' });
    const tick = () => clocks.forEach((c) => { c.textContent = `TLV ${fmt.format(new Date())}`; });
    tick(); setInterval(tick, 15000);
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
    const carrier = a.closest('.now') ? document.querySelector('.reel-item.is-on') : a;
    leave(url.href, carrier);
  });
  addEventListener('pageshow', (e) => {
    if (!e.persisted) return;
    leaving = false;
    body.classList.remove('is-leaving', 'has-going');
    document.querySelectorAll('.is-going').forEach((x) => x.classList.remove('is-going'));
  });

  /* ---------------- home: the reel ---------------- */
  const reel = document.querySelector('.reel');
  if (!reel) requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('is-ready')));
  if (reel) {
    const els = [...reel.querySelectorAll('.reel-item')];
    const N = els.length;
    const ar = els.map((e) => +e.dataset.ar || 1);
    const imgs = els.map((e) => e.querySelector('img'));
    const listOl = document.querySelector('.list ol');
    const listBtns = listOl ? [...listOl.querySelectorAll('button')] : [];
    const rCat = document.querySelector('.r-cat');
    const rOur = document.querySelector('.r-our');
    const rNum = document.querySelector('.r-num');
    const nName = document.querySelector('.now .n-name');
    const nPiece = document.querySelector('.now .n-piece');
    const nLink = document.querySelector('.now a');
    const viewBtns = [...document.querySelectorAll('.views button')];
    let axis = 'y';
    let W = [], H = [], C = [], L = 1, pos = 0, target = 0, active = -1, raf = 0, idle = 0, drag = null, suppress = false, spread = 26, soft = 46;

    const wrap = (d) => ((((d + L / 2) % L) + L) % L) - L / 2;
    const nearestTo = (t) => { let b = 0, bd = Infinity; C.forEach((c, i) => { const d = Math.abs(wrap(c - t)); if (d < bd) { bd = d; b = i; } }); return b; };

    const measure = () => {
      const f = isPhone() ? Math.min(innerWidth / 390, 1.25) * 0.98 : Math.max(0.74, Math.min(innerWidth / 1440, innerHeight / 900));
      const A = 36000 * f * f, maxW = 220 * f, maxH = 236 * f, gap = 6 * f;
      spread = 26 * f; soft = 46 * f;
      els.forEach((el, i) => {
        let w = Math.sqrt(A * ar[i]), h = w / ar[i];
        if (w > maxW) { w = maxW; h = w / ar[i]; }
        if (h > maxH) { h = maxH; w = h * ar[i]; }
        W[i] = w; H[i] = h;
        el.style.setProperty('--w', `${w.toFixed(1)}px`);
        el.style.setProperty('--h', `${h.toFixed(1)}px`);
      });
      const along = axis === 'y' ? H : W;
      let c = 0;
      C = along.map((s) => { const mid = c + s / 2; c += s + gap; return mid; });
      L = c;
    };

    const lineH = () => (listBtns[0] ? listBtns[0].getBoundingClientRect().height : 16);
    let li = N;
    const placeList = (idx, animate) => {
      if (!listOl) return;
      const box = listOl.parentElement.clientHeight;
      if (!animate) listOl.classList.add('no-move');
      listOl.style.setProperty('--ly', `${box / 2 - (idx + 0.5) * lineH()}px`);
      if (!animate) { void listOl.offsetHeight; listOl.classList.remove('no-move'); }
    };
    if (listOl) listOl.addEventListener('transitionend', () => { if (li < N || li >= 2 * N) { li = N + (li % N); placeList(li, false); } });
    const setList = (i, animate = true) => {
      if (!listOl) return;
      const c = [i, N + i, 2 * N + i];
      li = c.reduce((a, b) => (Math.abs(b - li) < Math.abs(a - li) ? b : a));
      listBtns.forEach((b, k) => b.classList.toggle('is-on', k % N === i));
      placeList(li, animate);
    };

    let marksFollow = true;
    const setActive = (i, quiet = false) => {
      if (active >= 0) els[active].classList.remove('is-on');
      active = i;
      const el = els[i];
      el.classList.add('is-on');
      if (!quiet && marksFollow) setMarks(W[i], H[i]);
      setList(i, !quiet);
      swapText(rCat, el.dataset.cat);
      swapText(rOur, el.dataset.our);
      swapText(rNum, el.dataset.num);
      swapText(nName, el.dataset.project);
      swapText(nPiece, el.dataset.piece);
      if (nLink) nLink.href = el.getAttribute('href');
    };

    const render = () => {
      const half = (axis === 'y' ? innerHeight : innerWidth) / 2 + 260;
      let b = 0, bd = Infinity;
      els.forEach((el, i) => {
        const d = wrap(C[i] - pos);
        const s = d + spread * Math.tanh(d / soft);   /* the pictures around the frame step back to make room for the marks */
        el.style.transform = axis === 'y' ? `translate3d(0, ${s.toFixed(2)}px, 0)` : `translate3d(${s.toFixed(2)}px, 0, 0)`;
        el.style.visibility = Math.abs(d) > half ? 'hidden' : '';
        if (Math.abs(d) < bd) { bd = Math.abs(d); b = i; }
      });
      if (b !== active) setActive(b);
    };
    let lerp = 0.1;
    const frame = () => {
      pos += (target - pos) * (reduce ? 1 : lerp);
      if (Math.abs(target - pos) < 0.05) pos = target;
      render();
      raf = pos !== target || drag ? requestAnimationFrame(frame) : 0;
      if (!raf) lerp = 0.1;
    };
    const start = () => { if (!raf) raf = requestAnimationFrame(frame); };
    const snap = () => { const i = nearestTo(target); target += wrap(C[i] - target); start(); };
    const goTo = (i) => { target += wrap(C[i] - target); start(); };
    const step = (k) => goTo((nearestTo(target) + k + N) % N);

    const inGrid = () => body.classList.contains('is-grid');
    addEventListener('wheel', (e) => {
      if (inGrid()) return;
      e.preventDefault();
      if (leaving || !body.classList.contains('is-ready')) return;
      const d = Math.abs(e.deltaY) >= Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
      target += d * (e.deltaMode === 1 ? 30 : 1) * 0.8;
      clearTimeout(idle); idle = setTimeout(snap, 160);
      start();
    }, { passive: false });

    reel.addEventListener('pointerdown', (e) => {
      if (e.button !== 0 || leaving) return;
      const p = axis === 'y' ? e.clientY : e.clientX;
      drag = { last: p, time: performance.now(), v: 0, moved: 0 };
      start();
    });
    addEventListener('pointermove', (e) => {
      if (!drag) return;
      const p = axis === 'y' ? e.clientY : e.clientX;
      const dp = p - drag.last, now = performance.now();
      drag.last = p; drag.moved += Math.abs(dp);
      drag.v = -dp / Math.max(8, now - drag.time); drag.time = now;
      target -= dp; pos = target;
    });
    const endDrag = () => {
      if (!drag) return;
      if (drag.moved > 6) { target += drag.v * 260; suppress = true; setTimeout(() => { suppress = false; }, 60); }
      drag = null; snap();
    };
    addEventListener('pointerup', endDrag);
    addEventListener('pointercancel', endDrag);

    els.forEach((el, i) => {
      el.addEventListener('click', (e) => { if (suppress) { e.preventDefault(); return; } if (i !== active) { e.preventDefault(); goTo(i); } });
      el.addEventListener('focus', () => goTo(i));
      el.addEventListener('dragstart', (e) => e.preventDefault());
    });
    listBtns.forEach((b, k) => b.addEventListener('click', () => goTo(k % N)));
    addEventListener('keydown', (e) => {
      if (inGrid() || leaving) return;
      if (['ArrowDown', 'ArrowRight', 'PageDown', 'j'].includes(e.key)) { e.preventDefault(); step(1); }
      else if (['ArrowUp', 'ArrowLeft', 'PageUp', 'k'].includes(e.key)) { e.preventDefault(); step(-1); }
      else if (e.key === 'Enter' && document.activeElement === body) { leave(els[active].href, els[active]); }
    });

    const setMode = (m) => {
      if (m === 'h' && isPhone()) m = 'v';
      body.classList.toggle('is-h', m === 'h');
      body.classList.toggle('is-grid', m === 'grid');
      viewBtns.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === m)));
      try { sessionStorage.setItem('lavan.view', m); } catch (err) { /* private mode */ }
      if (m === 'grid') return;
      axis = m === 'h' ? 'x' : 'y';
      const keep = Math.max(0, active);
      measure(); pos = target = C[keep]; active = -1; render(); setActive(keep);
    };
    viewBtns.forEach((b) => b.addEventListener('click', () => { setMode(b.dataset.view); track('View', { mode: b.textContent }); }));
    addEventListener('resize', () => { const keep = Math.max(0, active); measure(); pos = target = C[keep]; render(); setMarks(W[keep], H[keep]); setList(keep, false); });

    /* ---- start ---- */
    let saved = 'v';
    try { saved = sessionStorage.getItem('lavan.view') || 'v'; } catch (err) { /* private mode */ }
    measure(); pos = target = C[0];
    if (saved !== 'v') setMode(saved);
    render();
    /* pictures arrive nearest-first */
    els.map((e, i) => [Math.abs(wrap(C[i] - pos)), i]).sort((a, b) => a[0] - b[0]).forEach(([, i], r) => els[i].style.setProperty('--k', r));

    const ready = () => body.classList.add('is-ready');
    const loader = document.querySelector('.loader');
    const withLoader = loader && doc.classList.contains('first') && !reduce && !inGrid() && getComputedStyle(loader).display !== 'none';

    if (withLoader) {
      /* first visit: a dark screen and a counter; the work flashes inside a small frame; at 100 the page turns white */
      try { sessionStorage.setItem('lavan.seen', '1'); } catch (err) { /* private mode */ }
      const pic = loader.querySelector('.ld-pic');
      const count = loader.querySelector('.ld-count');
      const name = loader.querySelector('.ld-name');
      marksFollow = false;
      marks.classList.add('is-quick');
      requestAnimationFrame(() => { const s0 = isPhone() ? 44 : 56; setMarks(s0, s0); });
      let done = 0;
      imgs.forEach((im) => {
        if (im.complete) done += 1;
        else { const f = () => { done += 1; }; im.addEventListener('load', f, { once: true }); im.addEventListener('error', f, { once: true }); }
      });
      const MIN = 2300, t0 = performance.now();
      let shown = 0, k = 0, lastFlash = 0, over = false;
      const cap = setTimeout(() => { done = N; }, 6000);
      const flash = () => {
        for (let tries = 0; tries < N; tries += 1) {
          const i = k % N; k += 1;
          if (imgs[i].complete && imgs[i].naturalWidth) {
            pic.src = imgs[i].currentSrc || imgs[i].src;
            const side = 46 + 0.8 * shown;
            const w = side * Math.sqrt(ar[i]), h = side / Math.sqrt(ar[i]);
            pic.style.width = `${w}px`; pic.style.height = `${h}px`;
            setMarks(w, h);
            name.textContent = listBtns[i] ? listBtns[i].textContent : '';
            return;
          }
        }
      };
      const finish = () => {
        over = true; clearTimeout(cap);
        count.textContent = '100';
        const i = active;
        pic.src = imgs[i].currentSrc || imgs[i].src;
        marks.classList.remove('is-quick'); marks.classList.add('is-intro');
        setTimeout(() => {
          loader.classList.add('is-done');
          pic.style.width = `${W[i]}px`; pic.style.height = `${H[i]}px`;
          marksFollow = true; setMarks(W[i], H[i]);
        }, 220);
        setTimeout(() => { loader.classList.add('is-clear'); ready(); }, 950);
        setTimeout(() => { loader.remove(); }, 1800);
        setTimeout(() => marks.classList.remove('is-intro'), 1700);
      };
      const tick = (now) => {
        if (over) return;
        const goal = Math.max(0, Math.min(done / N, (now - t0) / MIN)) * 100;
        shown += (goal - shown) * 0.14;
        if (goal - shown < 0.5) shown = goal;
        count.textContent = String(Math.floor(shown)).padStart(3, '0');
        if (now - t0 > 380 && now - lastFlash > 150) { flash(); lastFlash = now; }
        if (shown >= 100) finish(); else requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
      setTimeout(() => { if (!over) finish(); }, 7000);   /* never keep anyone waiting, even in a background tab */
    } else {
      /* later visits: the marks close in from the edges of the screen and the reel spins into place */
      const m = parseFloat(getComputedStyle(doc).getPropertyValue('--mark-gap')) || 14;
      if (!reduce) { marks.classList.add('is-intro'); setMarks(innerWidth - 4 * m, innerHeight - 4 * m); marksFollow = false; }
      else setMarks(W[active], H[active]);
      let went = false;
      const go = () => {
        if (went) return; went = true;
        ready();
        requestAnimationFrame(() => {
          const keep = active;
          setMarks(W[keep], H[keep]);
          if (!reduce && !inGrid()) {
            pos = C[keep] - (axis === 'y' ? innerHeight : innerWidth) * 0.8;
            target = C[keep]; lerp = 0.075; start();
          }
          setTimeout(() => { marksFollow = true; setMarks(W[active], H[active]); marks.classList.remove('is-intro'); }, 1500);
        });
      };
      Promise.all(imgs.slice(0, 6).map((im) => im.decode().catch(() => {}))).then(() => setTimeout(go, 120));
      setTimeout(go, 1600);
    }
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
