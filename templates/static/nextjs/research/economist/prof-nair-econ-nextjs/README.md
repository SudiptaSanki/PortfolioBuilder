# Prof. Priya Nair — Econometrics, Macroeconomics & Urban Policy (NAIR · ECON)

A four-route **Cinematic Editorial & Policy Data Hub** for a fictional Chair of Urban & Public
Economics, built as a **Next.js App Router** project with `output: 'export'` and delivered as a
static CodeSandbox bundle. Real, copyright-free **Pexels** photography leads from a **4-plane 3D
parallax stage** with a `rembg` transparent **vintage Walther mechanical calculator cut-out**; the
hero is a **stepped diagonal 3-column staircase** (no two-column split); the home page carries a
canvas-drawn **Voronoi crack-seam compare** (rent freeze vs land-value capture), a **seminar
ledger**, **12 filterable modules** with **3D flip syllabus cards**, an interactive **Tax Incidence /
Carbon Tax / Gini & Transfers Policy Lab** with four lighting presets, and a student advising &
thesis **`<dialog>`** with live date validation.

- **Live:** https://nq7dh6.csb.app/
- **Editor:** https://codesandbox.io/s/nq7dh6
- **Routes (static files):** `/` · `/courses.html` · `/policy-lab.html` · `/office-hours.html`
- **Source:** `templates/prof-nair-econ-nextjs/`
- **Stack:** Next.js **15.5.31** (App Router, React **19.1.1**) — no UI library, no router library, no CSS framework
- **Build:** `npm install && npm run build` → `out/` (static export, then deployed as `{"template":"static"}` through the CodeSandbox Define API; the cut-out is inlined as a data URI at deploy time)
- **Screenshots:** `downloads/prof-nair-econ-nextjs-live.png` (1440 × 6292, full home page) and `downloads/prof-nair-econ-nextjs-courses.png` (1440 × 3996, full Courses page) — both captured from the live `csb.app` URL
- **Harness:** `nair-verify/verify.mjs` — **347 checks passed, 0 failed** across three viewports on the live URL (`desktop 115/115`, `mobile 116/116`, `landscape 116/116`), **0 app console errors**, **25/25 images loaded per viewport**, **0px horizontal overflow** on all four routes at 1440×900, 390×844 and 844×390

---

## 1. What this is

| | |
| --- | --- |
| **Brand** | **Prof. Priya Nair** — NAIR · ECON, Chair of Urban & Public Economics |
| **Fiction** | Kaveri Institute of Public Economics (KIPE), Dept. of Economics, 14 Fergusson Lane, Pune 411004; Room E-204, Ashoka Wing; Policy Studio E-11; Autumn 2026 (Week 10) and the 2026–27 Prospectus |
| **Genre / era** | Cinematic editorial + policy data hub (contemporary, film-grade slate grading — not a historical era) |
| **Sector** | Higher education · Economics · Econometrics · Macroeconomics · Urban policy |
| **Routes** | 4 App Router routes: `/` Overview · `/courses` Courses · `/policy-lab` Policy Lab · `/office-hours` Office Hours (exported as `index.html`, `courses.html`, `policy-lab.html`, `office-hours.html`) |
| **Hero architecture** | **Stepped Diagonal 3-Column Staircase** over a **4-Plane Real-Photo 3D Depth Stage** — *no two-column split* |
| **Foreground hero** | `rembg` (`isnet-general-use`) alpha cut-out of a real Pexels **Walther mechanical calculator** — 925 × 793 WebP, 104 KB (`public/nair-calc-cut.webp`), pointer tilt + scroll parallax at Z +145 px |
| **Palette** | Deep Slate `#0B1320` (60 %) · Cool Mist `#F1F5F9` (30 %) · Emerald `#10B981` + Amber `#F59E0B` (10 %) |
| **Type** | Fraunces (display, variable 400–900) · Instrument Sans (body, variable 400–700) · JetBrains Mono (data/HUD 400–600) |
| **Fonts** | All three self-hosted as WOFF2 data URIs in `app/fonts.css` (187 KB incl. a 3.4 KB Noto Sans single-glyph U+20B9 subset so the ₹ sign renders everywhere), zero font CDN calls |
| **Audio** | Opt-in Web Audio: lecture-hall room tone + two-stage mechanical register click; one `AudioContext` created on enable, closed on disable/unmount |
| **Photography** | Free-licence Pexels photographs, every URL pinned to JPEG with `&fm=jpg`; 21 distinct photo IDs verified HTTP 200, 14 distinct photos rendered across 25 `<img>` elements |

### The four routes at a glance

| Route | File in `out/` | What it holds |
| --- | --- | --- |
| `/` | `index.html` (330 KB, cut-out inlined) | 4-plane hero stage, indicator ticker, statement + 5 stats, **Voronoi crack-seam compare** (rent freeze → land-value capture), 3 policy briefs, Identify/Estimate/Advise method with photo plates, **6-row expandable seminar ledger**, closing CTA band |
| `/courses` | `courses.html` (49 KB) | Page head over the gothic reading-room photo, **12-module explorer** (track tabs + level select + keyword search + live result count + empty state), **12 3D flip syllabus cards**, assessment band |
| `/policy-lab` | `policy-lab.html` (25 KB) | **Tax Incidence** (εd, εs, per-unit tax), **Carbon Tax** (price, abatement response, revenue recycling), **Gini & Transfers** (top-10 % share, transfer % GDP) on one live canvas + **4 lighting presets**, formula disclosure, bench notes + brass-scale plate |
| `/office-hours` | `office-hours.html` (26 KB) | Advising layout + weekly slots, **booking form with real date rules**, confirmation **`<dialog>`** with reference code, **6-item FAQ** accordion, CTA band |

