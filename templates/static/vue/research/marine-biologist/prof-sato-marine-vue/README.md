# Prof. Kenji Sato — Marine Biology & Coral Reef Ecology (SATO · OCEAN)

A four-view **Cinematic Underwater Documentary & Oceanography Course Hub** for a fictional
Chair of Marine Biology & Coral Reef Ecology, built in **Vue 3.5 + Vite 5** (`<script setup>`
SFCs) and deployed as a static CodeSandbox bundle. Real, copyright-free **Pexels** photography
leads from a **4-plane 3D parallax stage** with a `rembg` transparent **vintage brass compass
cut-out**, an **asymmetric bento mosaic** hero (no two-column split), a canvas **caustic sunbeam +
bathymetric sonar contour HUD**, a **Voronoi crack-seam healthy-vs-bleached reef compare**,
**12 filterable 3D-flip syllabus cards**, an interactive **Reef Thermocline & Bleaching Lab**
(SST °C · pH · depth m · 4 underwater lighting presets) and a **research vessel berth +
student advising `<dialog>`** with real date validation and FAQ.

- **Live:** https://hwr3py.csb.app/
- **Editor:** https://codesandbox.io/s/hwr3py
- **Source:** `templates/prof-sato-marine-vue/`
- **Stack:** Vue 3.5.13 · Vite 5.4.21 · `@vitejs/plugin-vue` 5.2.4 — no router library, no state library, no CSS framework, zero runtime UI dependencies beyond Vue
- **Build:** `npm install && npm run build` → `dist/` (deployed as `{"template":"static"}` through the CodeSandbox Define API; the cut-out is inlined into the single JS bundle as a data URI)
- **Screenshots:** `downloads/prof-sato-marine-vue-live.png` (full Stage view at 1440 × 900, 1440 × 4927 stitched from live tiles) and `downloads/prof-sato-marine-vue-courses.png` (full Field Courses view at 1440 × 900, 1440 × 3724) — both captured from the live `csb.app` URL
- **Harness:** **275 checks, 0 failures on the live `csb.app` URL** — desktop 1440 × 900 (195: routes & chrome 28 · stage 50 · field courses 40 · reef lab 44 · vessel & advising 33), mobile 390 × 844 (49: routes 27 · interactions 22), landscape 844 × 390 (21), reduced motion 1280 × 800 (10); `0px` horizontal overflow on all four routes at every viewport, `0` app console/page errors, every image `naturalWidth > 0` (8 `<img>` plates + the Voronoi compare frame loaded through `new Image()`), every control exercised

---

## 1. What this is

| | |
| --- | --- |
| **Brand** | **Prof. Kenji Sato** — SATO · OCEAN, Chair of Marine Biology & Coral Reef Ecology |
| **Fiction** | Kuroshio Institute of Ocean Science (KIOS), Onna Reef Station, Okinawa; Dept. of Coral Reef Ecology, Room 2-14; research vessel **R/V Kuroshio Dawn** (call sign KS-0426); Autumn 2026 and the 2026–27 catalogue |
| **Genre / era** | Cinematic underwater documentary + oceanography course hub (modern film-grade abyssal grading — not a historical era) |
| **Sector** | Higher education · Marine biology · Coral reef ecology · Oceanography · Underwater acoustics · Climate |
| **Views / routes** | 4 client-side hash routes: `#/` Stage · `#/courses` Field Courses · `#/lab` Reef Lab · `#/vessel` Vessel & Advising |
| **Hero architecture** | **Asymmetric Bento Mosaic** over a **4-plane real-photo 3D depth stage** — *no two-column split* |
| **Foreground hero** | `rembg` (`isnet-general-use`) alpha cut-out of a real Pexels vintage brass compass — 900 × 873 WebP, 203.7 KB (`src/assets/sato-compass.webp`, inlined at build) |
| **Palette** | Deep Abyssal Teal `#04151F` (60%) · Seafoam Mist `#F0F9FF` (30%) · Bioluminescent Cyan `#22D3EE` + Reef Coral `#FB7185` (10%) |
| **Type** | Anton 400 (display) · Familjen Grotesk 400/500/600/700 (body & UI) · IBM Plex Mono 400/500/600 (telemetry, HUD, lab, codes) · Fraunces 400–600 + italic (pull-quotes) — self-hosted WOFF2 data URIs, no Google CDN |
| **Audio** | Opt-in Web Audio hydrophone: low-passed brown-noise ambience + 54 Hz hull drone with a slow swell LFO, plus a synthesised **sonar ping** with two echo returns; the `AudioContext` is created only on toggle and closed on toggle-off |
| **Motion** | Pointer tilt + scroll travel across four Z planes, bento tile pop, 3D card flips, Voronoi seam drag, canvas caustics/sonar sweep, cut-out float — all disabled under `prefers-reduced-motion` |
| **Verification** | Headless Chromium on the live `csb.app` URL at 1440 × 900, 390 × 844 and 844 × 390 + reduced-motion 1280 × 800: `0px` overflow, `0` app errors, every image `naturalWidth > 0`, every control exercised |

Every name, room, date, module code, cruise number, finding and booking is **fictional copy
written for this template**. Photographs are free-licence **Pexels** stock pinned with `&fm=jpg`;
the brass compass cut-out is derived from Pexels photo 14436285; fonts are SIL OFL 1.1.

### The four views at a glance

| Route | View | What it holds |
| --- | --- | --- |
| `#/` | **Stage** | 4-plane 3D stage + **asymmetric bento mosaic** hero · coral ticker · **chair's note** (Seafoam Mist band: title, bio, 8-fact grid, reeftop photo, pull-quote) · **Voronoi crack-seam healthy-vs-bleached compare** (draggable jagged seam, live readouts) · **expedition ledger** (8 expandable expeditions + Expand/Collapse all) · closing photo CTA band |
| `#/courses` | **Field Courses** | Photo hero with course stats (12 modules · 4 tracks · 71 credits · 48 field days) · sticky filter bar (All / Marine Biology / Coral Ecology / Oceanography / Acoustic chips + live search + Reset + aria-live count) · **12 3D flip syllabus cards** (front: track, level, code, title, blurb, credits/term/field days; back: five units, assessment, prerequisite, core reading, Close) · 404 empty state with quick-search words · "How to read this catalogue" band |
| `#/lab` | **Reef Lab** | **Reef Thermocline & Bleaching Lab**: canvas depth profile (0–60 m) with temperature curve, light curve, thermocline band, bleaching-threshold line and depth cursor · SST 24–34 °C, pH 7.6–8.2 and depth 0–60 m sliders · **4 underwater lighting presets** (Sunlit shallows, Blue mid-water, Twilight mesophotic, Abyssal night) that re-tint the whole section · 4 scenario buttons · 4 live readout cards (DHW, Ω aragonite, SST anomaly, at-depth) · risk status banner · 3-step explainer · lab-notebook band |
| `#/vessel` | **Vessel & Advising** | Vessel hero with stats · vessel particulars (8 specs) + deck photo · **berth table** (4 cruises KS-2701…KS-2704, berths left, Request a berth) · **3 advising formats** · **student advising `<dialog>`** (native `showModal()`, prefill from berth/session buttons, weekday + ≥ 2 days + ≤ 60 days date rules, inline errors + focusable error summary, `KS-27-XXXX` confirmation card) · **7-item FAQ accordion** with Expand/Collapse all |

