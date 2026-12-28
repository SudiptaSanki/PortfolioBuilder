# Dr. Amara Okafor — Astrobiology & Exoplanet Observatory (OKAFOR · EXO)

A four-view **1960s Retro-Futuristic Space Observatory & Astrobiology Professor** template:
Aurelia Ridge Observatory, Station ARS-9, 2,920 m above the Atacama, term 1968–69. Built in
**Vue 3.5 + Vite 5** (`<script setup>` single-file components) and deployed as a static
CodeSandbox bundle. Real, copyright-free **Pexels** photography leads from a **4-plane 3D
parallax stage** with a `rembg` transparent **meteorite specimen cut-out**, a **stepped diagonal
3-column staircase** hero (no two-column split), a canvas **orbital transit & spectroscopic
reticle HUD**, a **Voronoi crack-seam optical-vs-infrared nebula compare**, **12 filterable
3D-flip astrobiology & exoplanet course cards**, an interactive **Exoplanet Transit &
Habitable-Zone Lab** (star mass · orbital period · atmospheric composition · 4 lighting presets)
and a date-validated **office-hours `<dialog>`** with a 7-item FAQ accordion.

- **Live:** https://nnd8ry.csb.app/
- **Editor:** https://codesandbox.io/s/nnd8ry
- **Source:** `templates/dr-okafor-astro-vue/`
- **Stack:** Vue 3.5.13 · Vite 5.4.21 · `@vitejs/plugin-vue` 5.2.4 — no router library, no state library, no CSS framework, zero runtime UI dependencies beyond Vue
- **Build:** `npm install && npm run build` → `dist/` (3 text files: `index.html`, one CSS bundle, one JS bundle; deployed as `{"template":"static"}` through the CodeSandbox Define API — the rembg cut-out is inlined into the JS bundle as a `data:image/webp` URI)
- **Screenshots:** `downloads/dr-okafor-astro-vue-live.png` (full Observatory home at 1440 px wide, stitched from live tiles) and `downloads/dr-okafor-astro-vue-seminars.png` (full Seminars & Course Catalogue at 1440 px wide) — both captured from the live `csb.app` URL
- **Harness:** **310 checks, 0 failures on the live `nnd8ry.csb.app` URL** — route sweep 132 (4 routes × 3 viewports × 11 checks at 1440 × 900, 390 × 844 and 844 × 390) · header, drawer & router 19 · opt-in audio 9 · home 31 · seminars 22 · transit lab 23 · office hours 23 · reduced motion (1280 × 800) 12 · mobile interactions 24 · landscape 15; `0px` horizontal overflow on all four routes at every viewport, `0` app console/page errors, every image `naturalWidth > 0`, every control exercised

---

## 1. What this is

| | |
| --- | --- |
| **Brand** | **Dr. Amara Okafor** — OKAFOR · EXO, Chair of Astrobiology & Exoplanet Science |
| **Fiction** | Aurelia Ridge Observatory (ARO), Station ARS-9 · Ridge House, Room 2-04 · 28°14′S 69°41′W · 2,920 m · Term 1968–69 · Cycle VI · 7 instruments 1961–1968 |
| **Genre / era** | **1960s retro-futuristic space-age observatory** — Swiss/Space-Age orthographic grids, orbital telemetry arcs, mission-patch stamp, Eurostile-line Michroma display, hooded-brass instrument plates, square corners, technical mono labels |
| **Sector** | Higher education · Astrobiology · Exoplanet science · Planetary science · Astronomy instrumentation |
| **Views / routes** | 4 client-side hash routes: `#/` Observatory · `#/seminars` Seminars & Course Catalogue · `#/transit-lab` Exoplanet Transit & Habitable-Zone Lab · `#/office-hours` Office Hours & the Observing Desk |
| **Hero architecture** | **Stepped Diagonal 3-Column Staircase** over a **4-plane real-photo 3D depth stage** — *no two-column split* |
| **Foreground hero** | `rembg` (`isnet-general-use`) alpha cut-out of a real jagged meteorite specimen — 618 × 1400 WebP, 229 KB (`src/assets/okafor-meteorite.webp`, inlined at build, 49 % transparent, clean inner gaps between crystal blades) |
| **Palette** | Deep Space Navy `#060B16` (60 %) · Starlight Ice `#F0F6FF` (30 %) · Ion Cyan `#38BDF8` + Signal Coral `#F43F5E` (10 %) — never pure black, never warm cream/terracotta |
| **Type** | Michroma 400 (display) · Archivo variable 100–900 (body & UI) · Commit Mono 400/700 (telemetry, HUD, codes, buttons) — self-hosted WOFF2 data URIs, zero Google Fonts CDN |
| **Audio** | Opt-in Web Audio **radio-pulsar telemetry bed**: 62 Hz pulsar thump amplitude-modulated at 1.4 Hz, band-passed radio hiss with a slow 0.11 Hz filter drift, quiet 174 Hz carrier drone, plus synthesised UI blips and a two-tap 1320 Hz ping. **One `AudioContext`** is created on toggle and closed on toggle-off — never on load |
| **Motion** | Pointer tilt and scroll travel across four Z planes, stepped staircase risers, canvas orbital reticle & spectrum scan, Voronoi crack-seam drag, 3D card flips, cut-out float over rotating reticle rings, stamp turn, ticker marquee — all disabled under `prefers-reduced-motion` |
| **Verification** | Headless Chromium against the live `csb.app` URL at 1440 × 900, 390 × 844 and 844 × 390, plus reduced-motion 1280 × 800: `0px` overflow, `0` app errors, every image `naturalWidth > 0`, every control exercised |

Every name, room, date, module code, instrument, number, finding and booking is **fictional copy
written for this template**. Photographs are free-licence **Pexels** stock pinned with `&fm=jpg`;
the meteorite cut-out is derived from Pexels photo 9541537; fonts are SIL OFL 1.1.

### The four views at a glance

