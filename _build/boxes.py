# The work on the homepage: one drawn box per project. Black and white until you point at it, then its colours come in.
# slug: (box colour, second colour, pictures, drawing behind the pictures, drawing in front of them). All on a 360 x 240 field.
# A picture: (file, x, y, width, height, corner radius, turn in degrees, "film" to play the project's film there on hover, position of the crop, and --z to zoom in on it).
# In the drawings: class ink = black, w = white paper, a = white that takes the second colour.
GROUND = '<path d="M24 232H336"/>'
BOXES = {
    "tel-aviv-jazz": ("#ffdb06", "#7fcf8f", [("tlv/community-centres.jpg", 74, 26, 212, 119, 4, 0, "film", "")],
        GROUND + '<path d="M150 8V22M210 8V22"/><rect class="w" x="66" y="18" width="228" height="135" rx="11"/>',
        '<rect x="74" y="26" width="212" height="119" rx="4"/>'
        '<path class="a" d="M92 232V208Q92 194 106 194H138Q152 194 152 208V232ZM208 232V208Q208 194 222 194H254Q268 194 268 208V232Z"/><circle class="ink" cx="122" cy="177" r="13"/><path class="w" d="M216 184Q210 166 224 162 238 154 250 164 264 168 258 184 250 192 238 191 224 192 216 184Z"/>'
        '<path class="w" d="M310 232 306 206H336L332 232Z"/><path class="a" d="M320 206Q302 192 306 172 322 182 321 206 322 178 340 174 342 194 321 206Z"/><path class="ink" d="M40 60 44 70 55 71 47 78 50 89 40 83 30 89 33 78 25 71 36 70Z"/><path d="M322 88V62L340 57V83"/><circle class="ink" cx="317" cy="88" r="5"/><circle class="ink" cx="335" cy="83" r="5"/>'),
    "raanana-jazz": ("#52c8e3", "#f7ce46", [("raanana/billboard-cyrille-aimee.jpg", 88, 34, 184, 138, 2, 0, "", "")],
        GROUND + '<path class="w" d="M122 178H134V232H122ZM226 178H238V232H226Z"/><path d="M134 184 226 230M226 184 134 230"/><path d="M118 26V14M180 26V14M242 26V14"/><path class="a" d="M106 14H130L125 5H111ZM168 14H192L187 5H173ZM230 14H254L249 5H235Z"/><rect class="w" x="80" y="26" width="200" height="154" rx="5"/>',
        '<rect x="88" y="34" width="184" height="138" rx="2"/><path d="M68 180H292"/><path class="a" d="M290 232Q278 214 292 206 294 192 308 196 324 194 322 208 336 216 326 232Z"/>'
        '<circle class="w" cx="52" cy="176" r="8"/><path class="ink" d="M43 188H61L63 210H41Z"/><path d="M47 210V232M57 210V232M61 190 74 178"/>'),
    "motion-design": ("#b9a6f2", "#9be85c", [("motion-graphics/beagle.jpg", 48, 22, 104, 185, 9, 0, "film", "")],
        '<rect class="w" x="39" y="12" width="122" height="205" rx="18"/>',
        '<rect x="48" y="22" width="104" height="185" rx="9"/><path stroke-dasharray="2 9" d="M184 138Q206 20 236 138 256 66 280 138 294 100 310 138"/><circle class="a" cx="210" cy="60" r="17"/><ellipse class="w" cx="236" cy="142" rx="21" ry="11"/><circle class="a" cx="310" cy="136" r="15"/>'
        '<path d="M180 186H332M180 212H332"/><path class="ink" d="M206 176 216 186 206 196 196 186ZM262 176 272 186 262 196 252 186ZM316 176 326 186 316 196 306 186Z"/><rect class="ink" x="196" y="205" width="70" height="14" rx="4"/><path d="M236 166V226"/>'),
    "asaro": ("#d8ab78", "#f5efe6", [("asaro/sufganiyot-flyer.jpg", 98, 18, 104, 185, 2, 0, "", "")],
        GROUND + '<path class="w" d="M210 24 240 232H228L206 150Z"/><path class="w" d="M96 206H108L102 232H90ZM192 206H204L210 232H198Z"/><rect class="w" x="89" y="9" width="122" height="203" rx="7"/>',
        '<rect x="98" y="18" width="104" height="185" rx="2"/><path class="a" d="M252 170H314V190Q314 216 283 216 252 216 252 190Z"/><path d="M314 176Q334 174 331 190 328 203 310 202M242 224H326M270 154Q262 144 270 134T270 114M294 154Q286 144 294 134T294 114"/>'
        '<path class="a" d="M36 232Q22 206 46 202 70 206 60 232Z"/><path d="M40 210Q48 218 56 211M36 221Q48 228 61 220"/>'),
    "gig-posters": ("#f0828a", "#ffe14d", [("gig-posters/roni-eytan-june-tour-blue.jpg", 26, 56, 104, 130, 0, -6, "", ""), ("gig-posters/sirkis-red.jpg", 232, 58, 104, 130, 0, 5, "", ""), ("gig-posters/alon-near-quintet.jpg", 134, 24, 94, 167, 0, -1, "", "")],
        GROUND + '<path d="M20 22H52M60 22H92M36 36H68M282 24H314M298 38H330M270 38H290M28 206H60M44 220H76M276 210H308M260 222H292"/>',
        '<g transform="rotate(-8 74 56)"><rect class="a" x="58" y="46" width="34" height="14"/></g><g transform="rotate(4 181 24)"><rect class="a" x="164" y="16" width="34" height="14"/></g><g transform="rotate(9 288 58)"><rect class="a" x="272" y="48" width="34" height="14"/></g>'),
    "4m": ("#ffa44a", "#ffe9c9", [("4m/thermal-drone.jpg", 86, 94, 188, 106, 3, 0, "film", "")],
        '<rect class="w" x="78" y="86" width="204" height="122" rx="8"/><path d="M166 44 98 86M194 44 262 86"/><path d="M40 232H132M150 232H262M282 232H320"/>',
        '<rect x="78" y="86" width="204" height="122" rx="8"/><rect x="86" y="94" width="188" height="106" rx="3"/><path d="M154 32H106V18M206 32H254V18"/><ellipse class="a" cx="106" cy="16" rx="34" ry="6"/><ellipse class="a" cx="254" cy="16" rx="34" ry="6"/>'
        '<rect class="w" x="152" y="20" width="56" height="26" rx="12"/><circle class="ink" cx="180" cy="34" r="6"/><path d="M46 74Q36 66 46 58M34 82Q18 66 34 50M314 74Q324 66 314 58M326 82Q342 66 326 50"/>'),
    "musician-websites": ("#8fbceb", "#fff3a8", [("musician-websites/amit-1.jpg", 66, 38, 196, 141, 3, 0, "", "")],
        '<rect class="w" x="56" y="28" width="216" height="162" rx="11"/>',
        '<rect x="66" y="38" width="196" height="141" rx="3"/><path class="a" d="M32 190H296L284 210H44Z"/><path d="M146 190Q150 198 164 198T182 190"/><path d="M302 118V68L336 58V108M302 82 336 72M20 92V52L34 60"/><ellipse class="ink" cx="294" cy="119" rx="9" ry="7"/><ellipse class="ink" cx="328" cy="109" rx="9" ry="7"/><ellipse class="ink" cx="13" cy="93" rx="8" ry="6"/><path d="M16 232H340"/>'),
    "adir-capital": ("#6fd3c0", "#ff9a78", [("adir-capital/poster.jpg", 74, 34, 212, 119, 0, 0, "film", "")],
        GROUND + '<rect class="w" x="66" y="26" width="228" height="135"/><path d="M180 160V206M180 188 144 232M180 188 216 232"/>',
        '<path d="M66 26V161H294V26"/><rect class="ink" x="56" y="14" width="248" height="13" rx="6"/><path d="M168 161H192"/><g transform="translate(-6 0)"><rect class="a" x="262" y="190" width="72" height="42" rx="3"/><path class="w" d="M260 184 328 162 332 174 264 190Z"/><path class="ink" d="M274 179 286 175 291 182 279 186ZM298 171 310 167 315 175 303 179Z"/><path d="M272 206H324M272 218H306"/></g>'),
    "petting": ("#f59a3c", "#ffe08a", [("petting/pug.jpg", 48, 22, 104, 185, 9, 0, "film", "")],
        GROUND + '<rect class="w" x="39" y="12" width="122" height="205" rx="18"/>',
        '<rect x="48" y="22" width="104" height="185" rx="9"/>'
        # two hands' worth of food for one bowl, and the dog who had both
        '<path class="a" d="M196 232 206 198H312L322 232Z"/><path class="ink" d="M206 198Q214 180 230 186 240 172 256 180 272 170 284 184 304 180 312 198Z"/>'
        '<g transform="translate(259 217)"><ellipse class="ink" cx="0" cy="4" rx="6" ry="4.6"/><circle class="ink" cx="-7.500" cy="-2" r="2.4"/><circle class="ink" cx="-2.600" cy="-6" r="2.4"/><circle class="ink" cx="2.600" cy="-6" r="2.4"/><circle class="ink" cx="7.500" cy="-2" r="2.4"/></g>'
        '<g transform="rotate(-24 222 92)"><rect class="w" x="200" y="62" width="44" height="60" rx="4"/><path class="a" d="M200 78H244V104H200Z"/></g><g transform="rotate(24 298 92)"><rect class="w" x="276" y="62" width="44" height="60" rx="4"/><path class="a" d="M276 78H320V104H276Z"/></g>'
        '<path stroke-dasharray="2 9" d="M240 130 250 164M280 130 270 164"/>'),
    "peretz-schloss": ("#f7c4d4", "#ff9a78", [("peretz-schloss/box-houses.jpg", 94, 110, 172, 99, 0, 0, "film", "")],      # its film is cut so the name, misspelled in it, stays out
        GROUND + '<path class="w" d="M228 66V28H250V84Z"/><path class="w" d="M82 98H278V232H82Z"/><path class="w" d="M292 172H334V232H292Z"/><path class="a" d="M284 174 313 146 342 174Z"/>',
        '<rect x="94" y="110" width="172" height="99"/><path class="a" d="M58 98 180 16 302 98Z"/><circle class="w" cx="180" cy="64" r="13"/><path d="M180 51V77M167 64H193M303 232V196H323V232M82 220H278"/><path class="a" d="M42 206Q20 204 25 180 29 160 42 152 55 160 59 180 64 204 42 206Z"/><path d="M42 232V186"/>'),
}