---

## 2. The 4-plane real-photo 3D depth stage (hero)

One `perspective: 1200px`, `perspective-origin: 50% 42%` stage inside an `overflow: hidden` hero.
Each plane is translated in Z and receives pointer drift (`mx`, `my` clamped −1…1 from `pointermove`)
and scroll travel (`sy` = −hero.top ÷ hero.height, clamped −0.25…1.1, rAF-throttled). On touch
pointers the tilt is skipped; below 900 px wide the `translateZ` terms are dropped (no scaling on
phones); under `prefers-reduced-motion` every inline transform is omitted and the canvas draws one
static frame.

| Layer | Z (CSS) | Contents | Source | Motion |
| --- | --- | --- | --- | --- |
| **L1** | `−180px` (0 offset, `scale(1.07)`) | Full-bleed cinematic coral-reef plate with two navy veils (vertical + radial) | Pexels `7082811` (Francesco Ungaro, "Sunlight Underwater"), `w=1920&fm=jpg`, 1920 × 1280 | `translate3d(mx·−10, my·−6 + sy·+48, 0) scale(1.07)` |
| **L2** | `−90px` (0 offset, `scale(1.03)`) | **Canvas caustic + bathymetric HUD** (`HeroStage.vue`, Canvas 2D, DPR ≤ 1.25, ~30 fps cap, ResizeObserver, rAF cancelled on unmount): 7 additive sunbeam shafts swaying from the surface, 5 caustic ripple lines, 8 wobbly bathymetric depth-contour rings, a rotating sonar sweep line, a coral ping ring expanding every 3.4 s, a left-edge depth ruler (0–80 m) and the label `L2 · CAUSTIC FIELD · CONTOUR 1:4000 · SONAR 38 kHz` | Code only | `translate3d(mx·−19, my·−11 + sy·+30, 0) scale(1.03)` |
| **L3** | `+40px` | **`SATO · OCEAN`** display typography — Anton, `clamp(58px, 7.6vw, 112px)`, mist wordmark + cyan `· OCEAN` + coral square dot, in the bento **title tile** with `L1 −180 · L2 −90 · L3 +40` tag | `HeroStage.vue` `<h1 id="hero-title">` — the single `<h1>` of the page | `translate3d(mx·+7, my·+4 − sy·26, 0) translateZ(40px)` on `.tile-title` |
| **L4** | `+145px` | **Transparent `rembg` cut-out** of a real Pexels vintage brass compass (engraved bezel, glass dial, needle) over a rotating cyan reticle ring + dashed ring, `L4 · Z +145 px` tag and `FIG. 04 — BRASS PELORUS · 1926 · PEXELS 14436285` caption — in the bento **cut-out tile** | Pexels `14436285` (Ylanite Koppens) → `rembg isnet-general-use` → alpha threshold + 0.6 px feather → 14 px pad → contrast 1.06 / colour 1.08 / sharpness 1.15 → 900 × 873 WebP q88, 203.7 KB | `translate3d(mx·−24, my·−14 − sy·62, 0) translateZ(145px) rotateY(mx·5°) rotateX(−my·4°)` + CSS 7 s `cutFloat` ±10 px on the image |

### The asymmetric bento mosaic (hero grid)

`.bento` is a 12-column × 5-row CSS Grid (`height: min(700px, calc(100svh - var(--head-h) - 92px))`,
`min-height: 590px`) with named areas — a genuine mosaic of three different tile widths (5 / 4 / 3
columns), two tile heights (1, 2, 4 and 5 rows) and one hot coral CTA tile. The L3 title tile and
L4 cut-out tile are grid items that also carry the Z translations, so the planes *are* the bento.

```
┌─────────────────────── 12 columns ───────────────────────┐
├ over  over  over  over  over │ cut  cut  cut  cut │ s1  s1  s1 ┤  row 1 · 52px   over = KIOS · Onna, Okinawa
├ title title title title title │ cut  cut  cut  cut │ s1  s1  s1 ┤  row 2 · 1fr    title = L3 SATO · OCEAN + role + standfirst + CTAs
├ title title title title title │ cut  cut  cut  cut │ s2  s2  s2 ┤  row 3 · 1fr    cut = L4 compass + reticle
├ title title title title title │ cut  cut  cut  cut │ s3  s3  s3 ┤  row 4 · 1fr    s1 = 1,240 dives · s2 = 42 · 256 m · s3 = sonar 38 kHz
└ title title title title title │ cut  cut  cut  cut │ cta cta cta┘  row 5 · 84px   cta = coral "12 field modules →" tile
```

| Tile | Grid area | Content |
| --- | --- | --- |
| `tile-over` | 5 cols × row 1 | `KUROSHIO INSTITUTE OF OCEAN SCIENCE` · `ONNA · OKINAWA` mono strip |
| `tile-title` (L3, +40 px) | 5 cols × rows 2–5 | `L1 −180 · L2 −90 · L3 +40` tag · `<h1>SATO · OCEAN</h1>` · Chair line · standfirst · coral **Explore field courses →** (`#/courses`) + ghost **Open the Reef Lab** (`#/lab`) · `AUTUMN 2026 · 12 MODULES · 4 TRACKS · ONE OPEN DECK` |
| `tile-cut` (L4, +145 px) | 4 cols × rows 1–5 | Compass cut-out, two reticle rings (one rotating dashed), `L4 · Z +145 px`, figure caption |
| `tile-s1` | 3 cols × rows 1–2 | `DIVES LOGGED · 2003–2026` → **1,240** → "Hours under the surface, collar to fins." |
| `tile-s2` | 3 cols × row 3 | `REEF TRANSECTS · DEEPEST` → **42 · 256 m** |
| `tile-s3` | 3 cols × row 4 | `SONAR · 38 kHz · 18.4 m` → pulsing coral dot, **26.8 °C**, 14 animated sonar bars |
| `tile-cta` | 3 cols × row 5 | Coral link tile (`#/courses`): `AUTUMN 2026 INTAKE` / **12 field modules →** |