| Route | View | What it holds |
| --- | --- | --- |
| `#/` | **Observatory** | 4-plane 3D stage + **stepped diagonal staircase** hero (`STEP 01` display `OKAFOR · EXO` + role + CTAs → `STEP 02` station telemetry card → `STEP 03` L4 meteorite cut-out) · telemetry ticker (9 items) · **01 From the chair** (Starlight Ice band: 2 paragraphs, 8-fact grid, wet-bench photo + rotating mission-patch stamp, pull-quote) · **02 Optical vs Infrared** **Voronoi crack-seam compare** (35 cells, 4 live readouts) · **03 Telescope & Seminar Ledger** (**7 expandable instrument rows** + Expand/Collapse all) · **04 closing photo CTA band** |
| `#/seminars` | **Seminars & Course Catalogue** | Star-trail photo hero with stats (12 modules · 4 tracks · 72 credits · 36 field nights) · sticky filter bar (All / Astrobiology / Exoplanets / Planetary Science / Instrumentation chips + live search + Reset + aria-live count) · **12 3D flip syllabus cards** (front: track, level, code, title, blurb, credits/term/field nights; back: five units, assessment, prerequisite, core reading, Close syllabus) — focus follows the flip, `Esc` closes · 404-style **empty state** with 6 quick-search words · "How to read a card" band with lecture-hall plate |
| `#/transit-lab` | **Exoplanet Transit & Habitable-Zone Lab** | Canvas **orbit bench** (star, conservative + optimistic HZ bands, dashed orbit with animated world, transit light curve with phase marker) · star mass slider 0.40–1.40 M_sun · orbital period slider 10–400 d · **4 atmospheric compositions** (N2–O2–H2O · CO2–N2 · H2–He · CH4–N2) · **4 lighting presets** (High key · Noon / Split light · Terminator / Rim light · Dusk / Chiaroscuro · Eclipse) that re-tint the whole lab · 4 scenario presets (Earth twin, Kepler-186f-like, Hot Neptune, Titan analog) · HZ verdict banner · biosignature index meter · 6 live readout cards · diagnostic-band chips · "The arithmetic behind the bench" notebook with the three equations and the honest caveat |
| `#/office-hours` | **Office Hours & the Observing Desk** | Red-lit observatory photo hero + 3 desk chips · **4 session formats** (Student advising · 20 min; Proposal & telescope time · 30 min; Seminar tutorial · 45 min; Lab & dome tour · 30 min) each opening the booking dialog pre-filled · weekly desk table (3 rows) · **date-validated native `<dialog>`** (teleported to `<body>`, `showModal()`, name / email / session / date / slot / optional topic, 48-hour lead, 60-day horizon, Mon–Fri rule, inline errors + focusable `role="alert"` summary, `AO-YY-XXXX` confirmation, Book another) · **7-item FAQ accordion** with Expand/Collapse all + "What to bring" desk card |

---

## 2. The 4-plane real-photo 3D depth stage (hero)

One `perspective: 1200px`, `perspective-origin: 50% 40%` stage inside an `overflow: hidden` hero.
Each plane is translated in Z and receives pointer drift (`mx`, `my` clamped −1…1 from
`pointermove`) and scroll travel (`sy` = −hero.top ÷ hero.height, clamped −0.25…1.1, rAF-throttled).
On touch pointers the tilt is skipped; below 900 px wide the `translateZ` terms are dropped;
under `prefers-reduced-motion` every inline transform is omitted and both canvases draw one
static frame.

| Layer | Z (CSS) | Contents | Source | Motion |
| --- | --- | --- | --- | --- |
| **L1** | `−180px` (`data-depth="-180"`, `scale(1.08)`) | Full-bleed radio-telescope twilight plate with two navy veils (vertical + radial) | Pexels `30226726` (Alejandro De Roa, "Large radio telescope against twilight sky"), `w=1920&fm=jpg`, 1920 × 1080 | `translate3d(mx·−10, my·−6 + sy·+48, 0) scale(1.08)` |
| **L2** | `−90px` (`data-depth="-90"`, `scale(1.03)`) | **Canvas orbital transit & spectroscopic reticle HUD** (`HeroStage.vue`, Canvas 2D, DPR ≤ 1.25, ~30 fps cap, ResizeObserver, IntersectionObserver pause off-screen, rAF cancelled on unmount): 3 tilted orbital ellipses with travelling worlds (one coral), 3-ring reticle with 48 tick marks and dashed crosshair, 18-step coral rotating sweep, pulsing centre star pip, a 16-line absorption spectrum strip along the bottom with `H2O 1.4`, `CO2 4.3`, `CH4 3.3` labels and a scanning cursor, plus `L2 · ORBITAL TRANSIT RETICLE` / `L3 · TRANSMISSION SPECTRUM · 0.35–5.2 µm` labels | Code only | `translate3d(mx·−18, my·−10 + sy·+30, 0) scale(1.03)` |
| **L3** | `+40px` (`data-depth="40"`) | **Stepped staircase — STEP 01**: `AURELIA RIDGE OBSERVATORY · ARS-9 · ATACAMA · 2,920 m` eyebrow · `<h1>` **OKAFOR · EXO** in Michroma, `clamp(40px, 5.6vw, 80px)` (ice `OKAFOR`, coral `·`, cyan `EXO`) · Dr. Amara Okafor role line · standfirst · coral **Explore 12 seminars →** (`#/seminars`) + ghost **Open the Transit Lab** (`#/transit-lab`) · `TERM 1968–69 · 12 SEMINARS · 4 TRACKS · 7 INSTRUMENTS · ONE RIDGE` | `HeroStage.vue` `<h1 id="hero-title">` — the single `<h1>` of the page | `translate3d(mx·+6, my·+4 − sy·22, 0) translateZ(40px)` |
| **L4** | `+145px` (`data-depth="145"`) | **STEP 03** — transparent `rembg` cut-out of a real jagged meteorite specimen over a vertical axis hairline, two reticle rings (one rotating dashed), `L4 · Z +145 px` tag and caption `FIG. 04 — METEORITE SPECIMEN · NWA 1968 · 4.12 kg` | Pexels `9541537` (Gleb Korovko, "A close-up of a rock on a black background") → `rembg isnet-general-use` → alpha threshold 26/236 + 0.6 px feather → 16 px pad → contrast 1.06 / colour 1.08 / sharpness 1.12 → 618 × 1400 WebP q88, 229 KB | `translate3d(mx·−22, my·−13 − sy·58, 0) translateZ(145px) rotateY(mx·5°) rotateX(−my·4°)` + CSS 8 s `cutFloat` ±9 px on the image, 46 s `ringSpin` |

### The stepped diagonal staircase

`.stair` is a 12-column-equivalent CSS Grid — `minmax(0, 5.4fr) minmax(0, 3.3fr) minmax(0, 3.3fr)`
— with three "steps", each dropping one riser further than the last so the eye walks diagonally
down the hero:

```
┌ STEP 01 ────────────────┐
│  OKAFOR · EXO           │        ┌ STEP 02 ───────────┐
│  role · standfirst      │        │ STATION TELEMETRY   │
│  [Explore 12 seminars →]│        │ 5 hairline rows     │        ┌ STEP 03 ──────────┐
│  [Open the Transit Lab] │        │ corner brackets     │        │  L4 meteorite      │
└─────────────────────────┘        └────────────────────┘        │  reticle rings     │
   margin-top 0                    margin-top clamp(36,5.2vw,72)  └────────────────────┘
                                                                   margin-top clamp(72,10vw,144)
```

- Each step opens with a **riser**: a coloured `STEP 0x` tab (cyan / ice / coral), a hairline with
  end ticks, and a mono tag (`OBSERVATORY` / `TELEMETRY` / `SPECIMEN`).
- **STEP 02** is the translucent glass **Station Telemetry** card — `DISH · ARS-26 26 m · 1.42 GHz`,
  `SPECTROGRAPH IRIS-3 · 0.35–5.2 µm`, `ALTITUDE 2,920 m · 28°14′S 69°41′W`, `DARK NIGHTS 312 / yr ·
  seeing 0.68″`, `HEADLINE WORLD NWA 1968 · meteorite · 4.12 kg` — with cyan/coral corner brackets
  and a pulsing `DOME OPEN · NEXT TRANSIT 03:12 UT` line.
