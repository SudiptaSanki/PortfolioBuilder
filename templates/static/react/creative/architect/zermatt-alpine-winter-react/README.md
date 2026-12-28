# Zermatt & Ice — Alpine Architecture & Glacial Engineering (Winter Alpine · React 18 + Vite)

A **current-season winter / alpine** template for a fictional high-altitude Swiss studio,
**Zermatt & Ice** — glacier vaults, summit stations, gondola terminals and timber lodges built
"where the snowline moves" at 2,588 m. Built with **React 18.3 + Vite 5**, real Pexels photography
laid into a **Centered Floating Monolith over a full-bleed 4-plane 3D stage**, a **Paint-Reveal
survey compare** (navy/cyan blueprint bleeding into the colour photograph with a noise-edged paint
stroke), **12 3D-flip alpine project cards**, an interactive **Glacial Elevation & Snow-Load Lab**
with real alpine load equations, and a **date-validated native `<dialog>` lodge booking sheet**.

> **Tagline:** Glacier vaults, summit stations and timber lodges above the tree line.
> *We build where the snowline moves.*

| | |
|---|---|
| **Live preview** | **https://fd2d3g.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/fd2d3g |
| **Sandbox ID** | `fd2d3g` (create-only static sandbox; 4 files, 616,850 chars; both rembg cut-outs inlined as data URIs) |
| **Stack** | React 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7 · plain CSS (5 files, one bundled stylesheet, 241.8 KB) · zero runtime dependencies beyond React |
| **Routes (hash)** | `#/` Base Camp · `#/projects` Twelve Built Sites · `#/lab` Snow-Load Lab · `#/bookings` Lodge |
| **Source folder** | `templates/zermatt-alpine-winter-react/` |
| **Build** | `npm install && npm run build` → `dist/` (deployed as `{"template":"static"}` via CodeSandbox Define API; `zermatt-goggles-cut.webp` + `zermatt-climber-cut.webp` are inlined at deploy time) |
| **Verification harness** | `zermatt-verify/` — `verify.mjs`, `deploy.py`, `liveshot.mjs`, `stitch.py`, `livecheck.mjs`, `look-*.mjs` |
| **Final local checks** | **847 / 847** across `1440×900` (169), `390×844` (170), `844×390` (170), desktop `prefers-reduced-motion` (166), mobile `prefers-reduced-motion` (172) — **0 failed, 0 app console/page errors, 0 px horizontal overflow** |
| **Live checks** | **38 / 38** on https://fd2d3g.csb.app/ — routes, overflow, **7/7** home images, **12/12** project images, Paint-Reveal, flip cards, enquiry prefill, lab presets, `<dialog>` validation + success, mobile drawer, mobile dialog fit, 0 app errors |
| **Screenshots** | `downloads/zermatt-alpine-winter-react-live.png` (1440×5106, full home) · `downloads/zermatt-alpine-winter-react-projects.png` (1440×3441, full projects) |
| **Archive** | No `.zip` produced for this build (per brief) |

---

## 1. What was built

### Four hash routes

| Route | Hash | Purpose | Headline |
|---|---|---|---|
| **Base Camp** | `#/` | 4-plane hero, ticker, Paint-Reveal survey compare, manifesto + field strip, 7-row altitude ledger, next-step band | `ZERMATT · 26` — "Glacier vaults, summit stations and timber lodges above the tree line." |
| **Projects** | `#/projects` | 12 alpine sites as 3D-flip cards with category filters, live search, empty state and enquire-to-prefill | "Twelve sites above the tree line." |
| **Snow-Lab** | `#/lab` | Glacial Elevation & Snow-Load Lab — 5 sliders, 3 exposure classes, 4 season presets, live SVG section, 10 outputs | "Model the snow before you sketch a wall." |
| **Lodge** | `#/bookings` | Three stays, photo band, 4-step arrival guide, native `<dialog>` booking with date validation, 6-question FAQ | "Sleep above the snowline." |

### The hero — Centered Floating Monolith on a Full-Bleed Stage (4 planes, 3D)

A `perspective: 1300px` / `transform-style: preserve-3d` stack. The monolith is a centered,
glass-frosted panel floating over a full-bleed Matterhorn photograph — deliberately **not** a
left-text / right-image split.

| Plane | Z-depth | Asset | Behaviour |
|---|---|---|---|
| **L1 — Full-bleed plate** | `translateZ(-180px) scale(1.16)` | Pexels **34192223** (Matterhorn snow peak, `w=1800&fm=jpg`), navy radial/linear veils, caption `PL. 01 — MATTERHORN, 4,478 M · FROM ZERMATT` | Scroll parallax via `--sy`; static under reduced motion; mobile collapses the plate to the hero background behind the monolith |
| **L2 — Snowfall & contour HUD** | `translateZ(-90px) scale(1.06)` | Live `<canvas>` (`SnowHud.jsx`): 8 slowly drifting topographic isolines + 48–130 drifting snowflakes; HUD corner readouts (`ALTIMETER · ZI-26 · LIVE`, `47.4206° N · 7.8590° E`, `SNOWPACK @ 2,588 M 2.4 m`, `O₂ −27% vs SEA LEVEL`) | `requestAnimationFrame`; pauses via IntersectionObserver off-screen / tab hidden; **one static frame** under `prefers-reduced-motion` (`data-reduced="1"`, `data-running="0"`) |
| **L3 — Centered floating monolith** | `translateZ(40px)` | Display type **`ZERMATT · 26`** (Familjen Grotesk 700, clamp 54→118 px, cyan `26`, crimson `·`), kicker, lede, two CTAs (`Twelve built sites` / `Snow-Load Lab`), 4-stat strip (`12 · 4,478 m · 2.4 m · 2012`), cyan corner brackets | Frosted glass `backdrop-filter` panel; pointer tilt `rotateX(±2.2°)` / `rotateY(±2.6°)` through `--px/--py`; on ≤860 px collapses to a flat stacked layout |
| **L4 — Cut-out foreground** | `translateZ(140px)` | **`zermatt-goggles-cut.webp`** — transparent cut-out of reflective ski goggles (source Pexels **36548332**, `rembg` `isnet-general-use` + `post_process_mask`, bbox crop, 913×607 WebP, 36.4 KB), tag `L4 · REFLECTIVE FIELD GOGGLES — 3,400 M` | Pointer tilt + scroll parallax (`+46px`); drop-shadow halo; floats top-right on mobile without covering text; hidden on short landscape |

