/* The menu: Arnon comes in as the hero's dog, takes the edge of the black menu in his teeth and drags it in over the page. The links are on it,
   and Lior stands there and draws the projects.
   Made by _build/build.py from the drawing code in hero-animation.js: edit _build/menu.js, not js/menu.js. */
(() => {
'use strict';
/*KIT*/
const ART = /*ART*/;
const hd = p => `<ellipse cx="${f(p[0])}" cy="${f(p[1])}" rx="8" ry="9" ${W}/>`;
const doc = document.documentElement, btn = document.querySelector('.m-btn'), menu = document.querySelector('.pull-menu');
if (!btn || !menu) return;
const still = !doc.classList.contains('drawn'), phone = () => innerWidth <= 760, wait = ms => new Promise(r => setTimeout(r, still ? 0 : ms));

/* ---------- the two of them ---------- */
/* Lior. k: 0 arms down .. 1 the hand up while speaking */
function lior(t, { k }) {
  const p = liorPose(1); p.x = 0; p.head += Math.sin(t * 4) * 1.2;
  const wave = Math.sin(t * 5) * 6 * k, l = lerpPts([[-34,134],[-60,185],[-50,238]], [[-34,134],[-96,170],[-100 + wave,110]], k), r = [[34,134],[60,185],[50,238]];
  return liorHair(0, p.head) + liorBody(p) + tube(l) + hd(l[2]) + tube(r) + hd(r[2]) + liorHead(0, p.head, k > 0.3 ? 'laugh' : 'neutral', [-5, 0]);
}
/* Arnon, the dog. k: 0 running in .. 1 the menu in his teeth, leaning back; walk: 0 standing .. 1 stepping; flip: he comes in nose first, then turns to bite */
const BITE = [96, 289];
function dog(t, { k, walk, flip, run }) {      // run: a gallop, the front and the back legs reaching apart and gathering under him
  const F = FORMS.dog(0), s = i => Math.sin(t * (run ? 27 : 15) + i * Math.PI / 2) * walk, wag = Math.sin(t * (walk ? 24 : 12)) * 24;
  const step = (l, i, dx) => { l.p[2] = [l.p[2][0] + dx + s(i) * 11, l.p[2][1] - Math.max(0, s(i + 1)) * 13]; l.p[1] = [l.p[1][0] + dx * 0.5 + s(i) * 5, l.p[1][1]]; };
  const gallop = (l, at, reach) => { const a = t * 27 + at, x = Math.sin(a) * reach, up = Math.max(0, Math.cos(a)) * 26;      // the foot swings forward in the air and pushes back on the ground
    l.p[2] = [l.p[2][0] + x, l.p[2][1] - up]; l.p[1] = [l.p[1][0] + x * 0.45 + up * 0.35, l.p[1][1] - up * 0.45]; };
  if (run) { gallop(F.aL, 0, 40); gallop(F.aR, 0.75, 40); gallop(F.lL, 2.5, 38); gallop(F.lR, 3.25, 38); }
  else { step(F.aL, 0, 14 * k); step(F.aR, 2, 14 * k); step(F.lL, 2, 8 * k); step(F.lR, 0, 8 * k); }
  F.tail = Lm([-82,-114],[-112,-128],[-112 + wag,-176], 16, 13, 7);
  F.x = 0; F.head = { x: 84 + 20 * k, y: -182 + 22 * k + Math.sin(t * 20) * 2 * walk, s: 0.95, r: 14 * k }; F.tr.ty = run ? -7 - Math.sin(t * 27 + 1.2) * 7 : -Math.abs(s(0)) * 5;
  const [x, y] = BITE, side = `M192,196 Q140,268 ${x + 2},${y - 7} Q${x - 9},${y} ${x + 2},${y + 8} Q142,314 192,372`;      // the menu, gathered in his teeth: the same black as the panel it hangs from
  const cloth = k < 0.5 ? '' : `<path d="${side}" fill="none" stroke="#fff" stroke-width="9" stroke-linejoin="round" pathLength="100" stroke-dasharray="0 26 48 26"/><path d="${side} Z" fill="${INK}"/><path d="M${x + 12},${y - 1} Q142,280 164,258 M${x + 13},${y + 2} L172,${y + 8} M${x + 12},${y + 5} Q140,308 160,324" ${WL}/>`;
  const g = drawRig(F, { expr: walk > 0.3 && k > 0.5 ? 'squished' : 'proud', look: [5, 0], dog: 1 }) + cloth;
  return flip ? `<g transform="translate(30 0) scale(-1 1)">${g}</g>` : g;
}
let uid = 0;
function figure(el, pose, box) {      // box: x, y, width and height of the drawing
  const id = 'pull' + (++uid), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg'), me = { k: 0, to: 0, walk: 0, flip: false, run: false }, area = `x="${box[0] - 10}" y="${box[1] - 10}" width="${box[2] + 20}" height="${box[3] + 20}"`;
  svg.setAttribute('viewBox', box.join(' ')); el.replaceChildren(svg);
  let raf = 0, at = 0, prev = 0, last = -1;
  const draw = (n, fps = 12) => { svg.innerHTML = `<filter id="${id}" filterUnits="userSpaceOnUse" ${area}><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${Math.floor(n / 3) % 5 + 1}"/><feDisplacementMap in="SourceGraphic" scale="3.4" xChannelSelector="R" yChannelSelector="G"/></filter><g filter="url(#${id})">` + pose(n / fps, me) + '</g>'; };
  const tick = now => { at += Math.min(250, now - prev) / 1000; prev = now; const n = Math.floor(at * (me.run ? 24 : 12));
    if (n !== last) { me.k = Math.abs(me.to - me.k) < 0.02 ? me.to : me.k + (me.to - me.k) * 0.6; draw(last = n, me.run ? 24 : 12); }
    raf = requestAnimationFrame(tick); };
  me.live = on => { cancelAnimationFrame(raf); raf = 0; if (on) { prev = performance.now(); raf = requestAnimationFrame(tick); } };
  me.redraw = () => draw(0);
  return me;
}

/* ---------- the menu as cloth ---------- */
const DOG = [-150, 170, 330, 272], HER = [-125, -40, 250, 462];
const panel = menu.querySelector('.pull-panel'), him = menu.querySelector('.pull-dog'), holdY = () => him.offsetTop + him.offsetHeight * (BITE[1] - DOG[1]) / DOG[3], page = () => [...document.body.children].filter(e => e !== menu && !/^(SCRIPT|STYLE)$/.test(e.tagName) && !e.classList.contains('skip'));
let dogFig, liorFig, moved = [], open = false, x = 0, away = 1, raf = 0, times = 0, calls = 0, hy = 0;
const width = () => phone() ? innerWidth * 0.66 : Math.min(Math.max(innerWidth * 0.5, 470), 780);
const inOut = u => u < 0.5 ? 4 * u * u * u : 1 - (-2 * u + 2) ** 3 / 2, out = u => 1 - (1 - u) ** 2;
let lag = 0, v = 0, own = null;      // own: where he is once he has let go of the menu
function place() {      // x: how far the menu is pulled in. The edge follows his teeth at once; above and below it the cloth lags behind
  const w = innerWidth, h = innerHeight, L = Math.min(190, lag), pts = [];
  for (let i = 0; i <= 24; i++) { const y = h * i / 24, d = (y - hy) / (h * 0.3); pts.push(`${(w - x + (x > 1 ? L * (1 - Math.exp(-d * d)) + Math.sin(i * 1.9) * 1.6 + 1 : 2)).toFixed(1)} ${y.toFixed(1)}`); }
  panel.style.clipPath = `path("M${w + 2} 0L${pts.join('L')}L${w + 2} ${h}Z")`;
  him.style.translate = `${(own ?? -x + away * (him.offsetWidth + 20)).toFixed(1)}px 0`;
}
function play(toX, xAt, xMs, toAway, aAt, aMs) {
  cancelAnimationFrame(raf);
  return new Promise(done => {
    const t0 = performance.now(), x0 = x, a0 = away; let prev = t0;
    const step = now => {
      const t = now - t0, dt = Math.min(40, now - prev) / 1000, was = x; prev = now;
      const u = Math.min(1, Math.max(0, (t - xAt) / xMs)), w = Math.min(1, Math.max(0, (t - aAt) / aMs));
      x = x0 + (toX - x0) * inOut(u); away = a0 + (toAway - a0) * out(w);
      v += ((x - was) * 260 - lag * 150 - v * 15) * dt; lag += v * dt;
      if (u === 1 && w === 1 && Math.abs(lag) < 0.6 && Math.abs(v) < 6) { lag = v = 0; place(); done(); return; }
      if (u === 1 && w === 1 && toX === 0) { lag = v = 0; place(); done(); return; }
      place(); raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  });
}

/* closing: Lior calls, he lets go and runs in to her, and only when he is gone the menu closes */
const GONE = 720, SHUT = 1270;      // ms: he is out of sight, then the panel has closed. The opening the other way round; he has the whole menu to cross, so he gets longer
function come(fast) {
  cancelAnimationFrame(raf);
  return new Promise(done => {
    const t0 = performance.now(), x0 = x, from = -x + away * (him.offsetWidth + 20), to = him.offsetWidth + 30; let prev = t0, free = false, runs = false;
    const step = now => {
      const t = (now - t0) / fast, dt = Math.min(40, now - prev) / 1000, was = x; prev = now;
      if (!free && t > 30) { free = true; menu.classList.add('is-free'); dogFig.k = dogFig.to = 0; dogFig.redraw(); v -= 900; }      // the edge swings back when he opens his mouth
      if (!runs && t > 50) { runs = true; dogFig.walk = 1; dogFig.run = true; }
      const r = Math.min(1, Math.max(0, (t - 50) / (GONE - 50))), u = Math.min(1, Math.max(0, (t - GONE) / (SHUT - GONE)));
      own = from + (to - from) * r ** 1.25; x = x0 * (1 - inOut(u));
      v += ((x - was) * 200 - lag * 150 - v * 15) * dt; lag += v * dt;
      place();
      if (u === 1) { done(); return; }
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  });
}

/* ---------- what Lior says ---------- */
const bubble = menu.querySelector('.pull-say'), says = bubble.firstElementChild, links = [...menu.querySelectorAll('a[data-to]')], projects = links.filter(a => ART[a.dataset.to]);
const LINES = { work: 'The fun part.', about: 'That’s us.', contact: 'Say hi.' };
const QUICK = 0.85;      // once it has been seen
let hush = 0, tour = 0;
function say(a, line = 'Pick one.') {
  const art = a && ART[a.dataset.to];
  links.forEach(l => l.classList.toggle('is-on', l === a));
  if (art) says.innerHTML = art.replaceAll('{root}', menu.dataset.root); else says.textContent = a ? LINES[a.dataset.to] : line;
  if (a) bubble.href = a.href; else bubble.removeAttribute('href');
  if (liorFig) liorFig.to = 1;
  clearTimeout(hush); hush = setTimeout(() => { if (liorFig) liorFig.to = 0; }, 1500);
}
/* a finger can't point, so on a phone she goes through the projects once by herself. Tap her bubble or a name to open one */
function show(i = 0) {
  if (!open) return;
  say(projects[i]);
  if (i < projects.length) tour = setTimeout(show, 1700, i + 1);
}
const stopTour = () => clearTimeout(tour);
links.forEach(a => {
  a.addEventListener('pointerenter', () => { stopTour(); say(a); });
  a.addEventListener('focus', () => { if (a.matches(':focus-visible')) { stopTour(); say(a); } });
});

/* ---------- open and close ---------- */
async function toggle(to, keys, fast) {
  if (to === open) return;
  open = to; btn.setAttribute('aria-expanded', to); stopTour();
  if (!dogFig) { dogFig = figure(him, dog, DOG); liorFig = figure(menu.querySelector('.pull-her'), lior, HER); }
  if (to) {
    const fast = times++ ? 0.72 : 1, bar = innerWidth - doc.clientWidth;      // he is quicker once you have seen it
    own = null; menu.classList.remove('is-calling', 'is-free');
    moved = page();
    menu.classList.add('is-open'); doc.classList.add('is-pulled'); document.body.style.paddingRight = bar ? bar + 'px' : ''; doc.style.setProperty('--sb', bar + 'px');
    moved.forEach(e => { e.inert = true; });
    menu.style.setProperty('--open', width() + 'px');
    hy = holdY();
    say(null, 'Good boy, Arnon!'); dogFig.k = dogFig.to = 0; dogFig.walk = 1; dogFig.run = dogFig.flip = true; dogFig.redraw(); liorFig.redraw(); dogFig.live(true); liorFig.live(true);
    if (keys) menu.querySelector('.pull-close').focus({ preventScroll: true });
    wait(270 * fast).then(() => { if (open) { dogFig.run = dogFig.flip = false; dogFig.k = dogFig.to = 1; dogFig.redraw(); } });
    wait(450 * fast).then(() => { if (open) menu.classList.add('is-in'); });
    wait(920 * fast).then(() => { if (open) dogFig.walk = 0; });
    tour = phone() ? setTimeout(show, 2100) : setTimeout(say, 2300, null, 'Point at one, I’ll draw it.');
    if (still) { x = width(); away = 0; place(); } else await play(width(), 290 * fast, 620 * fast, 0, 0, 270 * fast);
  } else {
    menu.classList.remove('is-in');
    if (still) { x = 0; away = 1; place(); } else { menu.classList.add('is-calling'); say(null, 'Arnon, come!'); await come(fast || (calls++ ? QUICK : 1)); }
    if (open) return;
    reset(); if (keys) btn.focus({ preventScroll: true });
  }
}
function reset() {
  cancelAnimationFrame(raf); stopTour(); open = false; own = null; x = lag = v = 0; away = 1; place(); btn.setAttribute('aria-expanded', 'false');
  menu.classList.remove('is-open', 'is-in', 'is-calling', 'is-free'); doc.classList.remove('is-pulled'); document.body.style.paddingRight = ''; doc.style.removeProperty('--sb');
  moved.forEach(e => { e.inert = false; });
  if (dogFig) { dogFig.live(false); liorFig.live(false); }
}
btn.addEventListener('click', e => toggle(true, e.detail === 0));
menu.querySelector('.pull-close').addEventListener('click', e => toggle(false, e.detail === 0));
/* the strip of page that is left closes the menu; Escape closes it before it means "home"; dragging the page rests */
addEventListener('click', e => {
  if (!open) return;
  const a = e.target.closest && e.target.closest('.pull-menu a[href]');
  if (!e.target.closest || !e.target.closest('.pull-panel')) { e.preventDefault(); e.stopPropagation(); toggle(false); return; }
  if (!a || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const url = new URL(a.href);
  if (url.pathname.replace(/index\.html$/, '') !== location.pathname.replace(/index\.html$/, '')) {      // another page: she calls him first, and the page loads meanwhile
    if (still) return;
    e.preventDefault(); e.stopPropagation();
    const next = document.createElement('link'); next.rel = 'prefetch'; next.href = url.pathname; document.head.append(next);
    const link = links.find(l => l.href === a.href) || a;      // her bubble loses its link while she calls
    toggle(false, false, QUICK);
    setTimeout(() => link.click(), SHUT * QUICK - 330);      // the menu is no longer "open", so site.js takes this click and leaves as the menu shuts
    return;
  }
  e.preventDefault(); e.stopPropagation();
  toggle(false).then(() => { const to = url.hash && document.querySelector(url.hash); if (to) to.scrollIntoView({ behavior: still ? 'instant' : 'smooth' }); });
}, true);
addEventListener('keydown', e => { if (menu.classList.contains('is-open') && e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); toggle(false, true); } }, true);
addEventListener('pointerdown', e => { if (open) e.stopPropagation(); }, true);
addEventListener('resize', () => { if (!open) return; menu.style.setProperty('--open', width() + 'px'); hy = holdY(); cancelAnimationFrame(raf); x = width(); away = lag = v = 0; place(); });
addEventListener('pageshow', e => { if (e.persisted) reset(); });
})();