- **Responsive:** ≤ 900 px the grid becomes one column and each step resets to `grid-column: 1`;
  ≤ 640 px wide & ≤ 520 px tall (landscape phones) the staircase stays in three compact columns at
  title `clamp(28px, 4.8vw, 40px)` and the standfirst hides, so the `<h1>` and the primary CTA
  both sit inside the first 390 px-tall screen. The mobile drawer is teleported to `<body>` so
  the header's `backdrop-filter` cannot trap its fixed positioning.

**Cut-out recipe (reproducible):**

```python
import os; os.environ.setdefault('U2NET_HOME', '/workspace/.rembg/models')
from PIL import Image, ImageFilter, ImageEnhance
from rembg import remove, new_session
src = Image.open('img/cut-jag-2400.jpg').convert('RGB'); src.thumbnail((1800, 1800))
out = remove(src, session=new_session('isnet-general-use'), post_process_mask=True)
r, g, b, a = out.split()
a = a.point(lambda v: 0 if v < 26 else (255 if v > 236 else int((v - 26) * 255 / 210)))
a = a.filter(ImageFilter.GaussianBlur(0.6))
out = Image.merge('RGBA', (r, g, b, a))
cut = out.crop(a.getbbox())                       # 680 × 1580 — inner gaps stay transparent
pad = 16
canvas = Image.new('RGBA', (cut.width + pad * 2, cut.height + pad * 2), (0, 0, 0, 0))
canvas.paste(cut, (pad, pad), cut)
rgb = ImageEnhance.Sharpness(ImageEnhance.Color(ImageEnhance.Contrast(canvas.convert('RGB')).enhance(1.06)).enhance(1.08)).enhance(1.12)
final = Image.merge('RGBA', (*rgb.split(), canvas.split()[3])).resize((618, 1400), Image.LANCZOS)
final.save('src/assets/okafor-meteorite.webp', 'WEBP', quality=88, method=6)   # 618 × 1400, 229 KB
```

### Palette & type

- **60 % Deep Space Navy `#060B16`** — body, hero, transit lab, footer (`--navy`, with `--navy-2
  #0A1626`, `--navy-3 #11223A`, `--navy-4 #1A3050` for elevated panels and hover states).
- **30 % Starlight Ice `#F0F6FF`** — the chair's-note band, the whole Seminars catalogue, the FAQ
  band and the lab notebook (`--ice`, with `--ice-2 #DCE9F7`, `--ice-3 #B7CBE3`, `--ice-4 #88A3C0`).
  Dark ink on light is `#060B16` / `#293D56` — never grey-on-grey.
- **10 % Ion Cyan `#38BDF8` + Signal Coral `#F43F5E`** — cyan for telemetry, links, orbit bench,
  primary-on-dark buttons (`#38BDF8` fill, navy text); coral for the ticker accents, the `·` in the
  wordmark, the seam grip, the step tabs, display `em` words, selection and the alternating
  ledger stripe. Light-context accents use `--cyan-ink #0369A1` and `--coral-ink #BE123C` for
  contrast.
- **Contrast:** body text `#F0F6FF` on `#060B16` ≈ 16:1; `#060B16` on `#F0F6FF` ≈ 16:1; buttons are
  solid fills with navy text (coral ≈ 5.3:1, cyan ≈ 10:1); focus rings are 3 px cyan (dark) or
  `--cyan-ink` (light). No pure black, no warm cream, no terracotta.
- **Fonts (4 `@font-face`, all inline WOFF2 data URIs in `src/assets/fonts.css`, 128 KB, zero network requests):**
  - **Michroma 400** — wide Eurostile-line display: wordmark, section titles, course codes, dialog titles, footer logo.
  - **Archivo variable 100–900** — Swiss grotesque: body copy, standfirsts, card copy, form fields, numerals.
  - **Commit Mono 400 / 700** — telemetry labels, step tabs, figures captions, buttons, codes, HUD readouts.
  - Subscripts/symbols not present in the latin subsets (₂, ★, ☉, ≈, λ) are deliberately avoided in
    copy — formulas use `<sup>` and plain `sqrt(...)`; arrows live in Commit Mono via `.arr`.

---

## 3. Component & file inventory

```
templates/dr-okafor-astro-vue/
├── index.html                  Meta, theme colour #060B16, inline SVG orbit favicon
├── package.json                vue ^3.5.13 · vite ^5.4.21 · @vitejs/plugin-vue ^5.2.4
├── vite.config.js              base './', cssCodeSplit false, assetsInlineLimit 1 MB
├── sandbox.config.json         {"template":"static"}
└── src/
    ├── main.js                 Imports fonts.css + 7 stylesheets, mounts App
    ├── App.vue                 Route switch (VIEWS map), document.title suffix, scroll-to-top
    ├── assets/
    │   ├── fonts.css           4 @font-face data-URI WOFF2 faces (128 KB)
    │   └── okafor-meteorite.webp   rembg cut-out, 618 × 1400, 229 KB
    ├── composables/
    │   ├── useRoute.js         4 hash routes + parseHash fallback + go()
    │   ├── useReducedMotion.js matchMedia('(prefers-reduced-motion: reduce)') reactive ref
    │   └── useAudio.js         Single opt-in AudioContext: pulsar bed, playBlip, playPing, clean close
    ├── lib/
    │   └── habitability.js     LIMITS, ATMOS, LIGHTS, SCENARIOS, worldModel(), fmt()
    ├── data/
    │   ├── photos.js           8 Pexels URLs (&fm=jpg) + PHOTO_IDS + CUTOUT_SOURCE_ID
    │   ├── courses.js          12 modules, 4 TRACKS, COURSE_STATS (72 credits / 36 field nights)
    │   ├── ledger.js           7 instruments for the Telescope & Seminar Ledger
    │   ├── faq.js              7 office-hours FAQ entries
    │   └── office.js           4 SESSIONS, 3 DESK_HOURS, 10 SLOTS, SESSION_LABEL
    ├── components/
    │   ├── SiteHeader.vue      Sticky 68px bar, 4 nav links, Pulsar toggle, teleported drawer + focus trap
    │   ├── SiteFooter.vue      Brand, 4 route links, plate notes, audio toggle
    │   ├── HeroStage.vue       Stepped staircase + 4 planes + L2 canvas reticle HUD
    │   ├── SpectrumCompare.vue Voronoi crack-seam optical-vs-infrared compare (35 cells, 4 metrics)
    │   ├── TelescopeLedger.vue 7-row accordion + Expand/Collapse all
    │   ├── CourseCard.vue      3D flip card: front summary / back syllabus, inert + focus + Esc
    │   └── OfficeDialog.vue    Teleported <dialog>, validation, error summary, AO-YY-XXXX success
    ├── views/
    │   ├── ObservatoryView.vue Home: Hero + ticker + note + compare + ledger + CTA band
    │   ├── SeminarsView.vue    Hero, sticky filters, 12 cards, empty state, "How to read a card"
    │   ├── TransitLabView.vue  Orbit bench canvas, controls, verdict, readouts, notebook
    │   └── OfficeHoursView.vue Hero, 4 formats, desk table, FAQ accordion, desk card + dialog host
    └── styles/
        ├── base.css            Tokens, reset, typography, buttons, page hero, footer, reduced motion
        ├── header.css          Sticky header, Pulsar toggle, hamburger, drawer
        ├── hero.css            4-plane stage, staircase grid, telemetry card, cut-out, landscape rules
        ├── observatory.css     Ticker, note band, compare layout, ledger, CTA band
        ├── seminars.css        Filter band, card grid, 3D flip mechanics, empty state, how band
        ├── transit-lab.css     4 lighting presets, lab grid, sliders, options, verdict, readouts, notebook
        └── office-hours.css    Format cards, desk table, FAQ, desk card, dialog + form errors
```

