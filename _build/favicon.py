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
# like a puppet nudged between shots, and a flip between them: the face turns edge-on, the other one turns back.
# site.js flips through them; favicon.svg stays the still one for everyone else.
def frame(name, viewbox, body, turn=0, nudge="0 0", squash=1):
    (ROOT / name).write_text(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{viewbox}"><g transform="translate({nudge}) rotate({turn}) scale({squash} 1)">{body}</g></svg>\n', encoding="utf-8")

arnon = halo + tidy(small)
lior_src = (ROOT / "assets/img/clock/lior.svg").read_text(encoding="utf-8")
lior_inner = re.search(r'<svg[^>]*>(.*)</svg>', lior_src, re.S).group(1)
hair = re.search(r'<g clip-path="url\(#c\)">(<path [^>]*/>)', lior_inner).group(1)
lior_halo = '<g clip-path="url(#c)">' + re.sub(r'(fill|stroke)="#141414"', r'\1="#fff"', hair).replace('stroke-width="3"', 'stroke-width="18"') + '</g>'   # shows on dark tabs
lior = tidy(lior_inner.replace("</clipPath>", "</clipPath>" + lior_halo, 1))
A, L = "-48 -48 96 96", "-64 -60 126 126"           # Lior cropped close, so her face is as big as Arnon's; the curls run off the edge
for k, (turn, nudge) in enumerate([(-4, "0 0"), (5, "1.5 -1.5")]):
    frame(f"assets/img/tab/arnon-{k + 1}.svg", A, arnon, turn, nudge)
    frame(f"assets/img/tab/lior-{k + 1}.svg", L, lior, -turn, nudge)
frame("assets/img/tab/arnon-turn.svg", A, arnon, 8, "0 0", 0.35)
frame("assets/img/tab/lior-turn.svg", L, lior, -8, "0 0", 0.35)
