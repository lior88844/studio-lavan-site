"""Who we worked with: a laundry line. Every client is a piece of washing with its logo on it.

A garment is (width, height, drawing, pegs along the line, where the logo goes: centre x, centre y, widest, highest).
WASH says who is on what, in the order they hang. js/site.js makes the line move, and lets a visitor pull it.
"""

GARMENTS = {
    "towel": (170, 192, '<path class="c" d="M6 6Q85 10 164 6L162 186Q85 191 8 186Z"/><path d="M8 26Q85 30 163 26M8 34Q85 38 163 34M8 154Q85 159 162 154M8 163Q85 168 162 163"/>', (24, 146), (85, 95, 126, 78)),
    "tee": (170, 172, '<path class="c" d="M50 7Q85 32 120 7L150 22 168 62 138 76 131 60Q134 118 136 164 85 170 34 165 37 112 39 60L32 76 2 62 20 22Z"/><path d="M42 11Q85 46 128 11"/>', (38, 132), (85, 102, 80, 74)),
    "ringer": (170, 172, '<path class="c" d="M50 7Q85 32 120 7L150 22 168 62 138 76 131 60Q134 118 136 164 85 170 34 165 37 112 39 60L32 76 2 62 20 22Z"/><path d="M42 11Q85 46 128 11M7 52 36 66M163 52 134 66M35 154Q85 160 135 153"/>', (38, 132), (85, 100, 72, 60)),
    "sweater": (230, 176, '<path class="c" d="M86 7Q115 30 144 7L176 20Q196 72 212 142L188 149Q176 112 167 74L171 168Q115 173 59 168L63 74Q54 112 42 149L18 142Q34 70 54 20Z"/><path d="M78 10Q115 42 152 10M22 129 47 137M208 129 183 137M60 154Q115 159 170 154M76 157V168M96 158V170M116 158V170M136 158V169M154 157V168"/>', (74, 156), (115, 94, 98, 60)),
    "tank": (136, 174, '<path class="c" d="M30 6H46Q46 48 68 48 90 48 90 6H106Q104 52 128 66L126 168Q68 173 10 168L8 66Q32 52 30 6Z"/><path d="M10 157Q68 162 126 157"/>', (38, 98), (68, 106, 84, 80)),
    "dress": (170, 218, '<path class="c" d="M50 6H62Q64 34 85 34 106 34 108 6H120Q118 44 126 56 120 78 120 92L164 204Q85 218 6 204L50 92Q50 78 44 56 52 44 50 6Z"/><path d="M50 92Q85 98 120 92M50 101Q85 107 120 101"/><path stroke-dasharray="5 7" d="M12 194Q85 208 158 194"/>', (56, 114), (85, 151, 68, 70)),
    "apron": (156, 202, '<path d="M52 32Q52 7 78 7 104 7 104 32"/><path d="M12 104Q-4 120 10 140M144 104Q160 120 146 140"/><path class="c" d="M48 31Q78 35 108 31L112 82Q134 90 144 104L140 194Q78 200 16 194L12 104Q22 90 44 82Z"/><path d="M56 48H100M56 48V74Q78 80 100 74V48"/>', (78,), (78, 136, 112, 60)),
    "shorts": (170, 130, '<path class="c" d="M22 6Q85 10 148 6L166 118Q130 127 94 122L85 80 76 122Q40 127 4 118Z"/><path class="t" d="M20 21Q85 25 150 21M8 108Q42 116 76 111M162 108Q128 116 94 111"/>', (38, 132), (85, 50, 110, 40)),
    "pants": (150, 230, '<path class="c" d="M24 6Q75 10 126 6L146 220Q118 227 97 222L76 104 53 222Q32 227 4 220Z"/><path d="M22 21Q75 25 128 21M7 206Q32 212 56 207M143 206Q118 212 94 207"/>', (38, 112), (75, 61, 76, 58)),
    "fringe": (166, 160, '<path d="M10 138V156M24 139V157M38 140V158M52 141V158M66 141V159M80 141V159M94 141V159M108 141V158M122 140V158M136 140V157M150 139V157"/><path class="c" d="M6 6Q83 10 160 6L158 138Q83 143 8 138Z"/><path d="M8 122Q83 127 158 122"/>', (22, 144), (83, 66, 126, 70)),
    "pillow": (146, 142, '<path class="c" d="M8 6Q73 12 138 6 134 70 139 132 73 138 7 133 12 70 8 6Z"/><path stroke-dasharray="5 7" d="M20 20Q73 25 126 20 123 70 127 120 73 125 19 121 23 70 20 20Z"/>', (22, 124), (73, 71, 62, 62)),
    "sheet": (240, 176, '<path class="c" d="M6 6Q60 18 120 6 180 18 234 6L230 160Q198 171 166 161 136 151 106 162 62 173 10 161Z"/><path d="M34 24Q30 52 36 72M206 24Q211 50 205 76M60 150Q64 136 61 122M182 150Q178 138 181 126"/>', (14, 120, 226), (120, 84, 144, 84)),
    "socks": (112, 92, '<path class="c k" d="M12 6H36V46Q38 58 52 62 64 68 58 80 54 86 30 84 10 80 12 58Z"/><path class="c k" d="M64 6H88V46Q90 58 104 62 114 70 108 80 104 86 82 84 62 80 64 58Z"/><path class="t" d="M13 20H35M65 20H87"/>', (24, 76), None),
    "sock": (64, 92, '<path class="c" d="M12 6H36V46Q38 58 52 62 64 68 58 80 54 86 30 84 10 80 12 58Z"/><path d="M12 20H36M12 28H36M44 84Q46 72 58 70"/>', (24,), None),
}

# (garment, logo file, black cloth with the logo in white)
WASH = [
    ("towel", "tel-aviv-yafo.png", False), ("tee", "raanana-city.png", False), ("dress", "tel-aviv-jazz.png", False), ("tee", "teder.png", True),
    ("apron", "asaro.svg", False), ("sweater", "plasan.png", False), ("socks", None, True), ("ringer", "raanana-jazz.png", False), ("shorts", "mindwayz.svg", True),
    ("pants", "muza.png", False), ("fringe", "petting.png", False), ("tee", "a-la-rampa.png", False), ("pillow", "peretz-schloss.png", False),
    ("sheet", "raanana-music-center.png", False), ("tank", "wolf.png", False), ("sock", None, False),
]


def cloth(kind, black, logo="", ratio=1):
    """One piece of washing. logo: the <img> as a template that takes style=…; ratio: the logo's width over its height."""
    w, h, art, pegs, spot = GARMENTS[kind]
    if spot:
        x, y, mw, mh = spot
        lw = min(mw, mh * ratio)
        lh = lw / ratio
        logo = logo.replace("STYLE", f"left:{(x - lw / 2) / w:.2%};top:{(y - lh / 2) / h:.2%};width:{lw / w:.2%}")
    peg = "".join(f'<rect x="{p - 4.5}" y="-7" width="9" height="23" rx="2.5"/><path d="M{p - 4.5} 3H{p + 4.5}"/>' for p in pegs)
    return (f'<span class="wash{" is-black" if black else ""}" style="--w:{w};--at:{h}"><span class="blow">'
            f'<svg viewBox="0 0 {w} {h}" aria-hidden="true">{art}</svg>{logo}</span><svg class="pegs" viewBox="0 0 {w} {h}" aria-hidden="true">{peg}</svg></span>')
