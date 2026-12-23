"""Build the Studio Lavan site: home (the reel), about, and one page per project, as static HTML.

Edit the CONTENT below, then run from the site folder:  python3 _build/build.py
Folders starting with an underscore are not published by GitHub Pages.
Image sizes are read with macOS `sips` (or ffprobe / ffmpeg where sips is missing, e.g. on Windows);
small copies for the reel are made into assets/img/thumb/.
"""
import hashlib
import json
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
# What Lior is listening to, on the About page: the address of the small Spotify connector (see _now-playing/README.md),
# ending in /now. Leave it empty and the line stays hidden. LAVAN_NOW_URL overrides it for a local preview.
NOW_URL = os.environ.get("LAVAN_NOW_URL", "https://lavan-now.lavan-studio.workers.dev/now")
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
    length = probe(rel)[0]
    return (f'<video src="{root}{rel}" poster="{root}{poster}" width="{w}" height="{h}" muted loop playsinline autoplay preload="metadata" '
            f'aria-label="{esc(label)}"' + (f' data-len="{length}"' if length else "") + '></video>')


@lru_cache(maxsize=None)
def probe(rel):
    """A film's length in seconds and whether it has sound; without ffprobe the player finds the length by itself."""
    if not shutil.which("ffprobe"):
        return None, True
    out = json.loads(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration:stream=codec_type", "-of", "json", str(SITE / rel)], capture_output=True, text=True).stdout)
    return round(float(out["format"]["duration"]), 1), any(s["codec_type"] == "audio" for s in out["streams"])


def film(root, rel, poster, label):
    """A whole film: nothing loads until it is played. js/player.js draws its buttons; site.js pauses it when you scroll past."""
    w, h = size(poster)
    length, sound = probe(rel)
    data = (f' data-len="{length}"' if length else "") + ("" if sound else " data-silent")
    return (f'<video class="film" controls playsinline preload="none" poster="{root}{poster}" width="{w}" height="{h}" aria-label="{esc(label)}"{data}>'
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
        "loop": "tel-aviv-jazz.mp4",      # the community centres screen, cut to the drawn scenes: the full one holds artists' press photos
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
             []),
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
            ("assets/img/raanana/billboard-cyrille-aimee.jpg", "Billboard", "The 2026 billboard: singer Cyrille Aimée beside the festival lettering on terracotta."),
            ("assets/img/raanana/save-the-date.jpg", "Save the Date", "The Save the Date: the festival lettering over a ribbon of piano keys."),
            ("assets/img/raanana/sign-jazz-corner-victor-list.jpg", "Jazz Corner sign", "A violet sign for the Jazz Corner with a tent pictogram and an arrow."),
        ],
        "stream": [
            ("img", "wide", "", "assets/img/raanana/facade-victor-list.jpg", "The glass front of the Raanana Pais Music Center with a tall festival banner: WORLD. JAZZ. MUSIC., the dates, 10 to 12 December, and the headline artists.",
             "The idea", "Dekel Hevroni drew the lettering. We built the festival around it, two years running.",
             ["Three December days at the Raanana Pais Music Center, with Amit Friedman as artistic director. We built the bilingual website and carried the identity into billboards, posters, social posts, stage screens, flags and the signs that get people from the street to their seats.",
              "For 2026 we kept that voice and put the musicians beside it. Photo: Victor List."]),
            ("facts", "wide", "", [("2", "editions, December 2025 and 2026"), ("3", "days each year at the Raanana Pais Music Center"),
                                   ("2", "languages on the website, Hebrew and English"), ("400 × 300", "centimetres, the billboards")], "",
             "In numbers", "Two Decembers", ["The same lettering, the same terracotta, two editions apart."]),
            ("row", "wide", "", [
                ("assets/img/raanana/billboard-cyrille-aimee.jpg", "Billboard: Cyrille Aimée", "The 2026 billboard: singer Cyrille Aimée, mid-song, beside WORLD. JAZZ. MUSIC. in white brush letters on terracotta."),
                ("assets/img/raanana/street-paquito-drivera.jpg", "City screen: Paquito D'Rivera", "A tall city screen: Paquito D'Rivera playing under the festival lettering, with the dates 10 to 12 December 2026."),
             ], "", "The campaign, 2026", "The musicians came to town first",
             ["One layout, a different artist on every corner: the lettering on terracotta, a blue shape, and the player stepping out of it."]),
            ("range", "wide", "", [
                ("assets/img/raanana/save-the-date.jpg", "Save the Date, 2026", "The Save the Date: the festival lettering, a yellow brush stroke and a ribbon of piano keys."),
                ("assets/img/raanana/billboard-walter-blanding.jpg", "City screen: Walter Blanding, 2026", "A wide city screen: saxophonist Walter Blanding beside the festival lettering."),
                ("assets/img/raanana/street-trio-capivara.jpg", "City screen: Trio Capivara, 2026", "A tall city screen: the three musicians of Trio Capivara under the festival lettering."),
                ("assets/img/raanana/stage-flag.jpg", "Stage flag, 2026", "A tall terracotta stage flag with the festival lettering above a drawn double bass."),
                ("assets/img/raanana/hero-2025.jpg", "Website, 2025", "The 2025 festival homepage: the World Jazz Music lettering with a drawn double bass and drum on terracotta."),
                ("assets/img/raanana/venue-signs-final.jpg", "Wayfinding, 2026", "Four direction signs in violet, turquoise, red and yellow, each with a pictogram and an arrow."),
             ], "", "The range", "Everything it became",
             ["The Save the Date, the city screens, the flags on stage, the website, and signs from the street to the seats."]),
            ("img", "mid", "right", "assets/img/raanana/stage-screen-sagi.jpg", "Musicians performing on a stage with the festival screen behind them.",
             "On stage", "The screen behind the band",
             ["In the halls, the lettering sat on the screen behind the musicians. Photo: Sagi."]),
            ("palette", "wide", "", "", "", "Colour", "Terracotta is the field. The brand has no black: every dark is a brown, and all text is set in it.",
             []),
            ("type", "wide", "", "", "", "Type", "Rubik, for Hebrew",
             ["Also in the system: Xenon Ruckus, a brush face, for Latin text and dates; Praxial Brush for the countdown numbers only; and Dekel Hevroni's hand lettering for the logo."]),
            ("row", "wide", "", [
                ("assets/img/raanana/lineup-1.jpg", "", "The cover of the line-up post: the word line-up in Hebrew on yellow, over the festival lettering."),
                ("assets/img/raanana/lineup-2.jpg", "", "Thursday 10 December: eight shows with their times, on mauve."),
                ("assets/img/raanana/lineup-3.jpg", "", "Friday 11 December: eight shows with their times, on pink."),
                ("assets/img/raanana/lineup-4.jpg", "", "Saturday 12 December: eight shows with their times, on blue."),
             ], "", "The line-up", "Day by day",
             ["The line-up went out one day at a time, a colour for each: every show with its hour, its hall and a face."]),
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
            ("Photographs", "Victor List (building and signs), Sagi (stage), Yossi Zwecker (Trio Capivara)"),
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
             []),
            ("type", "wide", "", "", "", "Type", "Cormorant Garamond and Jost",
             ["Cormorant Garamond Bold for display, the logo's own typeface. Jost in Light, Regular and Medium for text and labels."]),
            ("img", "mid", "right", "assets/img/asaro/cappuccino.jpg", "A cappuccino with latte art on kraft paper printed with the Asaro name.",
             "Decision", "A colour from their own paper",
             ["The background is kraft, the colour of the café's own paper: one colour for about three quarters of the page, with black for words and buttons."]),
            ("img", "mid", "", "assets/img/asaro/flour-bw.jpg", "A black-and-white photograph of a hand sprinkling flour over a bowl.",
             "Decision", "Choosing the photographs",
             ["We went through the café's photo library and kept the best twenty-four, then let the strongest of them set the pace of the page."]),
            ("row", "wide", "", [
                ("assets/img/asaro/bakers.jpg", "In the kitchen", "Two bakers at work at a steel counter in the Asaro kitchen."),
                ("assets/img/asaro/sufganiyot-rack.jpg", "Sufganiyot", "Rows of filled and glazed doughnuts on a cooling rack."),
                ("assets/img/asaro/hero-flour.jpg", "Flour on the bench", "A baker's hands dusting flour over rounds of dough on a wooden bench."),
             ], "", "The café", "The café", ["Their own photographs, used large. The sufganiyot are for the week before Hanukkah."]),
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
        "slug": "gig-posters",
        "num": "04",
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
        "num": "05",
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
    # --- Films. Copy follows Arnon's PORTFOLIO_CONTENT_HANDOFF.md; keep roles and disclaimers as recorded there.
    # The films live in assets/film/, so this site does not depend on any other site.
    {
        "slug": "4m",
        "num": "08",
        "name": "Mindwayz: AI Film",      # the client is Mindwayz; 4M is their client, named only inside
        "short": "Mindwayz: AI Film",
        "category": "Capability Demonstration",
        "services": "AI film, Motion design, UI animation, Video editing",
        "meta": ["Capability Demonstration", "AI film, motion design, UI animation, video editing", "Land-mine clearance"],
        "film": "4m.mp4",
        "description": "A film about clearing land mines, showing how field robotics, thermal imaging, and mission software support a coordinated operation. Every shot was generated with AI, and almost all of the interface was made in After Effects.",
        "reel": [
            ("assets/img/4m/poster.jpg", "Field robotics", "A robotic vehicle sweeping a field with a row of detector arms."),
        ],
        "stream": [
            ("film", "wide", "", "assets/img/4m/poster.jpg", "The capability demonstration, in full.",
             "The film", "A film about clearing land mines, showing how field robotics, thermal imaging, and mission software support a coordinated operation.", []),
            ("img", "wide", "", "assets/img/4m/autonomo.jpg", "Mission software dividing a map into red, yellow and green sectors.",
             "Approach", "The interface as part of the story",
             ["Use the interface as part of the narrative, making the technology readable while the operation remains active and grounded.", "The shots were generated with AI. Almost all of the interface was then made in After Effects."]),
            ("img", "mid", "right", "assets/img/4m/thermal-drone.jpg", "A drone over a field, with a thermal heat map laid over the ground.",
             "Frames", "Thermal imaging", []),
            ("img", "wide", "", "assets/img/4m/morocco.jpg", "An aerial view of a desert canyon, with the caption Morocco.",
             "Frames", "The scale of the problem", []),
        ],
        "credits": [
            ("AI film, motion design, UI animation and video editing", "Studio Lavan"),
            ("Client", "Mindwayz"),
            ("Their client", "4M"),
            ("Note", "All the footage in this film was generated with AI."),
        ],
    },
    {
        "slug": "peretz-schloss",
        "num": "10",
        "name": "Peretz Schloss Identity",
        "short": "Peretz Schloss",
        "category": "Motion Identity",
        "services": "Motion identity, Logo animation",
        "meta": ["Motion Identity", "Motion identity, logo animation, art direction", "An opening identity and an office teaser for an architecture studio"],
        "film": "peretz-schloss.mp4",
        "films": [
            ("assets/img/peretz-schloss/poster.jpg", "peretz-schloss.mp4", "Opening identity", "The logo, drawn line by line.", "The Peretz Schloss opening identity, the full animation."),
            ("assets/img/office-lights/poster.jpg", "office-lights.mp4", "Office Lights", "A teaser for their new office.", "Office Lights, the full teaser."),
        ],
        "description": "A minimalist opening identity for an architecture studio, designed to reflect its precise visual language and restrained approach to form.",
        "reel": [
            ("assets/img/peretz-schloss/poster.jpg", "Opening identity", "A white line drawing of an office building on black, under the studio's wordmark."),
        ],
        "stream": [
            ("film", "narrow", "", "assets/img/peretz-schloss/poster.jpg", "The Peretz Schloss opening identity, the full animation.",
             "The film", "A minimalist opening identity for an architecture studio, designed to reflect its precise visual language and restrained approach to form.", []),
            ("row", "wide", "", [
                ("assets/img/peretz-schloss/wordmark.jpg", "The wordmark", "The square mark opening up, with the wordmark sliding between its lines."),
                ("assets/img/peretz-schloss/mark.jpg", "The mark", "The studio's square mark, drawn in white lines on black."),
                ("assets/img/peretz-schloss/houses.jpg", "Houses", "A white house shape turning on black, with the word Houses."),
             ], "", "Approach", "Architectural, calm and exact",
             ["Use proportion, negative space, and measured timing to create an introduction that feels architectural, calm, and exact."]),
            ("row", "wide", "", [
                ("assets/img/office-lights/first-lights.jpg", "First lights", "A few squares of the light grid glowing in the empty office."),
                ("assets/img/office-lights/spelling.jpg", "Spelling", "The light grid with a column of lit squares forming a letter."),
                ("assets/img/office-lights/soon.jpg", "Soon", "The light grid with most of its squares lit to form letters."),
             ], "", "Office Lights", "Office Lights", ["The wall is a grid, so we used it to write. Each light was made separately in After Effects, and together they spell “Coming soon”."]),
        ],
        "credits": [
            ("Motion identity, logo animation and art direction", "Studio Lavan"),
            ("Office Lights, animation", "Studio Lavan"),
            ("Client", "Peretz Schloss"),
        ],
    },
    {
        "slug": "adir-capital",
        "num": "11",
        "name": "Mindwayz: Film Edit",      # the client is Mindwayz; Adir Capital is their client, named only inside
        "short": "Mindwayz: Film Edit",
        "category": "Capability Film",
        "services": "Video editing",
        "meta": ["Capability Film", "Video editing", "For Mindwayz"],
        "film": "adir-capital.mp4",
        "description": "A capability film for Mindwayz, combining operational footage and interface imagery to present a connected defence-technology ecosystem.",
        "reel": [
            ("assets/img/adir-capital/poster.jpg", "The film", "A thermal-style view of a field camp and a vehicle, with interface rings."),
        ],
        "stream": [
            ("film", "wide", "", "assets/img/adir-capital/poster.jpg", "The capability film, in full.",
             "The film", "A capability film for Mindwayz, combining operational footage and interface imagery to present a connected defence-technology ecosystem.", []),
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
            ("Client", "Mindwayz"),
            ("Their client", "Adir Capital"),
        ],
    },
    {
        "slug": "motion-design",
        "num": "09",
        "name": "Motion Design",
        "short": "Motion Design",
        "category": "Motion Design",
        "services": "Motion design, Animation, Editing",
        "meta": ["Motion Design", "Motion design, animation, editing, generative AI", "Three films: short pieces, concert posters and an AI study"],
        "film": "motion-graphics.mp4",
        "films": [
            ("assets/img/motion-graphics/poster.jpg", "motion-graphics.mp4", "Five short pieces", "Cereal, a bagel, a shape, a promo and a watch.", "Motion Graphics, five short pieces in one film."),
            ("assets/img/posters-in-motion/poster.jpg", "posters-in-motion.mp4", "Posters in Motion", "Concert posters, set in motion.", "Posters in Motion, the full film."),
            ("assets/img/european-vacation/poster.jpg", "european-vacation.mp4", "European Vacation", "An AI study of a playful summer.", "European Vacation, the full film."),
        ],
        "description": "Our motion work in one place: five short pieces, concert posters set in motion, and an AI study of a European summer.",
        "reel": [
            ("assets/img/motion-graphics/poster.jpg", "Five short pieces", "A hand-drawn milk carton pouring into an overflowing bowl of cereal."),
        ],
        "stream": [
            ("film", "narrow", "", "assets/img/motion-graphics/poster.jpg", "Motion Graphics, five short pieces in one film.",
             "The film", "Five short motion pieces in one film.", ["Five short pieces in one film: Cereal & Milk, a bagel, Shape / Circle, a promo and a classic Casio watch. Below it, two more films."]),
            ("row", "wide", "", [
                ("assets/img/motion-graphics/cereal.jpg", "Cereal & Milk", "Milk overflowing a bowl of cereal and running off the edge of a pink table."),
                ("assets/img/motion-graphics/beagle.jpg", "Bagel", "A beagle curled up like a bagel, with a leaf of lettuce on top, on pink."),
                ("assets/img/motion-graphics/shape-circle.jpg", "Shape / Circle", "Two soft blue circles joined by a stretching blue shape."),
                ("assets/img/motion-graphics/promo.jpg", "Promo", "Large overlapping circles in yellow, blue, purple and red."),
                ("assets/img/motion-graphics/casio.jpg", "Casio", "A silver Casio digital watch under the Casio logo, on pale grey."),
             ], "", "Short pieces", "What makes the perfect bagel? A beagle.",
             ["Start with something ordinary, then bend physics and timing until it becomes strange and satisfying."]),
            ("row", "wide", "", [
                ("assets/img/posters-in-motion/roni-eytan.jpg", "Roni Eytan", "A black poster reading Roni Eytan, June Tour, with a list of tour dates in teal."),
                ("assets/img/posters-in-motion/alon-near-trio.jpg", "Alon Near Trio", "A black poster with a bass player in shadow and Alon Near Trio in yellow letters."),
                ("assets/img/posters-in-motion/alon-near-quartet.jpg", "Alon Near’s Quartet", "A grey poster for Alon Near's Quartet: the line-up in script and a double bass player below."),
             ], "", "Posters in Motion", "Posters in Motion", ["Concert posters for musicians and live performances, designed and then set in motion. Every artist gets a rhythm of their own."]),
            ("row", "wide", "", [
                ("assets/img/european-vacation/street.jpg", "The street", "An illustrated street of pink and yellow houses leading down to the sea."),
                ("assets/img/european-vacation/airplane.jpg", "Getting there", "An illustrated plane flying between clouds on a turquoise sky."),
             ], "", "European Vacation", "European Vacation", ["An independent AI study of a playful European summer. The world was designed first; the characters were then generated to match its colour, light and perspective."]),
        ],
        "credits": [
            ("Motion design, animation, editing and art direction", "Studio Lavan"),
            ("Posters in Motion, for", "Ayrie, Roni Eytan, Alon Near"),
            ("Note", "European Vacation is an independent study. The Casio piece is not affiliated with or commissioned by Casio."),
        ],
    },
    {
        "slug": "petting",
        "num": "12",
        "name": "Petting",
        "short": "Petting",
        "category": "AI Films",
        "services": "Script, Characters, AI film, Editing",
        "meta": ["AI Films", "Script, characters, storyboard, AI film, editing", "Client: Petting"],
        "film": "petting-who-took-him-out.mp4",
        "films": [
            ("assets/img/petting/poster-who.jpg", "petting-who-took-him-out.mp4", "Who Took Him Out?", "Two people, one dog, and nobody is sure.", "Who Took Him Out?, the full film, in Hebrew."),
            ("assets/img/petting/poster.jpg", "petting-interrogation.mp4", "The Interrogation", "A pug was fed twice. Two detectives ask by whom.", "The Interrogation, the full film, in Hebrew."),
            ("assets/img/petting/he-knows.jpg", "petting-he-already-knows.mp4", "He Already Knows", "The dog knows. “Soon, you will too.”", "He Already Knows, the full film, in Hebrew."),
        ],
        "loop": "petting.mp4",      # the police room only, without the captions
        "description": "A series of three short films for the launch of Petting, a new app for looking after your animals together. They wanted to open with fun teasers, each hinting at something the app solves.",
        "reel": [
            ("assets/img/petting/poster.jpg", "The Interrogation", "A German Shepherd and a beagle dressed as detectives, across the table from a pug."),
        ],
        "stream": [
            ("film", "narrow", "", "assets/img/petting/poster-who.jpg", "Who Took Him Out?, the full film, in Hebrew.",
             "The films", "Three teasers", []),
            ("row", "wide", "", [
                ("assets/img/petting/cast-man-1.jpg", "Him, option one", "A character sheet: a man in an olive shirt with a black shoulder bag, from the front, the back and close up."),
                ("assets/img/petting/cast-man-2.jpg", "Him, the one we chose", "A character sheet of a second man in the same olive shirt."),
                ("assets/img/petting/cast-man-3.jpg", "Him, option three", "A character sheet of a third man in the same olive shirt."),
                ("assets/img/petting/cast-woman-1.jpg", "Her, option one", "Two portraits of a woman with dark curly hair in a navy sweatshirt."),
                ("assets/img/petting/cast-woman-2.jpg", "Her, the one we chose", "A character sheet: a woman in a navy sweatshirt and jeans with a small red bag, from three sides and close up."),
                ("assets/img/petting/cast-dog.jpg", "The dog", "A character sheet of a golden retriever, standing, sitting and close up."),
             ], "", "Casting", "Casting", ["<b>Who Took Him Out?</b> Every character got a sheet first: front, back and close up, so they stay the same person in every shot."]),
            ("row", "wide", "", [
                ("assets/img/petting/board-1.jpg", "The rush", "A busy kitchen: she ties her shoe, he looks for his keys, the dog waits behind them."),
                ("assets/img/petting/board-2.jpg", "The question", "She turns to him across the kitchen counter."),
                ("assets/img/petting/board-3.jpg", "The realization", "He looks back at her, not so sure."),
                ("assets/img/petting/board-4.jpg", "The dog", "The golden retriever sitting in front of the closed front door."),
             ], "", "Storyboard", "Storyboard", ["Four frames, made before anything moved."]),
            ("row", "wide", "", [
                ("assets/img/petting/kitchen-1.jpg", "First try", "The first version of the opening frame, in a tidy hallway."),
                ("assets/img/petting/kitchen-2.jpg", "A messier kitchen", "The same moment in a full kitchen, with breakfast, papers and shopping on the counter."),
                ("assets/img/petting/kitchen-3.jpg", "And no bag for him", "The same kitchen, now without the man's shoulder bag."),
             ], "", "Decision", "The same frame, three times", ["We made the kitchen messier, and took away the man's bag."]),
            ("video", "mid", "", "assets/video/petting/still-to-film.mp4", "On the left the storyboard frame, on the right the same frame as a moving shot.",
             "From still to film", "From still to film", ["The storyboard frame on the left, the finished shot on the right."]),
            ("row", "wide", "", [
                ("assets/img/petting/room.jpg", "The room", "A dark police room: a pug alone on one side of the table, two dog detectives on the other."),
                ("assets/img/petting/evidence.jpg", "The evidence", "A paw in a shirt sleeve on two photographs: a woman feeding the pug, and a man feeding the same pug."),
                ("assets/img/petting/pug.jpg", "The suspect", "The pug close up under the lamp, looking down."),
             ], "", "Film two", "The Interrogation", ["“Who fed you this morning?”", "“Both of them are sure it was them.”", "“You ate twice, right?”"]),
            ("row", "wide", "", [
                ("assets/img/petting/cast-knows-a.jpg", "Option one", "A sandy dog with two upright ears, looking into the camera."),
                ("assets/img/petting/cast-knows-b.jpg", "The one we chose", "A dog with a dark muzzle, one ear up and one folded, looking into the camera."),
                ("assets/img/petting/cast-knows-c.jpg", "Option three", "A pale dog with two folded ears, looking into the camera."),
             ], "", "Film three", "He Already Knows", ["One dog, one look, almost no movement. So the face had to be right."]),
        ],
        "palette": [],
        "fonts_css": "",
        "faces": [],
        "credits": [
            ("Script, characters, storyboard, AI film and editing", "Studio Lavan"),
            ("Client", "Petting"),
            ("Music in Who Took Him Out?", 'Sneaky Snitch by Kevin MacLeod (<a class="u" href="https://incompetech.com" rel="noopener">incompetech.com</a>), <a class="u" href="https://creativecommons.org/licenses/by/4.0/" rel="noopener">CC BY 4.0</a>'),
            ("Note", "The people and animals in these films were made with AI."),
        ],
    },
]

