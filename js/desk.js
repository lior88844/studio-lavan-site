/* Studio animation "me-front": a seamless loop, drawn live as SVG at 12 frames per second. No dependencies.
   Usage: <div data-scene="me-front"></div> <script src="me-front.js" defer></script>   Generated from hero.html by tools/build-web.mjs */
(() => {
'use strict';
const INK = '#141414';
const S = `stroke="${INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
const W = `fill="#fff" ${S}`;
const B = `fill="${INK}" ${S}`;
const L = `fill="none" ${S}`;
const WL = `fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"`;
const f = n => +n.toFixed(1);
function rng(seed) { return () => { seed |= 0; seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed);
  t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
function tube(p, w = 12) {
  const d = p.length === 3 ? `M${f(p[0][0])},${f(p[0][1])} Q${f(p[1][0])},${f(p[1][1])} ${f(p[2][0])},${f(p[2][1])}`
                           : `M${f(p[0][0])},${f(p[0][1])} L${f(p[1][0])},${f(p[1][1])}`;
  return `<path d="${d}" fill="none" stroke="${INK}" stroke-width="${w}" stroke-linecap="round"/>` +
         `<path d="${d}" fill="none" stroke="#fff" stroke-width="${w-6}" stroke-linecap="round"/>`;
}
const lerp = (a, b, k) => a + (b - a) * k;
const lerpPts = (A, B2, k) => A.map((p, i) => [lerp(p[0], B2[i][0], k), lerp(p[1], B2[i][1], k)]);
let ME_STYLE = { beard: 'trim', glasses: false };
const STUBBLE = `<pattern id="stub" width="3.6" height="3.6" patternUnits="userSpaceOnUse" patternTransform="rotate(25)"><circle cx="1.8" cy="1.8" r="1.15" fill="${INK}"/></pattern>`;
function meHead(cx, cy, expr = 'neutral', look = [0, 0]) {
  let g = `<defs>${STUBBLE}</defs>`;
  g += `<ellipse cx="${cx-34}" cy="${cy+2}" rx="7" ry="10" ${W}/><ellipse cx="${cx+34}" cy="${cy+2}" rx="7" ry="10" ${W}/>`;
  g += `<ellipse cx="${cx}" cy="${cy}" rx="34" ry="41" ${W}/>`;
  // bald: just a few buzz marks on top
  [[-14,-33],[-5,-36],[5,-36],[14,-33],[-9,-29],[9,-29],[0,-31]].forEach(([dx,dy]) =>
    g += `<line x1="${cx+dx}" y1="${cy+dy}" x2="${cx+dx+1.5}" y2="${cy+dy-2.5}" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"/>`);
  // full stubble beard: sideburns down to a rounded chin, with moustache; outlined so it has a shape, stippled inside
  // full beard as a solid black block: sideburns to chin with moustache, slimmer than the first version
  const beard = `M${cx-33},${cy-4} Q${cx-34},${cy+41} ${cx},${cy+43} Q${cx+34},${cy+41} ${cx+33},${cy-4}
        L${cx+29},${cy-3} Q${cx+29},${cy+17} ${cx+16},${cy+23} Q${cx},${cy+17} ${cx-16},${cy+23} Q${cx-29},${cy+17} ${cx-29},${cy-3} Z`;
  g += ME_STYLE.beard === 'trim' ? `<path d="${beard}" ${B}/>` : `<path d="${beard}" ${W}/><path d="${beard}" fill="url(#stub)"/>`;
  g += `<path d="M${cx+1+look[0]*.4},${cy-4} Q${cx+6+look[0]*.4},${cy+9} ${cx-1+look[0]*.4},${cy+11}" ${L}/>`;
  let eyes = '', mouth = '';
  if (expr === 'neutral') {
    eyes = `<circle cx="${cx-13}" cy="${cy-3}" r="3.2" fill="${INK}"/><circle cx="${cx+13}" cy="${cy-3}" r="3.2" fill="${INK}"/>
            <path d="M${cx-19},${cy-14} L${cx-8},${cy-15}" ${L}/><path d="M${cx+8},${cy-15} L${cx+19},${cy-14}" ${L}/>`;
    mouth = `<path d="M${cx-9},${cy+31} Q${cx},${cy+37} ${cx+9},${cy+31}" ${WL}/>`;
  } else if (expr === 'mischief') {
    eyes = `<circle cx="${cx-9}" cy="${cy-3}" r="3.2" fill="${INK}"/><circle cx="${cx+17}" cy="${cy-3}" r="3.2" fill="${INK}"/>
            <path d="M${cx-20},${cy-19} L${cx-7},${cy-15}" ${L}/><path d="M${cx+8},${cy-14} L${cx+20},${cy-14}" ${L}/>`;
    mouth = `<path d="M${cx-6},${cy+33} Q${cx+6},${cy+35} ${cx+13},${cy+27}" ${WL}/>`;
  } else if (expr === 'proud') {
    eyes = `<path d="M${cx-18},${cy-1} Q${cx-13},${cy-8} ${cx-8},${cy-1}" ${L}/><path d="M${cx+8},${cy-1} Q${cx+13},${cy-8} ${cx+18},${cy-1}" ${L}/>
            <path d="M${cx-19},${cy-17} Q${cx-13},${cy-20} ${cx-7},${cy-17}" ${L}/><path d="M${cx+7},${cy-17} Q${cx+13},${cy-20} ${cx+19},${cy-17}" ${L}/>`;
    mouth = `<path d="M${cx-13},${cy+28} Q${cx},${cy+44} ${cx+13},${cy+28} Z" fill="#fff" stroke="#fff" stroke-width="2" stroke-linejoin="round"/>`;
  } else if (expr === 'busted') {
    eyes = `<circle cx="${cx-13}" cy="${cy-3}" r="4.5" ${W}/><circle cx="${cx+13}" cy="${cy-3}" r="4.5" ${W}/>
            <circle cx="${cx-13}" cy="${cy-3}" r="1.6" fill="${INK}"/><circle cx="${cx+13}" cy="${cy-3}" r="1.6" fill="${INK}"/>
            <path d="M${cx-19},${cy-19} L${cx-8},${cy-16}" ${L}/><path d="M${cx+8},${cy-16} L${cx+19},${cy-19}" ${L}/>`;
    mouth = `<ellipse cx="${cx}" cy="${cy+32}" rx="4" ry="5" fill="#fff"/>`;
  } else if (expr === 'wow') {      // surprised: brows way up, wide eyes, round mouth
    eyes = `<circle cx="${cx-13}" cy="${cy-3}" r="5.5" ${W}/><circle cx="${cx+13}" cy="${cy-3}" r="5.5" ${W}/>
            <circle cx="${cx-13}" cy="${cy-3}" r="2" fill="${INK}"/><circle cx="${cx+13}" cy="${cy-3}" r="2" fill="${INK}"/>
            <path d="M${cx-20},${cy-17} Q${cx-14},${cy-24} ${cx-7},${cy-20}" ${L}/><path d="M${cx+7},${cy-20} Q${cx+14},${cy-24} ${cx+20},${cy-17}" ${L}/>`;
    mouth = `<ellipse cx="${cx}" cy="${cy+32}" rx="5" ry="6" fill="#fff"/>`;
  } else if (expr === 'whistle') {
    eyes = `<path d="M${cx-18},${cy-3} L${cx-8},${cy-3}" ${L}/><path d="M${cx+8},${cy-3} L${cx+18},${cy-3}" ${L}/>
            <path d="M${cx-19},${cy-17} Q${cx-13},${cy-21} ${cx-7},${cy-17}" ${L}/><path d="M${cx+7},${cy-17} Q${cx+13},${cy-21} ${cx+19},${cy-17}" ${L}/>`;
    mouth = `<circle cx="${cx+3}" cy="${cy+31}" r="3.4" fill="none" stroke="#fff" stroke-width="2.4"/>`;
  } else if (expr === 'hurt') {
    eyes = `<circle cx="${cx-13}" cy="${cy-2}" r="3" fill="${INK}"/><circle cx="${cx+13}" cy="${cy-2}" r="3" fill="${INK}"/>
            <path d="M${cx-20},${cy-11} L${cx-8},${cy-16}" ${L}/><path d="M${cx+8},${cy-16} L${cx+20},${cy-11}" ${L}/>`;
    mouth = `<path d="M${cx-8},${cy+34} Q${cx},${cy+28} ${cx+8},${cy+34}" ${WL}/>`;
  } else if (expr === 'squished') {
    eyes = `<path d="M${cx-19},${cy-8} L${cx-9},${cy-3} L${cx-19},${cy+2}" ${L}/><path d="M${cx+19},${cy-8} L${cx+9},${cy-3} L${cx+19},${cy+2}" ${L}/>`;
    mouth = `<path d="M${cx-10},${cy+32} q3,-4 6,0 q3,4 6,0 q3,-4 6,0" ${WL}/>`;
  }
  if (ME_STYLE.beard !== 'trim') mouth = mouth.replaceAll('#fff', INK);   // no solid beard: draw the mouth in ink
  let specs = '';
  if (ME_STYLE.glasses) specs = `<g fill="none" stroke="${INK}" stroke-width="2.4"><circle cx="${cx-13}" cy="${cy-3}" r="9.5"/><circle cx="${cx+13}" cy="${cy-3}" r="9.5"/>
      <path d="M${cx-3.5},${cy-4} Q${cx},${cy-7} ${cx+3.5},${cy-4} M${cx-22.5},${cy-5} L${cx-32},${cy-2} M${cx+22.5},${cy-5} L${cx+32},${cy-2}"/></g>`;
  return g + `<g transform="translate(${look[0]},${look[1]})">${eyes}</g>` + specs + mouth;
}
const HAIR_BASE = [[150,58],[176,61],[196,72],[209,92],[214,116],[211,140],[218,164],[220,190],[213,214],[198,228],
                   [150,234],[102,228],[87,214],[80,190],[82,164],[89,140],[86,116],[91,92],[104,72],[124,61]];
const HAIR = (() => {
  const r = rng(7), pts = [];
  const n = HAIR_BASE.length;
  for (let i = 0; i < n; i++) {
    const [x0,y0] = HAIR_BASE[i], [x1,y1] = HAIR_BASE[(i+1)%n];
    for (let k = 0; k < 2; k++) {
      const t = k / 2, x = lerp(x0,x1,t), y = lerp(y0,y1,t);
      const dx = x - 150, dy = y - 140, len = Math.hypot(dx,dy) || 1;
      const j = (r() - 0.35) * 11;
      pts.push([x + dx/len*j, y + dy/len*j]);
    }
  }
  const bulge = pts.map(() => 0.52 + r() * 0.5);   // arc radius factor: smaller = rounder bump
  const curls = [];
  [[2,-1],[7,1],[11,1],[16,-1],[27,1],[31,-1],[36,1],[38,-1]].forEach(([i,dir]) => {
    const [x,y] = pts[i]; const a = Math.atan2(y-140, x-150);
    curls.push({x, y, a, dir, s: 7 + r()*5});
  });
  const marks = [];
  for (let i = 0; i < 18; i++) {
    const a = r() * Math.PI * 2, rad = 40 + r() * 42;
    const x = 150 + Math.cos(a) * rad * 0.95, y = 140 + Math.sin(a) * rad * 1.05;
    if (y > 225 || y < 66) continue;
    marks.push({x, y, rot: r()*360, s: 4 + r()*3});
  }
  return {pts, bulge, curls, marks};
})();
function liorHair(cx, cy) {
  const ox = cx - 150, oy = cy - 112, P = HAIR.pts.map(([x,y]) => [x+ox, y+oy]);
  let d = `M${f(P[0][0])},${f(P[0][1])}`;
  for (let i = 1; i <= P.length; i++) {
    const [x0,y0] = P[i-1], [x,y] = P[i % P.length];
    const rr = Math.hypot(x-x0, y-y0) / 2 / Math.min(HAIR.bulge[i % P.length], 0.99);
    d += ` A${f(rr)},${f(rr)} 0 0 1 ${f(x)},${f(y)}`;
  }
  let g = `<path d="${d}Z" ${B}/>`;
  HAIR.curls.forEach(c => {             // stray ringlets poking out
    const x = c.x + ox, y = c.y + oy, deg = c.a * 180 / Math.PI, s = c.s, k = c.dir;
    g += `<path transform="translate(${f(x)},${f(y)}) rotate(${f(deg)})"
           d="M-2,0 C${f(s*.6)},${f(-s*.7*k)} ${f(s*1.5)},${f(-s*.2*k)} ${f(s*1.2)},${f(s*.4*k)} C${f(s*.9)},${f(s*.9*k)} ${f(s*.3)},${f(s*.6*k)} ${f(s*.55)},${f(s*.15*k)} C${f(s*.8)},${f(-s*.25*k)} ${f(s*1.9)},${f(-s*.1*k)} ${f(s*1.9)},${f(s*.5*k)}"
           fill="none" stroke="${INK}" stroke-width="3" stroke-linecap="round"/>`;
  });
  HAIR.marks.forEach(m => {             // little white curl marks inside the mass
    g += `<path transform="translate(${f(m.x+ox)},${f(m.y+oy)}) rotate(${f(m.rot)})" d="M${-m.s},0 a${m.s},${m.s} 0 0 1 ${2*m.s},0 q0,${f(m.s*.7)} ${f(-m.s*.6)},${f(m.s*.6)}"
           fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round"/>`;
  });
  return g;
}
function liorHead(cx, cy, expr = 'neutral', look = [0, 0]) {
  let g = '';
  g += `<ellipse cx="${cx}" cy="${cy}" rx="30" ry="37" ${W}/>`;
  g += `<path d="M${cx-30},${cy-4} Q${cx-30},${cy-38} ${cx},${cy-38} Q${cx+30},${cy-38} ${cx+30},${cy-4}
        Q${cx+20},${cy-24} ${cx+2},${cy-26} L${cx},${cy-33} L${cx-2},${cy-26} Q${cx-20},${cy-24} ${cx-30},${cy-4}Z" ${B}/>`;
  // a couple of loose curls over the forehead
  g += `<path d="M${cx-14},${cy-27} c-4,6 2,11 5,6 c2,-4 -4,-5 -3,1" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  g += `<path d="M${cx+19},${cy-23} c3,6 -2,10 -5,5" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  [-30, 30].forEach(dx => g += `<circle cx="${cx+dx}" cy="${cy+16}" r="6" fill="none" stroke="${INK}" stroke-width="5"/><circle cx="${cx+dx}" cy="${cy+16}" r="6" fill="none" stroke="#fff" stroke-width="2"/>`);
  [[-17,8],[-13,12],[-20,13],[13,12],[17,8],[20,13],[-4,4],[4,4]].forEach(([dx,dy]) =>
    g += `<circle cx="${cx+dx+look[0]*.3}" cy="${cy+dy}" r="1.1" fill="${INK}"/>`);
  g += `<path d="M${cx+look[0]*.4},${cy-4} Q${cx+5+look[0]*.4},${cy+8} ${cx-1+look[0]*.4},${cy+10}" ${L}/>`;
  let eyes = '', mouth = '';
  if (expr === 'neutral') {
    eyes = `<circle cx="${cx-12}" cy="${cy-4}" r="3" fill="${INK}"/><circle cx="${cx+12}" cy="${cy-4}" r="3" fill="${INK}"/>`;
    mouth = `<path d="M${cx-8},${cy+20} Q${cx},${cy+26} ${cx+8},${cy+20}" ${L}/>`;
  } else if (expr === 'laugh') {
    eyes = `<path d="M${cx-18},${cy-3} Q${cx-12},${cy-10} ${cx-6},${cy-3}" ${L}/><path d="M${cx+6},${cy-3} Q${cx+12},${cy-10} ${cx+18},${cy-3}" ${L}/>`;
    mouth = `<path d="M${cx-12},${cy+15} Q${cx},${cy+15} ${cx+12},${cy+15} Q${cx+10},${cy+31} ${cx},${cy+31} Q${cx-10},${cy+31} ${cx-12},${cy+15}Z" ${B}/>
             <path d="M${cx-8},${cy+17} L${cx+8},${cy+17}" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/>`;
  } else if (expr === 'unimpressed') {
    eyes = `<path d="M${cx-17},${cy-4} L${cx-7},${cy-4}" ${L}/><circle cx="${cx-11}" cy="${cy-2}" r="2.4" fill="${INK}"/>
            <path d="M${cx+7},${cy-4} L${cx+17},${cy-4}" ${L}/><circle cx="${cx+11}" cy="${cy-2}" r="2.4" fill="${INK}"/>
            <path d="M${cx+5},${cy-15} Q${cx+12},${cy-20} ${cx+19},${cy-14}" ${L}/>`;
    mouth = `<path d="M${cx-8},${cy+22} L${cx+8},${cy+20}" ${L}/>`;
  } else if (expr === 'focused') {
    eyes = `<circle cx="${cx-12}" cy="${cy-2}" r="3" fill="${INK}"/><circle cx="${cx+12}" cy="${cy-2}" r="3" fill="${INK}"/>
            <path d="M${cx-18},${cy-12} L${cx-7},${cy-9} M${cx+7},${cy-9} L${cx+18},${cy-12}" ${L}/>`;
    mouth = `<path d="M${cx+2},${cy+21} Q${cx+8},${cy+19} ${cx+10},${cy+22}" ${L}/><path d="M${cx+9},${cy+22} q4,2 3,6" ${L}/>`;
  } else if (expr === 'smug') {
    eyes = `<path d="M${cx-18},${cy-5} Q${cx-12},${cy+1} ${cx-6},${cy-5}" ${L}/><path d="M${cx+6},${cy-5} Q${cx+12},${cy+1} ${cx+18},${cy-5}" ${L}/>`;
    mouth = `<path d="M${cx-9},${cy+19} Q${cx+2},${cy+25} ${cx+10},${cy+15}" ${L}/>`;
  }
  return g + `<g transform="translate(${look[0]},${look[1]})">${eyes}</g>` + mouth;
}
function dress(cx, top, hem, sitting = false) {
  let g;
  if (!sitting) {
    g = `<path d="M${cx-30},${top} L${cx+30},${top} Q${cx+37},${top+22} ${cx+34},${top+38} L${cx+62},${hem} Q${cx},${hem+10} ${cx-62},${hem} L${cx-34},${top+38} Q${cx-37},${top+22} ${cx-30},${top}Z" ${W}/>`;
  } else {  // bodice down to the waist, then the skirt lying over the lap like a shelf, knees at the front edge
    g = `<path d="M${cx-54},${hem-30} L${cx+54},${hem-30} L${cx+58},${hem} Q${cx},${hem+6} ${cx-58},${hem} Z" ${W}/>`;
    g += `<path d="M${cx-30},${top} L${cx+30},${top} Q${cx+37},${top+22} ${cx+34},${top+38} L${cx+40},${hem-28} Q${cx},${hem-22} ${cx-40},${hem-28} L${cx-34},${top+38} Q${cx-37},${top+22} ${cx-30},${top}Z" ${W}/>`;
    g += `<path d="M${cx-30},${hem-14} Q${cx-18},${hem-6} ${cx-4},${hem-12} M${cx+6},${hem-12} Q${cx+20},${hem-5} ${cx+32},${hem-14}" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>`;
    hem = hem - 28;   // buttons stop at the waist
  }
  g += `<path d="M${cx-18},${top} L${cx},${top+32} L${cx+18},${top}" ${L}/>`;
  for (let y = top + 48; y < hem - 20; y += 28) g += `<circle cx="${cx}" cy="${y}" r="2.7" fill="${INK}"/>`;
  g += `<path d="M${cx+9},${top+44} L${cx+27},${top+44} L${cx+27},${top+61} Q${cx+18},${top+65} ${cx+9},${top+61}Z" ${L}/>`;
  g += `<path d="M${cx-34},${top+62} Q${cx},${top+68} ${cx+34},${top+62}" stroke="${INK}" stroke-width="1.6" fill="none" stroke-dasharray="4 5" stroke-linecap="round"/>`;
  g += `<path d="M${cx-51},${hem-9} Q${cx},${hem-1} ${cx+51},${hem-9}" stroke="${INK}" stroke-width="1.6" fill="none" stroke-dasharray="4 5" stroke-linecap="round"/>`;
  return g;
}
const FILTER = id => `<defs><filter id="${id}" x="-10%" y="-10%" width="120%" height="120%">
  <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="${typeof seed === 'undefined' ? 1 : seed}"/>
  <feDisplacementMap in="SourceGraphic" scale="3.2" xChannelSelector="R" yChannelSelector="G"/></filter></defs>`;
const ME_X = 280, ME_HEAD = [280, 178], LI_X = 520, LI_HEAD = [520, 163];
const FLOOR = 420, TABLE_TOP = 318;
const pop = (x, y, sx, sy, inner) => (sx <= 0.001 || sy <= 0.001) ? '' : `<g transform="translate(${x},${y}) scale(${f(sx)},${f(sy)}) translate(${-x},${-y})">${inner}</g>`;
function laptop(cx, y, logo, jit) {
  const o = jit;
  let g = `<rect x="${cx-42}" y="${y+o}" width="84" height="62" rx="5" ${W}/>`;
  g += `<path d="M${cx-48},${y+62+o} L${cx+48},${y+62+o} L${cx+44},${y+68+o} L${cx-44},${y+68+o} Z" ${B}/>`;
  if (logo === 'smile') g += `<circle cx="${cx}" cy="${y+30+o}" r="8" ${L}/><path d="M${cx-4},${y+32+o} Q${cx},${y+36+o} ${cx+4},${y+32+o}" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`;
  else g += `<path d="M${cx},${y+20+o} L${cx+3},${y+27+o} L${cx+10},${y+28+o} L${cx+5},${y+33+o} L${cx+6},${y+40+o} L${cx},${y+36+o} L${cx-6},${y+40+o} L${cx-5},${y+33+o} L${cx-10},${y+28+o} L${cx-3},${y+27+o} Z" fill="${INK}"/>`;
  return g;
}
let T = 13; const FPS = 12;
const clamp = x => Math.max(0, Math.min(1, x));
const ease = x => x * x * (3 - 2 * x);
const ramp = (t, a, b) => ease(clamp((t - a) / (b - a)));
const bump = (t, a, b) => between(t, a, b) ? Math.sin(Math.PI * (t - a) / (b - a)) : 0;
const between = (t, a, b) => t >= a && t < b;
const polyD = P => `M${P.map(p => f(p[0]) + ',' + f(p[1])).join(' L')}Z`;
function teePoly(cx, top, bottom) {
  return [[cx-46,top+8],[cx-40,top+1],[cx-16,top],[cx-8,top+5],[cx,top+6],[cx+8,top+5],[cx+16,top],[cx+40,top+1],[cx+46,top+8],
          [cx+58,top+42],[cx+45,top+48],[cx+45,bottom],[cx-45,bottom],[cx-45,top+48],[cx-58,top+42]];
}
const PH_ME = 235, PH_LI = 560;
const spring = (t, w = 13, d = 8) => t <= 0 ? 0 : 1 - Math.exp(-d * t) * Math.cos(w * t);
const TAU = Math.PI * 2;
const Lm = (p0, c, p1, w0, wm, w1) => ({ p: [p0, c, p1], w: [w0, wm, w1] });
function limbPath(l) {
  const [a, c, b] = l.p, w = l.w.map(x => Math.max(0, x)), n = 14, A = [], Z = [];
  let h = 0, tx = 0, ty = 1;
  for (let i = 0; i <= n; i++) {
    const u = i / n, v = 1 - u;
    const x = v*v*a[0] + 2*u*v*c[0] + u*u*b[0], y = v*v*a[1] + 2*u*v*c[1] + u*u*b[1];
    const dx = v*(c[0]-a[0]) + u*(b[0]-c[0]), dy = v*(c[1]-a[1]) + u*(b[1]-c[1]), m = Math.hypot(dx, dy);
    if (m > 0.01) { tx = dx/m; ty = dy/m; }
    h = (v*v*w[0] + 2*u*v*w[1] + u*u*w[2]) / 2;
    A.push([x - ty*h, y + tx*h]); Z.unshift([x + ty*h, y - tx*h]);
  }
  const cap = [];
  for (let i = 1; i < 6; i++) { const q = i / 6 * Math.PI; cap.push([b[0] - ty*h*Math.cos(q) + tx*h*Math.sin(q), b[1] + tx*h*Math.cos(q) + ty*h*Math.sin(q)]); }
  return polyD([...A, ...cap, ...Z]);
}
const ring = (cx, cy, rx, ry, start = -Math.PI/2) => Array.from({ length: 40 }, (_, i) => [cx + Math.cos(start + i/40*TAU) * rx, cy + Math.sin(start + i/40*TAU) * ry]);
function mk(o) {
  return Object.assign({
    tail: Lm([0,-150],[0,-150],[0,-150],0,0,0), neck: [0,-200], neckW: 16, shoe: 1, hand: 1, legInk: 0, crease: 0,
    head: { x: 0, y: -336, s: 1, r: 0 }, tr: { tx: 0, ty: 0, r: 0, sx: 1, sy: 1, px: 0, py: 0 }, x: PH_ME,
  }, o);
}
const teeTop = (top, bottom) => { const p = teePoly(0, top, bottom); return [...p.slice(4), ...p.slice(0, 4)]; };   // start at the neckline
const FORMS = {
  sit(t, up = 0) {        // on the chair, same place as the desk scene. up = arms flung up (falling)
    const fl = Math.sin(t * 40) * 10 * up;
    const arm = s => lerpPts([[s*50,-148],[s*60,-120],[s*24,-116]], [[s*48,-168],[s*100,-190],[s*(84+fl),-280]], up);
    return mk({ torso: teeTop(-194, -84), aL: Lm(...arm(-1), 12, 12, 12), aR: Lm(...arm(1), 12, 12, 12),
      lL: Lm([-25,-92],[-25,-50],[-26,-18], 38, 37, 36), lR: Lm([25,-92],[25,-50],[26,-18], 38, 37, 36),
      neck: [0,-188], head: { x: 0, y: -242, s: 1, r: 0 }, x: ME_X });
  },
  stand(t) {
    const b = Math.sin(t * 4) * 1.5;
    return mk({ torso: teeTop(-280 + b, -130), aL: Lm([-50,-232+b],[-63,-185],[-56,-126], 13, 15, 8), aR: Lm([50,-232+b],[63,-185],[56,-126], 13, 15, 8),
      lL: Lm([-22,-138],[-24,-70],[-27,-18], 42, 42, 40), lR: Lm([22,-138],[24,-70],[27,-18], 42, 42, 40), crease: 1,
      neck: [0,-274], head: { x: 0, y: -333 + b, s: 1, r: 0 } });
  },
  dog(t) {                // arms -> front legs, legs -> back legs
    const hop = Math.abs(Math.sin(t * 8)) * 16 * ramp(t, 0.5, 0.7) * (1 - ramp(t, 1.35, 1.55)), wag = Math.sin(t * 24) * 26;
    const body = [[88,-116],[92,-96],[82,-74],[50,-66],[0,-70],[-50,-66],[-84,-74],[-94,-98],[-84,-124],[-50,-134],[0,-130],[44,-138],[72,-140]];
    return mk({ torso: body.map(p => [p[0], p[1]]), aL: Lm([50,-86],[46,-50],[48,-9], 26, 20, 15), aR: Lm([76,-86],[80,-50],[78,-9], 26, 20, 15),
      lL: Lm([-74,-88],[-92,-54],[-76,-15], 38, 22, 17), lR: Lm([-46,-88],[-58,-54],[-40,-15], 38, 22, 17), shoe: 0.62,
      tail: Lm([-82,-114],[-112,-128],[-112+wag,-176], 16, 13, 7), neck: [66,-124], neckW: 30,
      head: { x: 84, y: -182, s: 0.95, r: Math.sin(t * 8) * 5 }, tr: { tx: 0, ty: -hop, r: -hop * 0.35, sx: 1, sy: 1, px: -70, py: 0 } });
  },
  ball(t) {
    const per = 0.56, u = ((t - 0.15) / per % 1 + 1) % 1, go = ramp(t, 0.12, 0.2), h = 4 * u * (1 - u);
    const sq = Math.max(0, 1 - h * 5) * go, st = Math.max(0, h - 0.2) * Math.abs(1 - 2*u) * 0.3 * go;
    const r = 74, sy = 1 - 0.3*sq + st, sx = 1 + 0.24*sq - st*0.7;
    const spin = t < 1.5 ? 360 * ramp(t, 0.25, 1.5) : 0;
    return mk({ torso: ring(0, -r, r, r), aL: Lm([-30,-r],[-40,-r],[-46,-r], 6, 6, 4), aR: Lm([30,-r],[40,-r],[46,-r], 6, 6, 4),
      lL: Lm([-14,-60],[-14,-50],[-14,-40], 6, 6, 4), lR: Lm([14,-60],[14,-50],[14,-40], 6, 6, 4), shoe: 0, hand: 0, neckW: 0, neck: [0,-r],
      head: { x: 0, y: -r - 4, s: 0.95, r: 0 },
      tr: { tx: 45 * Math.sin(ramp(t, 0.25, 1.5) * TAU), ty: -125*h*go + r*(1-sy), r: spin, sx, sy, px: 0, py: -r } });
  },
  bird(t) {               // arms -> wings
    const a = Math.sin(t * 19), fl = a * 74, go = ramp(t, 0.1, 0.5);
    const wing = s => Lm([s*30,-176],[s*88,-206 - fl*0.35],[s*146,-168 - fl], 30, 66, 5);
    return mk({ torso: ring(0, -140, 50, 64), aL: wing(-1), aR: wing(1), hand: 0,
      lL: Lm([-16,-84],[-20,-64],[-14 + a*3,-46], 5, 3, 3), lR: Lm([16,-84],[20,-64],[18 + a*3,-46], 5, 3, 3), shoe: 0.5, legInk: 1,
      tail: Lm([-20,-100],[-44,-78],[-66,-66 + a*6], 26, 24, 14), neck: [0,-190], neckW: 26,
      head: { x: 0, y: -228 + a*3, s: 0.95, r: Math.sin(t * 5) * 4 },
      tr: { tx: 48 * Math.sin(t * 2.7) * go, ty: (-62 + 34 * Math.cos(t * 5.4) + a * 9) * go, r: 9 * Math.cos(t * 2.7) * go, sx: 1, sy: 1, px: 0, py: -140 } });
  },
  cursor(t) {             // mouse pointer, tip up-right. Grabs the corner of Lior's selection box
    const k = 12.5, tip = cursorTip(t), press = cursorPress(t);
    const P = [[0,0],[0,17],[-4.2,13.1],[-7,19.6],[-9.6,18.5],[-6.8,12],[-12,12]].map(p => [p[0]*k, p[1]*k]);
    const z = Lm([-40,125],[-40,127],[-40,129], 4, 4, 3);
    return mk({ torso: P, aL: z, aR: z, lL: z, lR: z, tail: z, shoe: 0, hand: 0, neckW: 0, neck: [-44,120],
      head: { x: -43, y: 108, s: 0.72, r: 0 }, x: PH_ME,
      tr: { tx: tip[0] - PH_ME, ty: tip[1] - 420, r: 0, sx: 1 - 0.14*press, sy: 1 - 0.14*press, px: 0, py: 0 } });
  },
  rocket(t) {             // arms -> fins, legs -> flames
    const ign = ramp(t, 0.5, 0.75), fly = clamp((t - 1.05) / 0.62), sh = ign * (1 - clamp(fly*3)) * 3;
    const j = Math.sin(t * 70), fla = (30 + 80 * ign + 70 * fly) * (0.85 + 0.15 * j);
    const body = [[0,-322],[20,-294],[42,-252],[55,-205],[57,-160],[53,-115],[42,-74],[0,-70],[-42,-74],[-53,-115],[-57,-160],[-55,-205],[-42,-252],[-20,-294]];
    const fin = s => Lm([s*40,-128],[s*80,-110],[s*88,-44], 66, 30, 6);
    return mk({ torso: body, aL: fin(-1), aR: fin(1), hand: 0, shoe: 0, neckW: 0, neck: [0,-170],
      lL: Lm([-13,-74],[-20,-50],[-9 + j*3,-72 + fla], 30*ign+2, 26*ign, 2), lR: Lm([13,-74],[20,-50],[11 - j*3,-72 + fla*0.85], 30*ign+2, 26*ign, 2),
      head: { x: 0, y: -176, s: 0.84, r: 0 },
      tr: { tx: j * sh, ty: -42*ign*(1-fly) - 900*fly*fly + 14*bump(t, 0.85, 1.1), r: 0, sx: 1 - 0.12*clamp(fly*4) + 0.08*bump(t, 0.8, 1.1), sy: 1 + 0.16*clamp(fly*4) - 0.14*bump(t, 0.8, 1.1), px: 0, py: 0 } });
  },
};
function shoeG(x, y, s, side, rot = 0) {
  if (s < 0.06) return '';
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${(side*s).toFixed(3)},${s.toFixed(3)})"><path d="M-21,0 L22,0 Q34,8 30,18 L-18,18 Q-24,12 -21,0Z" ${W}/><path d="M-4,6 L16,10" ${L}/></g>`;
}
function rigParts(F, o = {}) {
  const lim = (l, sty) => `<path d="${limbPath(l)}" ${sty}/>`;
  const hand = l => F.hand < 0.1 ? '' : `<ellipse cx="${f(l.p[2][0])}" cy="${f(l.p[2][1] + 4)}" rx="${f(8*F.hand)}" ry="${f(9.5*F.hand)}" ${W}/>`;
  const t = F.tr, hx = F.head.x, hy = F.head.y;
  let g = '';
  const arms = lim(F.aL, W) + hand(F.aL) + lim(F.aR, W) + hand(F.aR);
  const feathers = !(o.bird > 0.3) ? '' : [F.aL, F.aR].map(l => [0.42, 0.6, 0.77].map(u => {
    const v = 1-u, x = v*v*l.p[0][0] + 2*u*v*l.p[1][0] + u*u*l.p[2][0], y = v*v*l.p[0][1] + 2*u*v*l.p[1][1] + u*u*l.p[2][1], w = v*v*l.w[0] + 2*u*v*l.w[1] + u*u*l.w[2];
    return `<path d="M${f(x)},${f(y + w*0.02)} L${f(x)},${f(y + w*0.44)}" ${L}/>`; }).join('')).join('');
  g += lim(F.tail, B);
  g += lim(F.lL, F.legInk ? B : W) + lim(F.lR, F.legInk ? B : W);
  if (F.crease > 0.3) g += [F.lL, F.lR].map(l => `<path d="M${f(l.p[0][0])},${f(l.p[0][1]+18)} Q${f(l.p[1][0])},${f(l.p[1][1])} ${f(l.p[2][0])},${f(l.p[2][1]-12)}" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round" opacity="${f(clamp(F.crease))}"/>`).join('');
  const sr = F.shoeR || [0, 0];
  g += shoeG(F.lL.p[2][0], F.lL.p[2][1], F.shoe, o.dog > 0.5 || o.run ? 1 : -1, sr[0]) + shoeG(F.lR.p[2][0], F.lR.p[2][1], F.shoe, 1, sr[1]);
  if (F.near) g += lim(F.aL, W) + hand(F.aL);          // running: one arm behind, one in front
  else if (!o.armsFront) g += arms + feathers;
  if (F.neckW > 3) g += lim(Lm([hx, hy + 30], [(hx + F.neck[0])/2, (hy + 30 + F.neck[1])/2], [F.neck[0], F.neck[1] + 4], F.neckW, F.neckW, F.neckW), W);
  g += `<path d="${polyD(F.torso)}" ${B}/>`;
  if (F.near) {
    const [a, c, b2] = F.aR.p, m = lerpPts([a, c], [c, b2], 0.24), e = lerpPts([m[0]], [m[1]], 0.24)[0];
    g += lim(F.aR, W) + hand(F.aR) + lim(Lm(a, m[0], e, 24, 24, 23), B);      // sleeve
  }
  if (o.ball > 0.2) g += `<g opacity="${f(clamp(o.ball))}"><path d="M-48,-128 Q-22,-74 -48,-20 M48,-128 Q22,-74 48,-20 M-73,-74 L-36,-74 M36,-74 L73,-74" ${WL}/></g>`;
  if (o.rocket > 0.2) g += pop(f(hx), f(hy), clamp(o.rocket), clamp(o.rocket), `<circle cx="${f(hx)}" cy="${f(hy)}" r="46" ${W}/><path d="M-44,-104 Q0,-92 44,-104 M-24,-280 Q0,-270 24,-280" ${WL}/>`);
  // head + the bits that only some animals have
  const d = clamp(o.dog || 0), b = clamp(o.bird || 0);
  let h = meHead(0, 0, o.expr || 'neutral', o.look || [0, 0]);
  if (d > 0.1) {
    h += pop(-28, -22, d, d, `<path d="M-22,-34 Q-58,-36 -56,14 Q-50,30 -38,14 Q-34,-8 -22,-34Z" ${B}/>`) + pop(28, -22, d, d, `<path d="M22,-34 Q58,-36 56,14 Q50,30 38,14 Q34,-8 22,-34Z" ${B}/>`);
    h += pop(0, 3, d, d, `<ellipse cx="0" cy="8" rx="9" ry="6.5" fill="${INK}"/>`) + pop(4, 36, d, d, `<path d="M-3,35 L-3,50 Q4,60 11,50 L11,35 Z" ${W}/><path d="M4,37 L4,48" stroke="${INK}" stroke-width="1.6"/>`);
  }
  if (b > 0.1) h += pop(0, 6, b, b, `<path d="M-11,1 Q0,-7 11,1 L0,22 Z" ${W}/><path d="M-9,4 Q0,9 9,4" stroke="${INK}" stroke-width="2" fill="none"/>`)
      + pop(0, -38, b, b, `<path d="M-2,-40 Q-14,-54 -8,-64 M1,-41 Q0,-58 8,-68 M4,-40 Q14,-50 22,-54" ${L}/>`);
  if (o.helmet) h += helmetMe();
  const head = `<g transform="translate(${f(hx)},${f(hy)}) rotate(${f(F.head.r)}) scale(${F.head.s.toFixed(3)})">${h}</g>`;
  const wrap = s => `<g transform="translate(${f(F.x + t.tx)},${f(FLOOR + t.ty)}) translate(${f(t.px)},${f(t.py)}) scale(${t.sx.toFixed(3)},${t.sy.toFixed(3)}) rotate(${f(t.r)}) translate(${f(-t.px)},${f(-t.py)})">${s}</g>`;
  return { body: wrap(g), arms: o.armsFront ? wrap(arms) : '', head: wrap(head) };
}
const drawRig = (F, o) => { const r = rigParts(F, o); return r.body + r.arms + r.head; };
function liorPose(k) {
  const L2 = (a, b) => lerp(a, b, k);
  return { k, x: L2(LI_X, PH_LI), top: L2(220, 118), waist: L2(334, 186), shTop: L2(332, 180), shW: L2(54, 39), hem: L2(362, 336), hemW: L2(58, 62), head: L2(LI_HEAD[1], 62) };
}
function liorBody(p) {
  const c = p.x, T0 = p.top, pl = P => P.map(q => f(q[0]) + ',' + f(q[1])).join(' L');
  let g = `<path d="M${f(c-7)},${f(p.head+34)} L${f(c-7)},${f(T0+2)} M${f(c+7)},${f(p.head+34)} L${f(c+7)},${f(T0+2)}" ${L}/>`;
  const sway = p.sway || 0;
  if (!p.noLegs) g += [-1, 1].map(s => `<path d="M${f(c+s*22)},${f(p.hem-2)} L${f(c+s*22)},${FLOOR-6} L${f(c+s*31)},${FLOOR} L${f(c+s*9)},${FLOOR} L${f(c+s*11)},${FLOOR-6} L${f(c+s*11)},${f(p.hem-2)}" ${W}/>`).join('');
  g += `<path d="M${pl([[c-p.shW,p.shTop],[c+p.shW,p.shTop],[c+p.hemW+sway*0.5,p.hem]])} Q${f(c+sway)},${f(p.hem+9)} ${f(c-p.hemW+sway)},${f(p.hem)} Z" ${W}/>`;
  g += `<path d="M${pl([[c-30,T0],[c+30,T0]])} Q${f(c+37)},${f(T0+22)} ${f(c+34)},${f(T0+38)} L${f(c+40)},${f(p.waist)} Q${f(c)},${f(p.waist+6)} ${f(c-40)},${f(p.waist)} L${f(c-34)},${f(T0+38)} Q${f(c-37)},${f(T0+22)} ${f(c-30)},${f(T0)}Z" ${W}/>`;
  g += `<path d="M${f(c-18)},${f(T0)} L${f(c)},${f(T0+32)} L${f(c+18)},${f(T0)}" ${L}/>`;
  g += `<path d="M${f(c+9)},${f(T0+42)} l17,0 l0,15 q-9,4 -17,0Z" ${L}/>`;
  [48, 76].forEach(y => g += `<circle cx="${f(c)}" cy="${f(T0+y)}" r="2.7" fill="${INK}"/>`);
  if (p.k > 0.4) [104, 132, 160, 188].forEach(y => { if (T0 + y < p.hem - 8) g += `<circle cx="${f(c + sway * 0.75 * clamp((T0+y-p.waist)/(p.hem-p.waist)))}" cy="${f(T0+y)}" r="${f(2.7*clamp((p.k-0.4)*2))}" fill="${INK}"/>`; });
  g += `<path d="M${f(c-p.hemW+6+sway)},${f(p.hem-9)} Q${f(c+sway)},${f(p.hem)} ${f(c+p.hemW-6+sway*0.5)},${f(p.hem-9)}" stroke="${INK}" stroke-width="1.6" fill="none" stroke-dasharray="4 5" stroke-linecap="round"/>`;
  return g;
}
const BOX = { x: 452, y: -6, r: 642, b: 430 };
function boxStretch(u) {   // how far I drag the corner of her selection box (u = seconds since I became a cursor)
  return 78 * ease(clamp((u-0.85)/0.3)) - 150 * ease(clamp((u-1.35)/0.22)) + 130 * ease(clamp((u-1.72)/0.2)) - 58 * spring(u-2.1, 22, 6);
}
function cursorTip(u) {
  const k = ramp(u, 0.35, 0.75), s = boxStretch(u), away = ramp(u, 2.3, 2.7);
  return [lerp(lerp(330, BOX.x - s, k), 330, away), lerp(lerp(130, BOX.y, k), 110, away) + Math.sin(u*5)*5*(1-k)];
}
const cursorPress = u => ramp(u, 0.76, 0.84) * (1 - ramp(u, 2.08, 2.16));
function burst(x, y, rx, ry, u, n, len = 34) {
  let d = '';
  for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * TAU, r0 = 1 + 0.55 * u, l = len * (1 - u) * (i % 2 ? 1 : 0.6); d += `M${f(x + Math.cos(a)*rx*r0)},${f(y + Math.sin(a)*ry*r0)} l${f(Math.cos(a)*l)},${f(Math.sin(a)*l)} `; }
  return `<path d="${d}" ${L}/>`;
}
function runLeg(ph, hip, A, H, knee) {
  ph = ((ph % TAU) + TAU) % TAU;
  const ground = ph < Math.PI, u = (ph % Math.PI) / Math.PI, lift = ground ? 0 : Math.sin(u * Math.PI);
  const foot = [hip[0] + A * Math.cos(ph), -H * lift * (1.25 - 0.5 * u)];
  const rot = ground ? lerp(-18, 0, clamp(u * 4)) + 40 * ramp(u, 0.65, 1) : lerp(40, -18, ease(u)) + 45 * Math.sin(u * Math.PI) * (1 - u);
  return { foot, rot, mid: [(hip[0] + foot[0]) / 2 + knee * (0.6 + lift), (hip[1] + foot[1]) / 2 - 10 * lift] };
}
FORMS.run = (t, wave = 0, flail = 0) => {
  const ph = t * TAU * 2.4, hip = [0, -140], lean = y => (-y - 140) * 0.2;
  const a = runLeg(ph, [hip[0] - 6, hip[1]], 76, 78, 34), b = runLeg(ph + Math.PI, [hip[0] + 6, hip[1]], 76, 78, 34);
  const sw = Math.cos(ph), sh = [lean(-244) - 2, -244];
  const arm = s => [[sh[0], sh[1]], [sh[0] - 46 + s*22, sh[1] + 104], [sh[0] + 14 + s*58, sh[1] + 76 - 46 * Math.max(0, s)]];
  const waveArm = [[sh[0], sh[1]], [sh[0] - 70, sh[1] + 6], [sh[0] - 84 + Math.sin(t * 22) * 18, sh[1] - 88]];
  const fl = s => [[sh[0], sh[1]], [sh[0] + s*55, sh[1] - 20], [sh[0] + s*80, sh[1] - 78 + Math.sin(t*30 + s) * 20]];
  const aL = lerpPts(arm(-sw), fl(-1), flail), aR = lerpPts(lerpPts(arm(sw), waveArm, wave), fl(1), flail);
  return mk({ torso: teeTop(-280, -130).map(([x, y]) => [x * (y < -225 ? 0.72 : 0.82) + lean(y), y]),
    aL: Lm(...aL, 14, 14, 9), aR: Lm(...aR, 15, 15, 9), near: true,
    lL: Lm([hip[0]-8, hip[1]], a.mid, [a.foot[0], a.foot[1]-18], 42, 34, 24), lR: Lm([hip[0]+8, hip[1]], b.mid, [b.foot[0], b.foot[1]-18], 42, 34, 24), shoeR: [a.rot, b.rot],
    neck: [lean(-272), -272], head: { x: lean(-333) + 4, y: -331, s: 1, r: 4 + Math.sin(ph * 2) * 2 },
    tr: { tx: 0, ty: -16 * Math.abs(Math.cos(ph)), r: 0, sx: 1, sy: 1, px: 0, py: -180 }, x: 0 });
};
const tile = (x, s, P = 1300, m = 200) => (((x - s) % P) + P) % P - m;
const helmetMe = (dx = 0, dy = 0, r = 0) => `<g transform="translate(${f(dx)},${f(dy)}) rotate(${f(r)})"><path d="M-37,-20 Q-38,-60 0,-61 Q38,-60 37,-20 Z" ${W}/><path d="M-47,-20 Q0,-30 47,-20 Q49,-13 43,-13 Q0,-22 -43,-13 Q-49,-13 -47,-20Z" ${W}/><path d="M-9,-60 L-8,-29 M9,-60 L8,-29" ${L}/></g>`;
const helmetLi = `<path d="M-54,-24 Q-56,-84 0,-86 Q56,-84 54,-24 Z" ${W}/><path d="M-68,-24 Q0,-38 68,-24 Q71,-15 64,-15 Q0,-28 -64,-15 Q-71,-15 -68,-24Z" ${W}/><path d="M-12,-85 L-11,-35 M12,-85 L11,-35" ${L}/>`;
function keyed(t, K) {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i-1][1], K[i][1], ease((t - K[i-1][0]) / (K[i][0] - K[i-1][0])));
  return K[K.length-1][1];
}
const PIECE = {       // every piece drawn around its own centre; w,h = its selection box
  hair:  { w: 172, h: 190, g: () => liorHair(0, -12) + `<ellipse cx="0" cy="-10" rx="29" ry="36" fill="#fff" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"/>` },
  beard: { w: 84, h: 64, g: () => `<g transform="translate(0,-19)"><path d="M-33,-4 Q-34,41 0,43 Q34,41 33,-4 L29,-3 Q29,17 16,23 Q0,17 -16,23 Q-29,17 -29,-3 Z" ${B}/><path d="M-13,28 Q0,44 13,28 Z" fill="#fff"/></g>` },
  tee:   { w: 136, h: 168, g: () => `<path d="${polyD(teeTop(-75, 75))}" ${B}/>` },
  dress: { w: 148, h: 236, g: () => { const p = liorPose(1); p.x = 0; p.head = p.top - 34; p.noLegs = true; return `<g transform="translate(0,-227)">${liorBody(p)}</g>`; } },
  hatMe: { w: 110, h: 62, g: () => helmetMe(0, 41) },
  hatLi: { w: 150, h: 84, g: () => `<g transform="translate(0,54)">${helmetLi}</g>` },
};
const pieceAt = (n, x, y, s, r = 0) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(r)}) scale(${s.toFixed(3)})">${PIECE[n].g()}</g>`;
const TYP_DUR = 6.5, TYP_X = 200;
function drawTyping(t) {
  const think = ramp(t, 2.25, 2.6) * (1 - ramp(t, 5.0, 5.25)), idea = t >= 4.5 && t < 5.1, pop1 = t >= 4.5 ? Math.exp(-7 * (t - 4.5)) * Math.cos((t - 4.5) * 26) : 0;
  const key = (1 - ramp(t, 2.0, 2.15)) + ramp(t, 5.2, 5.3), ph = t * TAU * 4, hard = t > 5.2 ? 1.5 : 1;          // 4 keystrokes a second per hand
  const tapN = Math.max(0, Math.sin(ph)) * 13 * key * hard, tapF = Math.max(0, -Math.sin(ph)) * 13 * key * hard;
  const lean = lerp(0.15, -0.09, think) + 0.1 * (idea ? 1 - Math.max(0, pop1) : 0), at = y => (-y - 130) * lean, breathe = Math.sin(t / TYP_DUR * TAU * 3) * 1.5;
  const tilt = keyed(t, [[2.3, 4], [2.65, 11], [3.3, 11], [3.6, -12], [4.2, -12], [4.45, 0], [5.0, 0], [5.25, 4]]) + Math.sin(ph / 2) * 1.6 * key;
  const side = keyed(t, [[2.3, 0], [2.65, 9], [3.3, 9], [3.6, -9], [4.2, -9], [4.45, 0]]);                        // the head really moves from side to side
  const hx = at(-333) + 4 + side, hy = -333 + breathe + Math.abs(tilt) * 0.3 - 12 * Math.max(0, pop1) + Math.abs(Math.sin(ph / 2)) * 2 * key;
  const sh = [at(-244), -242 + breathe], keys = x => 128 + x, rub = Math.sin(t * TAU * 3) * 4 * ramp(t, 2.6, 2.75) * (1 - ramp(t, 4.4, 4.5));
  const typeN = [sh, [sh[0] + 26, -150], [keys(22) + Math.sin(ph / 4) * 8, -186 - tapN]], chin = [sh, [sh[0] + 112, -176], [hx + 15 + rub, hy + 47]], up = [sh, [sh[0] + 128, -190], [sh[0] + 92, -286]];
  const arm = lerpPts(lerpPts(typeN, chin, think), up, spring(t - 4.48, 16, 9) * (1 - ramp(t, 5.0, 5.2)));
  const far = [[sh[0] + 14, sh[1]], [sh[0] + 48, -160], [keys(2) + Math.cos(ph / 4) * 5, -186 - tapF - 5 * Math.max(0, Math.sin(t * TAU * 2)) * think]];
  const F = mk({ torso: teeTop(-280 + breathe, -126).map(([x, y]) => [x * (y < -225 ? 0.74 : 0.84) + at(y), y]), aL: Lm(...far, 14, 14, 9), aR: Lm(...arm, 15, 15, 9), near: true,
    lL: Lm([8, -132], [112, -152], [76, -18], 42, 38, 30), lR: Lm([0, -132], [132, -152], [98, -18 - 5 * Math.max(0, Math.sin(t * TAU * 2)) * (1 - think)], 42, 38, 30), shoeR: [0, -8 * Math.max(0, Math.sin(t * TAU * 2)) * (1 - think)],
    neck: [at(-272), -272], head: { x: hx, y: hy, s: 1, r: tilt }, x: TYP_X });
  const o = { expr: 'neutral', look: [5, 4], run: true };
  if (between(t, 2.05, 2.5)) o.look = [4, 0];
  if (between(t, 2.5, 3.45)) o.look = [6, -5];
  if (between(t, 3.45, 4.3)) { o.expr = 'mischief'; o.look = [-5, -5]; }
  if (between(t, 4.3, 4.5)) o.look = [0, -6];
  if (idea) { o.expr = t < 4.75 ? 'wow' : 'proud'; o.look = [3, -3]; }
  if (between(t, 5.2, 6.1)) { o.expr = 'proud'; o.look = [5, 2]; }

  const P = (x, y) => `${f(TYP_X + x)},${f(FLOOR + y)}`, poly = (pts, sty) => `<path d="M${pts.map(q => P(...q)).join(' L')} Z" ${sty}/>`;
  let g = `<path d="M${P(-150, 0)} L${P(390, 0)}" ${L}/>`;
  /* chair */
  const bk = lerp(0, -9, think);
  g += `<path d="M${P(0, -104)} L${P(0, -30)} M${P(-44, -12)} Q${P(0, -42)} ${P(44, -12)}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/>` + [-44, 0, 44].map(x => `<circle cx="${TYP_X + x}" cy="${FLOOR - 7}" r="7" ${W}/>`).join('');
  g += `<g transform="rotate(${f(bk)} ${TYP_X - 40} ${FLOOR - 108})"><path d="M${P(-36, -110)} Q${P(-66, -116)} ${P(-64, -160)}" stroke="${INK}" stroke-width="6" fill="none" stroke-linecap="round"/><rect x="${TYP_X - 74}" y="${FLOOR - 232}" width="18" height="88" rx="9" ${W}/></g>` + `<rect x="${TYP_X - 48}" y="${FLOOR - 118}" width="100" height="16" rx="8" ${W}/>`;
  /* desk, laptop, coffee */
  const jit = key * Math.sin(ph) * 0.6 * hard;
  g += `<path d="M${P(150, -160)} L${P(142, 0)} M${P(336, -160)} L${P(344, 0)}" stroke="${INK}" stroke-width="6" stroke-linecap="round"/><rect x="${TYP_X + 100}" y="${FLOOR - 172}" width="270" height="12" rx="4" ${W}/>`;
  const cup = [312, -172]; g += `<path d="M${P(cup[0] + 14, -200)} q17,0 15,11 q-3,10 -17,8" ${L}/><path d="M${P(cup[0] - 16, -207)} l32,0 l-3,33 l-26,0 Z" ${B}/>`;
  g += [-6, 7].map((x, i) => { let d = ''; for (let k = 0; k <= 8; k++) d += `${k ? 'L' : 'M'}${P(cup[0] + x + Math.sin(k * 0.9 - t / TYP_DUR * TAU * 6 + i) * 4, -216 - k * 4)} `; return `<path d="${d}" ${L}/>`; }).join('');
  g += `<g transform="translate(0,${f(jit)})">` + poly([[112, -174], [214, -174], [236, -190], [134, -190]], W) + poly([[110, -173], [216, -173], [214, -168], [112, -168]], B) + `<path d="M${P(134, -185)} L${P(212, -185)} M${P(128, -180)} L${P(205, -180)}" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>`
    + poly([[214, -174], [236, -190], [262, -276], [240, -260]], W) + poly([[220, -183], [234, -195], [256, -266], [242, -255]], `fill="none" stroke="${INK}" stroke-width="1.8" stroke-linejoin="round"`) + '</g>';
  if (between(t, 4.58, 5.08)) g += tube([[TYP_X + arm[2][0], FLOOR + arm[2][1]], [TYP_X + arm[2][0] + 1, FLOOR + arm[2][1] - 10], [TYP_X + arm[2][0] + 2, FLOOR + arm[2][1] - 22]], 9);      // finger up: I've got it
  g += drawRig(F, o);
  if (key > 0.5) { const n = Math.round(t * 12) % 3; if (n < 2) g += [[-1, -24], [0, -32], [1, -24]].map(([s, y]) => `<path d="M${P(158 + s * 17, -192 + y * (0.65 + n * 0.25))} l${s * 5},-8" ${L}/>`).join(''); }       // clickety-clack

  /* what is going on in my head */
  const cl = spring(t - 2.75, 13, 8) * (1 - ramp(t, 5.0, 5.16)), cx = TYP_X + 196, cy = 76;
  [[62, 78, 5, 2.62], [84, 72, 8, 2.69]].forEach(([x, y, r, a]) => { const k = spring(t - a, 14, 8) * (1 - ramp(t, 4.95, 5.1)); if (k > 0.02) g += `<circle cx="${TYP_X + x}" cy="${y}" r="${f(r * k)}" ${W}/>`; });
  if (cl > 0.02) {
    let inner = '';
    if (t < 4.5) inner = [0, 1, 2].map(i => { const on = t > 2.95 + i * 0.16, b = Math.max(0, Math.sin((t - 2.95 - i * 0.16) * TAU * 1.3)) * 9; return on ? `<circle cx="${cx - 26 + i * 26}" cy="${f(cy - b + 2)}" r="6.5" fill="${INK}"/>` : ''; }).join('');
    else { const k = spring(t - 4.5, 15, 8); inner = pop(cx, cy + 24, k, k, `<path d="M${cx - 11},${cy + 10} Q${cx - 24},${cy - 4} ${cx - 20},${cy - 16} Q${cx - 14},${cy - 32} ${cx},${cy - 32} Q${cx + 14},${cy - 32} ${cx + 20},${cy - 16} Q${cx + 24},${cy - 4} ${cx + 11},${cy + 10} Z" ${W}/><path d="M${cx - 7},${cy + 9} L${cx - 6},${cy - 8} L${cx},${cy - 2} L${cx + 6},${cy - 8} L${cx + 7},${cy + 9}" ${L}/><rect x="${cx - 10}" y="${cy + 10}" width="20" height="13" rx="4" ${B}/>`); }
    const q = 1 + 0.12 * Math.max(0, pop1);
    g += pop(cx, cy, cl * q, cl * q, `<path d="M${cx - 62},${cy + 30} Q${cx - 92},${cy + 22} ${cx - 80},${cy - 4} Q${cx - 88},${cy - 34} ${cx - 54},${cy - 34} Q${cx - 34},${cy - 60} ${cx - 2},${cy - 46} Q${cx + 34},${cy - 62} ${cx + 52},${cy - 34} Q${cx + 88},${cy - 34} ${cx + 80},${cy - 2} Q${cx + 92},${cy + 24} ${cx + 58},${cy + 32} Q${cx + 34},${cy + 52} ${cx + 4},${cy + 40} Q${cx - 34},${cy + 54} ${cx - 62},${cy + 30} Z" ${W}/>` + inner);
  }
  if (between(t, 4.5, 4.75)) g += burst(cx, cy, 92, 64, (t - 4.5) / 0.25, 14, 18);
  return { g, cam: [30, -12, 600, 450] };
}
const FRONT_DUR = 5;
function drawFront(t) {
  const X = 200, D = 330, F = FORMS.sit(0); F.x = X;                       // D = desk line
  const key = 1 - ramp(t, 1.85, 2.0) + ramp(t, 4.0, 4.12), ph = t * TAU * 2, tapL = Math.max(0, Math.sin(ph)) * key, tapR = Math.max(0, -Math.sin(ph)) * key;     // calm: 2 small taps a second per hand
  const tilt = keyed(t, [[1.95, 0], [2.4, 6], [3.4, 7], [3.8, 0]]), side = keyed(t, [[1.95, 0], [2.4, 5], [3.4, 5], [3.8, 0]]);
  const nod = Math.sin(Math.PI * clamp((t - 3.7) / 0.42)) * 5, up = ramp(t, 1.95, 2.2) * (1 - ramp(t, 3.5, 3.75)) * 3;
  F.aL = Lm([-49, -156], [-88 - 2.5 * tapL, -100 - 5 * tapL], [-40, -101 - 2 * tapL], 12, 16, 11); F.aR = Lm([49, -156], [88 + 2.5 * tapR, -100 - 5 * tapR], [40, -101 - 2 * tapR], 12, 16, 11);
  F.tr.ty = -up * 0.4;
  F.head.x = side; F.head.r = tilt + Math.sin(t / 2.5 * TAU) * 1.2 * key; F.head.y = -246 - up + nod;
  const o = { expr: 'neutral', look: [0, 3] };
  if (between(t, 0, 1.95)) o.look = [Math.sin(t / 1.95 * TAU) > 0.5 ? 2 : Math.sin(t / 1.95 * TAU) < -0.5 ? -2 : 0, 3];      // reading along
  if (between(t, 1.95, 2.15)) o.look = [2, 0];
  if (between(t, 2.15, 3.55)) o.look = [5, -5];
  if (between(t, 3.55, 4.6)) { o.expr = 'proud'; o.look = [0, 0]; }
  let g = `<clipPath id="desk"><rect x="0" y="0" width="400" height="${D}"/></clipPath><g clip-path="url(#desk)">${drawRig(F, o)}</g>`;
  g += `<path d="M${X - 51},${D - 4} L${X - 48},${D - 59} Q${X - 47},${D - 66} ${X - 40},${D - 66} L${X + 40},${D - 66} Q${X + 47},${D - 66} ${X + 48},${D - 59} L${X + 51},${D - 4} Z" ${W}/><circle cx="${X}" cy="${D - 36}" r="6" fill="${INK}"/>`;
  g += `<path d="M${X - 118},${D} L${X + 118},${D}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;
  return { g, cam: [70, 120, 260, 220], calm: true };
}
/* Lior at the same desk as Arnon, in her own words of the same drawing code. Goes into js/desk.js, after drawFront(). */
function drawDesk(t) {
  const his = drawFront(t), X = 414, D = 330, HEAD = 184, p = liorPose(0);
  p.x = X; p.head = HEAD; p.top = HEAD + 57; p.noLegs = true;
  const glance = ramp(t, 2.5, 2.7) * (1 - ramp(t, 4.25, 4.45));                          // he drifts off, she looks over and laughs, both go back to work
  const key = 1 - ramp(t, 2.4, 2.55) + ramp(t, 4.4, 4.52), ph = t * TAU * 2 + 1.1, tap = s => Math.max(0, s * Math.sin(ph)) * key;
  const arm = s => { const k = tap(s); return tube([[X + s * 33, p.top + 15], [X + s * (92 + 2 * k), D - 16 - 5 * k], [X + s * 42, D - 11 - 2 * k]], 15); };
  const laugh = between(t, 2.95, 4.25), bob = laugh ? Math.abs(Math.sin((t - 2.95) / 1.3 * TAU)) * 2.5 : 0;
  const lean = `<g transform="rotate(${f(-5 * glance + Math.sin(t / 2.5 * TAU) * 1.1 * key)} ${X} ${HEAD + 40})">`;
  const look = [Math.round(-5 * glance), Math.round(3 * (1 - glance))];
  let g = `<clipPath id="herdesk"><rect x="${X - 150}" y="0" width="300" height="${D}"/></clipPath><g clip-path="url(#herdesk)">`;
  g += lean + liorHair(X, HEAD - bob) + '</g>' + liorBody(p) + arm(-1) + arm(1) + lean + liorHead(X, HEAD - bob, laugh ? 'laugh' : 'neutral', look) + '</g></g>';
  g += `<path d="M${X - 51},${D - 4} L${X - 48},${D - 59} Q${X - 47},${D - 66} ${X - 40},${D - 66} L${X + 40},${D - 66} Q${X + 47},${D - 66} ${X + 48},${D - 59} L${X + 51},${D - 4} Z" ${W}/><circle cx="${X}" cy="${D - 36}" r="6" fill="${INK}"/>`;
  g += `<path d="M82,${D} L${X + 118},${D}" stroke="${INK}" stroke-width="8" stroke-linecap="round"/>`;      // one long desk for both
  return { g: his.g + g, cam: [70, 94, 474, 246], calm: true };
}
const PLANE_DUR = 104 / 12, P_OUT = [[308, 70], [425, 60], [385, -75], [225, -5]], P_IN = [[128, 70], [85, -75], [400, -72], [262, 28]];
const planeG = (x, y, rot, s = 1) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${s.toFixed(3)})"><path d="M36,0 L-26,-20 L-14,0 Z" ${W}/><path d="M36,0 L-14,0 L-20,18 Z" ${W}/><path d="M36,0 L-14,0 L-26,8 Z" ${B}/></g>`;
function flight(P, u) {      // point and heading on a curve
  const v = 1 - u, q = i => v*v*v*P[0][i] + 3*v*v*u*P[1][i] + 3*v*u*u*P[2][i] + u*u*u*P[3][i], d = i => 3*v*v*(P[1][i]-P[0][i]) + 6*v*u*(P[2][i]-P[1][i]) + 3*u*u*(P[3][i]-P[2][i]);
  return [q(0), q(1), Math.atan2(d(1), d(0)) * 180 / Math.PI];
}
function drawPlane(now) {
  const t = now < 2.7 ? now : Math.max(2.7, now - 3);                                          // t pauses while she waits, now keeps running
  const X = 200, dance = ramp(t, 1.05, 1.45) * (1 - ramp(t, 4.1, 4.25)), b = TAU * (now - 1.2) / 3, sw = Math.sin(b) * dance, hop = Math.abs(Math.cos(b)) * dance;      // one full sway = 3 seconds
  const jolt = t > 4.25 ? Math.exp(-8 * (t - 4.25)) * Math.cos((t - 4.25) * 28) : 0;
  const body = keyed(t, [[0, 0], [0.18, 0], [0.42, -4], [0.58, 5], [1.0, 0]]) + 2.4 * sw + 2 * jolt, dx = 5 * sw, dy = 1.5 * (dance - hop) + 3 * Math.max(0, jolt);
  const p = liorPose(1); p.x = X; p.noLegs = true; p.sway = -5 * Math.sin(b - 0.7) * dance;
  const shL = [X - 30, p.top + 9], shR = [X + 30, p.top + 9], P = (sh, c, q) => [sh, c, q];
  const aim = P(shR, [X + 92, 162], [X + 98, 84]), cock = P(shR, [X + 98, 140], [X + 62, 72]), thrown = P(shR, [X + 78, 116], [X + 116, 98]), restR = P(shR, [X + 62, 190], [X + 48, 232]), grab = P(shR, [X + 108, 116], [X + 74, 24]);
  const restL = P(shL, [X - 62, 190], [X - 48, 232]), backR = P(shR, [X + 78, 184], [X + 14, 212]), backL = P(shL, [X - 78, 184], [X - 14, 212]);
  let aR = lerpPts(aim, cock, ramp(t, 0.15, 0.42));
  aR = lerpPts(aR, thrown, ramp(t, 0.45, 0.58)); aR = lerpPts(aR, restR, ramp(t, 0.78, 1.05));
  let aL = restL;
  const backK = ramp(t, 0.95, 1.3) * (1 - ramp(t, 4.22, 4.5)), behind = backK > 0.45;            // hands folded behind her back
  aR = lerpPts(aR, backR, backK); aL = lerpPts(aL, backL, backK);
  aR = lerpPts(aR, grab, ramp(t, 4.72, 4.95)); aR = lerpPts(aR, aim, ramp(t, 5.1, 5.45));

  /* face */
  let le = 'neutral', ll = [6, -2], lr = 3;
  if (between(t, 0.5, 0.85)) ll = [7, -2];
  if (between(t, 0.85, 1.15)) { ll = [3, -6]; lr = 2; }
  if (between(t, 1.15, 3.9)) { ll = now < 2.4 ? [4, -5] : now < 4.0 ? [0, 0] : now < 5.6 ? [-5, -4] : [0, 0]; lr = 3 * (1 - dance) + 3.5 * Math.sin(b - 0.5) * dance; }      // looking around, waiting
  if (between(t, 3.9, 4.25)) { ll = [4, -6]; lr = 3.5 * Math.sin(b - 0.5) * dance; }
  if (between(t, 4.25, 4.95)) { le = 'unimpressed'; ll = t < 4.5 ? [0, 0] : [5, -5]; lr = -4 - 3 * jolt; }
  if (between(t, 4.95, 5.6)) { le = 'laugh'; ll = [0, 0]; lr = 3 + Math.sin(t * 20) * 1.2; }

  /* the plane: in her hand, in the air (behind her) or in her hair */
  const hand = q => `<ellipse cx="${f(q[0])}" cy="${f(q[1])}" rx="9" ry="8.5" ${W}/>`, rot = (s, k = 1) => `<g transform="rotate(${f(lr * k)} ${X} ${p.top})">${s}</g>`;
  const stuckAt = [X + 62, p.head - 34, 148], held = [aR[2][0] + 8, aR[2][1] - 12, -16];
  let air = '', inHair = '', inHand = '';
  const fly = (u, P0, s) => { const [x, y, a] = flight(P0, u); return planeG(x, y, a, s) + [0.07, 0.13, 0.19].map((d, i) => { if (u < d + 0.05) return ''; const q = flight(P0, u - d); return `<path d="M-7,0 L3,0" transform="translate(${f(q[0])},${f(q[1])}) rotate(${f(q[2])}) translate(${f(-26 * s)},0) scale(${(s * (1 - i * 0.2)).toFixed(2)})" ${L}/>`; }).join(''); };
  if (t < 0.55) inHand = planeG(held[0], held[1], lerp(-16, -24, ramp(t, 0.15, 0.42)));
  else if (t < 1.25) { const u = clamp((t - 0.55) / 0.7); air = fly(u, P_OUT, lerp(1, 0.3, u)); }
  else if (between(t, 3.7, 4.25)) { const u = clamp((t - 3.7) / 0.55); air = fly(u, P_IN, lerp(0.35, 1, u)); }
  else if (between(t, 4.25, 4.95)) inHair = planeG(stuckAt[0], stuckAt[1], 148 + 10 * jolt);
  else if (t >= 4.95) { const k = ramp(t, 4.95, 5.3); inHand = planeG(lerp(stuckAt[0], held[0], k), lerp(stuckAt[1], held[1], k), lerp(148, -16, k)); }

  /* draw */
  const legs = [-1, 1].map(s => { const lift = Math.max(0, s * Math.sin(b)) * 5 * dance, fx = X + s * 20 - s * lift * 0.4, fy = FLOOR - lift;
    return `<path d="${limbPath(Lm([X + dx + s*16, p.hem - 12 + dy], [(X + dx * 0.8 + s*16 + fx) / 2 + s * lift * 1.2, 372 + dy * 0.5], [fx, fy - 6], 12, 12, 11))}" ${W}/><g transform="translate(${f(fx)},${f(fy)}) rotate(${f(s * lift * 3)})"><path d="M${-s*5},-7 L${s*5},-7 L${s*14},0 L${-s*9},0 Z" ${W}/></g>`; }).join('');
  const li = legs + `<g transform="translate(${f(dx)},${f(dy)}) rotate(${f(body)} ${X} 300)">` + rot(liorHair(X, p.head), 1.3) + rot(inHair) + (behind ? tube(aL) + tube(aR) : '') + liorBody(p) + (behind ? '' : tube(aL) + hand(aL[2])) + rot(liorHead(X, p.head, le, ll)) + (behind ? '' : tube(aR) + inHand + hand(aR[2])) + '</g>';
  const front = t < 0.9 || t > 3.95;                                                             // leaves in front of her, passes behind her head
  let g = (front ? '' : air) + li + (front ? air : '');
  if (between(t, 4.25, 4.45)) g += burst(258, 30, 40, 36, (t - 4.25) / 0.2, 8, 14);
  return { g, cam: [45, -72, 350, 506], calm: true };
}
const MINI = {
  'lior-plane': { name: 'lior-plane', dur: PLANE_DUR, draw: t => drawPlane(t), still: 0, label: 'A cartoon designer throws a paper plane, waits, and gets the plane back in her curly hair' },
  'me-front': { name: 'me-front', dur: FRONT_DUR, draw: t => drawDesk(t), still: 0, label: 'Arnon and Lior, drawn as cartoons, typing on their laptops side by side' },
  'me-typing': { name: 'me-typing', dur: TYP_DUR, draw: t => drawTyping(t), still: 4.9, label: 'A cartoon designer typing on a laptop, stopping to think, then getting an idea' },
};
const SEQ = [MINI['me-front']];
T = SEQ.reduce((a, s) => a + s.dur, 0);
function seqAt(t) { let a = 0; for (const s of SEQ) { if (t < a + s.dur) return [s, t - a]; a += s.dur; } return [SEQ[0], 0]; }
const CAM = [35.5, 30, 729, 410];       // 16:9 view of the desk

const STILL = SEQ[0].still ?? SEQ.slice(0, 3).reduce((a, s) => a + s.dur, 0) + 0.8;      // the frame shown when someone has asked for less motion
let uid = 0;
function mount(el) {
  if (el.heroAnimation) return el.heroAnimation;
  const id = 'mefront' + (++uid), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', el.dataset.label || SEQ[0].label || 'Two cartoon designers build a website, shape-shift on a phone, squeeze into a responsive page and edit each other on a video timeline');
  const first = SEQ[0].draw(0).cam;
  svg.style.cssText = 'display:block;width:100%;height:auto;aspect-ratio:' + first[2] + '/' + first[3] + ';overflow:hidden';
  el.replaceChildren(svg);
  const draw = n => {
    const t = n / FPS, [scene, local] = seqAt(t), r = scene.draw(local), cam = (r.cam || CAM).map(f);
    const area = 'filterUnits="userSpaceOnUse" x="' + cam[0] + '" y="' + cam[1] + '" width="' + cam[2] + '" height="' + cam[3] + '"';
    let s = (FILTER('wob').replace('x="-10%" y="-10%" width="120%" height="120%"', area).replace(/seed="\d+"/, 'seed="' + ((r.calm ? Math.floor(n / 4) : n) % 5 + 1) + '"').replace('scale="3.2"', r.calm ? 'scale="1.6"' : 'scale="3.2"') + '<g filter="url(#wob)">' + (r.g ?? r) + '</g>');
    s = s.replace(/id="(\w+)"/g, 'id="' + id + '-$1"').replace(/url\(#(\w+)\)/g, 'url(#' + id + '-$1)');
    svg.setAttribute('viewBox', cam.join(' ')); svg.innerHTML = s;
  };
  const frames = Math.round(T * FPS), calm = matchMedia('(prefers-reduced-motion: reduce)');
  let raf = 0, at = 0, last = -1, prev = 0, seen = false, paused = false, asked = false;      // asked = the visitor pressed play themselves
  const tick = now => {
    at += Math.min(250, now - prev) / 1000; prev = now;                    // never jump ahead after a hiccup
    const n = Math.floor(at * FPS) % frames; if (n !== last) draw(last = n);
    raf = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(raf); raf = 0;
    if (calm.matches && !asked) { draw(Math.round(STILL * FPS)); last = -1; return; }
    if (seen && !paused && !document.hidden) { prev = performance.now(); raf = requestAnimationFrame(tick); }
  };
  draw(calm.matches ? Math.round(STILL * FPS) : 0);
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; update(); }).observe(svg);      // only runs while it is on screen
  document.addEventListener('visibilitychange', update); calm.addEventListener('change', update);
  return el.heroAnimation = { play() { paused = false; asked = true; update(); }, pause() { paused = true; update(); }, seek(t) { at = t; last = -1; draw(Math.floor(t * FPS) % frames); }, get reducedMotion() { return calm.matches; }, get playing() { return !!raf; }, duration: T };
}
const all = () => document.querySelectorAll('[data-scene="desk"]').forEach(mount);
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', all) : all();
(window.StudioScenes ||= {})['desk'] = { mount };
})();
