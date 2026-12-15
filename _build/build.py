"""Build the Studio Lavan site: home (the reel), about, and one page per project, as static HTML.

Edit the CONTENT below, then run from the site folder:  python3 _build/build.py
Folders starting with an underscore are not published by GitHub Pages.
Image sizes are read with macOS `sips`; small copies for the reel are made into assets/img/thumb/.
"""
import subprocess
from functools import lru_cache
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
EMAIL = "hello@lavan.studio"
# Visitor counts with Umami (cookie-free, so no consent banner). Paste the Website ID from cloud.umami.is;
# leave it empty to turn analytics off. Only visits to lavan.studio are counted, never localhost.
UMAMI_ID = ""
YEAR = "2026"
FONTS = "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Heebo:wght@400;500&display=swap"


@lru_cache(maxsize=None)
def size(rel):
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(SITE / rel)], capture_output=True, text=True).stdout
    return int(out.split("pixelWidth:")[1].split()[0]), int(out.split("pixelHeight:")[1].split()[0])


def thumb(rel):
    src = SITE / rel
    out = SITE / "assets/img/thumb" / f"{src.parent.name}-{src.stem}.jpg"
    if not out.exists() or out.stat().st_mtime < src.stat().st_mtime:
        out.parent.mkdir(parents=True, exist_ok=True)
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "78", "-Z", "640", str(src), "--out", str(out)], capture_output=True)
    return str(out.relative_to(SITE))


def img(root, rel, alt, lazy=True):
    w, h = size(rel)
    load = 'loading="lazy"' if lazy else 'fetchpriority="high"'
    return f'<img src="{root}{rel}" width="{w}" height="{h}" alt="{alt}" decoding="async" {load}>'


def esc(s):
    return s.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;").replace(">", "&gt;")


