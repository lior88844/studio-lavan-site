# Studio Lavan — website

The studio site, live at **https://lavan.studio** (GitHub Pages, from the `main` branch). Every push to `main` updates the live site within a minute or two.

A plain static site: HTML, one stylesheet, one script, no frameworks and nothing to install.

## See it on your computer

```bash
cd studio-lavan-site
python3 -m http.server 4173
```

Then open http://localhost:4173. To see the first-visit loader again, open the page in a new private window.

## Where things are

| What | Where |
| --- | --- |
| All the words, projects, process steps, colours and fonts | `_build/build.py`, in the `CONTENT` section |
| Layout, type and motion | `css/site.css` |
| The reel, loader, page transitions and colour flood | `js/site.js` |
| Pictures | `assets/img/<project>/` (reel thumbnails are made automatically in `assets/img/thumb/`) |

The pages in `index.html`, `about/` and `work/` are **generated**. Edit `_build/build.py`, then rebuild:

```bash
python3 _build/build.py
```

The build script uses `sips` to read image sizes and make thumbnails on a Mac; on Windows it uses `ffprobe` and `ffmpeg` instead.

Arnon's films live in `assets/film/` (web-sized MP4s with sound, played by hand), with their posters and stills in `assets/img/`. They are separate from the silent loops in `assets/video/`.

## Working together

1. Before you start: `git pull`
2. Make your change and check it at http://localhost:4173
3. Save it: `git add -A && git commit -m "What you changed"` then `git push`

If you both edit the same file at the same time, git will ask you to merge. Pull often and keep each commit small.

## Notes

- Credits must stay: Dekel Hevroni drew the key art and lettering for both jazz festivals; festival photos by Mark Mazin and Sagi.
- Asaro's photos are the café's own.
- Visitor counts: Umami, cookie-free, so the site needs no consent banner. Put the Website ID in `UMAMI_ID` at the top of `_build/build.py` and rebuild; leave it empty to switch counting off. Clicks on Contact, project links, view modes and colours are counted as named events.
- Hosting: GitHub Pages. DNS is at Porkbun: four A records for `@` and a `www` CNAME to `lior88844.github.io`. The `CNAME` file in this folder holds the domain; don't delete it.