# What the two of them say on each project page. "open": Arnon's line, then Lior's, under the first picture.
# The numbers are chapters (positions in "stream"): who speaks there, and the line. Keep them short, as you would say them.
TALK = {
    "petting": {"open": ("Who fed the dog?", "Everyone. That's the problem."),
        1: ("A", "Three men tried out. The dog got it right away."), 3: ("L", "Too tidy. Nobody lives like that."),
        5: ("A", "He ate twice. He'd do it again."), 6: ("L", "One ear up, one ear down. Hired.")},
    "tel-aviv-jazz": {"open": ("Dekel drew one poster.", "Our part was everything after it."),
        2: ("L", "We didn't crop it. We rebuilt it for every format."), 4: ("A", "Fourteen times wider than it is tall."),
        9: ("L", "Five backdrops. Pick one."), 11: ("A", "Six stages, so a lot of arrows.")},
    "raanana-jazz": {"open": ("Dekel drew the lettering.", "We built the festival around it. Twice."),
        3: ("L", "Screens, flags, a website, signs. One family."), 4: ("A", "That's our screen, behind the band."),
        7: ("L", "Three days, three colours."), 9: ("A", "You met it on the road first.")},
    "asaro": {"open": ("They already had the photos and the words.", "So we gave them a calm page."),
        3: ("L", "One to wear, one to pin up."), 6: ("A", "The background is the colour of their paper."), 8: ("A", "I'm only here for the sufganiyot.")},
    "gig-posters": {"open": ("One night.", "One poster."),
        3: ("L", "Four tries before the final."), 4: ("A", "Same bird, four colours."), 7: ("L", "A whole tour on one poster."), 10: ("A", "And a tall one for your phone.")},
    "musician-websites": {"open": ("Three players.", "Three voices."),
        1: ("A", "A saxophonist, so there's a saxophone in the logo."), 2: ("L", "This one is thin, black and white."), 3: ("A", "And this one is warm.")},
    "4m": {"open": ("Robotics, thermal imaging, software.", "One film to explain it."), 1: ("A", "The field is AI. Most of the screens are After Effects.")},
    "peretz-schloss": {"open": ("An opening for an architecture studio.", "Calm, exact, nothing extra."), 1: ("L", "The empty space counts too."),
        2: ("A", "Every light in that wall, I switched on myself.")},
    "adir-capital": {"open": ("Field footage and interfaces.", "One connected story."), 1: ("L", "Cinematic, and you can still follow it.")},
    "motion-design": {"open": ("Things that hold still make me nervous.", "So we made them move."),
        2: ("L", "First we design the poster. Then we make it move."), 3: ("L", "We designed the world first. Then the people moved in.")},
}

