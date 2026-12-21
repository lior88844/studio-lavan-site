# The work on the homepage: one drawn box per project. Black and white until you point at it, then its colours come in.
# slug: (box colour, second colour, pictures, drawing behind the pictures, drawing in front of them). All on a 360 x 240 field.
# A picture: (file, x, y, width, height, corner radius, turn in degrees, "film" to play the project's film there on hover, position of the crop, and --z to zoom in on it).
# In the drawings: class ink = black, w = white paper, a = white that takes the second colour.
GROUND = '<path d="M24 232H336"/>'
BOXES = {
    "tel-aviv-jazz": ("#ffdb06", "#7fcf8f", [("tlv/sign-main.jpg", 90, 88, 180, 114, 3, 0, "", "")],
        GROUND + '<path class="w" d="M160 232Q170 150 162 66H198Q190 150 200 232Z"/><path class="a" d="M70 84Q38 84 44 58 46 34 76 36 84 8 124 14 150-6 188 8 226-4 250 18 290 14 296 42 326 50 312 76 304 92 280 86 230 98 180 90 120 98 70 84Z"/>'
        '<path d="M96 52Q108 40 122 48M206 34Q222 24 236 34M250 62Q262 54 274 62"/>',
        '<rect x="90" y="88" width="180" height="114" rx="3"/><path class="ink" d="M334 104Q318 108 318 122 320 136 336 138 324 126 334 104ZM40 120 43 128 51 129 45 134 47 142 40 138 33 142 35 134 29 129 37 128Z"/><path d="M52 232Q50 218 44 212M56 232Q58 216 64 210M300 232Q298 220 292 214"/>'),
    "posters-in-motion": ("#4fc4b4", "#fff06a", [("posters-in-motion/roni-eytan.jpg", 131, 18, 98, 174, 3, 0, "film", "")],
        GROUND + '<path class="w" d="M162 200H198V232H162Z"/><rect class="w" x="122" y="9" width="116" height="192" rx="9"/>',
        '<rect x="131" y="18" width="98" height="174" rx="3"/><path d="M104 62Q90 105 104 148M84 44Q60 105 84 166M256 62Q270 105 256 148M276 44Q300 105 276 166"/><circle class="a" cx="238" cy="194" r="20"/><path class="ink" d="M232 185 248 194 232 203Z"/>'),
    "raanana-jazz": ("#52c8e3", "#f7ce46", [("raanana/billboard-cyrille-aimee.jpg", 88, 34, 184, 138, 2, 0, "", "")],
        GROUND + '<path class="w" d="M122 178H134V232H122ZM226 178H238V232H226Z"/><path d="M134 184 226 230M226 184 134 230"/><path d="M118 26V14M180 26V14M242 26V14"/><path class="a" d="M106 14H130L125 5H111ZM168 14H192L187 5H173ZM230 14H254L249 5H235Z"/><rect class="w" x="80" y="26" width="200" height="154" rx="5"/>',
        '<rect x="88" y="34" width="184" height="138" rx="2"/><path d="M68 180H292"/><path class="a" d="M290 232Q278 214 292 206 294 192 308 196 324 194 322 208 336 216 326 232Z"/>'
        '<circle class="w" cx="52" cy="176" r="8"/><path class="ink" d="M43 188H61L63 210H41Z"/><path d="M47 210V232M57 210V232M61 190 74 178"/>'),
    "motion-graphics": ("#b9a6f2", "#9be85c", [("motion-graphics/beagle.jpg", 48, 22, 104, 185, 9, 0, "film", "")],
        '<rect class="w" x="39" y="12" width="122" height="205" rx="18"/>',
        '<rect x="48" y="22" width="104" height="185" rx="9"/><path stroke-dasharray="2 9" d="M184 138Q206 20 236 138 256 66 280 138 294 100 310 138"/><circle class="a" cx="210" cy="60" r="17"/><ellipse class="w" cx="236" cy="142" rx="21" ry="11"/><circle class="a" cx="310" cy="136" r="15"/>'
        '<path d="M180 186H332M180 212H332"/><path class="ink" d="M206 176 216 186 206 196 196 186ZM262 176 272 186 262 196 252 186ZM316 176 326 186 316 196 306 186Z"/><rect class="ink" x="196" y="205" width="70" height="14" rx="4"/><path d="M236 166V226"/>'),
    "asaro": ("#d8ab78", "#f5efe6", [("asaro/sufganiyot-flyer.jpg", 98, 18, 104, 185, 2, 0, "", "")],
        GROUND + '<path class="w" d="M210 24 240 232H228L206 150Z"/><path class="w" d="M96 206H108L102 232H90ZM192 206H204L210 232H198Z"/><rect class="w" x="89" y="9" width="122" height="203" rx="7"/>',
        '<rect x="98" y="18" width="104" height="185" rx="2"/><path class="a" d="M252 170H314V190Q314 216 283 216 252 216 252 190Z"/><path d="M314 176Q334 174 331 190 328 203 310 202M242 224H326M270 154Q262 144 270 134T270 114M294 154Q286 144 294 134T294 114"/>'
        '<path class="a" d="M36 232Q22 206 46 202 70 206 60 232Z"/><path d="M40 210Q48 218 56 211M36 221Q48 228 61 220"/>'),
    "european-vacation": ("#ffc94d", "#f58fbd", [("european-vacation/airplane.jpg", 118, 26, 124, 188, 54, 0, "film", "50% 50%")],
        '<path d="M0 34Q58 42 58 120 58 198 0 206M0 54Q40 62 40 120 40 178 0 186M360 34Q302 42 302 120 302 198 360 206M360 54Q320 62 320 120 320 178 360 186"/><rect class="a" x="92" y="4" width="176" height="232" rx="78"/><rect class="w" x="106" y="15" width="148" height="210" rx="66"/>',
        '<rect x="118" y="26" width="124" height="188" rx="54"/><path class="w" d="M120 70Q124 28 172 26H188Q236 28 240 70Z"/><path d="M168 60H192"/>'),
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
    "office-lights": ("#a9c0f5", "#ffe45c", [("office-lights/poster.jpg", 134, 48, 92, 124, 2, 0, "film", "100% 42%")],
        GROUND + '<path class="w" d="M96 26H264V232H96Z"/><path d="M88 26H272M124 26V8M124 14H140M214 26V14H240V26"/>',
        '<rect x="134" y="48" width="92" height="124" rx="2"/><path class="a" d="M106 48H124V66H106ZM106 82H124V100H106ZM106 116H124V134H106ZM106 150H124V168H106ZM236 48H254V66H236ZM236 82H254V100H236ZM236 116H254V134H236ZM236 150H254V168H236ZM106 188H138V208H106ZM222 188H254V208H222Z"/><path class="ink" d="M164 232V192H196V232Z"/>'
        '<path d="M310 232V170M44 232V196"/><circle class="a" cx="310" cy="160" r="12"/><path class="a" d="M44 206Q26 204 30 186 32 172 44 166 56 172 58 186 62 204 44 206Z"/><path class="ink" d="M58 44Q40 48 40 64 42 80 60 82 46 68 58 44Z"/>'),
    "adir-capital": ("#6fd3c0", "#ff9a78", [("adir-capital/poster.jpg", 74, 34, 212, 119, 0, 0, "film", "")],
        GROUND + '<rect class="w" x="66" y="26" width="228" height="135"/><path d="M180 160V206M180 188 144 232M180 188 216 232"/>',
        '<path d="M66 26V161H294V26"/><rect class="ink" x="56" y="14" width="248" height="13" rx="6"/><path d="M168 161H192"/><g transform="translate(-6 0)"><rect class="a" x="262" y="190" width="72" height="42" rx="3"/><path class="w" d="M260 184 328 162 332 174 264 190Z"/><path class="ink" d="M274 179 286 175 291 182 279 186ZM298 171 310 167 315 175 303 179Z"/><path d="M272 206H324M272 218H306"/></g>'),
    "apps": ("#a9c79e", "#f4c77b", [("apps/fairtips-start.jpg", 88, 16, 90, 195, 11, 0, "", ""), ("apps/pact-today.jpg", 200, 28, 90, 195, 11, 0, "", "")],
        '<rect class="w" x="80" y="8" width="106" height="211" rx="19"/><rect class="w" x="192" y="20" width="106" height="211" rx="19"/>',
        '<rect x="88" y="16" width="90" height="195" rx="11"/><rect x="200" y="28" width="90" height="195" rx="11"/><circle class="a" cx="46" cy="196" r="22"/><circle cx="46" cy="196" r="14"/><circle class="a" cx="62" cy="152" r="16"/><path d="M62 145V159M42 189H50M42 196H50M42 203H50"/><circle class="a" cx="324" cy="66" r="20"/><path d="M315 66 322 73 334 59"/>'),
    "peretz-schloss": ("#f7c4d4", "#ff9a78", [("peretz-schloss/mark.jpg", 122, 96, 116, 128, 0, 0, "", "50% 52%;--z:1.9")],
        GROUND + '<path class="w" d="M224 66V28H246V86Z"/><path class="w" d="M110 90H250V232H110Z"/><path class="w" d="M264 156H326V232H264Z"/><path class="a" d="M256 158 295 126 334 158Z"/>',
        '<rect x="122" y="96" width="116" height="128"/><path class="a" d="M84 94 180 16 276 94Z"/><circle class="w" cx="180" cy="62" r="12"/><path d="M180 50V74M168 62H192M284 176H306V196H284ZM295 176V196"/><path class="a" d="M58 206Q34 204 40 180 44 160 58 152 72 160 76 180 82 204 58 206Z"/><path d="M58 232V186"/>'),
}
