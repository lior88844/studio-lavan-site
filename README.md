# Studio Lavan — website

The studio site for **www.lavan.studio**. It is a draft and is not published yet.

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

The build script uses `sips` to read image sizes and make thumbnails, so it runs on a Mac.

## Working together

1. Before you start: `git pull`
2. Make your change and check it at http://localhost:4173
3. Save it: `git add -A && git commit -m "What you changed"` then `git push`

If you both edit the same file at the same time, git will ask you to merge. Pull often and keep each commit small.

## Before it goes live

- The studio text, the About text and the process steps are drafts.
- Credits must stay: Dekel Hevroni drew the key art and lettering for both jazz festivals; festival photos by Mark Mazin and Sagi.
- Asaro's photos are the café's own, and their staff appear in them: ask the café before publishing.
- Publishing will use GitHub Pages, with a `www` CNAME record added at Porkbun.