# the About page: their own story, in Lior's words
# The About page: the opening, a box for each of the two, what they do together, and the name as a closing line. The boxes say what each one does, never which projects: those are shared.
ABOUT = [
    "We’re Lior and Arnon. We met studying psychology, and one question led us to design.",
    "What makes people look, feel and choose? We started out studying the answers. Now we draw them.",
]
ABOUT_TWO = [      # who, their line, one more
    ("arnon", "Makes things move.", "Motion design and AI visuals. From the first storyboard frame to the final cut."),
    ("lior", "Makes things easy to use.", "Websites and UX/UI. From the first sketch to a site that’s live, in English and in Hebrew."),
]
ABOUT_TOGETHER = "Together we work with companies, organizations and events, from jazz festivals and bakeries to robots and apps."
ABOUT_CITIES = "Two desks, two time zones, one studio."
ABOUT_HOW = [      # how we work: title, line, drawing (200 x 130, black line)
    ("We talk.", "You tell the two of us what it’s for. Nobody in between.",
     '<path d="M22 14Q60 8 104 14 116 16 115 34 116 56 104 60 78 64 54 61L34 78 38 60Q18 60 15 40 14 18 22 14Z"/><path d="M36 30H94M36 44H74"/><path class="ink" d="M100 74Q140 68 176 74 188 78 187 92 188 108 176 111L170 111 176 126 154 112Q126 114 100 111 90 108 90 92 90 78 100 74Z"/>'),
    ("We sketch.", "A layout or a storyboard, before anything gets built or moves.",
     '<path d="M40 12 138 9 141 120 42 122Z"/><path d="M56 28 92 27 92 54 57 55ZM104 30H126M104 42H122M57 72Q74 62 90 74T126 72M57 92Q80 84 100 94"/><g class="face"><path d="M116 96 166 34 182 47 132 109 112 114Z"/><path d="M158 44 174 57M116 96 132 109"/></g>'),
    ("We make it.", "Designed, animated and built by the two of us. What you approve is what goes live.",
     '<path d="M24 14 174 12 176 116 25 118ZM24 34H175"/><g class="ink"><circle cx="37" cy="24" r="2.500"/><circle cx="48" cy="24" r="2.500"/><circle cx="59" cy="24" r="2.500"/><path d="M84 54 122 75 85 97Z"/></g><path d="M44 106H156"/><circle class="face" cx="96" cy="106" r="5"/>'),
    ("We fit it everywhere.", "A billboard, a balcony screen, a phone. One idea in every size.",
     '<path d="M12 14 112 12 113 68 13 70ZM36 70V122M90 69V122"/><path d="M124 50 166 49 167 78 125 79ZM136 88H156M146 79V88"/><rect x="172" y="88" width="20" height="36" rx="4"/><g class="ink"><circle cx="62" cy="41" r="15"/><circle cx="146" cy="64" r="7"/><circle cx="182" cy="105" r="4"/></g>'),
]
ABOUT_NAME = ("Lavan, <span class=\"he\" lang=\"he\">לבן</span>, is Hebrew for white.", "Every project starts on a white page.")
WHAT_TEXT = "We make websites, interfaces, AI visuals and motion for festivals, venues, cafés and musicians, and we build what we design. One idea, carried to every size it has to live at: a billboard, a balcony screen, a phone."      # the homepage, under What we do
CONTACT_TEXT = "You talk directly to the people who make your work. Nobody in between."
# The Contact page: the letter's choices, what happens after it, and where to find the two of them.
# The letter is emailed to us by web3forms.com, as this site has no server. Get the free access key there with the studio's address and paste it here;
# it is made to be public. While it is empty the letter opens in the visitor's own email instead.
LETTER_KEY = "635ecffc-7d7b-4e50-ac73-4cc4a0cac326"
LETTER_WHAT = ["a website", "a film", "AI visuals", "motion design", "an app or interface", "something, we’re not sure what yet"]
NEXT = [
    ("You write.", "A few lines are enough."),
    ("We both read it.", "One of us replies within 2 days."),
    ("We talk.", "You meet the two people who will do the work."),
]
CITIES = [("arnon", "Tel Aviv", "Asia/Jerusalem"), ("lior", "Boston", "America/New_York")]
INSTAGRAM = "lavan__studio"
MAKE = ["Web design & development", "AI visual creative", "UX & UI", "Motion design & video editing"]