# ---------------------------------------------------------------------------------------------
# CONTENT
# stream item: (kind, size, side, src, alt, label, title, [paragraphs])
#   kind: img | frame (a website, shown in a black frame) | palette | type | next
#   size: wide | mid | narrow ; side: "" or "right"
# ---------------------------------------------------------------------------------------------
PROJECTS = [
    {
        "slug": "tel-aviv-jazz",
        "num": "01",
        "name": "Tel Aviv-Jaffa Jazz Festival",
        "short": "Tel Aviv Jazz",
        "category": "Festival, Culture",
        "services": "Visual system, Motion, Website",
        "meta": ["Festival, Culture", "Visual system, Adaptations, Motion, Website", "Teder FM with the Tel Aviv-Yafo Municipality, 2026"],
        "credit": "Key art and lettering: Dekel Hevroni",
        "site": ("Live website", "https://tlvjazzfest26.com"),
        "description": "Three free days of jazz at Beit Romano and HaMesila Park, 19 to 21 November 2026. One drawing, carried to every size the city needed.",
        "reel": [
            ("assets/img/tlv/main-poster.jpg", "Main poster", "The festival's main poster: hand-lettered title, a bass player and a drummer on brown, dates in yellow."),
            ("assets/img/tlv/key-art.jpg", "Key art", "The key art in its wide format, with the yellow date strip."),
            ("assets/img/tlv/street-box.jpg", "Street box", "A tall street box wrapped in the festival poster, on a pavement."),
            ("assets/img/tlv/sign-main.jpg", "Main stage sign", "A brown and yellow sign reading Main Stage in Hebrew and English."),
            ("assets/img/tlv/map.jpg", "Festival map", "The festival map, drawn in the festival colours."),
        ],
        "stream": [
            ("img", "wide", "", "assets/img/tlv/key-art.jpg", "The festival's key art: hand-lettered Hebrew title, a drummer and a trumpet player on Dekel's brown, with a yellow date strip.",
             "The brief", "Dekel Hevroni drew the festival. We made that one drawing work everywhere, from a 4-metre billboard to a screen 192 pixels tall.",
             ["Three free days of jazz at Beit Romano and HaMesila Park, 19 to 21 November 2026. The festival had to be seen across the city weeks before it opened, then read easily on the night, at the gate and between stages.",
              "We built a system around the key art: the logotype split into separate words so it could stack or run in one line, a yellow strip that only ever carries dates, and rules for how the characters behave when a format is very wide or very small."]),
            ("img", "narrow", "", "assets/img/tlv/lineup-poster.jpg", "The line-up poster: the festival lettering at the top and the full programme in Hebrew below.",
             "Process", "One drawing, many sizes",
             ["The line-up poster went through several weight trials before the Hebrew and English sat evenly beside the illustration. Every other format was cut from the same parts."]),
            ("img", "wide", "", "assets/img/tlv/process-balcony-storyboard.jpg", "A storyboard sheet with four long, thin frames of the balcony screen animation.",
             "Process", "Screens that are mostly width",
             ["The municipal balcony screen is 2688 by 192 pixels. We storyboarded the animation frame by frame and took it through several rounds before it ran."]),
            ("img", "mid", "right", "assets/img/tlv/process-badges.jpg", "A sheet of staff badge designs in several colour options.",
             "Process", "Options, side by side",
             ["Applied pieces were shown as a set of options, so each decision was about the festival rather than about taste. These are the staff badges for production, security and artists."]),
            ("img", "narrow", "", "assets/img/tlv/street-box.jpg", "A tall street box wrapped in the festival poster, standing on a pavement.",
             "Process", "Out on the street",
             ["Then it left the screen: four-sided street boxes, a festival map, wayfinding, and backdrops behind the musicians."]),
            ("palette", "wide", "", "", "", "Colour", "Dekel's brown is the ground, never black. Yellow is kept for dates: if it is yellow, it tells you when.",
             ["Choose a colour and the page takes it. Its code is copied for you."]),
            ("type", "wide", "", "", "", "Type", "Rubik, for Hebrew and Latin",
             ["Used across the website, social and signage. Also in the system: Blender, in Bold, Black and Light, for poster headlines. The logotype is Dekel Hevroni's hand lettering, not a font."]),
            ("img", "mid", "", "assets/img/tlv/stage-backdrop.jpg", "A wide stage backdrop: the festival lettering held by the drawn musicians on brown.",
             "In use", "Stage backdrop", ["The Juanita stage, with the municipality band above."]),
            ("frame", "wide", "", "assets/img/tlv/website.jpg", "The festival website homepage with the key art and the programme menu.",
             "In use", "tlvjazzfest26.com", ["The festival website, built around the key art."]),
            ("img", "narrow", "right", "assets/img/tlv/sign-main.jpg", "A brown and yellow sign reading Main Stage in Hebrew and English with an arrow.",
             "In use", "Wayfinding", ["The Main Stage sign, in Hebrew and English."]),
            ("img", "mid", "", "assets/img/tlv/map.jpg", "A map of the festival area drawn in the festival colours.",
             "In use", "Festival map", ["The festival area, drawn in the festival colours."]),
            ("img", "wide", "", "assets/img/tlv/crowd-mark-mazin.jpg", "A large crowd at night under trees and festival lights.",
             "In use", "The second night", ["Photo: Mark Mazin."]),
        ],
        "palette": [
            ("Dekel's brown", "#2E170C", "#F4EEE4", 30, "The ground of everything, used instead of black."),
            ("Cream", "#F4EEE4", "#2E170C", 18, "The light ground, and type on brown."),
            ("Date yellow", "#FFDB06", "#2E170C", 14, "Dates and highlights only."),
            ("Pink", "#E97476", "#2E170C", 10, "Taken from the illustration."),
            ("Sky blue", "#71B8EB", "#2E170C", 9, "The second accent from the illustration."),
            ("Deep red", "#88171A", "#F4EEE4", 8, "The deepest accent, for emphasis on cream."),
            ("Light pink", "#F4B9B2", "#2E170C", 6, "Soft panels in the line-up."),
            ("City cyan", "#28B2E7", "#2E170C", 5, "The Tel Aviv-Yafo municipality band."),
        ],
        "fonts_css": "https://fonts.googleapis.com/css2?family=Rubik:wght@400;700&display=swap",
        "faces": [("Rubik", "'Rubik', sans-serif", 700, "פסטיבל הג׳אז", True, "אבגדהוזחטיכלמנסעפצקרשת 0123456789", "Bold and Regular")],
        "credits": "Key art, illustration and logotype: Dekel Hevroni. Festival photograph: Mark Mazin. Client: Teder FM and the Tel Aviv-Yafo Municipality.",
    },
    {
        "slug": "raanana-jazz",
        "num": "02",
        "name": "Raanana Jazz Festival",
        "short": "Raanana Jazz",
        "category": "Festival, Music",
        "services": "Website, Campaign, Wayfinding",
        "meta": ["Festival, Music", "Website, Billboards, Posters, Stage screens, Wayfinding", "Raanana Pais Music Center, 2025 and 2026"],
        "credit": "Logo and illustration (2025): Dekel Hevroni",
        "site": ("Live website", "https://www.raananajazzfestival.com"),
        "description": "Two Decembers of WORLD. JAZZ. MUSIC. at the Raanana Pais Music Center: a bilingual website, billboards, posters, stage screens and signs.",
        "reel": [
            ("assets/img/raanana/poster-keys.jpg", "Piano-keys poster", "WORLD. JAZZ. MUSIC. in white brush letters between piano keys on terracotta."),
            ("assets/img/raanana/billboard-sax.jpg", "Billboard", "A billboard with a drawn saxophonist beside the festival lettering."),
            ("assets/img/raanana/poster-painted.jpg", "Painted poster", "The painted-panel poster in terracotta, yellow and blue."),
            ("assets/img/raanana/venue-signs.jpg", "Venue signs", "Terracotta, yellow and blue direction signs with arrows."),
            ("assets/img/raanana/stage-screen-sagi.jpg", "Stage screen", "Musicians on stage with the festival screen behind them."),
        ],
        "stream": [
            ("img", "wide", "", "assets/img/raanana/poster-painted.jpg", "The 2026 painted-panel poster: WORLD. JAZZ. MUSIC. in white brush letters over panels of terracotta, yellow, blue and piano keys.",
             "The brief", "Dekel's 2025 lettering gave the festival its voice. For 2026 we kept that voice and gave it new instruments to play.",
             ["Three December days at the Raanana Pais Music Center, with Amit Friedman as artistic director. We built the bilingual website and carried the identity into billboards, posters, social posts, stage screens, flags and the signs that get people from the street to their seats."]),
            ("img", "wide", "", "assets/img/raanana/process-direction-4.jpg", "A presentation slide of a homepage direction built from large type on terracotta.",
             "Process", "Four directions for the homepage",
             ["Before building the website we drew four directions: day by day, an artist on every slide, moving strips, and a typographic poster. This is the fourth."]),
            ("img", "mid", "right", "assets/img/raanana/billboard-instruments.jpg", "A billboard collage of drawn instruments around the festival lettering.",
             "Process", "Drawing the instruments",
             ["For 2026 the drawn instruments became a family of parts, a bass, a cymbal, a horn and a keyboard, so each billboard could be assembled rather than redrawn."]),
            ("img", "wide", "", "assets/img/raanana/process-flag-options.jpg", "Five tall terracotta stage flags side by side, each with a different drawn instrument.",
             "Process", "Flags and screens, as options",
             ["Stage flags and screens were shown as option sheets, five at a time."]),
            ("img", "narrow", "", "assets/img/raanana/billboard-street-2025.jpg", "A roadside billboard with the World Jazz Music lettering against a blue sky.",
             "Process", "On the road into town",
             ["The billboards ran in the weeks before each edition, then the identity moved indoors, to the screens behind the stage."]),
            ("palette", "wide", "", "", "", "Colour", "Terracotta is the field. The brand has no black: every dark is a brown, and all text is set in it.",
             ["Choose a colour and the page takes it. Its code is copied for you."]),
            ("type", "wide", "", "", "", "Type", "Rubik, for Hebrew",
             ["Also in the system: Xenon Ruckus, a brush face, for Latin text and dates; Praxial Brush for the countdown numbers only; and Dekel Hevroni's hand lettering for the logo."]),
            ("img", "wide", "", "assets/img/raanana/poster-keys.jpg", "WORLD. JAZZ. MUSIC. in white brush letters between black-and-white piano keys on terracotta.",
             "In use", "Piano-keys poster, 2026", ["One of two posters for the 2026 edition."]),
            ("img", "mid", "", "assets/img/raanana/billboard-sax.jpg", "A billboard with a drawn saxophonist beside the festival lettering on terracotta.",
             "In use", "Billboard, 400 × 300 cm", ["Assembled from the drawn parts."]),
            ("img", "narrow", "right", "assets/img/raanana/venue-signs.jpg", "A set of terracotta, yellow and blue direction signs with arrows and pictograms.",
             "In use", "Wayfinding", ["Signs for the venue, from the street to the seats."]),
            ("frame", "wide", "", "assets/img/raanana/hero-2025.jpg", "The 2025 festival homepage: the World Jazz Music lettering with a drawn double bass and drum on terracotta.",
             "In use", "The 2025 website", ["Logo and illustration: Dekel Hevroni."]),
            ("img", "wide", "", "assets/img/raanana/stage-screen-sagi.jpg", "Musicians performing on a stage with the festival screen behind them.",
             "In use", "The stage screen, 2026", ["Photo: Sagi."]),
        ],
        "palette": [
            ("Terracotta", "#DB5230", "#FFFFFF", 36, "The main colour field."),
            ("Brown", "#3A1A14", "#FFFFFF", 16, "All text. The brand uses no black."),
            ("Yellow", "#F7CE46", "#3A1A14", 14, "Buttons, dates and the countdown."),
            ("Pink", "#F5B2BA", "#3A1A14", 12, "Panels and tags."),
            ("Paper", "#FFFFFF", "#3A1A14", 10, "The ground, with a paper texture."),
            ("Blue", "#52C8E3", "#3A1A14", 8, "The second accent."),
            ("Maroon", "#622617", "#FFFFFF", 4, "Shadows in the drawn instruments."),
        ],
        "fonts_css": "https://fonts.googleapis.com/css2?family=Rubik:wght@400;700&display=swap",
        "faces": [("Rubik", "'Rubik', sans-serif", 700, "פסטיבל ג׳אז רעננה", True, "אבגדהוזחטיכלמנסעפצקרשת 0123456789", "Bold and Regular")],
        "credits": "Logo, lettering and illustration (2025): Dekel Hevroni. Concert photograph: Sagi. Client: Raanana Pais Music Center.",
    },
    {
        "slug": "asaro",
        "num": "03",
        "name": "Asaro Bakery & Café",
        "short": "Asaro",
        "category": "Food, Hospitality",
        "services": "Website, Brand, Print",
        "meta": ["Food, Hospitality", "Website, Brand guide, T-shirts, Hanukkah flyer and order page", "Asaro Bakery & Café, Cambridge, Massachusetts, 2026"],
        "credit": "Photography: Asaro Bakery & Café",
        "site": ("Live preview", "https://lior88844.github.io/asaro-website/"),
        "description": "A family-run, small-batch bakery near Harvard Square, redesigned around the colour of its own paper.",
        "reel": [
            ("assets/img/asaro/hero-flour.jpg", "Website", "A baker's hands dusting flour over rounds of dough."),
            ("assets/img/asaro/website-desktop.jpg", "Homepage", "The Asaro homepage: the wordmark on kraft above a photograph."),
            ("assets/img/asaro/tees.jpg", "T-shirts", "T-shirts in white, black and tan with the wheat-A mark."),
            ("assets/img/asaro/sufganiyot-flyer.jpg", "Hanukkah flyer", "A cream flyer with a sugared doughnut and the word Sufganiyot."),
            ("assets/img/asaro/cappuccino.jpg", "Kraft and coffee", "A cappuccino on kraft paper printed with the Asaro name."),
        ],
        "stream": [
            ("img", "wide", "", "assets/img/asaro/hero-flour.jpg", "A baker's hands dusting flour over rounds of dough on a wooden bench.",
             "The brief", "Keep everything that is theirs, the photos, the logo, the words, and give it a page as calm as their counter.",
             ["Asaro already had what most cafés pay for: good photographs and a loyal neighbourhood. The redesign keeps the café's own photos, logo, colours and wording.",
              "We rebuilt the site as one quiet page with the menu, the story and hiring, then added a dark version and a seasonal page for pre-ordering sufganiyot, with a printed flyer to match."]),
            ("img", "mid", "", "assets/img/asaro/flour-bw.jpg", "A black-and-white photograph of a hand sprinkling flour over a bowl.",
             "Process", "Choosing the photographs",
             ["We went through the café's photo library and kept the best twenty-four, then let the strongest of them set the pace of the page."]),
            ("img", "mid", "right", "assets/img/asaro/cappuccino.jpg", "A cappuccino with latte art on kraft paper printed with the Asaro name.",
             "Process", "A colour from their own paper",
             ["The background is kraft, the colour of the café's own paper: one colour for about three quarters of the page, with black for words and buttons."]),
            ("frame", "wide", "", "assets/img/asaro/website-desktop.jpg", "The Asaro homepage: the wordmark on kraft above a photograph of bakers.",
             "Process", "One page, then the rest",
             ["The homepage came first. The menu, hiring, the dark version and the order page all reuse its parts."]),
            ("img", "narrow", "", "assets/img/asaro/tees.jpg", "Six T-shirt mockups in white, black and tan with the wheat-A mark.",
             "Process", "Things to wear", ["A wheat-A mark for staff and regulars, printed in white, black and tan."]),
            ("palette", "wide", "", "", "", "Colour", "Kraft covers about three quarters of everything. Black is for words and buttons; cream only appears on black.",
             ["Choose a colour and the page takes it. Its code is copied for you."]),
            ("type", "wide", "", "", "", "Type", "Cormorant Garamond and Jost",
             ["Cormorant Garamond Bold for display, the logo's own typeface. Jost in Light, Regular and Medium for text and labels."]),
            ("img", "wide", "", "assets/img/asaro/bakers.jpg", "Two bakers at work at a steel counter in the Asaro kitchen.",
             "In use", "In the kitchen", ["The café's own photograph, used large."]),
            ("frame", "narrow", "right", "assets/img/asaro/website-phone.jpg", "The Asaro website on a phone: kraft background, the wordmark and a photograph.",
             "In use", "On a phone", ["The same page, on a phone."]),
            ("img", "narrow", "", "assets/img/asaro/sufganiyot-flyer.jpg", "A cream flyer with a photograph of a sugared doughnut and the word Sufganiyot.",
             "In use", "Hanukkah pre-order flyer", ["Printed for the counter, with a page to order from."]),
            ("img", "mid", "right", "assets/img/asaro/sufganiyot-rack.jpg", "Rows of filled and glazed doughnuts on a cooling rack.",
             "In use", "Sufganiyot", ["The week before Hanukkah."]),
        ],
        "palette": [
            ("Kraft", "#C39769", "#111111", 56, "The one background, the colour of the café's paper."),
            ("Black", "#111111", "#F5EFE6", 18, "Text and buttons."),
            ("Cream", "#F5EFE6", "#111111", 10, "Text on black, and button hovers."),
            ("Asaro tan", "#C9B193", "#111111", 7, "The accent on dark."),
            ("Deep tan", "#A58762", "#111111", 5, "Details."),
            ("Charcoal", "#333333", "#F5EFE6", 4, "Small print."),
        ],
        "fonts_css": "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@700&family=Jost:wght@300;400&display=swap",
        "faces": [
            ("Cormorant Garamond", "'Cormorant Garamond', serif", 700, "Asaro Bakery", False, "Aa Bb Cc Dd Ee Ff Gg 0123456789 &", "Bold, for display"),
            ("Jost", "'Jost', sans-serif", 300, "Bread, pastry & coffee", False, "Aa Bb Cc Dd Ee Ff Gg 0123456789 &", "Light, Regular and Medium"),
        ],
        "credits": "Photography: Asaro Bakery & Café. Client: Asaro Bakery & Café, Cambridge, Massachusetts.",
    },
]

