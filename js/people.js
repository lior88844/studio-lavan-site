/* Arnon and Lior, standing and talking on the project pages. Made by _build/build.py from the drawing code in hero-animation.js:
   edit _build/people.js or the hero, not this file. Usage: <div data-person="arnon"></div> */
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
