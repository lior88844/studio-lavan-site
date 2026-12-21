"""Build the Studio Lavan site: home (the reel), about, and one page per project, as static HTML.

Edit the CONTENT below, then run from the site folder:  python3 _build/build.py
Folders starting with an underscore are not published by GitHub Pages.
Image sizes are read with macOS `sips` (or ffprobe / ffmpeg where sips is missing, e.g. on Windows);
small copies for the reel are made into assets/img/thumb/.
"""
import hashlib
import os
import shutil
import subprocess
from functools import lru_cache
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
EMAIL = "hello@lavan.studio"
SIPS = shutil.which("sips")
# Visitor counts with Umami (cookie-free, so no consent banner). Paste the Website ID from cloud.umami.is;
# leave it empty to turn analytics off. Only visits to lavan.studio are counted, never localhost.
UMAMI_ID = ""
# What we're listening to, top right: the address of the small Spotify connector (see _now-playing/README.md),
# ending in /now. Leave it empty and the line stays hidden. LAVAN_NOW_URL overrides it for a local preview.
NOW_URL = os.environ.get("LAVAN_NOW_URL", "")
YEAR = "2026"
# Schoolbell (a child's felt-tip handwriting) for names and headlines, with Gveret Levin for its Hebrew;
# Inter Tight for everything small, Heebo for small Hebrew.
FONTS = "https://fonts.googleapis.com/css2?family=Schoolbell&family=Gveret+Levin&family=Inter+Tight:wght@400;500&family=Heebo:wght@400;500&display=swap"


@lru_cache(maxsize=None)
def size(rel):
    if not SIPS:
        out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0",
                              str(SITE / rel)], capture_output=True, text=True).stdout
        w, h = out.strip().split(",")[:2]
        return int(w), int(h)
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(SITE / rel)], capture_output=True, text=True).stdout
    return int(out.split("pixelWidth:")[1].split()[0]), int(out.split("pixelHeight:")[1].split()[0])


def scaled(rel, folder, edge, quality):
    """A smaller copy of a picture, made once and again only when the original changes. edge: its longest side, in pixels."""
    src = SITE / rel
    out = SITE / "assets/img" / folder / f"{src.parent.name}-{src.stem}.jpg"
    if not out.exists() or out.stat().st_mtime < src.stat().st_mtime:
        out.parent.mkdir(parents=True, exist_ok=True)
        if SIPS:
            subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "78", "-Z", str(edge), str(src), "--out", str(out)], capture_output=True)
        else:
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vf", f"scale='if(gt(iw,ih),min({edge},iw),-2)':'if(gt(iw,ih),-2,min({edge},ih))'",
                            "-q:v", str(quality), str(out)], capture_output=True)
    return out.relative_to(SITE).as_posix()


def thumb(rel):
    return scaled(rel, "thumb", 640, 4)


def img(root, rel, alt, lazy=True):
    w, h = size(rel)
    load = 'loading="lazy"' if lazy else 'fetchpriority="high"'
    return f'<img src="{root}{rel}" width="{w}" height="{h}" alt="{alt}" decoding="async" {load}>'


def video(root, rel, label):
    """A silent loop: muted, inline, with a poster frame of the same name. site.js plays it only while it is in view."""
    poster = rel.rsplit(".", 1)[0] + ".jpg"
    w, h = size(poster)
    return (f'<video src="{root}{rel}" poster="{root}{poster}" width="{w}" height="{h}" muted loop playsinline autoplay preload="metadata" '
            f'aria-label="{esc(label)}"></video>')


def film(root, rel, poster, label):
    """A whole film, with sound: controls, nothing loads until it is played. site.js pauses it when you scroll past."""
    w, h = size(poster)
    return (f'<video class="film" controls playsinline preload="none" poster="{root}{poster}" width="{w}" height="{h}" aria-label="{esc(label)}">'
            f'<source src="{root}{rel}" type="video/mp4"></video>')


def asset(path):
    """A css/js address that changes with the file, so a returning visitor never gets new pages with an old stylesheet."""
    text = (SITE / path).read_bytes().replace(b"\r\n", b"\n")
    return f"{path}?v={hashlib.md5(text).hexdigest()[:8]}"


def save(path, text):
    """UTF-8 with Unix line ends on every system (Windows would otherwise use its own code page)."""
    path.write_bytes(text.encode("utf-8"))


def esc(s):
    return s.replace("&", "&amp;").replace('"', "&quot;").replace("<", "&lt;").replace(">", "&gt;")


