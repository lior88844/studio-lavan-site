/* The film player: our own drawn buttons under every video on a project page: the films (video.film), and the silent loops,
   which start by themselves and only stop when someone stops them.
   Without this script the browser's own controls stay. The line gets wavy as far as you have watched, and Arnon's face runs along it. */
(() => {
  const films = [...document.querySelectorAll('.case-main video')];
  const face = document.currentScript.dataset.face;
  const svg = (inner, box = '0 0 32 32') => `<svg viewBox="${box}" aria-hidden="true">${inner}</svg>`;
  const turn = 'M8 10.500Q12.500 5 19 6.500 27 9 26.500 17.500 25 26.500 16 26.500 7.500 26 6 18';      // almost a circle, drawn by hand
  const ICON = {
    play: svg('<path class="ink" d="M9 5.500Q18 10 26.500 16 18 22 9.500 26.500 8.500 16 9 5.500Z"/>'),
    pause: svg('<path class="thick" d="M10.500 6.500Q11 16 10.500 25.500M21.500 6.500Q21 16 21.500 25.500"/>'),
    back: svg(`<path d="${turn}M8.500 4Q8 7.500 7.500 11 11.500 11 14.500 11.500"/><text x="16.500" y="21.500"></text>`),
    on: `<g transform="translate(32 0) scale(-1 1)"><path d="${turn}M8.500 4Q8 7.500 7.500 11 11.500 11 14.500 11.500"/></g><text x="15.500" y="21.500"></text>`,
    sound: svg('<path class="ink" d="M4.500 12.500 10 12 16.500 6.500Q17 16 16.500 25.500L10 20.500 4.500 20Z"/><path class="waves" d="M21 12Q23.500 16 21 20.500M25 8.500Q30 16 25 24"/><path class="cross" d="M21.500 12.500 28.500 20M28.500 12 21.500 20.500"/>'),
    full: svg('<path d="M12 5.500Q8 5 5.500 5.500 5 9 5.500 12M20 5.500Q24 5 26.500 5.500 27 9 26.500 12M5.500 20Q5 24 5.500 26.500 9 27 12 26.500M26.500 20Q27 24 26.500 26.500 23 27 20 26.500"/>'),
  };
  ICON.on = svg(ICON.on);
  const clock = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

  films.forEach((v) => {
    const loop = !v.classList.contains('film');
    const length = () => (isFinite(v.duration) && v.duration) || +v.dataset.len || 0;
    const jump = length() > 45 ? 10 : length() > 25 ? 5 : 2;      // a short film takes short steps
    const title = v.getAttribute('aria-label') || 'Film';
    const box = document.createElement('div');
    box.className = 'player' + (v.width / v.height > 6 ? ' is-thin' : '');
    box.setAttribute('role', 'group');
    box.setAttribute('aria-label', title);
    box.innerHTML = `<div class="pl-screen"><button class="pl-big" type="button" aria-label="Play">${ICON.play}</button></div>
      <div class="pl-bar">
        <div class="pl-line"><i class="pl-rest"></i><i class="pl-done"></i><img class="pl-face" src="${face}" alt="" width="34" height="34" draggable="false">
          <input type="range" min="0" max="${length() || 1}" step="any" value="0" aria-label="Place in the film"></div>
        <button class="pl-b pl-play" type="button" aria-label="Play">${ICON.play}${ICON.pause}</button>
        <button class="pl-b pl-back" type="button" aria-label="Back ${jump} seconds">${ICON.back}</button>
        <button class="pl-b pl-on" type="button" aria-label="Forward ${jump} seconds">${ICON.on}</button>
        <span class="pl-time"></span>
        ${!loop && v.dataset.silent === undefined ? `<button class="pl-b pl-sound" type="button" aria-label="Mute" aria-pressed="false">${ICON.sound}</button>` : ''}
        <button class="pl-b pl-full" type="button" aria-label="Full screen">${ICON.full}</button>
      </div>`;
    v.replaceWith(box);
    v.controls = false;
    const $ = (s) => box.querySelector(s);
    $('.pl-screen').prepend(v);
    box.querySelectorAll('text').forEach((t) => { t.textContent = jump; });
    const range = $('input'), time = $('.pl-time'), line = $('.pl-line'), plays = [$('.pl-play'), $('.pl-big')], sound = $('.pl-sound'), full = $('.pl-full');

    /* where to go before the film has loaded: remembered, and used as soon as its length is known */
    let want = null, frame = 0;
    const now = () => (want === null ? v.currentTime : want);
    const draw = () => {
      const len = length(), t = Math.min(now(), len);
      line.style.setProperty('--at', len ? t / len : 0);
      range.max = len || 1;
      range.value = t;
      range.setAttribute('aria-valuetext', `${clock(t)} of ${clock(len)}`);
      time.textContent = `${clock(t)} / ${clock(len)}`;
    };
    const tick = () => { draw(); frame = v.paused ? 0 : requestAnimationFrame(tick); };
    const go = (t) => {
      t = Math.max(0, Math.min(t, length() - 0.05));
      if (v.readyState) { want = null; v.currentTime = t; } else { want = t; if (v.preload === 'none') { v.preload = 'metadata'; v.load(); } }
      box.classList.toggle('is-started', t > 0 || !v.paused);
      draw();
    };
    v.addEventListener('loadedmetadata', () => { if (want !== null) { const t = want; want = null; v.currentTime = t; } draw(); });
    const toggle = () => { v.toggleAttribute('data-held', !v.paused); if (v.paused) v.play().catch(() => {}); else v.pause(); };      // data-held: stopped by hand, so site.js leaves it stopped
    const state = () => {
      box.classList.toggle('is-playing', !v.paused);
      plays.forEach((b) => b.setAttribute('aria-label', v.paused ? 'Play' : 'Pause'));
      if (!v.paused) {
        box.classList.add('is-started');
        if (!loop) films.forEach((o) => { if (o !== v && o.classList.contains('film')) o.pause(); });      // one film at a time
        if (!frame) tick();
      }
      draw();
    };
    ['play', 'pause', 'ended'].forEach((e) => v.addEventListener(e, state));
    ['seeked', 'timeupdate', 'durationchange'].forEach((e) => v.addEventListener(e, draw));
    v.addEventListener('ended', () => box.classList.remove('is-started'));
    v.addEventListener('click', toggle);
    plays.forEach((b) => b.addEventListener('click', toggle));
    $('.pl-back').addEventListener('click', () => go(now() - jump));
    $('.pl-on').addEventListener('click', () => go(now() + jump));
    range.addEventListener('input', () => go(+range.value));
    box.addEventListener('keydown', (e) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') { e.preventDefault(); go(now() + (e.key === 'ArrowLeft' ? -jump : jump)); }
      else if (e.key === ' ' && e.target === range) { e.preventDefault(); toggle(); }
    });
    if (sound) {
      sound.addEventListener('click', () => { v.muted = !v.muted; });
      v.addEventListener('volumechange', () => { sound.setAttribute('aria-pressed', v.muted); box.classList.toggle('is-muted', v.muted); });
    }
    /* the whole player goes full screen, with its buttons; an iPhone only allows the film itself */
    if (!box.requestFullscreen && !v.webkitEnterFullscreen) full.remove();
    full.addEventListener('click', () => {
      if (document.fullscreenElement) document.exitFullscreen();
      else if (box.requestFullscreen) box.requestFullscreen().catch(() => {});
      else if (v.readyState) v.webkitEnterFullscreen();
      else { v.addEventListener('loadedmetadata', () => v.webkitEnterFullscreen(), { once: true }); v.play().catch(() => {}); }
    });
    box.addEventListener('fullscreenchange', () => full.setAttribute('aria-label', document.fullscreenElement ? 'Leave full screen' : 'Full screen'));
    draw();
  });
})();