A second cut-out — **`zermatt-climber-cut.webp`** (mountaineer swinging two ice axes, source Pexels
**18331820**, 810×751, 67.6 KB) — anchors the Field Note card inside the manifesto field strip.

---

## 2. Palette, type & tokens

**Color system — 60 / 30 / 10** (no warm cream, no terracotta, no pure black; deep navy carries
~60 % of the page, ice carries ~30 %, cyan + crimson ~10 %):

| Token | Hex | Role | Share |
|---|---|---|---|
| `--navy` | `#061320` | **Deep Glacial Navy** — hero, dark sections, footer, page heads | 60 % |
| `--navy-2` / `--navy-3` / `--navy-4` | `#0A1B2E` / `#0F2438` / `#143049` | elevated panels, card backs, diagrams | — |
| `--ice` | `#F1F5F9` | **Ice** — light sections (manifesto, FAQ, `<dialog>`), text on navy | 30 % |
| `--ice-ink` / `--ice-ink-2` | `#0B1B2B` / `#33485C` | body ink on ice | — |
| `--cyan` | `#38BDF8` | **Electric Cyan** — primary CTA, wordmark `26`, ladder/active chips, diagram snowline | 10 % |
| `--cyan-bright` / `--cyan-deep` / `--cyan-ink` | `#7DD3FC` / `#0284C7` / `#0B5F8A` | hover / gradients / accessible cyan text on ice | — |
| `--crimson` | `#E11D48` | **Alpine Crimson** — Reserve CTA, `·` in the wordmark, success buttons, drift meter | 10 % |
| `--crimson-bright` / `--crimson-deep` / `--crimson-ink` | `#F43F5E` / `#BE123C` / `#A3123A` | hover / gradients / accessible crimson text on ice | — |
| lines & muted | `rgba(241,245,249,.13–.27)` on navy · `rgba(11,27,43,.14–.28)` on ice | hairlines, ledger rules, metadata | — |

**Self-hosted typography** — one `src/fonts.css` (183.6 KB), every face inlined as a **WOFF2 data
URI** (latin subsets, zero Google Fonts CDN requests, zero third-party font calls):

| Family | Weights / styles | Licence | Role |
|---|---|---|---|
| **Familjen Grotesk** | variable 400–700 (1 WOFF2) | SIL OFL 1.1 | `ZERMATT · 26`, section headlines, card titles, big numerals, stay altitudes |
| **Switzer** | 400 / 500 / 600 / 700 | Free licence (Indian Type Foundry) | body, UI, buttons, nav, form fields |
| **Commit Mono** | 400 / 700 | SIL OFL 1.1 | HUD, kickers, ledger, lab readouts, formulas, captions |

Other tokens: `--head-h: 76px` (64 px ≤760 px) · `--maxw: 1280px` ·
`--ease: cubic-bezier(.2,.75,.2,1)` · radii 3–10 px (technical, sharp; no pill spam except sound
toggle) · hairline borders as structure · fine ice-crystal grain (`body::after`, 3 % opacity) ·
selection cyan.

---

## 3. Architecture & file tree

```
templates/zermatt-alpine-winter-react/
├── README.md                    ← this file (deep analytic, typo-tolerant)
├── index.html                   ← meta/OG/theme-color #061320, inline SVG mountain favicon, #root
├── package.json / package-lock.json
├── vite.config.js               ← base './', cssCodeSplit:false, assetsInlineLimit:0
├── sandbox.config.json          ← {"template":"static"}
├── public/
│   ├── zermatt-goggles-cut.webp ← L4 rembg cut-out (913×607, 36.4 KB; inlined by deploy.py)
│   └── zermatt-climber-cut.webp ← field-note rembg cut-out (810×751, 67.6 KB; inlined by deploy.py)
├── dist/                        ← vite build (index.html + assets/style-*.css + assets/index-*.js + cut-outs)
└── src/
    ├── main.jsx                 ← StrictMode root; imports fonts.css + 5 stylesheets
    ├── fonts.css                ← Familjen Grotesk / Switzer / Commit Mono (WOFF2 data URIs)
    ├── App.jsx                  ← AudioProvider, hash route switch, page titles, data-in scroll-reveal observer, Suspense fallback
    ├── hooks/
    │   ├── useHashRoute.js      ← '' | '/projects' | '/lab' | '/bookings' → route id; parseHashQuery() for ?enquire=
    │   ├── useReducedMotion.js  ← matchMedia('(prefers-reduced-motion: reduce)') listener
    │   └── useAudio.jsx         ← opt-in wind bed + pentatonic ice chimes (one AudioContext, full teardown)
    ├── data/
    │   └── content.js           ← PHOTOS (18 Pexels ids + photo(key,w) &fm=jpg helper), NAV, CATEGORIES, PROJECTS (12),
    │                              LEDGER (7), MANIFESTO (3), FAQ (6), STAYS (3), EXPOSURE (3), LAB_DEFAULTS, LAB_PRESETS (4), TICKER
    ├── lib/
    │   └── labModel.js          ← computeLab() — pure model: sk(z), μ₁(α), Ce, snowline, mass balance, demand, span, frost, permafrost, drift, grade
    ├── components/
    │   ├── Icons.jsx            ← 18 consistent 1.7-stroke inline SVG icons + PeakMark logo
    │   ├── Header.jsx           ← fixed header, scroll-progress bar, desktop nav, sound toggle, Reserve CTA, mobile drawer
    │   ├── Footer.jsx           ← brand, Explore / Studio / Enquiries columns, credits
    │   ├── Hero.jsx             ← 4-plane hero stage, pointer tilt + scroll parallax
    │   ├── SnowHud.jsx          ← L2 canvas: contour isolines + snowfall (IO pause, reduced static frame)
    │   ├── PaintReveal.jsx      ← blueprint ↔ colour canvas compare with noise-edged paint blob (slider + pointer)
    │   ├── HomeView.jsx         ← Hero, Ticker, PaintReveal, Manifesto + field strip, Ledger, NextBand
    │   ├── Ledger.jsx           ← 7-row Altitude Ledger
    │   ├── ProjectsView.jsx     ← search / category chips / live count / 3D-flip card grid / empty state / enquire links
    │   ├── LabView.jsx          ← 5 sliders, exposure segmented control, 4 season presets, hero load readout, 2 meters, 10 output tiles, method <details>
    │   ├── LabDiagram.jsx       ← live SVG elevation section (1,500–4,480 m axis, mountain silhouette, cabin section, snow blanket, drift wedge, wind arrows, 0 °C isotherm)
    │   └── BookingsView.jsx     ← stay cards, photo band, 4-step guide, FAQ <details>, BookingDialog (native <dialog>, validation, confirmation)
    └── styles/
        ├── base.css             ← tokens, reset, grain, skip-link, progress, header/drawer, buttons/chips, shared type, page head, footer, responsive, reduced motion
        ├── home.css             ← hero planes, ticker, Paint-Reveal, manifesto, field strip, ledger, next band, home responsive
        ├── projects.css         ← tools, chips, 3D flip cards, back spec sheet, empty state, cardIn keyframe, responsive
        ├── lab.css              ← panel, presets, sliders, segmented control, diagram, hero readout, meters, output tiles, method, responsive SVG type
        └── bookings.css         ← stay cards, band, steps, FAQ, native <dialog>, form, errors, confirmation, responsive
```

