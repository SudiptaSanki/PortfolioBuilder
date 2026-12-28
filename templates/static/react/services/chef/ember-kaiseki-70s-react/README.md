# Ember & Kaiseki — Chef Kenji Takahashi (1970s Kyoto Culinary — React 18 + Vite)

A **1970s Kyoto kaiseki & open-hearth culinary studio** template for a fictional chef-restaurateur,
**Chef Kenji Takahashi** — one hinoki counter, twelve seats, nine courses over Kishu binchōtan, a
house koji pantry fed since 1974. Built with **React 18.3 + Vite 5**, real Pexels photography laid
into a **4-plane real-photo 3D hero stage**, a genuine **54-cell Voronoi crack-seam compare**, a
**Broth · Koji · Sear Lab** with three mathematical reaction models and four studio lighting presets,
and a date-validated native `<dialog>` private-counter booking flow.

> **Tagline:** Twelve seats at a hinoki counter. Nine courses cooked over binchōtan. *One season at a time.*

| | |
|---|---|
| **Live preview** | **https://z3yht5.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/z3yht5 |
| **Superseded first deploy** | https://dzzx98.csb.app/ (pre-landscape-drawer-fix; create-only sandbox) |
| **Stack** | React 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7 · plain CSS (5 files, one bundled stylesheet) · zero runtime dependencies beyond React |
| **Routes (hash)** | `#/` Hearth · `#/courses` Twelve Courses · `#/fermentation-lab` Fermentation Lab · `#/bookings` Bookings |
| **Source folder** | `templates/ember-kaiseki-70s-react/` |
| **Build** | `npm install && npm run build` → `dist/` (deployed as `{"template":"static"}` via CodeSandbox Define API; the rembg cutout is inlined as a data URI at deploy time) |
| **Verification harness** | `ember-verify/` — `verify.mjs`, `navtest.mjs`, `deploy.py`, `liveshot.mjs`, `stitch.py` |
| **Final live check** | **295 / 295** verify checks + **35 / 35** navigation checks across `1440×900`, `390×844`, `844×390` — **0 failed, 0 app errors, 0 px horizontal overflow** |
| **Screenshots** | `downloads/ember-kaiseki-70s-react-live.png` (1440×5603, full home) · `downloads/ember-kaiseki-70s-react-courses.png` (1440×3711, full courses) |
| **Archive** | No `.zip` produced for this build (per brief) |

---

## 1. What was built

### Four hash routes

| Route | Hash | Purpose | Headline |
|---|---|---|---|
| **Hearth** | `#/` | 4-plane hero, ticker, house manifesto, Voronoi crack-seam compare, 7-row service & sourcing ledger, chef's note | `EMBER · 74` — "One fire, one counter, fifty-one winters of Kyoto cooking." |
| **Courses** | `#/courses` | 12 seasonal kaiseki modules as 3D-flip cards with season/craft filters, live search, empty state and reserve-to-prefill | "Twelve courses, written by the season." |
| **Fermentation Lab** | `#/fermentation-lab` | Interactive Broth, Koji & Sear Lab — 3 kinetic models, 9 sliders, 4 lighting presets, reference plates | "The Broth, Koji & Sear Lab." |
| **Bookings** | `#/bookings` | Private counter booking in a native `<dialog>` with date validation, error summary, confirmation reference; 6-question FAQ | "Reserve the counter." |

### The hero — Non-split Flipped Editorial with Left-Bleed Panorama

The hero is a **4-plane 3D depth stack** (`perspective: 1300px`, `transform-style: preserve-3d`) and
is deliberately **not** a 50/50 split: the real photograph bleeds off the **left** edge as a
panorama, while the editorial copy is **right-aligned** and flipped to the right side of the stage.

| Plane | Z-depth (source) | Asset | Behaviour |
|---|---|---|---|
| **L1 — Panorama plate** | `translateZ(-180px) scale(1.16)` | Pexels **36073022** (`w=1600&fm=jpg`, HTTP 200), open-hearth chef & flame in a dim Kyoto kitchen, left-bleed 70% width with an ember-to-charcoal gradient veil | Static, masked right+bottom into `#120E0C`; caption `PL. 01 — OPEN HEARTH, KISHU BINCHŌTAN · 842°C` |
| **L2 — Thermal HUD canvas** | `translateZ(-90px) scale(1.06)` | Live `<canvas>` (2D) — `HearthHud.jsx`: pre-rendered additive ember sprites rising from the hearth zone, 36-tick rotating thermal reticle, celadon heat arc, ember sweep arc, scanning line, heat bloom | `requestAnimationFrame` loop; **pauses via IntersectionObserver when off-screen / tab hidden**, **renders one static frame under `prefers-reduced-motion`**; `data-running` / `data-reduced` flags exposed for the harness |
| **L3 — Editorial copy** | `translateZ(40px)` | `EMBER · 74` (Archivo Black, clamp 54→94 px), serif-lede, CTA pair ("Reserve the counter" ember / "Twelve courses" ghost) and 4-stat strip (`12 seats · 09 courses · 842° · 1974`) | Right-aligned, text-shadow depth |
| **L4 — Cut-out hero** | `translateZ(145px)` | **`ember-knife-cut.webp`** — transparent cut-out of a hand-forged Japanese **nakiri chef's knife** (source Pexels 14247989, `rembg` `isnet-general-use` + `post_process_mask`, alpha-bbox crop, gentle +16% brightness lift, 507×1100 WebP, 57 KB, clean alpha with no enclosed holes) | **Pointer tilt ±7° (`rotateX`) / ±9° (`rotateY`) + scroll parallax (`-64px`)** written to CSS vars `--px/--py/--sy`; `drop-shadow` ember halo; disabled under reduced motion; on ≤860 px collapses to a flat, non-3D stacked layout (panorama → copy, cutout top-right at 27–30 svh) |

Decorative details: vertical `L4 · HAND-FORGED NAKIRI — SAKAI, 1972` tag, thermal HUD chips
(`THERMAL RETICLE · EK-74 · LIVE`, `KISHU BINCHŌTAN 842°C`, `35.0116° N · 135.7681° E`), scroll cue,
and a film-grain overlay (SVG `feTurbulence` data URI, 3.2% opacity, pointer-transparent).

---

## 2. Palette, type & tokens