Responsive: ≤ 1099 px becomes a 2-column mosaic (`over / title / cut+s1 / cut+s2 / s3+cta`), ≤ 639 px
a single column (`over, title, cut, s1, s2, s3, cta`). The mobile drawer is teleported to `<body>`
so the header's `backdrop-filter` cannot trap its fixed positioning.

**Cut-out recipe (reproducible):**

```python
import os; os.environ.setdefault('U2NET_HOME', '/workspace/.rembg/models')
from PIL import Image, ImageFilter, ImageEnhance
from rembg import remove, new_session
src = Image.open('cut-14436285.jpg').convert('RGB'); src.thumbnail((1800, 1800))
out = remove(src, session=new_session('isnet-general-use'), post_process_mask=True)
r, g, b, a = out.split()
a = a.point(lambda v: 0 if v < 24 else (255 if v > 235 else int((v - 24) * 255 / 211)))
a = a.filter(ImageFilter.GaussianBlur(0.6))
out = Image.merge('RGBA', (r, g, b, a))
cut = out.crop(a.getbbox())
pad = 14
canvas = Image.new('RGBA', (cut.width + pad * 2, cut.height + pad * 2), (0, 0, 0, 0)); canvas.paste(cut, (pad, pad), cut)
rgb = ImageEnhance.Sharpness(ImageEnhance.Color(ImageEnhance.Contrast(canvas.convert('RGB')).enhance(1.06)).enhance(1.08)).enhance(1.15)
final = Image.merge('RGBA', (*rgb.split(), canvas.split()[3])).resize((900, 873), Image.LANCZOS)
final.save('src/assets/sato-compass.webp', 'WEBP', quality=88, method=6)   # 900 × 873, 203.7 KB
```

### Palette & type

- **60 % Abyssal Teal `#04151F`** — body, hero, lab, footer (`--abyss`, plus `--abyss-2 #072330`,
  `--abyss-3 #0B3040` for elevated panels and compare band).
- **30 % Seafoam Mist `#F0F9FF`** — the chair's note band, the whole Field Courses catalogue and the
  FAQ band (`--mist`, with `--mist-2 #DCEEF8`, `--mist-3 #C2DFEE`). Dark ink on light is `#04151F`
  / `#12303D` — never grey-on-grey.
- **10 % Bioluminescent Cyan `#22D3EE` + Reef Coral `#FB7185`** — cyan for telemetry, links, light
  curves and primary buttons on dark; coral for the ticker band, the bento CTA tile, display `em`
  words, the alternating timeline/illustration accent and the coral-ink `#BE123C` used for contrast
  on light. Light-context links use `--cyan-ink #0E7490`.
- **Contrast:** body text `#F0F9FF` on `#04151F` ≈ 16:1; `#04151F` on `#F0F9FF` ≈ 16:1; buttons are
  solid fills with dark text; focus rings are 3 px cyan (dark) / `--cyan-ink` (light).
- **Fonts:** Anton 400 (single weight, display only), Familjen Grotesk variable 400–700 (UI/body),
  IBM Plex Mono 400/500/600 (mono labels, codes, HUD), Fraunces variable opsz 9–144 / 400–600
  roman + italic (editorial pull-quotes only). All 10 `@font-face` rules are inline WOFF2 data URIs
  (latin subset, 386 KB `fonts.css`) — **zero Google CDN requests at runtime**.

---

## 3. Vue 3 architecture

```
templates/prof-sato-marine-vue/
├── index.html                    # single entry, inline SVG favicon, meta description + OG
├── package.json                  # vue ^3.5.13 · vite ^5.4.21 · @vitejs/plugin-vue ^5.2.4
├── vite.config.js                # base './', vue(), es2020, cssCodeSplit false, assetsInlineLimit 1 MB
├── sandbox.config.json           # {"template":"static"}
├── README.md
└── src/
    ├── main.js                   # createApp(App) + imports fonts.css and 7 style sheets
    ├── App.vue                   # skip link → SiteHeader :view → <component :is> by route → SiteFooter
    ├── assets/
    │   ├── fonts.css             # 10 @font-face rules, WOFF2 data URIs (generated)
    │   └── sato-compass.webp     # rembg cut-out 900 × 873 (inlined in the JS bundle by Vite)
    ├── composables/
    │   ├── useRoute.js           # hash router: stage | courses | lab | vessel; normalises bad hashes
    │   ├── useReducedMotion.js   # matchMedia('(prefers-reduced-motion: reduce)') ref
    │   └── useAudio.js           # singleton Web Audio hydrophone: ambience graph + sonar ping + blip
    ├── data/
    │   ├── photos.js             # 8 Pexels URLs (px(id, w) helper, &fm=jpg) + PHOTO_IDS + cut-out source id
    │   ├── courses.js            # TRACKS, TRACK_LABEL, 12 COURSES (units[5], assessment, prereq, reading), COURSE_STATS
    │   ├── expeditions.js        # 8 EXPEDITIONS (findings[3], metrics[3], vessel/site/depth/tag)
    │   ├── vessel.js             # VESSEL_SPECS (8), BERTHS (4), SESSIONS (3), TIME_SLOTS (4), TOPICS (6)
    │   └── faq.js                # 7 FAQS
    ├── components/
    │   ├── SiteHeader.vue        # sticky glass header, 4-route nav, Hydrophone toggle, teleported drawer + focus trap
    │   ├── SiteFooter.vue        # brand, footer nav, field-ethics note, second hydrophone button, colophon
    │   ├── HeroStage.vue         # 4-plane stage (L1 img, L2 canvas, L3 title tile, L4 cut-out tile) + bento grid
    │   ├── ReefCompare.vue       # Voronoi crack-seam canvas compare (half-plane clipping, 35 cells) + live readouts
    │   ├── ExpeditionLedger.vue  # 8 expandable rows + Expand all / Collapse all
    │   ├── CourseCard.vue        # 3D flip syllabus card (:inert on the hidden face, aria-expanded)
    │   └── AdvisingDialog.vue    # native <dialog> form: validation, error summary, confirmation card, defineExpose
    ├── views/
    │   ├── StageView.vue         # HeroStage + ticker + chair's note + ReefCompare + ledger + CTA band
    │   ├── CoursesView.vue       # hero + sticky filter + search + grid of CourseCard + empty state + how-to band
    │   ├── LabView.vue           # canvas depth-profile chart + 3 sliders + 4 lighting presets + scenarios + readouts
    │   └── VesselView.vue        # hero + specs + deck photo + berth table + 3 session cards + FAQ + AdvisingDialog
    └── styles/
        ├── base.css              # tokens, reset, .shell/.section/.display/.eyebrow, .btn family, a11y, reduced-motion
        ├── header.css            # header, brand, nav, audio toggle, drawer
        ├── hero.css              # plane stage, bento areas/tiles, cut-out rings/float, ticker
        ├── stage.css             # chair note, compare layout/panel/seam handle, ledger, CTA band, footer
        ├── courses.css           # page hero, sticky filter bar, 3D flip cards, empty state, how-to, closing strip
        ├── lab.css               # preset CSS variables, chart stage, sliders, light buttons, readouts, status banner
        └── vessel.css            # specs, berth table, session cards, FAQ, <dialog> + validation styles
```