# ---------------------------------------------------------------------------------------------
# CONTENT
# Each project page runs in the same order: the work out in the world, then what the studio did
# (the first caption), the facts, the full range, motion, the system, the decisions, more of the
# work in use, and who did what.
#
# stream item: (kind, size, side, src, alt, label, title, [paragraphs])
#   kind: img    one picture
#         frame  a website, shown in a black frame
#         video  a silent loop in a black frame; src is the .mp4, with a .jpg poster of the same name
#         film   a whole film with sound and controls; src is its poster, the .mp4 is the project's "film" in assets/film/
#         range  a contact sheet of pieces shown whole; src is [(src, tag, alt), ...]
#         row    pictures side by side, e.g. options; src is [(src, tag, alt), ...]
#         facts  big numbers; src is [(number, what it counts), ...]
#         palette | type  the colour and type of the system, from "palette" and "faces"
#   size: wide | mid | narrow ; side: "" or "right"
# Facts and captions are real: dates, sizes and counts from the projects themselves. Nothing invented.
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
            ("assets/img/tlv/stage-night-mark-mazin.jpg", "On stage", "A piano trio playing at night in front of the festival backdrop."),
            ("assets/img/tlv/main-poster.jpg", "Main poster", "The festival's main poster: hand-lettered title, a bass player and a drummer on brown, dates in yellow."),
            ("assets/img/tlv/street-box-night-dekel.jpg", "Street box", "A four-sided street box wrapped in the festival poster, at night, with towers behind."),
            ("assets/img/tlv/sign-main.jpg", "Main stage sign", "A brown and yellow sign reading Main Stage in Hebrew and English."),
            ("assets/img/tlv/map.jpg", "Festival map", "The festival map, drawn in the festival colours."),
        ],
        "stream": [
            ("img", "wide", "", "assets/img/tlv/stage-night-mark-mazin.jpg", "A piano trio playing at night in front of the festival backdrop: the hand-lettered title and the drawn musicians on brown.",
             "The idea", "Dekel Hevroni drew one poster. Our part was everything after it.",
             ["Three free days of jazz at Beit Romano and HaMesila Park, 19 to 21 November 2026, for Teder FM and the Tel Aviv-Yafo Municipality. It had to be seen across the city for weeks, then read easily on the night, between six stages.",
              "We took the key art apart, the musicians, the stars and the brush logotype, and rebuilt every format from those pieces instead of cropping. Photo: Mark Mazin."]),
            ("facts", "wide", "", [("3", "free days, 19 to 21 November 2026"), ("6", "stages, each with its own signs"),
                                   ("2688 × 192", "pixels, the balcony screen: the thinnest format"), ("4 × 3 m", "the billboard: the largest")], "",
             "In numbers", "Every size the city had", ["From a screen 192 pixels tall to a 4-metre billboard, each format got its own layout."]),
            ("range", "wide", "", [
                ("assets/img/tlv/main-poster.jpg", "Main poster", "The main poster: the hand-lettered title, a bass player and a drummer on brown, dates in yellow."),
                ("assets/img/tlv/lineup-poster.jpg", "Line-up poster", "The line-up poster: the festival lettering at the top and the full programme in Hebrew below."),
                ("assets/img/tlv/street-box.jpg", "Street box", "A tall street box wrapped in the festival poster, on a pavement by day."),
                ("assets/img/tlv/stage-backdrop.jpg", "Stage backdrop", "A wide stage backdrop: the festival lettering held by the drawn musicians on brown."),
                ("assets/img/tlv/sign-main.jpg", "Wayfinding", "A brown and yellow sign reading Main Stage in Hebrew and English with an arrow."),
                ("assets/img/tlv/map.jpg", "Festival map", "A map of the festival area drawn in the festival colours."),
             ], "", "The range", "One drawing, rebuilt for each format",
             ["Posters in Hebrew and English, street boxes carrying the full schedule, signs, backdrops and a map, each laid out within the Teder FM and municipality guidelines."]),
            ("video", "wide", "", "assets/video/tlv-city-hall-lobby.mp4", "The City Hall lobby animation: the festival title and dates build up, then the line-up slides in.",
             "Motion", "City Hall lobby screen, 2018 × 960",
             ["Animated versions for digital stations, balcony screens and lobby displays, built layer by layer from the original artwork."]),
            ("video", "wide", "", "assets/video/tlv-balcony-screen.mp4", "The balcony screen animation, 2688 by 192 pixels: the title, then the dates, then the free-entry stamp.",
             "Motion", "Balcony screen, 2688 × 192",
             ["Eight seconds on a screen fourteen times wider than it is tall: first the title, then the dates and the venue, then the free-entry stamp."]),
            ("frame", "wide", "", "assets/img/tlv/website.jpg", "The festival website homepage with the key art and the programme menu.",
             "Website", "tlvjazzfest26.com", ["A mobile-first schedule site, where visitors star the shows they want to catch."]),
            ("palette", "wide", "", "", "", "Colour", "Dekel's brown is the ground, never black. Yellow is kept for dates: if it is yellow, it tells you when.",
             ["Choose a colour and the page takes it. Its code is copied for you."]),
            ("type", "wide", "", "", "", "Type", "Rubik, for Hebrew and Latin",
             ["Used across the website, social and signage. Also in the system: Blender, in Bold, Black and Light, for poster headlines. The logotype is Dekel Hevroni's hand lettering, not a font."]),
            ("img", "wide", "", "assets/img/tlv/process-balcony-storyboard.jpg", "The storyboard sent for approval: four long, thin frames of the balcony animation, each with its timing.",
             "Decision", "Approved as a storyboard, then animated",
             ["The balcony animation went to the client as four frames with their timings. Only once those were approved was it animated."]),
            ("img", "mid", "right", "assets/img/tlv/process-backdrop-options.jpg", "Five stage backdrop options on brown and deep red, each with the festival lettering and the dates.",
             "Decision", "Backdrops, as options side by side",
             ["Applied pieces were shown as a set of options, so each decision was about the festival rather than about taste. These are the stage backdrops."]),
            ("row", "wide", "", [
                ("assets/img/tlv/street-box-night-dekel.jpg", "8 November", "A four-sided street box wrapped in the festival poster, at night, with towers behind."),
                ("assets/img/tlv/sign-jazz-kissa-dekel.jpg", "20 November", "A Jazz Kissa direction sign with an arrow, tied to a tree above people sitting at tables."),
             ], "", "In the city", "Eleven days before, and on the second night",
             ["A street box on 8 November, eleven days before opening, and a stage sign on the second night. Photos: Dekel Hevroni."]),
            ("row", "wide", "", [
                ("assets/img/tlv/sign-tree-mark-mazin.jpg", "Main stage", "A yellow and brown Main Stage sign with an arrow, fixed to a tree trunk."),
                ("assets/img/tlv/schedule-board-mark-mazin.jpg", "Schedule board", "A tall schedule board listing every show, standing on site at night."),
             ], "", "On site", "Finding your way", ["Signs for six stages, and schedule boards on site. Photos: Mark Mazin."]),
            ("img", "wide", "", "assets/img/tlv/crowd-mark-mazin.jpg", "A large crowd at night under trees and festival lights.",
             "On site", "The second night", ["Photo: Mark Mazin."]),
            ("quote", "mid", "", [
                ("A real pleasure to work with. Really good communication, and someone you can trust to get everything right. I'd be glad to work together again.", "Tel Aviv-Jaffa Municipality"),
             ], "", "Kind words", "From the city", []),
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
        "credits": [
            ("Visual system, adaptations, motion and website", "Studio Lavan"),
            ("Key art, illustration and logotype", "Dekel Hevroni"),
            ("Photographs", "Mark Mazin (festival), Dekel Hevroni (street)"),
            ("Client", "Teder FM with the Tel Aviv-Yafo Municipality"),
        ],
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
        "archive": ("The website during the festival (archive)", "archive/raanana-jazz-2026/"),
        "description": "Two Decembers of WORLD. JAZZ. MUSIC. at the Raanana Pais Music Center: a bilingual website, billboards, posters, stage screens and signs.",
        "reel": [
            ("assets/img/raanana/facade-victor-list.jpg", "On the building", "The glass front of the Raanana Pais Music Center with a tall festival banner."),
            ("assets/img/raanana/stage-screen-sagi.jpg", "Stage screen", "Musicians on stage with the festival screen behind them."),
            ("assets/img/raanana/poster-keys.jpg", "Piano-keys poster", "WORLD. JAZZ. MUSIC. in white brush letters between piano keys on terracotta."),
            ("assets/img/raanana/billboard-sax.jpg", "Billboard", "A billboard with a drawn saxophonist beside the festival lettering."),
            ("assets/img/raanana/sign-jazz-corner-victor-list.jpg", "Jazz Corner sign", "A violet sign for the Jazz Corner with a tent pictogram and an arrow."),
        ],
        "stream": [
            ("img", "wide", "", "assets/img/raanana/facade-victor-list.jpg", "The glass front of the Raanana Pais Music Center with a tall festival banner: WORLD. JAZZ. MUSIC., the dates, 10 to 12 December, and the headline artists.",
             "The idea", "Dekel Hevroni drew the lettering. We built the festival around it, two years running.",
             ["Three December days at the Raanana Pais Music Center, with Amit Friedman as artistic director. We built the bilingual website and carried the identity into billboards, posters, social posts, stage screens, flags and the signs that get people from the street to their seats.",
              "For 2026 we kept that voice and gave it new instruments to play. Photo: Victor List."]),
            ("facts", "wide", "", [("2", "editions, December 2025 and 2026"), ("3", "days each year at the Raanana Pais Music Center"),
                                   ("2", "languages on the website, Hebrew and English"), ("400 × 300", "centimetres, the billboards")], "",
             "In numbers", "Two Decembers", ["The same lettering, the same terracotta, two editions apart."]),
            ("range", "wide", "", [
                ("assets/img/raanana/poster-painted.jpg", "Painted poster, 2026", "The painted-panel poster: WORLD. JAZZ. MUSIC. in white brush letters over panels of terracotta, yellow, blue and piano keys."),
                ("assets/img/raanana/poster-keys.jpg", "Piano-keys poster, 2026", "WORLD. JAZZ. MUSIC. in white brush letters between black-and-white piano keys on terracotta."),
                ("assets/img/raanana/hero-2025.jpg", "Website, 2025", "The 2025 festival homepage: the World Jazz Music lettering with a drawn double bass and drum on terracotta."),
                ("assets/img/raanana/billboard-sax.jpg", "Billboard, 2026", "A billboard with a drawn saxophonist beside the festival lettering on terracotta."),
                ("assets/img/raanana/billboard-instruments.jpg", "Billboard, 2026", "A billboard collage of drawn instruments around the festival lettering."),
                ("assets/img/raanana/venue-signs.jpg", "Wayfinding", "A set of terracotta, yellow and blue direction signs with arrows and pictograms."),
             ], "", "The range", "Everything it became",
             ["Posters, billboards assembled from drawn instruments, the website, and signs from the street to the seats."]),
            ("img", "mid", "right", "assets/img/raanana/stage-screen-sagi.jpg", "Musicians performing on a stage with the festival screen behind them.",
             "On stage", "The screen behind the band",
             ["In the halls, the lettering sat on the screen behind the musicians. Photo: Sagi."]),
            ("palette", "wide", "", "", "", "Colour", "Terracotta is the field. The brand has no black: every dark is a brown, and all text is set in it.",
             ["Choose a colour and the page takes it. Its code is copied for you."]),
            ("type", "wide", "", "", "", "Type", "Rubik, for Hebrew",
             ["Also in the system: Xenon Ruckus, a brush face, for Latin text and dates; Praxial Brush for the countdown numbers only; and Dekel Hevroni's hand lettering for the logo."]),
            ("row", "wide", "", [
                ("assets/img/raanana/process-direction-1.jpg", "Direction 1: day by day", "A line-up carousel direction: a terracotta cover beside two day-by-day schedules in violet and pink."),
                ("assets/img/raanana/process-direction-4.jpg", "Direction 4: typographic poster", "A line-up carousel direction: artists' names in large type on terracotta and cream slides."),
             ], "", "Decision", "Four ways to post the line-up",
             ["Before the line-up was announced we drew four carousels: day by day, an artist on every slide, moving strips, and a typographic poster. These are the first and the fourth, side by side."]),
            ("img", "wide", "", "assets/img/raanana/process-flag-options.jpg", "Five tall terracotta stage flags side by side, each with a different drawn instrument.",
             "Decision", "Instruments as parts, not pictures",
             ["For 2026 the drawn instruments became a family of parts, a bass, a cymbal, a horn and a keyboard, so each billboard and flag could be assembled rather than redrawn. The flags went out as options, five at a time."]),
            ("row", "wide", "", [
                ("assets/img/raanana/sign-yellow-victor-list.jpg", "", "A yellow direction sign with the festival's ring pictogram and a black arrow, on a slatted wall."),
                ("assets/img/raanana/sign-jazz-corner-victor-list.jpg", "", "A violet sign for the Jazz Corner, with a white tent pictogram and an arrow, in front of the audience."),
             ], "", "In the building", "From the street to the seats",
             ["Signs in the festival colours, each with a pictogram and an arrow: a tent for the Jazz Corner. Photos: Victor List."]),
            ("img", "mid", "right", "assets/img/raanana/billboard-street-2025.jpg", "A roadside billboard with the World Jazz Music lettering against a blue sky.",
             "In the city", "On the road into town",
             ["The billboards ran in the weeks before each edition, then the identity moved indoors, to the screens behind the stage."]),
            ("quote", "mid", "", [
                ("There's no one like you. Such a pleasure to work with, and the results are perfect. Hats off.", "Amit Friedman, artistic director, Raanana Jazz Festival"),
                ("The website is amazing, the best I've seen.", "Amit Friedman, on the festival website"),
                ("A huge thank you! An absolute champion, in every respect. How lucky we are to have you with us.", "Limor, Raanana Municipality"),
             ], "", "Kind words", "From the festival and the city", []),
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
        "credits": [
            ("Website, billboards, posters, stage screens, flags and wayfinding", "Studio Lavan"),
            ("Logo, lettering and illustration, 2025", "Dekel Hevroni"),
            ("Artistic director", "Amit Friedman"),
            ("Photographs", "Victor List (building and signs), Sagi (stage)"),
            ("Client", "Raanana Pais Music Center"),
        ],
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
            ("assets/img/asaro/website-screens.jpg", "Website", "The Asaro website on a laptop and a phone: the wordmark on kraft above the café's photograph."),
            ("assets/img/asaro/tees.jpg", "T-shirts", "T-shirts in white, black and tan with the wheat-A mark."),
            ("assets/img/asaro/sufganiyot-flyer.jpg", "Hanukkah flyer", "A cream flyer with a sugared doughnut and the word Sufganiyot."),
            ("assets/img/asaro/cappuccino.jpg", "Kraft and coffee", "A cappuccino on kraft paper printed with the Asaro name."),
            ("assets/img/asaro/hero-flour.jpg", "In the kitchen", "A baker's hands dusting flour over rounds of dough."),
        ],
        "stream": [
            ("img", "wide", "", "assets/img/asaro/website-screens.jpg", "The Asaro website on a laptop and a phone: the wordmark on kraft above the café's own photograph.",
             "The idea", "Keep everything that is theirs, the photos, the logo, the words, and give it a page as calm as their counter.",
             ["Asaro already had what most cafés pay for: good photographs and a loyal neighbourhood. The redesign keeps the café's own photos, logo, colours and wording.",
              "We rebuilt the site as one quiet page with the menu, the story and hiring, then added a dark version and a seasonal page for pre-ordering sufganiyot, with a printed flyer to match."]),
            ("facts", "wide", "", [("24", "of the café's own photographs, chosen from its library"), ("2", "versions of the site, light and dark"),
                                   ("1", "seasonal page for pre-ordering sufganiyot"), ("3", "T-shirt colours: white, black and tan")], "",
             "In numbers", "What we made", ["A website, a brand guide, T-shirts, and a Hanukkah flyer with its own order page."]),
            ("video", "wide", "", "assets/video/asaro-website.mp4", "The Asaro homepage loading: the wordmark settles on kraft, then the page scrolls onto the café's photograph.",
             "Website", "The homepage, as it opens",
             ["The wordmark settles on kraft, then the page opens onto the café's own photograph."]),
            ("row", "wide", "", [
                ("assets/img/asaro/tees.jpg", "T-shirts", "Six T-shirt mockups in white, black and tan with the wheat-A mark."),
                ("assets/img/asaro/sufganiyot-flyer.jpg", "Hanukkah flyer", "A cream flyer with a photograph of a sugared doughnut and the word Sufganiyot."),
             ], "", "Print", "Things to wear and to pin up",
             ["A wheat-A mark for staff and regulars, printed in white, black and tan. And a flyer for the counter, with a page to order sufganiyot from."]),
            ("palette", "wide", "", "", "", "Colour", "Kraft covers about three quarters of everything. Black is for words and buttons; cream only appears on black.",
             ["Choose a colour and the page takes it. Its code is copied for you."]),
            ("type", "wide", "", "", "", "Type", "Cormorant Garamond and Jost",
             ["Cormorant Garamond Bold for display, the logo's own typeface. Jost in Light, Regular and Medium for text and labels."]),
            ("img", "mid", "right", "assets/img/asaro/cappuccino.jpg", "A cappuccino with latte art on kraft paper printed with the Asaro name.",
             "Decision", "A colour from their own paper",
             ["The background is kraft, the colour of the café's own paper: one colour for about three quarters of the page, with black for words and buttons."]),
            ("img", "mid", "", "assets/img/asaro/flour-bw.jpg", "A black-and-white photograph of a hand sprinkling flour over a bowl.",
             "Decision", "Choosing the photographs",
             ["We went through the café's photo library and kept the best twenty-four, then let the strongest of them set the pace of the page."]),
            ("img", "wide", "", "assets/img/asaro/bakers.jpg", "Two bakers at work at a steel counter in the Asaro kitchen.",
             "The café", "In the kitchen", ["The café's own photograph, used large."]),
            ("img", "mid", "right", "assets/img/asaro/sufganiyot-rack.jpg", "Rows of filled and glazed doughnuts on a cooling rack.",
             "The café", "Sufganiyot", ["The week before Hanukkah."]),
            ("img", "wide", "", "assets/img/asaro/hero-flour.jpg", "A baker's hands dusting flour over rounds of dough on a wooden bench.",
             "The café", "Flour on the bench", ["The café's own photograph."]),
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
        "credits": [
            ("Website, brand guide, T-shirts, flyer and order page", "Studio Lavan"),
            ("Photography", "Asaro Bakery & Café"),
            ("Client", "Asaro Bakery & Café, Cambridge, Massachusetts"),
        ],
    },
    {
        "slug": "karov-iii",
        "num": "04",
        "name": "Karov III",
        "short": "Karov III",
        "category": "Culture, Film",
        "services": "Signage",
        "meta": ["Culture, Film", "Wayfinding signs, A3", "Teder, Beit Romano, Tel Aviv"],
        "description": "Signs for a free retrospective of Israeli cinema at Beit Romano: each room, what is on, and which way.",
        "reel": [
            ("assets/img/karov-iii/signs-overview.jpg", "Signs", "Five pink A3 signs side by side, each headed Karov III in Hebrew."),
            ("assets/img/karov-iii/sign-matmon-left.jpg", "Matmon", "A pink A3 sign for the Matmon room: three film times and an arrow pointing left."),
        ],
        "stream": [
            ("img", "wide", "", "assets/img/karov-iii/signs-overview.jpg", "Five pink A3 signs side by side: three for the Matmon room and two for the Pop-Up Room, with arrows pointing left, right or nowhere.",
             "The idea", "Name the room, then point",
             ["Karov III was a free retrospective of Israeli cinema at Beit Romano, 9 Jaffa Road, Tel Aviv, with Teder. Every room got an A3 sign in the event's pink.",
              "The room's name is the biggest thing on the sign. Under it, what is on and when. At the bottom, one arrow."]),
            ("facts", "wide", "", [("5", "A3 signs, made for print"), ("2", "rooms: Matmon and the Pop-Up Room"),
                                   ("3", "films on the Matmon schedule, from 14:00 to 23:00"), ("2", "colours: pink and dark grey")], "",
             "In numbers", "What we made", ["One sign for each room and each direction."]),
            ("row", "wide", "", [
                ("assets/img/karov-iii/sign-matmon-left.jpg", "Arrow left", "The Matmon sign with an arrow pointing left."),
                ("assets/img/karov-iii/sign-matmon-none.jpg", "No arrow", "The Matmon sign without an arrow."),
                ("assets/img/karov-iii/sign-matmon-right.jpg", "Arrow right", "The Matmon sign with an arrow pointing right."),
             ], "", "Matmon", "The screening room",
             ["Three films in a day, from 1976 to 2016, each with its time, title, director and year. The same sign in three versions, so the arrow always points the right way."]),
            ("row", "wide", "", [
                ("assets/img/karov-iii/sign-popup-room-left.jpg", "Arrow left", "The Pop-Up Room sign with an arrow pointing left."),
                ("assets/img/karov-iii/sign-popup-room-right.jpg", "Arrow right", "The Pop-Up Room sign with an arrow pointing right."),
             ], "", "Pop-Up Room", "An exhibition next door",
             ["Somsom, an exhibition about poster collecting and original culture. Its sign carries the exhibition's name where the other carries a schedule."]),
            ("palette", "wide", "", "", "", "Colour", "One pink, one dark grey",
             ["Choose a colour and the page takes it. Its code is copied for you."]),
        ],
        "palette": [
            ("Karov pink", "#F07EA2", "#363835", 88, "The whole sheet, edge to edge."),
            ("Dark grey", "#363835", "#F07EA2", 12, "Type, rules and arrows."),
        ],
        "fonts_css": "",
        "faces": [],
        "credits": [
            ("Signs", "Studio Lavan"),
            ("Client", "Teder"),
        ],
    },
    {
        "slug": "gig-posters",
        "num": "05",
        "name": "Gig Posters",
        "short": "Gig Posters",
        "category": "Music, Print",
        "services": "Posters, Social",
        "meta": ["Music, Print", "Gig posters for print, feed and story", "Jazz musicians, Tel Aviv clubs and the Raanana Pais Music Center"],
        "description": "Posters for jazz nights, tours and concerts, in English and Hebrew: Tel Aviv clubs, two tours, a balcony in Nataf and the Raanana Pais Music Center.",
        "reel": [
            ("assets/img/gig-posters/posters-side-by-side.jpg", "Two posters", "Two gig posters side by side: a navy poster for a quartet and a grey poster with an ink bird for a quintet."),
            ("assets/img/gig-posters/poster-ornithology-quartet.jpg", "Quartet", "A navy gig poster for the Itai Eliezri & Omri Bar Giora Quartet at Cafe Ornithology."),
            ("assets/img/gig-posters/poster-roni-eytan-blue.jpg", "Quintet", "The Roni Eytan Quintet poster on blue, with an ink bird."),
        ],
        "stream": [
            ("img", "wide", "", "assets/img/gig-posters/posters-side-by-side.jpg", "Two gig posters side by side: a navy poster for the Itai Eliezri & Omri Bar Giora Quartet, and a grey poster with an ink bird for the Roni Eytan Quintet.",
             "The idea", "One night, one poster",
             ["Every poster starts from the night itself: the band's name first, then who plays, when and where.",
              "Most were made more than once, for print, for the feed and for the story."]),
            ("facts", "wide", "", [("13", "posters on this page"), ("3", "sizes: print, feed and story"),
                                   ("2", "languages, English and Hebrew"), ("2", "tours, every date on one poster")], "",
             "In numbers", "What we made", ["Clubs, tours, a balcony and a music centre."]),
            ("row", "wide", "", [
                ("assets/img/gig-posters/poster-ornithology-quartet.jpg", "Feed", "A navy poster: the quartet's name, the line-up and the date, with the players in faint line behind the type."),
                ("assets/img/gig-posters/poster-ornithology-quartet-story.jpg", "Story", "The same poster in a tall story format."),
             ], "", "Poster", "Itai Eliezri & Omri Bar Giora Quartet",
             ["Monday October 6th, 7:30 to 10:30 pm, with Matt Wilson on drums and Neta Raanan on tenor saxophone. Navy, with the players in faint line behind the type."]),
            ("range", "wide", "", [
                ("assets/img/gig-posters/quartet-layout-v1.jpg", "Version 1", "An early layout: the names in two lines, the word Quartet set at an angle in the corner."),
                ("assets/img/gig-posters/quartet-layout-v2.jpg", "Version 2", "A second layout of the same poster."),
                ("assets/img/gig-posters/quartet-layout-v3.jpg", "Version 3", "A third layout of the same poster."),
                ("assets/img/gig-posters/quartet-layout-v4.jpg", "Version 4", "A fourth layout, with Quartet running up the left edge."),
             ], "", "Decision", "Four layouts on the way",
             ["The same words in four arrangements before the final: where the word Quartet sits, and how big the names can go."]),
            ("range", "wide", "", [
                ("assets/img/gig-posters/poster-roni-eytan-grey.jpg", "Grey", "The Roni Eytan Quintet poster on grey: an ink bird, the line-up and the date."),
                ("assets/img/gig-posters/poster-roni-eytan-blue.jpg", "Blue", "The same poster on blue."),
                ("assets/img/gig-posters/poster-roni-eytan-yellow.jpg", "Yellow", "The same poster on yellow."),
                ("assets/img/gig-posters/poster-roni-eytan-green.jpg", "Green", "The same poster on green."),
             ], "", "Poster", "Roni Eytan Quintet",
             ["Ornithology, 30 July, 6:30 to 8:30. An ink bird, the five names, and four grounds to choose from: grey, blue, yellow and green."]),
            ("type", "wide", "", "", "", "Type", "Poppins",
             ["Poppins in Light and Regular, for the quintet's poster: the band's name in two weights, the rest in Light."]),
            ("range", "wide", "", [
                ("assets/img/gig-posters/alon-near-quartet-beit-haamudim.jpg", "Alon Near Quartet", "A brown poster for the Alon Near Quartet, Monday 24 June 2024, with a bass player in a suit below the line-up."),
                ("assets/img/gig-posters/roni-eytan-quartet.jpg", "Roni Eytan Quartet", "A square black-and-white poster: Roni Eytan playing harmonica, his name with EYTAN on an orange bar."),
                ("assets/img/gig-posters/alon-near-quintet.jpg", "Alon Near Quintet", "A black-and-white poster for the Alon Near Quintet: the bass player under a graffitied wall, 7 December 2024."),
             ], "", "Beit Haamudim", "Three nights on Rambam Street",
             ["Three bands at Beit Haamudim, 14 Rambam Street in Tel Aviv: the Alon Near Quartet on 24 June 2024, the Roni Eytan Quartet on 21 June 2024 and the Alon Near Quintet on 7 December 2024. Each poster gives both sets and the whole line-up."]),
            ("range", "wide", "", [
                ("assets/img/gig-posters/roni-eytan-june-tour-blue.jpg", "Roni Eytan, June Tour", "Roni Eytan in a blue circle above five tour dates in Haifa, Jerusalem and Tel Aviv."),
                ("assets/img/gig-posters/sirkis-red.jpg", "David Sirkis, in red", "A red poster in Hebrew for David Sirkis, December 2025, with a photograph of him and seven dates in a table."),
                ("assets/img/gig-posters/sirkis-purple.jpg", "David Sirkis, in purple", "The same tour poster on black, with a drummer lit in purple."),
             ], "", "Tours", "Every date on one poster",
             ["Two tours, each on a single poster. Roni Eytan's June tour: five nights in Haifa, Jerusalem and Tel Aviv. David Sirkis in December 2025: seven concerts and masterclasses between 4 and 9 December, in Hebrew, in red and in purple."]),
            ("range", "wide", "", [
                ("assets/img/gig-posters/itai-eliezri-trio.jpg", "Itai Eliezri Trio, No Work Allowed", "A poster for the Itai Eliezri Trio, No Work Allowed: a player with his bass in front of a passing train, in teal light."),
                ("assets/img/gig-posters/balcony-show-nataf.jpg", "Original music, a balcony show", "A pink and grey poster in Hebrew for a balcony show of original music in Nataf: four players in four square photographs, 26 August at 19:30."),
             ], "", "Poster", "Itai Eliezri, twice more",
             ["A trio night called No Work Allowed, with Neta Raanan on saxophone. And a balcony show of original music in Nataf, with Itai Eliezri and Omri Bar Giora again: four players, four squares, one date in big letters."]),
            ("range", "wide", "", [
                ("assets/img/gig-posters/raanana-big-band-zamir.jpg", "Raanana Big Band with Daniel Zamir", "A navy poster in Hebrew: saxophonist Daniel Zamir in white holding his saxophone, above the young players of the Raanana Big Band."),
                ("assets/img/gig-posters/raanana-hine-hine.jpg", "Hine Hine, a tribute to Matti Caspi", "A cream poster in Hebrew for Hine Hine, a tribute show to Matti Caspi, with his portrait in profile and handwritten lyrics behind."),
                ("assets/img/gig-posters/raanana-matan-vardi.jpg", "Matan Vardi Quartet, album launch", "A dark poster in Hebrew and gold for the Matan Vardi Quartet's album launch: the four players in sepia photographs."),
             ], "", "Raanana Pais Music Center", "All year at the music centre",
             ["The same music centre as the Raanana Jazz Festival, the rest of the year: the Raanana Big Band hosting saxophonist Daniel Zamir, Hine Hine, a tribute show to Matti Caspi, and the album launch of the Matan Vardi Quartet. In Hebrew, each made for print and for the phone."]),
            ("range", "wide", "", [
                ("assets/img/gig-posters/raanana-big-band-zamir-story.jpg", "Story", "The Raanana Big Band poster in a tall story format."),
                ("assets/img/gig-posters/raanana-hine-hine-schools.jpg", "The school mornings", "A second Hine Hine poster, listing the performances for schools on 23 and 24 June."),
                ("assets/img/gig-posters/raanana-matan-vardi-story.jpg", "Story", "The Matan Vardi Quartet poster in a tall story format."),
             ], "", "For the phone", "Taller, and one more",
             ["The same posters in story size. Hine Hine had a second poster of its own, for the performances for schools on 23 and 24 June."]),
        ],
        "palette": [],
        "fonts_css": "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400&display=swap",
        "faces": [
            ("Poppins", "'Poppins', sans-serif", 400, "Roni Eytan Quintet", False, "Aa Bb Cc Dd Ee Ff Gg 0123456789 &", "Light and Regular"),
        ],
        "credits": [
            ("Posters", "Studio Lavan"),
            ("For", "The musicians, Cafe Ornithology, Beit Haamudim and the Raanana Pais Music Center"),
            ("Photo of Daniel Zamir", "Ilya Melnikov"),
        ],
    },
    {
        "slug": "musician-websites",
        "num": "06",
        "name": "Websites for Musicians",
        "short": "Websites for Musicians",
        "category": "Music, Web",
        "services": "Website, Brand",
        "meta": ["Music, Web", "Websites, Logos", "Amit Friedman, Alon Near and Gil Livni"],
        "description": "Websites for three jazz musicians, a saxophonist, a bass player and a guitarist, each with its own logo and its own look.",
        "reel": [
            ("assets/img/musician-websites/amit-1.jpg", "Amit Friedman", "The home page of Amit Friedman's website: his name in blue over a black-and-white photograph of him with his saxophone."),
            ("assets/img/musician-websites/alon-1.jpg", "Alon Near", "The home page of Alon Near's website: his name in thin white letters beside a black-and-white photograph of him with his double bass."),
            ("assets/img/musician-websites/gil-1.jpg", "Gil Livni", "The home page of Gil Livni's website: his name in amber beside a drawn guitar, and his portrait on dark brown."),
        ],
        "stream": [
            ("frame", "wide", "", "assets/img/musician-websites/amit-1.jpg", "The home page of Amit Friedman's website: his name in blue with a small saxophone in the logo, over a black-and-white photograph of him playing.",
             "The idea", "Three players, three voices",
             ["A musician's website should look like the music, so each one starts from the player: a blue logo with a saxophone in it, a thin name in black and white, an amber guitar.",
              "Every site has the same jobs to do: who they are, where they play next, what to listen to, and how to book them."]),
            ("row", "wide", "", [
                ("assets/img/musician-websites/amit-2.jpg", "Biography", "The biography page, in blue and black, beside a photograph of Amit Friedman playing on stage."),
                ("assets/img/musician-websites/amit-3.jpg", "Shows", "Upcoming shows: dates, places and ticket buttons in a dark list under a concert hall photograph."),
                ("assets/img/musician-websites/amit-4.jpg", "Contact", "The contact page: Get in Touch, a short form, and a photograph of him laughing with his saxophone."),
             ], "", "Saxophone", "Amit Friedman",
             ["A black site with his name in blue and a small saxophone in the logo: biography, shows, press, videos, music and photos. <a class=\"u\" href=\"https://www.amitfriedman.com\" rel=\"noopener\">amitfriedman.com</a>"]),
            ("row", "wide", "", [
                ("assets/img/musician-websites/alon-1.jpg", "Home", "The home page: Alon Near in thin white letters, his double bass, and links to his music."),
                ("assets/img/musician-websites/alon-3.jpg", "Biography", "The biography page, opening on a close black-and-white portrait with his hand on the strings."),
                ("assets/img/musician-websites/alon-5.jpg", "Lessons", "A page for booking a bass lesson, with a short form beside a photograph of him playing."),
             ], "", "Bass", "Alon Near",
             ["Black and white, his name set thin over the photographs, and a page for booking lessons on bass guitar and upright bass. <a class=\"u\" href=\"https://www.alonnear.com\" rel=\"noopener\">alonnear.com</a>"]),
            ("row", "wide", "", [
                ("assets/img/musician-websites/gil-1.jpg", "Home", "The home page: Gil Livni in amber beside a drawn guitar, his portrait on dark brown."),
                ("assets/img/musician-websites/gil-3.jpg", "Music", "The music page, opening on the cover of his album Past Bedtime: three players in a blue room."),
                ("assets/img/musician-websites/gil-2.jpg", "About", "The about page: a short biography in amber and white beside a black-and-white photograph of him playing."),
             ], "", "Guitar", "Gil Livni",
             ["Warm and dark, with his name in amber beside a drawn guitar. The music page opens on his album, Past Bedtime. <a class=\"u\" href=\"https://www.gillivni.com\" rel=\"noopener\">gillivni.com</a>"]),
        ],
        "palette": [],
        "fonts_css": "",
        "faces": [],
        "credits": [
            ("Websites and logos", "Studio Lavan"),
            ("For", "Amit Friedman, Alon Near and Gil Livni"),
        ],
    },
    {
        "slug": "apps",
        "num": "07",
        "name": "FairTips & Pact",
        "short": "FairTips & Pact",
        "category": "Product, Mobile",
        "services": "App design, Interface design",
        "meta": ["Product, Mobile", "App design, Interface, Front end", "Restaurant teams, and two people keeping each other going"],
        "description": "Two phone apps we designed and built: FairTips splits a shift's tips by the hours each person worked, and Pact keeps two people going, one day at a time.",
        "reel": [
            ("assets/img/apps/apps-screens.jpg", "Four screens", "Four phone screens side by side: the FairTips start screen and its tip split, then Pact's Today and History."),
            ("assets/img/apps/fairtips-split.jpg", "Tip distribution", "FairTips: $500 split between Dan, Ben and Leah by their hours, with a pie chart in sage and sand."),
            ("assets/img/apps/pact-today.jpg", "Today", "Pact's Today screen: a toggle between the two partners, a mood to choose and five things to do."),
        ],
        "stream": [
            ("img", "wide", "", "assets/img/apps/apps-screens.jpg", "Four phone screens side by side on warm grey: FairTips, Take Care Of Your Staff, and its tip distribution; Pact's Today and History.",
             "The idea", "One question, asked every day",
             ["Each app answers something people ask daily. FairTips: how much does everyone get tonight? Pact: did we both do what we said we would?",
              "We designed the flow and the screens, then built them."]),
            ("range", "wide", "", [
                ("assets/img/apps/fairtips-start.jpg", "Start", "The FairTips start screen: the name and Take Care Of Your Staff above a smiling waitress in an apron, and a button, Enter New Shift."),
                ("assets/img/apps/fairtips-total.jpg", "Shift's done", "Shift's done! How much did we make this time? One box for the total, and a next button."),
                ("assets/img/apps/fairtips-split.jpg", "Tip distribution", "The total of $500 split by hours: Dan and Leah $205.88 each for seven hours, Ben $88.24 for three, with a pie chart."),
             ], "", "FairTips", "Tips, split by the hour",
             ["At the end of a shift a team wants to split the tips by the hours each person worked, not just evenly, and usually with everyone watching. So the app asks one thing at a time: how much came in, who worked and for how long. Then it shows each share, in money and as a chart.",
              "Sand and sage, with a warm photograph on the first screen: Take Care Of Your Staff."]),
            ("facts", "wide", "", [("$500", "in tips at the end of the shift"), ("17", "hours between three people"),
                                   ("$205.88", "each, for seven hours"), ("$88.24", "for three hours")], "",
             "FairTips", "One shift, worked out", ["The example in the screens above, shared by the hour."]),
            ("range", "wide", "", [
                ("assets/img/apps/fairtips-add-worker.jpg", "Add a worker", "Add Worker: a name, the hours worked, and the team so far, Dan, Ben and Leah."),
                ("assets/img/apps/fairtips-new-shift.jpg", "New shift, on one screen", "New Shift on a single screen: $480 in tips, Maya eight hours and Omer four, a split bar in sage and orange, $320 and $160, and Save Shift."),
             ], "", "FairTips", "From three screens to one",
             ["In the first version each step has a screen of its own. The newer New Shift screen holds it all: the total, the team and the split. $480 between Maya, eight hours, and Omer, four, comes to $320 and $160."]),
            ("range", "wide", "", [
                ("assets/img/apps/pact-today.jpg", "Today", "Pact's Today screen: the date, a toggle between the two partners, How are you today? with Focused, Driven, Calm and Low energy, and five things to do."),
                ("assets/img/apps/pact-history.jpg", "History", "History: average completion, 17%, and a list of recent days, each with its score out of five."),
             ], "", "Pact", "Two people, one day at a time",
             ["Pact is for two people who keep each other going. Each day you choose how you feel, set five things to do and tick them off; your partner's day is one tap away. History keeps the record.",
              "Soft cream and blue, rounded cards, and a floating bar at the bottom for Today, History and Settings."]),
        ],
        "palette": [],
        "fonts_css": "",
        "faces": [],
        "credits": [
            ("Design and build", "Studio Lavan"),
            ("Apps", "FairTips and Pact"),
        ],
    },
    # --- Films. Copy follows Arnon's PORTFOLIO_CONTENT_HANDOFF.md; keep roles and disclaimers as recorded there.
    # The films live in assets/film/, so this site does not depend on any other site.
    {
        "slug": "posters-in-motion",
        "num": "08",
        "name": "Posters in Motion",
        "short": "Posters in Motion",
        "category": "Music, Culture",
        "services": "Posters, Motion",
        "meta": ["Music, Culture", "Poster design, Motion design, Animation", "Concert posters for musicians and live performances"],
        "film": "posters-in-motion.mp4",
        "description": "A series of concert posters for musicians and live performances, designed and then set in motion.",
        "reel": [
            ("assets/img/posters-in-motion/poster.jpg", "Concert posters", "A pink concert poster: AYRIE in tall black letters above a photograph of the singer."),
        ],
        "stream": [
            ("film", "narrow", "", "assets/img/posters-in-motion/poster.jpg", "Posters in Motion, the full film.",
             "The film", "Concert posters for musicians and live performances, designed and then set in motion.", []),
            ("img", "narrow", "right", "assets/img/posters-in-motion/roni-eytan.jpg", "A black poster reading Roni Eytan, June Tour, with a list of tour dates in teal.",
             "Approach", "A rhythm for every artist",
             ["Keep the character of each poster while finding a distinct rhythm, reveal, and motion language for every artist."]),
            ("img", "narrow", "", "assets/img/posters-in-motion/alon-near-trio.jpg", "A black poster with a bass player in shadow and Alon Near Trio in yellow letters.",
             "Frames", "Alon Near Trio", []),
            ("img", "narrow", "right", "assets/img/posters-in-motion/alon-near-quartet.jpg", "A grey poster for Alon Near's Quartet: the line-up in script and a double bass player below.",
             "Frames", "Alon Near’s Quartet", []),
        ],
        "credits": [
            ("Poster design, motion design and animation", "Studio Lavan"),
            ("For", "Ayrie, Roni Eytan, Alon Near"),
        ],
    },
    {
        "slug": "4m",
        "num": "09",
        "name": "4M",
        "short": "4M",
        "category": "Capability Demonstration",
        "services": "Motion design, Video editing",
        "meta": ["Capability Demonstration", "Motion design, UI animation, video editing", "Live-fire range clearance"],
        "film": "4m.mp4",
        "description": "A capability demonstration for live-fire range clearance, showing how field robotics, thermal imaging, and mission software support a coordinated operation.",
        "reel": [
            ("assets/img/4m/poster.jpg", "Field robotics", "A robotic vehicle sweeping a field with a row of detector arms."),
        ],
        "stream": [
            ("film", "wide", "", "assets/img/4m/poster.jpg", "4M, the full film.",
             "The film", "A capability demonstration for live-fire range clearance, showing how field robotics, thermal imaging, and mission software support a coordinated operation.", []),
            ("img", "wide", "", "assets/img/4m/autonomo.jpg", "Mission software dividing a map into red, yellow and green sectors.",
             "Approach", "The interface as part of the story",
             ["Use the interface as part of the narrative, making the technology readable while the operation remains active and grounded."]),
            ("img", "mid", "right", "assets/img/4m/thermal-drone.jpg", "A drone over a field, with a thermal heat map laid over the ground.",
             "Frames", "Thermal imaging", []),
            ("img", "wide", "", "assets/img/4m/morocco.jpg", "An aerial view of a desert canyon, with the caption Morocco.",
             "Frames", "The scale of the problem", []),
        ],
        "credits": [
            ("Motion design, UI animation and video editing", "Studio Lavan"),
            ("Client", "4M"),
        ],
    },
    {
        "slug": "office-lights",
        "num": "10",
        "name": "Office Lights — New Studio Teaser",
        "short": "Office Lights",
        "category": "Architectural Teaser",
        "services": "Motion design, Editing",
        "meta": ["Architectural Teaser", "Motion design, editing, compositing", "For an architecture studio’s new offices"],
        "film": "office-lights.mp4",
        "description": "A short client teaser created ahead of the reveal of an architecture studio’s new offices.",
        "reel": [
            ("assets/img/office-lights/poster.jpg", "Teaser", "An empty white office with a grid of square lights on the far wall, lit to form letters."),
        ],
        "stream": [
            ("film", "narrow", "", "assets/img/office-lights/poster.jpg", "Office Lights, the full teaser.",
             "The teaser", "A short client teaser created ahead of the reveal of an architecture studio’s new offices.", []),
            ("img", "narrow", "right", "assets/img/office-lights/first-lights.jpg", "A few squares of the light grid glowing in the empty office.",
             "Approach", "The architecture as the visual system",
             ["Use a controlled lighting sequence to reveal the space without showing everything at once, turning the architecture itself into the visual system."]),
            ("img", "narrow", "", "assets/img/office-lights/spelling.jpg", "The light grid with a column of lit squares forming a letter.",
             "Frames", "The light grid", []),
            ("img", "narrow", "right", "assets/img/office-lights/soon.jpg", "The light grid with most of its squares lit to form letters.",
             "Frames", "Lit", []),
        ],
        "credits": [
            ("Motion design, editing and compositing", "Studio Lavan"),
            ("Client", "An architecture studio"),
        ],
    },
    {
        "slug": "peretz-schloss",
        "num": "11",
        "name": "Peretz Schloss Identity",
        "short": "Peretz Schloss",
        "category": "Motion Identity",
        "services": "Motion identity, Logo animation",
        "meta": ["Motion Identity", "Motion identity, logo animation, art direction", "Opening identity for an architecture studio"],
        "film": "peretz-schloss.mp4",
        "description": "A minimalist opening identity for an architecture studio, designed to reflect its precise visual language and restrained approach to form.",
        "reel": [
            ("assets/img/peretz-schloss/poster.jpg", "Opening identity", "A white line drawing of an office building on black, under the studio's wordmark."),
        ],
        "stream": [
            ("film", "narrow", "", "assets/img/peretz-schloss/poster.jpg", "The Peretz Schloss opening identity, the full animation.",
             "The film", "A minimalist opening identity for an architecture studio, designed to reflect its precise visual language and restrained approach to form.", []),
            ("img", "narrow", "right", "assets/img/peretz-schloss/wordmark.jpg", "The square mark opening up, with the wordmark sliding between its lines.",
             "Approach", "Architectural, calm and exact",
             ["Use proportion, negative space, and measured timing to create an introduction that feels architectural, calm, and exact."]),
            ("img", "narrow", "", "assets/img/peretz-schloss/mark.jpg", "The studio's square mark, drawn in white lines on black.",
             "Frames", "The mark", []),
            ("img", "narrow", "right", "assets/img/peretz-schloss/houses.jpg", "A white house shape turning on black, with the word Houses.",
             "Frames", "Houses", []),
        ],
        "credits": [
            ("Motion identity, logo animation and art direction", "Studio Lavan"),
            ("Client", "Peretz Schloss"),
        ],
    },
    {
        "slug": "adir-capital",
        "num": "12",
        "name": "Adir Capital",
        "short": "Adir Capital",
        "category": "Capability Film",
        "services": "Video editing",
        "meta": ["Capability Film", "Video editing", "For Adir Capital"],
        "film": "adir-capital.mp4",
        "description": "A capability film for Adir Capital, combining operational footage and interface imagery to present a connected defence-technology ecosystem.",
        "reel": [
            ("assets/img/adir-capital/poster.jpg", "The film", "A thermal-style view of a field camp and a vehicle, with interface rings."),
        ],
        "stream": [
            ("film", "wide", "", "assets/img/adir-capital/poster.jpg", "Adir Capital, the full film.",
             "The film", "A capability film for Adir Capital, combining operational footage and interface imagery to present a connected defence-technology ecosystem.", []),
            ("img", "wide", "", "assets/img/adir-capital/forest.jpg", "A small structure in a field at the edge of a forest, birds rising behind it.",
             "Approach", "Cinematic, and still clear",
             ["Create a cinematic progression without losing technical clarity, allowing scale, systems, and field use to build one credible story."]),
            ("img", "mid", "right", "assets/img/adir-capital/interface.jpg", "A surveillance interface with a grid of camera feeds beside a dim interior.",
             "Frames", "Systems", []),
            ("img", "wide", "", "assets/img/adir-capital/strike.jpg", "An explosion on the side of a tall apartment building.",
             "Frames", "Field use", []),
        ],
        "credits": [
            ("Video editing", "Studio Lavan"),
            ("Client", "Adir Capital"),
        ],
    },
    {
        "slug": "european-vacation",
        "num": "13",
        "name": "European Vacation",
        "short": "European Vacation",
        "category": "AI Environment Study",
        "services": "Generative AI, Art direction",
        "meta": ["AI Environment Study", "Art direction, environment design, generative AI, compositing", "Independent case study"],
        "credit": "Independent case study exploring environment-led AI character integration.",
        "film": "european-vacation.mp4",
        "description": "An environment-led AI case study built around a playful European summer. The world was designed first; characters were then generated to match its colour, perspective, and graphic language.",
        "reel": [
            ("assets/img/european-vacation/poster.jpg", "The film", "An illustrated couple dancing in a doorway that opens onto a sea balcony."),
        ],
        "stream": [
            ("film", "narrow", "", "assets/img/european-vacation/poster.jpg", "European Vacation, the full film.",
             "The film", "An environment-led AI case study built around a playful European summer. The world was designed first; characters were then generated to match its colour, perspective, and graphic language.", []),
            ("img", "narrow", "right", "assets/img/european-vacation/street.jpg", "An illustrated street of pink and yellow houses leading down to the sea.",
             "Approach", "The environment is the source of truth",
             ["Treat the environment as the source of truth, then match character design, lighting, perspective, and movement so every figure integrates seamlessly into the world."]),
            ("img", "narrow", "", "assets/img/european-vacation/airplane.jpg", "An illustrated plane flying between clouds on a turquoise sky.",
             "Frames", "Getting there", []),
        ],
        "credits": [
            ("Art direction, environment design, generative AI and compositing", "Studio Lavan"),
            ("Note", "Independent case study exploring environment-led AI character integration."),
        ],
    },
    {
        "slug": "motion-graphics",
        "num": "14",
        "name": "Motion Graphics",
        "short": "Motion Graphics",
        "category": "Motion Graphics",
        "services": "Motion design, Animation",
        "meta": ["Motion Graphics", "Motion design, animation", "Five short pieces in one film"],
        "film": "motion-graphics.mp4",
        "description": "Five short motion pieces in one film: Cereal & Milk, a bagel that turns out to be a beagle, Shape / Circle, a promo built from colour and shape, and a piece about a classic Casio watch.",
        "reel": [
            ("assets/img/motion-graphics/poster.jpg", "Five short pieces", "A hand-drawn milk carton pouring into an overflowing bowl of cereal."),
        ],
        "stream": [
            ("film", "narrow", "", "assets/img/motion-graphics/poster.jpg", "Motion Graphics, five short pieces in one film.",
             "The film", "Five short motion pieces in one film.", ["Cereal & Milk, a bagel, Shape / Circle, a promo and a classic Casio watch."]),
            ("img", "narrow", "right", "assets/img/motion-graphics/cereal.jpg", "Milk overflowing a bowl of cereal and running off the edge of a pink table.",
             "Cereal & Milk", "A breakfast ritual as a looping visual gag",
             ["Start with an ordinary action, then bend physics and timing until it becomes something strange, tactile, and satisfying."]),
            ("img", "narrow", "", "assets/img/motion-graphics/beagle.jpg", "A beagle curled up like a bagel, with a leaf of lettuce on top, on pink.",
             "Bagel", "What makes the perfect bagel? A beagle.", []),
            ("img", "narrow", "right", "assets/img/motion-graphics/shape-circle.jpg", "Two soft blue circles joined by a stretching blue shape.",
             "Shape / Circle", "One form, shifting",
             ["Volume, softness, and transformation through a single shifting geometric form."]),
            ("img", "narrow", "", "assets/img/motion-graphics/promo.jpg", "Large overlapping circles in yellow, blue, purple and red.",
             "Promo", "Colour and shape", []),
            ("img", "narrow", "right", "assets/img/motion-graphics/casio.jpg", "A silver Casio digital watch under the Casio logo, on pale grey.",
             "Casio", "Restraint, like the watch",
             ["Precise typography, quiet pacing, and transitions that reflect the functional design of the product."]),
        ],
        "credits": [
            ("Motion design and animation", "Studio Lavan"),
            ("Note", "The Casio piece is not affiliated with or commissioned by Casio."),
        ],
    },
]