**Color system — 60 / 30 / 10** (banned defaults avoided; no pure black, no cream/terracotta family;
dark charcoal carries ~60% of the page, Rice Mist ~30%, ember + celadon ~10%):

| Token | Hex | Role | Share |
|---|---|---|---|
| `--ink` | `#120E0C` | **Deep Charcoal** — hero, dark sections, footer, primary text on rice | 60% |
| `--ink-2` / `--ink-3` | `#1A1411` / `#241B15` | elevated dark surfaces, card backs, stage | — |
| `--rice` | `#FAF7F2` | **Warm Rice Mist** — manifesto, ledger, catalogue & lab bodies, light text on charcoal | 30% |
| `--rice-ink` | `#1C1613` | body ink on rice | — |
| `--ember` | `#EA580C` | **Hearth Ember** — primary CTA, active chips, wordmark `· 74`, seam line, open-row icons | — |
| `--ember-bright` / `--ember-deep` / `--ember-ink` | `#F97316` / `#C2410C` / `#B13B08` | hover CTA / gradients / accessible ember text on rice | — |
| `--teal` | `#14B8A6` | **Celadon Teal** — serif italic accents, HUD reticle arc, induction side, rim light | — |
| `--teal-deep` / `--teal-ink` | `#0D9488` / `#0B6E64` | hover / text on rice | — |
| lines & muted | `rgba(250,247,242,.14–.26)` / `rgba(28,22,19,.14–.28)` | hairlines, ledger rules, metadata | — |

**Self-hosted typography** — one `src/fonts.css` (190.7 KB), every face inlined as a **WOFF2 data
URI** (latin subset, zero Google Fonts CDN requests, zero third-party font calls; fonts render with
no FOIT/FOUT shift):

| Family | Weights / styles | Licence | Role |
|---|---|---|---|
| **Archivo Black** | 400 | SIL OFL 1.1 | `EMBER · 74`, section display headlines, card titles, numbers |
| **Archivo** | 400 / 500 / 600 / 700 | SIL OFL 1.1 | body, UI, buttons, chips, labels |
| **Instrument Serif** | 400 roman / 400 italic | SIL OFL 1.1 | kaiseki pull-quotes, `<em>` accents, card romaji subtitles, “vs” |
| **IBM Plex Mono** | 400 / 500 / 600 | SIL OFL 1.1 | HUD, kickers, ledger meta, lab readouts, formulas, system labels |

Other tokens: `--head-h: 76px` (64 px ≤760 px), `--maxw: 1280px`, `--ease: cubic-bezier(.2,.75,.2,1)`,
radius scale 2–10 px (editorial sharp, no pill spam), borders as structure, 1970s print markers
(numbered kickers `01`–`05`, index stamps `1974 — 2026`, circular **74** hanko seal, hairline ledger
table, ember ticker band).

---

## 3. Architecture & file tree

```
templates/ember-kaiseki-70s-react/
├── README.md                    ← this file
├── index.html                   ← meta/OG/theme-color, inline SVG ember favicon, #root
├── package.json / package-lock.json
├── vite.config.js               ← base './', cssCodeSplit:false, assetsInlineLimit:0
├── sandbox.config.json          ← {"template":"static"}
├── public/
│   └── ember-knife-cut.webp     ← L4 rembg cut-out (507×1100, 57 KB; inlined by deploy.py)
├── dist/                        ← npm run build output (index.html + assets/style-*.css + assets/index-*.js + cutout)
└── src/
    ├── main.jsx                 ← StrictMode root; imports fonts.css + 5 stylesheets
    ├── fonts.css                ← Archivo Black / Archivo / Instrument Serif / IBM Plex Mono (WOFF2 data URIs)
    ├── App.jsx                  ← AudioProvider, hash route switch, page titles, scroll-reveal observer, Suspense fallback
    ├── hooks/
    │   ├── useHashRoute.js      ← '' | '/courses' | '/fermentation-lab' | '/bookings' → route id
    │   ├── useReducedMotion.js  ← matchMedia('(prefers-reduced-motion: reduce)') listener
    │   └── useAudio.jsx         ← opt-in hearth AudioContext (2.2 s baked loop; closed on toggle-off & unmount)
    ├── data/
    │   └── content.js           ← PHOTOS (25 Pexels ids + photo(key,w) &fm=jpg helper), NAV, COURSES (12),
    │                              CRAFTS_META, LEDGER (7), FAQ (6), LIGHTING_PRESETS (4), LAB_DEFAULTS
    ├── components/
    │   ├── Icons.jsx            ← 22 consistent 1.7-stroke inline SVG icons + EmberMark
    │   ├── Header.jsx           ← fixed header, scroll-progress bar, desktop nav, sound toggle, Reserve CTA, mobile drawer
    │   ├── Footer.jsx           ← wordmark, Explore links, Visit details, credits
    │   ├── Hero.jsx             ← 4-plane hero stage + pointer tilt/scroll parallax
    │   ├── HearthHud.jsx        ← L2 canvas: ember sprites + rotating thermal reticle (IO pause / reduced static)
    │   ├── HomeView.jsx         ← Ticker, Manifesto, Compare section, Ledger section, ChefNote
    │   ├── CompareSeam.jsx      ← Voronoi crack-seam compare (54 cells, half-plane clipping, SVG objectBoundingBox clipPath)
    │   ├── Ledger.jsx           ← 7-row single-open Service & Sourcing Ledger accordion
    │   ├── CoursesView.jsx      ← catalogue tools (search / season chips / craft chips / reset), 3D flip cards, empty state
    │   ├── LabView.jsx          ← tabs, 9 sliders, 3 models, metrics, grade, formula, canvas scenes, 4 lighting presets, refs
    │   └── BookingsView.jsx     ← booking card, evening timeline, visit info, native <dialog> form/confirmation, FAQ accordion
    └── styles/
        ├── base.css             ← tokens, reset, grain, skip-link, progress bar, header/drawer, buttons, shared type, page head, footer, responsive, reduced motion
        ├── home.css             ← hero 4 planes, ticker, manifesto, Voronoi compare, ledger, chef note
        ├── courses.css          ← tools, chips, 3D flip cards, empty state
        ├── lab.css              ← tabs, sliders, metrics, stage + 4 lighting styles, refs, CTA
        └── bookings.css         ← booking card, timeline, FAQ, native <dialog> form, errors, confirmation
```

**Component inventory per route**