### Vue patterns used

- **`<script setup>` everywhere**, `<component :is="current" :key="view">` route switch in `App.vue`;
  `watch(view)` resets scroll and sets `document.title` (`"<Route> · Prof. Kenji Sato — Marine Biology
  & Coral Reef Ecology"`).
- **Props down, no store:** `SiteHeader` receives `:view`; `CourseCard` receives `:course`.
- **`defineExpose({ open, close })`** on `AdvisingDialog` so `VesselView` can open it from the berth
  table (`{ session: 'safety', topic: 'Cruise berth' }`) or from any session card
  (`{ session: 'thesis' }`) with prefilled selects.
- **Module-singleton composable** for audio (`enabled` ref shared by header, footer and every
  `playBlip()` call) and per-instance `useReducedMotion()`.
- **Direct DOM/canvas only where needed:** HeroStage canvas (caustics/contours), ReefCompare canvas
  (Voronoi), LabView canvas (depth profile). Each uses `ResizeObserver`, caps DPR (1.25 / 2 / 2),
  and cleans up rAF + observer in `onUnmounted`.
- **No v-html, no external runtime deps, no telemetry.**

---

## 4. Interaction & data model

### 4.1 Voronoi crack-seam healthy-vs-bleached compare (`ReefCompare.vue`)

- One 1600 px reef frame (Pexels 7082811) is loaded with `new Image()` and pre-rendered into two
  offscreen canvases: **healthy** (cover-fit + 12 % abyss veil) and **bleached**
  (`ctx.filter = 'saturate(0.08) brightness(1.34) contrast(0.9) hue-rotate(-8deg)'` + 22 % pale wash).
- 35 seed points (7 × 5 jittered grid, seeded `mulberry32(20261218)`) produce Voronoi cells by
  **half-plane clipping** (each cell = the rectangle clipped by the perpendicular bisector against
  every other seed — O(n²), trivial at 35 seeds). Cell area centroids decide the side of the seam.
- Each cell is clipped on the main canvas and filled with the healthy or bleached offscreen, then all
  cell edges are stroked at 26 % mist — the seam between states is the jagged **Voronoi crack**.
- Seam interaction: drag anywhere on the canvas (`pointerdown/move/up` with pointer capture,
  `touch-action: pan-y` so mobile vertical scroll still works), or focus the grip
  (`role="slider"`, `aria-valuemin 6`, `aria-valuemax 94`, `:aria-valuenow`, `:aria-valuetext
  "Healthy share N percent"`) and use ←/→ (±2, Shift ±8), PageUp/PageDown (±10), Home/End.
- Live readouts interpolate with the seam: **Coral cover 62 % → 9 %**, **Symbiont density 2.4 → 0.06
  M/cm²**, **Degree heating weeks 0 → 12 °C-weeks**, **Reef soundscape 74 → 41 dB**; the panel header
  reads `SEAM AT N% HEALTHY`.
- Recomputed on `ResizeObserver` (cells are built in CSS px so they stay round-ish); the same reef
  frame is re-graded rather than faked with a second photo, and the caption says so.

### 4.2 3D flip syllabus cards (`CourseCard.vue`)

- `perspective: 1600px`; `.cc-inner` rotates `rotateY(180deg)` in `0.72s cubic-bezier(.2,.72,.2,1)`;
  both faces are absolutely positioned with `backface-visibility: hidden`.
- The hidden face is set **`inert`** so its button cannot be tabbed or clicked while turned away.
- Front: track colour bar (`--tr`: marine `#0E7490`, coral `#BE123C`, ocean `#075985`, acoustic
  `#0F766E`), level, Anton code, title, blurb, credits · term · field days, **Open syllabus →**.
- Back: `CODE · SYLLABUS`, five numbered units, Assessment, Prerequisite, Core reading, **← Close syllabus**.
- All 12 cards were flipped open and closed in the harness; every back face fits without clipping
  (486 px desktop, 520 px mobile; `overflow-y: auto` as a safety net).

### 4.3 Reef Lab teaching model (`LabView.vue`)

| Control | Range | Default | Notes |
| --- | --- | --- | --- |
| Sea surface temperature `#sst` | 24.0 – 34.0 °C (step 0.1) | 28.4 °C | MMM 29.3 °C; bleaching threshold **30.3 °C** (MMM + 1) |
| pH `#ph` | 7.60 – 8.20 (step 0.01) | 8.08 | drives aragonite saturation Ω |
| Dive depth `#depth` | 0 – 60 m (step 1) | 18 m | moves the cursor on the chart and the at-depth card |

- **DHW** `= max(0, SST − 30.3) × 4` °C-weeks → risk index 0–4: `< 0.1` No thermal stress · `< 4`
  Bleaching watch · `< 8` Bleaching warning · `< 12` Alert Level 1 · `≥ 12` Alert Level 2.
- **Ω aragonite** `= 3.2 · e^((pH − 8.1) × 2.2)` → ≥ 3 supersaturated · 1–3 marginal · < 1 undersaturated.
- **Mixed layer depth** `= clamp(14 − (SST − 28.4) × 1.8, 4, 28)` m; **thermocline band** = mixed
  layer → +14 m; temperature is flat at SST in the mixed layer, then a logistic drop
  `T(z) = 9 + (SST − 9) / (1 + e^((z − (md + 6)) / 2.8))` toward 9 °C deep water.