# What the two of them say on each project page. "open": Arnon's line, then Lior's, under the first picture.
# The numbers are chapters (positions in "stream"): who speaks there, and the line. Keep them short, as you would say them.
TALK = {
    "tel-aviv-jazz": {"open": ("Dekel drew one poster.", "Our part was everything after it."),
        2: ("L", "We didn't crop it. We rebuilt it for every format."), 4: ("A", "Fourteen times wider than it is tall."),
        9: ("L", "Five backdrops. Pick one."), 11: ("A", "Six stages, so a lot of arrows.")},
    "raanana-jazz": {"open": ("Dekel drew the lettering.", "We built the festival around it. Twice."),
        2: ("L", "Posters, billboards, a website, signs. One family."), 3: ("A", "That's our screen, behind the band."),
        7: ("L", "A bass, a cymbal, a horn, a keyboard. Now mix."), 9: ("A", "You met it on the road first.")},
    "asaro": {"open": ("They already had the photos and the words.", "So we gave them a calm page."),
        3: ("L", "One to wear, one to pin up."), 6: ("A", "The background is the colour of their paper."), 9: ("A", "I'm only here for the sufganiyot.")},
    "karov-iii": {"open": ("Name the room.", "Then point."),
        2: ("A", "Same sign, three arrows."), 3: ("L", "And next door, an exhibition about collecting posters.")},
    "gig-posters": {"open": ("One night.", "One poster."),
        3: ("L", "Four tries before the final."), 4: ("A", "Same bird, four colours."), 7: ("L", "A whole tour on one poster."), 10: ("A", "And a tall one for your phone.")},
    "musician-websites": {"open": ("Three players.", "Three voices."),
        1: ("A", "A saxophonist, so there's a saxophone in the logo."), 2: ("L", "This one is thin, black and white."), 3: ("A", "And this one is warm.")},
    "apps": {"open": ("How much does everyone get tonight?", "Did we both do what we said we would?"),
        1: ("A", "Tips, split by the hours you worked."), 3: ("L", "Three screens became one."), 4: ("L", "Pact is for two. One day at a time.")},
    "posters-in-motion": {"open": ("First we design the poster.", "Then we make it move."), 1: ("L", "Every artist gets their own rhythm.")},
    "4m": {"open": ("Robotics, thermal imaging, software.", "One film to explain it."), 1: ("A", "The interface tells part of the story.")},
    "office-lights": {"open": ("We couldn't show the offices yet.", "So we showed the lights."), 1: ("A", "The architecture does the work.")},
    "peretz-schloss": {"open": ("An opening for an architecture studio.", "Calm, exact, nothing extra."), 1: ("L", "The empty space counts too.")},
    "adir-capital": {"open": ("Field footage and interfaces.", "One connected story."), 1: ("L", "Cinematic, and you can still follow it.")},
    "european-vacation": {"open": ("We designed the world first.", "Then the people moved in."), 1: ("L", "Same light, same colours, same perspective.")},
    "motion-graphics": {"open": ("Five short pieces in one film.", "One of them is a beagle."), 1: ("A", "Breakfast, on a loop."), 5: ("L", "A quiet watch gets a quiet film.")},
}