### 3.1 Hero stage (`HeroStage.vue`, `hero.css`)

- Pointer `pointermove` on the hero writes `mx`/`my` (−1…1); scroll writes `sy`; four computed
  style objects feed `transform` strings to L1, L2, L3 (`.step-1`) and L4 (`.step-3`).
- `wide = matchMedia('(min-width: 900px)')` gates the `translateZ(40px)` / `translateZ(145px)` terms.
- Canvas L2: DPR ≤ 1.25, ~30 fps cap, `ResizeObserver` on the canvas, `IntersectionObserver`
  (threshold 0.04) pauses the rAF loop when the hero scrolls away, `watch(reduced)` restarts as a
  single static frame. Narrow (< 900 px) mode drops the spectrum strip and shortens labels.
- `useAudio().playBlip` fires from the two hero CTAs when the pulsar bed is on.

### 3.2 Voronoi crack-seam compare (`SpectrumCompare.vue`, `observatory.css`)

- 7 × 5 = 35 seeded sites (`19680219`) clipped against the rectangle with half-plane clipping
  (`clipPoly`) to produce true Voronoi cells; each cell's centroid decides whether it shows the
  **optical** offscreen canvas (`saturate(1.12) contrast(1.04) brightness(1.02)` + 10 % navy
  wash) or the **infrared** offscreen canvas (`hue-rotate(152deg) saturate(1.45) brightness(1.12)
  contrast(1.06)` + 14 % coral false-colour wash) of the same NGC 7023 frame.
- Centroid divisor is `3·Σf` (the shoelace sum `Σf` is already `2·A`) — a `6·Σf` divisor halves
  every centroid and leaves the right-hand cells stuck in optical; documented in the source.
- Readouts interpolate linearly between the two channels: `H2O · 1.4 µm` 0.2 → 42 %, `CO2 · 4.3 µm`
  0 → 28 %, `CH4 · 3.3 µm` 0 → 17 %, `O3 · 9.6 µm` 0 → 6.4 %. At 50 % the panel reads
  `SEAM AT 50% OPTICAL · 50% INFRARED` and H2O shows 21.1.
- Interaction: pointer drag on the frame, keyboard `←/→` (±2, Shift ±8), `Home`/`End` (6 / 94),
  `PageUp`/`PageDown` (±10) on a `role="slider"` grip with `aria-valuemin/max/now/text`; a throttled
  `playBlip` ticks while dragging. ResizeObserver rebuilds cells and offscreens.

### 3.3 Telescope & Seminar Ledger (`TelescopeLedger.vue`, `data/ledger.js`)

Seven rows (`TEL-01` ARS-26 1961 · `TEL-04` IRIS-3 1968 · `TEL-07` CORONA-2 1965 · `LAB-11`
WET-1 1964 · `FIELD-03` SALAR-2 1966 · `LAB-14` CHEMO-3 1967 · `TEL-09` OCCULT-4 1968). Each
row's button carries `aria-expanded` + `aria-controls`; the body holds the summary, a 4-cell meta
grid (Instrument / Site / Band / Cycle), 3 findings, 3 metrics and the linked seminar code.
Expand all / Collapse all buttons sit in the ledger bar.

### 3.4 Seminars (`SeminarsView.vue`, `CourseCard.vue`, `seminars.css`, `data/courses.js`)

| Track | Code | Title | Cr | Term | Field nights |
| --- | --- | --- | --- | --- | --- |
| Astrobiology | AB-101 | The Living Planet: Foundations of Astrobiology | 4 | I | 2 |
| Astrobiology | AB-230 | Extremophiles: Life at the Limits | 6 | I | 4 |
| Astrobiology | AB-260 | Prebiotic Chemistry & the Origin of Life | 6 | II | 2 |
| Astrobiology | AB-330 | Field Analogs: Deserts, Ice & Caves | 8 | III | 7 |
| Exoplanets | EX-204 | Detecting Worlds: Transit Photometry | 4 | I | 2 |
| Exoplanets | EX-212 | Habitable Zones & Stellar Forcing | 6 | I | 3 |
| Exoplanets | EX-315 | Spectroscopy of Alien Skies | 8 | II | 4 |
| Exoplanets | EX-342 | Exoplanet Climate & Circulation Models | 6 | III | 3 |
| Planetary Science | PS-240 | Atmospheric Retrieval & Biosignatures | 6 | II | 2 |
| Planetary Science | PS-360 | Ocean Worlds: Europa, Enceladus & Beyond | 6 | III | 3 |
| Instrumentation | IN-350 | Optical & Infrared Instrumentation | 8 | II | 2 |
| Instrumentation | IN-410 | Signal, Noise & Data Pipelines | 4 | III | 2 |

- **Filtering:** track chips (`all`, `astro`, `exo`, `planetary`, `instrument`) + free-text search
  across code, title, blurb, track label, level, reading, keywords and all five units; multi-word
  queries are ANDed; count is a `role="status" aria-live="polite"` line; Reset clears both.
- **3D flip:** `.cc-inner` is a CSS Grid with both faces in `grid-area: 1 / 1` — the taller face
  sets the card height, so no face can clip its content at any width. `.cc-front` and `.cc-back`
  (`rotateY(180deg)`) are `backface-visibility: hidden`; `.is-flipped .cc-inner` rotates the card.
  Faces are toggled with `inert`, `aria-expanded` mirrors the state, opening focuses the Close
  button, closing (button or `Esc`) returns focus to Open syllabus.
- **Empty state:** shown when `filtered.length === 0`, echoes the query, offers Reset + six quick
  searches (`transit`, `extremophile`, `biosignature`, `spectroscopy`, `instrument`, `methane`).

### 3.5 Exoplanet Transit & Habitable-Zone Lab (`TransitLabView.vue`, `lib/habitability.js`, `transit-lab.css`)

Pure model in `worldModel({ mass, period, atmo })` — every readout is derived live:

| Quantity | Formula | Notes |
| --- | --- | --- |
| Luminosity | `L = M^3.5` | main-sequence mass–luminosity |
| Stellar radius | `R* = M^0.8 R_sun` | main-sequence mass–radius |
| Stellar temperature | `T* = 5772 K · M^0.475` | blackbody from L and R* |
| Semi-major axis | `a = [ M · (P / 365.25)² ]^(1/3) AU` | Kepler III (Earth = 1.00 AU at 365 d, 1 M_sun) |
| HZ edges | `× sqrt(L)` on 0.95–1.67 AU (conservative) and 0.75–1.77 AU (optimistic) | Kopparapu et al. (2013) solar scaling |
| Equilibrium temp | `T_eq = T* · sqrt(R* / 2a) · (1 − A)^0.25` | R* in AU, bond albedo A |
| Surface temp | `T_surf = T_eq + greenhouse` | toy 1-layer estimate |
| Transit depth | `(R_p / R*)²` in ppm | fixed 1.0 R_earth world |
| Transit length | `(P / π) · asin(R* (1 + k) / a)` hours | central transit, e = 0 |
| Orbital speed | `29.78 km/s · sqrt(M / a)` | circular orbit |
| Zone verdict | hot · optimistic hot edge · conservative · optimistic cold edge · cold | banner + `zone--*` class |
| Biosignature index | `base × temperature factor × zone factor` (0–100) | Promising / Marginal / Weak / Unlikely |

- **Inputs:** star mass `0.40–1.40 M_sun` (step 0.01), orbital period `10–400 d` (step 1), four
  atmospheric compositions (Terran air A 0.30 / +33 K / base 86; Thin CO2 A 0.22 / +6 K / 24;
  Haze-rich H2 A 0.44 / +110 K / 4; Organic haze A 0.20 / +42 K / 38), four scenario presets
  (Earth twin 1.0 / 365 / Terran; Kepler-186f-like 0.48 / 130 / CO2; Hot Neptune 1.1 / 14 / H2–He;
  Titan analog 0.85 / 210 / CH4–N2).
- **Canvas orbit bench:** face-on view, conservative + optimistic HZ bands as even-odd ellipse
  rings, dashed orbit with an animated world (cyan inside the zone, coral outside) and trail,
  labelled star, corner brackets and a bottom transit light curve (gaussian dip at phase 0.25,
  exaggerated depth multiplier printed on the canvas, moving phase marker). DPR ≤ 1.5, 30 fps cap,
  IntersectionObserver pause, static frame under reduced motion.
- **Lighting presets:** `data-light="high | split | dusk | char"` on `.lab-sec` re-tints the whole
  section background, panel fills and borders (four distinct computed backgrounds verified).
- **Diagnostic bands:** 3–4 chips per air (e.g. Terran: `O2 0.76 µm · H2O 1.4 µm · CO2 4.3 µm · O3 9.6 µm`).
- **Caveat:** printed in the notebook band — 1-D teaching model, not a retrieval (no clouds,
  circulation, tidal locking or stellar activity).

### 3.6 Office Hours & booking dialog (`OfficeHoursView.vue`, `OfficeDialog.vue`, `office-hours.css`)

- **Dialog:** rendered once inside `<Teleport to="body">`, opened with native `showModal()`,
  labelled by `#dialog-title`, closed by the `ESC ×` button, the `Escape` key or a backdrop click;
  `body.style.overflow` is locked while open and restored on close.
- **Fields:** Full name · Email · Session type · Date · Time slot · "What should we prepare?"
  (optional). Session is pre-filled from the card's "Book …" button (`advising`, `proposal`,
  `tutorial`, `tour`).