- **`#/` Hearth** — `Header` · `Hero` (+ `HearthHud` canvas, L4 cutout) · `Ticker` · `Manifesto` (photo `PL. 02`, 4-item list, 5-stat column, hanko seal) · `CompareSeam` · `Ledger` · `ChefNote` (bg photo `29511216`, serif quote, CTA) · `Footer`.
- **`#/courses`** — `Header` · `CoursesView` page head (crumb, title, stats) · tools panel (`SearchIcon`, season chips ×5, craft chips ×5, live count, reset) · `course-card` ×12 (front: photo/№/season/title/romaji/craft/“Course details”; back: syllabus, facts `Session / Counter / Fee`, “Reserve this course”, “Back”) · empty state (“0” outline numeral, message, reset) · foot note · `Footer`.
- **`#/fermentation-lab`** — `Header` · page head · tabs (`Broth`, `Koji`, `Sear`) · `LabCard` (3 sliders per mode, 3 metric tiles, counter verdict + sub-readout, “House standard” reset, house note) · model formula card · `LabStage` (canvas, 4 HUD corners/chips, 74 seal, `data-mode`, `data-light`) · 4 lighting preset buttons + caption · 3 reference plates (`PL. 07–09`) · CTA band · `Footer`.
- **`#/bookings`** — `Header` · page head (stats `¥28,000 · 09 · 18:00 · 20:30 · Tue–Sat · 12`) · `booking-card` (photo `9424910`, 4-row price list, `Reserve the counter` / `Private room for six` triggers) · `booking-info` (evening timeline 18:00/18:30/21:30, visit list, cedar-room photo `32722834`) · FAQ (6 rows) · FAQ CTA · `<dialog class="booking-dialog">` (form or confirmation) · `Footer`.

---

## 4. Interactive systems in detail

### 4.1 Voronoi Crack-Seam Compare (`CompareSeam.jsx`, Home §03)

- **Real geometry, not decoration.** A deterministic (seed `1974`) jittered **9 × 6 = 54-seed Voronoi
  diagram** over a `1000 × 625` user-unit space is built once with `useMemo`: every seed's cell is the
  bounding rectangle successively clipped against the perpendicular bisector half-plane of every
  other seed (Sutherland–Hodgman clipping in `clipPoly`).
- **Clip boundary = union of left Voronoi cells.** Each cell whose seed lies left of the seam
  threshold is emitted as a `<polygon>` (coordinates normalised to 0–1) inside one inline
  `<clipPath id="seam-clip" clipPathUnits="objectBoundingBox">`. Multiple shapes in a single clipPath
  produce their **union**, applied via `clip-path: url(#seam-clip)` to the charcoal-sear image layer
  (base layer = induction photograph). Dragging the seam therefore snaps the fracture along genuine
  Voronoi edges.
- **Crack network & ember seam.** Shared cell edges (deduplicated by rounded endpoints) are drawn as
  a faint crack network (`crack-net`) and the **edges separating left/right cells** are stroked as a
  glowing ember crack line (`crack-seam`, `#FB923C`, `vector-effect: non-scaling-stroke`, glow
  drop-shadow). Four ember nodes + a 58 px ember knob sit on the seam handle.
- **Three input routes**: pointer drag anywhere on the 16:10 frame (`setPointerCapture`), the
  labelled range input (`8–92`, step 1, native arrow/Home/End keys), and “Split 50 / 50” reset.
- **Readouts** update live: charcoal share / induction share percentages, stacked bar, fixed facts
  (charcoal 842 °C radiant · smoke 38% · crust 3.0 mm vs induction 230 °C · smoke 0% · 1.4 mm).
- Images: **36936380** (charcoal steak, Lucas Gramatica) vs **4253311** (induction sear, cottonbro
  studio), both Pexels `w=1400&fm=jpg`. Frame hover adds ember border + glow ring (Hover-Delta gate).

### 4.2 Service & Sourcing Ledger (`Ledger.jsx`, Home §04 — 7 rows)

Single-open accordion (row 01 open by default, `aria-expanded` / `aria-controls` / `role="region"` +
`hidden` panels). Rows:

| No. | Entry | Meta | Stats shown |
|---|---|---|---|
| 01 | Binchōtan & the hearth | Wakayama · lit 04:30 | Fuel `Kishu binchōtan` · Radiant heat `842°C` · Burn `5 hours` |
| 02 | Dashi & the fermentation pantry | Rausu kombu · 48-hour cold infusion | Cold infusion `48 hrs` · Koji culture `since 1974` · Barrels `11 cedar casks` |
| 03 | Kaiseki seasons | 12 micro-seasons · rewritten every 14 days | Menu cycle `every 14 days` · Local produce `68%` · Courses `9 per evening` |
| 04 | The counter & seating | 12 seats · hinoki · two seatings | Counter `12 seats` · Private room `6–12 guests` · Seatings `18:00 & 20:30` |
| 05 | Sourcing & growers | 11 farms · 4 fishmongers | Farms `11 partners` · Fishmongers `4` · Rice `Kameoka single-paddy` |
| 06 | Technique & apprenticeship | 4-year apprenticeship · 3-month rotation | Apprenticeship `4 years` · Rotation `3 months per station` · Alumni `8 in Kansai` |
| 07 | Vessels, waste & return | Kiyomizu-yaki · 92% kitchen reuse | Kitchen reuse `92%` · Kiln `Kiyomizu-yaki, Kyoto` · Repair `Kintsugi, local` |

Hover: row tints ember-tinted background, shifts 6 px, title and round `+` icon turn ember; open row
icon rotates 45° and fills ember.

### 4.3 Fermentation Lab — Broth · Koji · Sear (`LabView.jsx`, `#/fermentation-lab`)

Three real mathematical models re-evaluated on every slider change (React state → `useMemo` model →
metric tiles + canvas repaint).