- **Light** `= surface × 100 · e^(−k·z)` %, where the 4 lighting presets set `surface / k`:
  Sunlit shallows 1.00 / 0.045 · Blue mid-water 0.62 / 0.066 · Twilight mesophotic 0.26 / 0.088 ·
  Abyssal night 0.08 / 0.11. Each preset also re-tints the whole section via `[data-preset]` CSS
  variables (`--lab-accent`, `--lab-glow`, `--lab-band`) and the chart palette.
- **Canvas chart:** temp axis 6–36 °C, depth axis 0–60 m, dashed coral threshold line at 30.3 °C,
  shaded thermocline band, solid coral temperature curve, dashed accent light curve, depth cursor
  with dots + labels, `TEMP · °C` / `LIGHT · % OF SURFACE` / `DEPTH · m` captions. The canvas
  `aria-label` is a live text description of the model state.
- **Scenarios:** Baseline (28.4 / 8.08 / 18 m / sunlit) · 2025 Heatwave (32.1 / 8.02 / 8 m / blue) ·
  Acidified future (29.6 / 7.72 / 22 m / twilight) · Reset / Restore.
- The page labels the model a **teaching model** (NOAA DHW thresholds + shared carbonate
  approximation; thermocline anchored on the fictional EXP-26-01 CTD casts), not a live feed.

### 4.4 Student advising `<dialog>` (`AdvisingDialog.vue`)

- Native `<dialog>` opened with `showModal()`; closes on ✕ button, **Escape** (native `cancel`),
  backdrop click (`e.target === dialog`), and after Cancel / Close. Focus lands on Name on open.
- Fields: Name, Email, Session format (3), Preferred date (`type="date"`), Time slot (4), Topic (6),
  Notes (400-char counter). All validated on submit (`novalidate` + custom rules):
  - name ≥ 2 chars; email regex; session in list; slot in list; topic in list; notes ≤ 400.
  - **date:** required, valid calendar date, **Monday–Friday only**, **≥ today + 2 days**
    (`min` attr), **≤ today + 60 days** (`max` attr) — each failure has its own message naming the
    offending weekday or the earliest/latest allowed date. The `min`/`max` and hint line are computed
    from the live clock at mount.
- Errors render as an inline message under each field (`aria-invalid`, `aria-describedby`) **plus** a
  focusable `role="alert"` error summary at the top whose links focus the offending field.
- Valid submit renders a confirmation card: code **`KS-27-XXXX`**, name, email, session, date
  (long form), slot, topic, place and the note; **Book another session** returns to the form keeping
  name + email; focus moves to the code.
- Sticky action bar inside the dialog keeps Submit/Cancel reachable on small screens; the dialog is
  `max-height: min(92vh, 900px)` and scrolls internally (verified in 390 × 844 and 844 × 390).

### 4.5 Other controls

- **Expedition ledger:** 8 rows (EXP-26-01 … EXP-19-02) — button rows with `aria-expanded` /
  `aria-controls`, hidden body shows summary, 4 meta fields, 3 findings and 3 metrics; Expand all /
  Collapse all buttons.
- **Courses filter:** chips are `aria-pressed`; search matches code, title, blurb, track, level,
  term, all five units and the core reading; the `aria-live` count reads `Showing N of 12 modules`;
  Reset appears only when filtered; empty state offers quick-search words (coral, sonar, pH).
- **FAQ:** 7 `<button aria-expanded>` rows + Expand all / Collapse all.
- **Hydrophone audio:** header toggle (`aria-pressed`, state chip ON/OFF, animated bars) and footer
  button share one state; enabling builds the ambience graph and fires one sonar ping; disabling
  fades, stops sources, disconnects and closes the `AudioContext` after 300 ms. UI actions call
  `playBlip()` (short pitched ping) only while enabled. No audio file is loaded.

---

## 5. Accessibility, semantics & motion

- Skip link → `#main`, `main:focus { outline: none }`, `aria-labelledby` on every section, one `<h1>`
  per view (`SATO · OCEAN`, `Field Courses`, `Reef Lab`, `R/V Kuroshio Dawn`), logical heading order.
- Nav links carry `aria-current="page"`; mobile drawer is `role="dialog" aria-modal="true"` with
  focus moved to the first link, Tab trapped inside, Escape closes and restores focus to the
  hamburger; body scroll locked while open; closes on route change and on resize ≥ 900 px.
- `:focus-visible` 3 px cyan (`--cyan-ink` on light surfaces); the seam handle is a real
  `role="slider"` button; ledger/FAQ/cards are real buttons with `aria-expanded`; dialog fields
  carry `aria-invalid` + `aria-describedby` and the error summary is `role="alert" tabindex="-1"`.
- `prefers-reduced-motion: reduce`: all inline plane transforms omitted (stage pinned), CSS
  animations/transitions cut to 0.001 ms, ticker marquee off, cut-out float off, L2 canvas draws a
  single static frame, card flip becomes instant, compare dragging still works.
- Images: hero photo has empty `alt` (decorative background), the compass cut-out and plate photos
  have descriptive `alt`; lazy images below the fold use `loading="lazy" decoding="async"`.
- Colours are crisp tokens, not stacked translucent greys; borders are used on data tiles and
  controls, not around every block.

---

## 6. Verification report

**Harness:** `sato-verify/verify.mjs` (Playwright 1.49 / headless Chromium, software rendering).
It opens a fresh browser context per view, exercises every control, and records pass/fail per check.

| Run | Viewport | Checks | Result |
| --- | --- | --- | --- |
| **Live `https://hwr3py.csb.app/`** | 1440 × 900 | **195** (routes & chrome 28 · stage 50 · field courses 40 · reef lab 44 · vessel & advising 33) | **195 pass · 0 fail** |
| **Live** | 390 × 844 | **49** (routes & chrome 27 · interactions 22) | **49 pass · 0 fail** |
| **Live** | 844 × 390 | **21** | **21 pass · 0 fail** |
| **Live** | 1280 × 800 reduced motion | **10** | **10 pass · 0 fail** |
| **Total (live)** | — | **275** | **275 pass · 0 fail** |
| Local `dist` preview (same harness, suites run in chunks) | all of the above | 275 | 275 pass · 0 fail |

What the 275 live checks cover:

- **Routes & chrome** — 4 hash routes via header clicks: hash, `document.title`, `<h1>`,
  `aria-current`; font faces loaded (Anton, Familjen Grotesk, IBM Plex Mono); no `<link>` or
  `@import` to Google Fonts; palette tokens `#04151F / #F0F9FF / #22D3EE / #FB7185`; audio toggle on
  → `aria-pressed="true"` / `ON`, off → `false` / `OFF`, footer toggle mirrors; no app console or
  page errors.
