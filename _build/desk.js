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