| Model | Controls (range, default) | Equations (as implemented) | House standard | Counter verdict thresholds |
|---|---|---|---|---|
| **01 Broth** — Kombu dashi extraction | Temperature `50–100 °C` (65) · Time `15–240 min` (120) · Kombu ratio `5–50 g/L` (20) | `k = 0.018 · exp[−(68 000/8.314)(1/T − 1/338.15)]` (Ea 68 kJ/mol, k₆₅ = 0.018/min); `E = 1 − e^(−k·t·r)`, `r = 0.62 + 0.38·min(1.6, ratio/20)`; `Umami = E·100·(0.72 + 0.28·min(1.4,ratio/20)/1.4)`; bitterness for T>74 °C: `((T−74)/26)·(0.35+0.65·min(1,t/180))·100`; `Clarity = 100 − 0.82·bitter − (T≥92?8:0) − max(0,(t−200)/40·6)`; `Score = 0.56·Umami + 0.44·Clarity` | 65 °C · 120 min · 20 g/L → **Umami 81 · Clarity 100 · Bitterness 0 · Extraction 88% · House standard** | ≥82 House standard · ≥68 Counter-ready · ≥50 Serviceable · else Off the pass · bitter >55 → “Astringent — pull back” |
| **02 Koji** — Rice koji bloom | Temperature `20–45 °C` (32) · Humidity `50–95 %` (78) · Days `1–14` (3) | `g = e^(−((T−34)/6.8)²)·(0.35 + 0.65·humidity/100)`; `Bloom = 1 − e^(−0.62·g·days)`; `α-amylase = Bloom·240·e^(−((T−33)/10)²)` U/g; `Sweetness = Bloom·100·(0.68+0.32·humidity/100)`; over-fermented when T>40 or days>10 or (T>38 and days>7) | 32 °C · 78 % · 3 days → **Bloom 77% · 182 U/g · Sweetness 71 · House standard** | Bloom ≥0.72 House standard · ≥0.45 Nearly there · else Too cold / too young · over → “Over-fermented — turn the tray” (+ aroma note “Ammonia note — over-fermented”) |
| **03 Sear** — Maillard crust | Surface temp `120–320 °C` (220) · Time `30–360 s` (90) · Moisture `0–40 %` (8) | `rate = e^((T−150)/34)` (Q₁₀ ≈ 2.1); `M = 1 − e^(−0.0024·rate·t·(1 − 0.7·moisture/100))`; Crust `= M·100`; Char `= clamp((M−0.86)/0.14)·100`; Smoke `= clamp((max(0,T−170)/150)·55 + moisture + M·14)`; crust thickness `= M·3.2·(0.65+0.35·min(1,T/300))` mm | 220 °C · 90 s · 8 % → **Crust 80 · Char 0 · Smoke 38 · 2.3 mm · House standard** | Char>30 “Charted — acrid edge” · M≥0.74 House standard · ≥0.55 “Golden — needs heat” · ≥0.30 “Pale — keep going” · else “Raw centre risk” · T<140 & t>240 “Grey-band — boiled, not seared” |

Each mode paints its own canvas scene (4:3, DPR-aware, redrawn on state/resize):

- **Broth** — charcoal-ceramic bowl with celadon glaze ring, dashi liquid graded pale-straw → amber
  → muddy by extraction/bitterness, konbu ribbon fading as it gives up its essence, shimmer arc,
  bubbles scaled by temperature, steam wisps above 70 °C.
- **Koji** — cedar tray with 150 rice grains (deterministic RNG) gaining white fuzzy halos, celadon
  koji flecks and an ochre over-fermented tint; condensation beads scaled by humidity.
- **Sear** — steel pan + handle over an ember/celadon heat ring, irregular ribeye with a 4-stop
  Maillard colour ramp (raw pink → golden → mahogany → char), crust speckles, binchōtan grill marks,
  char patches, sheen, sizzle particles scaled by heat and moisture.

**Four 1970s studio lighting presets** (Rourke Heath’s lighting list, applied twice — inside the
canvas `drawLightOverlay` and as CSS on `.lab-stage[data-light]` + `::after` overlay + border glow):

| Preset | Temp / key / rim | Signature |
|---|---|---|
| **Firelight** (default) | 2400K · key 18% · rim 0% | Low-key ember underglow from below, dark top band |
| **Chiaroscuro** | 3200K · key 74% · rim 4% | Hard single diagonal shaft, 55% shadow block |
| **Celadon Rim** | 5600K · key 12% · rim 66% | Teal rim glow from top-right, dark body, teal border |
| **North Window** | 5200K · key 46% · rim 10% | Soft diffuse top-left wash, low contrast |

Reference plates below: Pexels **35105416** (koji room jars), **8982387** (dashi bowl),
**18128285** (Kishu binchōtan seams).

### 4.4 Courses catalogue (`CoursesView.jsx`, `#/courses`)

**12 modules — 4 seasons × 3, 4 crafts.** Front face: photo, big number, season label, romaji serif
subtitle, display title, `technique · hours`, “Course details” flip button. Back face (rotated
`rotateY(180deg)` in the same CSS grid cell so card height never jumps): syllabus paragraph,
`Session / Counter / Fee` facts, `Reserve this course` (writes `sessionStorage.ek_course_id` and
navigates to `#/bookings`, where the select is prefilled) and `Back`.

| No. | Course | English | Season | Craft | Technique | Session | Counter | Fee | Pexels |
|---|---|---|---|---|---|---|---|---|---|
| 01 | Sakizuke | The First Bite | Spring | Knife | Knife & Seasoning | 2.5 hrs | 8 seats | ¥16,500 | 32027921 |
| 02 | Hassun | The Seasonal Platter | Spring | Plating | Plating & Colour | 3 hrs | 8 seats | ¥21,000 | 37058525 |
| 03 | Hearth Tempura | Oil, Glaze & Flame | Spring | Hearth | Hearth & Oil | 3 hrs | 6 seats | ¥19,500 | 3622477 |
| 04 | Mukozuke | Sashimi & Slicing | Summer | Knife | Knife & Raw Fish | 3.5 hrs | 6 seats | ¥24,000 | 32083434 |
| 05 | Suimono | Dashi, Salt & Clarity | Summer | Fermentation | Broth & Dashi | 2.5 hrs | 8 seats | ¥17,500 | 8982387 |
| 06 | Yakimono | Charcoal-Grilled Fish | Summer | Hearth | Hearth & Salt | 3 hrs | 6 seats | ¥22,000 | 32027915 |
| 07 | Takiawase | Slow-Simmered Vegetables | Autumn | Fermentation | Simmer & Broth | 3 hrs | 8 seats | ¥18,500 | 34536865 |
| 08 | Futamono | Lidded Hotpot | Autumn | Hearth | Steam & Hearth | 3.5 hrs | 6 seats | ¥26,000 | 40496141 |
| 09 | Gohan | Rice & Pickles | Autumn | Fermentation | Rice & Pickling | 2.5 hrs | 8 seats | ¥15,500 | 39692061 |
| 10 | Kō-no-mono | Pickling & Preservation | Winter | Fermentation | Pickling & Koji | 3 hrs | 8 seats | ¥17,000 | 32027926 |
| 11 | Mizumono | Wagashi & Sweets | Winter | Plating | Plating & Sweets | 2.5 hrs | 8 seats | ¥18,000 | 39692081 |
| 12 | Matcha | The Final Bowl | Winter | Plating | Whisk & Tea | 2 hrs | 8 seats | ¥14,500 | 6249717 |

