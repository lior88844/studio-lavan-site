"""The icon in the browser tab: Arnon's face from the clocks, redrawn for 16 pixels.
Writes favicon.svg and the two pictures' sources; run it again only if the face changes."""
import pathlib, re
ROOT = pathlib.Path(__file__).resolve().parent.parent
face = (ROOT / "assets/img/clock/arnon.svg").read_text(encoding="utf-8")
inner = re.search(r"</defs>(.*)</svg>", face, re.S).group(1)
small = re.sub(r"<line [^>]*/>", "", inner).replace('r="3.2"', 'r="4.4"')          # no stubble, bigger eyes
halo = '<g fill="#fff" stroke="#fff" stroke-width="13"><ellipse cx="-34" cy="2" rx="7" ry="10"/><ellipse cx="34" cy="2" rx="7" ry="10"/><ellipse rx="34" ry="41"/></g>'   # shows on dark tabs
tidy = lambda s: re.sub(r"\s+", " ", s).strip()
(ROOT / "favicon.svg").write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-48 -48 96 96">{halo}{tidy(small)}</svg>\n', encoding="utf-8")
touch = f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-64 -64 128 128" width="180" height="180"><rect x="-64" y="-64" width="128" height="128" fill="#fff"/>{tidy(inner)}</svg>'
print(touch)

# The tab icon in stop motion: Arnon and Lior take turns, each in two hand-drawn frames a few degrees apart,
# like a puppet nudged between shots. site.js flips through them; favicon.svg stays the still one for everyone else.
def frame(name, viewbox, body, turn, nudge):
    (ROOT / name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}"><g transform="translate({nudge}) rotate({turn})">{body}</g></svg>\n', encoding="utf-8")

arnon = halo + tidy(small)
lior_src = (ROOT / "assets/img/clock/lior.svg").read_text(encoding="utf-8")
lior_inner = re.search(r'<svg[^>]*>(.*)</svg>', lior_src, re.S).group(1)
hair = re.search(r'<g clip-path="url\(#c\)">(<path [^>]*/>)', lior_inner).group(1)
lior_halo = '<g clip-path="url(#c)">' + re.sub(r'(fill|stroke)="#141414"', r'\1="#fff"', hair).replace('stroke-width="3"', 'stroke-width="18"') + '</g>'   # shows on dark tabs
lior = lior_inner.replace("</clipPath>", "</clipPath>" + lior_halo, 1)
for k, (turn, nudge) in enumerate([(-3, "0 0"), (4, "1 -1")]):
    frame(f"assets/img/tab/arnon-{k + 1}.svg", "-48 -48 96 96", arnon, turn, nudge)
    frame(f"assets/img/tab/lior-{k + 1}.svg", "-100 -92 192 192", tidy(lior), -turn, nudge.replace("1 ", "2 "))