**Component inventory per route**

- **`#/` Base Camp** — `Header` · `Hero` (L1 plate, `SnowHud` canvas, L3 monolith, L4 goggles cut-out) · `Ticker` · `PaintReveal` · `Manifesto` (3 principles + 3-plate field strip with climber cut-out + 4-stat band) · `Ledger` (7 rows) · `NextBand` · `Footer`.
- **`#/projects`** — `Header` · page head (kicker, H1, lede, 4 stats) · tools (search with custom clear, 6 filter chips with counts, live `role="status"` count) · 12 `pcard` flip cards (front: photo / № / category / place / title / year · load / `Specs` chip; back: summary, 4-row spec sheet, `Back`, `Enquire`) · empty state + `Clear filters` · foot note + lab link · `Footer`.
- **`#/lab`** — `Header` · page head · `.lab` two-column instrument (`lab__panel` inputs in a sticky card; `.lab__stage` diagram card, hero roof-load readout + 0–6 kN/m² gauge, glacier-balance diverging meter, thermal-demand meter) · 10 output tiles · method `<details>` with formulas & standards · `Footer`.
- **`#/bookings`** — `Header` · page head (`Open booking sheet`, `Read the house notes`, 4 stats) · 3 stay cards · full-width night-cabin band · 4-step arrival guide · FAQ (6 native `<details>`) + CTA · `BookingDialog` (native `<dialog>` form / confirmation / error summary) · `Footer`.

---

## 4. Interactive systems in detail

### 4.1 Paint-Reveal Survey Compare (`PaintReveal.jsx`, Home §01)

A Codrops-style monochrome architectural survey that **bleeds into colour with a noise-edged
paint stroke** — built from one real photograph and a canvas, not a stack of stock overlays.

- **Blueprint layer** — the Pexels photo (modern timber houses in snowy forest, **6552568**) is
  CSS-filtered into a navy/cyan blueprint: `grayscale(1) contrast(1.4) brightness(1.08) invert(1)
  sepia(1) hue-rotate(170deg) saturate(3.6)`, beneath a 48 px cyan survey grid
  (`mix-blend-mode: screen`), corner crop marks and a drawing-sheet title block
  (`FIG. 01 — TIMBER ROW, TÄSCH · 1,620 M / PLAN & SECTION 1:200 · REV C · SNOW LOAD 2.2 kN/m² /
  47°42′N / 7°51′E`).
- **Colour paint layer** — a DPR-aware `<canvas>` draws the same photograph at full colour, clipped
  to an organic radial blob: `r(θ) = R · (1 + 0.125 sin(3θ + s·1.7) + 0.065 sin(7θ + 3.1s + 0.45t)
  + 0.04 sin(11θ − 0.65t + 0.4s) + 0.022 sin(19θ + 2.2s + 0.3t))`, plus **5 satellite paint drops**
  (each with a smaller secondary drop) at seeded angles around the rim — the noise-edged splatter.
  A 1.5 px `rgba(241,245,249,.42)` rim hairline traces the blob while reveal < 99.5 %.
- **Three input routes**: the labelled range slider (`0–100`, step 1, arrow/Home/End keys), three
  preset chips (`Survey only` 0 · `Half bleed` 50 · `As built` 100), and **pointer / finger hover**
  over the sheet — the blob centre lerps to the pointer (`--cx/--cy` in `data-*`), while the slider
  drives the radius `R = 0.78·diag · (0.08 + 0.92·rel^0.85)`. At 100 % the clip is lifted so the
  full colour photograph fills the frame edge to edge.
- **Live readouts**: `% colour` badge (bottom right), slider `<output>`, mirror counter, legend
  dots, plus `data-reveal`, `data-hover`, `data-ready`, `data-cx/cy/radius/time` for the harness.