# The homepage: the people on a white page, then the work.
HOME_START, HOME_SAYS = "We design", "We design websites, interfaces and films."      # what is seen, and the whole of it for screen readers
# the end of that sentence follows the film (js/hero.js says which moment it is in): scenes first, then what Arnon becomes
HOME_ENDS = {
    "start": "websites.", "responsive": "screens.", "timeline": "films.", "wireframe": "interfaces.", "construction": "websites.",
    "dog": "dogs.", "bird": "birds.", "rocket": "rockets.", "cursor": "clicks.", "ball": "bounces.", "me": "Arnon.",
}
# what a visitor can turn him into: the same little icons as on Lior's phone in the film
BECOME = [
    ("dog", '<g class="ink"><ellipse cx="0" cy="5" rx="8" ry="6.5"/><circle cx="-9" cy="-4" r="3.4"/><circle cx="-3" cy="-9" r="3.4"/><circle cx="4" cy="-9" r="3.4"/><circle cx="10" cy="-4" r="3.4"/></g>'),
    ("bird", '<path d="M-15,-1 Q-7,-8 0,6 Q7,-8 15,-1"/>'),
    ("rocket", '<path class="ink" d="M0,-15 Q9,-5 6,8 L-6,8 Q-9,-5 0,-15Z"/><path d="M-3,12 L-3,16 M3,12 L3,16"/>'),
    ("cursor", '<path class="ink" d="M8,-13 L8,9 L2,4 L-2,12 L-6,10 L-2,2 L-9,2 Z"/>'),
    ("ball", '<circle cx="0" cy="0" r="12"/><path d="M-12,0 L12,0 M-7,-9 Q0,0 -7,9 M7,-9 Q0,0 7,9"/>'),
]
HOME_INTRO = "We’re Lior and Arnon. We build what we design: websites, AI visuals and motion."
# The work, in order. Each project's first picture stands in the middle under its name; its others stand small at its sides.
HOME_ORDER = ["tel-aviv-jazz", "peretz-schloss", "petting", "adir-capital", "raanana-jazz",
              "motion-design", "asaro", "gig-posters", "4m", "musician-websites"]

# The homepage's drawn boxes, one per project, are in _build/boxes.py.
exec((SITE / "_build/boxes.py").read_text(encoding="utf-8"))
# The wall of framed clients, with Arnon and Lior on the sofa, is in _build/wall.py.
exec((SITE / "_build/wall.py").read_text(encoding="utf-8"))
# The logo, traced from Lior's sketch, is in _build/logo.py.
exec((SITE / "_build/logo.py").read_text(encoding="utf-8"))
exec((SITE / "_build/hero.py").read_text(encoding="utf-8"))      # film_page(): the additions to the homepage film