ABOUT = [
    "Studio Lavan is a two-person design studio, Lior and Arnon. Lavan, <span class=\"he\" lang=\"he\">לבן</span>, is Hebrew for white: every project starts on a white page, and the colour comes from the work.",
    "We make identities, websites, apps and motion for festivals, venues, cafés and musicians, and we build what we design. One idea, carried to every size it has to live at: a billboard, a balcony screen, a phone.",
    "We stay small on purpose. The people who draw the work are the people you talk to.",
]
MAKE = ["Identities", "Websites", "Apps", "Motion", "Posters and print", "Signage and wayfinding", "Social"]


# The homepage: the people on a white page, then the work.
HOME_WHITE = "Every project starts on a white page."
HOME_INTRO = "Studio Lavan is Lior and Arnon. We make identities, websites, apps and motion for festivals, venues, cafés and musicians."
# The work, in order. Each project's first picture stands in the middle under its name; its others stand small at its sides.
HOME_ORDER = ["tel-aviv-jazz", "posters-in-motion", "raanana-jazz", "motion-graphics", "asaro", "european-vacation",
              "gig-posters", "4m", "musician-websites", "office-lights", "karov-iii", "adir-capital", "apps", "peretz-schloss"]

# What we do: name, a line about it, the project it links to, its picture (and film loop), the card's colour and its ink.
# The colours come from the projects shown.
SERVICES = [
    ("Identities", "A mark, colours and type that hold together on a flyer, a T-shirt and a website.", "asaro", "assets/img/asaro/cappuccino.jpg", "", "#c59a66", "#141414"),
    ("Websites", "Designed and built by the same two people, so what you approve is what goes live.", "tel-aviv-jazz", "assets/img/tlv/website.jpg", "", "#3a1b13", "#ffffff"),
    ("Apps", "Screens for real moments, like splitting the tips at the end of a shift.", "apps", "assets/img/apps/fairtips-start.jpg", "", "#4f6b5a", "#ffffff"),
    ("Motion", "Short films, posters that move and logos that open.", "posters-in-motion", "assets/img/posters-in-motion/poster.jpg", "posters-in-motion.mp4", "#ef8fcb", "#141414"),
    ("Posters and print", "From a club gig to a billboard, made to be read from across the street.", "raanana-jazz", "assets/img/raanana/billboard-street-2025.jpg", "", "#8fc4ea", "#141414"),
    ("Signage", "Signs that get people to the right stage, at night and in two languages.", "tel-aviv-jazz", "assets/img/tlv/sign-main.jpg", "", "#ffd92e", "#141414"),
]
# Who we worked with: their own logos in one ink, the line under each, the project it links to (empty: no project page yet), and its height on the page in px.
CLIENTS = [
    ("tel-aviv-jazz.png", "Tel Aviv-Jaffa Jazz Festival", "tel-aviv-jazz", 116),
    ("teder.png", "Teder", "karov-iii", 100),
    ("asaro.svg", "Asaro Bakery & Café", "asaro", 72),
    ("plasan.png", "Plasan", "", 52),
    ("tel-aviv-yafo.png", "Tel Aviv-Yafo Municipality", "tel-aviv-jazz", 104),
    ("raanana-jazz.png", "Raanana Jazz Festival", "raanana-jazz", 100),
    ("amit-friedman.png", "Amit Friedman", "musician-websites", 80),
    ("raanana-city.png", "Raanana Municipality", "raanana-jazz", 120),
    ("mindwayz.svg", "Mindwayz", "", 46),
    ("muza.png", "Muza", "", 88),
    ("peretz-schloss.png", "Peretz Schloss", "peretz-schloss", 78),
    ("gil-livni.png", "Gil Livni", "musician-websites", 88),
    ("raanana-music-center.png", "Raanana Pais Music Center", "raanana-jazz", 84),
    ("alon-near.png", "Alon Near", "musician-websites", 44),
]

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
<link rel="stylesheet" href="{root}{asset('css/site.css')}">
<script>(function(d){{d.classList.add('js');var m=!matchMedia('(prefers-reduced-motion: reduce)').matches;try{{var w=new URLSearchParams(location.search).get('motion');if(w!==null)sessionStorage.setItem('lavan-motion',w==='off'?'off':'on');m=m||sessionStorage.getItem('lavan-motion')==='on'}}catch(e){{}}if(m)d.classList.add('moves');var q=new URLSearchParams(location.search).get('glow'),g=q!==null&&q!=='off'?String(Date.now()):null;try{{var s=sessionStorage;if(q==='off')s.removeItem('lavan-glow');else if(g&&!s.getItem('lavan-glow'))s.setItem('lavan-glow',g);g=s.getItem('lavan-glow')}}catch(e){{}}if(g){{d.classList.add('glow');d.style.setProperty('--glow-t',-((Date.now()-g)%6000)/1000+'s')}}addEventListener('pagereveal',function(e){{if(e.viewTransition)d.classList.add('vt')}})}})(document.documentElement)</script>
<script src="{root}{asset('js/site.js')}" defer></script>{analytics}
</head>
<body class="{body_class}">
<a class="skip" href="#main">Skip to content</a>
"""


def wordmark(root, small=False):
    letters = "".join(f'<span style="--i:{i}" data-l="{ch}">{ch}</span>' for i, ch in enumerate("LAVAN"))
    cls = "wordmark small" if small else "wordmark"
    return f'<a class="{cls}" href="{root or "./"}" aria-label="Studio Lavan, home"><span class="name" aria-hidden="true">{letters}</span><span class="he" lang="he" aria-hidden="true">לבן</span></a>\n'


def chrome(root, current):
    on = ' class="is-current"'
    about = f'<a href="{root}about/"{on if current == "about" else ""}>About</a>'
    contact = f'<a href="{root}contact/"{on if current == "contact" else ""}>Contact</a>'
    # the two of them, and what time it is where each one is
    clocks = '<span class="clocks">' + "".join(
        f'<span class="clock"><img src="{root}assets/img/clock/{who}.svg" width="{w}" height="{h}" alt="{who.title()}">{place} <time data-clock="{zone}"></time></span>'
        for who, place, zone, w, h in [("arnon", "TLV", "Asia/Jerusalem", 90, 92), ("lior", "Boston", "America/New_York", 184, 168)]) + "</span>"
    # filled in by site.js from Spotify; hidden until there is something to show
    now = (f'\n  <a class="now" data-now="{NOW_URL}" href="https://open.spotify.com/" target="_blank" rel="noopener" hidden>'
           f'<span class="now-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>'
           f'<span class="now-what">Listening to</span><span class="now-track"></span></a>') if NOW_URL else ""
    return f"""<nav class="chrome" aria-label="Main">
  {clocks}
  {about}
  {contact}{now}