Filtering: season chips (`All Seasons / Spring / Summer / Autumn / Winter`), craft chips (`All Crafts /
Hearth / Knife / Fermentation / Plating`), tokenised AND search across `no + name + en + season +
craft + technique + hours + price + detail`. A live result line announces the count (`aria-live`);
“Reset filters” appears whenever a filter or query is active. **Empty state** shows an outlined “0”,
“No course at this counter matches.”, the query/filters restated, and “Reset all filters”.
3D flip uses `perspective: 1500px` + `transform-style: preserve-3d` + `backface-visibility: hidden`
with `aria-hidden` / `tabIndex` handled per face; under reduced motion the transition is removed but
the state still toggles.

### 4.5 Bookings — native `<dialog>` with date validation (`BookingsView.jsx`, `#/bookings`)

- **Two triggers**: “Reserve the counter” (`open-booking`) and “Private room for six”
  (`open-booking-private`, presets 6 guests + private-room note + ¥168,000 estimate).
- **Native dialog**: `dialog.showModal()` (top layer, `::backdrop` blur), `aria-labelledby`, Escape
  (`cancel` → `close`), backdrop click (`e.target === dialog`), close X, Cancel. Focus is returned to
  the trigger by the browser; confirmation heading receives programmatic focus.
- **Fields**: Guest name · Email · Date (`type=date`, `min` = today local ISO, `max` = +120 days) ·
  Seating (`18:00` / `20:30`) · Guests (`1–8`) · Course (Chef’s nine-course seasonal omakase ¥28,000,
  or any of the 12 courses prefilled from the catalogue) · Notes. Live price estimate
  `¥28,000 × guests`.
- **Validation** (`noValidate`, custom messages, `aria-invalid`, `aria-describedby`, error-summary
  box `role="alert"` with jump links; focus moves to first invalid field):

| Check | Message |
|---|---|
| Name trimmed ≥ 2 chars | “Tell us the name for the reservation.” |
| Email regex `^[^\s@]+@[^\s@]+\.[^\s@]+$` | “Enter a valid email address so we can confirm.” |
| Date empty | “Choose a date for your visit.” |
| Date not a real calendar date | “Enter a valid calendar date.” |
| Date before today (local midnight) | “The counter can’t be booked in the past — choose a date from today onward.” |
| Date more than 120 days ahead | “We open reservations up to 120 days ahead.” |
| Date is Sunday or Monday (`getDay() 0/1`) | “The counter is closed Sundays and Mondays — choose Tuesday to Saturday.” |
| Seating not `18:00` / `20:30` | “Choose one of the two seatings.” |
| Guests not integer 1–8 | “Choose between 1 and 8 counter seats (for 9–12 guests, write to us about the private room).” |
| Course unknown | “Choose a course or the chef’s omakase.” |

- **Confirmation** replaces the form inside the same dialog: hanko `74 RECEIVED` stamp, reference
  `EK-74-####` (deterministic hash of name/email/date/seating/guests, seed 1974), guest line, full
  weekday date (`Tuesday 22 December 2026`), seating & guests, course label, email promise, and
  honest template note — **requests are validated in-browser only and never transmitted**.
  Buttons: “Done”, “Book another seating”.
- **FAQ accordion** (single-open, first open): seat inclusions & price, allergies/vegetarian (72 h
  notice), private cedar room (6–12, ¥168,000), cancellation policy (7 days), sake (¥9,500) / tea &
  koji (¥6,500) pairings, location & accessibility.

### 4.6 Opt-in Web Audio (`hooks/useAudio.jsx`)

- **Zero AudioContexts on load.** One `AudioContext` is created on the first press of the
  header/drawer “Hearth on/off” toggle (`aria-pressed`), and **closed on toggle-off and on unmount**.
- The 2.2-second loop buffer is synthesised in JS: brown-ish one-pole low-passed noise roar with a
  double swell, 46 exponentially-decaying ember crackle pops, a 55 Hz / 82.5 Hz ember bed hum, seam
  fades. Chain: BufferSource (loop) → low-pass 1600 Hz → gain 0.55 → master 0.72 → destination.
- No audio files, no autoplay, no network request.

### 4.7 Motion, accessibility, zero-CLS, Hover-Delta

- **Reduced motion**: CSS kill-switch for animations/transitions/smooth scroll; `.reveal` shown
  immediately; Hero tilt/parallax vars pinned to 0; HearthHud paints one static frame (`data-running="0"`,
  `data-reduced="1"`); card flips and lab lighting still change state instantly.
- **Scroll reveal**: IntersectionObserver adds `.is-in` (plus guaranteed safety timeout) so no
  content can remain hidden; reduced motion bypasses it.
- **A11y**: skip link, landmark header/nav/main/footer, `aria-current="page"`, `aria-expanded` /
  `aria-controls`, `role="tablist"/"tab"/"tabpanel"`, `aria-live` for counts and metrics, `aria-pressed`
  for toggles/chips/presets, labelled range inputs, canvas `role="img"` + descriptive `aria-label`,
  focus-visible rings (teal on dark, ember-ink on light), accessible names on every icon button.
- **Zero CLS**: fixed header height, explicit image `width/height` + CSS `aspect-ratio` frames on all
  photographs, font data URIs, grid-stacked flip-card faces, fixed-height ticker.
- **Hover-Delta Gate**: every button, nav link, chip, card, ledger row, tab, lighting button, FAQ row,
  compare frame/knob and burger has a measurable hover/focus delta (transform, box-shadow,
  border-color, background-color, color or padding); asserted by the Playwright harness.
