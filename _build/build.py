"""Build the Studio Lavan site: home (the reel), about, and one page per project, as static HTML.

Edit the CONTENT below, then run from the site folder:  python3 _build/build.py
Folders starting with an underscore are not published by GitHub Pages.
Image sizes are read with macOS `sips` (or ffprobe / ffmpeg where sips is missing, e.g. on Windows);
small copies for the reel are made into assets/img/thumb/.
"""
import hashlib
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
YEAR = "2026"
FONTS = "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500&family=Heebo:wght@400;500&display=swap"


@lru_cache(maxsize=None)
def size(rel):
    if not SIPS:
        out = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0",
                              str(SITE / rel)], capture_output=True, text=True).stdout
        w, h = out.strip().split(",")[:2]
        return int(w), int(h)
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(SITE / rel)], capture_output=True, text=True).stdout
    return int(out.split("pixelWidth:")[1].split()[0]), int(out.split("pixelHeight:")[1].split()[0])


def thumb(rel):
    src = SITE / rel
    out = SITE / "assets/img/thumb" / f"{src.parent.name}-{src.stem}.jpg"
    if not out.exists() or out.stat().st_mtime < src.stat().st_mtime:
        out.parent.mkdir(parents=True, exist_ok=True)
        if SIPS:
            subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "78", "-Z", "640", str(src), "--out", str(out)], capture_output=True)
        else:
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(src), "-vf", "scale='if(gt(iw,ih),min(640,iw),-2)':'if(gt(iw,ih),-2,min(640,ih))'",
                            "-q:v", "4", str(out)], capture_output=True)
    return out.relative_to(SITE).as_posix()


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
        "short": "Gig posters",
        "category": "Music, Print",
        "services": "Posters, Social",
        "meta": ["Music, Print", "Gig posters, feed and story sizes", "For jazz nights at Cafe Ornithology"],
        "description": "Two gig posters for jazz nights at Cafe Ornithology: navy for a quartet, an ink bird for a quintet.",
        "reel": [
            ("assets/img/gig-posters/posters-side-by-side.jpg", "Two posters", "Two gig posters side by side: a navy poster for a quartet and a grey poster with an ink bird for a quintet."),
            ("assets/img/gig-posters/poster-ornithology-quartet.jpg", "Quartet", "A navy gig poster for the Itai Eliezri & Omri Bar Giora Quartet at Cafe Ornithology."),
            ("assets/img/gig-posters/poster-roni-eytan-blue.jpg", "Quintet", "The Roni Eytan Quintet poster on blue, with an ink bird."),
        ],
        "stream": [
            ("img", "wide", "", "assets/img/gig-posters/posters-side-by-side.jpg", "Two gig posters side by side: a navy poster for the Itai Eliezri & Omri Bar Giora Quartet, and a grey poster with an ink bird for the Roni Eytan Quintet.",
             "The idea", "One night, one poster",
             ["Two jazz nights at Cafe Ornithology, each with its own poster: the band's name first, then who plays and when.",
              "Each was made as a feed post and as a story."]),
            ("facts", "wide", "", [("2", "nights at Cafe Ornithology"), ("2", "sizes for each: feed post and story"),
                                   ("4", "colourways for the quintet"), ("4", "layouts tried for the quartet")], "",
             "In numbers", "What we made", ["Two posters, each in two sizes."]),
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
        ],
        "palette": [],
        "fonts_css": "https://fonts.googleapis.com/css2?family=Poppins:wght@300;400&display=swap",
        "faces": [
            ("Poppins", "'Poppins', sans-serif", 400, "Roni Eytan Quintet", False, "Aa Bb Cc Dd Ee Ff Gg 0123456789 &", "Light and Regular"),
        ],
        "credits": [
            ("Posters", "Studio Lavan"),
            ("For", "Itai Eliezri & Omri Bar Giora Quartet, Roni Eytan Quintet"),
            ("Venue", "Cafe Ornithology"),
        ],
    },
    # --- Films. Copy follows Arnon's PORTFOLIO_CONTENT_HANDOFF.md; keep roles and disclaimers as recorded there.
    # The films live in assets/film/, so this site does not depend on any other site.
    {
        "slug": "posters-in-motion",
        "num": "06",
        "name": "Posters in Motion",
        "short": "Posters in Motion",
        "category": "Music, Culture",
        "services": "Posters, Motion",
        "meta": ["Music, Culture", "Poster design, Motion design, Animation", "Concert posters for musicians and live performances"],
        "film": "posters-in-motion.mp4",
        "description": "A series of concert posters for musicians and live performances, designed and then set in motion.",
        "reel": [
            ("assets/img/posters-in-motion/poster.jpg", "Ayrie", "A pink concert poster: AYRIE in tall black letters above a photograph of the singer."),
            ("assets/img/posters-in-motion/roni-eytan.jpg", "Roni Eytan", "A black poster reading Roni Eytan, June Tour, with tour dates in teal."),
            ("assets/img/posters-in-motion/alon-near-quartet.jpg", "Alon Near’s Quartet", "A grey poster for Alon Near's Quartet with a double bass player."),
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
        "num": "07",
        "name": "4M",
        "short": "4M",
        "category": "Capability Demonstration",
        "services": "Motion design, Video editing",
        "meta": ["Capability Demonstration", "Motion design, UI animation, video editing", "Live-fire range clearance"],
        "film": "4m.mp4",
        "description": "A capability demonstration for live-fire range clearance, showing how field robotics, thermal imaging, and mission software support a coordinated operation.",
        "reel": [
            ("assets/img/4m/poster.jpg", "Field robotics", "A robotic vehicle sweeping a field with a row of detector arms."),
            ("assets/img/4m/thermal-drone.jpg", "Thermal imaging", "A drone over a field, with a thermal heat map laid over the ground."),
            ("assets/img/4m/autonomo.jpg", "Mission software", "Mission software dividing a map into red, yellow and green sectors."),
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
        "num": "08",
        "name": "Office Lights — New Studio Teaser",
        "short": "Office Lights",
        "category": "Architectural Teaser",
        "services": "Motion design, Editing",
        "meta": ["Architectural Teaser", "Motion design, editing, compositing", "For an architecture studio’s new offices"],
        "film": "office-lights.mp4",
        "description": "A short client teaser created ahead of the reveal of an architecture studio’s new offices.",
        "reel": [
            ("assets/img/office-lights/poster.jpg", "Teaser", "An empty white office with a grid of square lights on the far wall, lit to form letters."),
            ("assets/img/office-lights/first-lights.jpg", "First lights", "A few squares of the light grid glowing in the empty office."),
            ("assets/img/office-lights/spelling.jpg", "The light grid", "The light grid in the empty office with a column of lit squares."),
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
        "num": "09",
        "name": "Peretz Schloss Identity",
        "short": "Peretz Schloss",
        "category": "Motion Identity",
        "services": "Motion identity, Logo animation",
        "meta": ["Motion Identity", "Motion identity, logo animation, art direction", "Opening identity for an architecture studio"],
        "film": "peretz-schloss.mp4",
        "description": "A minimalist opening identity for an architecture studio, designed to reflect its precise visual language and restrained approach to form.",
        "reel": [
            ("assets/img/peretz-schloss/poster.jpg", "Opening identity", "A white line drawing of an office building on black, under the studio's wordmark."),
            ("assets/img/peretz-schloss/mark.jpg", "The mark", "The studio's square mark, drawn in white lines on black."),
            ("assets/img/peretz-schloss/houses.jpg", "Houses", "A white house shape turning on black, with the word Houses."),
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
        "num": "10",
        "name": "Adir Capital",
        "short": "Adir Capital",
        "category": "Capability Film",
        "services": "Video editing",
        "meta": ["Capability Film", "Video editing", "For Adir Capital"],
        "film": "adir-capital.mp4",
        "description": "A capability film for Adir Capital, combining operational footage and interface imagery to present a connected defence-technology ecosystem.",
        "reel": [
            ("assets/img/adir-capital/poster.jpg", "Field systems", "A thermal-style view of a field camp and a vehicle, with interface rings."),
            ("assets/img/adir-capital/forest.jpg", "Scale", "A small structure in a field at the edge of a forest, birds rising behind it."),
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
        "num": "11",
        "name": "European Vacation",
        "short": "European Vacation",
        "category": "AI Environment Study",
        "services": "Generative AI, Art direction",
        "meta": ["AI Environment Study", "Art direction, environment design, generative AI, compositing", "Independent case study"],
        "credit": "Independent case study exploring environment-led AI character integration.",
        "film": "european-vacation.mp4",
        "description": "An environment-led AI case study built around a playful European summer. The world was designed first; characters were then generated to match its colour, perspective, and graphic language.",
        "reel": [
            ("assets/img/european-vacation/poster.jpg", "The balcony", "An illustrated couple dancing in a doorway that opens onto a sea balcony."),
            ("assets/img/european-vacation/street.jpg", "The street", "An illustrated street of pink and yellow houses leading down to the sea."),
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
        "num": "12",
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

BLURB = "Studio Lavan is Lior and Arnon. Lavan is Hebrew for white: every project starts on a white page, and the colour comes from the work."

ABOUT = [
    "Studio Lavan is a two-person design studio, Lior and Arnon. Lavan, <span class=\"he\" lang=\"he\">לבן</span>, is Hebrew for white: every project starts on a white page, and the colour comes from the work.",
    "We make identities, websites and motion for festivals, venues, cafés and musicians, and we build what we design. One idea, carried to every size it has to live at: a billboard, a balcony screen, a phone.",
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
<link rel="stylesheet" href="{root}{asset('css/site.css')}">
<script>(function(d){{d.classList.add('js');try{{if(!sessionStorage.getItem('lavan.seen')&&!matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('first')}}catch(e){{}}var q=new URLSearchParams(location.search).get('glow'),g=q!==null&&q!=='off'?String(Date.now()):null;try{{var s=sessionStorage;if(q==='off')s.removeItem('lavan-glow');else if(g&&!s.getItem('lavan-glow'))s.setItem('lavan-glow',g);g=s.getItem('lavan-glow')}}catch(e){{}}if(g){{d.classList.add('glow');d.style.setProperty('--glow-t',-((Date.now()-g)%6000)/1000+'s')}}addEventListener('pagereveal',function(e){{if(e.viewTransition)d.classList.add('vt')}})}})(document.documentElement)</script>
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
  <div class="hero" data-hero-animation></div>
  <script src="{asset('js/hero-animation.js')}" defer></script>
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
    save(SITE / "index.html", html)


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
    save(out, head(root, "About — Studio Lavan", ABOUT[0].split("<span")[0], "about") + body)


def cap(label, title, paras):
    ps = "".join(f"<p>{t}</p>" for t in paras)
    return f'<div class="s-cap"><span class="s-label">{label}</span><strong>{title}</strong>{ps}</div>'


def case(i):
    p = PROJECTS[i]
    nxt = PROJECTS[(i + 1) % len(PROJECTS)]
    root = "../../"
    ln = lambda k, html, cls="": f'<span class="ln{cls}" style="--n:{k}"><span>{html}</span></span>'
    meta = "".join(ln(k + 1, t) for k, t in enumerate(p["meta"]))
    k = len(p["meta"]) + 1
    if p.get("site"):
        meta += ln(k, f'<a href="{p["site"][1]}" rel="noopener" data-umami-event="Live website" data-umami-event-project="{p["short"]}">{p["site"][0]}</a>')
        k += 1
    if p.get("archive"):
        meta += ln(k, f'<a href="{root}{p["archive"][1]}" data-umami-event="Archived website" data-umami-event-project="{p["short"]}">{p["archive"][0]}</a>')
        k += 1
    if p.get("credit"):
        meta += ln(k, p["credit"], " gap")
    items = ""
    for kind, sz, side, src, alt, label, title, paras in p["stream"]:
        cls = f"s-item s-{sz}" + (" s-right" if side else "") + ("" if items else " is-on is-seen")
        c = cap(label, title, paras)
        if kind == "img":
            items += f'\n    <figure class="{cls}">{c}{img(root, src, alt, lazy=items != "")}</figure>'
        elif kind == "frame":
            items += f'\n    <figure class="{cls}">{c}<div class="s-frame">{img(root, src, alt)}</div></figure>'
        elif kind == "video":
            items += f'\n    <figure class="{cls}">{c}<div class="s-frame">{video(root, src, alt)}</div></figure>'
        elif kind == "film":
            items += f'\n    <figure class="{cls}">{c}{film(root, "assets/film/" + p["film"], src, alt)}</figure>'
        elif kind == "facts":
            cells = "".join(f'<li><span class="f-big">{big}</span><span>{what}</span></li>' for big, what in src)
            items += f'\n    <div class="{cls}">{c}<ul class="s-facts">{cells}</ul></div>'
        elif kind == "range":
            cols = 3 if len(src) % 3 == 0 else 2
            tiles = "".join(f'<figure><div class="r-tile">{img(root, s_, a_)}</div><figcaption>{t_}</figcaption></figure>' for s_, t_, a_ in src)
            items += f'\n    <div class="{cls}">{c}<div class="s-range" style="--cols:{cols}">{tiles}</div></div>'
        elif kind == "row":
            stack = " stack" if all(size(s_)[0] > size(s_)[1] for s_, t_, a_ in src) else ""
            cells = "".join(f'<figure>{img(root, s_, a_)}' + (f'<figcaption>{t_}</figcaption>' if t_ else "") + '</figure>' for s_, t_, a_ in src)
            items += f'\n    <div class="{cls}">{c}<div class="s-row{stack}" style="--cols:{len(src)}">{cells}</div></div>'
        elif kind == "quote":
            qs = "".join(f'<blockquote><p>&ldquo;{t}&rdquo;</p><footer>{who}</footer></blockquote>' for t, who in src)
            items += f'\n    <div class="{cls}">{c}<div class="s-quotes">{qs}</div></div>'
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
    credits = "".join(f"<div><dt>{role}</dt><dd>{who}</dd></div>" for role, who in p["credits"])
    first_cap = p["stream"][0]
    cw, ch = size(p["stream"][0][3])
    cover_r = ch / cw * {"wide": 1, "mid": 0.8, "narrow": 0.58}[p["stream"][0][1]]   # the cover's height, as a share of the stream's width
    body = f"""{wordmark(root, small=True)}{chrome(root, "")}
<a class="p-back" href="{root}"><span aria-hidden="true">←</span> Back to home</a>
<main id="main" class="case-main">
  <aside class="panel">
    <h1 class="p-name">{ln(0, p["name"])}</h1>
    <div class="p-meta">{meta}</div>
    <div class="p-chapter" aria-live="polite">{cap(first_cap[5], first_cap[6], first_cap[7])[len('<div class="s-cap">'):-len('</div>')]}</div>
    <span class="p-count" aria-hidden="true"></span>
  </aside>
  {marks()}
  <div class="stream" style="--cover-r:{cover_r:.4f}">{items}
    <dl class="s-credits" aria-label="Credits">{credits}</dl>
  </div>
</main>
</body>
</html>
"""
    out = SITE / "work" / p["slug"] / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    save(out, head(root, f"{p['name']} — Studio Lavan", p["description"], "case", p.get("fonts_css", "")) + body)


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
moved("motion-studies", "motion-graphics")
for i in range(len(PROJECTS)):
    case(i)
print("built:", ["index.html", "about/index.html"] + [f"work/{p['slug']}/index.html" for p in PROJECTS])