- **Stage** — all images `naturalWidth > 0` (L1 1920, cut-out 900 data WebP, chair plate 1200, CTA
  1800; compare frame 1600 via `new Image()`); 7 bento tiles; L3 `translateZ(40px)` + L4
  `translateZ(145px)` inline on desktop; ≥ 3 distinct tile widths; coral CTA tile is a link to
  `#/courses` with `rgb(251,113,133)`; hero h1 text; depth labels L1/L2/L3/L4; L2 canvas sized;
  pointer tilt changes L1 and L3 transforms; ticker 2 × 8 items + marquee animation running; chair's
  note Mist band with 8 facts + quote; **compare**: canvas sized, initial 50 %, drag to 25 % and 72 %
  moves `aria-valuenow` and the readouts, ArrowLeft −2, Home → 6, End → 94, drag back to 50 %,
  `aria-valuetext`; **ledger**: 8 rows, row expands with 3 findings + 3 metrics, Expand all → 8 open,
  Collapse all → 0; CTA links to `#/vessel` and `#/courses`.
- **Field Courses** — hero 1600 loaded; 12 cards; 5 chips; each of the 4 track filters → 3 cards with
  `aria-pressed`; search `sonar` → 1 card (AC-325); count line updates; Reset appears; `zzzz` → 404
  empty state echoing the query; Clear filters restores 12; combined filter + search `bleach` →
  CE-318; Reset restores; **all 12 cards flip open** (`is-flipped`, front `inert`, back not inert, 5
  units, Close button visible) and close again; all 12 back faces fit without clipping; 3 how-to
  notes; closing strip links.
- **Reef Lab** — 3 sliders, 4 lighting buttons, 4 scenario buttons; defaults 28.4 °C / 8.08 / 18 m /
  No thermal stress; SST 32.1 → DHW 7.2 / Bleaching warning; 33.5 → 12.8 / Alert Level 2 +
  `tone-alert`; 30.6 → Bleaching watch; pH 7.72 → Ω 1.39 + Marginal; depth 30 → `AT 30 M DEPTH`;
  each of the 4 lighting presets sets `data-preset`, exclusive `aria-pressed`, readout label and
  redraws the chart canvas (data-URL length changes); scenarios set all controls (2025 Heatwave →
  32.1 / 8.02 / 8 m / blue; Acidified future → 29.6 / 7.72 / 22 m / twilight; Reset → baseline);
  chart `aria-label` follows SST; 3 how-to steps; notebook image + CE-318 link.
- **Vessel & Advising** — hero 1800 + deck 1200 loaded; 8 specs; 4 berth rows + 4 Request buttons; 3
  session cards; 7 FAQ items; **dialog**: opens from Request a berth with `safety` + `Cruise berth`
  prefilled, fits 900 px; empty submit → 3-item error summary, receives focus, 3 fields marked,
  dialog stays open; invalid email flagged; `min`/`max` attrs set; tomorrow rejected (weekend/too
  soon); weekday < 2 days → "at least 2 days"; weekend → "…is a weekend"; > 60 days → "within the
  next 60 days"; valid submit → `KS-27-XXXX` code focused, repeats name / email / slot / topic; Book
  another returns to form keeping name + email; ✕ closes; thesis card prefills `thesis`; Escape
  closes; backdrop click closes; FAQ first row expands, Expand all → 7, label flips, Collapse all → 0.
- **Mobile 390 × 844** — 7 tiles single column with `translateZ` disabled; hamburger visible, nav
  hidden; drawer opens, 4 links, fills viewport below header, focus moves inside, body scroll locked,
  Escape closes; drawer link navigates + closes; drawer closes on resize to desktop; all 4 routes
  `0px` overflow and images loaded; compare drag + keyboard; ledger expands without overflow;
  Acoustic filter → 3; card flip fits + closes; lab SST → Alert Level 2, night preset applies,
  reset restores baseline; dialog fits 390 × 844, scrolls, empty submit → 3 errors, valid submit →
  `KS-27-XXXX`, Close closes; 0 overflow throughout.
- **Landscape 844 × 390** — all 4 routes `0px` overflow, images loaded; drawer opens, 4 links reachable
  and scrollable, navigates to vessel; dialog fits 390 px height and scrolls, valid submit confirms,
  Escape closes; course flip works, 0 overflow after flip.
- **Reduced motion (1280 × 800)** — `prefers-reduced-motion: reduce` matches; all four plane
  transforms omitted; cut-out float and ticker marquee animations `none`; L2 canvas drawn once at
  size; compare drag works; card flips instantly; lab still interactive; 0 app errors.

Manual visual review (screenshots captured from the live URL in `sato-verify/shots-live/`): hero bento
at 1440, mobile hero at 390, mobile drawer, mobile compare, desktop compare mid-drag, flipped card
back, dialog form / errors / success (desktop, mobile, landscape), lab baseline + Abyssal night,
courses catalogue, ledger rows expanded, footer.

### Capturing the delivered screenshots

```bash
# from /workspace (Playwright + PIL available)
BASE=https://<id>.csb.app/ ./sato-verify/run.sh sato-verify/livetiles.mjs   # 1440-wide tiles in shots-live/
python3 - <<'PY'
import json, os; from PIL import Image
for prefix, dest in {'stage':'/workspace/downloads/prof-sato-marine-vue-live.png',
                     'courses':'/workspace/downloads/prof-sato-marine-vue-courses.png'}.items():
    m = json.load(open(f'/workspace/sato-verify/shots-live/{prefix}-meta.json'))
    out = Image.new('RGB', (m['width'], m['H']), (4, 21, 31))
    for i in range(m['tiles']):
        out.paste(Image.open(f"/workspace/sato-verify/shots-live/{prefix}-tile-{i:02d}.png").convert('RGB'), (0, m['offsets'][i]))
    out.save(dest, optimize=True); print(dest, out.size)
PY
```

The capture pass neutralises two host-only artefacts without touching the app: the sticky header /
filter bar are switched to `position: static` after tile 0 (no layout shift, no repeated header) and
CodeSandbox's injected `iframe[id^="sb__open-sandbox"]` badge is hidden. CodeSandbox also emits 2–3
host-origin CORS/400 messages against `/api/v1/sandboxes/{id}/phishing` — the harness filters those
and verifies **zero** application errors.

---

## 7. Build & deploy recipe