- **Mobile drawer**: opens via burger (≤1100 px), 4 links + CTA + sound toggle, focus moves in,
  Escape closes and returns focus, body scroll locked while open, resize to ≥1025 px closes, compact
  column-reverse footer on short landscape screens (keeps the sound toggle clear of host overlays).

---

## 5. Verification results

Harness lives in `ember-verify/` (Playwright headless Chromium; reuses the shared
`rostova-verify/node_modules` symlink). Command pattern:

```bash
cd /workspace/ember-verify
# local build served on :4394 by serve.mjs, or live URL:
VP=desktop  URL=https://z3yht5.csb.app/ TRIES=10 GAP=5 ./runv.sh verify.mjs
VP=mobile   URL=https://z3yht5.csb.app/ TRIES=10 GAP=5 ./runv.sh verify.mjs
VP=landscape URL=https://z3yht5.csb.app/ TRIES=10 GAP=5 ./runv.sh verify.mjs
VP=desktop  URL=https://z3yht5.csb.app/ ./runv.sh navtest.mjs
```

### Final live deployment — https://z3yht5.csb.app/ (2026-12-19)

| Viewport | `verify.mjs` (Home · Courses · Lab · Bookings) | `navtest.mjs` (header/drawer/audio) | Total | Failed | App errors | Horizontal overflow |
|---|---|---|---|---|---|---|
| **Desktop 1440×900** | 101 / 101 | 15 / 15 | **116 / 116** | 0 | 0 | 0 px |
| **Mobile 390×844** | 97 / 97 | 10 / 10 | **107 / 107** | 0 | 0 | 0 px |
| **Landscape 844×390** | 97 / 97 | 10 / 10 | **107 / 107** | 0 | 0 | 0 px |
| **Total** | **295 / 295** | **35 / 35** | **330 / 330** | **0** | **0** | **0 px** |

What the 101 desktop checks cover (mobile/landscape run the same list minus desktop-only 3D-plane
transform assertions, which are replaced by a 4-plane presence check on the flat mobile hero):

- **Home** — route/title/`EMBER · 74` wordmark; four hero planes with matrix3d transforms & 1300 px
  perspective; L4 cut-out loaded; HUD canvas painted (non-zero pixels) and `data-running="1"`;
  `0 px` overflow; all 6 images `naturalWidth > 0`; all reveal blocks visible; HUD resumes after
  scroll; Voronoi compare (initial 50/50, clipPath polygon count, `#seam-clip` applied, seam path,
  slider→70 recompute, pointer drag→≈25, reset→50, keyboard arrows→52); ledger 7 rows, default open,
  open/close semantics & panel copy; Hover-Delta on hero CTAs, ledger row, compare frame, nav/burger;
  audio lifecycle (`created 0 → 1 → closed 1`).
- **Courses** — 12 cards, `0 px` overflow, 12/12 images loaded, Autumn filter → 3 (07/08/09), Autumn
  + Hearth → 1 (Futamono), reset → 12, search “matcha” → 1, “zzzz” → empty state, empty reset → 12;
  3D flip (`is-flipped`, `rotateY` matrix, aria/tabIndex swap, syllabus/fee text, unflip); Hover-Delta
  on card lift + shadow, chip, flip button; “Reserve this course” → bookings + select prefilled
  `mukozuke`.
- **Lab** — Broth default house standard & canvas painted; sliders change metrics + canvas + aria;
  high-temp bitterness verdict; House-standard reset; Koji tab/model, 44 °C → “Over-fermented” +
  “Ammonia” + canvas change; Sear default, 310 °C / 300 s / 30 % → “Charted” + char > 30 + canvas
  change; reset; all 4 lighting presets switch `data-light`, caption, canvas and produce 4 distinct
  stage styles; Hover-Delta on lighting button, tab, reset; 3/3 reference images.
- **Bookings** — `0 px` overflow, 2/2 images, 6 FAQ rows + toggle; native `<dialog>` `:modal` +
  focus inside; date min/max constraints; empty submit → error summary & focus; past date rejected;
  Sunday & Monday rejected; guest count → estimate ¥112,000; valid Tuesday → confirmation with
  `EK-74-####` reference + echoed date; Done closes & reopens fresh; Escape closes; private trigger
  presets 6 guests/note/¥168,000; close X; Hover-Delta on CTA & FAQ row; 0 app errors.

Local build was also verified: desktop 101/101, mobile 97/97, landscape 97/97, **desktop reduced-motion
101/101** (hero HUD paused/static, tilt vars 0, all reveals visible) and navtest 15/10/10.

**Pexels asset check:** 25 unique photo IDs in `content.js` → **25/25 HTTP 200** at `w=1400&fm=jpg`
(every URL pinned with `&fm=jpg`). Rendered image counts: Home 6, Courses 12, Lab 3, Bookings 2 — all
`complete && naturalWidth > 0` in every viewport on live.

**Screenshots (live, full-page stitched at 1440 px, host badge + hover state excluded):**

- `downloads/ember-kaiseki-70s-react-live.png` — 1440 × 5603 px (7 tiles, 6/6 images, 0 errors)
- `downloads/ember-kaiseki-70s-react-courses.png` — 1440 × 3711 px (5 tiles, 12/12 images, 0 errors)

> CodeSandbox’s live preview emits 3 host-origin console messages per page load (`/api/v1/sandboxes/{id}/phishing`
> 400 + CORS + `ERR_FAILED`) and injects an `Open Sandbox` iframe badge; these are host chrome, filtered
> out of app-error counts, and the badge is hidden only inside the screenshot harness style tag.

---

## 6. Build & deploy notes

```bash
cd templates/ember-kaiseki-70s-react
npm install
npm run build            # vite build → dist/ (index.html 1.7 kB, style 260.9 kB, index 240.8 kB, cutout 57 kB)
cd /workspace/ember-verify
python3 deploy.py --dry  # shows 4 files, 579,506 chars, 2 cutout references inlined
python3 deploy.py        # POST https://codesandbox.io/api/v1/sandboxes/define?json=1 → new sandbox id
```

- Deploy uses `sandbox.config.json = {"template":"static"}`, omits `package.json`, `vite.config.js`
  and binaries (Define API stores text only), and **replaces `./ember-knife-cut.webp` with a
  `data:image/webp;base64,…` URI** inside the built JS. Photographs stay remote Pexels URLs; fonts
  are already WOFF2 data URIs in the CSS. Deployed bundle: `index.html` (1,733 chars) +
  `assets/index-CpYVTA7H.js` (316,836 chars after inlining) + `assets/style-CskDWowP.css` (260,706
  chars) + `sandbox.config.json` = **579,506 chars / 4 files**.