---

## 2. The 4-plane real-photo 3D depth stage (hero)

The hero is a true `perspective: 1400px` 3D stage (`transform-style: preserve-3d`), not a stack of
flat backgrounds. Four layers sit at different Z depths and answer the pointer and scroll together.

| Plane | Z | Layer | What it is | Motion |
| --- | --- | --- | --- | --- |
| **L1** | −180 px | `.hero__l1` | Real Pexels lecture-hall photograph (`photos/8197553`, Prof. at the front of a warm wood-panelled tiered hall, w=2000, `&fm=jpg`), plus a 3-stop wash (left slate 92 % → 42 % right) so type stays legible | `translateZ(-180px) scale(1.2)` + pointer offset ±18 px + scroll drift |
| **L2** | −90 px | `.hero__l2` → `TelemetryHud.jsx` | Canvas 2D telemetry HUD: **Lorenz curve** with a moving pulse (`G = 0.342`), **20-quarter output-gap sparkline** + bars, 28-division ruler ticks on both edges, dashed lanes, orbit reticle around the cut-out, single anamorphic streak | drifting pulse + shifting gap window via `requestAnimationFrame`; static frame under `prefers-reduced-motion` |
| **L3** | +40 px | `.hero__l3` | `NAIR · ECON` display typography (Fraunces 800, `ECON` outlined in 2 px mist stroke, amber dot), kicker line, lede, and the **stepped diagonal 3-column staircase** (`01 Courses` → `02 Policy Lab` → `03 Office Hours`) | staircase columns step down 44 px and 88 px on desktop; on ≤760 px they become an indented vertical staircase (+16 px / +32 px) |
| **L4** | +145 px | `.hero__l4.cut-in` | `rembg` cut-out of a real **Walther mechanical calculator** (Pexels `photos/38074465`, betül nur akyürek), trimmed to alpha bbox, WebP 925 × 793, 104 KB, inlined as a data URI at deploy time | pointer tilt `rotateX/rotateY ±10–12°` + `translate3d` ±30 px, scroll lift −34 px, layered `drop-shadow` |

### The stepped diagonal 3-column staircase

Three glassmorphic link cards (`backdrop-filter: blur(10px)`, slate 68 %, mist 16 % border, amber
hover ring) sit in a `repeat(3, 1fr)` grid, `width: min(100%, 730px)`:

- Column 1 — **01 Courses** · *"Twelve modules across macroeconomics, econometrics and urban policy."* · `12 MODULES · 3 TRACKS`
- Column 2 — **02 Policy Lab** · *"Turn the tax, carbon and Gini knobs. Watch who actually pays."* · `3 BENCHES · 4 LIGHT PRESETS`
- Column 3 — **03 Office Hours** · *"Bring a one-page question and a draft you are willing to break."* · `TUE–FRI · ROOM E-204`

Each card is a plain `<a>` to its `.html` route (no client router), plays the register click when
sound is on, and lifts 4 px on hover. Below the stage sits a four-cell editorial bar (Chair / Term /
Rooms / scroll cue).

### Pointer tilt and scroll parallax

`HeroStage.jsx` listens for `pointermove` and `pointerleave` on the `<section class="hero">` and
writes two CSS custom properties on the element (`--px`, `--py`, clamped to ±0.5), throttled through
`requestAnimationFrame`. A passive scroll listener writes `--sy` (0–1 of one viewport). The L4
transformation reads them directly:

```css
transform: translateZ(145px)
  translate3d(calc(var(--px,0) * 30px), calc(var(--py,0) * 22px - var(--sy,0) * 34px), 0)
  rotateX(calc(var(--py,0) * -10deg)) rotateY(calc(var(--px,0) * 12deg));
```

Under `prefers-reduced-motion: reduce` the listeners are not attached and all three variables are
set to 0.

---

## 3. Next.js App Router architecture