BLURB = "Studio Lavan is Lior and Arnon. Lavan is Hebrew for white: every project starts on a white page, and the colour comes from the work."

ABOUT = [
    "Studio Lavan is a two-person design studio, Lior and Arnon. Lavan, <span class=\"he\" lang=\"he\">לבן</span>, is Hebrew for white: every project starts on a white page, and the colour comes from the work.",
    "We make identities, websites and motion for festivals, venues and cafés, and we build what we design. One idea, carried to every size it has to live at: a billboard, a balcony screen, a phone.",
    "We stay small on purpose. The people who draw the work are the people you talk to.",
]
MAKE = ["Identities", "Websites", "Motion", "Posters and print", "Signage and wayfinding", "Social"]


# ---------------------------------------------------------------------------------------------
# TEMPLATES
# ---------------------------------------------------------------------------------------------
def head(root, title, description, body_class, extra_css=""):
    extra = f'\n<link href="{extra_css}" rel="stylesheet">' if extra_css else ""
    analytics = (f'\n<script defer src="https://cloud.umami.is/script.js" data-website-id="{UMAMI_ID}" data-domains="lavan.studio,www.lavan.studio"></script>'
                 if UMAMI_ID else "")
    return f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>{title}</title>
<meta name="description" content="{esc(description)}">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="{root}favicon.ico" sizes="32x32">
<link rel="icon" href="{root}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="{root}apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{FONTS}" rel="stylesheet">{extra}
<link rel="stylesheet" href="{root}css/site.css">
<script>(function(d){{d.classList.add('js');try{{if(!sessionStorage.getItem('lavan.seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('first')}}catch(e){{}}addEventListener('pagereveal',function(e){{if(e.viewTransition)d.classList.add('vt')}})}})(document.documentElement)</script>
<script src="{root}js/site.js" defer></script>{analytics}
</head>
<body class="{body_class}">
<a class="skip" href="#main">Skip to content</a>
"""


def wordmark(root, small=False):
    letters = "".join(f'<span style="--i:{i}">{ch}</span>' for i, ch in enumerate("LAVAN"))
    cls = "wordmark small" if small else "wordmark"
    return f'<a class="{cls}" href="{root or "./"}" aria-label="Studio Lavan, home"><span class="name" aria-hidden="true">{letters}</span><span class="he" lang="he" aria-hidden="true">לבן</span></a>\n'


def chrome(root, current):
    on = ' class="is-current"'
    work = f'<a href="{root or "./"}"{on if current == "work" else ""}>Work</a>'
    about = f'<a href="{root}about/"{on if current == "about" else ""}>About</a>'
    return f"""<nav class="chrome" aria-label="Main">
  <span>{work}, {about}</span>
  <span class="clock" data-clock aria-label="Studio time"></span>
  <a href="mailto:{EMAIL}" data-umami-event="Contact email">Contact</a>
</nav>
"""


def blurb():
    return f"""<div class="blurb">
  <p>{BLURB}</p>
  <p>Contact:<br><a class="u" href="mailto:{EMAIL}" data-umami-event="Contact email">{EMAIL}</a></p>
</div>
"""


def marks():
    return '<div class="marks" aria-hidden="true"><i></i><i></i><i></i><i></i></div>\n'


def reel_items():
    out = []
    for p in PROJECTS:
        for src, piece, alt in p["reel"]:
            out.append((p, src, piece, alt))
    return out


def home():
    root = ""
    items = reel_items()
    reel = ""
    for k, (p, src, piece, alt) in enumerate(items):
        w, h = size(src)
        t = thumb(src)
        tw, th = size(t)
        reel += (f'\n    <a class="reel-item" href="work/{p["slug"]}/" style="--k:{k}" data-ar="{w / h:.4f}" data-project="{p["name"]}" data-piece="{piece}" '
                 f'data-cat="{p["category"]}" data-our="{p["services"]}" data-num="{p["num"]}">'
                 f'<img src="{t}" width="{tw}" height="{th}" alt="{esc(p["name"])}: {esc(alt)}" draggable="false" decoding="async"></a>')
    list_one = "".join(f'<li><button type="button" tabindex="-1">{p["short"]}, {piece}</button></li>' for p, src, piece, alt in items)
    grid = ""
    for p, src, piece, alt in items:
        t = thumb(src)
        tw, th = size(t)
        grid += (f'\n      <li><a href="work/{p["slug"]}/"><img src="{t}" width="{tw}" height="{th}" alt="{esc(p["name"])}: {esc(alt)}" loading="lazy" decoding="async">'
                 f'<span class="g-cap"><span>{p["short"]}, {piece}</span><span>{p["num"]}</span></span></a></li>')
    first = items[0]
    body = f"""{wordmark(root)}{chrome(root, "work")}{blurb()}
<div class="loader" aria-hidden="true"><img class="ld-pic" alt=""><span class="ld-name">Studio Lavan</span><span class="ld-count">000</span></div>
<main id="main">
  <h1 class="sr-only">Studio Lavan: selected work</h1>
  <div class="reel" aria-label="Selected work. Scroll, drag or use the arrow keys.">{reel}
  </div>
  {marks()}
  <div class="list" aria-hidden="true"><ol>{list_one * 3}</ol></div>
  <div class="row" aria-hidden="true"><span class="r-cat">{first[0]["category"]}</span><span class="r-our">{first[0]["services"]}</span><span class="r-num">{first[0]["num"]}</span></div>
  <div class="now" aria-live="polite"><span class="n-name">{first[0]["name"]}</span><br><span class="n-piece">{first[2]}</span><br><a href="work/{first[0]["slug"]}/">Open project</a></div>
  <section class="grid-view" aria-label="All work"><ol>{grid}
    </ol></section>
</main>
<div class="views" role="group" aria-label="View"><button type="button" data-view="v" aria-pressed="true">Vertical</button><span class="h-only">, <button type="button" data-view="h" aria-pressed="false">Horizontal</button></span>, <button type="button" data-view="grid" aria-pressed="false">Grid</button></div>
<p class="legal">© {YEAR} Studio Lavan</p>
</body>
</html>
"""
    html = head(root, "Studio Lavan", "Studio Lavan is Lior and Arnon: identities, websites and motion for festivals, venues and cafés.", "home") + body
    (SITE / "index.html").write_text(html)


def about():
    root = "../"
    copy = "".join(f'<p style="--n:{k}">{t}</p>' for k, t in enumerate(ABOUT))
    make = "".join(f"<li>{m}</li>" for m in MAKE)
    privacy = ('<p class="mute privacy">This site counts visits without cookies and stores nothing that identifies you.</p>'
               if UMAMI_ID else "")
    plates = ""
    for p in PROJECTS:
        src, piece, alt = p["reel"][0]
        t = thumb(src)
        tw, th = size(t)
        plates += (f'<a href="{root}work/{p["slug"]}/"><img src="{root}{t}" width="{tw}" height="{th}" alt="{esc(p["name"])}: {esc(alt)}" loading="lazy" decoding="async">'
                   f'<span class="g-cap">{p["name"]}</span></a>')
    body = f"""{wordmark(root, small=True)}{chrome(root, "about")}
<main id="main" class="about-page">
  <h1 class="sr-only">About Studio Lavan</h1>
  <div class="about-copy">{copy}</div>
  <div class="about-cols" style="--n:3">
    <h2>What we make</h2>
    <ul>{make}</ul>
    <p>Contact:<br><a class="u" href="mailto:{EMAIL}" data-umami-event="Contact email">{EMAIL}</a></p>
    {privacy}
  </div>
  <div class="about-plates" style="--n:4">{plates}</div>
  <p class="legal">© {YEAR} Studio Lavan</p>
</main>
</body>
</html>
"""
    out = SITE / "about" / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(head(root, "About — Studio Lavan", ABOUT[0].split("<span")[0], "about") + body)


def cap(label, title, paras):
    ps = "".join(f"<p>{t}</p>" for t in paras)
    return f'<div class="s-cap"><span class="s-label">{label}</span><strong>{title}</strong>{ps}</div>'


def case(i):
    p = PROJECTS[i]
    nxt = PROJECTS[(i + 1) % len(PROJECTS)]
    root = "../../"
    ln = lambda k, html, cls="": f'<span class="ln{cls}" style="--n:{k}"><span>{html}</span></span>'
    meta = "".join(ln(k + 1, t) for k, t in enumerate(p["meta"]))
    meta += ln(len(p["meta"]) + 1, f'<a href="{p["site"][1]}" rel="noopener" data-umami-event="Live website" data-umami-event-project="{p["short"]}">{p["site"][0]}</a>')
    meta += ln(len(p["meta"]) + 2, p["credit"], " gap")
    site_name, site_url = p["site"]
    items = ""
    for kind, sz, side, src, alt, label, title, paras in p["stream"]:
        cls = f"s-item s-{sz}" + (" s-right" if side else "") + ("" if items else " is-on is-seen")
        c = cap(label, title, paras)
        if kind == "img":
            items += f'\n    <figure class="{cls}">{c}{img(root, src, alt, lazy=items != "")}</figure>'
        elif kind == "frame":
            items += f'\n    <figure class="{cls}">{c}<div class="s-frame">{img(root, src, alt)}</div></figure>'
        elif kind == "palette":
            bands = ""
            for name, hexv, ink, share, note in p["palette"]:
                r, g, b = (int(hexv[k:k + 2], 16) for k in (1, 3, 5))
                light = " data-light" if (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.85 else ""
                bands += (f'<button class="band" type="button"{light} style="--c:{hexv};--c-ink:{ink};--share:{share}" data-hex="{hexv}" data-ink="{ink}" '
                          f'data-name="{name}" data-share="{share}" data-note="{note}"><span>{name}</span><span class="hex">{hexv}</span><span>{share}%</span></button>')
            items += f'\n    <div class="{cls} s-palette">{c}<div class="bands" role="group" aria-label="The palette, in proportion. Choose a colour to copy its code.">{bands}</div></div>'
        elif kind == "type":
            for fam, stack, weight, sample, rtl, glyphs, weights in p["faces"]:
                d = ' dir="rtl" lang="he"' if rtl else ""
                items += (f'\n    <div class="{cls} s-typeface">{c}<div class="s-type-card" style="font-family:{stack};font-weight:{weight}">'
                          f'<p class="sample{" rtl" if rtl else ""}"{d}>{sample}</p><p class="glyphs"{d}>{glyphs}</p>'
                          f'<p class="about"><span>{fam}</span><span>{weights}</span></p></div></div>')
    nsrc, npiece, nalt = nxt["reel"][0]
    nt = thumb(nsrc)
    ntw, nth = size(nt)
    items += (f'\n    <div class="s-item s-mid">{cap("Next project", nxt["name"], [nxt["description"]])}'
              f'<a class="s-next" href="../{nxt["slug"]}/"><img src="{root}{nt}" width="{ntw}" height="{nth}" alt="{esc(nxt["name"])}: {esc(nalt)}" loading="lazy" decoding="async">'
              f'<span class="n-row"><span>Next: {nxt["name"]}</span><span>{nxt["num"]}</span></span></a></div>')
    first_cap = p["stream"][0]
    cw, ch = size(p["stream"][0][3])
    cover_r = ch / cw
    body = f"""{wordmark(root, small=True)}{chrome(root, "")}
<main id="main" class="case-main">
  <aside class="panel">
    <h1 class="p-name">{ln(0, p["name"])}</h1>
    <div class="p-meta">{meta}</div>
    <div class="p-chapter" aria-live="polite">{cap(first_cap[5], first_cap[6], first_cap[7])[len('<div class="s-cap">'):-len('</div>')]}</div>
    <a class="p-back" href="{root}">Back</a>
    <span class="p-count" aria-hidden="true"></span>
  </aside>
  {marks()}
  <div class="stream" style="--cover-r:{cover_r:.4f}">{items}
    <p class="s-credits">{p["credits"]}</p>
  </div>
</main>
</body>
</html>
"""
    out = SITE / "work" / p["slug"] / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(head(root, f"{p['name']} — Studio Lavan", p["description"], "case", p["fonts_css"]) + body)


home()
about()
for i in range(len(PROJECTS)):
    case(i)
print("built:", ["index.html", "about/index.html"] + [f"work/{p['slug']}/index.html" for p in PROJECTS])