# "Why us": (title, line, pictures, drawing behind them, drawing in front), drawn on the same field
WHYS = [
    ("2 people", "You talk to the people who draw it. No account managers.", [],
        '<path d="M6 232H354"/>'
        '<path class="ink" d="M10 232V196Q10 170 36 170H46Q72 170 72 196V232Z"/><path class="w" d="M84 232 92 184Q95 168 110 168H134Q149 168 152 184L160 232ZM112 168 122 182 132 168"/>'
        '<path class="w" d="M284 232V198Q284 172 310 172H322Q348 172 348 198V232Z"/>',
        '<image href="assets/img/clock/arnon.svg" x="7.7" y="101.9" width="66.7" height="68.1"/><image href="assets/img/clock/lior.svg" x="71.4" y="79.6" width="101.2" height="92.4"/>'
        '<circle class="w" cx="316" cy="136" r="31"/><path d="M288 124Q296 100 318 102 340 104 345 124 330 122 320 112 308 124 288 124Z" class="ink"/><path d="M303 147Q312 158 324 148"/><g class="ink"><circle cx="304" cy="135" r="1.6"/><circle cx="321" cy="135" r="1.6"/></g>'
        '<path class="string" d="M192 143Q229 188 262 143"/><path class="w" d="M170 131 191 133V153L170 156ZM284 131 263 133V153L284 156Z"/><path d="M150 186Q172 184 180 158M288 194Q274 186 274 158"/>'
        '<path class="w" d="M212 34H300Q314 34 314 48V70Q314 84 300 84H296L304 98 280 84H212Q198 84 198 70V48Q198 34 212 34Z"/><text x="256" y="69">Hello?</text>'),
    ("1 idea, every size", "The Tel Aviv festival looks like itself on a billboard, a balcony screen and a phone.",
        [("video/tlv-balcony-screen.jpg", 20, 24, 320, 23, 0, 0, "", ""), ("img/tlv/key-art.jpg", 28, 82, 188, 106, 2, 0, "", ""), ("img/tlv/main-poster.jpg", 262, 98, 68, 118, 7, 0, "", "")],
        '<path d="M6 232H354M12 8H348"/><path class="hang" d="M30 8V20M75 8V20M120 8V20M165 8V20M210 8V20M255 8V20M300 8V20M330 8V20"/><path d="M62 192V232M182 192V232M62 232 182 196M182 232 62 196"/><rect class="w" x="21" y="75" width="202" height="120" rx="6"/><rect class="w" x="254" y="88" width="84" height="144" rx="14"/>',
        '<rect class="hang" x="20" y="24" width="320" height="23"/><rect x="28" y="82" width="188" height="106" rx="2"/><rect x="262" y="98" width="68" height="118" rx="7"/><path d="M288 224H304"/>'),
    ("0 surprises", "We build what we design, so what you approve is what goes live.", [],
        '',
        '<g stroke-dasharray="7 7"><rect x="8" y="34" width="146" height="184" rx="10"/></g><path d="M9 58Q80 56 153 59M24 74 138 73 139 130 23 131ZM24 74 139 130M138 73 23 131M24 148Q60 146 104 149M25 162Q80 160 136 163M24 182Q50 180 76 182 78 192 76 200 50 202 25 200 22 190 24 182Z"/>'
        '<path d="M168 116H190M168 130H190"/>'
        '<rect class="w" x="206" y="34" width="146" height="184" rx="10"/><path class="ink" d="M206 58V44Q206 34 216 34H342Q352 34 352 44V58Z"/><g fill="#fff" stroke="none"><circle cx="219" cy="46" r="3.4"/><circle cx="230" cy="46" r="3.4"/><circle cx="241" cy="46" r="3.4"/></g>'
        '<rect x="222" y="73" width="115" height="58"/><path class="ink hills" d="M223 130 252 98 272 118 294 88 336 130Z"/><circle class="ink sun" cx="244" cy="88" r="5"/><path class="ln1" pathLength="1" stroke-width="6" d="M224 149H300"/><path class="ln2" pathLength="1" d="M223 163H335"/><rect class="ink btn" x="222" y="181" width="54" height="20" rx="10"/>'
        '<circle class="w" cx="338" cy="212" r="19"/><path class="tick" pathLength="1" d="M329 212 336 220 348 204"/>'),
]