```
templates/prof-nair-econ-nextjs/
├── next.config.mjs              output: 'export' · trailingSlash: true · images.unoptimized
├── package.json                 next 15.5.31 · react 19.1.1 · react-dom 19.1.1
├── package-lock.json
├── sandbox.config.json          {"template":"static"} (hosting reference)
├── public/
│   └── nair-calc-cut.webp       rembg Walther calculator cut-out (104 KB, inlined at deploy)
└── app/
    ├── layout.js                metadata, viewport, fonts.css + 5 stylesheets, AudioProvider, header, footer
    ├── fonts.css                self-hosted WOFF2 data URIs + single-glyph U+20B9 subset
    ├── page.js                  server component — Overview route
    ├── courses/page.js          server component — Courses route (metadata + page head + assess band)
    ├── policy-lab/page.js       server component — Policy Lab route
    ├── office-hours/page.js     server component — Office Hours route
    ├── lib/data.js              BRAND, PHOTOS (Pexels ids + credits), TICKER, STATS, BRIEFS, 12 COURSES, SEMINARS, FAQS, ADVISING_SLOTS, HOLIDAYS
    ├── components/              ('use client')
    │   ├── AudioProvider.jsx    context: enabled/toggle/play; noise+tone room tone, two-stage click
    │   ├── SiteHeader.jsx       sticky header, active nav state, audio toggle, mobile drawer (Esc/resize/route close)
    │   ├── SiteFooter.jsx       footer + Pexels/type credits
    │   ├── HeroStage.jsx        4-plane hero: L1 photo, L2 HUD, L3 title + staircase, L4 cut-out, pointer/scroll parallax
    │   ├── TelemetryHud.jsx     L2 canvas: Lorenz curve, output-gap sparkline, rulers, reticle, streak
    │   ├── VoronoiCompare.jsx   pre/post-policy Voronoi crack-seam compare (range input over canvas)
    │   ├── SeminarLedger.jsx    accessible accordion ledger (aria-expanded / aria-controls, hidden panels)
    │   ├── CoursesExplorer.jsx  track tabs, level select, search, live count, empty state, 12 flip cards
    │   ├── PolicyLab.jsx        three benches, canvas renderer, 4 palettes, reset, readouts, formulas
    │   ├── OfficeHours.jsx      booking form + validation, <dialog> confirmation, FAQ accordion
    │   └── useReducedMotion.js  matchMedia hook
    └── styles/
        ├── globals.css          tokens, reset, light bands, type, buttons, header + drawer, page heads, CTA, footer
        ├── home.css             hero stage, ticker, statement/stats, Voronoi compare, briefs, method, ledger
        ├── courses.css          explorer controls, flip cards (front/back), empty state, assess band
        ├── lab.css              lab panel vars + 4 light presets, tabs, sliders, stats, bench notes
        └── office.css           office layout, form, errors, FAQ, dialog, backdrop
```

### Server / client split

Every route is a **server component** that exports `metadata` (per-route title template + description)
and composes client islands. Only the interactive parts ship as client components — the header
(route-aware nav, audio toggle, drawer), hero (parallax, HUD), compare, ledger, explorer, lab and
office form. The home route's first-load JS is 122 KB (React 19 + shared chunk + page chunk).

### Static export and CodeSandbox hosting

`next.config.mjs`:

```js
const nextConfig = {
  output: 'export',
  trailingSlash: true,
  images: { unoptimized: true },
};
export default nextConfig;
```

`npm run build` writes `out/` (1.6 MB): `index.html`, `courses/index.html`, `policy-lab/index.html`,
`office-hours/index.html`, `404.html`, `index.txt` RSC payloads and `_next/static/{chunks,css}`.