- **Validation (on submit, `novalidate`):**
  - name ≥ 2 characters; email matches `^[^\s@]+@[^\s@]+\.[^\s@]{2,}$`; session valid; slot one of
    `10:00 … 15:40`.
  - date must parse as a real calendar date, be **at least 2 days ahead** ("Bookings close 48 hours
    ahead"), **within 60 days**, and fall **Monday–Friday**. The `<input type="date">` also carries
    matching `min`/`max`.
  - errors render inline under each field (`aria-invalid`, `aria-describedby`) and as a
    `role="alert" tabindex="-1"` summary (`PLEASE FIX n THINGS`) that receives focus on failure.
- **Success:** confirmation card with `REQUEST LOGGED · AO-YY-XXXX`, recap (name, session + minutes,
  long weekday date, time, place, topic, email), focus moves to "Book another" (clears the form,
  keeps the session) and Close. All fictional — nothing leaves the browser.
- **FAQ:** 7 items; each button `aria-expanded` + `aria-controls` a `faq-N-panel`; Expand all /
  Collapse all; native button keyboard operation.

### 3.7 Opt-in Web Audio (`composables/useAudio.js`)

- Module-level `enabled` ref shared by header, drawer, footer, hero, compare and FAQ buttons.
- `ensureCtx()` is the only place an `AudioContext` is constructed; it runs only from the toggle
  handler — loading any route creates **zero** audio contexts.
- Graph on toggle-on: master gain (0.0001 → 0.85 over 0.5 s) → destination; **pulsar thump** 62 Hz
  sine through a gain amplitude-modulated ±0.075 by a 1.4 Hz sine LFO; **radio hiss** white-noise
  loop → band-pass 920 Hz Q 0.9 → gain 0.022, band frequency drifted ±240 Hz by a 0.11 Hz LFO;
  **carrier** 174 Hz sine → gain 0.014 with a 0.06 Hz ±0.008 LFO; plus a 1320 Hz start pip.
- Toggle-off: master fades to 0.0001 over 0.2 s, all five sources `stop()` and disconnect after
  280 ms, then the same context is `close()`d and nulled (a `ctx === ac` guard prevents a late
  timer from closing a context the reader just re-opened).
- `playBlip(freq, vel)` — 0.11 s sine pip for UI (on only when enabled); `playPing` — two-tap echo.

---

## 4. Five-minute remix guide (for astronomy, physics & data-science professors)

The template is data-driven: almost all copy lives in five plain-JS files and all colour lives in
`base.css` tokens. A full re-skin is ~8 edits; a "same subject, your name" re-skin is 3.

### 4.0 The 5-minute checklist (any professor)

1. **Identity** — `SiteHeader.vue`, `SiteFooter.vue`, `HeroStage.vue` (`#hero-title`, role,
   standfirst, meta), `OfficeDialog.vue` (office line), `index.html` title/meta, `App.vue` suffix.
2. **Photographs** — `src/data/photos.js`: swap the 8 Pexels ids/widths (`px(id, w)`); verify each
   URL returns HTTP 200 `image/jpeg` and keep `&fm=jpg`.
3. **Cut-out** — replace `src/assets/okafor-meteorite.webp` (transparent WebP, ~600–1400 px) and
   update the `width`/`height`/`alt` on `.cut-img` in `HeroStage.vue`.
4. **Palette** — `src/styles/base.css` `:root`: `--navy`, `--ice`, `--cyan`, `--coral` (+ inks).
5. **Catalogue** — `src/data/courses.js`: 12 objects (`code`, `track`, `level`, `title`, `blurb`,
   `credits`, `term`, `fieldNights`, `units[5]`, `assessment`, `prerequisite`, `reading`,
   `keywords`) + `TRACKS` (4) — stats recompute automatically.
6. **Ledger** — `src/data/ledger.js`: 7 objects (`code`, `year`, `title`, `tag`, `summary`,
   `meta{4}`, `findings[3]`, `metrics[3]`, `seminar`).
7. **Lab** — `src/lib/habitability.js`: `ATMOS` (labels, albedo, greenhouse, biosig, bands, blurb),
   `LIGHTS` (4 presets), `SCENARIOS` (4), `LIMITS`, and the formulas in `worldModel()`.
8. **Office** — `src/data/office.js` (4 sessions, 3 desk hours, slots) and `src/data/faq.js` (7);
   class rules in `OfficeDialog.vue` `validate()`.
9. **Build & ship** — `npm run build`, then POST `dist/*` + `sandbox.config.json`
   (`{"template":"static"}`) to `https://codesandbox.io/api/v1/sandboxes/define?json=1`.

### 4.1 Seven worked remixes

| Profession → wordmark | Cut-out (L4) | Lab swaps (`lib/habitability.js` + copy) | Palette tweak (`base.css`) |
| --- | --- | --- | --- |
| **Observational astronomer** — `OKAFOR · EXO` → `HALE · DOME` | Brass micrometer eyepiece or observatory dome shutter (Pexels telescope/microscope photo + `rembg`) | Keep the HZ maths; rename `ATMOS` → filter bands, scenarios → "M-dwarf survey", "Subgiant", "Globular cluster"; LIGHTS → seeing/airmass presets | Keep navy/ice; coral → amber `#FBBF24` for sodium lamps |
| **Planetary scientist** — `VOSS · PLANET` | Meteorite thin-section or rover wheel | `ATMOS` → "Venus CO2 90 bar", "Mars 6 mbar", "Titan N2–CH4", "Io SO2"; LIGHTS → Noon / Terminator / Dust storm / Eclipse | Ice → pale ochre ice `#FFF7ED`; cyan → sulfur `#FDE047` |
| **Astrobiologist / microbiologist** — `OKAFOR · EXO` → `IDOWU · BIO` | Petri dish stack, stromalite slice or antique brass microscope (Pexels 12236834) | `ATMOS` → growth media (carbon source, salinity, temperature); "world" readouts → doubling time, salinity tolerance, O2 tolerance | Navy → deep teal `#04222A`; coral → oxidase violet `#A78BFA` |
| **Physicist (quantum / particle)** — `PLANCK · QED` | Brass goniometer, telescope tube or cloud-chamber plate | `worldModel()` → coupling constant, beam energy → cross-section, decay width, luminosity in fb⁻¹; LIGHTS → Beam on / Collider fill / Shutdown / Detector glow | Navy → graphite `#0B0F17`; cyan → positron green `#34D399`; coral → annihilation magenta |
| **Data scientist / ML researcher** — `OKONKWO · DATA` | Punched tape roll, slide rule or plotter pen | `mass` → training-set size, `period` → learning rate; `ATMOS` → model family (linear, tree, neural, Bayesian prior); readouts → bias, variance, calibration, AUC; LIGHTS → "Clean split", "Label noise", "Distribution shift", "Class imbalance" | Navy → slate `#0B1120`; cyan → electric indigo `#818CF8`; coral → loss red `#FB7185` |
| **Chemistry professor** — `ADEYEMI · CHEM` | Brass retort, burette or ball-and-stick model | `mass` → temperature, `period` → pressure; `ATMOS` → catalyst / solvent choices; readouts → yield, ee, rate constant, ΔG; LIGHTS → Hotplate / Ice bath / Rotary evaporator (chiral violet) / char | Navy → deep plum `#150B20`; cyan → aqua `#2DD4BF`; coral → titrant pink |
| **Aerospace engineer** — `OKAFOR · EXO` → `OKAFOR · PROPULSION` | Turbine blade, alloy nozzle or wind-tunnel model | `mass` → chamber pressure, `period` → expansion ratio; `ATMOS` → propellant (LOX/CH4, LOX/RP-1, hypergolic, green ionic); readouts → thrust, Isp, mass flow, exit velocity; LIGHTS → Static fire / Vacuum test / Acoustic (midnight blue) / char | Navy → midnight `#060E1E`; cyan → LOX blue `#7DD3FC`; coral → burn orange-red `#FB923C` |

### 4.2 Where each piece of copy lives (quick index)

| You want to change… | Open |
| --- | --- |
| Brand, role, address, term string | `SiteHeader.vue`, `SiteFooter.vue`, `HeroStage.vue`, `App.vue` |
| Hero title, standfirst, 2 CTAs, meta line | `HeroStage.vue` (`#hero-title`, `.hero-stand`, `.hero-cta`, `.hero-meta`) |
| 5 telemetry rows + dome status | `HeroStage.vue` `.telemetry-card` |
| Ticker headlines (9) | `ObservatoryView.vue` `TICKER` |
| Chair's note, 8 facts, quote | `ObservatoryView.vue` `FACTS`, `.note-body`, `.note-quote` |
| Compare labels, metrics, note | `SpectrumCompare.vue` `METRICS`, `.compare-note` |
| Ledger rows | `data/ledger.js` |
| Seminars, tracks, stats | `data/courses.js` |
| Lab atmospheres, presets, scenarios, maths | `lib/habitability.js` |
| Lab notebook equations & caveat | `TransitLabView.vue` `.nb-list`, `.nb-caveat` |
| Office sessions, desk hours, slots | `data/office.js` |
| FAQ | `data/faq.js` |
| Dialog validation rules | `OfficeDialog.vue` `validate()`, `minDate`/`maxDate` |
| Palette, fonts, radii, spacing | `styles/base.css` `:root` |
| Lighting preset colours | `styles/transit-lab.css` `.lab-sec[data-light=…]` |

---

## 5. Verification

Harness: `okafor-verify/verify.mjs` (Playwright · headless Chromium) run against the **live `https://nnd8ry.csb.app/` URL** on 2026-12-19. Result: **310 checks · 310 pass · 0 fail**.

| Area | Checks | Result | What it proves |
| --- | --- | --- | --- |
| **A · Route sweep** — 4 routes × 3 viewports (1440 × 900, 390 × 844, 844 × 390) | 132 (44 per viewport) | 132 pass | `0px` horizontal overflow (document + element scan), single `<h1>` with exact text, document `<title>`, 3 self-hosted font families loaded via `document.fonts.check`, every `<img>` `complete && naturalWidth > 0` and every Pexels URL pinned with `&fm=jpg`, `0` app console/page errors, 4 footer route links, active nav link per route, nav / menu-button visibility by breakpoint |
| **B · Header, drawer & router** (390 × 844) | 19 | 19 pass | Drawer opens as `role=dialog aria-modal` filling the viewport, 4 links in order with labels, focus moves inside + Tab focus trap, body scroll lock, Escape closes & returns focus, drawer link navigates and updates hash / h1 / title / scroll, resize to desktop closes it, unknown hash falls back to `#/` |
| **C · Opt-in Web Audio** | 9 | 9 pass | `0` `AudioContext` created on load; first toggle creates exactly **1** and it runs; toggle off closes the same context (`closed`); footer toggle opens a second context; header toggle closes it; aria-pressed / ON-OFF / animated icon state |
| **D · Observatory home** (1440 × 900) | 31 | 31 pass | 4 planes at −180 / −90 / +40 / +145, h1 `OKAFOR · EXO`, L1 photo 1920 px, L4 inline WebP 618 × 1400 with alt, L2 canvas painted (pixel scan), staircase descends left → right, hero CTAs in first screen, ticker 9 items animated, pointer tilt moves all four planes, `translateZ(40px)` / `translateZ(145px)` + `rotateY` present, scroll parallax changes L1 & L4, chair's note (8 facts · 2 paras · quote · stamp · photo), compare (50 % default; readouts 21.1 / 14 / 9 / 3.2; ArrowRight → 54 % / 19.4; Home → 6 % / 39.5; End → 94 % / 2.7; pointer drag → ~30 %; PageUp +10; slider aria), ledger (7 rows, open/close, 4 meta + 3 findings + 3 metrics, Expand all 7, Collapse all 0, TEL-09 OCCULT-4), closing CTA band + 1800 px photo |
| **E · Seminars & Course Catalogue** (1440 × 900) | 22 | 22 pass | Hero stats 12 modules / 4 tracks / 72 credits / 36 field nights + 1800 px photo; 5 chips with All active; 12 cards; Astrobiology 4 · Exoplanets 4 · Planetary Science 2 · Instrumentation 2 each with count text + aria-pressed; Reset; search "transit" (includes EX-204); Exoplanets + "spectroscopy" → EX-315; "zzzz" empty state with 6 quick words → "extremophile" restores AB-230; all 12 backs 5 units + 3 detail rows; no face clips content; flip (is-flipped, `matrix3d`, inert swap, aria-expanded, focus on Close); Escape closes & returns focus; Close button; how-to band + photo |
| **F · Exoplanet Transit & Habitable-Zone Lab** (1440 × 900) | 23 | 23 pass | Canvas painted; Earth defaults a 1.00 AU · Teq 255 K · +14 °C · 84 ppm · 13.1 h · 29.8 km/s · conservative HZ · bio 86 · 4 bands; mass 0.48 → too cold; period 130 → conservative HZ (a 0.39); 1.4 M_sun + 10 d → too hot; all 4 atmospheres (active state, bands, readouts, bio); all 4 scenarios match the closed-form expectations & zone labels; 4 lighting presets set `data-light` and yield 4 distinct backgrounds; notebook 3 equations + caveat + photo; 0 errors |
| **G · Office Hours & booking dialog** (1440 × 900) | 23 | 23 pass | 4 formats, 3 chips, 3 desk rows, 7 FAQ items, hero photo; dialog is modal (`:modal`) focused on name with session prefill, fits viewport, body locked; empty submit → 4 errors, role=alert summary focused, aria-invalid on 4 fields; Saturday rejected; today rejected ("at least two days"); +90 days rejected ("within the next 60 days"); valid Wednesday → confirmation `AO-YY-XXXX`, recap (name, session 30 min, long date, 14:20, email, topic), focus on Book another; Book another clears form & keeps session; Close button; reopen from card 4 presets `tour`; Escape closes; backdrop click closes; FAQ open/close, Expand all 7, Collapse all 0, Enter key opens item 5 |
| **H · Reduced motion** (1280 × 800, `prefers-reduced-motion: reduce`) | 12 | 12 pass | Media query active; no inline hero transforms; cut-out & ticker animation durations collapsed to `1e-06s`; L2 canvas paints one static frame; pointer tilt suppressed; ledger, compare keyboard and lab scenario still work; all images loaded; 0 errors |
| **I · Mobile interactions** (390 × 844) | 24 | 24 pass | Staircase stacks vertically (step1 → step2 → step3); h1 / CTA fit 390 px; canvas painted; compare seam 52 %; ledger row 5; all 4 images after scroll; seminars Astrobiology filter, "extremophile" search, "extreme" empty state + quick word, flip with no back-face clipping, Close restores focus; lab canvas, Hot Neptune (too hot, a 0.12 AU), Dusk preset; office dialog fits 390 × 844 & is scrollable, valid tutorial booking (45 min) with reference, Close; FAQ item 3; 0 errors |
| **J · Landscape** (844 × 390) | 15 | 15 pass | 3-column compact staircase (x 34 / 392 / 628), h1 & primary CTA inside the first 390 px; canvas painted; drawer fills 390 px, last link scrolls into view and navigates to Office Hours; seminars filter + flip; lab Titan analog (optimistic hot edge, a 0.65 AU); office dialog fits 390 px and scrolls, error summary scrolls into focus, Escape closes; 0 errors |
| **Total** | **310** | **310 pass · 0 fail** | |

**Screenshots (captured from the live URL, 1440 px wide, stitched from live tiles):**

- `downloads/dr-okafor-astro-vue-live.png` — 1440 × 5400, full Observatory home (6 tiles, 1440 × 900 viewport)
- `downloads/dr-okafor-astro-vue-seminars.png` — 1440 × 3834, full Seminars & Course Catalogue (5 tiles)

**Defects caught and fixed during verification (all re-verified on the final deployment):**

1. **Voronoi centroid divisor** in `SpectrumCompare.vue` — `cx /= 6 * area` halved every centroid (the shoelace sum is already `2·A`), leaving right-hand cells in optical; corrected to `3 * area`.
2. **Mobile staircase** kept `grid-column: 2` / `3` after the grid collapsed to one column; reset to `grid-column: 1` at ≤ 900 px, with the landscape block re-asserting columns 1 / 2 / 3 so the compact three-column staircase survives at 844 × 390.
3. **Lighting preset id mismatch** — `LIGHTS` declared `id: 'rim'` while CSS targeted `[data-light='dusk']`; unified to `dusk`.
4. **Compare panel width** — `aspect-ratio` + `min-height` expanded the grid cell on tablet; replaced with a height-driven layout.
5. **Lab canvas labels** overlapped at narrow widths; shortened narrow-mode labels (`ORBIT BENCH`, `PH 0.50`).
6. **Reduced-motion animation serialisation** — Chromium reports `1e-06s` rather than `0.001ms`; test updated accordingly.

**Notes on the verification environment:** CodeSandbox's first visit shows a one-time `"Yes, proceed to preview"` interstitial and logs host-origin 400/CORS errors for `/api/v1/sandboxes/{id}/phishing`; both are filtered as non-app noise. The `sb__open-sandbox` host iframe is hidden before tiles are captured so screenshots show only the template.

---

## 6. Credits, licences & notes

- **Photographs (all Pexels, free licence, pinned `&fm=jpg`, verified HTTP 200 `image/jpeg` and
  `naturalWidth > 0` in Chromium):**
  - `30226726` — Large radio telescope against twilight sky · Alejandro De Roa (L1 hero, w=1920)
  - `17505897` — Telescope photo of NGC 7023 Iris Nebula · Daniel Cid (Voronoi compare, w=1600)
  - `3825434` — Focused African American researcher conducting experiment · R F (chair's note, w=1400)
  - `29719492` — Star trails over Atacama Desert night sky · Marek Piwnicki (Seminars hero, w=1800)
  - `4994763` — Stars and galaxy in space · David Kopacz (lab notebook, w=1200)
  - `32414830` — Powerful telescope in observatory at night · Earth Photart (Office Hours hero, w=1400)
  - `12290473` — Silhouette of an observatory under a starry night sky · Gabriel Mihalcea (closing CTA, w=1800)
  - `8197505` — Students sitting on their chairs · Yan Krukau (How-to-read plate, w=1400)
  - `9541537` — Close-up mineral specimen on black · Gleb Korovko (**rembg cut-out source**, not requested at runtime)
- **Fonts:** Michroma, Archivo, Commit Mono — SIL Open Font Licence 1.1, self-hosted WOFF2 data URIs.
- **Libraries:** Vue 3.5.13 (MIT), Vite 5.4.21 (MIT), `@vitejs/plugin-vue` 5.2.4 (MIT). No other
  runtime dependencies — no router, no store, no icon pack, no analytics, no CDN calls.
- **Fiction:** Aurelia Ridge Observatory, Station ARS-9, Dr. Amara Okafor, all course codes,
  instruments, readings, dates, figures and outcomes are fictional copy written for this template.
  The "NWA 1968" meteorite label is a fictional specimen name attached to a real Pexels mineral photo.
- **Deployment:** static CodeSandbox sandbox `nnd8ry` (Define API; create-only — a redeploy yields
  a new id). `sandbox.config.json` = `{"template":"static"}`; no `package.json` is uploaded.

---

## 7. Keyword & typo-alias index (for main-site search)

**Primary identities:** Dr. Amara Okafor · Amara Okafor · Okafor · OKAFOR · EXO · OKAFOR EXO ·
OKAFOR · EXO · Aurelia Ridge Observatory · Station ARS-9 · Ridge House · astrobiology professor ·
exoplanet professor · astronomy professor · space professor · observatory template.

**Stack & engineering:** vue · vue3 · vue 3 · vue3 template · vuejs · vue-template · vue vite ·
vite · vitejs · vue sfc · script setup · composition api · javascript · js · html · css · scoped
tokens · single-file component · hash router · no router library · static site · static sandbox ·
codesandbox · csb.app · define api · responsive · mobile first · accessibility · a11y · aria ·
dialog · showmodal · inert · focus trap · reduced motion · prefers-reduced-motion · self-hosted
fonts · woff2 · data uri · zero cdn · no google fonts · canvas 2d · intersection observer ·
resize observer · requestanimationframe · localstorage-free · zero dependency.

**Era, genre & layout:** 1960s · 1960's · 1960s template · 60s · 60's · sixties · space age ·
space-age · spaceage · retro futuristic · retro-futuristic · retrofuturism · retro futurism ·
atomic age · jet age · swiss space age · eurostile · mission patch · orbital telemetry · nasa-era ·
moon race · observatory · dome · telescope · radio telescope · dish · atacama · dark sky · navy ·
deep space navy · starlight ice · ion cyan · signal coral · 60-30-10 · palette · four planes ·
4-plane · 4 plane · parallax · pointer tilt · scroll parallax · z-depth · translatez · perspective ·
glass HUD · stepped diagonal staircase · staircase hero · stepped hero · diagonal staircase ·
three column staircase · non-split hero · no split hero · cutout hero · cut-out hero · rembg ·
isnet-general-use · transparent webp · foreground cutout · hero stage.

**Subject keywords:** astrobiology · astro biology · exoplanet · exoplanets · exoplanet template ·
habitable zone · goldilocks zone · HZ · transit · transit photometry · light curve · spectroscopy ·
transmission spectrum · emission spectrum · infrared · optical · biosignature · biosignatures ·
atmospheric retrieval · atmospheric composition · star mass · orbital period · Kepler · Kepler's
third law · equilibrium temperature · surface temperature · ocean worlds · Europa · Enceladus ·
extremophile · extremophiles · prebiotic chemistry · origin of life · meteorite · meteorite
specimen · NWA 1968 · nebula · NGC 7023 · Iris Nebula · star trails · milky way · deep sky ·
cosmos · cosmic · planetary science · instrumentation · spectrograph · coronagraph · radio
astronomy · pulsar · observatory ledger · telescope ledger · mission log · research lab ·
interactive lab · science lab · orbit bench · stellar forcing · greenhouse · albedo · transit
depth · biosignature index.

**Academic & education keywords:** professor · professor portfolio · professor template · faculty ·
faculty template · academic · academic portfolio · university · college · department · chair ·
chair of astrobiology · course catalogue · course catalog · course cards · syllabus · syllabi ·
seminar · seminars · 12 courses · 12 modules · credits · field nights · terms · flip cards ·
3d flip cards · filter chips · search · empty state · office hours · advising · booking dialog ·
appointment · FAQ · accordion · phd supervisor · dissertation · research group · reading list ·
lecture hall · seminar room · STEM professor · science professor.

**Effects & components:** voronoi · voronoi compare · crack seam · crack-seam compare · compare
slider · before-after slider · optical vs infrared · canvas HUD · reticle · crosshair · orbital
ring · spectrum strip · absorption lines · ticker · marquee · mission stamp · rotating stamp ·
accordion · expandable ledger · 3d flip card · card flip · flip cards · lighting presets ·
4 lighting presets · high key · split light · rim light · chiaroscuro · terminator · eclipse ·
scenario presets · sliders · range inputs · live readouts · form validation · error summary ·
date validation · confirmation reference · web audio · opt-in audio · pulsar telemetry ·
audio toggle · sound toggle · synthesised audio · jsfx-free · no audio files.

**Common misspellings & variants (typo aliases):** templete · templet · templeate · templat ·
themplate · teamplate · tempalte · plate template · portofolio · portfoli · portfoloio ·
portfolia · protfolio · protfoilo · profolio · porfolio · parralax · paralax · parrallax ·
parallaxs · paralex · okafor template · okafar · okofor · okaphor · okfor · okafor exo template ·
astro biolog · astrobyology · astrobiologie · astrobiologi · exoplanent · exoplanat ·
exoplannet · exoplant · habitablezone · habitabal zone · habbitable zone · tranist · transits ·
spectroscophy · spectroscopyy · spectrography · biosigniture · biosignaturee · meteroite ·
metorite · meteorit · observatry · observotory · telescop · telscope · 1960ies · 60ies ·
sixtees · retrofuturist · vue3 template · vu3 · veu · veu3 · vue js template · vue vite template ·
profeser · proffesor · professer · portfoliowebsite · single page portfolio · one page portfolio ·
three d · 3d · 4d · depth stage.

**Search phrases that should land here:** vue 3 professor portfolio template · vue 3 astronomy
professor template · 1960s retro futuristic observatory website · 1960s space age professor
template · astrobiology professor portfolio · exoplanet professor template · astronomy faculty
website template · professor course catalogue template · exoplanet transit lab interactive ·
habitable zone calculator lab · voronoi compare slider template · 4 plane parallax hero vue ·
rembg cutout hero template · self-hosted fonts professor template · office hours booking dialog
template · pulsar web audio toggle · vue vite static csb.app template · 60s space template ·
dr okafor astrobiology.