- **Reduced motion**: rAF loop disabled, wobble time frozen at `0.00`, redraws only on input;
  hint line announces the reduced state.
- **Aspect**: 16:9 desktop → 4:3 ≤860 px; `touch-action: pan-y` so vertical page scroll is never
  blocked.

### 4.2 Projects archive — 12 3D-flip cards (`ProjectsView.jsx`, `#/projects`)

Each card is a `perspective: 1400px` article; `.pcard__inner` (`preserve-3d`, 0.75 s `--ease`)
rotates `rotateY(180deg)` when flipped. Front and back faces are real DOM siblings with
`backface-visibility: hidden`, and the turned-away face gets `pointer-events: none` so hit-testing
stays correct even in software rasterisers. Cards enter with a staggered `cardIn` keyframe
(`calc(var(--i) * 35ms)`), so filtering never leaves a hidden card behind.

| No. | Site | Place | Category | Year | Roof load | Pexels |
|---|---|---|---|---|---|---|
| 01 | Aletsch Glacier Vault | Grosser Aletsch · 3,240 m | Glacier & ice | 2025 | 4.6 kN/m² | 26690658 |
| 02 | Chalet Bianca | Findel · 2,410 m | Lodging | 2024 | 3.4 kN/m² | 4969837 |
| 03 | Gornergrat Summit Observatory | Gornergrat · 3,089 m | Summit & science | 2023 | 5.2 kN/m² | 20367493 |
| 04 | Riffelalp Sky Gondola | Riffelalp · 2,222 m | Transit | 2025 | 3.0 kN/m² | 32733087 |
| 05 | Eispalast Ice Tunnel | Matterhorn Glacier · 3,880 m | Glacier & ice | 2022 | Ice surcharge · 0.9 MPa | 27080018 |
| 06 | Hörnli Ridge Refuge | Hörnli · 3,260 m | Summit & science | 2021 | 5.8 kN/m² | 38606146 |
| 07 | Nocturne A-Frame | Täsch · 1,940 m | Lodging | 2026 | 2.6 kN/m² | 6550305 |
| 08 | Zermatt Timber Row | Zermatt · 1,620 m | Lodging | 2024 | 2.2 kN/m² | 12932834 |
| 09 | Frozen Falls Walk | Breitmatten · 2,150 m | Public terrain | 2023 | 2.8 kN/m² | 41201355 |
| 10 | Trift Night Shelter | Trift · 2,760 m | Summit & science | 2022 | 4.9 kN/m² | 32654475 |
| 11 | Glacier Lake Overlook | Findelgletscher · 2,980 m | Public terrain | 2026 | 4.4 kN/m² | 28624220 |
| 12 | Gornergrat Cog Line Depot | Gornergrat · 3,089 m | Transit | 2024 | 5.0 kN/m² | 35093469 |

- **Search** (tokenised, every word must appear in title / place / summary / structure / capacity /
  category / tags): `gondola` → 1 (Riffelalp), `glacier` → 4 (Aletsch Vault, Gornergrat
  Observatory, Eispalast, Glacier Lake Overlook), `larch` → 2, `zzzzqqq` → empty state with
  `Clear filters`.
- **Category chips**: All 12 · Glacier & ice 2 · Lodging 3 · Transit 2 · Summit & science 3 ·
  Public terrain 2. Live `role="status"` count: "Showing 4 of 12 sites · Glacier & ice · “glacier”".
- **Flip accessibility**: front flip button `aria-pressed`, `tabIndex` swapped (`-1` on the hidden
  face), back face `aria-hidden` mirrored; `Back` button returns; ESC not needed. **Enquire** links
  to `#/bookings?enquire=<slug>` → BookingsView pre-fills the *Project reference* field with
  `Title — Place` and auto-opens the booking `<dialog>` once.

### 4.3 Glacial Elevation & Snow-Load Lab (`LabView.jsx` + `LabDiagram.jsx`, `#/lab`)

Six inputs feed one pure model (`computeLab` in `src/lib/labModel.js`), re-evaluated in a `useMemo`
on every change:

| Input | Range (default) | Output name |
|---|---|---|
| Site elevation `z` | 1,600 – 4,480 m (2,588) | `sk(z)` ground snow load |
| Roof pitch `α` | 15° – 60° (38°) | `μ₁` roof shape coefficient |
| Design snow depth `d` | 0.5 – 4.0 m (2.40) | glacier mass balance |
| Wind exposure | Sheltered valley `Ce 0.85` · Open slope `Ce 1.00` · Exposed ridge `Ce 1.30` | load multiplier + drift |
| Mean winter temperature `T` | −20 to +4 °C (−9.0) | snowline, balance, demand, frost |
| Envelope U-value | 0.10 – 0.40 W/m²K (0.16) | thermal demand + grade |

**Equations as implemented**

```
sk(z)     = 0.55 + max(0, z − 1200) × 0.00215                    kN/m²      SIA 261 / EN 1991-1-3 Annex A
μ₁(α)     = 0.8 (α ≤ 30°) · 0.8 × (60 − α)/30 (30–60°) · 0 (α ≥ 60°)        EN 1991-1-3 Table 5.2
s         = sk × Ce × μ₁                                          kN/m²      roof snow load
roofDepth = s × 101.97 / 320                                      m          fresh snow at 320 kg/m³
snowline  = z + T × 150                                           m          0 °C isotherm estimate
B         = −1600 − 95 T + 140 d                                  mm w.e./yr degree-day glacier mass balance
q         = U × (20 − T) × 5.8 + 10 + 12 (Ce − 1)                 kWh/m²·yr  thermal demand (grade A+ < 30, A < 45, B < 70, C < 100, D)
span      ≈ 6.4 × (2.0 / max(0.6, s))^0.42 × (1 + 0.012 (α − 30)) m          indicative glulam clear span
frost     = 0.9 + 0.05 × max(0, −T)                               m          SIA 267 guide value
drift     = sk × (Ce − 0.85) × 0.9  (exposed ridge only)          kN/m²      lee drift surcharge
permafrost index = (z − 2600)/150 + (−T)/4  →  Unlikely <1 · Possible <3 · Probable <6 · Continuous ≥6
```