- Sandboxes are create-only without an account: the first deploy `dzzx98` was superseded by `z3yht5`
  (landscape drawer footer tweak); share only **https://z3yht5.csb.app/**.
- No zip archive was created for this template.

---

## 7. Photo credits (Pexels free licence)

| Use | Pexels ID | Photographer (as listed on Pexels) |
|---|---|---|
| Hero L1 open flame | 36073022 | DΛVΞ GΛRCIΛ |
| L4 cut-out source (knife, rembg) | 14247989 | Max Griss |
| Manifesto chef portrait | 34627600 | Fer Valladarez |
| Chef-note background | 29511216 | Nguyễn Du |
| Booking counter | 9424910 | Airam Dato-on |
| Cedar room | 32722834 | Richard L |
| Compare — charcoal | 36936380 | Lucas Gramatica |
| Compare — induction | 4253311 | cottonbro studio |
| Courses | 32027921, 37058525 (Hiroko Nakagawa), 3622477 (Jonathan Borba), 32083434 (Valeria Boltneva), 32027915 (Gu Ko), 34536865 (Kevin Early), 40496141 (Misbaa eri), 39692061 (Szymon Shields), 32027926 (Gu Ko), 39692081 (Szymon Shields), 6249717 (Ryutaro Tsukata), 8982387 (makafood) | as listed |
| Lab references | 35105416 (Quang Nguyen Vinh), 8982387 (makafood), 18128285 (Pablo Rodríguez) | as listed |
| Extra pool for remixing (already in `content.js`) | 31416920 (robata, zhen ciang huang), 15814372 (tweezers plating, Andrea Mosti), 14887408 (embers, Shayne Spencer), 24186433 (soba dashi, Change C.C) | as listed |

---

## 8. 5-minute remix guide (chefs, restaurants, bakeries, food professors & more)

Everything editorial lives in `src/data/content.js`; palette tokens in `src/styles/base.css :root`;
the hero cut-out is a single file `public/ember-knife-cut.webp`; the three lab models are constants
inside `src/components/LabView.jsx`. To re-skin in ~5 minutes:

1. **Brand & copy** — replace `NAV`, `COURSES`, `LEDGER`, `FAQ`, `HERO`/Manifesto/ChefNote strings and
   `<title>`/meta in `index.html`. Change the wordmark in `Hero.jsx` (`EMBER` / `74`) and the footer.
2. **Palette** — edit the 6 core tokens (`--ink`, `--rice`, `--ember`, `--teal` and two inks). Keep the
   60/30/10 ratio; keep ember for the primary CTA and teal for secondary accents.
3. **Hero photos** — put new Pexels IDs into `PHOTOS.hero` (landscape, `w=1600`) and replace
   `public/ember-knife-cut.webp` with a new `rembg` cut-out (same filename avoids code edits).
4. **Courses** — swap the 12 entries (keep `craft` in `Hearth | Knife | Fermentation | Plating` or
   rename `CRAFTS` to match).
5. **Lab** — rename the three tabs and edit model constants/thresholds (defaults live in
   `LAB_DEFAULTS`; grading labels are plain strings in `brothModel / kojiModel / searModel`).
6. **Booking** — change prices in `BookingsView.jsx` (estimate `28000`, private note) and the
   validation rules in `validateBooking` (open days, horizon, party size).
7. **README keywords** — replace the keyword block in §12 so search finds the new template.

| New profession | Brand idea | Hero / cut-out swap | 12 modules → | Lab variables | Booking tweak |
|---|---|---|---|---|---|
| **Ramen & noodle bar** | “Broth & Steel — Chef …” | Steam-covered pork-bone pot hero; cut-out: ramen ladle / donburi bowl | 12 broths & toppings (tonkotsu, shoyu, miso, shio; noodle hydration, tare, chashu, ajitama, menma …) | Broth extraction → **tare & broth boil** (temp 85–100 °C × hours × bone ratio); Koji → **miso tare ageing**; Sear → **chashu torch-sear** | Counter stools 8, 15-min turns, no reservation inside 48 h |
| **Bakery / sourdough atelier** | “Crumb & Hearth — Head Baker …” | Baker loading a wood oven; cut-out: scored boule / lame | 12 bakes (country loaf, croissant lamination, brioche, rye, focaccia, baguette …) | Broth → **levain fermentation** (starter %, room temp, hours → rise %); Koji → **dough proof** (temp/humidity/time → volume); Sear → **oven spring & crust** (deck temp × bake time × steam → crust colour) | Morning bake slots 7:00/9:00, pickup address, 48-h cut-off |
| **Omakase / tasting restaurant** | “Counter 1974 — Chef …” | Dark counter + charcoal grill; cut-out: donabe / yanagiba | 12 courses: sakizuke … matcha (reuse structure 1:1 with new photos) | Same models, swap house standards (dashi 65 °C, koji 32 °C, sear 220 °C) | Seatings 18:00 / 20:30, private room 6–12, 120-day horizon |
| **Food professor / culinary lecturer** | “Chef-Prof. … — Culinary Science” | Kitchen or lecture kitchen; cut-out: chef’s knife / whisk | 12 seminars (Maillard, emulsification, fermentation, knife skills, plating, food safety …) | Broth → **extraction kinetics**; Koji → **fermentation curve**; Sear → **Maillard rate** (already ideal for a food-chemistry module) | Office hours & tasting-session bookings instead of counter |
| **Specialty coffee roaster** | “Roast & Ember — Roastery” | Roaster drum / cupping table; cut-out: hand grinder / cezve | 12 brews & origins (V60, espresso, cold brew, chemex, moka, cupping …) | Broth → **immersion extraction** (temp × time × dose → TDS/yield); Koji → **bean rest** (days × humidity → degas); Sear → **roast development** (charge temp × time × moisture → roast level) | Tasting flights & roastery cupping slots |
| **Steakhouse / charcoal grill** | “Binchōtan House — Pitmaster …” | Open flame & grate (use 36936380); cut-out: cleaver / steak knife | 12 cuts & heats (ribeye, skirt, tomahawk, tare, smoke, resting …) | Sear model becomes star; Broth → **brine & marinade**; Koji → **dry-age cabinet** (temp/humidity/days → crust %); Sear → **Maillard crust** | Table bookings, party size 1–8, private room |
| **Tea house / matcha & wagashi atelier** | “Tea & Ember — Tea Master …” | Tatami tea room (use 6249717 / 39692081); cut-out: chawan / chasen | 12 tea & sweet modules (usucha, koicha, wagashi, sencha, hojicha, dashi-maki …) | Broth → **sencha infusion** (water temp 60–95 °C × time × leaf ratio); Koji → **matcha oxidation/rest**; Sear → **hojicha roast** | Tea-seat slots, private tea room 2–6 |

