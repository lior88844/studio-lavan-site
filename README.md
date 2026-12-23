# Studio Lavan — website

The studio site, live at **https://lavan.studio** (GitHub Pages, from the `main` branch). Every push to `main` updates the live site within a minute or two.

A plain static site: HTML, one stylesheet, one script, no frameworks and nothing to install.

## See it on your computer

```bash
cd studio-lavan-site
python3 -m http.server 4173
```

Then open http://localhost:4173.

## Where things are

| What | Where |
| --- | --- |
| All the words, projects, process steps, colours and fonts | `_build/build.py`, in the `CONTENT` section |
| Layout, type and motion | `css/site.css` |
| Page transitions, the project you are on growing, scrolling by dragging, Escape to go home, the project stream | `js/site.js` |
| The film player: drawn buttons, skipping, Arnon's face on the line | `js/player.js`, and "the film player" in `css/site.css` |
| The letter on the Contact page (emailed to us by web3forms.com once `LETTER_KEY` is set in `_build/build.py`; until then it opens the visitor's own email) | `js/contact.js`; its words are in `contact()` in `_build/build.py` |
| The order of the work on the homepage | `HOME_ORDER` in `_build/build.py` |
| The homepage film's order, the headline that follows it, and the "Make Arnon a…" buttons | `_build/hero.py`, and `HOME_ENDS` and `BECOME` in `_build/build.py`. The build makes `js/hero.js` from Arnon's `js/hero-animation.js`; if a new film no longer fits, the build stops and says where |
| The drawn boxes of the work: colours, pictures and drawings | `_build/boxes.py` |
| The drawn people: homepage loop, Arnon typing (js/desk.js seats Lior next to him for About; made by build.py from _build/desk.js), and Lior's paper plane on the homepage and Contact. Generated files, copied from `PeopleAnimation/web`; don't edit them here | `js/hero-animation.js`, `js/me-front.js`, `js/lior-plane.js` |
| The menu: Arnon, as the hero's dog, drags it in (what the two of them do, timing, what she says) | `_build/menu.js`; its links are in `pull_menu()` in `_build/build.py` |
| Pictures | `assets/img/<project>/` (smaller copies are made automatically in `assets/img/thumb/` and `assets/img/home/`) |

The pages in `index.html`, `about/`, `contact/` and `work/` are **generated**. Edit `_build/build.py`, then rebuild:

```bash
python3 _build/build.py
```

The build script uses `sips` to read image sizes and make thumbnails on a Mac; on Windows it uses `ffprobe` and `ffmpeg` instead.

Arnon's films live in `assets/film/` (web-sized MP4s with sound, played by hand), with their posters and stills in `assets/img/`. They are separate from the silent loops in `assets/video/`. The homepage plays short silent cuts of them from `assets/video/home/`, one per film, with the same file name.

On a computer set to reduce motion (on Windows: Animation effects off) the drawn people, the menu and the films still move; whole sections no longer slide in. Add `?motion` to an address to see everything move in that tab, `?motion=off` to stop it all.

## Working together

1. Before you start: `git pull`
2. Make your change and check it at http://localhost:4173
3. Save it: `git add -A && git commit -m "What you changed"` then `git push`

If you both edit the same file at the same time, git will ask you to merge. Pull often and keep each commit small.

## Notes

- Credits must stay: Dekel Hevroni drew the key art and lettering for both jazz festivals; festival photos by Mark Mazin and Sagi.
- Asaro's photos are the café's own.
- Visitor counts: Umami, cookie-free, so the site needs no consent banner. Put the Website ID in `UMAMI_ID` at the top of `_build/build.py` and rebuild; leave it empty to switch counting off. Clicks on Contact, project links and colours are counted as named events.
- Hosting: GitHub Pages. DNS is at Porkbun: four A records for `@` and a `www` CNAME to `lior88844.github.io`. The `CNAME` file in this folder holds the domain; don't delete it.