**Season presets** (chips set all six inputs; each also verified in the harness):

| Preset | Hint | Elev / α / d / Ce / T / U | Roof load s | Balance | Demand (grade) | Permafrost |
|---|---|---|---|---|---|---|
| Default | — | 2588 · 38° · 2.40 · 1.00 · −9.0 · 0.16 | **2.07 kN/m²** | −409 (Retreating) | 36.9 (A) | Possible |
| **Dec Solstice** | 21 Dec · first snow | 2588 · 42° · 1.90 · 1.00 · −12.0 · 0.14 | 1.70 kN/m² | −194 | 36.0 (A) | Possible |
| **Jan Deep Winter** | 20 Jan · peak snowpack | 2588 · 38° · 2.80 · 1.30 · −16.0 · 0.14 | **2.70 kN/m²** | +312 (Advancing) | 42.8 (A) | Probable |
| **Mar Föhn** | 15 Mar · warm wind | 2588 · 34° · 2.10 · 1.30 · −3.0 · 0.18 | **3.19 kN/m²** | −1,021 (Rapid retreat) | 37.6 (A) | Unlikely |
| **Apr Melt** | 20 Apr · isothermal snow | 2588 · 30° · 1.20 · 1.00 · +1.0 · 0.20 | 2.83 kN/m² | −1,527 (Rapid retreat) | 32.0 (A) | Unlikely |

**Live SVG section** (`LabDiagram.jsx`, viewBox 760×440, role="img" with an aria-label that
describes the state): 1,500–4,480 m elevation axis with 500 m grid; mountain silhouette; site
marker box + dashed guide; a cabin section that scales with altitude budget — roof pitched at the
chosen `α` (ridge height `= 52·tan α`), a snow blanket stroked at `4 + 7·s` px, a lee **drift
wedge** on ridge sites, wind arrows when `Ce > 1`, a pitch marker, the load label
`s = X kN/m²`, and a dashed **0 °C isotherm** line (or a "below valley floor" note when the
snowline drops under 1,500 m). On ≤760 px the SVG typography steps up in viewBox units so labels
stay legible at 390 px.

**HTML meters**: roof-load gauge 0–6 kN/m² with state (Light / Design winter / Heavy alpine load);
glacier mass-balance diverging bar (−1,400 … +400 mm w.e./yr, zero line at 77.8 %); thermal-demand
bar 0–120 kWh/m²·yr + grade. **10 output tiles**: `sk`, `μ₁`, snowline, mass balance, thermal demand
(+ grade), glulam clear span, frost depth, permafrost likelihood (+ index), drift surcharge, snow
depth on roof. The method `<details>` prints all formulas + standards (SIA 261, EN 1991-1-3,
SIA 267, SLF density range) and notes this is an indicative portfolio instrument, not an
engineer's report.

### 4.4 Lodge booking — native `<dialog>` (`BookingsView.jsx`, `#/bookings`)

`showModal()` on a real `<dialog>` (focus trap + `::backdrop` blur come from the platform; ESC
closes natively and the `close` event syncs React). Fields: stay (Ice Loft · Trift Hut ·
Observatory Quarters), check-in, check-out (date inputs, `min/max` set from today → 30 Apr),
guests (1–max), name, email, project reference (pre-filled from `?enquire=`), notes, required
altitude/access checkbox.

**Validation rules** (client-side, `noValidate`; error summary `role="alert"` with buttons that
focus the field, `aria-invalid` on inputs, focus jumps to the first invalid field):

1. Name ≥ 2 characters · 2. Email pattern `name@domain.tld` · 3. Guests integer ≥ 1 and
≤ stay capacity (Ice Loft 4 · Trift 6 · Observatory 2) · 4. Check-in required, not in the past
· 5. Check-in inside the winter season **1 November – 30 April** · 6. Check-out required and
after check-in · 7. Stay ≤ 14 nights · 8. Check-out inside the season · 9. Terms checkbox
ticked.

**Success**: confirmation panel with provisional reference `ZI-26-XXXX`, stay + altitude, formatted
check-in / check-out, nights, guests + rate, guest name, optional project reference; clearly
labelled *"portfolio template demo — no payment was taken, no email was sent"*. `Make another
booking` resets; `Done` / close button / backdrop click / ESC close.

### 4.5 Opt-in Web Audio (`hooks/useAudio.jsx`)

Nothing is created until the header **Wind off/on** toggle is pressed. One `AudioContext`: a
4-second baked **wind loop** (2 channels of low-passed noise with two slow gusts) → lowpass 560 Hz
plus a bandpass "gust whistle" (Q 7.5, centre swept ±380 Hz by a 0.085 Hz LFO); **ice chimes** every
6 s from a 6-note pentatonic set (sine + 2 partials, 2.9 / 1.7 / 0.9 s exponential decays), plus
a soft opening note. Toggle off and unmount stop every node, clear the timer and close the context.

### 4.6 Motion, accessibility, reduced motion, zero overflow

- `data-in="1"` + `.is-in` reveal observer (`IntersectionObserver`, 700 ms safety net) — the
  data attribute survives React re-renders (fixes re-render class wipes).
- Hover-Delta everywhere: buttons lift, ledger rows tint + shift 22 px, cards zoom the photo, chips
  invert, flip chip fills cyan, preset/segmented chips change border/background.
- Focus-visible rings (cyan on navy, cyan-ink/crimson-ink on ice), skip link, `aria-current` on nav,
  `aria-pressed` on toggles, `role="status"` live counts, `aria-hidden` mirroring on flip faces.
- `prefers-reduced-motion`: scroll-behavior auto, all reveal elements visible, transitions
  collapsed, SnowHud renders one static frame, paint wobble frozen, hero tilt zeroed, card
  animation instant.
