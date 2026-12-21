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
