/* The menu: Arnon comes in as the hero's dog, takes the edge of the black menu in his teeth and drags it in over the page. The links are on it,
   and Lior stands there and draws the projects.
   Made by _build/build.py from the drawing code in hero-animation.js: edit _build/menu.js, not js/menu.js. */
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
const SWIPES = [[0.25, 'dog'], [1.7, 'cursor'], [4.2, 'ball']];
const swipeT = n => (SWIPES.find(s => s[1] === n) || [9999])[0];
const CURSOR_T = swipeT('cursor'), ROCKET_T = swipeT('rocket'), BALL_T = swipeT('ball');
const STAND_UP = 0.85, PHONE_END = BALL_T + 1.55, SIT_AT = 9999, LAND = SIT_AT + 1.0, PH_DUR = LAND + 1.0;
const BOX = { x: 452, y: -6, r: 642, b: 430 };
function boxStretch(u) {   // how far I drag the corner of her selection box (u = seconds since I became a cursor)
  return 78 * ease(clamp((u-0.85)/0.3)) - 150 * ease(clamp((u-1.35)/0.22)) + 130 * ease(clamp((u-1.72)/0.2)) - 58 * spring(u-2.1, 22, 6);
}
function cursorTip(u) {
  const k = ramp(u, 0.35, 0.75), s = boxStretch(u), away = ramp(u, 2.3, 2.7);
  return [lerp(lerp(330, BOX.x - s, k), 330, away), lerp(lerp(130, BOX.y, k), 110, away) + Math.sin(u*5)*5*(1-k)];
}
const cursorPress = u => ramp(u, 0.76, 0.84) * (1 - ramp(u, 2.08, 2.16));