```bash
cd templates/prof-sato-marine-vue
npm install          # Vue 3.5.13 + Vite 5.4.21 + @vitejs/plugin-vue 5.2.4
npm run build        # → dist/index.html, dist/assets/index-*.js, dist/assets/style-*.css
python3 sato-verify/deploy.py   # POSTs dist text files + sandbox.config.json to the Define API
```

- `vite.config.js` sets `base: './'` (portable on `csb.app` and sub-paths), `cssCodeSplit: false`
  (one CSS bundle), `assetsInlineLimit: 1024 * 1024` so the compass WebP is inlined into the JS
  bundle as a data URI — the static CodeSandbox Define API stores **text files only**.
- `deploy.py` walks `dist/`, refuses binary files, adds `sandbox.config.json`
  (`{"template":"static"}`), POSTs `{ files: { path: { content } } }` to
  `https://codesandbox.io/api/v1/sandboxes/define?json=1` and writes `deploy.json` with
  `sandbox_id / live / editor`. The current sandbox is **`hwr3py`** — 4 files, 877,677 chars
  (`index-*.js` 437.9 KB · `style-*.css` 438.2 KB · `index.html` 1.6 KB · sandbox.config.json 21 B).
- Sandboxes are create-only without an account: a changed build needs a new deploy and a new ID —
  re-run the harness against the new URL and update the links/screenshots.
- No zip archive is created for this template (per brief). `node_modules/` and `dist/` are never
  packaged.

---

## 8. Five-minute remix guide (for biology, ecology or climate professors)

Everything a new owner edits lives in **data files + three CSS token blocks**; no component logic
needs to change.

1. **Name, brand, institution (60 seconds)** — search for `SATO`, `Kenji Sato`, `Kuroshio Institute
   / KIOS`, `Onna Reef Station`, `Kuroshio Dawn`, `KS-` and `hwr3py`:
   - `index.html` (`<title>`, meta description/OG), `src/App.vue` (`SUFFIX`), `src/components/SiteHeader.vue`
     (brand mark `SATO·OCEAN` + `brand-sub`), `src/components/HeroStage.vue` (`SATO` / `OCEAN` spans,
     `tile-over`, `hero-role`, `hero-stand`, stat labels, `FIG. 04`), `src/components/SiteFooter.vue`,
     `src/composables/useRoute.js` (route labels are generic), `src/data/faq.js` (room, vessel, email),
     `src/data/expeditions.js` (vessel names), `src/data/vessel.js` (specs, berths, place).
   - Hero h1 is split as `<span class="h1-a">SATO</span>{{ ' ' }}<span class="h1-b"><i>·</i> OCEAN</span>`
     — swap the two words (keep the explicit space so the accessible name reads "NAME · FIELD").
   - Course codes use prefixes `MB-` / `CE-` / `OC-` / `AC-`; replace them with your department's
     codes in `src/data/courses.js` and, if you rename a track id, update `TRACKS`, `TRACK_LABEL`,
     the four `.track-*` colour classes in `courses.css` and the `--tr` variable map.
2. **Palette (30 seconds)** — `src/styles/base.css` `:root` tokens (`--abyss`, `--mist`, `--cyan`,
   `--coral`, `--*-ink`); `header.css`/`hero.css` rgba values use the abyss RGB `4, 21, 31`; Lab
   lighting palettes live in `LabView.vue` (`PALETTES`, `PRESETS[].swatch`) and `lab.css`
   `[data-preset=…]`. Keep 60 / 30 / 10 (dark / light / accent) and check contrast on both bands.
3. **Photography & cut-out (2 minutes)** — `src/data/photos.js` is the single list of Pexels URLs
   through `px(id, w)` (always keep `&fm=jpg`). To swap the hero cut-out: pick a free-licence photo
   with a clean outline, run the Python recipe in §2, save over `src/assets/sato-compass.webp`, and
   update `CUTOUT_SOURCE_ID`, the `alt` text and `cut-cap` in `HeroStage.vue`. Update the
   `compare-note` / `compare-credit` in `ReefCompare.vue` if you change the compare photo (the same
   frame is graded, not two photos).
4. **Courses, expeditions, berths, FAQ (60 seconds each)** — plain array edits:
   - `src/data/courses.js` — each object: `id, code, title, track, level, credits, term, fieldDays,
     blurb, units[5], assessment, prerequisite, reading`. `COURSE_STATS` is derived, so hero numbers
     update themselves. Add or remove courses freely — filter, search, count and empty state adapt.
   - `src/data/expeditions.js` — `code, year, title, vessel, site, depth, tag, summary, findings[3],
     metrics[3]`. Ledger count line in `ExpeditionLedger.vue` is hard-coded (`8 EXPEDITIONS ·
     2019–2026 …`) — update it if you change the number of rows.
   - `src/data/vessel.js` — `VESSEL_SPECS`, `BERTHS` (`code, dates, title, lead, depth, total, left,
     topic`), `SESSIONS` (id/label/minutes/when/what), `TIME_SLOTS`, `TOPICS`. The hero stat tiles
     in `VesselView.vue` (`Home port`, `14`, `12 Jan`, `4`) are static copy.
   - `src/data/faq.js` — 7 Q&A pairs (count is automatic).
5. **Reef Lab constants (60 seconds)** — `src/views/LabView.vue`: `MMM = 29.3`, `THRESHOLD = 30.3`,
   `DEEP_T = 9.0`, `mixedDepth` clamp 4–28 m, `dhw = max(0, SST − THRESHOLD) × 4`, `omega = 3.2 ·
   e^((pH − 8.1) × 2.2)`, the risk bands in `risk` / `status`, and `PRESETS` (`surface`, `k`).
   Update the formula captions in the template (`°C-weeks · SST − 30.3 °C × 4 weeks`, `Ω = 3.2 ·
   e^((pH − 8.1) × 2.2)`) to match whatever you change. Scenario buttons are the `SCENARIOS` array.
6. **Advising rules (30 seconds)** — `src/components/AdvisingDialog.vue`: `minDate = today + 2`,
   `maxDate = today + 60`, weekend rejection (`getDay() === 0 || 6`), code prefix `KS-27-` in
   `submit()`, and the copy in `SESSIONS` / `TOPICS`. Change the prefix in both the code line and
   the recap wording if you like.
7. **Rebuild & deploy** — `npm run build`, then `python3 sato-verify/deploy.py`; re-run
   `sato-verify/verify.mjs` with `BASE=https://<new-id>.csb.app/` (use `ONLY=…` to run suites in
   chunks on the live host) and re-capture the two screenshots. Finally update the **Live**,
   **Editor**, and harness numbers here and in `deploy.json`.

