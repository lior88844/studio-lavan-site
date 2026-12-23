/* Studio animation "hero-animation": a seamless loop, drawn live as SVG at 12 frames per second. No dependencies.
   Usage: <div data-hero-animation></div> <script src="hero-animation.js" defer></script>   Made by _build/hero.py from hero-animation.js: change those, not this */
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
const LP = (a, b, k) => f(lerp(a, b, k));
function lampG() { return `<path d="M400,-60 L400,112" ${L}/><path d="M376,134 Q376,112 400,112 Q424,112 424,134 Z" ${B}/><path d="M390,134 Q400,142 410,134" ${L}/>`; }
function plantG() {
  return `<path d="M180,${TABLE_TOP} L176,${TABLE_TOP-26} L208,${TABLE_TOP-26} L204,${TABLE_TOP} Z" ${W}/>
    <path d="M192,${TABLE_TOP-26} Q180,${TABLE_TOP-60} 164,${TABLE_TOP-70} Q182,${TABLE_TOP-52} 192,${TABLE_TOP-26} Z" ${B}/>
    <path d="M192,${TABLE_TOP-26} Q196,${TABLE_TOP-72} 210,${TABLE_TOP-90} Q206,${TABLE_TOP-56} 192,${TABLE_TOP-26} Z" ${B}/>
    <path d="M192,${TABLE_TOP-26} Q214,${TABLE_TOP-48} 228,${TABLE_TOP-50} Q212,${TABLE_TOP-36} 192,${TABLE_TOP-26} Z" ${B}/>`;
}
function mugG() {
  return `<path d="M600,${TABLE_TOP} L600,${TABLE_TOP-22} L622,${TABLE_TOP-22} L622,${TABLE_TOP} Z" ${W}/><path d="M622,${TABLE_TOP-17} q8,0 8,6 q0,6 -8,6" ${L}/>
    <path d="M606,${TABLE_TOP-30} q-3,-5 1,-9 M615,${TABLE_TOP-30} q-3,-5 1,-9" stroke="${INK}" stroke-width="1.6" fill="none" stroke-linecap="round"/>
    <path d="M576,${TABLE_TOP-12} L574,${TABLE_TOP-30}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <rect x="562" y="${TABLE_TOP-22}" width="22" height="22" rx="2" ${W}/>
    <path d="M568,${TABLE_TOP-22} L563,${TABLE_TOP-40} M575,${TABLE_TOP-22} L578,${TABLE_TOP-44}" ${L}/>`;
}
const BANK = 366;
function chairRock(cx, k) {
  let g = pop(cx, 352, 1, 1 - k, `<path d="M${cx-48},352 L${cx-56},${FLOOR} M${cx+48},352 L${cx+56},${FLOOR}" ${L}/>`);
  const x = lerp(cx-76, cx-92, k), y = lerp(236, 290, k), w = lerp(152, 184, k), h = lerp(100, BANK + 4 - 290, k), rx = lerp(18, 42, k);
  g += `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${f(rx)}" ${W}/>`;
  if (k < 0.5) g += `<path d="M${cx-62},${f(y+12)} L${cx+62},${f(y+12)}" stroke="${INK}" stroke-width="1.6" stroke-linecap="round" opacity="${f(1-2*k)}"/>`;
  if (k > 0.5) g += `<path d="M${cx-70},${f(y+30)} q14,-8 26,0 M${cx+40},${f(y+22)} q12,-6 22,2" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round" opacity="${f(2*k-1)}"/>`;
  return g;
}
function tableBank(k) {
  const P = [[150,TABLE_TOP+12],[162,TABLE_TOP],[638,TABLE_TOP],[650,TABLE_TOP+12]], Q = [[60,BANK+6],[60,BANK],[740,BANK],[740,BANK+6]];
  const pts = P.map((p, i) => [LP(p[0], Q[i][0], k), LP(p[1], Q[i][1], k)]);
  let g = `<path d="M${pts.map(p => p.join(',')).join(' L')}Z" ${W}/>`;
  const ay = lerp(TABLE_TOP+12, BANK+6, k), ah = lerp(16, 0, k);
  if (ah > 1) g += `<rect x="${LP(150,60,k)}" y="${f(ay)}" width="${LP(500,680,k)}" height="${f(ah)}" ${W}/>`;
  if (k < 0.98) g += pop(400, ay + ah, 1, 1 - k, `<path d="M168,${f(ay+ah)} L168,${FLOOR} M632,${f(ay+ah)} L632,${FLOOR}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`);
  if (k > 0.6) g += `<path d="M90,${BANK} l6,-9 l3,8 M250,${BANK} l4,-8 l4,7 M520,${BANK} l5,-9 l3,8 M600,${BANK} l4,-7 l4,6" ${L} opacity="${f((k-0.6)/0.4)}"/>`;
  return g;
}
function device(cx, k, logo, jit = 0) {
  const x = lerp(cx-42, cx-38, k), y = lerp(256, 266, k) + jit, w = lerp(84, 76, k), h = lerp(62, 58, k);
  let g = `<rect x="${f(x)}" y="${f(y)}" width="${f(w)}" height="${f(h)}" rx="${LP(5, 3, k)}" ${W}/>`;
  if (k < 1) g += pop(cx, y + h, 1 - k, 1 - k, `<path d="M${cx-48},${f(y+h)} L${cx+48},${f(y+h)} L${cx+44},${f(y+h+6)} L${cx-44},${f(y+h+6)} Z" ${B}/>`);
  if (k < 0.6) g += pop(cx, y + 30, 1 - k / 0.6, 1 - k / 0.6, logo === 'smile'
      ? `<circle cx="${cx}" cy="${f(y+30)}" r="8" ${L}/><path d="M${cx-4},${f(y+32)} Q${cx},${f(y+36)} ${cx+4},${f(y+32)}" stroke="${INK}" stroke-width="1.8" fill="none" stroke-linecap="round"/>`
      : `<path transform="translate(${cx},${f(y+30)})" d="M0,-10 L3,-3 L10,-2 L5,3 L6,10 L0,6 L-6,10 L-5,3 L-10,-2 L-3,-3 Z" fill="${INK}"/>`);
  if (k > 0.5) g += `<path d="M${cx+26},${f(y)} L${cx+26},${f(y+h)}" stroke="${INK}" stroke-width="3" opacity="${f(2*k-1)}"/>`;   // elastic band
  return g;
}
function pokeHand(p, q) {          // hand with a pointing finger, q = previous point (direction)
  const a = Math.atan2(p[1]-q[1], p[0]-q[0]) * 180 / Math.PI;
  return `<g transform="translate(${f(p[0])},${f(p[1])}) rotate(${f(a)})">
           <path d="M2,-2 L15,-2" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><path d="M2,-2 L15,-2" stroke="#fff" stroke-width="3" stroke-linecap="round"/>
           <ellipse cx="0" cy="0" rx="8" ry="7" ${W}/></g>`;
}
let T = 13; const FPS = 12;
const clamp = x => Math.max(0, Math.min(1, x));
const ease = x => x * x * (3 - 2 * x);
const backOut = x => { const c = 1.9; return 1 + (c + 1) * Math.pow(x - 1, 3) + c * Math.pow(x - 1, 2); };
const ramp = (t, a, b) => ease(clamp((t - a) / (b - a)));
const snap = (t, a, b) => backOut(clamp((t - a) / (b - a)));          // fast move with a little overshoot
const bump = (t, a, b) => between(t, a, b) ? Math.sin(Math.PI * (t - a) / (b - a)) : 0;
const between = (t, a, b) => t >= a && t < b;
function resample(poly, n) {
  const segs = poly.map((p, i) => { const q = poly[(i + 1) % poly.length]; return [p, q, Math.hypot(q[0]-p[0], q[1]-p[1])]; });
  const total = segs.reduce((a, s) => a + s[2], 0), out = [];
  let si = 0, acc = 0;
  for (let i = 0; i < n; i++) {
    const d = i * total / n;
    while (acc + segs[si][2] < d) { acc += segs[si][2]; si++; }
    const [p, q, len] = segs[si], u = (d - acc) / len;
    out.push([lerp(p[0], q[0], u), lerp(p[1], q[1], u)]);
  }
  return out;
}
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
function mixForm(A, Z, kt, kh, ka, kl) {
  const mL = (a, b, k) => ({ p: lerpPts(a.p, b.p, k), w: a.w.map((w, i) => lerp(w, b.w[i], k)) });
  const num = (a, b, k) => Object.fromEntries(Object.keys(a).map(n => [n, lerp(a[n], b[n], k)]));
  const kc = clamp(kt);
  return { torso: lerpPts(resample(A.torso, 90), resample(Z.torso, 90), kt), aL: mL(A.aL, Z.aL, ka), aR: mL(A.aR, Z.aR, ka),
    lL: mL(A.lL, Z.lL, kl), lR: mL(A.lR, Z.lR, kl), tail: mL(A.tail, Z.tail, kl), neck: [lerp(A.neck[0], Z.neck[0], kt), lerp(A.neck[1], Z.neck[1], kt)],
    neckW: lerp(A.neckW, Z.neckW, kc), shoe: lerp(A.shoe, Z.shoe, kl), hand: lerp(A.hand, Z.hand, ka), legInk: kc > 0.5 ? Z.legInk : A.legInk,
    crease: lerp(A.crease, Z.crease, kc), head: num(A.head, Z.head, kh), tr: num(A.tr, Z.tr, kt), x: lerp(A.x, Z.x, kt) };
}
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
let SWIPES = [[0.9, 'dog'], [3.4, 'bird'], [5.95, 'cursor'], [8.45, 'ball']];      // ten seconds with the ball's bounce
const swipeT = n => (SWIPES.find(s => s[1] === n) || [9999])[0];
let CURSOR_T = swipeT('cursor'), ROCKET_T = swipeT('rocket'), BALL_T = swipeT('ball');
let PHONE_END = BALL_T + 1.55;
const STAND_UP = 0.85, SIT_AT = 9999, LAND = SIT_AT + 1.0, PH_DUR = LAND + 1.0;
const BOX = { x: 452, y: -6, r: 642, b: 430 };
function boxStretch(u) {   // how far I drag the corner of her selection box (u = seconds since I became a cursor)
  return 78 * ease(clamp((u-0.85)/0.3)) - 150 * ease(clamp((u-1.35)/0.22)) + 130 * ease(clamp((u-1.72)/0.2)) - 58 * spring(u-2.1, 22, 6);
}
function cursorTip(u) {
  const k = ramp(u, 0.35, 0.75), s = boxStretch(u), away = ramp(u, 2.3, 2.7);
  return [lerp(lerp(330, BOX.x - s, k), 330, away), lerp(lerp(130, BOX.y, k), 110, away) + Math.sin(u*5)*5*(1-k)];
}
const cursorPress = u => ramp(u, 0.76, 0.84) * (1 - ramp(u, 2.08, 2.16));
function phoneIcon(n) {
  const i = `stroke="${INK}" stroke-width="2.4" fill="none" stroke-linecap="round" stroke-linejoin="round"`, b = `fill="${INK}"`;
  return { me: `<circle cx="0" cy="-2" r="11" ${i}/><path d="M-11,0 Q-10,15 0,15 Q10,15 11,0 Q0,9 -11,0Z" ${b}/>`,
    dog: `<ellipse cx="0" cy="5" rx="8" ry="6.5" ${b}/><circle cx="-9" cy="-4" r="3.4" ${b}/><circle cx="-3" cy="-9" r="3.4" ${b}/><circle cx="4" cy="-9" r="3.4" ${b}/><circle cx="10" cy="-4" r="3.4" ${b}/>`,
    ball: `<circle cx="0" cy="0" r="12" ${i}/><path d="M-12,0 L12,0 M-7,-9 Q0,0 -7,9 M7,-9 Q0,0 7,9" ${i}/>`,
    bird: `<path d="M-15,-5 Q-7,-12 0,2 Q7,-12 15,-5" ${i}/>`,
    cursor: `<path d="M8,-13 L8,9 L2,4 L-2,12 L-6,10 L-2,2 L-9,2 Z" ${b}/>`,
    rocket: `<path d="M0,-15 Q9,-5 6,8 L-6,8 Q-9,-5 0,-15Z" ${b}/><path d="M-3,12 L-3,16 M3,12 L3,16" ${i}/>` }[n];
}
function phoneG(x, y, w, h, rot, idx, scr) {     // scr: screen visible 0..1
  const names = ['me', ...SWIPES.map(s => s[1] === 'stand' ? 'me' : s[1])];
  let g = `<rect x="${f(-w/2)}" y="${f(-h/2)}" width="${f(w)}" height="${f(h)}" rx="${f(lerp(5, 9, scr))}" ${W}/>`;
  if (scr > 0.5) {
    g += `<clipPath id="scr"><rect x="${f(-w/2+3)}" y="${f(-h/2+3)}" width="${f(w-6)}" height="${f(h-6)}" rx="6"/></clipPath><g clip-path="url(#scr)">`;
    names.forEach((n, i) => { const dx = (i - idx) * w; if (Math.abs(dx) < w) g += `<g transform="translate(${f(dx)},-3) scale(1.15)">${phoneIcon(n)}</g>`; });
    g += `</g><path d="M-7,${f(h/2-8)} L7,${f(h/2-8)}" stroke="${INK}" stroke-width="2.4" stroke-linecap="round"/>`;
  }
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)})">${g}</g>`;
}
const floorScale = (up, inner) => up < 0.01 ? '' : `<g transform="translate(0,${FLOOR}) scale(1,${up.toFixed(3)}) translate(0,${-FLOOR})">${inner}</g>`;
const floorLine = wide => `<path d="M${f(lerp(70,-18,wide))},${FLOOR} L${f(lerp(730,814,wide))},${FLOOR}" ${L}/>`;
function drawPhone(t) {        // t < 0 = getting up from the desk (STAND_UP seconds)
  const upK = t < 0 ? 1 - ease(clamp((t + STAND_UP - 0.1) / 0.45)) : spring(t - SIT_AT - 0.1, 14, 7);   // furniture
  const standK = t < 0 ? spring(t + STAND_UP - 0.3, 11, 8) : 1 - ramp(t, SIT_AT, SIT_AT + 0.55);         // Lior
  const wide = t < 0 ? ramp(t, -STAND_UP + 0.1, -0.15) : 1 - ramp(t, SIT_AT, LAND - 0.2);
  const hit = t - LAND, shock = hit > 0 ? Math.exp(-5 * hit) * Math.cos(hit * 26) : 0;

  /* me */
  let i = -1; SWIPES.forEach((s, n) => { if (t >= s[0]) i = n; });
  let F, o = { expr: 'neutral', look: [0, 0] };
  if (t < 0) {
    const u = t + STAND_UP, k = spring(u - 0.22, 11, 7.5);
    F = mixForm(FORMS.sit(0), FORMS.stand(t), k, spring(u - 0.18, 11, 7), spring(u - 0.3, 11, 7), k);
    F.tr.sy = 1 - 0.1 * bump(u, 0, 0.28); F.tr.sx = 1 + 0.06 * bump(u, 0, 0.28);
    o.armsFront = u < 0.4; o.look = [lerp(0, 5, ramp(u, 0.5, 0.9)), lerp(5, 0, ramp(u, 0.3, 0.6))];
  } else if (t > SIT_AT) {
    F = FORMS.sit(t, hit < 0 ? 1 : 1 - spring(hit - 0.45, 14, 8));
    const fall = clamp((t - LAND + 0.4) / 0.4);
    F.tr.ty = hit < 0 ? -760 * (1 - fall * fall) : 0;
    F.tr.sy = hit < 0 ? 1.12 : 1 - 0.3 * shock; F.tr.sx = hit < 0 ? 0.94 : 1 + 0.2 * shock;
    o.armsFront = true; o.expr = hit < 0.08 ? 'wow' : hit < 0.5 ? 'squished' : hit < 0.8 ? 'wow' : 'neutral';
    o.look = [0, hit > 0.8 ? 5 : 0];
  } else if (i < 0) {
    F = FORMS.stand(t); o.look = [6, 0];
  } else {
    const [t0, name] = SWIPES[i], u = t - t0, prev = i ? SWIPES[i-1] : [0, 'stand'];
    const k = spring(u, 13, 8), glued = name === 'cursor' || prev[1] === 'cursor';      // big moves: keep all parts together
    F = mixForm(FORMS[prev[1]](t - prev[0]), FORMS[name](u), k, glued ? k : spring(u - 0.02, 13, 8), glued ? k : spring(u - 0.03, 14, 7), glued ? k : spring(u - 0.02, 14, 8));
    o[name] = clamp((u - 0.1) / 0.2); if (i) o[prev[1]] = clamp(1 - u / 0.12);
    const p = bump(u, 0, 0.3); F.tr.sy *= 1 + 0.16 * p; F.tr.sx *= 1 - 0.12 * p;          // stretch through the change
    o.expr = u < 0.4 ? 'wow' : { dog: 'proud', ball: u > 0.6 ? 'squished' : 'wow', bird: 'proud', cursor: u > 2.15 ? 'proud' : 'mischief', rocket: 'wow' }[name];
    if (name === 'cursor' && u > 0.4) o.look = [3, -2];
  }
  if (t < SIT_AT && t > 0) SWIPES.forEach(s => { const a = bump(t, s[0] - 0.12, s[0] + 0.02); F.tr.sy *= 1 - 0.1 * a; F.tr.sx *= 1 + 0.08 * a; });   // brace

  /* Lior */
  const p = liorPose(standK), boxU = t - CURSOR_T, boxOn = between(boxU, 0.45, 2.45) && t > 0;
  let sw = 0, idx = 0, ret = 0;                                                      // swipe arm
  if (t >= 0) SWIPES.forEach(([t0]) => { sw = Math.max(sw, ramp(t, t0 - 0.12, t0 + 0.1) * (1 - ramp(t, t0 + 0.3, t0 + 0.65))); ret = Math.max(ret, ramp(t, t0 - 0.55, t0 - 0.2) * (1 - ramp(t, t0 + 0.35, t0 + 0.7))); idx += spring(t - t0, 11, 10); });
  let le = 'neutral', ll = [-6, 0], lr = -3 * standK;
  if (t > 0 && t < SIT_AT) SWIPES.forEach(([t0, n]) => {
    if (between(t, t0 - 0.5, t0 + 0.12)) { le = 'smug'; ll = [0, 0]; lr = 3; }
    if (between(t, t0 + 0.3, t0 + 1.35) && n !== 'cursor' && n !== 'rocket') { le = 'laugh'; ll = [0, 0]; lr = -4 + Math.sin((t - t0) * 20) * 2.5; }
  });
  if (boxOn && boxU > 0.85) { le = 'unimpressed'; ll = [-5, 0]; lr = 0; }
  if (between(t, ROCKET_T + 1.15, SIT_AT + 0.15)) { le = t < ROCKET_T + 1.5 ? 'neutral' : 'laugh'; ll = [-5, -6]; lr = -9; }       // watching me go
  if (t < -STAND_UP + 0.5) { ll = [0, 5]; lr = 0; }
  if (t > SIT_AT + 0.15) { ll = [0, 5]; lr = 0; if (between(hit, 0.05, 0.85)) { le = 'laugh'; ll = [0, 0]; lr = Math.sin(hit * 20) * 2.5; } }
  const hop = hit > 0 ? -22 * Math.max(0, Math.sin(clamp(hit / 0.28) * Math.PI)) : 0;                            // landing bumps everything up

  const X = p.x, hk = clamp(standK);
  const phX = lerp(LI_X, X - 78, standK), phY = lerp(287, 166, standK) + hop * (1 - hk), phW = lerp(84, 48, hk), phH = lerp(62, 84, hk);
  const armP = lerpPts([[X-31, p.top+8],[X-50, 296],[X-22, 304]], [[X-30, p.top+9],[X-62, 252],[X-78, 212]], standK);
  const swHand = [lerp(lerp(X+4, X-60, ret), X-122, sw), lerp(lerp(226, 178, ret), 160, sw) - 14 * Math.sin(Math.PI * sw) * 0.6];
  const armS = lerpPts([[X+31, p.top+8],[X+50, 296],[X+22, 304]], [[X+30, p.top+9],[X+58, 236],swHand], standK);

  /* draw */
  let g = floorLine(wide);
  g += `<g transform="translate(0,${f(-340 * (1 - clamp(upK)))}) rotate(${f(shock * 7)} 400 -60)">${lampG()}</g>`;
  g += floorScale(upK, `<g transform="translate(0,${f(hop)})">${plantG()}${mugG()}</g>` + chairRock(ME_X, 0) + chairRock(LI_X, 0));

  let li = `<g transform="rotate(${f(lr * 1.15)} ${f(X)} ${f(p.top)})">${liorHair(X, p.head)}</g>` + liorBody(p);
  const liHead = `<g transform="rotate(${f(lr)} ${f(X)} ${f(p.top)})">${liorHead(X, p.head, le, ll)}</g>`;
  const armsLi = tube(armS) + (hk > 0.5 ? pokeHand(armS[2], [armS[2][0] + 10, armS[2][1] + 4]) : '');
  const ph = phoneG(phX, phY, phW, phH, 5 * hk - 8 * sw, idx, hk)
    + (hk < 0.6 ? `<g transform="translate(0,${f(hop)})">` + pop(phX, phY + phH/2, 1 - hk/0.6, 1 - hk/0.6, `<path d="M${f(phX-48)},${f(phY+phH/2-hop)} l96,0 l-4,6 l-88,0Z" ${B}/><path transform="translate(${f(phX)},${f(phY-1-hop)})" d="M0,-10 L3,-3 L10,-2 L5,3 L6,10 L0,6 L-6,10 L-5,3 L-10,-2 L-3,-3 Z" fill="${INK}"/>`) + '</g>' : '');
  const thumb = hk > 0.5 ? `<ellipse cx="${f(armP[2][0])}" cy="${f(armP[2][1])}" rx="9" ry="8" ${W}/>` : '';

  let rig = t >= SWIPES[0][0] && t <= SIT_AT ? drawRig(F, o) : '';
  const born = t - SWIPES[0][0];
  if (rig && born < 0.4) { const b = ease(clamp(born / 0.3 + 0.12)), sc = lerp(0.1, 1, b); rig = `<g transform="translate(${f(lerp(phX, PH_ME, b))},${f(lerp(phY, 270, b) - 70 * Math.sin(Math.PI * b))}) scale(${sc.toFixed(3)}) translate(${-PH_ME},-270)">${rig}</g>`; }
  const table = floorScale(upK, tableBank(0));
  const myTop = floorScale(upK, `<g transform="translate(0,${f(hop)})">${device(ME_X, 0, 'smile')}</g>`);
  const flying = t > SIT_AT || t < 0;
  if (flying) {           // around the desk: bodies behind the table, laptops on top
    const r = rigParts(F, o), inAir = t > 0 && hit < -0.06;
    if (inAir) g += li + table + tube(armP) + armsLi + ph + thumb + liHead + myTop + (hit > -0.42 ? r.body + r.arms + r.head : '');
    else g += r.body + li + table + r.arms + tube(armP) + armsLi + ph + thumb + myTop + liHead + r.head;
    if (hit > 0 && hit < 0.3) g += burst(ME_X, 300, 96, 130, hit / 0.3, 10);
  } else {
    const s = boxOn ? boxStretch(boxU) : 0, w0 = BOX.r - BOX.x, sx = (w0 + s) / w0, sy = 1 - s / 900;
    let L3 = li + tube(armP) + ph + thumb + armsLi + liHead;
    if (s) L3 = `<g transform="translate(${BOX.r},${FLOOR}) scale(${sx.toFixed(3)},${sy.toFixed(3)}) translate(${-BOX.r},${-FLOOR})">${L3}</g>`;
    g += L3;
    if (boxOn) {
      const a = ramp(boxU, 0.45, 0.6) * (1 - ramp(boxU, 2.3, 2.45)), x0 = BOX.x - s, xs = [x0, (x0 + BOX.r)/2, BOX.r], ys = [BOX.y, (BOX.y + BOX.b)/2, BOX.b];
      g += `<g opacity="${f(a)}"><rect x="${f(x0)}" y="${BOX.y}" width="${f(BOX.r - x0)}" height="${BOX.b - BOX.y}" fill="none" stroke="${INK}" stroke-width="2.2" stroke-dasharray="8 7"/>`
        + xs.flatMap((x, a1) => ys.map((y, b1) => a1 === 1 && b1 === 1 ? '' : `<rect x="${f(x-6)}" y="${f(y-6)}" width="12" height="12" fill="#fff" stroke="${INK}" stroke-width="2.6"/>`)).join('') + '</g>';
    }
    // smoke behind the rocket
    const r = t - ROCKET_T;
    g += smokeG(r);
    if (r < 1.8) g += rig;
    if (r > 1.1 && r < 1.75) g += [-70, -38, 40, 72].map((dx, n) => `<path d="M${PH_ME + dx},${f(FLOOR - 60 - n*37 % 80 - 300*(r-1.1))} l0,-90" ${L} opacity="${f(1 - (r-1.1)/0.65)}"/>`).join('');
    SWIPES.forEach(([t0, n], q) => {           // zap from the phone, then a burst around me
      const u = (t - t0 + 0.02) / 0.22; if (u > 0 && u < 1) g += [-16, 0, 16].map((dy, m) => `<path d="M${f(lerp(440, 330, clamp(u - 0.2)))},${f(166 + dy)} L${f(lerp(440, 330, clamp(u * 1.25)))},${f(170 + dy * 1.3 + (m - 1) * 4)}" ${L}/>`).join('');
      const v = (t - t0 - 0.03) / 0.3; if (q && v > 0 && v < 1) g += burst(q === 4 ? 300 : PH_ME, 250, 100, 120, v, 12);
    });
    if (between(t, BALL_T + 0.15, PHONE_END)) { const b1 = ((t - BALL_T - 0.15) / 0.56) % 1; if (b1 < 0.22 && t > BALL_T + 0.6) g += `<path d="M${f(PH_ME - 92 + F.tr.tx)},412 l-16,-7 M${f(PH_ME + 92 + F.tr.tx)},412 l16,-7" ${L}/>`; }
    if (between(boxU, 0.8, 1.0) && t > 0) { const c = cursorTip(boxU), u = (boxU - 0.8) / 0.2; g += burst(c[0], c[1], 14, 14, u, 6, 16); }
  }
  // camera: pulls back when we stand, shakes when I land
  const cam = [lerp(35.5, -62, wide), lerp(30, -80, wide), lerp(729, 920, wide), lerp(410, 517.4, wide)];
  return { g, cam: [cam[0], cam[1] + shock * 7, cam[2], cam[3]] };
}
function burst(x, y, rx, ry, u, n, len = 34) {
  let d = '';
  for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * TAU, r0 = 1 + 0.55 * u, l = len * (1 - u) * (i % 2 ? 1 : 0.6); d += `M${f(x + Math.cos(a)*rx*r0)},${f(y + Math.sin(a)*ry*r0)} l${f(Math.cos(a)*l)},${f(Math.sin(a)*l)} `; }
  return `<path d="${d}" ${L}/>`;
}
function smokeG(r) {      // rocket exhaust, r = seconds since the rocket swipe
  let g = '';
  if (r > 0.5) for (let n = 0; n < 12; n++) {
    const u = (r - 0.55 - n * 0.06) / 1.15; if (u <= 0 || u >= 1) continue;
    const side = n % 2 ? 1 : -1, R = (12 + (n * 7) % 17) * Math.sin(Math.PI * Math.sqrt(u));
    g += `<circle cx="${f(PH_ME + side * (14 + (30 + n * 9) * Math.sqrt(u)))}" cy="${f(FLOOR - R * 0.8 - 22 * u * (n % 3))}" r="${f(R)}" ${W}/>`;
  }
  return g;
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
const growAt = (x, up, inner) => up < 0.01 ? '' : `<g transform="translate(${f(x)},${FLOOR}) scale(${Math.min(1.1, 0.3 + 0.7*up).toFixed(3)},${up.toFixed(3)})">${inner}</g>`;
function roundTree(h, r) {     // white crown so black hair and tee stay readable in front of it
  return `<path d="M-7,0 L-5,${-h} L5,${-h} L7,0 Z" ${B}/><path d="M${-r},${-h} Q${-r*1.35},${-h-r*0.9} ${-r*0.55},${-h-r*1.15} Q${-r*0.2},${-h-r*2} ${r*0.5},${-h-r*1.45} Q${r*1.35},${-h-r*1.2} ${r*1.05},${-h-r*0.3} Q${r*0.9},${-h+r*0.35} 0,${-h+r*0.15} Q${-r*0.8},${-h+r*0.4} ${-r},${-h}Z" ${W}/>
    <path d="M${-r*0.4},${-h-r*0.7} q7,-9 15,-2 M${r*0.25},${-h-r} q8,-8 15,0 M${r*0.1},${-h-r*0.35} q8,-8 15,0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
}
const pine = h => `<path d="M0,0 L0,-12" ${L}/><path d="M0,${-h} L${h*0.2},${-h*0.62} L${h*0.1},${-h*0.62} L${h*0.28},${-h*0.32} L${h*0.14},${-h*0.32} L${h*0.36},-10 L${-h*0.36},-10 L${-h*0.14},${-h*0.32} L${-h*0.28},${-h*0.32} L${-h*0.1},${-h*0.62} L${-h*0.2},${-h*0.62} Z" ${B}/>`;
const bush = `<path d="M-40,0 Q-56,-26 -28,-30 Q-18,-54 6,-40 Q34,-50 36,-24 Q54,-18 44,0 Z" ${W}/><path d="M-16,-20 q6,-7 12,0 M10,-24 q6,-7 12,0" stroke="${INK}" stroke-width="2" fill="none" stroke-linecap="round"/>`;
const flower = `<path d="M0,0 Q3,-14 0,-27 M1,-10 Q10,-16 12,-12" ${L}/><circle cx="0" cy="-33" r="7" ${W}/><circle cx="0" cy="-33" r="2.4" fill="${INK}"/>`;
const tuft = `<path d="M-9,0 Q-10,-9 -15,-14 M0,0 L0,-19 M8,0 Q9,-9 15,-13" ${L}/>`;
const cloud = `<path d="M-46,0 Q-66,-2 -58,-18 Q-48,-32 -30,-24 Q-18,-46 8,-34 Q32,-42 38,-18 Q62,-18 54,0 Z" ${W}/>`;
const BLD_DUR = 79 / 12, BLD_LI = 790, SPOT = [62, 8], IMG = [290, -52, 280, 250];
const BTN_KEYS = [[1.05, -260, 8], [1.45, ...SPOT], [1.75, ...SPOT], [2.1, 430, 8], [2.3, 430, 8], [2.5, 430, -92], [2.7, 430, -92], [3.0, 150, 112], [3.15, 150, 112], [3.3, 215, 8], [3.45, 215, 8], [3.65, ...SPOT]];
const ORDERS = [[1.7, 0], [2.25, -90], [2.65, 140], [3.1, -30], [3.4, 180]];      // arrows she calls out (angle)
function btnAt(t) {
  if (t <= BTN_KEYS[0][0]) return BTN_KEYS[0].slice(1);
  for (let i = 1; i < BTN_KEYS.length; i++) { const a = BTN_KEYS[i-1], b = BTN_KEYS[i]; if (t < b[0]) { const k = ease((t - a[0]) / (b[0] - a[0])); return [lerp(a[1], b[1], k), lerp(a[2], b[2], k)]; } }
  return SPOT;
}
const helmetMe = (dx = 0, dy = 0, r = 0) => `<g transform="translate(${f(dx)},${f(dy)}) rotate(${f(r)})"><path d="M-37,-20 Q-38,-60 0,-61 Q38,-60 37,-20 Z" ${W}/><path d="M-47,-20 Q0,-30 47,-20 Q49,-13 43,-13 Q0,-22 -43,-13 Q-49,-13 -47,-20Z" ${W}/><path d="M-9,-60 L-8,-29 M9,-60 L8,-29" ${L}/></g>`;
const helmetLi = `<path d="M-54,-24 Q-56,-84 0,-86 Q56,-84 54,-24 Z" ${W}/><path d="M-68,-24 Q0,-38 68,-24 Q71,-15 64,-15 Q0,-28 -64,-15 Q-71,-15 -68,-24Z" ${W}/><path d="M-12,-85 L-11,-35 M12,-85 L11,-35" ${L}/>`;
function buttonG(x, y, s, sq = 0) {
  return `<g transform="translate(${f(x)},${f(y)}) scale(${(s*(1+sq*0.12)).toFixed(3)},${(s*(1-sq*0.25)).toFixed(3)})"><rect x="-85" y="-25" width="170" height="50" rx="25" ${B}/><text x="0" y="8" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="23" letter-spacing="2" fill="#fff">BUTTON</text></g>`;
}
function carryForm(hb, ph, walk, lag) {
  const q = hb / 394, w = 1 / Math.sqrt(q), sh = y => lag * (1 + y / hb), P = ([x, y]) => [x * w + sh(y*q), y * q], hip = [0, -138 * q];
  const leg = s => { const r = runLeg(ph + (s > 0 ? Math.PI : 0), [s*25, hip[1]], 34 * walk, 34 * walk, 8 * walk + s*(1-q)*70);
    return Lm([s*22*w + sh(hip[1]), hip[1]], [r.mid[0] + sh(-70*q), r.mid[1]], [r.foot[0] + lag, r.foot[1] - 18], 42, 40, 36); };
  const arm = s => Lm(P([s*48, -236]), [s*100 + sh(-300*q), -290*q], [s*62, -hb + 2], 15, 15, 10);
  return mk({ torso: teeTop(-280, -130).map(P), aL: arm(-1), aR: arm(1), lL: leg(-1), lR: leg(1), neck: P([0, -274]), head: { x: sh(-hb + 60), y: -hb + 60, s: 1, r: 0 }, x: 0 });
}
function scaffold(fall) {      // 0 standing .. 1 gone
  if (fall >= 1) return '';
  const side = (x, d) => `<g transform="translate(${f(d*60*fall)},${f(700*fall*fall)}) rotate(${f(d*16*fall)} ${x} ${FLOOR})"><path d="M${x-22},-175 L${x-22},${FLOOR} M${x+22},-175 L${x+22},${FLOOR}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>
    <path d="${[-150, -8, 134, 276].map((y, i) => `M${x-22},${i % 2 ? y : y+142} L${x+22},${i % 2 ? y+142 : y}`).join(' ')}" ${L}/>${[-150, -8, 134, 276].map(y => `<rect x="${x-36}" y="${y}" width="72" height="9" ${W}/>`).join('')}</g>`;
  return side(-92, -1) + side(632, 1);
}
const cone = (x, k) => pop(x, FLOOR, k, k, `<path d="M${x-17},${FLOOR-6} L${x-5},${FLOOR-52} L${x+5},${FLOOR-52} L${x+17},${FLOOR-6} Z" ${W}/><path d="M${x-13},${FLOOR-21} L${x-9},${FLOOR-36} L${x+9},${FLOOR-36} L${x+13},${FLOOR-21} Z" ${B}/><rect x="${x-25}" y="${FLOOR-7}" width="50" height="7" rx="2" ${W}/>`);
function sitePage(t) {
  const on = (a, w = 13) => spring(t - a, w, 8);
  let g = `<rect x="-60" y="-140" width="660" height="540" rx="12" ${W}/><path d="M-60,-110 L600,-110" ${L}/>` + [-40, -22, -4].map(x => `<circle cx="${x}" cy="-125" r="5.5" ${W}/>`).join('') + `<rect x="60" y="-133" width="300" height="16" rx="8" ${W}/>`;
  const m = on(0.25); if (m > 0.01) g += `<g transform="translate(0,${f(-40*(1-m))})" opacity="${f(clamp(m*2))}"><circle cx="-28" cy="-91" r="9" ${B}/><path d="M400,-91 l38,0 M458,-91 l38,0 M516,-91 l46,0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`;
  [0, 1, 2].forEach(i => { const c = on(0.35 + i*0.1), x = -32 + i*204; if (c > 0.01) g += pop(x + 97, 386, 1, c, `<rect x="${x}" y="234" width="194" height="150" rx="6" ${W}/><circle cx="${x+30}" cy="266" r="13" ${i === 1 ? B : W}/><path d="M${x+20},304 l110,0 M${x+20},326 l150,0 M${x+20},348 l128,0" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`); });
  [0, 1, 2, 3].forEach(i => { const c = ramp(t, 0.6 + i*0.08, 0.85 + i*0.08); if (c > 0) g += `<path d="M-28,${66 + i*30} l${f([250, 270, 232, 150][i] * c)},0" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`; });
  const [x, y, w, h] = IMG, im = on(0.5), inn = t > 5.12;
  if (im > 0.01) {
    let pic = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" ${W}/>`;
    if (!inn) pic += `<path d="M${x},${y} L${x+w},${y+h} M${x+w},${y} L${x},${y+h}" ${L}/>`;
    else {
      const cx = x + w/2, u = on(5.12, 18), jig = Math.exp(-5*(t-5.12)) * Math.sin((t-5.12)*30);
      pic += `<clipPath id="pic"><rect x="${x+2}" y="${y+2}" width="${w-4}" height="${h-4}" rx="3"/></clipPath><g clip-path="url(#pic)">`;
      pic += `<g stroke="${INK}" stroke-width="3">` + Array.from({ length: 16 }, (_, i) => { const a = i/16*TAU + t*0.4; return `<path d="M${f(cx+Math.cos(a)*105)},${f(y+100+Math.sin(a)*105)} L${f(cx+Math.cos(a)*230)},${f(y+100+Math.sin(a)*230)}"/>`; }).join('') + '</g>';
      const F = FORMS.stand(t), up = [[50,-232],[106,-206],[90,-286]]; F.aR = Lm(...lerpPts([[50,-232],[63,-185],[56,-126]], up, u), 13, 15, 10);
      F.x = cx; F.tr.ty = 73; F.tr.sy = 1.3 * (1 + 0.1*jig); F.tr.sx = 1.3 * (1 - 0.08*jig);
      pic += drawRig(F, { expr: t < 5.35 ? 'wow' : 'proud', look: [0, 0], helmet: true });
      if (u > 0.7) pic += `<g transform="translate(${cx},${FLOOR + 73}) scale(${F.tr.sx.toFixed(3)},${F.tr.sy.toFixed(3)})"><path d="M89,-286 l0,-19" stroke="${INK}" stroke-width="12" stroke-linecap="round"/><path d="M89,-284 l0,-21" stroke="#fff" stroke-width="6.5" stroke-linecap="round"/></g>`;      // thumbs up
      pic += '</g>';
      pic += `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" ${L}/>`;
    }
    g += pop(x + w/2, y + h/2, im, im, pic);
  }
  if (between(t, 1.6, 4.8)) g += `<rect x="${SPOT[0]-85}" y="${SPOT[1]-25}" width="170" height="50" rx="25" fill="none" stroke="${INK}" stroke-width="2.4" stroke-dasharray="7 7"/>`;      // where it was all along
  return g;
}
function headlineG(t) {        // swings in on the crane
  const u = t - 0.55; if (u < 0) return '';
  const down = ramp(u, 0, 0.4), ang = 9 * Math.cos(u * 9) * Math.exp(-3.4 * u) * (1 - ramp(u, 0.45, 0.6)), y = -330 * (1 - down), hook = -420 * ramp(u, 0.6, 0.85);
  return `<g transform="translate(0,${f(y)}) rotate(${f(ang)} 62 -420)"><text x="-30" y="-32" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="54" fill="${INK}">Hello.</text>`
    + (hook > -419 ? `<g transform="translate(0,${f(hook)})"><path d="M62,-520 L62,-118 M62,-104 L-20,-74 M62,-104 L144,-74" ${L}/><rect x="54" y="-122" width="16" height="16" rx="3" ${B}/></g>` : '') + '</g>';
}
function tabletG(x, y, w, h, rot, k, t, btn, zoom) {       // k 1 = tablet with a mini page, 0 = phone
  if (k < 0.5) return phoneG(x, y, w, h, rot, 0, 1);
  const u = w / 720, v = h / 590, p = ([a, b]) => [(a - 270) * u, (b - 130) * v], [bx, by] = p(btn);
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)})"><rect x="${f(-w/2)}" y="${f(-h/2)}" width="${f(w)}" height="${f(h)}" rx="8" ${W}/><g stroke="${INK}" stroke-width="2" fill="none"><rect x="${f(-w/2+7)}" y="${f(-h/2+7)}" width="${f(w-14)}" height="${f(h-14)}" rx="2"/><path d="M${f(-w/2+7)},${f(-h/2+15)} l${f(w-14)},0"/>
    <rect x="${f(20*u)}" y="${f(-160*v)}" width="${f(280*u)}" height="${f(230*v)}"/></g><rect x="${f(bx - 12*zoom)}" y="${f(by - 4*zoom)}" width="${f(24*zoom)}" height="${f(8*zoom)}" rx="${f(4*zoom)}" fill="${INK}"/></g>`;
}
function drawBuild(t) {
  const out = ramp(t, 6.0, 6.6), fly = Math.pow(clamp((t - 6.0) / 0.5), 2);                      // page -> phone
  const [bx0, by0] = btnAt(t), [px0] = btnAt(t - 0.1), vx = (bx0 - px0) / 0.1;
  const grow = spring(t - 4.0, 16, 9) * (1 - ease(clamp((t - 4.72) / 0.16))), zoom = 1 + 1.65 * grow;
  const drop = ease(clamp((t - 4.1) / 0.14)) * (1 - ease(clamp((t - 4.72) / 0.16)));
  const bx = lerp(bx0, 170, clamp(grow)), by = lerp(by0, FLOOR - 25 * zoom + 2, drop), flat = t >= 4.17 && t < 4.75;

  /* the page */
  let page = sitePage(t) + headlineG(t);
  let g = scaffold(clamp((t - 4.95) / 0.5)) + cone(690, spring(t + 0.3, 12, 8) * (1 - ramp(t, 5.95, 6.15)));
  const X = lerp(BLD_LI, PH_LI, out), wdt = 1 - out;
  const floor = `<path d="M${f(lerp(-18, -190, wdt))},${FLOOR} L${f(lerp(814, 1080, wdt))},${FLOOR}" ${L}/>`;

  /* me and the button */
  let me = '';
  if (t >= 1.05 && t < 4.17) {
    const walk = clamp(Math.abs(vx) / 260), hb = Math.max(60, FLOOR - (by + 25 * zoom));
    const F = carryForm(Math.max(hb, 215), t * TAU * 2.6, walk, -Math.sign(vx) * Math.min(70, Math.abs(vx) * 0.07));
    if (hb < 215) { F.tr.sy = hb / 215; F.tr.sx = 1 + (1 - hb / 215) * 0.6; }
    F.x = bx;
    const strain = between(t, 2.3, 2.72) || between(t, 2.95, 3.2);
    me = drawRig(F, { expr: t < 1.75 ? 'proud' : t > 3.95 ? 'wow' : strain ? 'squished' : t > 3.2 ? 'hurt' : 'neutral', look: t < 3.9 ? [5, 0] : [0, -5], helmet: true });
  } else if (flat) {
    const w = Math.sin(t * 34) * 3, hx = bx + 85 * zoom + 58;
    me = `<g transform="translate(${f(hx)},${FLOOR - 36}) rotate(${f(84 + w)})">${meHead(0, 0, 'squished', [0, 0])}</g>` + tube([[hx - 60, FLOOR - 12], [hx + 10, FLOOR + 2], [hx + 64, FLOOR - 8 + w]], 14) + `<ellipse cx="${f(hx + 68)}" cy="${f(FLOOR - 9 + w)}" rx="9" ry="8" ${W}/>`
      + `<g transform="translate(${f(hx + 96 + 30 * ramp(t, 4.17, 4.5))},${f(FLOOR + 13 - 70 * Math.sin(Math.PI * clamp((t - 4.17) / 0.35)))})">${helmetMe(0, 0, 0)}</g>`;
  } else if (t >= 4.75 && t <= 5.12) {                                                           // flung into the picture frame
    const u = clamp((t - 4.75) / 0.37), F = FORMS.stand(t), q = 1.3;
    [[-1, 'aL'], [1, 'aR']].forEach(([s, n]) => F[n] = Lm([s*50, -232], [s*100, -236], [s*112, -300], 13, 15, 10));
    F.x = lerp(400, IMG[0] + IMG[2]/2, u); F.tr.ty = lerp(0, 73, u) - 110 * Math.sin(Math.PI * u); F.tr.r = -360 * ease(u); F.tr.py = -200; F.tr.sx = F.tr.sy = lerp(0.6, q, u);
    me = drawRig(F, { expr: 'wow', look: [0, 0], helmet: true });
  }
  const land = Math.max(0, 1 - Math.abs(t - 3.68) / 0.1), btn = t >= 1.05 ? buttonG(bx, by, zoom, land) : '';
  if (t >= 4.75) page += btn;                                                                   // placed for good

  /* Lior: helmet, tablet, finger */
  const p = liorPose(1); p.x = X;
  const tw = lerp(48, 118, wdt), th = lerp(84, 92, wdt), tx = X - lerp(78, 92, wdt), ty = lerp(166, 170, wdt), rot = lerp(5, -4, wdt);
  const tap = Math.max(...[0.2, 0.5, 4.72].map(a => bump(t, a - 0.12, a + 0.12)));
  let fin = [tx + (bx0 - 270) * tw / 720, ty + (by0 - 130) * th / 590 + 4];                       // her finger drags the real button
  if (t < 1.5) fin = lerpPts([[tx + 20, ty - 8 - 16 * (1 - tap)]], [fin], ramp(t, 1.2, 1.5))[0];
  if (t > 3.75) fin = lerpPts([fin], [[tx + 8 + 26 * clamp(grow), ty - 6 - 16 * clamp(grow) - 14 * tap]], ramp(t, 3.75, 3.95))[0];
  fin = lerpPts([fin], [[X + 4, 226]], ramp(t, 5.1, 5.4))[0];
  fin = lerpPts([fin], [[X - 57, 181]], ramp(t, 6.3, 6.58))[0];                                   // ready to swipe
  const armS = [[X+30, p.top+9], [lerp(X+58, X+40, 0), 236], [fin[0] + 12 * (1 - ramp(t, 5.1, 5.4)), fin[1]]], armP = [[X-30, p.top+9], [X-62, 252], [X - lerp(78, 70, wdt), lerp(212, 216, wdt)]];
  let le = 'neutral', ll = [-6, 0], lr = -3;
  if (between(t, 1.7, 3.7)) { lr = -3 + [4, -5, 5, -4, 3][ORDERS.filter(o => t >= o[0]).length - 1]; }
  if (between(t, 3.95, 4.2)) { le = 'smug'; ll = [0, 3]; }
  if (between(t, 4.2, 4.7)) { le = 'laugh'; ll = [0, 0]; lr = -4 + Math.sin(t * 20) * 2.5; }
  if (between(t, 5.3, 6.0)) { le = 'laugh'; ll = [-4, 0]; }
  const hat = clamp((t - 5.95) / 0.45), hatG = hat < 1 ? `<g transform="translate(${f(X + 130 * hat)},${f(p.head + 12 - 420 * hat)}) rotate(${f(lr + 200 * hat)})">${helmetLi}</g>` : '';
  const li = `<g transform="rotate(${f(lr * 1.15)} ${f(X)} ${p.top})">${liorHair(X, p.head)}</g>` + liorBody(p) + tube(armP)
    + tabletG(tx, ty, tw, th, rot, wdt, t, t >= 1.05 ? [bx0, by0] : [-400, 900], t >= 1.05 ? 1 + clamp(grow) : 0) + `<ellipse cx="${f(armP[2][0])}" cy="${f(armP[2][1])}" rx="9" ry="8" ${W}/>`
    + tube(armS) + pokeHand(armS[2], [armS[2][0] + 10, armS[2][1] + 4]) + `<g transform="rotate(${f(lr)} ${f(X)} ${p.top})">${liorHead(X, p.head, le, ll)}</g>` + hatG;

  /* compose */
  const sc = lerp(1, 0.055, fly), shake = t > 4.2 ? Math.exp(-8 * (t - 4.2)) * Math.cos((t - 4.2) * 40) * 9 : 0;
  const pop5 = Math.exp(-6 * Math.max(0, t - 5.12)) * Math.sin(Math.max(0, t - 5.12) * 26) * 0.02;
  g += floor;
  const pageG = `<g transform="translate(${f(lerp(270, tx, fly))},${f(lerp(130, ty, fly))}) scale(${(sc * (1 + pop5)).toFixed(4)}) translate(-270,-130)">${page}</g>`;
  g += (t < 6 ? pageG : '') + (t < 4.75 ? me + btn : '') + li + (t >= 6 && fly < 1 ? pageG : '') + (t >= 4.75 ? me : '');
  ORDERS.forEach(([a, ang]) => { const u = (t - a) / 0.42; if (u > 0 && u < 1) { const s = spring(t - a, 18, 10) * (1 - ramp(u, 0.8, 1));
    g += `<g transform="translate(${BLD_LI - 118},${f(40)}) scale(${s.toFixed(3)})"><path d="M-36,-30 Q-38,-62 0,-62 Q38,-62 36,-28 Q36,0 8,0 L20,20 L-8,0 Q-36,0 -36,-30Z" ${W}/><g transform="translate(0,-31) rotate(${ang})"><path d="M-17,0 L15,0 M4,-11 L16,0 L4,11" stroke="${INK}" stroke-width="5.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g></g>`; } });
  if (between(t, 3.2, 4.0)) [0, 1, 2].forEach(i => { const u = (t * 2.2 + i / 3) % 1; g += `<path transform="translate(${f(bx - 62 - 44*u)},${f(88 - 26*Math.sin(u*Math.PI) + i*13)}) rotate(60)" d="M0,-8 Q7,2 0,5 Q-7,2 0,-8Z" ${W}/>`; });
  if (between(t, 4.2, 4.45)) g += burst(bx, FLOOR - 60, 250, 90, (t - 4.2) / 0.25, 14);
  if (between(t, 0.95, 1.2)) g += burst(62, -50, 110, 36, (t - 0.95) / 0.25, 10, 22);
  if (between(t, 3.68, 3.9)) g += burst(62, 8, 100, 40, (t - 3.68) / 0.22, 10, 20);
  if (between(t, 5.12, 5.45)) g += burst(430, 73, 165, 150, (t - 5.12) / 0.33, 16, 46);
  const A = [-150, -192, 1180, 663.7], Z = [-62, -80, 920, 517.4], cam = A.map((a, i) => lerp(a, Z[i], out));
  cam[1] += shake;
  return { g, cam };
}
const RSP_DUR = 5.0, WX0 = -80, GO = 3.05, FALL = 3.62, LANDED = 3.86;
function winW(t) {
  let w = lerp(lerp(940, 330, ramp(t, 0.85, 1.45)), 215, ramp(t, 1.85, 2.25));
  if (between(t, 2.6, GO)) w -= 10 * ramp(t, 2.6, 2.9) - Math.sin(t * 60) * 4 * ramp(t, 2.7, 3.0);        // edge straining
  return t >= GO ? lerp(205, 940, spring(t - GO, 15, 7)) : w;
}
const pxOf = w => Math.round(w >= 330 ? lerp(768, 1440, (w - 330) / 610) : lerp(375, 768, (w - 215) / 115));
const tightOf = w => clamp((330 - w) / 115);
const rspLiX = t => t < 0.85 ? lerp(PH_LI, 745, ramp(t, 0.3, 0.82)) : t < GO ? lerp(WX0 + winW(t) - lerp(115, 135, ramp(t, 0.85, 1.4)), WX0 + winW(t)/2, tightOf(winW(t))) : lerp(WX0 + 107, 745, spring(t - GO - 0.03, 13, 8));
function pageBits(x, y, s) {       // the page's content block, centred on x
  return pop(f(x), f(y), s, s, `<text x="${f(x)}" y="${f(y - 108)}" text-anchor="middle" font-family="Arial Black, Arial, sans-serif" font-weight="900" font-size="58" fill="${INK}">Hello.</text>
    <rect x="${f(x-140)}" y="${f(y-88)}" width="280" height="180" rx="4" ${W}/><path d="M${f(x-138)},${f(y+78)} L${f(x-60)},${f(y-12)} L${f(x-10)},${f(y+44)} L${f(x+44)},${f(y-32)} L${f(x+138)},${f(y+78)}" ${L}/><circle cx="${f(x-84)}" cy="${f(y-50)}" r="15" ${B}/>
    <path d="M${f(x-130)},${f(y+122)} l260,0 M${f(x-105)},${f(y+146)} l210,0" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` + buttonG(x, y + 196, 0.9));
}
function drawResponsive(t) {
  const open = ramp(t, 0, 0.36), w = winW(t), x1 = WX0 + w, tight = tightOf(w), top = lerp(-140, -192, tight), small = lerp(1, 0.66, tight);
  const held = t < GO ? ramp(t, 0.62, 0.84) : 1 - ramp(t, GO, GO + 0.12);
  const X = rspLiX(t);
  const burger = t < GO ? snap(t, 1.2, 1.42) : 1 - ramp(t, GO, GO + 0.15);

  /* window */
  const ph0 = [PH_LI - 78 - 24, 166 - 42, 48, 84], r = [WX0, top, w, FLOOR - top].map((v, i) => lerp(ph0[i], v, open));
  const player = ramp(t, 4.45, 4.75), [rx, ry, rw, rh] = r;
  let g = `<rect x="${f(rx)}" y="${f(ry)}" width="${f(rw)}" height="${f(rh + 44 * player)}" rx="${f(lerp(9, 12, open))}" ${W}/>`;
  if (open > 0.6) {
    const a = clamp((open - 0.6) / 0.4);
    g += `<g opacity="${f(a)}"><path d="M${f(rx)},${f(ry+32)} l${f(rw)},0" ${L}/>` + [20, 38, 56].map(d => `<circle cx="${f(rx+d)}" cy="${f(ry+16)}" r="5.5" ${W}/>`).join('') + `<rect x="${f(rx+80)}" y="${f(ry+8)}" width="${f(Math.max(30, rw*0.42))}" height="16" rx="8" ${W}/>`;
    g += `<circle cx="${f(rx+30)}" cy="${f(ry+58)}" r="9" ${B}/>`;
    const links = 1 - clamp(burger * 1.5);
    if (links > 0.02) g += `<g transform="translate(0,${f(-14*(1-links))})" opacity="${f(links)}"><path d="M${f(rx+rw-190)},${f(ry+58)} l38,0 M${f(rx+rw-132)},${f(ry+58)} l38,0 M${f(rx+rw-74)},${f(ry+58)} l46,0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`;
    if (burger > 0.02) g += pop(f(rx+rw-38), f(ry+58), burger, burger, `<path d="M${f(rx+rw-52)},${f(ry+49)} l28,0 m-28,9 l28,0 m-28,9 l28,0" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>`);
    g += '</g>';
  }
  // content: lives between us, gets sucked into the menu icon when there's no room, and pops back out
  const eat = t < GO ? ramp(t, 1.12, 1.38) : 1 - spring(t - GO - 0.12, 13, 8), born = spring(t - 0.3, 13, 8), cs = born * (1 - eat);
  if (cs > 0.02) g += pageBits(lerp(WX0 + w * 0.52, x1 - 38, clamp(eat)), lerp(88, top + 58, clamp(eat)), cs * clamp(lerp(0.55, 1, (w - 480) / 420)) );
  if (player > 0) {
    const py = FLOOR + 22;
    g += `<path d="M${f(rx)},${FLOOR} l${f(rw)},0" ${L}/><g opacity="${f(player)}"><path d="M${f(rx+24)},${py-10} l18,10 l-18,10 Z" ${B}/><path d="M${f(rx+66)},${py} L${f(rx+rw-30)},${py}" stroke="${INK}" stroke-width="3" stroke-linecap="round"/><path d="M${f(rx+66)},${py} l${f(120 * player)},0" stroke="${INK}" stroke-width="8" stroke-linecap="round"/><circle cx="${f(rx+66+120*player)}" cy="${py}" r="9" ${W}/></g>`;
  }
  const floorA = 1 - ramp(t, 0.1, 0.4);
  if (floorA > 0) g += `<path d="M${f(lerp(398, -18, floorA))},${FLOOR} L${f(lerp(398, 814, floorA))},${FLOOR}" ${L}/>`;

  /* me */
  const hop = clamp((t - 1.92) / 0.36), hang = t >= GO && t < FALL, hx = WX0 + w/2, headTop = FLOOR - 400 * small + 12;       // her hair, where I stand
  let F, o = { expr: 'neutral', look: [5, 0] }, ms = small;
  const out = y => s => Lm([s*50,-232], [s*96,-246 + y*0.4], [s*122,-214 + y], 13, 15, 10);
  if (t < 0.75) {
    const u = t + PHONE_END - BALL_T, k = spring(t - 0.08, 13, 8);
    F = mixForm(FORMS.ball(u), FORMS.stand(t), k, k, spring(t - 0.11, 13, 8), spring(t - 0.1, 13, 8)); o.ball = clamp(1 - (t - 0.05) / 0.15); F.tr.sy *= 1 + 0.14 * bump(t, 0.08, 0.35);
    if (t < 0.4) o.expr = t < 0.1 ? 'squished' : 'wow';
  } else F = FORMS.stand(t);
  const homeX = 80;
  if (t < 1.92) {
    const room = clamp((X - 64 - WX0) / 150);                                             // how much width she leaves me
    const sq = lerp(0.3, 1, room); F.x = lerp(lerp(PH_ME, homeX, ramp(t, 0.35, 0.8)), WX0 + 8 + 64 * sq, ramp(t, 0.95, 1.4));
    F.tr.sx *= t < 0.75 ? 1 : sq; F.tr.sy *= t < 0.75 ? 1 : 1 + (1 - sq) * 0.3;
    if (t > 1.15) { o.expr = t < 1.4 ? 'wow' : 'squished'; }
  } else if (t < GO) {                                                                        // hop up and balance on her head
    const wb = Math.sin(t * 13) * (1 - 0.5 * ramp(t, 2.3, 3)) * ramp(t, 2.2, 2.35);
    F.x = lerp(WX0 + 50, hx, ease(hop)); F.tr.ty = (headTop - FLOOR) * ease(hop) - 46 * Math.sin(Math.PI * hop);
    const land = t > 2.28 ? Math.exp(-9 * (t - 2.28)) * Math.cos((t - 2.28) * 30) : 0;
    F.tr.sx = small * (1 + 0.14 * land); F.tr.sy = small * (1 - 0.18 * land); F.tr.r = wb * 7;
    const ok = ramp(t, 1.92, 2.15); F.aL = Lm(...lerpPts(F.aL.p, out(wb*34)(-1).p, ok), 13, 15, 10); F.aR = Lm(...lerpPts(F.aR.p, out(-wb*34)(1).p, ok), 13, 15, 10);
    o.expr = t < 2.5 ? 'wow' : 'proud'; o.look = [0, t < 2.5 ? 4 : 0];
  } else {
    const fall = clamp((t - FALL) / (LANDED - FALL)), hit = t - LANDED, y0 = FLOOR - 400 * 0.66 + 12 - FLOOR;
    F.x = lerp(WX0 + 107, homeX, ramp(t, GO, GO + 0.3)); F.tr.ty = y0 * (1 - fall * fall) - 34 * spring(t - GO, 12, 8) * (1 - fall * fall);
    const gs = lerp(lerp(0.66, 0.78, spring(t - GO, 13, 8)), 1, fall), q = hit > 0 ? Math.exp(-6 * hit) * Math.cos(hit * 24) : 0;
    F.tr.sx = gs * (1 + 0.24 * q) * (hit < 0 && fall > 0 ? 0.92 : 1); F.tr.sy = gs * (1 - 0.32 * q) * (hit < 0 && fall > 0 ? 1.12 : 1);
    const a = 1 - ramp(hit, 0.1, 0.35), flap = Math.sin(t * 38) * 22;
    F.aL = Lm(...lerpPts(F.aL.p, out(fall > 0 ? -90 : flap)(-1).p, a), 13, 15, 10); F.aR = Lm(...lerpPts(F.aR.p, out(fall > 0 ? -90 : -flap)(1).p, a), 13, 15, 10);
    if (hang) { F.lL = Lm([-22,-138], [-30, -70], [-28 + Math.sin(t*34)*16, -22], 42, 42, 40); F.lR = Lm([22,-138], [30, -70], [28 - Math.sin(t*34)*16, -22], 42, 42, 40); }
    o.expr = hit > 0.45 ? 'proud' : hit > 0 ? 'squished' : 'wow'; o.look = hit > 0.45 ? [4, 0] : [0, hang ? 6 : 0];
  }
  const me = drawRig(F, o);

  /* Lior */
  const p = liorPose(1); p.x = X;
  const dx = t < GO ? (X - rspLiX(t - 0.08)) / 0.08 : 0;
  const walk = clamp(Math.abs(dx) / 240), dir = Math.sign(dx) || 1, pull = between(t, 0.85, 2.3) ? 1 : 0;
  p.noLegs = walk > 0.05; p.sway = -dir * 14 * walk;
  let legs = '';
  if (p.noLegs) [0, Math.PI].forEach((d, i) => {
    const s = i ? 1 : -1, hip = [X + s*16, 250 - FLOOR], rl = runLeg(t * TAU * 2.6 + d, [s*12, hip[1]], 44 * walk, 34 * walk, 14 * walk), m = v => X + dir * v;
    legs += `<path d="${limbPath(Lm([hip[0], 250], [m(rl.mid[0]), rl.mid[1] + FLOOR], [m(rl.foot[0]), rl.foot[1] + FLOOR - 9], 17, 14, 11))}" ${W}/><g transform="translate(${f(m(rl.foot[0]))},${f(rl.foot[1] + FLOOR - 8)}) scale(${dir},1) rotate(${f(rl.rot * walk)})"><path d="M-8,-3 L6,-3 Q20,0 19,8 L-9,8 Z" ${W}/></g>`;
  });
  const shL = [X-30, p.top+9], shR = [X+30, p.top+9];
  const grip = [(x1 - X) / small + X, (200 - FLOOR) / small + FLOOR];
  let armR = lerpPts(lerpPts([shR, [X+58, 236], [X+4, 226]], [shR, [X+62, 236], [X+42, 214]], ramp(t, 0.05, 0.3)), [shR, [(shR[0] + grip[0]) / 2, Math.max(shR[1], grip[1]) + 26], grip], held);
  let armL = lerpPts([shL, [X-62, 252], [X-78, 212]], [shL, [X-60, 170], [X-50 - 10 * Math.sin(t * 16) * walk, 226]], ramp(t, 0.1, 0.35));
  if (t > GO) { const u = bump(t, GO, GO + 0.75); armR = lerpPts(armR, [shR, [X+74, 120], [X+84, 62]], u); armL = lerpPts(armL, [shL, [X-74, 120], [X-84, 62]], u); }     // hands off!
  let le = 'neutral', ll = [-6, 0], lr = -3;
  if (between(t, 0.3, 0.85)) { ll = [6, 0]; lr = 3; }
  if (pull) { ll = [-6, 0]; lr = -6 * walk; }
  if (between(t, 1.45, 1.85)) le = 'smug';
  if (between(t, 2.3, GO)) { le = t < 2.65 ? 'unimpressed' : 'smug'; ll = [0, -5]; lr = Math.sin(t * 13) * 2; }
  if (between(t, LANDED, 4.65)) { le = 'laugh'; ll = [-4, 0]; lr = -4 + Math.sin(t * 20) * 2.5; }
  const squash = t > 2.28 && t < GO ? Math.exp(-9 * (t - 2.28)) * Math.cos((t - 2.28) * 30) * 0.07 : 0, hand = q => `<ellipse cx="${f(q[0])}" cy="${f(q[1])}" rx="9" ry="8.5" ${W}/>`;
  const leanL = pull ? -5 * walk : 0;
  const li = `<g transform="translate(${f(X)},${FLOOR}) scale(${(small * (1 + squash)).toFixed(3)},${(small * (1 - squash)).toFixed(3)}) translate(${f(-X)},${-FLOOR})">${legs}<g transform="rotate(${f(leanL)} ${f(X)} 240)"><g transform="rotate(${f(lr * 1.15)} ${f(X)} ${p.top})">${liorHair(X, p.head)}</g>${liorBody(p)}${tube(armL)}${hand(armL[2])}<g transform="rotate(${f(lr)} ${f(X)} ${p.top})">${liorHead(X, p.head, le, ll)}</g></g>${tube(armR)}${hand(armR[2])}</g>`;

  /* the handle on the window edge, with a live width readout */
  const hs = t < GO ? spring(t - 0.45, 14, 8) : 1 - ramp(t, 4.0, 4.2);
  let handle = '';
  if (hs > 0.02) {
    const px = pxOf(w), hit = [1.4, 2.25].reduce((a, q) => a + bump(t, q, q + 0.25), 0), lx = x1 + 74;
    handle = pop(f(x1), 200, hs, hs, `<rect x="${f(x1-7)}" y="168" width="14" height="64" rx="7" ${W}/>`) + pop(f(lx), 118, hs * (1 + 0.18 * hit), hs * (1 + 0.18 * hit), `<rect x="${f(lx-58)}" y="98" width="116" height="40" rx="20" ${B}/><text x="${f(lx)}" y="126" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="23" fill="#fff">${px} px</text>`);
  }
  g += t < GO && t >= 1.92 ? me + handle + li : handle + (t < 1.92 ? me + li : li + me);
  if (between(t, LANDED, LANDED + 0.28)) g += burst(homeX, 400, 90, 46, (t - LANDED) / 0.28, 12);
  if (between(t, GO, GO + 0.25)) g += [60, 130, 270, 340].map((y, i) => `<path d="M${f(x1 - 60 - i*13)},${y} l${-60 - (i*17) % 40},0" ${L}/>`).join('');
  const Z = [-62, -80, 920, 517.4], cx = lerp(390, WX0 + w/2, 0.62) + 42 * clamp((w - 500) / 400) * (1 - ramp(t, 3.9, 4.4)), A = [cx - 590, -216, 1180, 663.7 + 0], cam = Z.map((a, i) => lerp(a, A[i], ramp(t, 0, 0.45)));
  cam[1] += lerp(0, 26, player) + (t > LANDED ? Math.exp(-8 * (t - LANDED)) * Math.cos((t - LANDED) * 40) * 7 : 0);
  return { g, cam };
}
const TL_DUR = 67 / 12, TL_CUT = 3.08, TL_REW = 4.12;
function keyed(t, K) {
  if (t <= K[0][0]) return K[0][1];
  for (let i = 1; i < K.length; i++) if (t < K[i][0]) return lerp(K[i-1][1], K[i][1], ease((t - K[i-1][0]) / (K[i][0] - K[i-1][0])));
  return K[K.length-1][1];
}
const tlV = t => keyed(t, [[0.5, 0], [1.4, 1], [1.5, 1], [2.0, 0], [2.1, 0], [2.75, 0.2], [3.1, 0.2], [4.05, 1], [TL_REW, 1], [5.0, -1.6]]);      // what moment of the clip we are on
const tlPX = t => t < TL_REW ? 640 + 170 * tlV(t) : lerp(810, 560, ramp(t, TL_REW + 0.05, 4.95));
const topRound = (x, y, w, h, r) => `M${f(x)},${f(y+h)} L${f(x)},${f(y+r)} Q${f(x)},${f(y)} ${f(x+r)},${f(y)} L${f(x+w-r)},${f(y)} Q${f(x+w)},${f(y)} ${f(x+w)},${f(y+r)} L${f(x+w)},${f(y+h)}`;
const botRound = (x, y, w, h, r) => `M${f(x)},${f(y)} L${f(x)},${f(y+h-r)} Q${f(x)},${f(y+h)} ${f(x+r)},${f(y+h)} L${f(x+w-r)},${f(y+h)} Q${f(x+w)},${f(y+h)} ${f(x+w)},${f(y+h-r)} L${f(x+w)},${f(y)} Z`;
const noInk = s => s.replaceAll(`fill="${INK}" stroke=`, 'fill="#fff" stroke=').replaceAll('stroke="#fff"', `stroke="${INK}"`);      // one step back: the colour is gone
const GL = `fill="none" stroke="${INK}" stroke-width="1.6" stroke-linecap="round"`;
const joint = p => `<circle cx="${f(p[0])}" cy="${f(p[1])}" r="5" ${W}/>`;
const bone = P => `<path d="M${P.map(p => f(p[0]) + ',' + f(p[1])).join(' L')}" ${L}/>` + P.map(joint).join('');
function wireHead(x, y, rx, ry, look, mouth) {
  return `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${rx}" ry="${ry}" ${W}/><path d="M${f(x-rx)},${f(y-4)} L${f(x+rx)},${f(y-4)} M${f(x)},${f(y-ry)} L${f(x)},${f(y+ry)}" ${GL}/>`
    + [-12, 12].map(d => `<circle cx="${f(x+d+look[0])}" cy="${f(y-4+look[1])}" r="3.4" fill="${INK}"/>`).join('') + mouth;
}
function wireMe(F, look) {      // me as a wireframe, built on whatever pose the rig is in
  const mid = l => [[l.p[0][0], l.p[0][1]], [(l.p[0][0] + 2*l.p[1][0] + l.p[2][0]) / 4, (l.p[0][1] + 2*l.p[1][1] + l.p[2][1]) / 4], l.p[2]];
  const ys = F.torso.map(p => p[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), at = (y, s) => { const r = F.torso.filter(p => Math.abs(p[1] - y) < 14).map(p => p[0]); return s < 0 ? Math.min(...r) : Math.max(...r); };
  const q = [[at(y0, -1) - 8, y0 + 4], [at(y0, 1) + 8, y0 + 4], [at(y1, 1), y1], [at(y1, -1), y1]], pt = q.map(p => f(p[0]) + ',' + f(p[1])), h = F.head, foot = l => `<path d="M${f(l.p[2][0]-14)},${f(l.p[2][1]+17)} l34,0 l-8,-14 l-22,0 Z" ${W}/>`;
  return `<g transform="translate(${f(F.x + F.tr.tx)},${f(FLOOR + F.tr.ty)})">` + foot(F.lL) + foot(F.lR) + bone(mid(F.lL)) + bone(mid(F.lR)) + bone(mid(F.aL)) + bone([[h.x, h.y + 40], F.neck])
    + `<path d="M${pt.join(' L')} Z" ${W}/><path d="M${pt[0]} L${pt[2]} M${pt[1]} L${pt[3]}" ${GL}/>` + bone(mid(F.aR))
    + (look ? wireHead(h.x, h.y, 34, 41, look, `<ellipse cx="${f(h.x + look[0]*0.5)}" cy="${f(h.y + 21)}" rx="5" ry="6" ${W}/>`) : '') + '</g>';
}
function wireLi(X, p, armL, armR, look, o = {}) {
  const c = X, box = `M${c-32},${p.top} L${c+32},${p.top} L${c+40},${p.waist} L${c-40},${p.waist} Z`, sk = `M${c-39},${p.waist} L${c+39},${p.waist} L${c+p.hemW},${p.hem} L${c-p.hemW},${p.hem} Z`;
  return (o.bare ? '' : `<circle cx="${c}" cy="${p.head + 12}" r="76" fill="#fff" stroke="${INK}" stroke-width="2.4" stroke-dasharray="9 8"/>`) + bone([[c, p.head + 38], [c, p.top]]) + [-1, 1].map(s => bone([[c + s*18, p.hem], [c + s*18, FLOOR - 8]]) + `<path d="M${c+s*18-12},${FLOOR} l24,0 l-6,-10 l-12,0 Z" ${W}/>`).join('')
    + `<path d="${sk}" ${W}/><path d="${box}" ${W}/><path d="M${c-32},${p.top} L${c+40},${p.waist} M${c+32},${p.top} L${c-40},${p.waist} M${c-39},${p.waist} L${c+p.hemW},${p.hem} M${c+39},${p.waist} L${c-p.hemW},${p.hem}" ${GL}/>`
    + (armL ? bone(armL) : '') + bone(armR) + (o.bare ? '' : (o.rot || (s => s))(wireHead(c, p.head, 30, 37, look, o.laugh ? `<path d="M${c-11},${p.head+14} l22,0 q-2,16 -11,16 q-9,0 -11,-16 Z" ${B}/>` : `<path d="M${c-8},${p.head+20} Q${c},${p.head+26} ${c+8},${p.head+20}" ${L}/>`)));
}
function scissorsG(x, y, rot, open, s) {
  return `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${s.toFixed(3)})">` + [-1, 1].map(k => `<g transform="rotate(${f(k * open)})"><path d="M-70,${k*9} Q-30,${-k*8} 0,${-k*5} L22,${k*10} L16,${k*18} L-6,${k*7} Z" ${W}/><ellipse cx="32" cy="${k*23}" rx="19" ry="14" fill="none" stroke="${INK}" stroke-width="10"/></g>`).join('') + `<circle r="4" ${B}/></g>`;
}
function tlClips(shift, cut, off, t) {       // the two tracks. cut = x the scissors have reached, off = how far the top strip slid
  let g = '';
  const y = 458, h = 60, box = (x, w, yy, hh) => `<rect x="${f(x)}" y="${f(yy)}" width="${f(w)}" height="${hh}" rx="5" ${W}/>`, vis = x => x > -260 && x < 1120, up = i => spring(t - 0.22 - i * 0.07, 13, 9);
  const sx = -1500 + shift; if (shift > 0) { g += box(sx, 1390, y, h); for (let i = 0; i < 18; i++) { const x = sx + 12 + i*77; if (vis(x)) g += `<rect x="${f(x)}" y="${y+9}" width="64" height="42" ${L}/><path d="M${f(x)},${y+9} l64,42 m0,-42 l-64,42" ${GL}/>`; } }
  const hx = -98 + shift, a = up(0); if (vis(hx) || vis(hx + 500)) { let c = box(hx, 516, y, h); for (let i = 0; i < 6; i++) { const x = hx + 10 + i*84; c += `<rect x="${f(x)}" y="${y+9}" width="74" height="42" rx="2" ${W}/><path d="M${f(x+2)},${y+48} l22,-20 l14,13 l14,-18 l20,25" ${L}/><circle cx="${f(x+14)}" cy="${y+20}" r="4" fill="${INK}"/>`; } g += pop(f(hx + 258), y + h, 1, a, c); }
  const mx = 426 + shift, w = 500, b = up(1), n = 10, seam = y + 33;
  if (vis(mx)) {
    const head = i => { const x = mx + 25 + i*50; return `<circle cx="${f(x+2)}" cy="${y+12}" r="6" ${W}/><path d="M${f(x-8)},${y+20} l16,0 l1,13 l-18,0 Z" fill="${INK}"/>`; };
    const legs = i => { const x = mx + 25 + i*50, k = [9, 3, -7, 4][i % 4]; return `<path d="M${f(x)},${seam+1} l${k},9 l${k > 0 ? 3 : -6},11 M${f(x)},${seam+1} l${-k},10 l${k > 0 ? -6 : 3},9" ${L}/>`; };
    const all = fn => Array.from({ length: n }, (_, i) => fn(i)).join('');
    let c;
    if (off > 0.5) c = `<rect x="${f(mx)}" y="${seam+1}" width="${w}" height="${h-33}" rx="4" ${W}/>` + all(legs) + `<g transform="translate(${f(off)},-4)"><rect x="${f(mx)}" y="${y}" width="${w}" height="33" rx="4" ${W}/>` + all(head) + '</g>';
    else { c = box(mx, w, y, h) + all(legs) + all(head); if (cut < mx + w) c += `<path d="M${f(mx+w)},${seam} L${f(Math.max(mx, cut))},${seam}" ${L}/>`; }
    g += pop(f(mx + 250), y + h, 1, b, c);
  }
  const wv = up(2), wx = -1500 + shift; let d = '';
  for (let i = 0; i < 190; i++) { const x = wx + i*13 + 8; if (x > -130 && x < 1010) { const k = 3 + 11 * Math.abs(Math.sin(i*1.7) * Math.sin(i*0.31)); d += `M${f(x)},${f(547-k)} L${f(x)},${f(547+k)} `; } }
  return g + pop(400, 547, 1, wv, `<path d="${d}" ${L}/>`);
}
function drawTimeline(t) {
  const inn = ramp(t, 0, 0.42), back = ramp(t, 4.72, 5.12), k = inn * (1 - back), v = tlV(t), PX = tlPX(t), rew = between(t, TL_REW, 5.0);
  const mx = -80, mw = lerp(940, 470, k), my = lerp(-140, -84, k), mr = mx + mw, inBars = 1 - ramp(t, 4.6, 4.8);
  const px = lerp(-80, -125, k), pw = lerp(940, 1125, k), ph = lerp(44, 148, inn) * (1 - back);
  let g = `<path d="${topRound(mx, my, mw, FLOOR - my, 12)}" ${W}/>`;

  /* monitor: the landscape I run through */
  const gone = 1 - ramp(t, 4.45, 4.65), s = v * 430;
  g += `<clipPath id="mon"><rect x="${f(mx+1.5)}" y="${f(my+33)}" width="${f(mw-3)}" height="${f(FLOOR-my-33)}"/></clipPath><g clip-path="url(#mon)">`;
  if (gone > 0.02) [[40, roundTree(210, 62)], [250, pine(170)], [400, bush], [520, flower], [590, roundTree(170, 50)], [700, tuft], [745, flower]].forEach(([x, art], i) => {
    const q = spring(t - 0.38 - i*0.03, 12, 8) * gone; g += growAt((((x - s * (i % 2 ? 1 : 0.85)) % 800) + 800) % 800 - 210, q, art); });
  [[60, 0], [460, -22]].forEach(([x, y], i) => { const q = spring(t - 0.45 - i*0.05, 12, 8) * gone, cx = (((x - s*0.3) % 700) + 700) % 700 - 160; if (q > 0.02) g += `<g transform="translate(${f(cx)},${f(18 + y)}) scale(${(q*0.8).toFixed(3)})">${cloud}</g>`; });
  g += '</g>';
  const hd = 1 - back, links = 1 - ramp(t, 0, 0.18);
  if (hd > 0.02) g += `<g opacity="${f(hd)}"><path d="M${f(mx)},${f(my+32)} l${f(mw)},0" ${L}/>` + [20, 38, 56].map(d => `<circle cx="${f(mx+d)}" cy="${f(my+16)}" r="5.5" ${W}/>`).join('') + `<rect x="${f(mx+80)}" y="${f(my+8)}" width="${f(mw*0.42)}" height="16" rx="8" ${W}/></g>`;
  if (links > 0.02) g += `<g transform="translate(0,${f(-20*(1-links))})" opacity="${f(links)}"><circle cx="${mx+30}" cy="${f(my+58)}" r="9" ${B}/><path d="M${f(mr-190)},${f(my+58)} l38,0 M${f(mr-132)},${f(my+58)} l38,0 M${f(mr-74)},${f(my+58)} l46,0" stroke="${INK}" stroke-width="6" stroke-linecap="round"/></g>`;
  const tc = ramp(t, 0.35, 0.5) * hd, fr = Math.max(0, Math.round((v + 1.6) * 60)), two = n => String(n).padStart(2, '0');
  if (tc > 0.02) g += `<text opacity="${f(tc)}" x="${f(mr-18)}" y="${f(my+23)}" text-anchor="end" font-family="Consolas, Menlo, monospace" font-weight="700" font-size="20" fill="${INK}">00:${two(Math.floor(fr/24))}:${two(fr%24)}</text>`;

  /* the timeline panel grows out of the player bar */
  const shift = t < TL_REW ? 0 : 1250 * Math.pow(clamp((t - TL_REW) / 0.8), 1.5), cutX = t < 2.82 ? 9999 : lerp(960, 400, clamp((t - 2.82) / 0.24)), off = 62 * spring(t - TL_CUT, 14, 8) * (1 - ramp(t, TL_REW, 4.35));
  if (ph > 7) {
    g += `<path d="${botRound(px, FLOOR, pw, ph, Math.min(12, ph/2))}" ${W}/><clipPath id="pan"><rect x="${f(px+2)}" y="${FLOOR}" width="${f(pw-4)}" height="${f(ph-2)}"/></clipPath><g clip-path="url(#pan)">`;
    if (inn > 0.3) { let d = ''; for (let i = -100; i < 90; i++) { const x = i*20 + 2 + (shift % 100); if (x > px && x < px + pw) d += `M${f(x)},${FLOOR+3} l0,${i % 5 ? 7 : 15} `; } g += `<path d="${d}" stroke="${INK}" stroke-width="2" stroke-linecap="round" opacity="${f(ramp(t, 0.12, 0.35))}"/>`; }
    if (t > 0.2) g += tlClips(shift, cutX, off, t);
    const bar = 1 - ramp(t, 0.08, 0.28);
    if (bar > 0) g += `<g opacity="${f(bar)}"><path d="M-56,432 l18,10 l-18,10 Z" ${B}/><path d="M-14,442 L830,442" ${L}/><path d="M-14,442 L${f(lerp(106, PX, ramp(t, 0.02, 0.35)))},442" stroke="${INK}" stroke-width="8" stroke-linecap="round"/></g>`;
    g += '</g>';
  }
  const fl = ramp(t, 4.8, 5.1); if (fl > 0) g += `<path d="M${f(mx)},${FLOOR} L${f(mx+mw)},${FLOOR}" ${L}/>`;
  const drop = ramp(t, 0.02, 0.3); if (drop < 1) g += pageBits(lerp(mx + 940*0.52, 300, drop), lerp(88, 486, drop), lerp(1, 0.1, drop));       // the page falls into the edit

  /* me */
  const runK = ramp(t, 0.42, 0.62) * (1 - ramp(t, 4.95, 5.2)), cx = lerp(80, 160, ramp(t, 0.1, 0.5)) + 20 * ramp(t, 4.9, 5.2), split = t >= TL_CUT && t < 4.34, flail = split ? 1 : between(t, 1.5, 2.0) ? 0.6 : 0;
  const pose = (vv, fl2) => { if (runK >= 1) return FORMS.run(vv, 0, fl2); const R = FORMS.run(vv, 0, fl2), F = mixForm(FORMS.stand(t + RSP_DUR), R, runK, runK, runK, runK); if (runK > 0.5) { F.near = true; F.shoeR = R.shoeR; } return F; };
  const o = { expr: 'proud', look: [4, 0], run: runK > 0.5 };
  if (between(t, 0.5, 1.45)) { o.expr = t < 1.0 ? 'neutral' : 'proud'; o.look = [5, 0]; }
  if (between(t, 1.45, 2.05)) { o.expr = 'wow'; o.look = [-4, 0]; }
  if (between(t, 2.05, 2.75)) { o.expr = 'whistle'; }
  if (between(t, 2.75, TL_REW)) { o.expr = 'wow'; o.look = t < TL_CUT ? [5, 3] : [5, 4]; }
  if (t >= TL_REW) o.expr = 'squished';
  let me = '';
  if (split) {
    const u = t - TL_CUT, close = 1 - ramp(t, TL_REW, 4.32), lx = cx + 96 * spring(u, 9, 6) * close, ux = cx - 62 * spring(u, 10, 6) * close + 10 * Math.sin(u * 9) * close;
    const A = pose(v), Z = pose(v - 0.16, 1), z = y => Lm([0, y], [0, y], [0, y], 0, 0, 0);
    Object.assign(A, { x: lx, torso: A.torso.map(() => [0, -134]), aL: z(-134), aR: z(-134), near: false, hand: 0, neckW: 0 });
    Object.assign(Z, { x: ux, lL: z(-200), lR: z(-200), shoe: 0, crease: 0 }); Z.tr.ty += (-14 - 8 * Math.sin(u * 11)) * close;
    const hip = `<ellipse cx="${f(lx)}" cy="${f(FLOOR - 141 + A.tr.ty)}" rx="31" ry="9" ${W}/>`;
    me = rigParts(A, o).body + hip + drawRig(Z, o);
    if (close > 0.8) me += [-196, -168].map((y, i) => `<path d="M${f(ux + 52 + i*4)},${FLOOR + y + 52} L${f(lx - 34)},${FLOOR + y + 52}" ${GL} stroke-dasharray="2 9"/>`).join('');
    if (u < 0.28) me += burst(cx, 284, 78, 26, u / 0.28, 10, 30);
  } else {
    const F = pose(v, flail); F.x = cx;
    if (between(t, 1.45, 2.05)) F.tr.r = -7 * bump(t, 1.45, 2.05);
    me = t >= 4.75 ? wireMe(F, t < 5.16 ? [0, 0] : t < 5.4 ? [1, 9] : [8, 0]) : drawRig(F, o);
    if (between(t, 4.5, 4.75)) me = noInk(me);
  }
  if (rew && t < 4.8) me += [0, 1, 2].map(i => { const n = Math.round(t * 12), y = 10 + ((n * 97 + i * 137) % 360), z = (n * 53 + i * 71) % 90; return `<path d="M${mx+4},${y} L${f(mx + 120 + z)},${y} l10,-7 l9,13 l9,-6 L${f(mr-4)},${y} M${f(mx + 60 + z)},${y+9} l${150 + z},0" ${L}/>`; }).join('');      // tape noise
  if (between(t, 1.0, 1.4) || rew) me += [120, 170, 235, 300].map((y, i) => { const a = (i * 23 + Math.round(t*12) * 37) % 40; return `<path d="M${f(rew ? mr - 30 - a : mx + 22 + a)},${y} l${rew ? -44 : 44},0" ${L}/>`; }).join('');

  /* Lior and the playhead */
  const fly = ramp(t, TL_REW + 0.03, 4.36) * (1 - ramp(t, 4.86, 5.08)), got = ramp(t, 0.2, 0.42), let0 = ramp(t, 4.95, 5.12), grip = [PX, 215];
  const X = t < 0.45 ? lerp(745, PX + 78, ramp(t, 0.15, 0.45)) : PX + 78 + 34 * fly, p = liorPose(1); p.x = X;
  const dx = t < 0.5 || t > TL_REW ? 0 : (tlPX(t) - tlPX(t - 0.08)) / 0.08, walk = clamp(Math.abs(dx) / 200), dir = Math.sign(dx) || 1;
  p.noLegs = walk > 0.05 || fly > 0.05; p.sway = p.noLegs ? -dir * 14 * walk + 16 * Math.sin(t * 26) * fly : 0;
  let legs = '';
  if (p.noLegs) [0, Math.PI].forEach((d, i) => {
    const q = i ? 1 : -1, hip = [X + q*16, 250 - FLOOR], am = Math.max(walk, fly * 0.6), rl = runLeg(t * TAU * 2.6 + d, [q*12, hip[1]], 44 * am, 34 * am, 14 * am), m = u => X + dir * u;
    legs += `<path d="${limbPath(Lm([hip[0], 250], [m(rl.mid[0]), rl.mid[1] + FLOOR], [m(rl.foot[0]), rl.foot[1] + FLOOR - 9], 17, 14, 11))}" ${W}/><g transform="translate(${f(m(rl.foot[0]))},${f(rl.foot[1] + FLOOR - 8)}) scale(${dir},1) rotate(${f(rl.rot * am)})"><path d="M-8,-3 L6,-3 Q20,0 19,8 L-9,8 Z" ${W}/></g>`;
  });
  const dy = 104 * fly, shL = [X-30, p.top+9], shR = [X+30, p.top+9], gL = [grip[0], grip[1] - dy];
  let armL = lerpPts([shL, [X-60, 170], [X-50, 226]], [shL, [(shL[0] + gL[0]) / 2 - 2, lerp(Math.max(shL[1], gL[1]) + 30, gL[1], fly)], gL], got * (1 - let0));
  let armR = lerpPts([shR, [X+62, 236], [X+42, 214]], [shR, [X+10, gL[1] + 26], [gL[0] + 12, gL[1] + 12]], fly);
  const hold = ramp(t, 2.55, 2.7) * (1 - ramp(t, 2.95, 3.1)); armR = lerpPts(armR, [shR, [X+92, 168], [X+112, 108]], hold);
  let le = 'neutral', ll = [-6, 0], lr = -3;
  if (between(t, 0.12, 0.5)) ll = [-5, 4];
  if (between(t, 1.4, 2.1)) le = 'smug';
  if (between(t, 2.6, TL_CUT)) { le = 'smug'; ll = t < 2.82 ? [5, -3] : [0, 5]; lr = t < 2.82 ? 4 : 0; }
  if (between(t, TL_CUT, 5)) { le = 'laugh'; lr = -4 + Math.sin(t * 20) * 2.5; }
  const hand = q => `<ellipse cx="${f(q[0])}" cy="${f(q[1])}" rx="9" ry="8.5" ${W}/>`;
  const lean = -dir * 5 * walk * (dir > 0 ? -1 : 1), trail = 0.3 * fly, y0 = p.head - 10;
  let li;
  if (t >= 4.92) li = wireLi(f(X), p, armL, armR, t < 5.24 ? [0, 0] : t < 5.48 ? [-1, 9] : [-8, 0]);
  else {
    li = legs + `<g transform="rotate(${f(lean)} ${f(X)} 240)"><g transform="matrix(1,0,${trail.toFixed(3)},1,${f(-trail*y0)},0)"><g transform="rotate(${f(lr * 1.15)} ${f(X)} ${p.top})">${liorHair(X, p.head)}</g></g>${liorBody(p)}<g transform="rotate(${f(lr)} ${f(X)} ${p.top})">${liorHead(X, p.head, le, ll)}</g></g>`;
    if (t >= 4.66) li = noInk(li);
    li += tube(armR) + hand(armR[2]) + tube(armL) + hand(armL[2]);
  }
  if (fly > 0.01) li = `<g transform="rotate(${f((-58 + 5 * Math.sin(t * 30)) * fly)} ${f(grip[0])} ${grip[1]}) translate(0,${f(dy)})">${li}</g>`;
  const kx = lerp(106, PX, ramp(t, 0.02, 0.35)), ky = lerp(442, 215, ramp(t, 0.16, 0.4)), ps = 1 - ramp(t, 4.9, 5.06), low = Math.min(lerp(442, 560, ramp(t, 0.16, 0.4)), Math.max(FLOOR, FLOOR + ph - 8) + (t < 0.4 ? 99 : 0));
  let head = '', pill = '';
  if (ps > 0.02) {
    head = `<g opacity="${f(ps)}">` + (low - ky > 4 ? `<path d="M${f(kx)},${f(ky)} L${f(kx)},${f(low)}" stroke="${INK}" stroke-width="5" stroke-linecap="round"/>` + pop(f(kx), 432, inn, inn, `<path d="M${f(kx-12)},${FLOOR+2} l24,0 l0,12 l-12,12 l-12,-12 Z" ${B}/>`) : '') + `<circle cx="${f(kx)}" cy="${f(ky)}" r="${f(lerp(9, 13, inn))}" ${W}/></g>`;
    const lab = [[0.55, '1x'], [1.45, '-2x'], [2.08, '0.25x'], [2.75, null], [3.14, '1x'], [TL_REW, '-64x']].filter(q => t >= q[0]).pop();
    if (lab && lab[1]) { const ls = spring(t - lab[0], 16, 9) * (1 - ramp(t, 4.8, 4.9)), w = 36 + lab[1].length * 13, lx = PX - 14 - w/2, ly = rew ? 290 : 160; pill = pop(f(lx), ly, ls, ls, `<rect x="${f(lx - w/2)}" y="${ly-20}" width="${w}" height="40" rx="20" ${B}/><text x="${f(lx)}" y="${ly+8}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="23" fill="#fff">${lab[1].replace('-', '−')}</text>`); }
  }
  /* scissors: up in her hand, then gliding along the clip like wrapping paper */
  let sc = '';
  if (between(t, 2.55, 3.2)) { const sn = 11 + 13 * Math.sin(t * 44), d = ramp(t, 2.72, 2.84), z = t < 2.84 ? [lerp(X + 118, 985, d), lerp(78, 491, d) - 90 * Math.sin(Math.PI * d)] : [cutX + 28, 491]; sc = scissorsG(z[0], z[1], lerp(70, 0, d), sn, spring(t - 2.55, 14, 8) * (1 - ramp(t, 3.06, 3.18))); }

  g += (t < 4.75 && t > 0.1 ? `<g clip-path="url(#mon)">${me}</g>` : me) + head + li + pill + sc;
  if (between(t, 0.28, 0.5)) g += burst(300, 486, 60, 30, (t - 0.28) / 0.22, 9, 20);
  [[4.75, 160, 240], [4.92, X, 220]].forEach(([a, x, y]) => { if (between(t, a, a + 0.2)) g += burst(x, y, 110, 150, (t - a) / 0.2, 12, 24); });
  const A = [-200, -190, 1180, 663.7], Z = [-185, -118, 1245, 700.3], cam = A.map((a, i) => lerp(a, Z[i], k));
  if (rew) cam[0] += Math.sin(t * 50) * 4;
  return { g, cam };
}
const WIR_DUR = 55 / 12, W_ME = 180, W_LI = 638, PANEL = [296, -116, 216, 314];
const SLOT = { hair: [352, -26], beard: [456, -26], tee: [352, 62], dress: [456, 62], hatMe: [352, 146], hatLi: [456, 146] };
const DRAGS = [                      // what, picked up at, dropped at, where (centre of the piece), icon size
  ['hair',  0.50, 0.82, [W_ME, 99],  0.4], ['beard', 1.76, 2.0, [W_ME, 106], 0.9], ['tee', 2.16, 2.4, [W_ME, 215], 0.46],
  ['dress', 2.56, 2.8, [W_LI, 227], 0.3], ['hatMe', 2.98, 3.2, [W_ME, 46], 0.66], ['hatLi', 3.34, 3.56, [W_LI, 20], 0.48]];
const UNDO = [1.3, 1.56], UNDO_AT = [488, -95];
const HAND_KEYS = [[0.3, W_LI - 50, 226], [0.48, ...SLOT.hair], [0.5, ...SLOT.hair], [0.82, ...DRAGS[0][3]], [1.1, 300, 60], [1.28, ...UNDO_AT], [1.36, ...UNDO_AT],
  ...DRAGS.slice(1).flatMap(([n, a, b, to]) => [[a - 0.04, ...SLOT[n]], [a, ...SLOT[n]], [b, ...to]])];
const handAt = t => [keyed(t, HAND_KEYS.map(k => [k[0], k[1]])), keyed(t, HAND_KEYS.map(k => [k[0], k[2]]))];
const PIECE = {       // every piece drawn around its own centre; w,h = its selection box
  hair:  { w: 172, h: 190, g: () => liorHair(0, -12) + `<ellipse cx="0" cy="-10" rx="29" ry="36" fill="#fff" stroke="${INK}" stroke-width="3" stroke-dasharray="6 6"/>` },
  beard: { w: 84, h: 64, g: () => `<g transform="translate(0,-19)"><path d="M-33,-4 Q-34,41 0,43 Q34,41 33,-4 L29,-3 Q29,17 16,23 Q0,17 -16,23 Q-29,17 -29,-3 Z" ${B}/><path d="M-13,28 Q0,44 13,28 Z" fill="#fff"/></g>` },
  tee:   { w: 136, h: 168, g: () => `<path d="${polyD(teeTop(-75, 75))}" ${B}/>` },
  dress: { w: 148, h: 236, g: () => { const p = liorPose(1); p.x = 0; p.head = p.top - 34; p.noLegs = true; return `<g transform="translate(0,-227)">${liorBody(p)}</g>`; } },
  hatMe: { w: 110, h: 62, g: () => helmetMe(0, 41) },
  hatLi: { w: 150, h: 84, g: () => `<g transform="translate(0,54)">${helmetLi}</g>` },
};
const pieceAt = (n, x, y, s, r = 0) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(r)}) scale(${s.toFixed(3)})">${PIECE[n].g()}</g>`;
function assetsPanel(t) {
  const [x, y, w, h] = PANEL; let g = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" ${W}/><path d="M${x},${y+42} l${w},0" ${L}/><text x="${x+18}" y="${y+29}" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="21" fill="${INK}">Assets</text>`;
  const hit = bump(t, 1.24, 1.5), [ux, uy] = UNDO_AT;
  g += `<g transform="translate(${ux},${uy}) scale(${(1 + 0.5 * hit).toFixed(3)})">${hit > 0.1 ? `<circle r="15" ${B}/>` : ''}<path d="M-8,-4 L2,-4 Q9,-4 9,2 Q9,8 2,8 L-4,8 M-3,-10 L-9,-4 L-3,2" fill="none" stroke="${hit > 0.1 ? '#fff' : INK}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></g>`;
  DRAGS.forEach(([n, a,,, s]) => { const [sx, sy] = SLOT[n]; g += t < a ? pieceAt(n, sx, sy, s * (1 + 0.12 * bump(t, a - 0.12, a + 0.1))) : `<rect x="${sx-38}" y="${sy-31}" width="76" height="62" rx="8" fill="none" stroke="${INK}" stroke-width="1.8" stroke-dasharray="5 7"/>`; });
  return g;
}
function drawWire(t) {
  const site = ramp(t, 3.72, 4.15), got = n => t >= DRAGS.find(d => d[0] === n)[2], at = n => DRAGS.find(d => d[0] === n)[2];
  const jolt = (a, u = t - a) => u <= 0 ? 0 : Math.exp(-9 * u) * Math.cos(u * 28);
  const wig = t >= 0.82 && t < UNDO[0], hers = t >= UNDO[1];

  /* the empty frame turns into the page under construction */
  let g = site > 0 ? scaffold(1 - ease(clamp((t - 3.85) / 0.6))) + cone(690, spring(t - (WIR_DUR - 0.3), 12, 8)) : '';
  g += `<path d="M${f(lerp(-80, -190, site))},${FLOOR} L${f(lerp(860, 1080, site))},${FLOOR}" ${L}/>`;
  if (site <= 0) g += `<path d="${topRound(-80, -140, 940, 560, 12)}" ${W}/>`;
  else if (site >= 1) g += sitePage(0);
  else { const x = lerp(-80, -60, site), w = lerp(940, 660, site); g += `<rect x="${f(x)}" y="-140" width="${f(w)}" height="${f(lerp(560, 540, site))}" rx="12" ${W}/><g opacity="${f(site)}"><path d="M${f(x)},-110 l${f(w)},0" ${L}/>` + [20, 38, 56].map(d => `<circle cx="${f(x+d)}" cy="-125" r="5.5" ${W}/>`).join('') + `<rect x="${f(x+120)}" y="-133" width="${f(300 * site)}" height="16" rx="8" ${W}/></g>`; }

  /* me, put together piece by piece */
  const F = FORMS.stand(t + TL_DUR + RSP_DUR); F.x = W_ME;
  let me = '', sq = 0;
  const hair = (x, y, r) => `<g transform="rotate(${f(r)} ${f(x)} ${f(y)})">${liorHair(x, y)}</g>`;
  ['hair', 'beard', 'tee', 'hatMe'].forEach(n => sq += jolt(at(n)) * (n === 'hatMe' ? 1.6 : 1)); sq -= jolt(UNDO[0]) * 1.2;
  if (!got('tee')) {
    const look = t < 0.82 ? (t < 0.3 ? [8, 0] : t < 0.5 ? [7, -3] : [5, -6]) : wig ? [Math.sin(t * 12) * 3, -8] : [7, 0];
    if (wig) me += hair(W_ME, F.head.y + FLOOR + 2, 10 * Math.sin(t * 24) * Math.exp(-2 * (t - 0.82)));
    me += wireMe(F, got('beard') ? null : look);
    if (got('beard')) me += `<g transform="translate(${W_ME},${f(F.head.y + FLOOR)})">${meHead(0, 0, t < 2.12 ? 'proud' : 'neutral', [5, 0])}</g>`;
  } else {
    const run = ramp(t, 3.68, 3.86), o = { expr: 'proud', look: [5, 0], helmet: got('hatMe') };
    if (between(t, 2.98, 3.2)) { o.expr = 'wow'; o.look = [4, -4]; }
    if (between(t, 3.2, 3.44)) { o.expr = 'squished'; o.look = [0, 0]; }
    let G = F;
    if (between(t, 2.4, 3.0)) { const k = spring(t - 2.44, 14, 8) * (1 - ramp(t, 2.84, 3.0)); G.aL = Lm(...lerpPts(F.aL.p, [[-50,-232],[-118,-222],[-84,-292]], k), 13, 17, 10); G.aR = Lm(...lerpPts(F.aR.p, [[50,-232],[118,-222],[84,-292]], k), 13, 17, 10); }      // new tee: flex
    if (run > 0) { const R = FORMS.run(t); if (run >= 1) G = R; else { G = mixForm(F, R, run, run, run, run); if (run > 0.5) { G.near = true; G.shoeR = R.shoeR; } } G.x = W_ME - 620 * Math.pow(clamp((t - 3.74) / 0.72), 1.5); G.tr.sx = run > 0.4 ? -1 : 1; o.run = run > 0.5; o.expr = 'proud'; }
    if (t < 4.5) me = drawRig(G, o);
  }
  me = `<g transform="translate(${W_ME},${FLOOR}) scale(${(1 + 0.1 * sq).toFixed(3)},${(1 - 0.13 * sq).toFixed(3)}) translate(${-W_ME},${-FLOOR})">${me}</g>`;

  /* Lior */
  const X = lerp(W_LI, BLD_LI, ramp(t, 3.78, 4.4)), p = liorPose(1); p.x = X;
  const dx = (X - lerp(W_LI, BLD_LI, ramp(t - 0.08, 3.78, 4.4))) / 0.08, walk = clamp(dx / 200); p.noLegs = walk > 0.05; p.sway = -14 * walk;
  let legs = '';
  if (p.noLegs) [0, Math.PI].forEach((d, i) => {
    const q = i ? 1 : -1, hip = [X + q*16, 250 - FLOOR], rl = runLeg(t * TAU * 2.6 + d, [q*12, hip[1]], 44 * walk, 34 * walk, 14 * walk);
    legs += `<path d="${limbPath(Lm([hip[0], 250], [X + rl.mid[0], rl.mid[1] + FLOOR], [X + rl.foot[0], rl.foot[1] + FLOOR - 9], 17, 14, 11))}" ${W}/><g transform="translate(${f(X + rl.foot[0])},${f(rl.foot[1] + FLOOR - 8)}) rotate(${f(rl.rot * walk)})"><path d="M-8,-3 L6,-3 Q20,0 19,8 L-9,8 Z" ${W}/></g>`;
  });
  const H = handAt(t), shL = [X-30, p.top+9], shR = [X+30, p.top+9], reach = ramp(t, 0.3, 0.44) * (1 - ramp(t, 3.6, 3.85)), tab = ramp(t, 3.62, 3.9);
  let armL = lerpPts(lerpPts([shL, [X-60, 170], [X-50, 226]], [shL, [(shL[0] + H[0]) / 2, Math.max(shL[1], H[1]) + 34], H], reach), [shL, [X-62, 252], [X-70, 216]], tab);
  const tx = X - 92, ty = 170, armR = lerpPts([shR, [X+62, 236], [X+42, 214]], [shR, [X+58, 236], [tx + 32, ty - 24]], ramp(t, 3.85, 4.15));
  let le = 'neutral', ll = [-6, 0], lr = -3 * ramp(t, 1.5, 1.6);
  const giggle = between(t, 0.9, 1.24);
  if (giggle) lr = Math.sin(t * 24) * 4;
  if (between(t, 1.56, 1.76)) le = 'laugh';
  if (between(t, 2.8, 2.98)) { le = 'laugh'; ll = [0, 4]; }
  if (between(t, 3.2, 3.36)) le = 'laugh';
  if (between(t, 3.4, 3.62)) { le = 'smug'; ll = [0, -4]; }
  const lsq = jolt(UNDO[1]) + jolt(at('dress')) + jolt(at('hatLi')) * 1.2, rot = s => `<g transform="rotate(${f(lr)} ${f(X)} ${p.top})">${s}</g>`;
  let li = '', arms = '';
  const dressed = got('dress'), hand = q => `<ellipse cx="${f(q[0])}" cy="${f(q[1])}" rx="9" ry="8" ${W}/>`;
  if (hers) li += `<g transform="rotate(${f(lr * 1.15)} ${f(X)} ${p.top})">${liorHair(X, p.head)}</g>`;
  if (!dressed) li += wireLi(X, p, null, armR, t < 0.3 ? [-8, 0] : [-7, -2], { bare: hers, laugh: giggle, rot });
  else li += legs + liorBody(p);
  arms = dressed ? tube(armL) : bone(armL);
  const panelK = ramp(t, 3.66, 4.05), [x0, y0, w0, h0] = PANEL, open = spring(t - 0.12, 14, 8);
  let panel = '', front = '';
  if (panelK <= 0) panel = pop(404, 41, open, open, assetsPanel(t));
  else if (panelK < 1) { const w = lerp(w0, 118, panelK), h = lerp(h0, 92, panelK), x = lerp(x0 + w0/2, tx, panelK), y = lerp(y0 + h0/2, ty, panelK);       // the panel folds into her tablet
    front = `<g transform="translate(${f(x)},${f(y)}) rotate(${f(-4 * panelK)})"><rect x="${f(-w/2)}" y="${f(-h/2)}" width="${f(w)}" height="${f(h)}" rx="${f(lerp(12, 8, panelK))}" ${W}/><g opacity="${f(clamp(1 - panelK * 3))}"><path d="M${f(-w/2)},${f(-h/2 + 42)} l${f(w)},0" ${L}/></g></g>`; }
  else front = tabletG(tx, ty, 118, 92, -4, 1, t, [-400, 900], 0);
  if (panelK > 0) { li += arms + front + hand(armL[2]) + tube(armR) + (t < 3.95 ? hand(armR[2]) : pokeHand(armR[2], [armR[2][0] + 10, armR[2][1] + 4])); arms = ''; }
  else if (dressed) li += tube(armR) + hand(armR[2]);
  if (hers) li += rot(liorHead(X, p.head, le, ll));
  if (got('hatLi')) li += `<g transform="translate(${f(X)},${f(p.head + 12)}) rotate(${f(lr)})">${helmetLi}</g>`;
  const wrapLi = s => `<g transform="translate(${f(X)},${FLOOR}) scale(${(1 + 0.08 * lsq).toFixed(3)},${(1 - 0.1 * lsq).toFixed(3)}) translate(${f(-X)},${-FLOOR})">${s}</g>`;
  g += panel + me + wrapLi(li);

  /* whatever is in the air */
  DRAGS.forEach(([n, a, b, to, s0]) => { if (!between(t, a, b)) return;
    const u = (t - a) / (b - a), s = lerp(s0, 1, ease(clamp(u * 1.3))), P = PIECE[n], w = P.w * s / 2 + 5, h = P.h * s / 2 + 5, [x, y] = H, r = (u < 0.9 ? 8 : 0) * (to[0] < 400 ? 1 : -1);
    g += pieceAt(n, x, y, s, r) + `<rect x="${f(x-w)}" y="${f(y-h)}" width="${f(2*w)}" height="${f(2*h)}" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="7 7"/>` + [[-1,-1],[1,-1],[1,1],[-1,1]].map(([i, j]) => `<rect x="${f(x + i*w - 5)}" y="${f(y + j*h - 5)}" width="10" height="10" ${W}/>`).join(''); });
  if (between(t, ...UNDO)) { const u = (t - UNDO[0]) / (UNDO[1] - UNDO[0]); g += hair(lerp(W_ME, W_LI, u), lerp(87, 62, u) - 120 * Math.sin(Math.PI * u), 360 * u); }
  g += arms + (arms ? hand(armL[2]) : '');
  [['hair', 90], ['beard', 60], ['tee', 90], ['dress', 90], ['hatMe', 62], ['hatLi', 80]].forEach(([n, r]) => { const u = (t - at(n)) / 0.22; if (u >= 0 && u < 1) { const [x, y] = DRAGS.find(d => d[0] === n)[3]; g += burst(x, y, r, r * (n === 'dress' || n === 'tee' ? 1.1 : 0.8), u, 12, 24); } });
  if (between(t, UNDO[1], UNDO[1] + 0.22)) g += burst(W_LI, 62, 96, 90, (t - UNDO[1]) / 0.22, 12, 24);
  const un = spring(t - UNDO[0], 16, 9) * (1 - ramp(t, 1.6, 1.72)); if (un > 0.02) g += pop(404, -150 + 24, un, un, `<rect x="354" y="-150" width="100" height="44" rx="22" ${B}/><text x="404" y="-120" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-weight="700" font-size="24" fill="#fff">Undo</text>`);
  if (between(t, 3.86, 4.4)) g += [150, 205, 270].map((y, i) => `<path d="M${f(W_ME - 620 * Math.pow(clamp((t - 3.74) / 0.72), 1.5) + 92 + i*9)},${y} l${46 + i*8},0" ${L}/>`).join('');
  const cam = [-200, -190, 1180, 663.7].map((a, i) => lerp(a, [-150, -192, 1180, 663.7][i], site)); cam[1] += 6 * jolt(3.2) + 5 * jolt(4.45);
  if (t > WIR_DUR - 0.09) cam[1] = -192;
  return { g, cam };
}
const planeG = (x, y, rot, s = 1) => `<g transform="translate(${f(x)},${f(y)}) rotate(${f(rot)}) scale(${s.toFixed(3)})"><path d="M36,0 L-26,-20 L-14,0 Z" ${W}/><path d="M36,0 L-14,0 L-20,18 Z" ${W}/><path d="M36,0 L-14,0 L-26,8 Z" ${B}/></g>`;
const HERO = [
  { name: '1 · wireframe',    dur: WIR_DUR,   draw: t => drawWire(t) },
  { name: '2 · construction', dur: BLD_DUR,   draw: t => drawBuild(t) },
  { name: '3 · phone',        dur: PHONE_END, draw: t => drawPhone(t) },
  { name: '4 · responsive',   dur: RSP_DUR,   draw: t => drawResponsive(t) },
  { name: '5 · timeline',     dur: TL_DUR,    draw: t => drawTimeline(t) },
];
const SEQ = HERO, PHONE = SEQ[2], PHONE_AT = SEQ[0].dur + SEQ[1].dur;
T = SEQ.reduce((a, s) => a + s.dur, 0);
function seqAt(t) { let a = 0; for (const s of SEQ) { if (t < a + s.dur) return [s, t - a]; a += s.dur; } return [SEQ[0], 0]; }
const CAM = [35.5, 30, 729, 410];       // 16:9 view of the desk