- **0 px horizontal overflow** at 1440×900, 390×844, 844×390, and both reduced runs — body and html
  `overflow-x: hidden` as a belt-and-braces guard, with layouts sized to fit without relying on it.
- Short landscape (844×390): hero compact mode fits one screen (goggles + scroll cue hidden),
  drawer scrolls inside `calc(100dvh − 76px)`, cards/pages stack cleanly.
- `touch-action: pan-y` on the paint sheet; `-webkit-search-cancel-button` hidden so only the
  custom clear button shows.

---

## 5. Verification results

Harness: `zermatt-verify/verify.mjs` (Playwright Chromium headless, local dist on
`http://127.0.0.1:4397/`, then `livecheck.mjs` on the deployed sandbox).

```sh
# local build served on :4397 by serve.mjs
cd /workspace/zermatt-verify
VP=desktop ./runv.sh verify.mjs           # -> verify-desktop.json
VP=mobile ./runv.sh verify.mjs            # -> verify-mobile.json
VP=landscape ./runv.sh verify.mjs         # -> verify-landscape.json
VP=desktop REDUCED=1 ./runv.sh verify.mjs # -> verify-desktop-reduced.json
VP=mobile REDUCED=1 ./runv.sh verify.mjs  # -> verify-mobile-reduced.json
TRIES=4 ./runv.sh livecheck.mjs           # -> verify-live.json (live https://fd2d3g.csb.app/)
python3 deploy.py                         # Define API static deploy -> deploy.json
PREFIX=live HASH=#/ ./runv.sh liveshot.mjs && python3 stitch.py live /workspace/downloads/zermatt-alpine-winter-react-live.png
PREFIX=projects HASH=#/projects ./runv.sh liveshot.mjs && python3 stitch.py projects /workspace/downloads/zermatt-alpine-winter-react-projects.png
```

| Run | Passed | Failed | App errors | Overflow |
|---|---|---|---|---|
| Desktop 1440×900 | **169 / 169** | 0 | 0 | 0 px |
| Mobile 390×844 | **170 / 170** | 0 | 0 | 0 px |
| Landscape 844×390 | **170 / 170** | 0 | 0 | 0 px |
| Desktop reduced-motion | **166 / 166** | 0 | 0 | 0 px |
| Mobile reduced-motion | **172 / 172** | 0 | 0 | 0 px |
| **Local total** | **847 / 847** | **0** | **0** | **0 px** |
| Live https://fd2d3g.csb.app/ | **38 / 38** | 0 | 0 | 0 px |

What the harness exercises: hero 4 planes (computed Z depths −180 / −90 / +40 / +140 on desktop),
HUD running vs reduced static, pointer tilt, ticker; Paint-Reveal readiness, presets 0/50/100,
slider, pointer-follow blob centre, leave reset, reduced freeze; manifesto/field strip/ledger
hover; Projects 12 cards, 12/12 images, every category filter, search subsets, empty state + clear,
flip/unflip, tabIndex swaps, back-face visibility, enquiry → route + prefill + auto-open;
Lab defaults, all 4 presets, sliders, exposure classes, pitch 60° zero-load edge, reset, method
`<details>`; Bookings stays, steps, FAQ open/close, dialog open, empty-submit summary, name focus,
season/past/capacity/checkout/terms errors, valid submit + reference regex + nights, make-another,
ESC close, scroll unlock, reserve pre-select, dialog fit; audio toggle on/off; desktop nav vs
burger drawer (open, 4 links, body lock, ESC + burger refocus, fits/scrolls in landscape, link
navigates), 0 console/page errors.

Live deployment artefacts: `zermatt-verify/deploy.json` (`sandbox_id: fd2d3g`),
`zermatt-verify/verify-live.json`, `zermatt-verify/shots/live-meta.json` (H 5106, 7/7 images, sw =
cw = 1440), `zermatt-verify/shots/projects-meta.json` (H 3441, 12/12 images, sw = cw = 1440).

---

## 6. Build & deploy notes

- `npm run build` → `dist/index.html`, `dist/assets/style-*.css` (241.8 KB — fonts inlined),
  `dist/assets/index-*.js` (231.8 KB — React + app), plus the two cut-out WebPs copied from
  `public/`.
- **CodeSandbox Define API stores text only**, so `deploy.py` replaces the literal
  `./zermatt-goggles-cut.webp` and `./zermatt-climber-cut.webp` strings inside the bundled JS with
  base64 `data:image/webp` URIs before POSTing `{files}` to
  `https://codesandbox.io/api/v1/sandboxes/define?json=1`. `package.json`, `vite.config.js` and
  `package-lock.json` are **not** uploaded; `sandbox.config.json` is set to `{"template":"static"}`
  so CodeSandbox serves the bundle as a static site instead of a bundler fallback.
- Photographs are remote Pexels URLs pinned with **`&fm=jpg`** (Pexels otherwise negotiates AVIF
  to Chrome). Verified HTTP 200 and painted (`complete && naturalWidth > 0`) in Chromium —
  7/7 on home, 12/12 on projects, 1/1 on bookings.
- Sandboxes are create-only: redeploying produces a new ID; only `fd2d3g` is the live URL.
- First direct visits to a `*.csb.app` URL hit CodeSandbox's one-time "Yes, proceed to preview"
  gate; the harness clicks through it. 2–3 host-origin CORS/400 messages about
  `/api/v1/sandboxes/{id}/phishing` are CodeSandbox noise, filtered in the error checks.

---

## 7. Photo credits (Pexels free licence)