</nav>
"""


def mail():
    """The studio's address, large, with a button that copies it for anyone whose computer has no mail program set up."""
    return (f'<a class="mail" href="mailto:{EMAIL}" data-umami-event="Contact email">{EMAIL}</a>\n'
            f'    <p><button class="copy u" type="button" data-copy="{EMAIL}">Copy address</button></p>')


def home():
    root = ""
    by_slug = {p["slug"]: p for p in PROJECTS}
    assert sorted(HOME_ORDER) == sorted(by_slug), "HOME_ORDER must hold every project once"

    arrow = '<svg class="arrow" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M14 26 26 14M16 14H26V24"/></svg>'

    def loop(name):
        return f'<video src="assets/video/home/{name}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>' if name else ""

    services = ""
    for n, (name, line, slug, src, film_, colour, ink) in enumerate(SERVICES, 1):
        small = scaled(src, "home", 1600, 3)
        w, h = size(small)
        services += (f'\n      <li><a class="do rise" href="work/{slug}/" style="--c:{colour};--c-ink:{ink}">'
                     f'<span class="do-num" aria-hidden="true">{n}</span><strong class="do-name">{name}</strong><span class="do-line">{line}</span>'
                     f'<span class="do-go">See {esc(by_slug[slug]["short"])} {arrow}</span>'
                     f'<span class="do-pic" style="--ar:{w / h:.4f}"><img src="{small}" width="{w}" height="{h}" alt="" loading="lazy" decoding="async">{loop(film_)}</span></a></li>')

    clients = ""
    for f, name, slug, high in CLIENTS:
        src = "assets/img/clients/" + f
        w, h = {"asaro.svg": (1000, 298), "mindwayz.svg": (1210, 253)}.get(f) or size(src)
        tag, href = ("a", f' href="work/{slug}/"') if slug else ("div", "")
        clients += (f'<li><{tag} class="client"{href}><img src="{src}" width="{w}" height="{h}" style="--h:{high}px" alt="" decoding="async">'
                    f'<span>{esc(name)}</span></{tag}></li>')

    # the work in two columns; on a phone the columns dissolve and --o puts the projects back in order
    # each project goes to the column that is shorter so far, so both end at about the same place
    cols, tall = ["", ""], [0, 0.35]
    for i, s in enumerate(HOME_ORDER):
        p = by_slug[s]
        src, _, alt = p["reel"][0]
        small, big = thumb(src), scaled(src, "home", 1600, 3)
        (sw, _), (bw, bh) = size(small), size(big)
        c = 0 if tall[0] <= tall[1] else 1
        ar = bw / bh
        tall[c] += (0.72 if ar < 0.72 else 1) / ar + 0.34
        cols[c] += (f'\n      <a class="k-item rise{" is-tall" if bw / bh < 0.72 else ""}" id="{s}" href="work/{s}/" style="--o:{i}">'
                        f'<span class="k-pic" style="--ar:{bw / bh:.4f}"><img src="{big}" srcset="{small} {sw}w, {big} {bw}w" sizes="(max-width: 760px) 92vw, 46vw" '
                        f'width="{bw}" height="{bh}" alt="{esc(alt)}" loading="lazy" decoding="async">{loop(p.get("film"))}</span>'
                        f'<strong class="k-name">{esc(p["short"])}</strong><span class="k-cap">{esc(p["services"])}</span></a>')
    works = "".join(f'\n    <div class="k-col">{c}\n    </div>' for c in cols)
    face = lambda who, w, h: f'<img src="assets/img/clock/{who}.svg" width="{w}" height="{h}" alt="">'
    body = f"""{wordmark(root)}{chrome(root, "home")}
<main id="main">
  <section class="people">
    <div class="hero" data-hero-animation></div>
    <script src="{asset('js/hero-animation.js')}" defer></script>
    <div class="people-text">
      <h1>{HOME_WHITE}</h1>
      <p>{HOME_INTRO}</p>
    </div>
  </section>
  <section class="part" id="what-we-do" aria-labelledby="do-title">
    <h2 class="part-title rise" id="do-title">What we do</h2>
    <p class="part-text rise">{ABOUT[1]}</p>
    <ol class="dos">{services}
    </ol>
  </section>
  <section class="with" aria-labelledby="with-title">
    <h2 class="part-title rise" id="with-title">Who we worked with</h2>
    <ul>{clients}</ul>
  </section>
  <section class="part" id="work" aria-labelledby="work-title">
    <h2 class="part-title rise" id="work-title">Selected work</h2>
    <div class="works">{works}
    </div>
  </section>
  <section class="part" aria-labelledby="why-title">
    <h2 class="part-title rise" id="why-title">Why us</h2>
    <ul class="whys">
      <li class="rise"><span class="why-faces">{face("arnon", 90, 92)}{face("lior", 184, 168)}</span><strong>2 people</strong><span>The ones who draw the work are the ones you talk to.</span></li>
      <li class="rise"><strong>2 cities</strong><span>Arnon is in Tel Aviv, Lior is in Boston.</span></li>
      <li class="rise"><strong>{len(PROJECTS)} projects</strong><span>On this page, from a bakery flyer to a city festival.</span></li>
      <li class="rise"><strong>1 idea</strong><span>Carried to every size it has to live at: a billboard, a balcony screen, a phone.</span></li>
      <li class="rise"><strong>0 handovers</strong><span>We build what we design.</span></li>
    </ul>
  </section>
</main>
<footer class="contact">
  <div data-scene="lior-plane"></div>
  <script src="{asset('js/lior-plane.js')}" defer></script>
  <div class="contact-text">
    <h2 class="ask">Have something to make?</h2>
    <p>Tell us what it is and when you need it.</p>
    {mail()}
  </div>
  <p class="legal">© {YEAR} Studio Lavan</p>
</footer>
</body>
</html>
"""
    html = head(root, "Studio Lavan", "Studio Lavan is Lior and Arnon: identities, websites, apps and motion for festivals, venues, cafés and musicians.", "home") + body
    save(SITE / "index.html", html)