# What we do: a line about each service in MAKE, the project it links to, and its drawing (black line on white, like the hero).
SERVICES = [
    ("For festivals, bakeries and musicians, in English and in Hebrew.", "raanana-jazz",
     '<rect x="20" y="16" width="300" height="200" rx="14"/><path d="M20 52H320"/><g class="ink"><circle cx="42" cy="34" r="4"/><circle cx="58" cy="34" r="4"/><circle cx="74" cy="34" r="4"/></g><rect x="98" y="26" width="200" height="16" rx="8"/>'
     '<path d="M44 76H164V150H44ZM44 76 164 150M164 76 44 150M190 84H292M190 106H292M190 128H250M44 176H124M44 194H100"/><g class="go"><path class="ink" d="M238 150 238 214 253 200 264 224 276 218 265 195 286 193Z"/></g>'),
    ("Places, people and scenes that don't exist, directed and finished by hand.", "motion-design",
     '<rect x="40" y="36" width="230" height="176" rx="8"/><path d="M40 176 104 112 146 154 190 98 270 178"/><circle cx="106" cy="78" r="16"/>'
     '<g class="go"><path d="M330 196 236 102"/><path class="ink" d="M236 102 252 118"/><path stroke-width="13" d="M238 104 250 116"/></g>'
     '<path class="ink" d="M214 40Q218 60 238 64 218 68 214 88 210 68 190 64 210 60 214 40ZM292 44Q295 58 309 61 295 64 292 78 289 64 275 61 289 58 292 44ZM256 8Q258 18 268 20 258 22 256 32 254 22 244 20 254 18 256 8Z"/>'),
    ("Screens for real moments, like finding the next show from the middle of a crowd.", "tel-aviv-jazz",
     '<rect x="52" y="12" width="104" height="210" rx="18"/><path d="M90 26H118M68 50H140V96H68ZM68 50 140 96M140 50 68 96M68 116H140M68 134H124"/><rect x="68" y="178" width="72" height="24" rx="12"/>'
     '<path d="M172 116H196M188 107 198 116 188 125"/><rect x="214" y="12" width="104" height="210" rx="18"/><path d="M252 26H280"/><circle cx="266" cy="76" r="26"/><path d="M256 80Q266 90 276 80M257 69V71M275 69V71M230 122H302M230 140H286"/>'
     '<rect class="ink" x="230" y="178" width="72" height="24" rx="12"/><g class="go"><path class="face" d="M284 186 284 232 295 222 303 238 312 233 304 218 319 216Z"/></g>'),
    ("Short films, posters that move and logos that open, from the first frame to the final cut.", "motion-design",
     '<rect x="70" y="10" width="200" height="118" rx="12"/><path class="ink" d="M152 44 196 69 152 94Z"/><path d="M20 158H320M20 186H320M20 214H320"/>'
     '<rect class="face" x="44" y="148" width="120" height="20" rx="5"/><rect class="ink" x="176" y="148" width="86" height="20" rx="5"/><rect class="ink" x="70" y="204" width="150" height="20" rx="5"/>'
     '<path class="ink" d="M92 176 102 186 92 196 82 186ZM190 176 200 186 190 196 180 186ZM276 176 286 186 276 196 266 186Z"/><g class="go"><path d="M140 146V232"/><path class="ink" d="M130 134H150V146L140 154 130 146Z"/></g>'),
]
# Who we worked with: their own logos in one ink, the name (read aloud, not shown), and the project it links to (empty: no project page yet). home() gives them all the same visual size.
CLIENTS = [
    ("tel-aviv-yafo.png", "Tel Aviv-Yafo Municipality", "tel-aviv-jazz"),
    ("raanana-city.png", "Raanana Municipality", "raanana-jazz"),
    ("tel-aviv-jazz.png", "Tel Aviv-Jaffa Jazz Festival", "tel-aviv-jazz"),
    ("teder.png", "Teder", "tel-aviv-jazz"),
    ("asaro.svg", "Asaro Bakery & Café", "asaro"),
    ("plasan.png", "Plasan", ""),
    ("raanana-jazz.png", "Raanana Jazz Festival", "raanana-jazz"),
    ("mindwayz.svg", "Mindwayz", "adir-capital"),
    ("muza.png", "Muza", ""),
    ("petting.png", "Petting", "petting"),
    ("a-la-rampa.png", "A la Rampa", ""),
    ("peretz-schloss.png", "Peretz Schloss", "peretz-schloss"),
    ("raanana-music-center.png", "Raanana Pais Music Center", "raanana-jazz"),
    ("wolf.png", "Wolf head emblem", ""),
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
<meta name="color-scheme" content="only light">
<meta name="darkreader-lock">
<meta name="theme-color" content="#ffffff">
<link rel="icon" href="{root}favicon.ico?v=2" sizes="32x32">
<link rel="icon" href="{root}favicon.svg?v=2" type="image/svg+xml">
<link rel="apple-touch-icon" href="{root}apple-touch-icon.png?v=2">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="{FONTS}" rel="stylesheet">{extra}
<link rel="stylesheet" href="{root}{asset('css/site.css')}">
<script>(function(d){{d.classList.add('js');var o=false,m=!matchMedia('(prefers-reduced-motion: reduce)').matches;try{{var w=new URLSearchParams(location.search).get('motion');if(w!==null)sessionStorage.setItem('lavan-motion',w==='off'?'off':'on');var k=sessionStorage.getItem('lavan-motion');o=k==='off';m=!o&&(m||k==='on')}}catch(e){{}}if(m)d.classList.add('moves');if(!o)d.classList.add('drawn');var q=new URLSearchParams(location.search).get('glow'),g=q!==null&&q!=='off'?String(Date.now()):null;try{{var s=sessionStorage;if(q==='off')s.removeItem('lavan-glow');else if(g&&!s.getItem('lavan-glow'))s.setItem('lavan-glow',g);g=s.getItem('lavan-glow')}}catch(e){{}}if(g){{d.classList.add('glow');d.style.setProperty('--glow-t',-((Date.now()-g)%6000)/1000+'s')}}addEventListener('pagereveal',function(e){{if(e.viewTransition)d.classList.add('vt')}})}})(document.documentElement)</script>
<script src="{root}{asset('js/site.js')}" defer></script>
<script src="{root}{asset('js/menu.js')}" defer></script>{analytics}
</head>
<body class="{body_class}">
<a class="skip" href="#main">Skip to content</a>
"""


def wordmark(root, small=False):
    letters = "".join(f'<span style="--i:{i}" data-l="{ch}">{ch}</span>' for i, ch in enumerate("LAVAN"))
    drawn = f'<svg class="logo" viewBox="{" ".join(map(str, LOGO_BOX))}" aria-hidden="true">' + "".join(f'<path d="{d}"/>' for d in LOGO) + "</svg>"
    cls = "wordmark small" if small else "wordmark"      # the typed letters stay only for the ?glow test
    return f'<a class="{cls}" href="{root or "./"}" aria-label="Studio Lavan, home">{drawn}<span class="name" aria-hidden="true">{letters}</span></a>\n'


def pull_menu(root, current, clocks):
    """The menu. js/menu.js drags it in over the page, draws the two of them and shows the projects' drawings."""
    names = {p["slug"]: p["short"] for p in PROJECTS}
    link = lambda to, href, name, cls="": f'<a{cls} data-to="{to}" href="{root}{href}"{' aria-current="page"' if to == current else ""}>{name}</a>'
    projects = "".join(f"<li>{link(s, f'work/{s}/', esc(names[s]))}</li>" for s in HOME_ORDER)
    big = ' class="pull-big"'
    return f"""<nav class="pull-menu" id="menu" aria-label="Menu" data-root="{root}">
  <div class="pull-panel"><div class="pull-in">
    <button class="pull-close" type="button">Close</button>
    {link("work", "#work", "Work", big)}
    <ul>{projects}</ul>
    {link("about", "about/", "About", big)}
    {link("contact", "contact/", "Contact", big)}
    {clocks}
    <div class="pull-guide" aria-hidden="true"><a class="bubble pull-say" tabindex="-1"><span></span><svg class="tail" viewBox="0 0 40 30"><path d="M40,3 L3,22 L40,24"/></svg></a><div class="pull-her"></div></div>
  </div></div>
  <div class="pull-dog" aria-hidden="true"></div>
</nav>
"""


def now_line(n):
    """what Lior is listening to, on the About page only: filled in by site.js from her Spotify, hidden until there is something to show"""
    if not NOW_URL:
        return ""
    return (f'\n  <a class="now about-now" style="--n:{n}" data-now="{NOW_URL}" data-on="Lior is listening to" data-off="Lior last played"'
            f' href="https://open.spotify.com/" target="_blank" rel="noopener" hidden>'
            f'<span class="now-bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>'
            f'<span class="now-what">Lior is listening to</span><span class="now-track"></span></a>')


def chrome(root, current, back=""):
    """The top bar. back: on a project page, where the hand-drawn Back beside Menu leads."""
    back = back and (f'<a class="p-back" href="{back}" aria-label="Back to home"><svg viewBox="0 0 27 24" aria-hidden="true"><path d="M25 12.5Q14 11 3 12.5M11 4.5Q7.500 9.500 2.500 12.500 7.500 14.500 11.500 20"/></svg>Back</a>\n  ')
    about = f'<a class="m-nojs" href="{root}about/"{' aria-current="page"' if current == "about" else ""}>About</a>'      # only where the menu can't open
    contact = f'<a class="m-nojs" href="{root}contact/"{' aria-current="page"' if current == "contact" else ""}>Contact</a>'
    # the two of them, and what time it is where each one is
    clocks = '<span class="clocks">' + "".join(
        f'<span class="clock"><img class="face-{who}" src="{root}assets/img/clock/{who}.svg" width="{w}" height="{h}" alt="{who.title()}">{place} <time data-clock="{zone}"></time></span>'
        for who, place, zone, w, h in [("arnon", "TLV", "Asia/Jerusalem", 90, 92), ("lior", "Boston", "America/New_York", 184, 168)]) + "</span>"
    return f"""<div class="top-bar" aria-hidden="true"></div>
<nav class="chrome" aria-label="Main">
  {clocks}
  {about}
  {contact}
  {back}<button class="m-btn" type="button" aria-expanded="false" aria-controls="menu"><svg viewBox="0 0 27 24" aria-hidden="true"><path d="M2 7Q8 5 13 7T24 6M2 16Q8 18 13 16T24 17"/><path d="M2 5.5Q7 9.5 13 6.5T25 8M2 17.5Q8 13 14 16.5T24 15"/><path d="M2.5 8Q9 3 14 7.5T24 5M2 15Q7 19.5 12 17T25 18"/></svg>Menu</button>
</nav>
{pull_menu(root, current, clocks)}"""


MAIL_LINE = '<svg viewBox="0 0 1000 20" preserveAspectRatio="none" aria-hidden="true"><path d="M2 10.0 54 7.8 115 12.4 177 7.0 223 8.1 273 6.5 313 8.3 356 9.3 402 12.9 455 9.1 525 7.2 576 8.3 639 13.5 678 6.9 745 10.9 814 9.1 881 11.2 943 8.8 997 11.1"/><path d="M2 7.4 71 11.9 142 7.1 193 11.4 240 11.5 282 13.2 354 12.5 394 10.0 463 7.8 513 7.5 560 10.2 627 10.1 693 6.9 749 12.9 822 10.1 882 11.4 947 8.0 997 8.5"/><path d="M2 8.6 40 6.5 96 11.9 155 8.9 207 7.6 262 9.5 302 8.1 367 9.4 421 9.6 483 9.4 540 10.6 604 8.5 653 7.1 716 7.0 761 7.2 809 10.2 848 9.0 898 12.2 946 10.0 997 11.2"/></svg>'


def mail():
    """The studio's address, large, on a line drawn three times so it wobbles like the people do."""
    return f'<a class="mail" href="mailto:{EMAIL}" data-umami-event="Contact email">{EMAIL}{MAIL_LINE}</a>'


def box_art(s, root, film=""):
    """The drawn box of a project: a drawing with its pictures inside. film: goes over the picture that plays."""
    _, _, pics, back, front = BOXES[s]
    return drawing([("img/" + p[0], *p[1:]) for p in pics], back, front, root, film)


def drawing(pics, back, front, root, film=""):
    shots = ""
    for f, x, y, w, h, corner, turn, plays, at in pics:
        src = scaled("assets/" + f, "box", 700, 3)
        sw, sh = size(src)
        place = f"--x:{x / 3.6:.3f}%;--y:{y / 2.4:.3f}%;--w:{w / 3.6:.3f}%;--h:{h / 2.4:.3f}%;--r:{corner / 3.6:.3f}cqw" + (f";rotate:{turn}deg" if turn else "") + (f";--at:{at}" if at else "")
        shots += (f'<span class="k-pic{" is-loose" if turn else ""}" style="{place}"><img src="{root}{src}" width="{sw}" height="{sh}" alt="" loading="lazy" decoding="async">'
                  f'{film if plays else ""}</span>')
    return f'<span class="k-art" aria-hidden="true"><svg viewBox="0 0 360 240">{back}</svg>{shots}<svg viewBox="0 0 360 240">{front}</svg></span>'


def clear_one(title):
    """The handwriting's own 1 is a bare stroke and reads as an I: a title that starts with 1 gets one drawn with a flag and a foot."""
    if not title.startswith("1 "):
        return title
    return ('<span class="sr-only">1</span><svg class="one" viewBox="0 0 44 72" aria-hidden="true"><path d="M8 19Q17 14 23.500 4.500 22.500 34 23 66M7 67Q22 65 38 66.500"/></svg>' + title[1:])


# What clients wrote to us, translated from the Hebrew. Real messages, lightly edited: keep the meaning.
KIND = [
    ("Amazing work. The commitment and availability are not something we take for granted.", "Bar Grinberg", "Co-Founder & CEO, Mindwayz"),
    ("I finished the presentation successfully. The film came out amazing on a 4 by 8 metre screen! You got loud applause from the crowd!!", "Yaron Roded", "VP, Armored Vehicle Programs, Plasan"),
    ("It went great! Thank you so much for the help and the quick response.", "Or Ben Shabat", "Founder & CEO, Digital Combat Academy"),
]


def home():
    root = ""
    by_slug = {p["slug"]: p for p in PROJECTS}
    assert sorted(HOME_ORDER) == sorted(by_slug), "HOME_ORDER must hold every project once"

    arrow = '<svg class="arrow" viewBox="0 0 40 40" aria-hidden="true"><circle cx="20" cy="20" r="18"/><path d="M14 26 26 14M16 14H26V24"/></svg>'

    def loop(name):
        return f'<video src="assets/video/home/{name}" muted loop playsinline preload="none" aria-hidden="true" tabindex="-1"></video>' if name else ""

    services = ""
    for n, (name, (line, slug, art)) in enumerate(zip(MAKE, SERVICES), 1):
        services += (f'\n      <li><a class="do rise" href="work/{slug}/"><span class="do-num" aria-hidden="true">{n}</span><strong class="do-name">{esc(name)}</strong>'
                     f'<span class="do-line">{line}</span><span class="do-go">See {esc(by_slug[slug]["short"])} {arrow}</span>'
                     f'<svg class="do-art" viewBox="0 0 340 244" aria-hidden="true">{art}</svg></a></li>')

    # who we worked with: framed over the sofa (_build/wall.py)
    assert sorted(FRAMES) == sorted(f for f, _, _ in CLIENTS), "_build/wall.py must hang every client once"
    clients = "".join("\n      " + frame(f, esc(name), slug) for f, name, slug in CLIENTS)

    # the work in drawn boxes, two and three to a row, like "Why us"
    assert sorted(BOXES) == sorted(by_slug), "_build/boxes.py must draw every project once"
    works = ""
    for s in HOME_ORDER:
        p, c, c2 = by_slug[s], *BOXES[s][:2]
        works += (f'\n      <li class="rise" id="{s}"><a class="k-item" href="work/{s}/" style="--c:{c};--c2:{c2}">'
                  f'{box_art(s, "", loop(p.get("loop") or p.get("film")))}'
                  f'<strong class="k-name">{esc(p["short"])}</strong><span class="k-cap">{esc(p["services"])}</span></a></li>')
    kind = "".join(f'\n      <li class="rise"><figure><blockquote>{line}<svg class="k-tail" viewBox="0 0 34 32" aria-hidden="true"><path d="M5,1.5 L8,29 L29,1.5"/></svg></blockquote><figcaption><strong>{who}</strong><span>{esc(role)}</span></figcaption></figure></li>' for line, who, role in KIND)
    whys = "".join(f'\n      <li class="rise">{drawing(pics, back, front, "")}<strong>{clear_one(esc(title))}</strong><span>{esc(line)}</span></li>' for title, line, pics, back, front in WHYS)
    become = "".join(f'<button type="button" data-become="{n}" aria-label="{n}" title="{n}"><svg viewBox="-20 -20 40 40" aria-hidden="true">{art}</svg></button>' for n, art in BECOME)
    face = lambda who, w, h: f'<img class="face-{who}" src="assets/img/clock/{who}.svg" width="{w}" height="{h}" alt="">'
    body = f"""{wordmark(root)}{chrome(root, "home")}
<main id="main">
  <section class="people">
    <div class="stage">
      <div class="hero" data-hero-animation></div>
      <div class="become" role="group" aria-labelledby="become-title"><p id="become-title">Make Arnon a…</p>{become}<span class="left" aria-hidden="true"><svg viewBox="0 0 48 48"><circle cx="24" cy="24" r="21"/><circle class="run" cx="24" cy="24" r="21" pathLength="1"/></svg><b>10</b></span></div>
    </div>
    <script src="{asset('js/hero.js')}" defer></script>
    <div class="people-text">
      <h1 data-ends='{json.dumps(HOME_ENDS)}'><span class="sr-only">{HOME_SAYS}</span><span aria-hidden="true"><span class="h-start">{HOME_START}</span> <span class="h-end">{HOME_ENDS['start']}</span></span></h1>
      <p>{HOME_INTRO}</p>
      <a class="big-button" href="#work-title" data-umami-event="See the work">See the work</a>
    </div>
  </section>
  <section class="part" id="what-we-do" aria-labelledby="do-title">
    <h2 class="part-title" id="do-title">What we do</h2>
    <p class="part-text rise">{WHAT_TEXT}</p>
    <ol class="dos">{services}
    </ol>
  </section>
  <section class="part" id="work" aria-labelledby="work-title">
    <h2 class="part-title rise" id="work-title">Selected work</h2>
    <ul class="works">{works}
    </ul>
  </section>
  <section class="with" aria-labelledby="with-title">
    <h2 class="part-title rise" id="with-title">Who we worked with</h2>
    <div class="wall rise"><ul style="--high:{WALL_HIGH};--phigh:{WALL_HIGH_PHONE}">{clients}
    </ul>{ROOM}</div>
  </section>
  <section class="part" aria-labelledby="kind-title">
    <h2 class="part-title rise" id="kind-title">What clients say</h2>
    <ul class="kind">{kind}
    </ul>
  </section>
  <section class="part" aria-labelledby="why-title">
    <h2 class="part-title rise" id="why-title">Why us</h2>
    <ul class="whys">{whys}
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
    html = head(root, "Studio Lavan", "Studio Lavan is Lior and Arnon: websites, interfaces, AI visuals and motion for festivals, venues, cafés and musicians.", "home") + body
    save(SITE / "index.html", html)


def about():
    root = "../"
    two = "".join(f'<li class="a-one"><div class="person" data-person="{who}" aria-hidden="true"></div><div><h2>{who.title()}</h2><p class="a-line">{line}</p><p>{more}</p></div></li>' for who, line, more in ABOUT_TWO)
    spots = [f'<div class="a-city"><h2>{city}</h2><time data-clock="{zone}"></time><p>{who.title()}</p></div>' for who, city, zone in CITIES]
    flight = ('<svg class="a-flight" viewBox="0 0 300 120" aria-hidden="true"><path class="dash" d="M8 96Q90 10 160 52T292 40"/>'
              '<g class="fly"><path d="M-22 -4 20 -14 4 14 -4 2ZM20 -14 -4 2 -4 11 1 7"/></g></svg>')
    how = "".join(f'<li><svg viewBox="0 0 200 130" aria-hidden="true">{art}</svg><strong>{title}</strong><span>{line}</span></li>' for title, line, art in ABOUT_HOW)
    make = "".join(f"<li>{esc(m)}</li>" for m in MAKE)
    privacy = ('<p class="mute privacy">This site counts visits without cookies and stores nothing that identifies you.</p>'
               if UMAMI_ID else "")
    body = f"""{wordmark(root, small=True)}{chrome(root, "about")}
<main id="main" class="about-page">
  <div class="a-open">
    <div data-scene="desk"></div>
    <h1>{ABOUT[0].replace(". ", ".<br>", 1)}</h1>
    <p>{ABOUT[1]}</p>
  </div>
  <script src="{root}{asset('js/desk.js')}" defer></script>
  <script src="{root}{asset('js/people.js')}" defer></script>
  <ul class="a-two">{two}</ul>
  <div class="a-together"><p>{ABOUT_TOGETHER}</p><ul>{make}</ul></div>
  <div class="a-cities">{spots[0]}{flight}{spots[1]}<p class="a-line">{ABOUT_CITIES}</p></div>
  <h2 class="c-title">How we work</h2>
  <ol class="a-how">{how}</ol>
  <div class="a-name"><p>{ABOUT_NAME[0]}</p><p>{ABOUT_NAME[1]}</p><a class="big-button" href="{root}contact/">Say hi</a></div>
  {now_line(0)}{privacy}
  <p class="legal">© {YEAR} Studio Lavan</p>
</main>
</body>
</html>
"""
    out = SITE / "about" / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    save(out, head(root, "About — Studio Lavan", ABOUT[0], "about") + body)


def contact():
    root = "../"
    what = '<option value="">pick one</option>' + "".join(f"<option>{esc(w)}</option>" for w in LETTER_WHAT)
    steps = "".join(f'<li><span class="c-num">{clear_one(f"{k} ").strip()}</span><strong>{a}</strong> {b}</li>' for k, (a, b) in enumerate(NEXT, 1))
    # their business cards, live: the side with the two of them, waving
    icon = lambda d: f'<svg class="k-icon" viewBox="0 0 24 24" aria-hidden="true">{d}</svg>'
    cards = "".join(f'''
      <li class="card">
        <div class="card-face">
          <h2>{who.title()}</h2>
          <p><a href="mailto:{EMAIL}">{icon('<path d="M2.500 11 21.500 3 14.500 20.500 10.500 13.500ZM21.500 3 10.500 13.500"/>')}{EMAIL}</a></p>
          <p><a href="https://www.instagram.com/{INSTAGRAM}/" target="_blank" rel="noopener">{icon('<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><path d="M17 7V7.100"/>')}@{INSTAGRAM}</a></p>
          <p>{icon('<circle cx="12" cy="12" r="9"/><path d="M12 7V12L15.500 14"/>')}{city}, <time data-clock="{zone}"></time></p>
          <div class="person" data-person="{who}" aria-hidden="true"></div>
        </div>
      </li>''' for who, city, zone in CITIES)

    def blank(name, label, hint, more="", end="", kind="text"):
        return f'<span class="l-gap"><input name="{name}" type="{kind}" aria-label="{label}" placeholder="{hint}" maxlength="80"{more}>{end}</span>'

    body = f"""{wordmark(root, small=True)}{chrome(root, "contact")}
<main id="main" class="c-page">
  <div class="c-top">
    <div class="c-side">
      <h1>Write us a letter.</h1>
      <p>{CONTACT_TEXT}</p>
      <div data-scene="lior-plane"></div>
    </div>
    <form class="letter" data-to="{EMAIL}" data-key="{LETTER_KEY}" autocomplete="on">
      <p>Hi Lior and Arnon,</p>
      <p>I’m {blank("name", "Your name", "your name", ' required pattern=".*[^ ].*" title="Your name" autocomplete="name"')} from {blank("company", "Your company or project", "company or project", ' autocomplete="organization"', ".")}</p>
      <p>My email is {blank("email", "Your email", "you@email.com", ' required pattern="[^@ ]+@[^@ ]+[.][^@ ]+" title="An email we can write back to" autocomplete="email" inputmode="email"', ".", "email")}</p>
      <p>We need <select name="what" aria-label="What you need">{what}</select> for {blank("why", "What it is for", "what it’s for", end=",")} by {blank("when", "When you need it", "when", end=".")}</p>
      <p class="l-ps"><label for="ps">P.S.</label> <textarea id="ps" name="ps" rows="1" maxlength="1200" placeholder="anything else"></textarea></p>
      <div class="l-send"><button class="big-button" type="submit" data-umami-event="Contact letter">Send</button><span>Only your name and email are a must.</span></div>
      <input name="botcheck" type="checkbox" tabindex="-1" autocomplete="off" aria-hidden="true" hidden>
      <p class="l-after" role="status"><span></span> <button class="l-copy" type="button" hidden>Copy the letter</button></p>
      <svg class="l-plane" viewBox="0 0 60 40" aria-hidden="true"><path d="M3 18 57 4 34 36 25 24ZM57 4 25 24 24 35 31 30"/></svg>
    </form>
  </div>
  <h2 class="c-title">What happens next</h2>
  <ol class="c-next">{steps}</ol>
  <div class="c-find">
    {mail()}
    <ul class="cards">{cards}
    </ul>
  </div>
  <p class="legal">© {YEAR} Studio Lavan</p>
</main>
<script src="{root}{asset('js/lior-plane.js')}" defer></script>
<script src="{root}{asset('js/people.js')}" defer></script>
<script src="{root}{asset('js/contact.js')}" defer></script>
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
    """A project page, then the two of them telling the story between the pictures. What they say is in TALK.
    A film opens under the project's big name; several films stand side by side beside it. A picture opens on the left with the name and the text on its right, and the
    project's other pictures in one even row beneath; one or two of them fit under the text instead."""
    p = PROJECTS[i]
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
    split = kind0 != "film"
    more = p["reel"][1:] if split else []
    others = "".join(f'<figure style="--ar:{ratio(s_):.4f}">{img(root, scaled(s_, "row", 900, 3), esc(a_))}</figure>' for s_, _, a_ in more)
    others = others and f'<div class="p-more" style="--ar:{sum(ratio(s_) for s_, _, _ in more):.4f};--n:{len(more)}">{others}</div>'
    links = ""
    if p.get("site"):
        links += f'<a href="{p["site"][1]}" rel="noopener" data-umami-event="Live website" data-umami-event-project="{p["short"]}">{p["site"][0]}</a>'
    if p.get("archive"):
        links += f'<a href="{root}{p["archive"][1]}" data-umami-event="Archived website" data-umami-event-project="{p["short"]}">{p["archive"][0]}</a>'
    films = p.get("films", [])
    text = "".join(f"<p>{t}</p>" for t in ([p["description"]] if films else paras0 or [p["description"]]))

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

    # A chapter is one low band: the words (and whoever is talking) on the left, the work on the right.
    # Two neighbours that are not too wide share a band.
    def shape(item):
        kind, src = item[0], item[3]
        if kind in ("row", "range"):
            return sum(ratio(s_) for s_, _, _ in src)
        return ratio(src.rsplit(".", 1)[0] + ".jpg" if kind == "video" else src) if src and isinstance(src, str) else 1

    def small(n, item):
        return item[0] in ("img", "frame", "video", "row", "palette", "type") and shape(item) < 2.2

    bands_, k = [], 0
    while k < len(chapters):
        if k + 1 < len(chapters) and small(*chapters[k]) and small(*chapters[k + 1]):
            bands_.append(chapters[k:k + 2])
            k += 2
        else:
            bands_.append(chapters[k:k + 1])
            k += 1

    def cells(src):
        total = sum(ratio(s_) for s_, _, _ in src)
        figs = "".join(f'<figure style="--ar:{ratio(s_):.4f}">{img(root, s_, a_)}' + (f'<figcaption>{t_}</figcaption>' if t_ else "") + '</figure>' for s_, t_, a_ in src)
        return f'<div class="s-row" style="--ar:{total:.4f};--n:{len(src)}">{figs}</div>'

    def chapter(n, item, under=False):      # under: two side by side, so what they say goes under the pictures and the titles line up
        kind, _, _, src, alt, label, title, paras = item[:8]
        long = " is-long" if len(title) > 56 else ""
        words = (f'<h2 class="s-title{long}">{title}</h2>' if title else "") + (f'<div class="s-text">{"".join(f"<p>{t}</p>" for t in paras)}</div>' if paras else "")
        said = talk(*says[n]) if n in says else ""
        media = ""
        if kind in ("img", "frame", "video"):
            ar = shape(item)
            inner = video(root, src, alt) if kind == "video" else img(root, src, alt)
            media = browser(inner, ar) if kind == "frame" or label == "Website" else f'<div class="s-pic" style="--ar:{ar:.4f}">{inner}</div>'
        elif kind in ("row", "range"):
            # one row, or two when the pictures would come out too small
            if shape(item) > 5 and len(src) > 3:
                half = min(range(1, len(src)), key=lambda c: abs(sum(ratio(x[0]) for x in src[:c]) - shape(item) / 2))
                media = cells(src[:half]) + cells(src[half:])
            else:
                media = cells(src)
        elif kind == "facts":
            media = '<ul class="s-facts">' + "".join(f'<li><span class="f-big">{big}</span><span>{what}</span></li>' for big, what in src) + '</ul>'
        elif kind == "quote":
            media = '<div class="s-quotes">' + "".join(f'<blockquote><p>&ldquo;{t}&rdquo;</p><footer>{who}</footer></blockquote>' for t, who in src) + '</div>'
        elif kind == "palette":
            bands = ""
            for name, hexv, ink, share, note in p["palette"]:
                r, g, b = (int(hexv[k:k + 2], 16) for k in (1, 3, 5))
                light = " data-light" if (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255 > 0.85 else ""
                bands += (f'<li class="band"{light} style="--c:{hexv};--c-ink:{ink};--share:{share}"><span>{name}<small>{note}</small></span><span>{hexv}</span><span>{share}%</span></li>')
            media = f'<ul class="bands" aria-label="The palette, in proportion.">{bands}</ul>'
        elif kind == "type":
            for fam, stack, weight, sample, rtl, glyphs, weights in p["faces"]:
                d = ' dir="rtl" lang="he"' if rtl else ""
                media += (f'<div class="s-type-card" style="font-family:{stack};font-weight:{weight}"><p class="sample{" rtl" if rtl else ""}"{d}>{sample}</p>'
                          f'<p class="glyphs"{d}>{glyphs}</p><p class="about"><span>{fam}</span><span>{weights}</span></p></div>')
        return f'<div class="s-words">{words}{"" if under else said}</div><div class="s-media">{media}{said if under else ""}</div>'

    items = ""
    for band in bands_:
        if len(band) == 2:
            items += '\n  <section class="s-item is-pair">' + "".join(f'<div class="s-half">{chapter(*c, under=True)}</div>' for c in band) + '</section>'
        else:
            items += f'\n  <section class="s-item is-band">{chapter(*band[0])}</section>'

    credits = "".join(f"<div><dt>{role}</dt><dd>{who}</dd></div>" for role, who in p["credits"])
    a, l = says["open"]
    name = f'<h1 class="w-name"><span class="sr-only">{esc(p["name"])}</span><span aria-hidden="true">{esc(p["short"])}</span></h1>'
    cap = f'<span class="w-cap">{esc(p["services"])}</span>'
    about_it = f'<div class="s-text">{text}</div>\n    <p class="p-client">{p["meta"][-1]}</p>' + (f'<p class="p-links">{links}</p>' if links else "")
    duo = f'<div class="duo">{person("A")}<div class="duo-say">{bubble("A", a)}{bubble("L", l)}</div>{person("L")}</div>'
    pic = f'<div class="w-pic" style="--ar:{ratio(src0):.4f};--w:{w:.1f}">{lead}</div>'
    beside = len(more) < 3      # few enough to stand under the text
    if films:      # several films: what the project is, then all of them side by side
        cards = "".join(f'<li{" class=\"is-first\"" if not m else ""} style="--ar:{ratio(po):.4f}">{film(root, "assets/film/" + mp4, po, al)}<h2>{ti}</h2><p>{li}</p></li>'
                        for m, (po, mp4, ti, li, al) in enumerate(films))
        opening = f"""  <header class="w-item is-on p-open p-films">
    <div class="p-side">{name}{cap}
    {about_it}</div>
    <ol class="p-reel" style="--n:{len(films)}">{cards}</ol>
  </header>
  <section class="s-item p-intro">
    {duo}"""
    elif split:
        opening = f"""  <header class="w-item is-on p-open p-split">
    <div class="w-lead">{pic}</div>
    <div class="p-side">{name}{cap}
    {about_it}{others if beside else ""}</div>
  </header>{"" if beside else others}
  <section class="s-item p-intro">
    {duo}"""
    else:
        opening = f"""  <header class="w-item is-on p-open">
    {name}
    <div class="w-lead">{pic}{cap}</div>
    {about_it}
  </header>
  <section class="s-item p-intro">
    {duo}"""
    player = f'\n<script src="{root}{asset("js/player.js")}" data-face="{root}assets/img/clock/arnon.svg"></script>' if "<video" in items + opening else ""
    body = f"""{wordmark(root, small=True)}{chrome(root, p["slug"], root + "#" + p["slug"])}
<main id="main" class="case-main">
{opening}
  </section>{items}
  <section class="s-item"><h2 class="sr-only">Credits</h2><dl class="s-credits">{credits}</dl></section>
</main>
<script src="{root}{asset('js/people.js')}" defer></script>{player}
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


def menu():
    """js/menu.js: the menu the dog drags in, with the hero's drawing code and the projects' drawn boxes."""
    src = (SITE / "js/hero-animation.js").read_text(encoding="utf-8")
    kit = src[src.index("const INK"):src.index("function phoneIcon")]
    art = json.dumps({s: box_art(s, "{root}").replace(' loading="lazy"', "") for s in HOME_ORDER}, ensure_ascii=False)
    save(SITE / "js/menu.js", (SITE / "_build/menu.js").read_text(encoding="utf-8").replace("/*KIT*/", kit).replace("/*ART*/", art))


def desk():
    """js/desk.js: Arnon's typing loop (js/me-front.js) with Lior drawn beside him, so a new loop from Arnon brings her along."""
    js = (SITE / "js/me-front.js").read_text(encoding="utf-8")
    for old, new in (
        ("const PLANE_DUR", (SITE / "_build/desk.js").read_text(encoding="utf-8") + "const PLANE_DUR"),
        ("draw: t => drawFront(t), still: 0, label: 'A cartoon designer typing on a laptop'",
         "draw: t => drawDesk(t), still: 0, label: 'Arnon and Lior, drawn as cartoons, typing on their laptops side by side'"),
        ('[data-scene="me-front"]\')', '[data-scene="desk"]\')'),
        ("(window.StudioScenes ||= {})['me-front']", "(window.StudioScenes ||= {})['desk']"),
    ):
        assert js.count(old) == 1, f"js/me-front.js changed: {old!r}"
        js = js.replace(old, new)
    save(SITE / "js/desk.js", js)


def moved(old, new):
    """An address that was live before: send its visitors to the new one, or to the homepage."""
    to = f"../{new}/" if new else "../../"
    out = SITE / "work" / old / "index.html"
    out.parent.mkdir(parents=True, exist_ok=True)
    save(out, f"""<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<title>Studio Lavan</title>
<meta name="robots" content="noindex">
<link rel="canonical" href="https://lavan.studio/{f"work/{new}/" if new else ""}">
<meta http-equiv="refresh" content="0; url={to}">
</head>
<body><a href="{to}">This page has moved</a></body>
</html>
""")


film_page(SITE, save)      # js/hero.js
menu()      # first: every page links to it
home()
desk()
about()
contact()
for old in ("motion-studies", "motion-graphics", "posters-in-motion", "european-vacation"):
    moved(old, "motion-design")
moved("office-lights", "peretz-schloss")
moved("apps", "")      # taken down: to the homepage
people()
for i in range(len(PROJECTS)):
    case(i)
print("built:", ["index.html", "about/index.html", "contact/index.html"] + [f"work/{p['slug']}/index.html" for p in PROJECTS])