---

## 9. Scope notes

- Reservations are a **front-end demonstration**: validated, given a reference and held in this
  browser session only — nothing is transmitted or stored. Swap `handleSubmit` for your API/booking
  provider to go live.
- Photographs are remote Pexels URLs (`&fm=jpg`, verified HTTP 200) — the page needs network for
  imagery; fonts, styles and JS are fully self-contained.
- CodeSandbox injects an “Open Sandbox” iframe badge on `.csb.app` previews; the landscape drawer
  footer was re-ordered so the drawer sound toggle is never covered by it.
- The hero’s 4-plane 3D transforms are active from 861 px upward; ≤860 px uses a flat stacked hero
  (same four assets, no overflow).

---

## 10. Dense analytic keyword & alias block (typo-tolerant search)

**Primary:** ember and kaiseki, ember & kaiseki, chef kenji takahashi, kenji takahashi, kyoto kaiseki,
open hearth culinary studio, 1970s kyoto restaurant template, japanese restaurant website template,
chef portfolio, culinary studio website, react template, react 18, vite 5, javascript jsx, single page
app, spa, hash routing, four routes, template, templete, templet, templat, tempalte, temaplate,
portofolio, portfolio, protfolio, portfolo, portfoilo, webssite, websit, restaurnt, resturant,
restaraunt, restraunt, chef webiste, kaiseki webiste.

**Culinary / cuisine terms:** kaiseki, kaiseki ryōri, kaiseki ryori, omakase, sushi counter, hinoki
counter, twelve seats, nine courses, seasonal menu, micro-seasons, sakizuke, hassun, mukozuke,
takiawase, futamono, yakimono, suimono, gohan, ko-no-mono, konomono, mizumono, matcha, wagashi,
tempura, sashimi, dashi, kombu, katsuobushi, koji, rice koji, shoyu, miso, nihonbashi, nakagyo-ku,
pontocho, kiyomizu-yaki, kintsugi, donabe, hinoki, binchotan, binchōtan, kishu charcoal, white
charcoal, robata, robatayaki, konro, hearth, open hearth, open flame, charcoal grill, maillard,
maillard reaction, crust, sear, searing, braise, simmer, plating, fermentation, pickling, tsukemono,
nukadoko, dashi extraction, broth clarity, umami, amino acid, glutamate, rice koji bloom, amylase,
alpha-amylase, enzyme activity, wagyu, hotpot, nabe, oden, grilled fish, yakizakana, unagi, soba,
miso soup, tea ceremony, chasen, chawan, 1974, 1970s, 70s, seventies, retro 70s, analog 70s.

**Real-photo / 3D / hero terms:** 4-plane hero, four plane, 3d depth, z-layers, z-depth, translateZ,
perspective, pointer tilt, scroll parallax, parallax, parralax, paralax, parallax hero, left-bleed
panorama, flipped editorial, right-aligned editorial, non-split hero, full-bleed photo, real
photography, pexels, free stock photos, copyright-free photos, rembg cutout, isnet-general-use,
transparent cutout, alpha cutout, knife cutout, japanese knife cutout, nakiri, santoku, webp cutout,
data uri image, canvas 2d, html canvas, live canvas, ember particles, thermal reticle, HUD, hud
overlay, intersection observer pause, off-screen pause, canvas pause, reduced motion, prefers-reduced-motion.

**Interactive terms:** voronoi, voronoi diagram, voronoi cells, voronoi crack, crack seam, crack-seam
compare, compare slider, before after slider, split compare, clip-path, clipPath, SVG clipPath,
objectBoundingBox, half-plane clipping, sutherland-hodgman, drag slider, keyboard slider, service &
sourcing ledger, ledger accordion, 7-row accordion, faq accordion, 3d flip card, flip card, 3D card
flip, rotateY, backface-visibility, course catalogue, filter chips, season filter, craft filter, live
search, typo tolerant search, empty state, reset filters, reserve prefill, sessionStorage prefill,
fermentation lab, broth lab, koji lab, sear lab, extraction kinetics, arrhenius, first-order kinetics,
Q10, reaction model, sliders, metrics readout, lighting presets, firelight, chiaroscuro, celadon rim,
north window, low key, rim light, window light, lighting styles, 34 lighting styles, color temperature,
dialog, native dialog, showModal, modal form, date validation, date-validated booking, closed sundays
and mondays, error summary, aria-invalid, confirmation reference, EK-74, private counter booking,
private cedar room, price estimate, opt-in audio, web audio, audio context, hearth ambience, crackle,
loop buffer, clean teardown, audio toggle.

**Stack / engineering / search aliases:** react, reactjs, react.js, react 18.3, vite, vitejs, vite 5,
jsx, hooks, useMemo, useState, useEffect, useRef, context, hash router, hash routing, single css
bundle, css variables, design tokens, self-hosted fonts, woff2 data uri, no google fonts, no cdn,
privacy friendly, accessible, a11y, aria, keyboard navigation, focus visible, skip link, zero cls,
hover delta, responsive, mobile, landscape, 0px overflow, 1440x900, 390x844, 844x390, playwright,
headless chromium, verification harness, codesandbox, csb.app, define api, sandbox.config.json, static
deploy, dist build, npm run build, template, templete, templet, templat, portofolio, portfolio,
parralax, parrallax, responsiv, wesbite, resturant, restaraunt, resturnt, cheff, kaseki, kaiseki
restaurant, japanese chef, chef site, culinary portfolio, food portfolio, restaurant website, 1970s
restaurant template, 70s restaurant website, 1970s culinary react template, “ember 74”, EMBER · 74,
“one season at a time”, “twelve seats”, “nine courses”, “broth koji sear lab”.
