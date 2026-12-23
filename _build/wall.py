"""Who we worked with: the family wall. Every client hangs in a frame over the sofa where Arnon and Lior sit.

FRAMES: logo file -> (black frame, place on a computer, place on a phone); a place is centre x, centre y, width, height,
in units of a wall 1400 wide (WALL_HIGH high) on a computer and 380 wide on a phone. css/site.css turns them into sizes.
"""

WALL_HIGH, WALL_HIGH_PHONE = 352, 384
FRAMES = {
    "tel-aviv-yafo.png": (False, (140, 86, 190, 110), (68, 48, 124, 70)),
    "raanana-city.png": (True, (330, 96, 104, 132), (174, 56, 68, 86)),
    "tel-aviv-jazz.png": (False, (486, 92, 112, 128), (345, 55, 62, 82)),
    "teder.png": (False, (640, 82, 120, 112), (262, 53, 84, 80)),
    "asaro.svg": (True, (842, 74, 216, 92), (82, 138, 150, 60)),
    "plasan.png": (False, (1080, 76, 190, 70), (228, 130, 116, 44)),
    "raanana-jazz.png": (False, (1290, 104, 150, 120), (200, 208, 94, 80)),
    "mindwayz.svg": (False, (150, 226, 206, 80), (74, 206, 134, 46)),
    "muza.png": (True, (340, 250, 138, 112), (306, 242, 92, 76)),
    "petting.png": (False, (1080, 200, 186, 86), (74, 274, 130, 58)),
    "a-la-rampa.png": (False, (520, 238, 114, 114), (298, 334, 78, 78)),
    "peretz-schloss.png": (True, (676, 216, 110, 108), (196, 306, 74, 74)),
    "raanana-music-center.png": (True, (846, 206, 204, 108), (76, 348, 136, 64)),
    "wolf.png": (False, (1262, 262, 110, 132), (338, 148, 66, 84)),
}


def heads():
    """Both faces at the same size, forehead to chin (see .face-arnon in css/site.css)."""
    f = 74
    hw, hh, k = f * 90 / 89.1, f * 92 / 89.1, f / 120
    return (f'<image href="assets/img/clock/arnon.svg" x="{588 - hw / 2:.1f}" y="{104 - hh / 2:.1f}" width="{hw:.1f}" height="{hh:.1f}"/>',
            her("hair", k), her("locks", k), her("head", k))


def her(part, k):
    """Lior's head from the clock drawing, which cuts her hair at the chin. Here it is whole: behind her, and two locks over her shoulders."""
    svg = (SITE / "assets/img/clock/lior.svg").read_text(encoding="utf-8")
    hair, head = svg.split('<g clip-path="url(#c)">')[1].rsplit("</svg>", 1)[0].split("</g>", 1)
    at = f'transform="translate({812 + 4 * k:.1f} {104 - 5 * k - k:.1f}) scale({k:.4f})" stroke="none"'
    if part == "locks":
        return ('<clipPath id="locks"><path d="M-110 30H-31Q-20 60-27 92-31 116-24 140H-110ZM110 30H31Q20 60 27 92 31 116 24 140H110Z"/></clipPath>'
                f'<g {at}><g clip-path="url(#locks)">{hair}</g></g>')
    return f'<g {at}>{hair if part == "hair" else head}</g>'


HIS, HAIR, LOCKS, HER = heads()
ROOM = ('<svg class="room" viewBox="0 0 1400 336" aria-hidden="true">'
        '<path d="M20 322H1380"/>'
        # a lamp and a plant
        '<path d="M1160 322V126M1128 322H1192"/><path class="w" d="M1120 128 1137 74H1183L1200 128Z"/>'
        '<path class="w" d="M250 262Q222 226 228 184 254 210 250 262 254 200 284 172 288 222 250 262Z"/><path class="w" d="M222 262H280L271 322H231Z"/>'
        # the sofa
        '<path class="w" d="M440 300V126Q440 84 484 84H916Q960 84 960 126V300Z"/><path d="M700 86V214"/>'
        '<path d="M418 306V322M982 306V322"/><path class="w" d="M446 214H954V308H446Z"/><path d="M446 246H954M700 214V246"/>'
        '<path class="w" d="M396 308V182Q396 154 424 154 452 154 452 182V308ZM948 308V182Q948 154 976 154 1004 154 1004 182V308Z"/>'
        # Arnon: black shirt, light trousers, one foot tapping
        '<g><path class="w" d="M548 214Q546 204 560 202H616Q630 204 628 214L626 246H550Z"/>'
        '<path class="w" d="M550 222Q546 232 548 250L553 306H579L584 240"/><path class="w" d="M592 240 597 306H623L628 250Q630 232 626 222"/><path d="M588 214V238M556 238Q566 232 578 236M598 236Q610 232 620 238"/>'
        '<path class="w" d="M553 305Q536 306 532 321H580V305Z"/><g class="tap"><path class="w" d="M597 305V321H644Q640 306 623 305Z"/></g>'
        '<path class="k" d="M546 216Q540 166 562 150 588 140 614 150 636 166 630 216Q588 222 546 216Z"/>'
        '<path class="w" d="M541 176Q528 200 548 219 558 226 566 220 566 212 556 208 548 198 552 180"/><path class="w" d="M635 176Q648 200 628 219 618 226 610 220 610 212 620 208 628 198 624 180"/>'
        '<path class="k" d="M562 150Q536 158 537 186L556 190ZM614 150Q640 158 639 186L620 190Z"/><circle class="w" cx="608" cy="172" r="4" stroke="none"/>' + HIS + '</g>'
        # Lior: her buttoned dress, bare legs that swing
        '<g>' + HAIR + '<g class="swing"><path class="w" d="M786 232 789 298H802L804 232Z"/><path class="w" d="M789 297Q772 298 769 312H803V297Z"/></g>'
        '<g class="swing two"><path class="w" d="M820 232 822 298H835L838 232Z"/><path class="w" d="M821 297V312H855Q852 298 835 297Z"/></g>'
        '<path class="w" d="M786 156Q812 146 838 156L846 206Q866 220 866 243 812 253 758 243 758 220 778 206Z"/><path d="M778 206Q812 212 846 206"/><path stroke-dasharray="5 7" d="M760 234Q812 244 864 234"/>'
        '<path d="M797 152 812 172 827 152"/><rect x="822" y="180" width="14" height="14" rx="1"/><g class="k" stroke="none"><circle cx="812" cy="184" r="2.4"/><circle cx="812" cy="198" r="2.4"/><circle cx="812" cy="226" r="2.4"/></g>'
        '<path class="w" d="M786 156Q764 172 768 200 772 222 796 226 804 226 804 219 802 213 794 213 780 210 780 196L784 182"/><path class="w" d="M838 156Q860 172 856 200 852 222 828 226 820 226 820 219 822 213 830 213 844 210 844 196L840 182"/>' + LOCKS + HER + '</g></svg>')


def frame(f, name, slug):
    black, big, small = FRAMES[f]
    spot = ";".join(f"--d{k}:{a};--p{k}:{b}" for k, a, b in zip("xywh", big, small))
    tag, href = ("a", f' href="work/{slug}/"') if slug else ("div", "")
    return (f'<li style="{spot}"><{tag} class="client{" is-black" if black else ""}"{href}><svg viewBox="0 0 100 14" preserveAspectRatio="none" aria-hidden="true"><path d="M0 14 50 1 100 14"/></svg>'
            f'<span><img src="assets/img/clients/{f}" alt="{name}" decoding="async"></span></{tag}></li>')