CodeSandbox's static template serves root files and `_next/**` but has **no directory-index
routing** (`/courses/` falls back to the host's root `index.html`). Two deliberate choices make
the App Router export work there without a server:

1. **Plain `<a>` anchors** for every internal link (`href="/courses/"` etc.) — no `next/link`, so
   navigation never depends on RSC route fetches or client-router pushState.
2. **A deploy-time flatten step** (`nair-verify/deploy.py`): `courses/index.html` is published as
   `courses.html` (same for `policy-lab.html`, `office-hours.html`) and link targets are rewritten
   with a lookbehind regex — `(?<![A-Za-z0-9_/-])/courses/` → `/courses.html` — so `href="/courses/"`
   and the RSC payload strings are rewritten while webpack chunk paths such as
   `app/courses/page-<hash>.js` are left untouched. RSC `.txt` files, `404/index.html` and the raw
   WebP are not uploaded; the cut-out is inlined as a `data:image/webp;base64,…` URI in the HTML.

Deploy payload: **26 files, 1,688,881 characters** (under the Define API request limit that carried
the earlier 819 KB React build).

### Fonts and the ₹ glyph

`app/fonts.css` is generated from Google Fonts' CSS API (latin subset only) and embedded as data
URIs: Fraunces `wght 400 900` (67 KB), Instrument Sans `wght 400 700` (30 KB), JetBrains Mono
`400 600` (31 KB). Because none of those subsets contain the Indian Rupee sign (U+20B9) and headless
Linux containers ship no font with it, a single-glyph **Noto Sans** subset (3.4 KB, U+20B9 only) is
declared three times with `unicode-range: U+20B9` under the alias families `Instrument Sans INR`,
`JetBrains Mono INR`, `Fraunces INR`, and appended to `--body`, `--mono`, `--display` (and to the
canvas font strings). The rupee sign therefore renders from the webfont on every device — verified
in the live screenshots and by `document.fonts.check(... , '₹')`.

### Web Audio (opt-in)

`AudioProvider` keeps a single `AudioContext` in a ref. Enabling it builds: a 2-second looping brown
noise buffer → 240 Hz low-pass → gain `0.05` (room tone) plus a 55 Hz sine at `0.012` (radiator
hum). `play('click')` fires a 60 ms square-wave decay at 420 Hz; `play('register')` fires the
two-stage mechanical register (320 Hz, then 190 Hz 42 ms later); `play('ping')` (Voronoi seam) uses
880 Hz. Disabling or unmounting stops both sources, disconnects, and closes the context — the
harness asserts `created === 1`, `closed === 1` after one on/off cycle.

---

## 4. Route-by-route component inventory

### 4.1 Overview (`/`)

| Block | Component / markup | Interaction & details |
| --- | --- | --- |
| Hero stage | `HeroStage`, `TelemetryHud` | 4 planes at −180 / −90 / +40 / +145 px; pointer tilt + scroll parallax; 3 staircase links; 4-cell bottom bar |
| Indicator ticker | `.ticker` | 9 macro indicators (`REPO 6.25%`, `CPI 4.1% YoY`, `GINI 0.342`, `RENT YoY +8.2%`, …) duplicated for a seamless 42 s marquee; wraps statically under reduced motion |
| Statement | `.statement` (Cool Mist light band) | Fraunces lede *"A model is only as good as the question it was asked."*, signature block, 5-row stats ledger (`14 years`, `12 modules`, `38 briefs`, `41 theses`, `6 labs`) |
| **Policy compare** | `VoronoiCompare` | Canvas Voronoi field: 4 amber landlord cells (rent freeze) vs 12 emerald ward cells (land-value capture), jagged seam with knob, pre-policy rent-index trace with a supply-exit spike vs 3 steady post-policy meters. Full-stage `<input type="range">` (`opacity: 0`) handles pointer drag and ← → / Home / End keys. 5 live readouts: seam %, vacancy 1.2 → 4.8 %, rent index +18.4 % → −2.1 %, housing starts 0.6k → 2.4k / qtr, tenure share 41 → 52 % |
| Policy briefs | `.brief-grid` | 3 cards (`cityHighway`, `marketCandles`, `libraryGothic`) with tag pill, date, read time, title, standfirst, link into Courses or Policy Lab |
| Method | `.method` (light band) | Identify / Estimate / Advise — 3 numbered steps + overlapping 3-photo plate collage (`lectureWalk`, `libraryStudy`, `campusDome`) with amber `KIPE · E-204` stamp |
| **Seminar ledger** | `SeminarLedger` | 6 rows: date, time, speaker, affiliation, paper title, venue, status chip (Open / Waitlist). Row 1 open by default; `aria-expanded` + `aria-controls` + `hidden` panel with abstract and two readings; grid collapses to a 3-area card layout on ≤800 px |
| CTA band + footer | `.cta-band`, `SiteFooter` | Two CTAs (`/office-hours/`, `/courses/`); footer carries the fictional notice, Pexels credits, type credits and 4 page links |

### 4.2 Courses (`/courses.html`)

Page head over `libraryGothic` (gothic reading room) with h1 `Courses`, lede and four chips. Then
`CoursesExplorer` on a Cool Mist band:

- **Track tabs** — `All 12`, `Macroeconomics 4`, `Econometrics 4`, `Urban Policy 4` (counts derived
  from data; `aria-pressed`; active pill = slate fill).
- **Level select** — All levels / Foundation / Intermediate / Advanced.
- **Keyword search** — multi-word AND matching across code, title, track, level, blurb, assessment,
  prerequisite and every week line (e.g. `VAR` → ECON 306).
- **Readout** — *"Showing N of 12 modules · track · level · “query”"* (`aria-live="polite"`) plus a
  flip hint.
- **Empty state** — message naming the active filter + `Clear all filters` button that resets track,
  level, search and all flipped cards.
- **12 flip cards** — each a single `<button aria-pressed aria-label data-code>` with
  `perspective: 1400px` and a 720 ms `rotateY(180deg)` inner. Front: Pexels photo (h=168 px), code
  chip, amber track pill, Fraunces title, blurb, slot · room line, level · credits + `Syllabus ⟳`.
  Back: dark slate panel with code + slot, title, **5 week-by-week rows**, assessment, prerequisite
  and seat count. Height 468 px (476 px on ≤700 px); the harness confirms `scrollHeight ≤
  clientHeight + 2` for all 12 fronts and backs at every viewport. Enter/Space work natively.

| # | Code | Module | Track | Level | Credits | Photo |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | ECON 201 | Intermediate Macroeconomics | Macroeconomics | Foundation | 4 | `lectureWide` |
| 2 | ECON 214 | Monetary Policy & Central Banking | Macroeconomics | Intermediate | 4 | `marketScreen` |
| 3 | ECON 302 | International Finance & Exchange-Rate Regimes | Macroeconomics | Advanced | 4 | `cityNight` |
| 4 | ECON 318 | Fiscal Policy, Debt & Public Budgets | Macroeconomics | Intermediate | 3 | `campusDome` |
| 5 | ECON 205 | Econometrics I: The Linear Model | Econometrics | Foundation | 4 | `calcKeys` |
| 6 | ECON 306 | Applied Time Series & Forecasting | Econometrics | Intermediate | 4 | `marketCandles` |
| 7 | ECON 312 | Panel Data, DiD & Instrumental Variables | Econometrics | Advanced | 4 | `campusClassic` |
| 8 | ECON 401 | Field Experiments & Policy Evaluation | Econometrics | Advanced | 3 | `lectureWalk` |
| 9 | ECON 230 | Urban Economics: Land, Housing & Agglomeration | Urban Policy | Foundation | 4 | `cityHighway` |
| 10 | ECON 324 | Transport, Congestion & Infrastructure Pricing | Urban Policy | Intermediate | 4 | `cityNight` |
| 11 | ECON 335 | Climate Economics: Carbon Pricing & Transition | Urban Policy | Intermediate | 4 | `scaleBrass` |
| 12 | ECON 410 | Development & Urban Inequality Seminar | Urban Policy | Advanced | 4 | `libraryGothic` |

Closing dark band "Grades follow the argument." with three assessment rows (30 % problem sets &
labs · 30 % policy memo or field audit · 40 % final).

### 4.3 Policy Lab (`/policy-lab.html`)

`PolicyLab.jsx` renders one `<canvas aria-label>` (DPR-aware, resized by `ResizeObserver`) and a
control panel. All three benches read from one state object mirrored into a ref so the canvas
redraws on any change.

**Bench 1 — Tax Incidence** (linear supply & demand, slopes `b = 0.45·εd`, `d = 0.45·εs`,
P₀ = Q₀ = 100)

| Control (`id`) | Range | Default | Readouts |
| --- | --- | --- | --- |
| Demand elasticity `#sl-ed` | 0.2 – 3.0 (step 0.05) | 1.2 | Consumer burden `εs/(εd+εs)` = 40 %, producer 60 % |
| Supply elasticity `#sl-es` | 0.2 – 3.0 (step 0.05) | 0.8 | Price paid Pc, price received Pp, quantity index Q\* |
| Per-unit tax `#sl-tax` | ₹0 – ₹40 (step 0.5) | ₹12 | Tax revenue (₹ cr), deadweight loss = ½·t·ΔQ |

Canvas: D and S lines, dashed `S + tax`, amber consumer-burden rectangle, emerald producer-burden
rectangle, hatched DWL triangle, guide lines at Pc / Pp / Q\*, pre-tax ring at (100, 100). On narrow
canvases the Pc/Pp labels move inside the plot and `shopper` / `seller` are written directly on the
bands so nothing overlaps.

**Bench 2 — Carbon Tax** (linear MAC, E₀ = 240 Mt)

| Control (`id`) | Range | Default | Readouts |
| --- | --- | --- | --- |
| Carbon price `#sl-price` | ₹0 – ₹3,000/tCO₂ (step 50) | ₹1,500 | Emissions abated `A* = response × price / 25` (clamped 232 Mt) = 120.0 Mt (50 %) |
| Abatement response `#sl-resp` | 0.5 – 4.5 Mt per ₹1,000/t (step 0.1) | 2.0 | Remaining emissions E₁, carbon revenue = price × E₁ (₹18,000 cr), abatement cost = ½·price·A\* (₹9,000 cr) |
| Revenue recycled `#sl-recycle` | 0 – 100 % (step 5) | 60 % | Household dividend (₹10,800 cr at 60 %), marginal cost at A\* |

**Bench 3 — Gini & Transfers** (power Lorenz curve `L₀(p) = p^α`, `α = ln(1 − top10%) / ln 0.9`;
after a proportional levy τ: `L₁(p) = (1−τ)·L₀(p) + τ·min(p/0.4, 1)`; Gini by 800-midpoint
integration)

| Control (`id`) | Range | Default | Readouts |
| --- | --- | --- | --- |
| Top 10 % income share `#sl-top` | 15 – 45 % (step 1) | 34 % | Gini before 0.595 → after 0.581 (`α = 3.94`) |
| Transfer to bottom 40 % `#sl-transfer` | 0 – 3.0 % of GDP (step 0.1) | 1.2 % | Bottom 40 % share, top 10 % share after, transfer size ₹5,040 cr (1.2 % of a ₹4.2 lakh cr metro GDP), levy uplift |

Canvas: dashed 45° line, dashed before curve, solid emerald after curve, shaded remaining-Gini area
and amber transfer-gain area, dotted `bottom 40%` marker, live Gini labels.

**Four lighting presets** (`data-light` on `.lab`): `Slate studio`, `Daylight` (light paper
contrast), `Desk lamp` (warm amber on dark wood), `Blackboard` (chalk emerald on deep green). Each
preset switches 13 CSS custom properties on the panel **and** a 14-colour JS palette for the canvas
(background, dot grid, axes, demand/supply/tax colours, fills). The harness samples the canvas
corner pixel and confirms four distinct palettes (daylight luminance > 150, slate < 90, desk r > b,
board g > r).

**Reset bench** restores the active bench's defaults. Under the canvas a mono line prints the exact
formulas in use for the current bench.

### 4.4 Office Hours (`/office-hours.html`)

`OfficeHours.jsx`: advising column (professor photograph `lectureLaptop` with `E-204 · TUESDAY,
14:10` caption, 3 steps, weekly slots card) + booking form + FAQ + `<dialog>`.

**Weekly slots:** Tue 14:00–15:30 (advising & thesis) · Wed 10:00–11:30 (drop-in, no appointment) ·
Thu 16:00–17:00 (thesis & capstone only) · Fri 11:00–12:00 (by appointment).

**Form fields:** `#f-slot` (select), `#f-date` (date, `min = today+2`, `max = today+56`),
`#f-name`, `#f-sid` (`KIPE-2026-0142` pattern), `#f-email`, `#f-topic` (6 topics), `#f-notes`
(optional). Inline `.field-error` messages with `role="alert"` and `aria-invalid`.

**Validation rules** (all evaluated in the browser against the client's calendar on submit):

| Rule | Message |
| --- | --- |
| Empty field | per-field message (6 errors on an empty submit) |
| Date before today + 2 days | *"Choose a date at least two days ahead (earliest …)."* |
| Date after today + 56 days | *"Slots open up to eight weeks ahead (latest …)."* |
| Saturday / Sunday | *"Office hours run Monday to Friday — pick a weekday."* |
| Institute holiday list (`2026-12-25`, `2026-12-31`, `2027-01-01`, `2027-01-26`, `2027-03-06`) | *"That date is an institute holiday — pick the next working day."* |
| Thu slot on a non-Thursday / Tue slot on a non-Tuesday | slot-specific guidance |
| Email pattern, student-ID pattern | format hints |

**Confirmation `<dialog>`:** valid submits call `showModal()` on a native `<dialog>` with a gradient
surface and blurred `::backdrop`. It shows a deterministic reference code (`NAIR-XXXXX` derived from
name + date + slot), the person, email, slot label, pretty date (*"Tuesday, 5 January 2027"*), topic
and student ID, plus the "bring one page" note and two actions: *Close & keep editing* and *Close &
clear form*. Escape (intercepted `cancel`) and the backdrop close it. The dialog is capped at
`100dvh − 26px` with an internal scroll so it fits landscape phones.

**FAQ:** 6 items, first open by default, `aria-expanded` / `aria-controls` / `hidden`, plus-to-minus
indicator.

---

## 5. Palette, type & tokens

```css
--slate:#0B1320; --slate-2:#0D1829; --slate-3:#12213A; --slate-4:#182C4A;
--mist:#F1F5F9; --mist-80/.70/.50; --line:rgba(241,245,249,.13);
--emerald:#10B981; --emerald-2:#34D399; --emerald-3:#6EE7B7; --emerald-ink:#047857;
--amber:#F59E0B; --amber-2:#FBBF24; --amber-ink:#B45309;
--ink:#0B1320; --ink-70/.50; --line-ink:rgba(11,19,32,.14);
--display:'Fraunces','Fraunces INR',Georgia,serif;
--body:'Instrument Sans','Instrument Sans INR',system-ui,sans-serif;
--mono:'JetBrains Mono','JetBrains Mono INR',ui-monospace,monospace;
```

- **60 % Deep Slate** — header, hero, ticker, compare, briefs, seminars, CTA band, footer, lab,
  page heads.
- **30 % Cool Mist** — Statement, Method, Courses explorer, Bench notes and the whole Office Hours /
  FAQ section use an `.light-band` treatment with ink text, amber-ink / emerald-ink accents for
  AA contrast on light.
- **10 % Emerald + Amber** — emerald for positive/after/left-side data and hover states, amber for
  primary buttons, numerals, status chips and the L4 highlight.
- Fraunces (variable) carries all display type with italic accents; Instrument Sans is the body;
  JetBrains Mono holds every numeral, HUD label, chip, kicker and formula.
- `:focus-visible` amber outline globally; skip link; reduced-motion handling in CSS and JS.

---

## 6. Five-minute remix guide (economics / finance / data professors)

Everything editable lives in `app/lib/data.js` and the copy blocks of the four pages.

1. **Rename the professor (1 min).** Edit `BRAND` in `app/lib/data.js` (`name`, `short`, `role`,
   `school`, `dept`, `room`, `studio`, `address`, `term`) and the literal strings `NAIR · ECON` /
   `NAIR` in `SiteHeader.jsx`, `SiteFooter.jsx`, `HeroStage.jsx` (title), `layout.js` (metadata) and
   `README.md`. If your initials are not 4 letters, keep `.hero-title__nair` + `.hero-title__econ`
   within `font-size: clamp(3.35rem, 14.4vw, 10.1rem)` (tests at 390 px) or shorten one part.
2. **Swap your palette (30 s).** Change the four families in `:root` (`--slate*`, `--mist*`,
   `--emerald*`/`--amber*`) in `globals.css` plus the four palette objects `PALETTES` and
   `.lab[data-light=…]` blocks if you want the lab to follow.
3. **Replace the photo set (1 min).** Edit `PHOTOS` and `px(id, w)` — any Pexels photo id works with
   the `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=…&fm=jpg`
   pattern (keep `&fm=jpg`; update `w/h` hints for aspect). To swap the hero cut-out, drop a
   transparent WebP into `public/` with the same filename or update the two `nair-calc-cut.webp`
   references in `HeroStage.jsx` and `nair-verify/deploy.py`.
4. **Rewrite the 12 modules (2 min).** Each entry in `COURSES` needs `code, title, track, level,
   credits, term, slot, room, seats, photo, blurb, weeks[5], assessment, prereq, hook`. Track names
   are string-matched by the filter tabs (`TRACKS` array in `CoursesExplorer.jsx`); keep 4 per track
   or adjust `counts`.
5. **Re-point the simulators (optional, 2–5 min).** `PolicyLab.jsx` holds the three closed-form
   models with the formulas printed under the canvas (incidence: `b = k·εd`, `d = k·εs`, k = 0.45;
   carbon: `A* = resp·price/25`, E₀ = 240; Gini: `p^α` + τ mix). Change constants at the top of
   each branch and in the derived readouts block (search for `0.45`, `25`, `232`, `240`, `420000`).
6. **Office hours rules.** Edit `ADVISING_SLOTS`, `HOLIDAYS`, `TOPICS` and the messages inside
   `validate()` in `OfficeHours.jsx`.
7. **Build & deploy.** `npm install && npm run build`, then
   `python3 nair-verify/deploy.py` (edit `ROOT`/`OUT`/`ROUTES` if renamed). The script flattens
   routes to `.html`, inlines the cut-out and prints the new `sandbox_id`; note CodeSandbox
   sandboxes are create-only, so share only the newest id.

**Adjacent professions that need only copy changes:** corporate finance / CFA instructor, data
science & causal inference lecturer, public policy / MPA professor, development economics
researcher, central-bank training lead, law & economics seminar, quant finance bootcamp, urban
planner studio, climate-policy analyst.

---

## 7. Verification

Harness: `nair-verify/verify.mjs` (Playwright + headless Chromium, run through `nair-verify/runvp.sh`
with `VP=desktop|mobile|landscape`), executed against the live URL `https://nq7dh6.csb.app/` on
2026-12-18.

| Viewport | Checks passed | Failed | App console errors | Images | Horizontal overflow |
| --- | --- | --- | --- | --- | --- |
| Desktop 1440 × 900 | **115** | 0 | 0 | 8/8 home · 13/13 courses · 2/2 lab · 2/2 office | 0 px on all 4 routes |
| Mobile 390 × 844 | **116** | 0 | 0 | same 25/25 | 0 px on all 4 routes |
| Landscape 844 × 390 | **116** | 0 | 0 | same 25/25 | 0 px on all 4 routes |
| **Total** | **347** | **0** | 0 | **75/75** | — |

The only non-app console messages are CodeSandbox's own first-visit preview gate and the host's
`/api/v1/sandboxes/nq7dh6/phishing` 400/CORS pair, filtered by the harness exactly as in prior
builds.

**What the harness exercises on every viewport**

- Title, single `<h1>`, type scale, 0 px overflow before and after full scroll on `/`,
  `/courses.html`, `/policy-lab.html`, `/office-hours.html`.
- Fonts: Fraunces, Instrument Sans, JetBrains Mono and the ₹ glyph (`document.fonts.check`).
- Hero: L1 Pexels image loaded, L2 HUD canvas drawn (non-empty pixels), L3 `NAIR·ECON` title,
  3 staircase links, L4 rembg cut-out loaded from the inlined data URI, staircase geometry
  (diagonal columns on desktop; indented steps on mobile), pointer tilt writing `--px/--py`.
- Audio toggle: off by default → on creates exactly 1 `AudioContext` → off closes it (`closed === 1`).
- Header: 4 desktop nav links + `aria-current`, step-01 navigation to `courses.html`; on small
  viewports the hamburger opens a 4-link drawer that fits the viewport (landscape included), Escape
  closes it, a drawer link navigates and closes it, and resizing to desktop closes an open drawer.
- Voronoi compare: initial 42, keyboard 3 × → 45, End → 100 % "Land-value capture", Home → 0 %
  "Rent freeze intact", canvas hash changes, pointer drag moves the seam.
- Seminar ledger: 6 rows, first open, open row 3 → closes row 1, abstract + readings visible, toggle
  closed again.
- Courses: 12 cards, three track filters → 4 each, Macroeconomics + Advanced → ECON 302 only,
  All + Advanced → 4, search `VAR` → ECON 306, `zzzz` → empty state, clear restores 12 and resets
  inputs, click flip (matrix3d rotateY + aria-pressed), syllabus/assessment/prerequisite text,
  click back, Enter and Space keyboard flips, all 12 front/back faces fit without clipping.
- Policy Lab: default incidence readouts 40 % / 60 %, εs → 3 gives 71 %, canvas redraws, tax → 30
  updates revenue, keyboard ArrowRight moves elasticity, reset restores defaults; carbon 120 Mt →
  price 2500 → 200 Mt → recycle 100 % dividend equals revenue → reset; Gini 0.595 → 0.581, transfer
  3 % lowers Gini and shows ₹12,600 cr, top 10 % 20 lowers baseline, reset; four lighting presets
  switch `data-light`, aria-pressed, distinct canvas corner palettes (daylight > 150 luminance).
- Office Hours: 6 FAQs, first open, item 2 opens/closes; empty submit → 6 field errors and no
  dialog; Saturday rejected; too-soon rejected; 25 Dec holiday rejected; Tuesday slot on Wednesday
  rejected; valid submit opens the `<dialog>` inside the viewport showing `NAIR-XXXXX`, name, date,
  slot, topic, email; close button keeps form values; resubmit + Escape closes.
- Footer: 4 page links.

**Live screenshots** (captured from `https://nq7dh6.csb.app/` at 1440 × 900 in tiles, stitched, with
the sticky header un-stuck and the host badge hidden):

- `downloads/prof-nair-econ-nextjs-live.png` — 1440 × 6292 (home, 7 tiles, 8/8 images)
- `downloads/prof-nair-econ-nextjs-courses.png` — 1440 × 3996 (courses, 5 tiles, 13/13 images)

**Deploy verification trail:** `nair-verify/deploy.json` (sandbox `nq7dh6`, 26 files), per-viewport
result JSONs `nair-verify/verify-{desktop,mobile,landscape}.json` (pass counts, failure list,
filtered app errors), logs `verify-*.log`.

---

## 8. Search keywords & typo-tolerant aliases

**Primary keywords:** Prof. Priya Nair, NAIR ECON, economics professor template, econometrics
professor, macroeconomics professor, urban policy professor, Next.js professor portfolio, Next.js
App Router template, static export Next.js, React professor website, cinematic editorial academic
website, policy data hub, economics course hub, syllabus flip cards, tax incidence simulator, carbon
tax simulator, elasticity simulator, Gini Lorenz simulator, Voronoi comparison slider, seminar
ledger, office hours booking form, 3D parallax hero, 4-plane parallax, real photo 3D stage, rembg
cutout, mechanical calculator cutout, Walnut calculator, brass balance scale, Pexels photography,
self-hosted WOFF2 fonts, Web Audio room tone, KIPE Pune, Autumn 2026 prospectus, four page template,
deep analytic README, code sandbox static template.

**Search phrases users might type**

- `economics professor next js template`, `nextjs professor portfolio`, `react teacher website
  template`, `academic personal site next.js static export`
- `cinematic university lecture hall hero`, `policy data dashboard template`, `interactive
  economics simulator for teaching`, `tax incidence canvas graph`, `carbon tax MAC curve chart`
- `gini coefficient lorenz curve calculator UI`, `flip card syllabus template`, `course catalogue
  filter search template`, `advising booking dialog date validation`, `office hours form with
  validation`, `seminar series calendar ledger`
- `parallel 3d photo hero website`, `4 layer parallax hero`, `transparent product cutout hero`,
  `rembg foreground hero`, `stepped diagonal hero`, `staircase hero layout`, `no split screen hero`

**Typo-tolerant aliases (misspellings that must still find this template):** nextjs, next.js,
next js, next-js, nextj, next.jsx, nexjs, nexj, nex tjs, reactjs, react.js, react js, reactjs
template, reactjs portfolo, professor, proffesor, professer, profesor, proff, prof nair, nair econ,
nair economcs, econ, econs, economics, economcs, econmics, economical studies, econ template,
econometrics, econometricks, economatrics, economterics, macroeconomics, macro-economics,
macroecon, micro/macro, urban policy, urbanpolicy, public policy, policy, polcy, pollicy, cinemactic,
cinematic, cinamatic, cinimatic, editorial, editorial website, templete, template, tempalte,
templeate, templat, portofolio, portfolio, portfolo, portfoli, protfolio, portfolio website,
parallax, parralax, paralax, parralex, parallex, scroll parallax, 3d, 3-d, three d, 3d website,
3d hero, depth stage, 4 plane, four plane, 4-layer, layers, cutout, cut out, cut-out, rembg,
mechanical calculator, vintage calculator, walther calculator, balance scale, brass scale, pexels,
real photo, real photography, next.js static export, output export, static site, csb.app, codesandbox
static template, four routes, four pages, app router, app router export, react 19, next 15,
professor portfolio, teacher portfolio, faculty website, academic website, lecturer, professor
landing page, economics course website, econ course hub, syllabus cards, flip cards, 3d flip card,
course filter, filter search, seminar ledger, seminar schedule, office hours, advising form, thesis
advising, thesis booking, dialog form, date validation, FAQ accordion, audio toggle, web audio,
room tone, register click, sound toggle, self-hosted fonts, woff2, data uri fonts, rupe sign, INR
glyph, rupee, tax incidence, inciddence, carbon tax, carbon price, abatement, MAC curve, elasticity,
elasticty, gini, genie coefficient, lorenz curve, lorenz, transfer, inequality, policy lab, lab,
simulator, simmulator, sim, interactive chart, canvas chart, lighting presets, light presets, dark
mode presets, classy professor site, premium academic template, 2026 template, 2026-27, autumn
semester, week 10, KIPE, Pune, India, Mumbai, Delhi, higher education, university, college website.

---

## 9. Photography credits & asset provenance

All photographs are **free-licence Pexels** images fetched from `images.pexels.com` with `&fm=jpg`
and `auto=compress&cs=tinysrgb`. Credits also appear in `SiteFooter.jsx` (generated from
`PHOTOS[k].credit`).

| Key | Pexels id | Rendered on | Photographer |
| --- | --- | --- | --- |
| `heroHall` | 8197553 | Home hero L1 | Yan Krukau |
| `lectureLaptop` | 8197513 | Office Hours | Yan Krukau |
| `lectureWide` | 8197534 | ECON 201 card | Yan Krukau |
| `lectureWalk` | 8199151 | ECON 401 card · Method plate | Yan Krukau |
| `lectureProf` | 8199142 | (reserved in `PHOTOS`) | Yan Krukau |
| `campusDome` | 12610210 | ECON 318 card · Method plate | Chris Duan |
| `campusClassic` | 33281155 | ECON 312 card | Jay Brand |
| `campusBrick` | 17792668 | (reserved) | Kalei Winfield |
| `libraryGothic` | 19554837 | Courses head · ECON 410 card · Brief 3 | An Vuong |
| `libraryStudy` | 9572539 | Method plate · Office Hours head | Tima Miroshnichenko |
| `marketScreen` | 38358503 | ECON 214 card | Rafael Minguet Delgado |
| `marketCandles` | 38375328 | ECON 306 card · Brief 2 | Rafael Minguet Delgado |
| `cityHighway` | 30110153 | Brief 1 · ECON 230 card | Grisha Grishkoff |
| `cityNight` | 681327 | Policy Lab head · ECON 302 / 324 cards | Aleksejs Bergmanis |
| `calcKeys` | 4378645 | ECON 205 card | Markus Spiske |
| `scaleBrass` | 13208025 | ECON 335 card · Bench notes plate | Diana |
| `scaleGrey` | 6077519 | (reserved) | KATRIN BOLOVTSOVA |
| `libraryStacks` | 31138996 | (reserved) | Eric Lozaga |
| `libraryRoom` | 17428653 | (reserved) | Titchenko Valeria |
| `libraryAtrium` | 18194756 | (reserved) | Connor Scott McManus |
| cut-out source | 38074465 | `rembg` → `public/nair-calc-cut.webp` | betül nur akyürek |

Fonts: **Fraunces**, **Instrument Sans**, **JetBrains Mono** and **Noto Sans** (single glyph) — all
SIL Open Font License, self-hosted as WOFF2 data URIs.

Housekeeping: `node_modules/` is kept in the workspace for reproducible `npm run build` (Next 15 +
SWC + React 19, ~342 MB) and must be excluded from any master archive; `out/` (1.6 MB) is the
current static export that `nair-verify/deploy.py` uploads. All people, institutions, papers,
figures, addresses and rooms in the copy are original fiction for demonstration.
