"""The homepage film: js/hero-animation.js (Arnon's, never edited by hand) with three additions, saved as js/hero.js.
It says which moment it is in (the headline follows), and lets visitors choose what Arnon becomes, in the phone scene in the middle of the film.
If Arnon sends a new film and one of the places below has changed, the build stops here and names it."""
import re

EDITS = [
    # the phone scene: the site has just gone into her phone, and he comes out of it, and its list of swipes can be swapped while a visitor plays
    (r"const SWIPES = \[\[0\.25, 'dog'\], \[1\.7, 'cursor'\], \[4\.2, 'ball'\]\];", "let SWIPES = [[0.9, 'dog'], [3.4, 'bird'], [5.95, 'cursor'], [8.45, 'ball']];      // ten seconds with the ball's bounce"),
    (r"const CURSOR_T = swipeT", "let CURSOR_T = swipeT"),
    (r"const STAND_UP = 0\.85, PHONE_END = BALL_T \+ 1\.55, SIT_AT", "let PHONE_END = BALL_T + 1.55;\nconst STAND_UP = 0.85, SIT_AT"),
    (r"\['me', \.\.\.SWIPES\.map\(s => s\[1\]\)\]", "['me', ...SWIPES.map(s => s[1] === 'stand' ? 'me' : s[1])]"),
    # his order: wireframe, construction, phone, page, timeline. Less motion shows the phone scene, so the choices are there too
    (r"const SEQ = HERO;", "const SEQ = HERO, PHONE = SEQ[2], PHONE_AT = SEQ[0].dur + SEQ[1].dur;"),
    (r"const STILL = [^;]+;", "const STILL = PHONE_AT + 3;"),
    (r"r = scene\.draw\(local\), cam", "r = play ? playing() : scene.draw(local), cam"),
    (r"const n = Math\.floor\(at \* FPS\) % frames; if \(n !== last\) draw\(last = n\);",
     "if (play) step(Math.min(250, now - was) / 1000); was = now;\n    const n = Math.floor(at * FPS) % frames; if (n !== last) { draw(last = n); tell(n); }"),
    (r"let raf = 0, at = 0,", "let was = 0, raf = 0, at = 0,"),
    (r"prev = performance\.now\(\); raf", "prev = was = performance.now(); raf"),
    (r"  const draw = n => \{", None),
    (r"return el\.heroAnimation = \{", "return el.heroAnimation = { become,"),
]

PLAY = r"""  /* a visitor's turn: the phone scene, with their own list of swipes and its own clock */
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
  const draw = n => {"""


def film_page(site, save):
    s = (site / "js/hero-animation.js").read_text(encoding="utf-8")
    for find, put in EDITS:
        put = PLAY if put is None else put
        s, n = re.subn(find, lambda m: put, s)
        assert n == 1, f"js/hero-animation.js has changed: found {n} of  {find}"
    save(site / "js/hero.js", s.replace("Generated from hero.html by tools/build-web.mjs", "Made by _build/hero.py from hero-animation.js: change those, not this"))