const ART = {"tel-aviv-jazz": "<span class=\"k-art\" aria-hidden=\"true\"><svg viewBox=\"0 0 360 240\"><path d=\"M24 232H336\"/><path d=\"M150 8V22M210 8V22\"/><rect class=\"w\" x=\"66\" y=\"18\" width=\"228\" height=\"135\" rx=\"11\"/></svg><span class=\"k-pic\" style=\"--x:20.556%;--y:10.833%;--w:58.889%;--h:49.583%;--r:1.111cqw\"><img src=\"{root}assets/img/box/tlv-community-centres.jpg\" width=\"700\" height=\"393\" alt=\"\" decoding=\"async\"></span><svg viewBox=\"0 0 360 240\"><rect x=\"74\" y=\"26\" width=\"212\" height=\"119\" rx=\"4\"/><path class=\"a\" d=\"M92 232V208Q92 194 106 194H138Q152 194 152 208V232ZM208 232V208Q208 194 222 194H254Q268 194 268 208V232Z\"/><circle class=\"ink\" cx=\"122\" cy=\"177\" r=\"13\"/><path class=\"w\" d=\"M216 184Q210 166 224 162 238 154 250 164 264 168 258 184 250 192 238 191 224 192 216 184Z\"/><path class=\"w\" d=\"M310 232 306 206H336L332 232Z\"/><path class=\"a\" d=\"M320 206Q302 192 306 172 322 182 321 206 322 178 340 174 342 194 321 206Z\"/><path class=\"ink\" d=\"M40 60 44 70 55 71 47 78 50 89 40 83 30 89 33 78 25 71 36 70Z\"/><path d=\"M322 88V62L340 57V83\"/><circle class=\"ink\" cx=\"317\" cy=\"88\" r=\"5\"/><circle class=\"ink\" cx=\"335\" cy=\"83\" r=\"5\"/></svg></span>", "peretz-schloss": "<span class=\"k-art\" aria-hidden=\"true\"><svg viewBox=\"0 0 360 240\"><path d=\"M24 232H336\"/><path class=\"w\" d=\"M228 66V28H250V84Z\"/><path class=\"w\" d=\"M82 98H278V232H82Z\"/><path class=\"w\" d=\"M292 172H334V232H292Z\"/><path class=\"a\" d=\"M284 174 313 146 342 174Z\"/></svg><span class=\"k-pic\" style=\"--x:26.111%;--y:45.833%;--w:47.778%;--h:41.250%;--r:0.000cqw\"><img src=\"{root}assets/img/box/peretz-schloss-box-houses.jpg\" width=\"700\" height=\"402\" alt=\"\" decoding=\"async\"></span><svg viewBox=\"0 0 360 240\"><rect x=\"94\" y=\"110\" width=\"172\" height=\"99\"/><path class=\"a\" d=\"M58 98 180 16 302 98Z\"/><circle class=\"w\" cx=\"180\" cy=\"64\" r=\"13\"/><path d=\"M180 51V77M167 64H193M303 232V196H323V232M82 220H278\"/><path class=\"a\" d=\"M42 206Q20 204 25 180 29 160 42 152 55 160 59 180 64 204 42 206Z\"/><path d=\"M42 232V186\"/></svg></span>", "petting": "<span class=\"k-art\" aria-hidden=\"true\"><svg viewBox=\"0 0 360 240\"><path d=\"M24 232H336\"/><rect class=\"w\" x=\"39\" y=\"12\" width=\"122\" height=\"205\" rx=\"18\"/></svg><span class=\"k-pic\" style=\"--x:13.333%;--y:9.167%;--w:28.889%;--h:77.083%;--r:2.500cqw\"><img src=\"{root}assets/img/box/petting-pug.jpg\" width=\"394\" height=\"700\" alt=\"\" decoding=\"async\"></span><svg viewBox=\"0 0 360 240\"><rect x=\"48\" y=\"22\" width=\"104\" height=\"185\" rx=\"9\"/><path class=\"a\" d=\"M196 232 206 198H312L322 232Z\"/><path class=\"ink\" d=\"M206 198Q214 180 230 186 240 172 256 180 272 170 284 184 304 180 312 198Z\"/><g transform=\"translate(259 217)\"><ellipse class=\"ink\" cx=\"0\" cy=\"4\" rx=\"6\" ry=\"4.6\"/><circle class=\"ink\" cx=\"-7.500\" cy=\"-2\" r=\"2.4\"/><circle class=\"ink\" cx=\"-2.600\" cy=\"-6\" r=\"2.4\"/><circle class=\"ink\" cx=\"2.600\" cy=\"-6\" r=\"2.4\"/><circle class=\"ink\" cx=\"7.500\" cy=\"-2\" r=\"2.4\"/></g><g transform=\"rotate(-24 222 92)\"><rect class=\"w\" x=\"200\" y=\"62\" width=\"44\" height=\"60\" rx=\"4\"/><path class=\"a\" d=\"M200 78H244V104H200Z\"/></g><g transform=\"rotate(24 298 92)\"><rect class=\"w\" x=\"276\" y=\"62\" width=\"44\" height=\"60\" rx=\"4\"/><path class=\"a\" d=\"M276 78H320V104H276Z\"/></g><path stroke-dasharray=\"2 9\" d=\"M240 130 250 164M280 130 270 164\"/></svg></span>", "adir-capital": "<span class=\"k-art\" aria-hidden=\"true\"><svg viewBox=\"0 0 360 240\"><path d=\"M24 232H336\"/><rect class=\"w\" x=\"66\" y=\"26\" width=\"228\" height=\"135\"/><path d=\"M180 160V206M180 188 144 232M180 188 216 232\"/></svg><span class=\"k-pic\" style=\"--x:20.556%;--y:14.167%;--w:58.889%;--h:49.583%;--r:0.000cqw\"><img src=\"{root}assets/img/box/adir-capital-poster.jpg\" width=\"700\" height=\"393\" alt=\"\" decoding=\"async\"></span><svg viewBox=\"0 0 360 240\"><path d=\"M66 26V161H294V26\"/><rect class=\"ink\" x=\"56\" y=\"14\" width=\"248\" height=\"13\" rx=\"6\"/><path d=\"M168 161H192\"/><g transform=\"translate(-6 0)\"><rect class=\"a\" x=\"262\" y=\"190\" width=\"72\" height=\"42\" rx=\"3\"/><path class=\"w\" d=\"M260 184 328 162 332 174 264 190Z\"/><path class=\"ink\" d=\"M274 179 286 175 291 182 279 186ZM298 171 310 167 315 175 303 179Z\"/><path d=\"M272 206H324M272 218H306\"/></g></svg></span>", "raanana-jazz": "<span class=\"k-art\" aria-hidden=\"true\"><svg viewBox=\"0 0 360 240\"><path d=\"M24 232H336\"/><path class=\"w\" d=\"M122 178H134V232H122ZM226 178H238V232H226Z\"/><path d=\"M134 184 226 230M226 184 134 230\"/><path d=\"M118 26V14M180 26V14M242 26V14\"/><path class=\"a\" d=\"M106 14H130L125 5H111ZM168 14H192L187 5H173ZM230 14H254L249 5H235Z\"/><rect class=\"w\" x=\"80\" y=\"26\" width=\"200\" height=\"154\" rx=\"5\"/></svg><span class=\"k-pic\" style=\"--x:24.444%;--y:14.167%;--w:51.111%;--h:57.500%;--r:0.556cqw\"><img src=\"{root}assets/img/box/raanana-billboard-cyrille-aimee.jpg\" width=\"700\" height=\"525\" alt=\"\" decoding=\"async\"></span><svg viewBox=\"0 0 360 240\"><rect x=\"88\" y=\"34\" width=\"184\" height=\"138\" rx=\"2\"/><path d=\"M68 180H292\"/><path class=\"a\" d=\"M290 232Q278 214 292 206 294 192 308 196 324 194 322 208 336 216 326 232Z\"/><circle class=\"w\" cx=\"52\" cy=\"176\" r=\"8\"/><path class=\"ink\" d=\"M43 188H61L63 210H41Z\"/><path d=\"M47 210V232M57 210V232M61 190 74 178\"/></svg></span>", "motion-design": "<span class=\"k-art\" aria-hidden=\"true\"><svg viewBox=\"0 0 360 240\"><rect class=\"w\" x=\"39\" y=\"12\" width=\"122\" height=\"205\" rx=\"18\"/></svg><span class=\"k-pic\" style=\"--x:13.333%;--y:9.167%;--w:28.889%;--h:77.083%;--r:2.500cqw\"><img src=\"{root}assets/img/box/motion-graphics-beagle.jpg\" width=\"393\" height=\"700\" alt=\"\" decoding=\"async\"></span><svg viewBox=\"0 0 360 240\"><rect x=\"48\" y=\"22\" width=\"104\" height=\"185\" rx=\"9\"/><path stroke-dasharray=\"2 9\" d=\"M184 138Q206 20 236 138 256 66 280 138 294 100 310 138\"/><circle class=\"a\" cx=\"210\" cy=\"60\" r=\"17\"/><ellipse class=\"w\" cx=\"236\" cy=\"142\" rx=\"21\" ry=\"11\"/><circle class=\"a\" cx=\"310\" cy=\"136\" r=\"15\"/><path d=\"M180 186H332M180 212H332\"/><path class=\"ink\" d=\"M206 176 216 186 206 196 196 186ZM262 176 272 186 262 196 252 186ZM316 176 326 186 316 196 306 186Z\"/><rect class=\"ink\" x=\"196\" y=\"205\" width=\"70\" height=\"14\" rx=\"4\"/><path d=\"M236 166V226\"/></svg></span>", "asaro": "<span class=\"k-art\" aria-hidden=\"true\"><svg viewBox=\"0 0 360 240\"><path d=\"M24 232H336\"/><path class=\"w\" d=\"M210 24 240 232H228L206 150Z\"/><path class=\"w\" d=\"M96 206H108L102 232H90ZM192 206H204L210 232H198Z\"/><rect class=\"w\" x=\"89\" y=\"9\" width=\"122\" height=\"203\" rx=\"7\"/></svg><span class=\"k-pic\" style=\"--x:27.222%;--y:7.500%;--w:28.889%;--h:77.083%;--r:0.556cqw\"><img src=\"{root}assets/img/box/asaro-sufganiyot-flyer.jpg\" width=\"393\" height=\"700\" alt=\"\" decoding=\"async\"></span><svg viewBox=\"0 0 360 240\"><rect x=\"98\" y=\"18\" width=\"104\" height=\"185\" rx=\"2\"/><path class=\"a\" d=\"M252 170H314V190Q314 216 283 216 252 216 252 190Z\"/><path d=\"M314 176Q334 174 331 190 328 203 310 202M242 224H326M270 154Q262 144 270 134T270 114M294 154Q286 144 294 134T294 114\"/><path class=\"a\" d=\"M36 232Q22 206 46 202 70 206 60 232Z\"/><path d=\"M40 210Q48 218 56 211M36 221Q48 228 61 220\"/></svg></span>", "gig-posters": "<span class=\"k-art\" aria-hidden=\"true\"><svg viewBox=\"0 0 360 240\"><path d=\"M24 232H336\"/><path d=\"M20 22H52M60 22H92M36 36H68M282 24H314M298 38H330M270 38H290M28 206H60M44 220H76M276 210H308M260 222H292\"/></svg><span class=\"k-pic is-loose\" style=\"--x:7.222%;--y:23.333%;--w:28.889%;--h:54.167%;--r:0.000cqw;rotate:-6deg\"><img src=\"{root}assets/img/box/gig-posters-roni-eytan-june-tour-blue.jpg\" width=\"560\" height=\"700\" alt=\"\" decoding=\"async\"></span><span class=\"k-pic is-loose\" style=\"--x:64.444%;--y:24.167%;--w:28.889%;--h:54.167%;--r:0.000cqw;rotate:5deg\"><img src=\"{root}assets/img/box/gig-posters-sirkis-red.jpg\" width=\"560\" height=\"700\" alt=\"\" decoding=\"async\"></span><span class=\"k-pic is-loose\" style=\"--x:37.222%;--y:10.000%;--w:26.111%;--h:69.583%;--r:0.000cqw;rotate:-1deg\"><img src=\"{root}assets/img/box/gig-posters-alon-near-quintet.jpg\" width=\"393\" height=\"700\" alt=\"\" decoding=\"async\"></span><svg viewBox=\"0 0 360 240\"><g transform=\"rotate(-8 74 56)\"><rect class=\"a\" x=\"58\" y=\"46\" width=\"34\" height=\"14\"/></g><g transform=\"rotate(4 181 24)\"><rect class=\"a\" x=\"164\" y=\"16\" width=\"34\" height=\"14\"/></g><g transform=\"rotate(9 288 58)\"><rect class=\"a\" x=\"272\" y=\"48\" width=\"34\" height=\"14\"/></g></svg></span>", "4m": "<span class=\"k-art\" aria-hidden=\"true\"><svg viewBox=\"0 0 360 240\"><rect class=\"w\" x=\"78\" y=\"86\" width=\"204\" height=\"122\" rx=\"8\"/><path d=\"M166 44 98 86M194 44 262 86\"/><path d=\"M40 232H132M150 232H262M282 232H320\"/></svg><span class=\"k-pic\" style=\"--x:23.889%;--y:39.167%;--w:52.222%;--h:44.167%;--r:0.833cqw\"><img src=\"{root}assets/img/box/4m-thermal-drone.jpg\" width=\"700\" height=\"393\" alt=\"\" decoding=\"async\"></span><svg viewBox=\"0 0 360 240\"><rect x=\"78\" y=\"86\" width=\"204\" height=\"122\" rx=\"8\"/><rect x=\"86\" y=\"94\" width=\"188\" height=\"106\" rx=\"3\"/><path d=\"M154 32H106V18M206 32H254V18\"/><ellipse class=\"a\" cx=\"106\" cy=\"16\" rx=\"34\" ry=\"6\"/><ellipse class=\"a\" cx=\"254\" cy=\"16\" rx=\"34\" ry=\"6\"/><rect class=\"w\" x=\"152\" y=\"20\" width=\"56\" height=\"26\" rx=\"12\"/><circle class=\"ink\" cx=\"180\" cy=\"34\" r=\"6\"/><path d=\"M46 74Q36 66 46 58M34 82Q18 66 34 50M314 74Q324 66 314 58M326 82Q342 66 326 50\"/></svg></span>", "musician-websites": "<span class=\"k-art\" aria-hidden=\"true\"><svg viewBox=\"0 0 360 240\"><rect class=\"w\" x=\"56\" y=\"28\" width=\"216\" height=\"162\" rx=\"11\"/></svg><span class=\"k-pic\" style=\"--x:18.333%;--y:15.833%;--w:54.444%;--h:58.750%;--r:0.833cqw\"><img src=\"{root}assets/img/box/musician-websites-amit-1.jpg\" width=\"700\" height=\"503\" alt=\"\" decoding=\"async\"></span><svg viewBox=\"0 0 360 240\"><rect x=\"66\" y=\"38\" width=\"196\" height=\"141\" rx=\"3\"/><path class=\"a\" d=\"M32 190H296L284 210H44Z\"/><path d=\"M146 190Q150 198 164 198T182 190\"/><path d=\"M302 118V68L336 58V108M302 82 336 72M20 92V52L34 60\"/><ellipse class=\"ink\" cx=\"294\" cy=\"119\" rx=\"9\" ry=\"7\"/><ellipse class=\"ink\" cx=\"328\" cy=\"109\" rx=\"9\" ry=\"7\"/><ellipse class=\"ink\" cx=\"13\" cy=\"93\" rx=\"8\" ry=\"6\"/><path d=\"M16 232H340\"/></svg></span>"};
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