| Use | Pexels ID | Title / author |
|---|---|---|
| Hero L1 plate | 34192223 | *Majestic View of the Snow-Covered Matterhorn in Zermatt* — Oskar Gross |
| Paint-Reveal survey / colour | 6552568 | *Modern wooden houses in snowy forest* — Atlantic Ambience |
| 01 Aletsch Glacier Vault | 26690658 | *Flooded Cave in a Glacier* — Tomáš Malík |
| 02 Chalet Bianca | 4969837 | *Holzhütte mit Schnee auf dem Dach… (Zermatt)* — Maria Orlova |
| 03 Gornergrat Observatory | 20367493 | *Gornergrat Mountain in Switzerland* — Jean-Paul Wettstein |
| 04 Riffelalp Sky Gondola | 32733087 | *Scenic Cable Car Ride Over Snowy Swiss Alps* — Jean-Paul Wettstein |
| 05 Eispalast Ice Tunnel | 27080018 | *A blue ice cave with a blue sky* — Han-Chieh Lee |
| 06 Hörnli Ridge Refuge | 38606146 | *Alpine Mountain Hut at Twilight in Austria* — River Augustin |
| 07 Nocturne A-Frame | 6550305 | *Triangular House with Thick Snow* — Pavel Danilyuk |
| 08 Zermatt Timber Row | 12932834 | *Modern Cottage on Hill in Winter Mountains* — Atlantic Ambience |
| 09 Frozen Falls Walk | 41201355 | *Majestic Frozen Waterfall with Icicles in Winter* — Ludovic Delot |
| 10 Trift Night Shelter | 32654475 | *Night View of Ski Shelter in Trentino Alps* — Marek Piwnicki |
| 11 Glacier Lake Overlook | 28624220 | *Majestic Glacier Landscape with Ice Cave* — Lorenzo Alessio Messina |
| 12 Gornergrat Cog Line Depot | 35093469 | *Scenic Train Ride in Swiss Alps Snowy Landscape* — Jean-Paul Wettstein |
| Field strip 01 (skier) | 36638158 | *Dynamic Skier Carving Through Snowy Mountain Slope* — Volker Meyer |
| Field strip 02 (cable car) | 36097091 | *Scenic Winter View of Swiss Cable Car* — Natalia Sevruk |
| Next band backdrop | 36052159 | *Stunning Winter Landscape of Matterhorn in Zermatt* — Christian |
| Bookings band (night cabin) | 31299067 | *Cozy Snow-Covered Mountain Cabin at Night* — Andreas Ebner |
| Cut-out source — goggles | 36548332 | *Close-Up of Ski Goggles Reflecting Skiers in Action* — Jonas Horsch (rembg → `zermatt-goggles-cut.webp`) |
| Cut-out source — climber | 18331820 | *A person climbing up a snowy slope with a backpack* — Maël BALLAND (rembg → `zermatt-climber-cut.webp`) |

All 18 rendered photographs are Pexels free-licence images; both cut-outs were extracted locally
with `rembg` (`isnet-general-use` + `post_process_mask`) — no copyrighted Pinterest pins.

---

## 8. 5-minute remix guide (any profession, any region)

The engine is profession-agnostic — swap copy in `src/data/content.js` (and the two palette tokens
in `base.css` if you want a different accent):

| Remix for… | Replace | Keep | Suggested accent swap |
|---|---|---|---|
| **Alpine ski resort / mountain destination** (current use) | 12 sites → pistes, lifts, huts, stations | snow-load lab, lodge booking, goggles cut-out | Cyan `#38BDF8` + Crimson `#E11D48` on `#061320` |
| **Glacier research institute / climate station** | Projects → field campaigns & datasets; Ledger → instruments & standards; Lab copy → mass-balance focus | lab equations, observatory cards, `<dialog>` for station visits | Ice `#F1F5F9` text on `#04131B`, Teal `#2DD4BF` + Amber `#F59E0B` |
| **Architecture / structural engineering practice** | Projects → 12 built works; Paint-Reveal blueprint caption → your drawing title block | flip spec sheets, Paint-Reveal, load lab, enquiry prefill | Cobalt `#2563EB` + Orange `#F97316` on `#0B132B` |
| **Mountain lodge / boutique hotel group** | 12 cards → rooms & cabins; bookings stays → room types; Lab → "stay comfort / altitude" variant | booking `<dialog>` validation, FAQ, night-cabin band | Plum `#7C3AED` + Gold `#F59E0B` on `#120E1C` |
| **Cable-car / ropeway operator** | Projects → lines & terminals; Lab elevation → station altitude / wind envelope | transit cards, wind exposure classes, ledger | Navy `#0B1F3A`, Signal Yellow `#FACC15`, Red `#DC2626` |
| **Ski school / backcountry guide collective** | Projects → 12 routes & camps; stays → huts; Lab → avalanche / snowpack module | flip cards, booking flow, climber cut-out | Forest `#0F2E22`, Ice `#E8F3EE`, Lime `#84CC16` |
| **High-altitude observatory / field station** | Projects → 12 instruments & domes; stays → research quarters | permafrost/frost outputs, lab formulas, `<dialog>` | Near-black `#070B14`, Starlight `#E2E8F0`, Violet `#8B5CF6` |

Mechanics that travel unchanged: `photo(key,w)` Pexels helper, `computeLab()` model (rename labels
only), `PaintReveal` blob path (change `seed` for a new paint signature), `PadReveal` presets,
`BookingDialog` validation, `useAudio` wind/chime synth, `data-in` reveal observer.

---

## 9. Scope notes

- All names, projects, addresses, people (e.g. founding partner Lina Biner in the field note), Swiss-style
  building descriptions, rates and references are **fictional** — created for this template.
- The Snow-Load Lab is an **indicative design instrument** built on simplified published alpine
  relations (SIA 261 / EN 1991-1-3 / SIA 267 guide values); it is not a substitute for a
  site-specific engineer's report.
- Booking is a front-end demo: no payment, no email, no backend; the confirmation reference is
  generated client-side (`ZI-26-XXXX`).
- No `.zip` archive was produced for this build; source lives in
  `templates/zermatt-alpine-winter-react/`, harness in `zermatt-verify/`.