def about():
    root = "../"
    copy = "".join(f'<p style="--n:{k}">{t}</p>' for k, t in enumerate(ABOUT))
    make = "".join(f"<li>{m}</li>" for m in MAKE)
    privacy = ('<p class="mute privacy">This site counts visits without cookies and stores nothing that identifies you.</p>'
               if UMAMI_ID else "")
    body = f"""{wordmark(root, small=True)}{chrome(root, "about")}
<main id="main" class="about-page">
  <h1 class="sr-only">About Studio Lavan</h1>
  <div data-scene="me-front"></div>
  <script src="{root}{asset('js/me-front.js')}" defer></script>
  <div class="about-copy">{copy}</div>
  <div class="about-cols" style="--n:3">
    <h2>What we make</h2>
    <ul>{make}</ul>
    <p><a class="u" href="{root}contact/">Contact</a></p>
    {privacy}
  </div>
  <p class="legal">© {YEAR} Studio Lavan</p>
</main>
</body>
</html>
"""
    out = SITE / "about" / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    save(out, head(root, "About — Studio Lavan", ABOUT[0].split("<span")[0], "about") + body)


def contact():
    root = "../"
    body = f"""{wordmark(root, small=True)}{chrome(root, "contact")}
<main id="main" class="contact">
  <h1 class="sr-only">Contact Studio Lavan</h1>
  <div data-scene="lior-plane"></div>
  <script src="{root}{asset('js/lior-plane.js')}" defer></script>
  <div class="contact-text">
    <p>{ABOUT[2]}</p>
    {mail()}
  </div>
  <p class="legal">© {YEAR} Studio Lavan</p>
</main>
</body>
</html>
"""
    out = SITE / "contact" / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    save(out, head(root, "Contact — Studio Lavan", f"Write to Lior and Arnon at {EMAIL}.", "contact-page") + body)


