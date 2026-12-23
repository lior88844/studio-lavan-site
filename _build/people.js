/* Arnon and Lior, standing and talking on the project pages. Made by _build/build.py from the drawing code in hero-animation.js:
   edit _build/people.js or the hero, not this file. Usage: <div data-person="arnon"></div> */
(() => {
'use strict';
/*KIT*/
const hd = p => `<ellipse cx="${f(p[0])}" cy="${f(p[1])}" rx="8" ry="9" ${W}/>`;
/* k: 0 arms down .. 1 the hand up while speaking */
function arnon(t, k, mood) {
  const F = FORMS.stand(t); F.x = 0;
  const wave = Math.sin(t * 5) * 6 * k, a = lerpPts([[50,-232],[63,-185],[56,-126]], [[50,-232],[104,-196],[92 + wave,-262]], k);
  F.aR = Lm(...a, 13, 15, 9);
  return drawRig(F, { expr: mood, look: [5, 0] });
}
function lior(t, k, mood) {
  const p = liorPose(1); p.x = 0; p.head += Math.sin(t * 4) * 1.2;
  const wave = Math.sin(t * 5) * 6 * k, l = lerpPts([[-34,134],[-60,185],[-50,238]], [[-34,134],[-96,170],[-100 + wave,110]], k), r = [[34,134],[60,185],[50,238]];
  return liorHair(0, p.head) + liorBody(p) + tube(l) + hd(l[2]) + tube(r) + hd(r[2]) + liorHead(0, p.head, mood, [-5, 0]);
}
let uid = 0;
document.querySelectorAll('[data-person]').forEach(el => {
  const me = el.dataset.person === 'arnon', id = 'person' + (++uid), first = !me && el.closest('.duo') ? 0.9 : 0.2;      // in the opening Lior answers
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '-125 -40 250 462');
  el.replaceChildren(svg);
  let at = 0, prev = 0, last = -1, raf = 0, seen = false;
  const draw = n => {
    const t = n / 12, w = el.closest('.card') ? t % 5.5 : t, k = ramp(w, first, first + 0.35) * (1 - ramp(w, first + 3.2, first + 3.7)), mood = k > 0.3 ? (me ? 'proud' : 'laugh') : 'neutral';
    svg.innerHTML = `<filter id="${id}" filterUnits="userSpaceOnUse" x="-125" y="-40" width="250" height="462"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${Math.floor(n / 3) % 5 + 1}"/><feDisplacementMap in="SourceGraphic" scale="2.4" xChannelSelector="R" yChannelSelector="G"/></filter><g filter="url(#${id})">${me ? arnon(t, k, mood) : lior(t, k, mood)}</g>`;
  };
  const tick = now => {
    at += Math.min(250, now - prev) / 1000; prev = now;
    const n = Math.floor(at * 12); if (n !== last) draw(last = n);
    raf = requestAnimationFrame(tick);
  };
  const update = () => { cancelAnimationFrame(raf); raf = 0; if (seen && !document.hidden) { prev = performance.now(); raf = requestAnimationFrame(tick); } };
  draw(0);
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; if (!seen) at = 0; update(); }).observe(el);      // rests off screen, speaks again when you come back
  document.addEventListener('visibilitychange', update);
});
})();