const STILL = PHONE_AT + 3;      // the frame shown when someone has asked for less motion
let uid = 0;
function mount(el) {
  if (el.heroAnimation) return el.heroAnimation;
  const id = 'hero' + (++uid), svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('role', 'img');
  svg.setAttribute('aria-label', el.dataset.label || SEQ[0].label || 'Two cartoon designers build a website, shape-shift on a phone, squeeze into a responsive page and edit each other on a video timeline');
  const first = SEQ[0].draw(0).cam;
  svg.style.cssText = 'display:block;width:100%;height:auto;aspect-ratio:' + first[2] + '/' + first[3] + ';background:#fff;overflow:hidden';
  el.replaceChildren(svg);
  /* the hand-drawn shake is set in drawing units, so it grew with the picture: at full width the lines jumped two to three times
     as far as at the size it was made for. Past STEADY pixels wide it is scaled back, so on screen it stays as small as it was. */
  const STEADY = 640;
  let wide = el.clientWidth;
  const still = () => Math.min(1, STEADY / (wide || STEADY));
  if (window.ResizeObserver) new ResizeObserver(e => { wide = e[e.length - 1].contentRect.width; }).observe(svg);
  /* a visitor's turn: the phone scene, with their own list of swipes and its own clock */
  let play = null, told = '';
  const PAGE_AT = PHONE_AT + PHONE.dur + 0.01;                                   // where the film goes on afterwards: the ball bounces into the next scene
  const lastOf = list => list[list.length - 1];
  const current = () => { let c = 'start'; play.list.forEach(s => { if (play.t >= s[0]) c = s[1]; }); return c === 'stand' ? 'me' : c; };
  const playing = () => {
    const film = [SWIPES, CURSOR_T, ROCKET_T, BALL_T, PHONE_END], on = play.list.filter(s => play.t >= s[0]), c = lastOf(on);
    SWIPES = play.list; PHONE_END = 1e9;
    CURSOR_T = c && c[1] === 'cursor' ? c[0] : 9999; BALL_T = c && c[1] === 'ball' ? c[0] : 9999;
    ROCKET_T = play.rocket;
    try { return drawPhone(play.t); } finally { [SWIPES, CURSOR_T, ROCKET_T, BALL_T, PHONE_END] = film; }
  };
  const step = dt => {
    play.t += dt; play.spent += dt;
    const l = play.list, end = lastOf(l), r = end[1] === 'rocket' ? end : null;
    if (r && play.t >= r[0]) play.rocket = r[0];
    if (r && play.t > r[0] + 1.9) play.list = [[r[0] + 2.6, 'ball']];                              // he flew off: the next one comes out of the phone
    if (!r && play.rocket < 9999 && play.t >= play.list[0][0]) play.rocket = 9999;
    if (play.list.length > 4 && play.t > play.list[1][0] + 0.5) play.list = play.list.slice(1);
    if (play.spent < 10 || lastOf(play.list)[1] === 'rocket') return;                       // a rocket finishes its flight
    const now = lastOf(play.list);
    if (now[1] !== 'ball') play.list.push([Math.max(play.t + 0.15, now[0] + 1), 'ball']);                                // time is up: he bounces back into the film
    else if (play.t > now[0] + 1.55 && (play.t - now[0] - 1.55) % 0.56 < 0.09) { play = null; at = PAGE_AT; last = -1; }
  };
  const LEAD = 0.08;                                              // a press starts this far into the change, so the very first picture already shows the new shape
  const become = name => {
    const joins = !play;
    if (!play) {
      const [scene, local] = seqAt(calm.matches && !asked ? STILL : at % T);
      if (scene !== PHONE) return;                                                               // only while the film is in that scene
      play = { t: local, list: SWIPES.filter(s => s[0] <= local), rocket: 9999, spent: local };                    // the ten seconds began with the scene
    }
    if (play.spent >= 10) return;
    if (play.list.length && lastOf(play.list)[0] > play.t) play.list.pop();
    const before = lastOf(play.list);
    if (!name) { const all = ['dog', 'bird', 'rocket', 'cursor', 'ball']; name = all[(all.indexOf(before ? before[1] : '') + 1) % all.length]; }
    if (joins && before && before[1] === name) return;                                            // the film was just showing it: he stays
    if (before && before[1] === name) name = 'stand';                                             // the same one again: back to himself
    if (play.rocket < 9999) { if (play.t > play.rocket + 1) play.list = []; play.rocket = 9999; }  // pressed during the flight: he turns in the air, or comes out of the phone if he is gone
    play.list.push([Math.max(0.01, play.t - LEAD), name]);
    if (calm.matches && !asked) { play.list = [[0.1, name]]; play.t = 1; draw(0); tell(0); play = null; return; }
    draw(last = Math.floor(at * FPS) % frames); tell(last); update();                             // now, not at the film's next picture
  };
  const tell = n => {                                             // the moment the film is in, for the headline
    const [scene, local] = seqAt(n / FPS);
    let now = scene.name.split('· ')[1];
    if (play) now = current(); else if (scene === SEQ[0] && local < 1.8) now = 'start';      // it opens on the white page
    else if (scene === PHONE) { now = 'start'; SWIPES.forEach(s => { if (local >= s[0]) now = s[1]; }); }
    if (play || scene === PHONE) el.dispatchEvent(new CustomEvent('left', { detail: Math.max(0, play ? 10 - play.spent : PHONE.dur - local) }));      // seconds until the film goes on
    const key = now + (play ? play.spent < 10 ? '*' : '-' : ''); if (key === told) return; told = key;
    el.dispatchEvent(new CustomEvent('moment', { detail: { now, open: play ? play.spent < 10 : scene === PHONE } }));
  };
  const draw = n => {
    const t = n / FPS, [scene, local] = seqAt(t), r = play ? playing() : scene.draw(local), cam = (r.cam || CAM).map(f);
    const area = 'filterUnits="userSpaceOnUse" x="' + cam[0] + '" y="' + cam[1] + '" width="' + cam[2] + '" height="' + cam[3] + '"';
    let s = (FILTER('wob').replace('x="-10%" y="-10%" width="120%" height="120%"', area).replace(/seed="\d+"/, 'seed="' + ((r.calm ? Math.floor(n / 4) : n) % 5 + 1) + '"').replace('scale="3.2"', 'scale="' + ((r.calm ? 1.6 : 3.2) * still()).toFixed(2) + '"') + '<g filter="url(#wob)">' + (r.g ?? r) + '</g>');
    s = s.replace(/id="(\w+)"/g, 'id="' + id + '-$1"').replace(/url\(#(\w+)\)/g, 'url(#' + id + '-$1)');
    svg.setAttribute('viewBox', cam.join(' ')); svg.innerHTML = s;
  };
  const frames = Math.round(T * FPS), calm = matchMedia('(prefers-reduced-motion: reduce)');
  let was = 0, raf = 0, at = 0, last = -1, prev = 0, seen = false, paused = false, asked = false;      // asked = the visitor pressed play themselves
  const tick = now => {
    at += Math.min(250, now - prev) / 1000; prev = now;                    // never jump ahead after a hiccup
    if (play) step(Math.min(250, now - was) / 1000); was = now;
    const n = Math.floor(at * FPS) % frames; if (n !== last) { draw(last = n); tell(n); }
    raf = requestAnimationFrame(tick);
  };
  const update = () => {
    cancelAnimationFrame(raf); raf = 0;
    if (calm.matches && !asked) { draw(Math.round(STILL * FPS)); last = -1; return; }
    if (seen && !paused && !document.hidden) { prev = was = performance.now(); raf = requestAnimationFrame(tick); }
  };
  draw(calm.matches ? Math.round(STILL * FPS) : 0);
  new IntersectionObserver(e => { seen = e[e.length - 1].isIntersecting; update(); }).observe(svg);      // only runs while it is on screen
  document.addEventListener('visibilitychange', update); calm.addEventListener('change', update);
  return el.heroAnimation = { become, play() { paused = false; asked = true; update(); }, pause() { paused = true; update(); }, seek(t) { at = t; last = -1; draw(Math.floor(t * FPS) % frames); }, get reducedMotion() { return calm.matches; }, get playing() { return !!raf; }, duration: T };
}
const all = () => document.querySelectorAll('[data-hero-animation]').forEach(mount);
document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', all) : all();
window.HeroAnimation = { mount };
})();