def person(who):
    return f'<div class="person" data-person="{"arnon" if who == "A" else "lior"}" aria-hidden="true"></div>'


def bubble(who, line):
    """A speech bubble: real text, with a drawn tail."""
    tail = '<svg class="tail" viewBox="0 0 40 30" aria-hidden="true"><path d="M40,3 L3,22 L40,24"/></svg>'
    return f'<p class="bubble by-{"arnon" if who == "A" else "lior"}"><span class="sr-only">{"Arnon" if who == "A" else "Lior"}: </span>{line}{tail}</p>'


def talk(who, line):
    return f'<div class="talk from-{"arnon" if who == "A" else "lior"}">{person(who)}{bubble(who, line)}</div>'


def ratio(rel):
    w, h = size(rel)
    return w / h


def browser(inner, ar):
    """The drawn browser window from the hero, for websites."""
    return f'<div class="s-pic s-browser" style="--ar:{ar:.4f}"><span class="b-bar" aria-hidden="true"><i></i><i></i><i></i></span>{inner}</div>'


def case(i):
    """A project page: the homepage's own layout (big name, one large picture, small ones at the sides), then the two of
    them telling the story between the pictures. What they say is in TALK."""
    p = PROJECTS[i]
    nxt = PROJECTS[(i + 1) % len(PROJECTS)]
    root = "../../"
    says = TALK[p["slug"]]
    kind0, _, _, src0, alt0, _, _, paras0 = p["stream"][0]

    # the opening: like the project's place on the homepage
    ar = ratio(src0)
    w = min(38 * ar ** 0.5, 62)
    if kind0 == "film":
        lead = film(root, "assets/film/" + p["film"], src0, alt0)
    else:
        big = scaled(src0, "home", 1600, 3)
        lead = img(root, big, esc(alt0), lazy=False)
    sides = ""
    more = [(s_, a_) for s_, _, a_ in p["reel"][1:]] if kind0 != "film" else []
    for k in (0, 1):
        if more[k::2]:
            sides += '\n    <div class="w-side">' + "".join(
                f'<div class="w-pic" style="--ar:{ratio(s_):.4f};--w:{14 * ratio(s_) ** 0.5:.1f}">{img(root, thumb(s_), esc(a_))}</div>' for s_, a_ in more[k::2]) + '</div>'
    links = ""
    if p.get("site"):
        links += f'<a href="{p["site"][1]}" rel="noopener" data-umami-event="Live website" data-umami-event-project="{p["short"]}">{p["site"][0]}</a>'
    if p.get("archive"):
        links += f'<a href="{root}{p["archive"][1]}" data-umami-event="Archived website" data-umami-event-project="{p["short"]}">{p["archive"][0]}</a>'
    text = "".join(f"<p>{t}</p>" for t in (paras0 or [p["description"]]))

    # small stills that only have a name share one row
    chapters = []
    for n, item in enumerate(p["stream"][1:], 1):
        if item[0] == "img" and item[5] == "Frames" and not item[7]:
            if chapters and chapters[-1][1][5] == "Frames":
                chapters[-1][1][3].append((item[3], item[6], item[4]))
            else:
                chapters.append((n, ("row", "wide", "", [(item[3], item[6], item[4])], "", "Frames", "", [])))
        else:
            chapters.append((n, item))

    items = ""
    for n, (kind, sz, side, src, alt, label, title, paras) in chapters:
        long = " is-long" if len(title) > 56 else ""
        c = (f'<h2 class="s-title{long}">{title}</h2>' if title else "") + (f'<div class="s-text">{"".join(f"<p>{t}</p>" for t in paras)}</div>' if paras else "")
        voice = talk(*says[n]) if n in says else ""
        cls, media = "s-item", ""
        if kind in ("img", "frame", "video"):
            pic = src.rsplit(".", 1)[0] + ".jpg" if kind == "video" else src
            ar = ratio(pic)
            inner = video(root, src, alt) if kind == "video" else img(root, src, alt)
            media = browser(inner, ar) if kind == "frame" or label == "Website" else f'<div class="s-pic" style="--ar:{ar:.4f}">{inner}</div>'
            if voice:
                cls += " has-voice" + (" is-beside" if ar < 1.25 else " is-atop")
        elif kind == "row":
            total = sum(ratio(s_) for s_, _, _ in src)
            cells = "".join(f'<figure style="--ar:{ratio(s_):.4f}">{img(root, s_, a_)}' + (f'<figcaption>{t_}</figcaption>' if t_ else "") + '</figure>' for s_, t_, a_ in src)
            media = f'<div class="s-row" style="--ar:{total:.4f};--n:{len(src)}">{cells}</div>'
            if voice:
                cls += " has-voice is-atop"
        elif kind == "range":
            cols = len(src) if len(src) < 5 else 3
            tiles = "".join(f'<figure><div class="r-tile">{img(root, s_, a_)}</div><figcaption>{t_}</figcaption></figure>' for s_, t_, a_ in src)
            media = f'<div class="s-range" style="--cols:{cols}">{tiles}</div>'
            if voice:
                cls += " has-voice is-floor"
        elif kind == "facts":
            media = '<ul class="s-facts">' + "".join(f'<li><span class="f-big">{big}</span><span>{what}</span></li>' for big, what in src) + '</ul>'
        elif kind == "quote":
            media = '<div class="s-quotes">' + "".join(f'<blockquote><p>&ldquo;{t}&rdquo;</p><footer>{who}</footer></blockquote>' for t, who in src) + '</div>'
        elif kind == "palette":
            cls += " s-palette"
            bands = ""
            for name, hexv, ink, share, note in p["palette"]:
                r, g, b = (int(hexv[k:k + 2], 16) for k in (1, 3, 5))
                light = " data-light" if (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.85 else ""
                bands += (f'<button class="band" type="button"{light} style="--c:{hexv};--c-ink:{ink};--share:{share}" data-hex="{hexv}" data-ink="{ink}" '
                          f'data-name="{name}" data-share="{share}" data-note="{note}"><span>{name}</span><span class="hex">{hexv}</span><span>{share}%</span></button>')
            media = f'<div class="bands" role="group" aria-label="The palette, in proportion. Choose a colour to copy its code.">{bands}</div><p class="p-readout" aria-live="polite"></p>'
        elif kind == "type":
            for fam, stack, weight, sample, rtl, glyphs, weights in p["faces"]:
                d = ' dir="rtl" lang="he"' if rtl else ""
                media += (f'<div class="s-type-card" style="font-family:{stack};font-weight:{weight}"><p class="sample{" rtl" if rtl else ""}"{d}>{sample}</p>'
                          f'<p class="glyphs"{d}>{glyphs}</p><p class="about"><span>{fam}</span><span>{weights}</span></p></div>')
        fit = f' style="--ar:{ar if kind != "row" else total:.4f}"' if "is-atop" in cls else ""   # so they stand within the picture's width
        items += f'\n  <section class="{cls}"{fit}>{c}{voice}{media}</section>'

    nsrc, _, nalt = nxt["reel"][0]
    nbig = scaled(nsrc, "home", 1600, 3)
    nar = ratio(nbig)
    credits = "".join(f"<div><dt>{role}</dt><dd>{who}</dd></div>" for role, who in p["credits"])
    a, l = says["open"]
    body = f"""{wordmark(root, small=True)}{chrome(root, "")}
<a class="p-back" href="{root}#{p["slug"]}"><span aria-hidden="true">←</span> Back to home</a>
<main id="main" class="case-main">
  <header class="w-item is-on p-open">
    <h1 class="w-name"><span class="sr-only">{esc(p["name"])}</span><span aria-hidden="true">{esc(p["short"])}</span></h1>
    <div class="w-lead"><div class="w-pic" style="--ar:{ratio(src0):.4f};--w:{w:.1f}">{lead}</div><span class="w-cap">{esc(p["services"])}</span></div>{sides}
  </header>
  <section class="s-item p-intro">
    <div class="duo">{person("A")}<div class="duo-say">{bubble("A", a)}{bubble("L", l)}</div>{person("L")}</div>
    <div class="s-text">{text}</div>
    <p class="p-client">{p["meta"][-1]}</p>{f'<p class="p-links">{links}</p>' if links else ""}
  </section>{items}
  <section class="s-item"><h2 class="sr-only">Credits</h2><dl class="s-credits">{credits}</dl></section>
  <a class="s-item p-next" href="../{nxt["slug"]}/">
    <span class="p-next-label">Next project</span>
    <strong class="w-name">{esc(nxt["short"])}</strong>
    <span class="s-pic" style="--ar:{nar:.4f}">{img(root, nbig, esc(nalt))}</span>
  </a>
</main>
<script src="{root}{asset('js/people.js')}" defer></script>
</body>
</html>
"""
    out = SITE / "work" / p["slug"] / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    save(out, head(root, f"{p['name']} — Studio Lavan", p["description"], "case", p.get("fonts_css", "")) + body)


def people():
    """js/people.js: Arnon and Lior standing and talking, drawn by the hero's own code, so a new hero brings new people."""
    src = (SITE / "js/hero-animation.js").read_text(encoding="utf-8")
    kit = src[src.index("const INK"):src.index("function phoneIcon")]
    js = (SITE / "_build/people.js").read_text(encoding="utf-8").replace("/*KIT*/", kit)
    save(SITE / "js/people.js", js)


def moved(old, new):
    """An address that was live before: send its visitors to the new one."""
    out = SITE / "work" / old / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    save(out, f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Studio Lavan</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="https://lavan.studio/work/{new}/">
<meta http-equiv="refresh" content="0; url=../{new}/">
</head>
<body><a href="../{new}/">This page has moved</a></body>
</html>
""")


home()
about()
contact()
moved("motion-studies", "motion-graphics")
people()
for i in range(len(PROJECTS)):
    case(i)
print("built:", ["index.html", "about/index.html", "contact/index.html"] + [f"work/{p['slug']}/index.html" for p in PROJECTS])