- `effects-shelf/` and all existing workspace artefacts are untouched.

---

## 10. Dense analytic keyword & alias block (typo-tolerant search)

**Primary identity:** Zermatt & Ice · Zermatt and Ice · Zermatt + Ice · Zermatt · 26 · ZERMATT 26 ·
Zermatt Alpine Winter React · Zermatt Alpine Architecture · Alpine Architecture & Glacial
Engineering · High-Altitude Swiss Alpine Ski & Glacial Architecture Studio · Winter Alpine React
template · Current-Season Winter Alpine · 2,588 m studio · Matterhorn architecture studio ·
Valais alpine practice · Swiss mountain architects.

**Era / season / genre:** current-season winter · winter 2026 · Christmas-adjacent winter (no
festive kitsch) · deep winter · alpine winter · ski season · snowline · glacier · glacial ·
permafrost · snowpack · snowfall · alpine modernism · Swiss vernacular meets Nordic glass · real
photography 3D parallax · editorial tech-alpine · deep glacial navy · ice palette · cyan ·
crimson.

**Professions & use cases:** alpine architect · mountain architect · glacial engineer ·
glaciologist · glacier researcher · ski resort designer · ski resort operator · gondola / ropeway
engineer · cable car operator · mountain lodge host · alpine hotelier · chalet rental · summit
observatory · field station · snow-load engineer · structural timber engineer · mountain hut
manager · avalanche & snow retention consultant · tourism board · winter destination marketing ·
mountain guide collective · high-altitude lab · climate scientist · ski school · alpine real
estate · Swiss engineering portfolio.

**Pages / routes:** Base Camp home · Projects archive · Twelve Built Sites · Snow-Lab · Glacial
Elevation & Snow-Load Lab · Lodge · Stay & Commission · booking sheet · house notes · FAQ ·
Altitude Ledger · field strip · next band.

**Components & mechanics:** 4-plane hero · four-plane parallax hero · centered floating monolith ·
full-bleed stage · pointer tilt · scroll parallax · snow HUD canvas · contour lines · snowfall
canvas · rembg cut-out · transparent WebP cutout · ski goggles cutout · climber cutout · ice axe
cutout · paint reveal · paint-reveal compare · blueprint to colour · cyanotype filter · noise
paint bleed · paint blob · canvas mask · range scrubber · 3D flip cards · flip card grid · 12
project cards · spec sheet · backface · search + filter chips · empty state · enquiry prefill ·
snow load calculator · elevation slider · roof pitch slider · wind exposure segmented control ·
season presets · Dec Solstice · Jan Deep Winter · Mar Föhn · Apr Melt · SVG elevation section ·
cabin cross-section · snow blanket · lee drift wedge · 0 °C isotherm · mass balance meter ·
thermal demand meter · U-value · glulam span · frost depth · permafrost index · native dialog ·
date validation · winter season 1 Nov – 30 Apr · error summary · confirmation reference ·
ZI-26 · Web Audio wind · ice chimes · opt-in sound toggle · mobile drawer · keyboard accessible ·
prefers-reduced-motion · zero overflow.

**Design references & flavours:** Codrops June 2026 inspiration · monochrome architectural sketch
· blueprint drawing sheet · title block · survey compare · Swiss Alpine ski culture · Matterhorn ·
Gornergrat · Riffelalp · Aletsch · Findel · Täsch · Hörnli · Eispickel · Eispalast · chalet ·
larch · glulam · CLT A-frame · timber row · vanishing-point alpine panorama.

**Typo aliases & misspellings (search should still match):** zermat · zermatt + ice · zermatt &
ice · zermatt and ice · zermatt iice · zrmatt · zermatt26 · zermat 26 · zermatt · 26 · zermatt
winter · zermatt react · zermatt vite · zermatt template · zermatt alpine · zermatt architect ·
zermatt architecture · zermatt alpine winter react · zermtt · zermatt ice template · materhorn ·
matterhorn · matterorn · matherhorn · matterhorn studio · matterhorn template · alpine archtecture
· alpine architecture · alpine archietcture · alpine architechture · alpine winter · alpine winter
template · alpine react template · glacier archtecture · glacier architecture template · glacier
vault · glacier vaults · glacial architecture · glacial engineering · glacial enginering ·
snow load · snow loads · snow load lab · snow load calculator · snowload · snow-load · snow lab ·
snowload lab · snow line · snowline · snow pak · snowpack · permfrost · permafrost foundation ·
permafrost foundaton · frost depth · glacier mass balance · mass balence · elevation lab ·
glulam · cross laminated timber · CLT · timber lodge · timber chalet · alpine lodge · alpine
lodge template · skii resort · ski resort website · ski resort template · ski resort react · ski
chalet · ski cabin · ski gondola · gondola template · cable car website · cable car template ·
ropeway terminal · summit observatory · mountain observatory · weather station · mountain hut ·
mountain hut template · mountain lodge website · winter hotel template · alpine hotel ·
snowboard · skiing · skier · powder · avalanche · Switzerland · Swiss Alps · Valais · Swiss
template · Swiss architecture · Swiss design · react 18 · vite 5 · react vite template · hash
routes · flip cards · 3d flip card template · paint reveal · paint-reveal · Codrops paint
reveal · blueprint compare · sketch to photo · sketch-to-photo · winter template · season
template · christmas time alpine (winter, not festive) · year-end alpine (winter) · holiday
mountain lodge (winter) · new year alpine (winter) · december template · january template.

**Search-intent phrases:** "swiss alpine architecture studio website template" · "zermatt ski
resort react template" · "glacier architecture portfolio template" · "winter alpine React 18 Vite
template" · "3D flip project cards alpine" · "snow load calculator UI" · "blueprint to photo
compare slider" · "rembg cutout hero template" · "mountain lodge booking dialog template" ·
"high altitude studio portfolio" · "winter photography parallax hero".
