# Taro Vektor — Creative Technologist & Shader Engineer · CRT Phosphor Portfolio (React 18 + Vite 5.4 + Three.js r170 + lucide-react)

**Taro Vektor** is an independent creative technologist and shader engineer working between Kyoto and
Rotterdam. This one-screen portfolio puts a **full-bleed CRT RGB phosphor backdrop** (one hand-written
GLSL fragment shader on a single full-viewport Three.js quad) behind a **crisp white corner index card**
and a **hairline Selected-Work Ledger** — seven original projects, each with its own procedural project
plate. Every control is real: the card expands/collapses its index, hovering a ledger row raises the
project plate and flips the row to paper white, **pressing and holding the quiet dial (520 ms)** — or
holding Space/Enter on it, or pressing **G** — morphs the whole work area with tactile spring feedback
between **Phosphor Ledger** and **Index Grid**, every row/card opens an interactive **project detail
drawer** (`<dialog>`), and the contact modal copies the email address or composes a validated brief into
a `mailto:` draft (nothing is ever sent from the page). Studio and Field Notes open as native sheets.

Every glyph, plate, glow, texture, mesh and scanline is generated in code — **no images, no HDRIs, no
Google Fonts CDN, no icon fonts, no animation library, no analytics**. All names, copy and projects are
100 % original to Taro Vektor. The reference (`artemiilebedev.com`, Muse's 2026 Awwwards pick) informed
layout rhythm, restraint and palette *balance* only — the violet-black + phosphor teal/amber palette,
the white index card, typography, copy, project data and all mechanics are original.

> **Hook:** *A portfolio that behaves like the screen it was designed on — phosphor, paper and one quiet dial.*

| | |
|---|---|
| **Live preview** | **https://ly4nx7.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/ly4nx7 |
| **Sandbox ID** | `ly4nx7` — create-only static sandbox, **5 files / 945,800 chars** (`index.html`, `assets/index-CoQOlzld.js`, `assets/style-BQ60b_Fi.css`, `assets/three-BYD0tANS.js`, `sandbox.config.json`) |
| **Source folder** | `templates/taro-vektor-crt-react/` |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · **Three.js 0.170.0** · **lucide-react ^0.468.0** (tree-shaken) · hand-written CSS (one 281 KB bundle) — zero runtime libraries beyond React + Three + Lucide |
| **Type** | **Azeret Mono** (display / wordmark / headings, variable 400–800 — one 26 KB WOFF2) · **IBM Plex Mono** (interface, ledger, body, 400/500/600/700 — four ~15 KB WOFF2) — self-hosted **data URIs** in `src/fonts.css`, zero CDN requests |
| **Build** | `npm install && npm run build` → `dist/` (`base: './'`, CSS in one file, Three.js split into its own vendor chunk, `assetsInlineLimit` 100 MB) |
| **Verification harness** | `/workspace/taro-verify/` — `verify.mjs` (116–130 assertions per profile), `run.sh`, `run-profile.sh`, `run-live.sh`, `deploy.py`, `deliver-shots.mjs`, `look*.mjs`, `probe-cls*.mjs`, `shots/`, JSON reports `verify-local-*.json` + `verify-live-*.json` |
| **Local checks** | **487 / 487 PASS** — desktop `1440×900` (130), mobile `390×844` (116), landscape `844×390` (116), desktop `prefers-reduced-motion: reduce` (125) — 0 failed, 0 app console/page/request errors, **0 px horizontal overflow**, **CLS at load = 0.000** |
| **Live checks** | **487 / 487 PASS** on **https://ly4nx7.csb.app/** — same four profiles (130 / 116 / 116 / 125), **CLS at load = 0.000**, including WebGL boot, hold-to-switch, dialogs, clipboard copy, `?no-webgl` fallback |
| **Delivery screenshots** | `downloads/taro-vektor-crt-live.png` (1440×900 live hero + ledger) · `downloads/taro-vektor-crt-ledger.png` (1440×900 live **Index Grid** view) · bonus `downloads/taro-vektor-crt-hover.png` (live ledger hover plate) · `downloads/taro-vektor-crt-project.png` (live CHROMA DRIFT drawer) · `downloads/taro-vektor-crt-mobile.png` (live 390×844) · `downloads/taro-vektor-crt-landscape-grid.png` (live 844×390 Index Grid) |
| **Archive** | No `.zip` was created (consistent with current workflow). |

---

## 1. Page anatomy

One continuous screen (vertically scrollable only on short/mobile viewports), driven by fixed layers:

| Layer (z-index) | What it is |
|---|---|
| `z-0` | **CRT backdrop canvas** — fixed full-viewport WebGL quad + `.crt-fallback` CSS layer shown only under `html.no-webgl` |
| `z-10` | **Work layout** — left rail (`SELECTED WORK` chip + dynamic mode label `PHOSPHOR LEDGER — 07 WORKS` / `INDEX GRID — 07 WORKS`) and right stage (Ledger **or** Index Grid; one mounted at a time) |
| `z-20` | **Hover preview plate** — fixed lower-left, reveals on row hover/focus in ledger mode (desktop pointer only) |
| `z-40` | **Top meta** — centred tagline `LIGHT IS A MATERIAL.`, `KYOTO — ROTTERDAM`, live studio clock `HH:MM:SS JST` (tabular-nums, `Asia/Tokyo`, updates every second) · **Bottom bar** — `G SWITCH VIEW` hint, credit line, and the **Hold-to-Switch** control with its SVG progress ring |
| `z-50` | **White corner index card** — name, 1-line role, `COLLAPSE/EXPAND` toggle, 5-item nav index (`WORK · ARCHIVE · NOTES · STUDIO · CONTACT`), `3 ONGOING PROJECTS` badge, availability dot + `OPEN FOR COMMISSIONS — Q1 2027`, underlined email button |
| top layer | Native `<dialog>` elements: **project detail drawer** (right-edge 560 px on desktop/landscape, bottom sheet ≤ 640 px), **Studio** sheet, **Field Notes** sheet, **Contact** sheet, with blurred `::backdrop` |
| `sr-only` | `<h1>` naming Taro Vektor · polite live region announcing the current view · clipboard/status announcements inside contact |

### Reference rhythm, kept — content, renamed and rebuilt

| Reference cue | Taro Vektor's original translation |
|---|---|
| Blurred giant glyph field under heavy RGB vertical striping | Procedural canvas texture of the giant wordmark **TARO / VEKTOR** (blurred twice) sampled through a GLSL CRT shader with 4.5 px RGB aperture-grille triads, 3 px scanlines, bloom, chromatic convergence error, rolling bar, grain and vignette |
| White top-left info card with `EXPAND` | Paper-white index card with **COLLAPSE/EXPAND** (grid-rows accordion), 5 working nav buttons, `3 ONGOING PROJECTS`, availability status and working email button |
| Top edge microtype: tagline · city · clock | `LIGHT IS A MATERIAL.` · `KYOTO — ROTTERDAM` · live `JST` clock with tabular numerals |
| White `SELECTED WORK` chip left, hairline ledger right (title · discipline · year) | Working **Phosphor Ledger** of 7 original projects; row hover flips to paper white, reveals arrow and raises a crisp SVG project plate |
| Bottom-left key hint, social row, bottom-right `CLICK AND HOLD` circle with three dots | `G SWITCH VIEW` hint, independent-practice credit, and a **press-and-hold dial** (Lucide `Ellipsis` ↔ `LayoutGrid` crossfade + SVG progress ring) that morphs Ledger ↔ Index Grid |

---

## 2. Visual system (deliberate, anti-default)

### Colour — 60 / 30 / 10

| Role | Tokens | Notes |
|---|---|---|
| **60 % — CRT graphite + phosphor field** | `--bg #050607`, `--panel #0b0d0f`, teal/amber/cobalt glow fields inside the shader texture | Deep cool near-black, never pure #000, never warm cream |
| **30 % — Neutral paper** | `--paper #f2efea`, `--paper-ink #0b0c0d` | Index card, ledger hover strip, solid primary buttons, chip and plate tags — the only light surfaces in the composition |
| **10 % — Signal colour** | `--amber #ffb35c` (hold ring, focus rings, capability headings, note dates), `--mint #6cf5c2` (availability glow, prepared brief), phosphor triad `#ff5a4a / #7dffa8 / #5b8cff` | RGB triad lives in the shader and inside the seven project plates; UI chrome stays monochrome |
| Lines | `--line rgba(242,240,235,0.16)`, `--line-strong rgba(242,240,235,0.36)` | Borders for structure only; shadows only for elevation |

### Typography — non-AI mono pairing

- **Azeret Mono** (Displaay Type Foundry, SIL OFL 1.1) — card name, dialog titles, grid card titles, note titles. One variable WOFF2 inlined as a data URI.
- **IBM Plex Mono** (IBM / Bold Monday, SIL OFL 1.1) — ledgers, microtype, body copy, buttons, inputs (400/500/600/700).
- No Google Fonts request is ever made; `main.jsx` pre-loads all faces before the first React render so there is **zero FOUT layout shift** (CLS at load = 0.000).
- `text-wrap: balance` on all headings; `text-wrap: pretty` on body copy, summary and microcopy; `font-variant-numeric: tabular-nums` on the clock, ledger years, grid indexes/years, count badge, eyebrows, note dates and `kbd`.
- Boldness is spent once — the white index card + giant phosphor field. Everything else stays calm and quiet.

### Radii & media

- `--r-card: 12px` on Index Grid cards, with `padding: 6px`, `border: 1px` and plate radius `--r-inner: 5px` → **12 = 5 + 6 + 1** concentric.
- Full-bleed plates use `aspect-ratio: 16 / 10` + `overflow: hidden`; every plate gets a **1 px inset `oklch(1 0 0 / 0.1)`** outline via `::after` (monochrome white on dark content media, never tinted).
- Dialog sheets use `--r-sheet: 16px`; inner dialog media uses `--r-media: 8px` (distinct token — dialog padding exceeds 24 px / is asymmetric).

### Project plates — 7 hand-authored procedural SVGs (no raster)

| # | Project | Composition |
|---|---|---|
| 01 | Chroma Drift | Three screen-blended RGB radial fields, reticle rings, hairline cross |
| 02 | Halide Bloom | Warm halide halo, core disc, six faint dashed bloom rings, dust |
| 03 | Lumen Field | Twelve stacked phosphor bands (teal → amber) with sine-varied widths |
| 04 | Understory | Topographic dot-cloud of coastal pines over three contour hairlines |
| 05 | Soft Error | Offset tape-fault bars in paper / red / amber / blue + zig-zag signal trace |
| 06 | Kiln | Kiln-warm radial core, concentric glaze ellipses, crackle paths, pooled ellipse |
| 07 | Night Signal | Spectrum bars, moon disc, stars, rotated diamond signal frame |

All 7 share a 3 px scanline pattern and a soft vignette so they read as captures from the same tube.
Unique SVG gradient IDs are generated with `useId()` so the same project can appear in the hover plate,
the grid and the dialog without ID collisions.

---

## 3. CRT backdrop — shader breakdown (`src/three/crtBackdrop.js`)

One `THREE.PlaneGeometry(2, 2)` quad, orthographic clip-space vertex shader, one `ShaderMaterial`
fragment shader (`preserveDrawingBuffer: true` for the harness pixel sampler; capped at DPR ≤ 1.5).

1. **Offscreen backdrop texture** (1280×800 canvas, `CanvasTexture`, sRGB): fills `#040506`, lays three
   soft radial glow fields (teal upper-right, amber lower-left, cobalt corner), draws `TARO` (344 px) and
   `VEKTOR` (306 px) in Azeret Mono 800 blurred at 30 px (alpha .62), then a tighter second ghost pass at
   14 px (alpha .20) for phosphor edge depth, plus three low luminance bands. Redrawn once `document.fonts.ready`
   resolves so the real Azeret wordmark replaces the fallback.
2. **Cover-fit sampling** — 16:10 texture is cover-cropped to any viewport aspect (portrait crops
   horizontally to the centre, showing the glowing middle of the wordmark instead of stretching it).
3. **Subtle CRT barrel** — `c = uv*2-1; c *= 1 + 0.022*dot(c,c)`; outside-glass pixels fall to graphite.
4. **Chromatic convergence error + mouse distortion** — base split `0.0015` (+ slow wobble); pointer
   proximity adds a lens warp (`0.022 * nearM`) and RGB split up to `+0.013`; pointer speed excites
   `uMouseAmp` (0.15 baseline → up to 1.0), decaying exponentially at 2.6/s back to 0.15.
5. **Gentle phosphor bloom** — six wide/tight taps of the blurred texture, breathing with `sin(t*0.42)`.
6. **Exposure lift + calm breathing warmth** — `×1.55`, then `mix(cool, warm, breath)` and a tiny amber lift.
7. **Sub-pixel RGB aperture grille** — vertical triads with a **4.5 CSS px period**:
   `vec3 grille = 0.38 + 0.80 * pow(0.5 + 0.5*cos(2π(gx + (0, ⅓, ⅔))), 1.35)` — R, G and B columns
   separate clearly (measured column means in the harness confirm the phase-shifted stripes).
8. **Scanlines + shadow mask** — 3 px scanlines (7 % depth) and a faint 6 px diagonal mask.
9. **Subliminal rolling refresh bar**, **tube flicker** (1.2 % + 1.4 % hash), **film grain** (2.2 %),
   **CRT vignette** and deep low-end floor so the paper card and ink keep high contrast.
10. **`prefers-reduced-motion: reduce`** — `uReduced = 1`, time pinned to 0, `uMouseAmp = 0`, **one static
    frame is rendered** and the rAF loop never starts (verified: frames stay at 1, time stays 0, pointer
    movement does not change amp or frame count, sampled pixels still real: mean ≈ 24, variance ≈ 700).
11. **WebGL unavailable** — `createCrtBackdrop` catches context failure and returns `failed: true`;
    `CrtBackdrop.jsx` adds `html.no-webgl`, hiding the canvas and showing `.crt-fallback` (CSS radial
    phosphor glows + repeating-linear-gradient RGB scanlines). A `?no-webgl` URL flag forces the same
    path and is verified in the desktop profile.
12. Engine pauses on `visibilitychange`, resizes with DPR-capped renderer size, and exposes `sample()`
    for the harness (`gl.readPixels` → mean luminance, variance, max, per-channel means).

---

## 4. Mechanics — every control works

### 4.1 Index card
- Desktop (≥ 768 × ≥ 620) starts **expanded**; mobile and short landscape start **collapsed**.
- `COLLAPSE / EXPAND` (`aria-expanded`, `aria-controls="card-nav"`) animates the nav with
  `grid-template-rows: 1fr ↔ 0fr` (280 ms ease-out). When collapsed the nav wrapper is `inert` +
  `aria-hidden="true"`, so hidden links cannot receive focus or taps.
- `WORK` → morphs to Phosphor Ledger · `ARCHIVE` → morphs to Index Grid · `NOTES` / `STUDIO` / `CONTACT` →
  open their sheets. On compact layouts (mobile / short landscape) `WORK` and `ARCHIVE` auto-collapse the
  card after navigating.
- Email button opens the contact modal. `3 ONGOING PROJECTS` badge derives from the data (`ongoing: true`).

### 4.2 Phosphor Ledger + hover plate
- 7 `<button>` rows (min-height 46 px): title, discipline, **tabular year**, trailing Lucide `ArrowUpRight`.
- Hover is wrapped in `@media (hover: hover)`; on hover/focus-visible the row flips to paper
  (`#f2efea`) with dark ink, the arrow slides in, and the fixed lower-left **hover plate** fades/springs in
  (16:10, inset oklch outline, paper corner tag `02 — HALIDE BLOOM`). Moving to another row swaps the plate;
  leaving clears it. On touch (`hover: none`) the preview plate is `display: none` and arrows remain faintly
  visible as affordance.
- Click / Enter opens the project drawer.

### 4.3 Hold-to-Switch View Mode (Phosphor Ledger ↔ Index Grid)
- **Press and hold the dial for 520 ms** (pointer events with pointer capture, `touch-action: none`) —
  an SVG ring fills (`stroke-dashoffset` driven by rAF), the icon crossfades `Ellipsis` → `LayoutGrid`,
  and on completion the active panel fades/translates out for 130 ms, the other mounts and animates in
  with spring curves: grid cards `card-in 440 ms cubic-bezier(0.34,1.56,0.64,1)` staggered 38 ms each;
  ledger rows `row-in 320 ms` staggered 26 ms. Tactile pulse on the dial (`hold-pulse`, 460 ms spring).
- **Release before 520 ms** cancels: ring eases back (200 ms) and no switch happens.
- **Keyboard hold**: focus the button, hold `Space` or `Enter` for 520 ms; release early cancels.
- **Shortcut**: press **`G`** anywhere (ignored while typing in inputs or while any dialog is open).
- Index Grid: 3 columns ≥ 700 px (desktop 1440 → 3 × ~253 px cards; landscape 844 → 3 × ~267 px), 2 columns
  below 700 px (mobile 390 → 2 columns). Each card is a single `<button>` with a 16:10 plate, index/year
  tabular top row, Azeret Mono title, discipline + arrow bottom row. On desktop the grid starts near
  the top of the frame while the `SELECTED WORK` rail waits below the card (padding-top 282 px), so all 7
  cards fit inside 1440×900 without scrolling.
- Rapid switching is interruptible and timer-safe; `html[data-view]`, `.app[data-phase]` and
  `window.__taro.getDebug()` expose the state for the harness.

### 4.4 Project detail drawer (`<dialog class="project-modal">`)
- Native `showModal()` (focus trap + inert background), right-edge 560 px full-height sheet on desktop and
  landscape, full-width bottom sheet (`min(90dvh, 760px)`) at ≤ 640 px. Enters with a 400 ms
  `cubic-bezier(0.32,0.72,0,1)` slide + 220 ms opacity; **exit is faster** (170 ms transform / 140 ms
  opacity).
- Header: `PROJECT 03 / 07 — INSTALLATION` + 44 px close button (receives focus on open, `data-autofocus`).
- Body: `h2` title (Azeret Mono, `text-wrap: balance`), uppercase 1-line summary, 16:10 plate, summary
  paragraph (`text-wrap: pretty`), 6-field `<dl>` (YEAR · DISCIPLINE · ROLE · STACK · OUTPUT · STATUS),
  APPROACH paragraph, and `PREV` / `COMMISSION SIMILAR` / `NEXT` (wrapping navigation).
- Contained scroll (`overscroll-behavior: contain` on both dialog and `.drawer-scroll`), page scroll locked
  while any dialog is open (`html.dialog-open { overflow: hidden }`).
- Escape (cancel event), backdrop click (outside dialog rect), and `×` all animate out and close; focus
  returns to the triggering row / card. `COMMISSION SIMILAR` closes the drawer and opens the contact modal
  prefilled with `Hi Taro, I'd like to talk about a project similar to <PROJECT>…`.

### 4.5 Contact modal
- Opens from the card email button, nav `CONTACT`, or `COMMISSION SIMILAR`.
- **Direct**: `hello@tarovektor.com` mailto link + `COPY` button (Clipboard API with `execCommand`
  fallback; swaps to `COPIED` + `Check` icon for 1.6 s and announces via `role="status"`).
- **Brief form** (`noValidate`, custom validation): Name (required), Email (format), “What are you making?”
  (≥ 12 chars). Inline `.field-error` messages linked with `aria-describedby` + `aria-invalid`.
- On valid submit the page **does not send anything**: it renders a `BRIEF READY — NOTHING HAS BEEN SENT
  YET` panel with the formatted brief, an `OPEN IN MAIL APP` link (`mailto:` with encoded subject/body),
  and `COPY BRIEF`. Verified: `mailto:` carries the subject, message and sender; clipboard contains the
  full `To / Subject / Body` text.
- On mobile the sheet docks to the bottom; `overscroll-behavior: contain` on the scroll container.

### 4.6 Studio & Field Notes sheets
- `STUDIO`: heading “Close to the screen, without shouting.”, lede, 3 body paragraphs, 4 capability rows
  (Real-time & shaders · Tools for image-makers · Installation · Direction & writing), recent
  collaborators line, availability, `START A COMMISSION` (opens contact). `G` is ignored while open.
- `NOTES`: 3 original field notes with tabular dates (`12 DEC 2026`, `03 NOV 2026`, `19 SEP 2026`), titles
  with `text-wrap: balance`, two short paragraphs each.

### 4.7 Focus, keyboard & state feedback
- `Enter`/`Space` on rows/cards opens the drawer; `Escape` closes any dialog; focus returns to the trigger.
- `:focus-visible` rings appear instantly (never tweened): 2 px `--amber` offset rings on dark surfaces,
  2 px ink rings inside the paper card, `outline: none` only on inputs which use an inline amber
  focus-visible ring instead.
- Live region announces `Index Grid view` / `Phosphor Ledger view`; contact has an aria-live status line.
- `window.__taro.getDebug()` returns `{ webgl, failed, reduced, frames, time, mouseAmp, width, height, dpr,
  texture, view, displayView, phase, hovered, hoverShown, dialog, projectIndex, cardOpen, clock, reduced,
  ongoing, projects, holdProgress, holdHolding }`; `window.__taro.sample()` reads the WebGL framebuffer.

---

## 5. `ui-skills.com` compliance

### 5.1 The four playbook rules

| Rule | Implementation | Harness proof |
|---|---|---|
| **Zero-CLS aspect ratio** | Every `.plate` has `aspect-ratio: 16 / 10`; cards/plates are inline SVG with no async media | computed `aspectRatio === '16/10'` and measured ratio 1.6 (±0.02) in ledger hover plate, grid cards, drawer media; **CLS at load = 0.000** in all 8 local+live runs |
| **Typographic balance** | `text-wrap: balance` on drawer/sheet/grid/note titles, `text-wrap: pretty` on body copy, summaries, ledes, form note, microcopy | computed `textWrap === 'balance'` / `'pretty'` asserted |
| **Tabular numerals** | Clock, ledger years, grid index/year, count badge, eyebrow, note dates, `kbd` box | computed `fontVariantNumeric` includes `tabular-nums` on every year/date/clock |
| **44 × 44 px touch targets** | Every button, link, nav item, row, card, icon-button, input and hold dial is ≥ 44 px | Audited in-page on **every visible interactive control** while card nav is open, while grid is open and at end state (0 violations across all profiles) |

### 5.2 Engineering polish rules (`ui-skills-craft-rules.md`)

- **Concentric radii** — grid card `12px = plate 5px + padding 6px + border 1px` (asserted). Dialog radii
  use distinct tokens where padding is large/asymmetric.
- **Optical button padding** — `.btn--icon-end` and `.btn--icon-start` use `14px` on the icon side
  (16 px − 2 px).
- **1 px inset oklch outline on content media** — `.plate::after { box-shadow: inset 0 0 0 1px oklch(1 0 0 / 0.1) }`
  (asserted via computed `::after` box-shadow); never tinted by accent.
- **Hover only inside `@media (hover: hover)`** — every `:hover` rule in `main.css` sits in a hover query
  (all 13 selector groups verified by grep); `-webkit-tap-highlight-color: transparent` set globally and on
  custom controls.
- **Contained scroll inside overlays** — `overscroll-behavior: contain` on `dialog`, `.drawer-scroll`,
  `.sheet-scroll`, `.prepared-pre`, and the short-screen card (asserted `overscrollBehaviorY === 'contain'`).
- **Lucide icons matched to text weight, `currentColor`** — one icon library (`lucide-react`), stroke
  `1.5` at regular labels, `1.75` at 600-weight buttons/labels, `size` 13–22, every icon inherits
  `currentColor`; zero hard-coded icon fills.
- **Origin-aware, exit-faster transitions** — hover plate has `transform-origin: left bottom`; sheets/drawer
  scale/slide from their own edge or centre; modal enter is 400 ms `cubic-bezier(0.32,0.72,0,1)` and exit
  170 ms (asserted enter > exit in desktop / reduced collapsed to < 10 ms); contact/prepared icon swaps use
  blur+opacity crossfades; no `ease-in` on any open; **no `scale(0)`** anywhere (lowest start scale 0.972).
- **Frequency-calibrated motion** — high-frequency hover/press states run 110–160 ms; the single
  orchestrated moment is the Ledger ↔ Grid spring morph with staggered card entry.

---

## 6. Accessibility & responsive behaviour

- **Reduced motion** — WebGL renders one static frame (no rAF loop, no pointer distortion); all CSS
  animations/transitions collapse to 0.001 ms via the global media query; the availability dot stops
  pulsing. Hold-to-switch, dialogs and copy feedback still work (functionality is never removed).
- **Semantics** — `header`, `aside` (card), `nav`, `main`, `footer`, `dialog[aria-labelledby]`, `h1`
  (sr-only), `h2` dialog titles, `h3` subsections, `<dl>` meta, `<form>` labels linked by `for`/`id`.
- **Breakpoints**
  - `≥ 1024 px` wide & `≥ 620 px` tall — two-column work layout (`1fr / 780px`), ledger at 43 vh to clear
    the open card, hover plate visible.
  - `700–1023 px` — single-column work layout; grid 3 columns; drawer remains right-edge.
  - `≤ 640 px` (mobile) — card starts collapsed (EXPAND), 2-column grid, dialogs dock as bottom sheets,
    bottom hint/credit hidden, hold dial bottom-right, ledger columns compact (title / 86 px discipline /
    34 px year / arrow).
  - `≤ 600 px` tall (landscape 844×390) — card starts collapsed with contained internal scroll when
    expanded; work layout top padding clears the collapsed card; page scrolls vertically; bottom bar gains
    a dark fade so its controls stay legible over rows.
- **Zero horizontal overflow** asserted at load, mid-grid, with dialog open, and at end of run.

---

## 7. Verification harness (`/workspace/taro-verify/`)

Commands:

```bash
cd /workspace/taro-verify
./run-profile.sh                              # serves dist/ on 8992, runs all 4 local profiles
BASE=https://ly4nx7.csb.app LIVE=1 VP=desktop ./run.sh verify.mjs   # one live profile
./run-live.sh                                 # all 4 live profiles (run individually if host is busy)
python3 deploy.py                             # Define API dry-run (+ --dry flag to inspect only)
./run.sh deliver-shots.mjs                    # live delivery screenshots → downloads/
```

### Results (final build, local + live)

| Profile | Viewport / mode | Local | Live (`ly4nx7.csb.app`) | CLS at load (local / live) |
|---|---|---|---|---|
| desktop | 1440 × 900 | **130 / 130** | **130 / 130** | 0.000 / 0.000 |
| mobile | 390 × 844, touch | **116 / 116** | **116 / 116** | 0.000 / 0.000 |
| landscape | 844 × 390, touch | **116 / 116** | **116 / 116** | 0.000 / 0.000 |
| reduced | 1440 × 900, `prefers-reduced-motion: reduce` | **125 / 125** | **125 / 125** | 0.000 / 0.000 |
| **TOTAL** | | **487 / 487** | **487 / 487** | **0.000** |

> CLS is sampled after load + a full clock tick, before any interaction. Interactive layout changes
> (card expand/collapse, deliberate Ledger ↔ Grid relocation of the work block) occur within the input
> window and are excluded from CLS by `hadRecentInput` in real browsers; the harness reports the session
> figure separately as `clsSession` for transparency.

### What the 116–130 checks cover (per profile)

1. **Boot & CRT** — debug API, WebGL boot, canvas fills viewport, frames/time advance (or frozen single frame
   in reduced), real pixel sample (mean luminance, variance, max, per-channel means), pointer-driven
   chromatic amp rise + decay (reduced: amp stays 0), self-hosted font checks, zero font CDN requests,
   sr-only `<h1>`, zero overflow, zero app errors.
2. **Top meta & clock** — tagline, location, `HH:MM:SS JST` format, tabular-nums, clock ticks live.
3. **Index card** — name, role, availability, email, count = data, paper background, anchor position,
   initial open state per viewport, EXPAND/COLLAPSE round-trip (aria-expanded, inert, aria-hidden, label),
   `COLLAPSE` → `EXPAND` cycle, 44×44 audit with nav open.
4. **Ledger** — 7 rows, exact titles/disciplines/years, row heights, tabular years, aria labels, mode label.
   Desktop/reduced: hover state (paper bg, dark ink, arrow), hover plate visibility/opacity/tag/16:10
   aspect/oklch inset/anchor, row-to-row swap, leave clears, card-link hover delta. Touch: hover plate hidden.
5. **Hold-to-switch** — early release cancels (progress resets, view unchanged), full 520 ms hold switches
   to grid, panel phase/idle/HTML attr, 7 cards with exact meta, 16:10 plates, column count per layout,
   concentric radii, mode label + hold state + icon crossfade, grid hover delta, 44×44 audit in grid,
   Space-key hold back to ledger, `G` shortcut both ways, ledger restored.
6. **Project drawer** — native dialog open, title/eyebrow/copy, text-wrap, 6 meta fields, media aspect,
   44×44 close button receiving focus, enter vs exit transition durations, internal scroll, contained
   overscroll, scroll lock, geometry (desktop/landscape right sheet 560 px; mobile bottom sheet ≤ 90 dvh),
   NEXT/PREV, Escape close + focus return to trigger, backdrop click close, grid card → drawer → × close,
   COMMISSION SIMILAR prefill hand-off.
7. **Contact modal** — opens from email button, mailto link + ≥ 44 px, contained scroll, fits viewport,
   close focus, 44 px inputs, COPY email clipboard content + COPIED feedback, empty-submit 3 inline errors,
   invalid email/short-message errors, valid submit → prepared brief panel (nothing sent), mailto carries
   subject/message/sender, COPY BRIEF clipboard content, Escape closes and unlocks scroll.
8. **Studio / Notes / nav** — Studio 4 capabilities + 3 body paragraphs + viewport fit + `G` ignored while
   dialog open + START A COMMISSION → contact; Notes 3 dated entries + tabular date + balance + Escape focus
   return; ARCHIVE → grid, WORK → ledger, compact auto-collapse.
9. **Final** — no overflow, 44×44 audit, CLS at load < 0.02, zero errors, final state idle.
10. **WebGL fallback** (desktop only) — `?no-webgl` shows `.crt-fallback`, hides canvas, all 7 rows render,
    zero errors, no overflow.

### Screenshot inventory

| Path | What it shows |
|---|---|
| `downloads/taro-vektor-crt-live.png` | **Live** 1440×900 hero — CRT backdrop, white index card, Selected-Work Ledger, top meta + clock, bottom hold dial |
| `downloads/taro-vektor-crt-ledger.png` | **Live** 1440×900 Index Grid after the spring morph (`ARCHIVE` / hold / G) |
| `downloads/taro-vektor-crt-hover.png` | **Live** ledger row hover (paper strip) + lower-left HALIDE BLOOM preview plate |
| `downloads/taro-vektor-crt-project.png` | **Live** CHROMA DRIFT project detail drawer (`<dialog>`) |
| `downloads/taro-vektor-crt-mobile.png` | **Live** 390×844 mobile hero (collapsed card, compact ledger, hold dial) |
| `downloads/taro-vektor-crt-landscape-grid.png` | **Live** 844×390 landscape Index Grid |
| `taro-verify/shots/*.png` | Per-profile harness captures (dialog, contact prepared, studio, `?no-webgl` fallback, mobile/landscape views) |

---

## 8. Build & deploy

```bash
cd templates/taro-vektor-crt-react
npm install          # react 18.3.1, react-dom 18.3.1, three 0.170.0, lucide-react, vite 5.4.21, @vitejs/plugin-react
npm run build        # → dist/  (index.html + assets/index-*.js + assets/three-*.js + assets/style-*.css)
python3 /workspace/taro-verify/deploy.py   # CodeSandbox Define API (static sandbox) → new csb.app id
```

- `vite.config.js`: `base: './'`, `cssCodeSplit: false`, `assetsInlineLimit: 100000000`, Three.js manual
  vendor chunk. `dist/` is **text-only** (fonts are data URIs inside CSS; plates/texture are procedural)
  so it deploys cleanly through the Define API; `package.json`, `vite.config.js` and lockfile are **not**
  uploaded, and `sandbox.config.json` forces `{"template":"static"}`.
- First visit to a new `*.csb.app` id shows CodeSandbox's one-time “Yes, proceed to preview” gate; the
  live harness passes it automatically and filters CodeSandbox host chrome (phishing endpoint / injected
  Inter font / preview iframe) from error and font-request budgets.

---

## 9. File map

```
templates/taro-vektor-crt-react/
├── index.html                  # title, description, theme-color, inline SVG RGB-triad favicon
├── package.json                # react 18, three 0.170, lucide-react, vite 5.4
├── vite.config.js              # base './', three vendor chunk, single CSS bundle
├── sandbox.config.json         # {"template":"static"}
├── README.md                   # this file (deep analytic + typo-tolerant search block)
└── src/
    ├── main.jsx                # font warm-up + createRoot
    ├── App.jsx                 # state machine: view/displayView/phase, hover, dialogs, clock, G key, __taro debug API
    ├── fonts.css               # Azeret Mono + IBM Plex Mono as self-hosted WOFF2 data URIs
    ├── data/content.js         # PROFILE, NAV, 7 PROJECTS, STUDIO, 3 NOTES (100% original copy)
    ├── three/crtBackdrop.js    # offscreen wordmark texture + GLSL CRT shader + engine + sample()
    ├── styles/main.css         # 1820 lines: tokens, CRT layers, card, ledger, grid, hold dial, dialogs, responsive, reduced motion
    └── components/
        ├── CrtBackdrop.jsx     # canvas + CSS fallback mount, reduced-motion forwarding, ?no-webgl
        ├── IndexCard.jsx       # white corner card: name/role, EXPAND toggle, nav, count, availability, email
        ├── WorkViews.jsx       # Ledger rows + IndexGrid cards
        ├── ProjectPlate.jsx    # 7 procedural SVG plates with unique useId() gradients + scanline/vignette
        ├── HoldSwitch.jsx      # 520 ms pointer/keyboard hold ring, Ellipsis↔LayoutGrid crossfade
        ├── Modal.jsx           # native <dialog> controller: showModal, cancel/backdrop, focus restore, enter/exit
        ├── ProjectDialog.jsx   # project drawer, prev/next, commission CTA
        ├── InfoDialogs.jsx     # StudioDialog + NotesDialog
        └── ContactDialog.jsx   # copy email, validated brief form, mailto draft, copy brief
```

---

## 10. Original project index

| # | ID | Title | Year | Discipline | Status | One-line | Stack |
|---|---|---|---|---|---|---|---|
| 01 | `chroma-drift` | CHROMA DRIFT | 2026 | SOFTWARE | ongoing — Studio pilot (4 motion teams) | Diffusion colour engine for motion teams | WebGPU · WGSL · Rust · TypeScript |
| 02 | `halide-bloom` | HALIDE BLOOM | 2026 | SOFTWARE | ongoing — Open-source beta v0.9 | Real-time lens halation for live graphics | Three.js · GLSL · TypeScript |
| 03 | `lumen-field` | LUMEN FIELD | 2026 | INSTALLATION | ongoing — Installed Rotterdam 2026 | Twelve-screen phosphor light installation | ESP32 · Custom LED matrix · Fused glass |
| 04 | `understory` | UNDERSTORY | 2025 | RESEARCH | Study complete | Hand-held volumetric scan of a coastal pine forest | LiDAR · Gaussian splats · Rust |
| 05 | `soft-error` | SOFT ERROR | 2025 | MOTION | Screened at three festivals | Title sequence for a short film about memory | CRT capture · Custom GLSL · After Effects |
| 06 | `kiln` | KILN | 2024 | SOFTWARE | Used in a Kyoto ceramics studio | Physical glaze simulation for stoneware | WebGL · JavaScript · Python |
| 07 | `night-signal` | NIGHT SIGNAL | 2025 | PUBLICATION | Issue 04 in progress | Twice-yearly journal on light and attention | Print · Editorial · Small web reader |

**Studio copy** — heading “Close to the screen, without shouting.” · capabilities: Real-time & shaders,
Tools for image-makers, Installation, Direction & writing · availability: Open for commissions — Q1 2027,
one project at a time.

---

## 11. Dense analytic keyword & alias block (typo-tolerant search)

**Brand / persona:** `taro vektor`, `taro vector` *(common misspelling)*, `taro vektor portfolio`,
`tarovektor`, `taro-vektor`, `taro vector crt`, `taro vektor shader engineer`, `taro vektor creative
technologist`, `tekto vektor`, `tarrow vektor`, `taro vektor crt portfolio`, `taro vektor react`, `taro
vektor three.js`, `taro vektor csb`, `taro vektor ly4nx7`.

**Template / industry:** `creative technologist portfolio`, `creative technologist template`, `shader
engineer portfolio`, `shader engineer landing page`, `graphics engineer portfolio`, `technical artist
portfolio`, `real-time graphics portfolio`, `creative developer portfolio`, `creative developer template`,
`interactive developer portfolio`, `personal portfolio developer`, `minimal developer portfolio`,
`editorial developer portfolio`, `portfolio 2026`, `portfolio 2027`, `awwwards style portfolio`, `awwwards
portfolio template`, `studio portfolio template`, `independent studio one pager`, `one page portfolio
template`, `personal website template dark`, `design engineer portfolio`, `webgl developer portfolio`,
`creative coder portfolio`, `digital artist portfolio`, `motion designer portfolio`, `interactive
installation artist portfolio`.

**Reference-inspired searches:** `artemiilebedev`, `artemii lebedev`, `artemi lebedev`, `artemii lebedev
portfolio`, `artemii lebedev inspired`, `artemii lebedev style template`, `artemiilebedev.com clone
alternative` *(original rebuild — not a copy)*, `serbia belgrade new york portfolio style`, `feeling over
noise portfolio style`, `white corner card portfolio`, `selected work ledger portfolio`, `click and hold
portfolio`, `crt portfolio inspired by artemii lebedev`, `blurred giant typography crt portfolio`.

**Visual / tech:** `crt webgl`, `crt shader`, `crt website`, `crt portfolio`, `crt template`, `phosphor
shader`, `phosphor glow webgl`, `phosphor portfolio`, `rgb scanline shader`, `scanline shader`, `aperture
grille shader`, `rgb aperture grille`, `subpixel rgb grille`, `shadow mask crt`, `crt scanlines website`,
`crt bloom shader`, `chromatic aberration shader`, `chromatic distortion mouse`, `mouse reactive
shader`, `glsl fragment shader background`, `three.js full screen shader`, `threejs quad shader`, `webgl
background shader`, `custom shader material three.js`, `canvas texture wordmark`, `blurred giant
typography`, `procedural backdrop texture`, `vignette shader`, `film grain shader`, `rolling scanline
animation`, `crt flicker`, `breathing warmth shader`, `webgl fallback css`, `no webgl fallback`.

**Layout / UI:** `white corner index card`, `index card navigation`, `corner card portfolio`, `expand
collapse menu card`, `hairline ledger`, `selected work ledger`, `selected work list`, `project list rows
portfolio`, `hover preview plate`, `hover project preview`, `hover image preview portfolio`, `index grid
view`, `view switch hold to switch`, `hold to switch`, `click and hold toggle`, `press and hold view
toggle`, `long press toggle web`, `spring morph grid list`, `ledger to grid morph`, `view mode toggle
portfolio`, `kbd shortcut G`, `phosphor ledger`, `index grid`, `case study drawer`, `project detail
drawer`, `side sheet dialog`, `native dialog drawer`, `dialog contact form`, `copy email button`,
`mailto brief form`, `copy brief button`, `studio about sheet`, `field notes sheet`, `availability
status badge`, `ongoing projects badge`, `live local clock`, `jst clock`, `tabular numerals clock`,
`zero cls`, `zero cls portfolio`, `zero layout shift template`, `aspect ratio plates`, `text-wrap
balance`, `text-wrap pretty`, `44px touch targets`, `concentric border radius`, `oklch inset outline`,
`hover media query`, `overscroll behavior contain`, `prefers-reduced-motion`, `reduced motion webgl`,
`static frame reduced motion`, `lucide icons react`, `lucide-react template`, `currentColor icons`.

**Type / colour:** `azeret mono`, `ibm plex mono`, `mono portfolio`, `monospace portfolio template`,
`all mono website`, `self hosted fonts template`, `woff2 data uri`, `no google fonts template`, `font
preload no foil`, `paper white card dark background`, `phosphor teal amber palette`, `crt colour
palette`, `rgb triad palette`, `near black editorial palette`, `60-30-10 dark editorial`, `monochrome
ui signal accent`, `non-ai-slop template`, `unslop template`, `anti hud portfolio`, `radical restraint
portfolio`, `no telemetry portfolio`, `minimal hud portfolio`.

**Interactions / features (detail):** `procedural svg plates`, `generative svg project thumbnails`,
`no images portfolio`, `zero raster template`, `unique svg gradient ids`, `project drawer prev next`,
`focus restore dialog`, `escape closes dialog`, `backdrop click closes`, `inert collapsed menu`,
`aria-expanded card`, `aria-live view announcement`, `clipboard email copy`, `form validation inline
errors`, `mailto draft nothing sent`, `prefill contact form from project`, `commission similar cta`,
`mobile bottom sheet`, `landscape phone support`, `short viewport scroll card`, `three-column index
grid`, `two-column mobile grid`, `viewport-fit cover`, `safe area`.

**Search shorthands:** `taro`, `vektor`, `crt`, `crt portfolio`, `phosphor`, `taro vektor`, `tv crt`,
`hold to switch`, `ledger grid`, `shader engineer`, `taro vektor template`, `crt react template`.

**Typos & variants to match:** `taro vektor` / `taro vector` / `tarrow vektor` / `taro vekter` / `taro
vectr` / `taro vektor crt` / `taro vektor react18` / `phosphr` / `phosphour` / `scanline` / `scan line`
/ `scanlines` / `shadder` / `shador` / `web gl` / `webgl` / `three js` / `threejs` / `three-js` / `react
18 vite` / `react18+vite` / `lucide react` / `lucide-react` / `hold-to-switch` / `holdtoswitch` / `ledger
to grid` / `crt webgl react 18`.

**Non-identifiers (not this build):** no pricing tables, no checkout or cart, no FAQ accordion, no blog
or CMS, no multi-page router, no downloadable PDF, no Web Audio / sound toggle, no stock photography, no
external CDN fonts, no analytics or trackers, no backend or email sending (the contact form prepares a
`mailto:` draft locally only).