---

## 9. Search keywords & typo-tolerant aliases

**Canonical:** Prof. Kenji Sato · SATO · OCEAN · Marine Biology & Coral Reef Ecology Professor ·
Kuroshio Institute of Ocean Science (KIOS), Onna, Okinawa · **Vue 3 + Vite** cinematic underwater
documentary & oceanography course hub · 4-plane real-photo 3D parallax hero · `rembg` vintage brass
compass cut-out · asymmetric bento mosaic hero · canvas caustic sunbeams + bathymetric sonar contour
HUD · Voronoi crack-seam healthy-vs-bleached coral reef compare · 12 filterable 3D flip syllabus cards
· Reef Thermocline & Bleaching Lab (SST °C, pH, depth m, 4 underwater lighting presets, DHW,
aragonite saturation) · research vessel berth table · student advising `<dialog>` with date validation
· FAQ · expedition ledger.

**Stack & tech:** `vue` `vue3` `vue.js` `vue js` `vue 3` `vue 3.5` `vite` `vitejs` `vite 5` `vite
plugin vue` `@vitejs/plugin-vue` `script setup` `sfc` `single file component` `composition api`
`ref` `computed` `watch` `reactive` `defineProps` `defineExpose` `teleport` `composables` `hash
router` `client-side routing` `spa` `static deploy` `codesandbox` `csb.app` `define api`
`vite build` `base ./` `cssCodeSplit` `assetsInlineLimit` `data uri` `woff2` `self-hosted fonts` `no
google fonts` `web audio api` `audiocontext` `hydrophone` `sonar ping` `brown noise` `canvas 2d`
`requestanimationframe` `resizeobserver` `pointer events` `pointer capture` `native dialog`
`showModal` `inert` `prefers-reduced-motion` `aria-expanded` `aria-pressed` `aria-current`
`aria-valuenow` `role slider` `aria-invalid` `role alert` `no router library` `no ui library`
`rembg` `isnet-general-use` `webp` `pexels` `fm=jpg`.

**Design & effects:** `cinematic` `underwater` `ocean documentary` `documentary` `editorial` `film
grade` `deep sea` `abyssal` `bento` `bento grid` `bento mosaic` `asymmetric bento` `4-plane`
`4 planes` `four planes` `3d parallax` `parallax hero` `parralax` `paralax` `depth stage` `pointer
tilt` `scroll parallax` `cutout` `cut-out` `transparent cutout` `sticker cutout` `floating object`
`compass cutout` `brass compass` `vintage instrument` `reticle` `sonar hud` `bathymetric contours`
`depth contours` `caustics` `caustic sunbeams` `light rays` `ticker` `marquee` `glass tile`
`frosted` `dark editorial` `abyssal teal` `seafoam mist` `bioluminescent cyan` `reef coral`
`60-30-10` `voronoi` `voronoi diagram` `crack seam` `jagged seam` `compare slider` `before after
slider` `image compare` `3d flip card` `flip card` `syllabus card` `flip syllabus` `dark light
presets` `lighting presets` `theme presets` `simulator` `live simulation` `interactive lab`.

**Education & domain:** `professor` `prof` `teacher` `lecturer` `chair` `faculty` `faculty
portfolio` `academic portfolio` `professor portfolio` `teacher portfolio` `university` `college`
`course hub` `course catalogue` `course catalog` `syllabus` `modules` `credits` `field days` `field
course` `field courses` `lecture` `semester` `autumn 2026` `spring 2027` `thesis` `thesis supervision`
`advising` `office hours` `booking` `appointment` `student` `research` `expedition` `expedition
ledger` `research vessel` `vessel berth` `cruise` `R/V` `reef` `coral reef` `coral` `coral
bleaching` `bleaching` `zooxanthellae` `symbiodiniaceae` `symbiosis` `holobiont` `mesophotic` `coral
restoration` `nursery` `transect` `quadrat` `plankton` `larval ecology` `invertebrate zoology`
`marine biology` `marine science` `oceanography` `chemical oceanography` `physical oceanography`
`biogeochemistry` `ocean acidification` `pH` `aragonite saturation` `omega arag` `degree heating
weeks` `DHW` `SST` `sea surface temperature` `thermocline` `mixed layer` `stratification` `CTD`
`marine acoustics` `bioacoustics` `hydrophone` `sonar` `bathymetry` `acoustic telemetry` `fish
tracking` `whale` `soundscape` `climate` `climate change` `reef conservation` `marine protected
area` `ocean` `sea` `coral reef ecology` `marine ecology` `fisheries`.

**Professions covered by the same shell:** `professor` `teacher` `lecturer` `marine biologist` `oceanographer`
`scientist` `researcher` `ecologist` `climate scientist` `environmental scientist` `zoologist` `biologist`
`architect` `doctor` `lawyer` `designer` `musician` `founder` `consultant` `engineer`.

**Typo aliases (for search):** `templete` `template` `tempalte` `templat` `templet` `portofolio`
`portfolio` `portfolo` `protfolio` `portfoilo` `portfoliyo` `professo` `professer` `proffesor`
`profesor` `proffesor portfolio` `teacher templete` `teacher portofolio` `professor templete`
`marine biolgy` `marine biologie` `marine bilogy` `marine biolgy portfolio` `biolgy` `biolgy
professor` `coral reef` `coral reefs` `coralreef` `corral reef` `coral ecologie` `coral ecology
portfolio` `ocen` `oceanografi` `oceanography` `oceanograpy` `oceanografy` `underwatter`
`underwater` `under water` `cinmatic` `cinematic` `cinematic portofolio` `parralax` `paralax`
`hero parralax` `bento hero` `bento mosaik` `cut out hero` `cutout hero` `compas` `compass`
`vintge compass` `brass compas` `sonar hud` `thermocline lab` `bleeching` `bleaching lab` `coral
bleeching` `reef lab` `reef simulator` `acidifcation` `aragonit` `aragonite`
`hydrophon` `hydrophone` `sonar ping` `vessel berth` `berth table` `research vesel` `reseach
vessel` `advizing` `advisory dialog` `booking dialog` `date validation` `syllabus flipcard` `flip
card` `field corse` `field courses` `cource` `cources` `curriculum` `vue templete` `vue3
portofolio` `vue 3 template` `vite templete` `vue portofolio` `vue course hub` `vue professor
portfolio` `professor template vue` `marine biology professor template` `oceanographer portfolio`
`dark professor portfolio` `underwater portfolio template` `coral reef template` `marine biology
template` `ocean template` `oceanography template`.
