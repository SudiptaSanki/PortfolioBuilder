# Kestrel Structural — Steel & Lime Engineering Studio (v2)

A **lean, visual-first redesign** of the old *Kestrel Structural · KESTREL · 72* leftover (`templates/kestrel-structural-frames/`, left untouched) — now **Kestrel Structural · Steel & Lime Engineering Studio**, a structural engineering studio on Tyneside rendered in **Graphite Void `#0A0D10`**, **Signal Lime `#A3E635`**, **Ice Steel `#F1F5F9`** and **Cool Zinc `#94A3B8`**.

Built with **React 18.3 + Vite 5.4**: a **4-column interactive horizontal accordion hero** over a **4-plane real-photo 3D parallax stage**, a **`rembg`-cut steel truss** floating in front with its inner gaps verified transparent, **six visual-first structural plates** opened in a clean native `<dialog>` inspector, a small project-brief dialog, and a **two-line studio footer**. Zero info bloat.

> **Tagline:** Steel, long-span and tall.
> *We draw, model and site-inspect the steel frames that carry bridges, towers and public halls.*

| | |
|---|---|
| **Live preview** | **https://8q3shn.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/8q3shn |
| **Sandbox id** | `8q3shn` (4 text files · 2,982,923 chars · deployed via the CodeSandbox Define API as `{"template":"static"}`) |
| **Source folder** | `templates/kestrel-structural-v2/` |
| **Old v1 folder** | `templates/kestrel-structural-frames/` — **not edited** (last touched 2026-12-20 03:08; its `w99gds.csb.app` link and source are intact) |
| **Stack** | React 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7 · plain CSS (6 files → one bundled stylesheet) · zero runtime dependencies beyond React |
| **Page** | One lean page: `#top` hero (4-plane stage + 4-column accordion) → `#plates` (six plates) → two-line footer. Native `<dialog>` modals for plate inspection and the project brief |
| **Palette** | Graphite Void `#0A0D10` (60%) · Ice Steel `#F1F5F9` (30%) · Signal Lime `#A3E635` (10%) · Cool Zinc `#94A3B8` (secondary) — no warm cream, bone or terracotta anywhere |
| **Type** | Big Shoulders Display (display) · Archivo (body) · DM Mono (telemetry) — four WOFF2 faces inlined as data URIs, zero CDN requests |
| **Photography** | 12 real Pexels photographs fetched with `&fm=jpg` (11 in the bundle at 1.82 MB + 1 cutout source), every one HTTP 200 and verified `complete && naturalWidth > 0` in Chromium — **12 / 12 loaded** |
| **Cutout** | `src/assets/truss-cutout.webp` — 860 × 544, 118.4 kB, `rembg` (isnet-general-use) on Pexels #33679104 — **48.23% fully transparent, 41 enclosed pockets cleanly at alpha 0** |
| **Verification harness** | `kestrel-v2-verify/` — `verify.mjs` (sessionised Playwright suite), `deploy.py`, `live-shot2.mjs`, `stitch.py`, `serve.mjs`, `runv.sh` |
| **Final live check** | **656 / 656** checks on **https://8q3shn.csb.app/** across `1440×900` (160), `390×844` (168), `844×390` (167) and `prefers-reduced-motion` (161) — **0 failed, 0 app errors, 0 failed asset requests, 0 px horizontal overflow, CLS = 0.000 in all four** |
| **Screenshots** | `downloads/kestrel-structural-v2-live.png` (1440 × 2393, 3.15 MB, full live page) · `downloads/kestrel-structural-v2-plates.png` (1440 × 1408, 2.0 MB, live plates section) |
| **Archive** | No `.zip` created (per brief). `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` not edited (per brief) |

---

## 1. What was built (and what was deliberately left out)

**On the page — exactly three bands:**

1. **Fixed minimal header** — a Signal Lime truss-triangle mark in a graphite square, the `KESTREL` wordmark over a mono `Structural · Tyneside` subline, two anchor links (`Practice`, `Plates`), one lime CTA (`Start a project`), and a working slide-in drawer under 900 px.
2. **Hero — 4-plane 3D parallax stage + 4-column interactive horizontal accordion** — a real steel-arch photograph on L1, a blueprint grid / lime beam / glow atmosphere on L2, the `KESTREL / STRUCTURAL` headline lockup and copy on L3, and the transparent steel-truss cutout drifting on L4. Over the lower band sits the accordion: four columns — `01 Bridges`, `02 Towers`, `03 Public Halls`, `04 Industry` — each a full-bleed photograph, collapsed to an 84 px vertical spine, one active card at a time (1,073 px at 1440). Clicking, tapping or arrowing moves the open column; each active panel ends with an `Inspect plate ↗` link straight into the mapped plate.
3. **The Plates — six visual-first structural plates** — a 3 × 2 grid (2 columns at ≤ 980 px, 1 at ≤ 560 px) of full-bleed photo plates, each carrying only a mono kicker, a Big Shoulders title and a place · year line. Clicking any plate opens a **native `<dialog>` plate inspector** (photo, counter, title, one-line description, three facts, Prev / dots / Next).
4. **Two-line studio footer** — studio line + contact/credits line. Nothing else.

**Dialogs:** the plate inspector above, plus one compact **project-brief dialog** (`Start a project`) with four fields, inline validation and a success state that says plainly it is a demo form and nothing was sent.

**Deliberately excluded (zero info bloat):** multi-page routes, quote wizards, spec tables, filter bars, pricing walls, audio players, WebGL/Three.js, marquees, scroll-jacked frame sequences, and any fourth section. Measured visible text at 1440 × 900 is **1,196 characters**; `main` holds **2** sections; there are **0** tables, videos or audio elements. The only prose blocks are the one-sentence hero lede, a one-line caption per accordion panel, and a one-line italic-free description plus three facts inside the plate inspector.

---

## 2. Hero architecture — 4-column horizontal accordion over a 4-plane stack

> One of the sanctioned non-split architectures: **horizontal accordion bands** — not a left-text / right-image split. The 3D stage is the environment; the accordion is the primary navigation.

### 2.1 Desktop geometry (≥ 901 px; measured at 1440 × 900)

- `.hero`: `height: clamp(760px, 100svh, 950px)` → **900 px** at 900 vh; `overflow: hidden`.
- `.stage`: absolutely fills the hero, `perspective: 1200px`, `overflow: hidden`; `.stage__scene` is `preserve-3d` and rotates by `--rx / --ry`.
- **L1 photo plane** — `inset: 0`, `hero-hamburg.jpg` (`1700 × 956`, Pexels #30899971) `object-fit: cover; object-position: 50% 46%`; a two-stop graphite veil (`.stage__grade`) carries the dark left column and the fade into the accordion band.
- **L2 atmosphere plane** — a 72 px blueprint grid (zinc lines at 13%, radially masked), one diagonal **Signal Lime beam** (112° gradient at 50% centre), a soft lime glow top-right, two corner registration ticks. No raster assets.
- **L3 editorial copy plane** — `left: clamp(20px, 4vw, 64px)`, `top: clamp(100px, 13vh, 136px)`, `width: min(640px, 54vw)` → measured **664 × 439 at (33, 104)**. Contents: lime pulse-dot kicker `STRUCTURAL ENGINEERING · EST. 2012 · TYNESIDE`; `<h1>` `KESTREL` (Big Shoulders 900, `clamp(84px, 8.6vw, 130px)`, line-height 0.82) over outlined `STRUCTURAL` (Big Shoulders 800, `clamp(38px, 4vw, 60px)`, `-webkit-text-stroke: 1.5px #A3E635`, tracking 0.13em); lime line `Steel, long-span and tall.`; one-sentence lede; two CTAs (`See the six plates ↓` primary lime, `Our practice ↓` ghost); a three-stat strip (`148 Structures · 62,000 t Steel detailed · 14 yrs In practice`).
- **L4 cutout plane** — `right: clamp(26px, 5.2vw, 92px)`, `top: clamp(112px, 15vh, 164px)`, `width: clamp(340px, 37vw, 550px)` → measured **609 × 385 at x = 832** after the `translateZ(150px)` projection. A small mono tag `TRUSS 04 · STEEL FRAME` sits under the cutout.
- **Accordion band** — `.hero__band` absolutely bottom-anchored: `width: min(1420px, calc(100% - 2 × pad-x))`, `bottom: clamp(14px, 2.2vh, 22px)`, height `clamp(292px, 36.5vh, 348px)` → measured **1,356 × 329 at y = 552**, below the copy plane (copy bottom 543).

| Plane | Z transform (source) | Drift on pointer | Scroll drift | Asset |
|---|---|---|---|---|
| **L1 Photo** | `translateZ(-200px) scale(1.2)` | `--mx × −10px`, `--my × −8px` | `--sy × 0.55` | `hero-hamburg.jpg` — Pexels **30899971**, 1700 × 956, 159.2 kB |
| **L2 Atmosphere** | `translateZ(-90px) scale(1.07)` | `--mx × −4px`, `--my × −4px` | — | Pure CSS grid + lime beam + glow + ticks |
| **L3 Copy** | `translateZ(44px)` | `--mx × 5px`, `--my × 4px` | — | Live DOM text + 2 CTAs + 3 stats |
| **L4 Cutout** | `translateZ(150px)` | `--mx × 16px`, `--my × 11px` | `--sy × 1.6` | `truss-cutout.webp` — 860 × 544, 118.4 kB transparent WebP |

### 2.2 Parallax engine (verified live)

- `pointermove` on the whole hero (only when `matchMedia('(pointer: fine)')` matches) normalises the cursor to `nx, ny ∈ [−1, 1]` and rAF-throttles three CSS custom properties on `.hero`: `--mx`, `--my`, `--ry = nx × 3.2°`, `--rx = −ny × 2.6°`. `pointerleave` zeroes them.
- `scroll` (passive, rAF-throttled) computes the hero's viewport progress `p = (innerHeight − rect.top) / (rect.height + innerHeight)` and sets `--sy = (p − 0.5) × −30px`.
- `.stage__scene` consumes `rotateX(var(--rx)) rotateY(var(--ry))`; each plane multiplies the same variables by its own depth factor — the planes separate visibly when the pointer moves (verified: photo, cutout and scene transforms all change between two pointer positions, and reset on leave), and the photo/cutout shift again on scroll.
- **Mobile/tablet layout** keeps the 4 planes and their pointer/scroll drift (`translateZ(-120px) scale(1.14)` etc. with `perspective: 1000px`), so a desktop-width window narrowed under 900 px still shows the full parallax.
- **Reduced motion**: `useReducedMotion()` flips `data-parallax="reduced"`, skips every listener, pins `--mx/--my/--rx/--ry/--sy` to zero and CSS forces `.stage__scene, .stage__plane { transform: none !important }` (computed transforms read `none`). The pulse dot stops (`animation: none`) and every transition shortens to `0.001 ms`.

### 2.3 The 4-column interactive horizontal accordion

**Desktop (≥ 901 px)**

- Row layout: `display: flex; gap: 10px; height: clamp(292px, 36.5vh, 348px)`.
- Column sizing: collapsed `flex: 0.001 1 84px`; active `flex-grow: 4.2`; `transition: flex-grow 0.4s cubic-bezier(0.22, 1, 0.36, 1)`. Measured active/collapsed widths at 1440 px: **`[1073, 84, 84, 84]` → `[84, 1073, 84, 84]` → `[84, 84, 1073, 84]` → `[84, 84, 84, 1073]`**.
- **Collapsed spine**: the whole card is a `<button class="acc__tab">` with `aria-expanded` and `aria-controls`; inside it a lime mono index (top), a vertical **Big Shoulders 700 23 px** title (`writing-mode: vertical-rl; rotate(180deg)` so it reads bottom-to-top like a steel spine) and a `+` at the foot. The dimmed photo sits behind a darker veil.
- **Hover on a collapsed spine** (all numeric deltas recorded in the verification JSON): vertical title colour `rgba(241,245,249,.86) → rgb(163,230,53)`; lime edge bar opacity `0 → 1`; lime `.acc__glow` overlay opacity `0 → 1`; `+` turns lime and rotates 90°.
- **Active card**: the tab shrinks to a **44 × 44 px index chip** in the top-left corner (lime number, 1 px lime border), the photo lifts to scale 1 behind a lighter veil, a giant outlined ghost numeral (`01`–`04`, Big Shoulders 900, lime hairline stroke) sits top-right, and the panel (`role="region"`, `aria-hidden` toggled) shows in the lower-left: lime mono kicker (`01 / LONG-SPAN · ARCH & TRUSS`), Big Shoulders 800 title (`BRIDGES`, `clamp(32px, 3.2vw, 46px)`), one-line caption, a mono meta line (`21 SPANS · LONGEST 168 M`) and the underlined `Inspect plate ↗` button that opens the mapped plate.
- **Inactive panels** are `visibility: hidden; opacity: 0; pointer-events: none` and their links get `tabIndex={-1}` — nothing behind the open card is focusable or clickable.
- **Keyboard**: `ArrowLeft / ArrowRight / ArrowUp / ArrowDown` step to the previous/next column, `Home` / `End` jump to first/last; focus follows the newly active tab on the next frame.
- **ARIA**: the group is `role="group" aria-label="Practice disciplines"`; every tab points at its panel id; every panel is `role="region" aria-label="Bridges — Long-span · Arch & truss"`.

**Mobile / tablet (≤ 900 px)**

- The accordion turns vertical: `flex-direction: column; gap: 8px`; rows are **62 px** collapsed and **326 px** (334 px above 560) active with a `height 0.4s` transition — measured `[326, 62, 62, 62]` … at 390 × 844.
- Collapsed rows become a horizontal strip: lime index + horizontal Big Shoulders title + `+` on the right, with the photo dimmed behind the veil. Active rows keep the 40 × 40 index chip and overlay the caption at the bottom.
- The stat strip is hidden at ≤ 560 px; nothing expands into a wall of pills. Tap targets are 62 px tall rows and full-width plates.

**Content model (`src/data/site.js`)**

| No | Discipline | Kicker | Caption | Meta | Photo (Pexels) | Inspect → Plate |
|---|---|---|---|---|---|---|
| 01 | **Bridges** | Long-span · Arch & truss | Steel arches, trusses and moveable spans, engineered to hold their line over moving water. | 21 spans · longest 168 m | #6081354 | 01 Meridian Crossing |
| 02 | **Towers** | Frames · Braced & composite | High-rise steel frames detailed for wind, sway and an eight-day floor cycle. | 14 towers · tallest 132 m | #10837295 | 03 Eiger Spire |
| 03 | **Public Halls** | Roof trusses · Clear-span | Clear-span truss roofs for stations, markets and civic halls. | 17 halls · widest 54 m | #7819214 | 04 Quayside Hall |
| 04 | **Industry** | Gantries · Heavy steel | Gantry cranes, quay frames and heavy industrial structures built for load. | 9 yards · heaviest 65 t | #41525460 | 05 Kestrel Yard |

---

## 3. Palette — Steel Graphite & Signal Lime (never cream / bone / terracotta)

**60 / 30 / 10 system.** Verified live via computed styles: `body`, `html` and `.hero` backgrounds are `rgb(10, 13, 16)`; `.btn--primary` is `rgb(163, 230, 53)` with `rgb(10, 13, 16)` text; `.stage__word` is `rgb(241, 245, 249)`; `.acc__meta` is `rgb(148, 163, 184)`; the outlined word strokes at `rgb(163, 230, 53)`; the plates kicker is `rgb(163, 230, 53)`; every sampled surface has `blue ≥ red` (cool, never warm).

| Token | Hex | Role | Share |
|---|---|---|---|
| `--void` **Graphite Void** | `#0A0D10` | Page, hero, plates canvas | 60% |
| `--surface` / `--surface-2` | `#0E1216` / `#141A20` | Dialog panels, inputs, drawer depth | within 60% |
| `--ice` **Ice Steel** | `#F1F5F9` | Headlines, titles, body text, active nav | 30% |
| `--zinc` **Cool Zinc** | `#94A3B8` | Kickers, meta, place lines, footer | secondary |
| `--lime` **Signal Lime** | `#A3E635` | Primary CTA, outlined word, index numbers, edge bar, plate kickers, hover states | 10% |
| `--lime-2` | `#BEF264` | Reserved light-lime token | — |

Signals are lime; structure is graphite and ice. Lime never fills a surface larger than a button or a chip — it draws the eye along the data path (tick → number → CTA → active plate).

---

## 4. Typography — four self-hosted WOFF2 faces, zero Google Fonts

Built by `kestrel-v2-work/build_fonts.py` into `src/fonts.css` as **data-URI `@font-face` rules** (131.8 kB total; raw WOFF2 97.8 kB). Verified live: `document.fonts.check` passes for all three families, `performance` shows **0** font-file requests and **0** external font links (the only cross-origin requests on `csb.app` are CodeSandbox's own host scripts, filtered from the check).

| Family | Source | Weights | Used for |
|---|---|---|---|
| **Big Shoulders Display** | Google Fonts Latin WOFF2 (34.6 kB), SIL OFL 1.1 | variable **100–900** | Wordmark, `KESTREL`, outlined `STRUCTURAL`, accordion titles & spines, ghost numerals, plate titles, dialog titles, fact values, footer name |
| **Archivo** | Local `archivo-var.woff2`, SIL OFL 1.1 | variable **100–900** | Body copy, lede, navigation, links, buttons, captions, form fields |
| **DM Mono** | `dmmono-400.woff2` / `dmmono-500.woff2`, SIL OFL 1.1 | 400 / 500 | Kickers, indices, meta rows, plate numbers, fact labels, footer lines, form labels |

**Zero-CLS font loading:** `src/main.jsx` waits for `document.fonts.load()` on all four faces (Big Shoulders 900, Archivo 700, DM Mono 500 **and** 400 — the 400 face was the hidden culprit behind a 0.002 layout shift on the stat labels) with a 1.5 s safety timeout before mounting React. The first paint already uses final font metrics, so the layout-shift observer records **0.000** in every session. The earlier font-swap shift (sources: `site-nav`, `acc__vert`, `acc__ghost`, `btn--ghost`, `stat`) is gone.

---

## 5. The `rembg` steel truss cutout — provenance, hole audit & decontamination

- **Source photograph:** Pexels **#33679104** — *"Modern Steel Bridge Structure Against Blue Sky"* by **Leon Hellegers** (6000 × 3794, `&fm=jpg`, fetched at w=1700, HTTP 200, 210,741 bytes) — white steel columns and diagonal truss members against saturated blue sky.
- **Model:** `rembg` `isnet-general-use` (`U2NET_HOME=/workspace/.rembg/models`), no post-process mask, run at 1500 px in `kestrel-v2-work/cut.py`.
- **Raw pass:** 1500 × 949 RGBA. 40 enclosed pockets already read as transparent, but sky-coloured fringe pixels and soft alpha lingered on the edges.
- **Clean pass in `cut.py`:**
  1. Sky detector `(b > r + 18) & (b ≥ g + 4) & max > 90` + an object mask from `alpha > 0.55` (3 × 3 closing).
  2. Every enclosed pocket that does not touch the border is treated as negative space and **punched to alpha 0** (49 pockets, 370,809 px at 1500 px) — a truss has no glazing, so every enclosed gap is sky by definition.
  3. Alpha ramp tightened (`(a − 0.18) / (0.86 − 0.18)`), pocket halo pixels that were sky-tinted or below 50% alpha cleared too.
  4. **Defringe:** every semi-transparent edge pixel within 6 px of solid steel takes its RGB from the nearest fully solid pixel (`scipy.ndimage.distance_transform_edt(return_indices=True)`); any remaining sky-blue edge pixel is desaturated 65% toward grey. This removes the blue halo that otherwise ghosts over lime backgrounds.
  5. Stray dust below 0.08% of frame area dropped; 0.6 px feather with the pocket cores re-punched to exact zero.
  6. **Grade:** +6% contrast / +10 brightness, cool steel tint (R × 0.96, G × 0.985, B × 1.03), 28% desaturation of leftover blue.
  7. Cropped to bounding box + 10 px, resized to **860 × 544**, exported `src/assets/truss-cutout.webp` (WEBP q88 method 6) — **118.4 kB (121,280 bytes)**.
- **Final alpha audit (re-verified in the browser with canvas `getImageData` on the live page):**

| Metric | Value |
|---|---|
| Dimensions | **860 × 544** |
| Fully transparent pixels (`alpha < 24`) | **48.23%** |
| Opaque steel pixels (`alpha > 230`) | **44.25%** |
| Enclosed transparent pockets ≥ 20 px | **41**, totalling 124,964 px |
| Largest pocket | 10,819 px, centroid (200, 226) — mean alpha **0.21 / 255** |
| Sampled hole centres (200, 226) · (438, 187) · (311, 345) · (604, 374) | alpha **0 · 0 · 0 · 0** |
| Solid steel core (0, 404) | alpha **255** |
| Outer corners (0, 0) · (859, 0) · (859, 543) | alpha **0 · 0 · 0** |

Audit previews kept in `kestrel-v2-work/photos/cuts/`: `prev-graphite.jpg` (cutout on Graphite Void), `prev-lime.jpg` (cutout on Signal Lime checker — checker pattern shows cleanly through every truss gap), `zoom-pocket.jpg` (1:1 on lime at the largest pocket), `clean-holes.json`, `raw-holes.json`.

---

## 6. The six structural plates + `<dialog>` inspector

**Grid:** 3 × 2 at desktop (`grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 12px`, cards `aspect-ratio: 4 / 5`, radius 16 px, `1 px rgba(241,245,249,.12)` hairline). 2 columns at ≤ 980 px (3 rows), 1 column at ≤ 560 px with `aspect-ratio: 16 / 11` (6 rows). Verified row counts: **2 / 3 / 6** at desktop / landscape / mobile.

**Plate card:** a single full-card `<button aria-label="Inspect plate 0X — Title">` containing the photo (`object-position` per plate), a bottom gradient veil, a hover-revealed 40 px arrow disc (always visible on `hover: none` devices) and a three-line meta block: mono kicker (`01 · BRIDGE · STEEL ARCH`), Big Shoulders 800 title (`MERIDIAN CROSSING`, `clamp(26px, 2.35vw, 34px)`), Archivo place · year (`North Shields · 2024`).

**Hover delta (measured live, desktop 1440):** photo scale `1.02 → 1.07` (Δ ≥ 0.03), card border `rgba(241,245,249,0.12) → rgba(163,230,53,0.52)`, arrow disc opacity `0 → 1` with lime fill, title colour ice → lime, veil opacity `1 → 0.7`, card lifts `−3 px`.

| No | Title | Kicker | Place · Year | One-line description | Facts | Pexels |
|---|---|---|---|---|---|---|
| 01 | **Meridian Crossing** | Bridge · Steel arch | North Shields · 2024 | A 168-metre tied arch carried over the river on two temporary piers. | Main span 168 m · Steel 4,200 t · Opened 2024 | #33530499 |
| 02 | **Harrow Point** | Bridge · Riveted truss | Wear Valley · 2022 | Refurbishment of a 1908 riveted truss — 1,240 members surveyed and re-plated. | Length 96 m · Members 1,240 · Re-plated 2022 | #14998257 |
| 03 | **Eiger Spire** | Tower · Composite frame | Leeds · 2025 | A 28-storey steel frame erected on an eight-day floor cycle. | Storeys 28 · Steel 6,800 t · Cycle 8 days | #32577705 |
| 04 | **Quayside Hall** | Civic · Roof truss | Newcastle · 2023 | A 54-metre clear-span truss roof over a public market hall. | Clear span 54 m · Roof steel 340 t · Bays 18 | #34025858 |
| 05 | **Kestrel Yard** | Industry · Gantry | Port of Shields · 2021 | Four ship-to-shore gantries braced into a new quay deck. | Gantries 4 · Quay rail 420 m · Lift 65 t | #34024846 |
| 06 | **Lumen Frame** | Envelope · Diagrid | Newcastle · 2026 | A white steel diagrid weathered around a 34-storey glass tower. | Height 132 m · Diagrid nodes 1,120 · Completed 2026 | #12799247 |

*All studio names, projects, figures and copy are fictional sample content for this template; the photographs are real licence-free Pexels stock and do not depict the named fictional projects.*

**Plate inspector (`<dialog data-testid="plate-dialog">`, `src/components/PlateDialog.jsx`)**

- Opens with `showModal()` → real top layer, `:modal`, `html { overflow: hidden }`, and `html:has(dialog[open]) .stage__scene { transform-style: flat }` (compositor guard that flattens the 3D stage behind the dialog).
- Layout: `width: min(1140px, 92vw)`; inner grid `1.32fr / 0.8fr` — full-bleed photo left (with a floating `01 / 06` stamp), info panel right: lime counter `01 / 06`, 38 px close button (×), kicker line (`Bridge · Steel arch · North Shields · 2024`), Big Shoulders 800 title, one-line description, three facts (`dt` label over `dd` Big Shoulders value), and a bottom nav row: `← Prev`, six dot buttons (`is-on` dot widens to 22 × 6 px lime), `Next →`.
- **Interactions verified on live:** 6/6 plates open with correct title, counter, 3 facts and loaded photo; Next → `02 / 06`, Prev → `01 / 06`, `ArrowRight` / `ArrowLeft` step, dot 5 → `06 / 06 Lumen Frame`, Next wraps `06 → 01`, Prev wraps `01 → 06`, dot 0 returns; `Escape` closes; clicking the backdrop closes; every close returns focus to the exact trigger (plate card); initial focus lands inside the dialog.
- **Mobile ≤ 760 px:** single column, photo `36svh` (max 300 px) on top, info below, dialog `94vw`, max-height `90svh` with internal scroll. Short landscape (≤ 480 px tall): side-by-side again at `min(760px, 94vw)`.

---

## 7. Project-brief dialog (`src/components/BriefDialog.jsx`)

- Single compact form: **Your name**, **Email**, **Scope** (native select: Bridges / Towers / Public halls / Industry / Not sure yet), **The brief in a line or two** (textarea), lime **Send the brief** button and a mono note `WE REPLY WITHIN TWO WORKING DAYS.`
- **Validation (verified live):** empty submit shows both inline errors (`Please add your name.` / `Please add a valid email address.`), sets `aria-invalid="true"` + `aria-describedby`, keeps the dialog open, and moves focus to the name field. Filling the name clears only that error and focuses the email field on the next submit. `not-an-email` is rejected; a valid name + `muse@example.com` switches to the success panel (`BRIEF RECEIVED, MUSE.` … with a lime check disc).
- **Honest copy:** the success panel carries `Demo form — nothing was sent. Email hello@kestrelstructural.studio.` — no fake submission.
- **Write another** resets fields, errors and focus; **Close**, ×, Escape and backdrop all close and reset state; focus returns to the opener on desktop.
- Anchored with `top: clamp(14px, 9vh, 84px)` (how it is positioned on `showModal()`), so growing error text or swapping to the success panel never re-centres the dialog — this removed the only remaining layout shift (0.0265) and brought CLS to **0.000** on mobile.

---

## 8. Header, drawer, footer

- **Header** — fixed 72 px (64 px ≤ 900), transparent gradient at the top; `is-scrolled` (scrollY > 18) swaps to a solid `rgba(10,13,16,.92)` bar with a hairline bottom border. Brand mark → back to `#top`. Links `Practice` / `Plates` scroll to `#practice` (the accordion) and `#plates` with `scroll-margin-top: 84px / 80px`; hover turns links lime and slides a 2 px lime underline (`::after scaleX 0 → 1`). CTA `Start a project` opens the brief dialog.
- **Drawer (≤ 900 px):** the burger (`aria-expanded`, `aria-controls`, hover lime border/bg) opens a right-hand 340 px drawer (`role="dialog" aria-modal="true"`, `is-locked` on `<html>`); first link receives focus; `Escape`, scrim click, × or resizing to ≥ 901 px close it and return focus to the burger. `Practice` and `Plates` links close the drawer, then smooth-scroll (verified landing within 40 px of target); the drawer CTA closes the drawer and opens the brief dialog. Two 34 px Big Shoulders links (`PRACTICE / 01`, `PLATES / 02`) + one CTA — no pill list.
- **Footer** — `background: #07090B`, hairline top, **exactly two** mono `<p>` lines, centred:
  1. `KESTREL STRUCTURAL — Steel & Lime Engineering Studio · Newcastle upon Tyne`
  2. `hello@kestrelstructural.studio · © 2026 Kestrel Structural · Photography via Pexels`
  Desktop footer height 85 px; mobile 68 px — the city suffix and credit suffix hide at ≤ 560 px so both lines stay single visual lines (measured line heights 18 px and 13 px, no clipping, `scrollWidth ≤ clientWidth`). The email is a real `mailto:` link with a lime hover.

---

## 9. Real photography manifest (Pexels `&fm=jpg`, all verified)

Every URL was fetched at build time with `?auto=compress&cs=tinysrgb&w=…&fm=jpg` (pinned to JPEG because Pexels otherwise serves AVIF to Chromium), all **12 returned HTTP 200 `image/jpeg`** (`kestrel-v2-work/photos/final/download-log.json`), were colour-graded locally (desaturate 10–18%, contrast +4–6%, brightness 0.92–0.95) in `build_assets.py` and inlined as data URIs. Live verification confirms **12 / 12** `<img>` elements are `complete && naturalWidth > 0`; no `images.pexels.com` request happens at runtime.

| Role | File in `src/assets/photos/` | Pexels # | Photographer | Delivered size | Size on disk | Use |
|---|---|---|---|---|---|---|
| Hero L1 | `hero-hamburg.jpg` | **30899971** | Wolfgang Weiser | 1700 × 956 | 159.2 kB | Modern steel arch bridge, Hamburg — stage photo plane |
| Accordion 01 | `acc-bridges.jpg` | **6081354** | Petar Avramoski | 1000 × 1250 | 155.6 kB | Steel truss walkway looking up — Bridges |
| Accordion 02 | `acc-towers.jpg` | **10837295** | Jimmy Liao | 1000 × 1250 | 136.3 kB | Worker on steel beams, tower behind — Towers |
| Accordion 03 | `acc-halls.jpg` | **7819214** | fatih ozkan | 1000 × 1334 | 151.0 kB | Glazed atrium steel truss ceiling — Public Halls |
| Accordion 04 | `acc-industry.jpg` | **41525460** | Wolfgang Weiser | 1200 × 675 | 150.1 kB | Container terminal gantry cranes — Industry |
| Plate 01 | `plate-meridian.jpg` | **33530499** | Việt Anh Nguyễn | 1300 × 866 | 137.1 kB | Twin steel arch bridges — Meridian Crossing |
| Plate 02 | `plate-harrow.jpg` | **14998257** | Nino Sanger | 1000 × 1500 | 197.5 kB | Riveted steel truss lattice — Harrow Point |
| Plate 03 | `plate-eiger.jpg` | **32577705** | Sergio Fdez | 1000 × 1500 | 221.0 kB | Steel frame under construction — Eiger Spire |
| Plate 04 | `plate-oldenburg.jpg` | **34025858** | Andre | 1300 × 732 | 171.1 kB | Curved steel truss roof — Quayside Hall |
| Plate 05 | `plate-yard.jpg` | **34024846** | Georg Wietschorke | 1300 × 866 | 146.4 kB | Ship-to-shore gantry cranes — Kestrel Yard |
| Plate 06 | `plate-lumen.jpg` | **12799247** | Magda Ehlers | 1000 × 1608 | 195.7 kB | White steel diagrid facade — Lumen Frame |
| Cutout source | `truss-cutout.webp` | **33679104** | Leon Hellegers | 860 × 544 (cut) | 118.4 kB | `rembg` steel truss — hero L4 |

**Totals:** photos **1,821.0 kB** → base64 **2,428.0 kB**; cutout 118.4 kB → ~161.7 kB base64; fonts 131.8 kB CSS → built `dist/` = **2.9 MB** (3 text files: `index.html` 1.55 kB, `assets/style-CcSMuTRA.css` 165.04 kB, `assets/index-BcZG69Im.js` 2,816.31 kB / 2,034.17 kB gzip).

---

## 10. Architecture & file tree

```
templates/kestrel-structural-v2/
├── index.html                    # title, meta, inline SVG favicon (lime truss mark), #root
├── package.json                  # react 18.3.1 · react-dom 18.3.1 · vite 5.4.21 · plugin-react 4.7
├── vite.config.js                # base './', cssCodeSplit false, assetsInlineLimit 4 MB (text-only dist)
├── sandbox.config.json           # {"template": "static"} — CodeSandbox Define API static deploy
├── README.md
├── dist/                         # built output (index.html + assets/index-*.js + assets/style-*.css)
└── src/
    ├── main.jsx                  # font-gated render (zero CLS), CSS imports
    ├── App.jsx                   # state: plateIndex, briefOpen; focus-restore logic; layout
    ├── fonts.css                 # 131.8 kB — four WOFF2 faces as data URIs (built by build_fonts.py)
    ├── hooks/useReducedMotion.js # live prefers-reduced-motion flag
    ├── data/site.js              # PHOTOS, CUTOUT, IMAGES, PRACTICE[4], PLATES[6]
    ├── assets/
    │   ├── truss-cutout.webp     # 860 × 544 rembg truss, alpha-audited (118.4 kB)
    │   └── photos/               # 11 graded JPEGs (hero + 4 accordion + 6 plates)
    ├── components/
    │   ├── Header.jsx            # fixed bar, underline links, burger, drawer (focus, Esc, scrim, resize)
    │   ├── HeroAccordion.jsx     # 4-plane stage, parallax vars, accordion, keyboard, cutout
    │   ├── PlatesSection.jsx     # section head + 6 plate buttons (lazy images)
    │   ├── PlateDialog.jsx       # native <dialog> inspector (prev/next/keys/dots/wrap)
    │   ├── BriefDialog.jsx       # native <dialog> form (validation, success, demo note)
    │   ├── Footer.jsx            # two-line studio footer
    │   └── Icons.jsx             # Mark, ArrowDown/Right/Left/UpRight, Close (inline SVG)
    └── styles/
        ├── base.css              # tokens, reset, buttons, skip link, reduced-motion rules
        ├── header.css            # fixed header, nav link underline, burger, drawer
        ├── hero.css              # stage planes, copy, cutout, accordion, mobile stack (875 lines)
        ├── plates.css            # section head, 3 × 2 grid, plate hover, responsive columns
        ├── dialog.css            # plate inspector + brief form, mobile & short-landscape layouts
        └── footer.css            # two-line footer
```

**Working files outside the template:** `kestrel-v2-work/` (photo candidates & contact sheets, `download_hi.py`, `build_assets.py`, `build_fonts.py`, `cut.py`, cutout previews & audits, `fonts/`) and `kestrel-v2-verify/` (`verify.mjs`, `deploy.py`, `serve.mjs`, `runv.sh`, `look.mjs`, `live-shot2.mjs`, `stitch.py`, `shots/`). Nothing was written to `templates/kestrel-structural-frames/` or `scheduled-actions/`.

---

## 11. Verification — 656 / 656 checks on the live URL

Harness: `kestrel-v2-verify/verify.mjs`, driven by `runv.sh` (starts a local static server for local runs or targets `URL=https://8q3shn.csb.app/` for live runs) and captured in `kestrel-v2-verify/shots/live-*.json` + `shots/live-summary.json`.

**Result on https://8q3shn.csb.app/ (CodeSandbox preview gate passed in every session):**

| Config | Passed | Failed | CLS | Horizontal overflow | App errors | Bad asset requests | Hover-delta groups | Images |
|---|---|---|---|---|---|---|---|---|
| `desktop` 1440 × 900 | **160** | 0 | **0.000** | **0 px** | 0 | 0 | 7 | 12 / 12 |
| `mobile` 390 × 844 | **168** | 0 | **0.000** | **0 px** | 0 | 0 | 7 | 12 / 12 |
| `landscape` 844 × 390 | **167** | 0 | **0.000** | **0 px** | 0 | 0 | 7 | 12 / 12 |
| `desktop-reduced` 1440 × 900, `prefers-reduced-motion` | **161** | 0 | **0.000** | **0 px** | 0 | 0 | 7 | 12 / 12 |
| **TOTAL** | **656** | **0** | **0.000** | **0 px** | **0** | **0** | 28 runs | 12 / 12 |

**What each config asserts (identical check IDs across configs):**

1. **Document & fonts** — title, `lang="en"`, `theme-color #0A0D10`, viewport, description, three font families loaded, 0 font-file network requests, 0 Google Fonts / Fontshare links, 0 external app resources (CodeSandbox host scripts excluded), 1 stylesheet, 1 `<h1>`, 0 tables / audio / video.
2. **Palette** — computed Void / Lime / Ice / Zinc tokens on body, html, hero, primary button, title, meta, outlined stroke and kicker; every surface cool (`b ≥ r`).
3. **Overflow** — five scroll stops (0 / 22 / 48 / 74 / 100%) — `scrollWidth − clientWidth = 0` for document and body.
4. **Layout & lean** — fixed header, brand visible, nav vs burger visibility by width, 4 planes, 4 accordion items, single active/expanded, `aria-controls → region` wiring, group label, h1 visible, CTA hrefs, stats count & rule (hidden ≤ 560 px), hero desktop height 760–960 / mobile stack, horizontal active column > 3× collapsed (or vertical active row > 3×), copy/band non-overlap, hidden panels inert, active panel visible, 2 main sections, visible text < 1,500 chars.
5. **Footer** — exactly 2 lines, both content checks, `mailto:` href, visible, compact height, mobile 2-visual-lines (`lineHeight ≤ 22`, no clipping).
6. **Parallax & reduced motion** — pointer vars change and reset on leave; scene, photo and cutout transforms all change between two pointer positions; scroll changes `--sy` and the photo transform. Under reduced motion: `data-parallax="reduced"`, `data-reduced="true"`, vars pinned at zero, scene & photo transforms computed `none`, dot animation `none`, transitions `1e-06s`, content visible, pointer + scroll change nothing, and the accordion still switches.
7. **Cutout alpha (in-browser canvas)** — 860 × 544, 4 hole centres alpha 0, solid core 255, 3 outer corners 0, transparent 40–56% (48.23), opaque 36–52% (44.25).
8. **Accordion** — for each of the 4 tabs: click switches active + `aria-expanded`, others collapse, panel title/kicker/ghost numeral/aria-hidden match, panel visibility + opacity → 1, link tabIndex 0, measured active width/height; keyboard `Home`, `ArrowRight`, `ArrowLeft`, `End` move active and focus; each `Inspect plate` link opens its mapped plate and closes cleanly.
9. **Hover deltas (7 groups / config)** — collapsed accordion spine (title colour, edge opacity, glow opacity); active `Inspect plate` link colour; primary CTA background; ghost CTA colour + border; nav link colour + `::after` transform (desktop) / burger border + background (narrow); plate card (image scale Δ ≥ 0.03, border, arrow opacity 0 → >0.9, title colour); footer email link colour + underline border. Every before/after pair is stored in `shots/live-*.json → hoverDeltas`.
10. **Plates** — heading + kicker, count 6, exact titles, numbered kickers, aria labels, grid rows 2 / 3 / 6 by width, note; stepwise scroll loads all **12 / 12** images; cutout natural width 860.
11. **Plate dialog** — all 6 open modal (`:modal`, focus inside, aria-label), correct title/counter/3 facts/loaded image, `html` overflow hidden, close button returns focus to its trigger; stage flatten guard (`transform-style: flat`); Next, Prev, `ArrowRight`, `ArrowLeft`, dot 5, wrap forward `06 → 01`, wrap backward `01 → 06`, dot 0; Escape closes + focus restore; backdrop click closes + focus restore.
12. **Nav / drawer** — desktop: both header anchors land within 40 px of target. Narrow: drawer opens (`aria-expanded`, `is-locked`, focus inside, role/modal, 2 links, panel width ≤ 345 px inside viewport), Escape / scrim / × close all return focus to the burger, `Practice` and `Plates` links close and land within 40 px, drawer CTA opens the brief dialog, resizing to 1200 px auto-closes the drawer.
13. **Brief dialog** — opens modal with focus inside, 4 fields + 5 scope options, scroll lock; empty submit → two inline errors + aria-invalid + focus on name; name-only submit clears name error and focuses email; bad email rejected; valid submit → success panel with first name + demo note + mailto; `Write another` resets; Escape, backdrop and × close (and focus returns to `nav-brief` on desktop).
14. **Zero CLS & clean console** — aggregated `layout-shift` observer across every session: **0.000**; `appErrors` 0; failed/4xx `/assets/` requests 0.

**Harness design note — why sessions.** Software-rendered headless Chromium in this 4 GB container kills its renderer unpredictably when a long-lived 1440 × 900 page accumulates heavy layer work, and other parallel builds occasionally starve the process table. `verify.mjs` therefore runs **eight short-lived page sessions per config** — `main`, `stage`, `accordion`, `acclinks`, `plates`, `platedialog`, `nav`, `brief` — each on a fresh browser with up to 4 attempts, and merges the checks, CLS and errors afterwards. On the final live runs every session passed on **attempt 1** in all four configs (`shots/progress.log` records timestamps).

**Rendering-budget fixes that also made the page sturdier on real hardware:**

- CSS `filter` on large images (`saturate/contrast/brightness`) and `drop-shadow` on the large cutout were removed from the hero/accordion/plate layers and replaced with baked Python grades + gradient veils; `mix-blend-mode: screen` on the lime beam became a plain alpha gradient; `backdrop-filter` blur was removed from the dialog backdrops, header, drawer scrim, plate arrow and active tab chip (solid tints instead).
- Accordion transitions were shortened to **0.4 s** (flex-grow desktop / height mobile) so all layout movement finishes inside Chrome's 500 ms "recent input" window — the tail of the older 0.62 s animation had been registering as CLS (0.00106 + 0.00056 × 3 per click).
- `.acc__img` carries **no transition**: animating a large image during the flex-grow layout animation was the single biggest renderer-crash trigger at 1440 × 900. Hover feedback moved to the cheap `.acc__glow` opacity layer.
- React mounts only after the four WOFF2 faces resolve → first paint has final metrics (font-swap CLS removed).
- The brief dialog is top-anchored so form ↔ success ↔ error height changes cannot shift it.

---

## 12. Cross-profession remix guide (keep the structure, swap the world)

| Piece | Where | Swap |
|---|---|---|
| Studio name, tagline, copy | `src/components/HeroAccordion.jsx`, `Header.jsx`, `Footer.jsx`, `index.html` | Rewrite the `KESTREL / STRUCTURAL` lockup, `Steel, long-span and tall.`, lede, stats and the two footer lines |
| Palette | `src/styles/base.css` `:root` tokens (`--void`, `--lime`, `--ice`, `--zinc`) | Change four hex values; every surface, hover and dialog follows. Keep the 60/30/10 split and stay out of cream/terracotta unless the brief asks for it |
| Four disciplines | `PRACTICE` in `src/data/site.js` | Replace `title / kicker / line / meta / img / pos / plate` — the accordion, keyboard and ARIA adapt automatically |
| Six plates | `PLATES` in `src/data/site.js` | Title, kicker, place, year, one-line description, three `[label, value]` facts, image import and `object-position` |
| Cutout | `src/assets/truss-cutout.webp` + `cut.py` | Point `cut.py` at any new source photo; the hole-punch + defringe pass is generic for lattice, cable and product shots |
| Photography | `kestrel-v2-work/download_hi.py` → `build_assets.py` | Swap Pexels IDs/widths; keep `&fm=jpg`; grades are per-photo in `JOBS` |
| Fonts | `src/fonts.css` via `build_fonts.py` | Drop new WOFF2 files into `kestrel-v2-work/fonts/` and list them in `SRC`; update `fontsReady` in `main.jsx` |

Professions that fit without layout changes: architecture studios (glass/steel exteriors), civil/geotechnical contractors (replace bridges with earthworks plates), marine/port engineering (gantries as the hero), urban infrastructure funds, industrial design & fabrication shops, lighting/façade specialists.

---

## 13. Running it

```bash
cd templates/kestrel-structural-v2
npm install          # react, react-dom, vite, @vitejs/plugin-react
npm run dev          # local dev server
npm run build        # → dist/  (index.html + one JS + one CSS, all photos/cutout/fonts inlined)
npm run preview
```

**Deploy (CodeSandbox Define API, text-only static sandbox):**

```bash
python3 kestrel-v2-verify/deploy.py --dry   # lists the 4 files and char counts
python3 kestrel-v2-verify/deploy.py         # POSTs {files:{...}} to codesandbox.io/api/v1/sandboxes/define?json=1
```

The Define API stores text only; `vite.config.js` raises `assetsInlineLimit` to 4 MB so every JPEG/WebP becomes a data URI inside `assets/index-*.js`, and `fonts.css` already inlines the WOFF2 faces. `sandbox.config.json` is added by `deploy.py` as `{"template":"static"}`. Sandboxes are create-only without an account: any rebuild needs a new deploy and a new `sandbox_id`.

**Re-run verification against the live URL:**

```bash
cd kestrel-v2-verify
URL="https://8q3shn.csb.app/" OUT_PREFIX=live ONLY=desktop TRIES=1 ./runv.sh verify.mjs    # repeat ONLY=mobile, landscape, desktop-reduced
python3 stitch.py    # after live-shot2.mjs → downloads/kestrel-structural-v2-{live,plates}.png
```

---

## 14. What changed from v1 (`templates/kestrel-structural-frames/`, untouched)

| | v1 — Kestrel Structural · KESTREL · 72 | v2 — Kestrel Structural · Steel & Lime (this folder) |
|---|---|---|
| Core idea | 72-frame AI-video time-lapse scrubbed on a pinned canvas over 420 vh, then a full studio site | Lean, visual-first studio page: 4-plane photo stage + 4-column interactive accordion hero |
| Palette | Asphalt Charcoal `#0E1116`, Blueprint Concrete `#F3F5F8`, Crane Amber `#F97316`, Structural Cyan `#38BDF8` | Graphite Void `#0A0D10`, Signal Lime `#A3E635`, Ice Steel `#F1F5F9`, Cool Zinc `#94A3B8` |
| Type | Archivo Black · Space Grotesk · IBM Plex Mono | Big Shoulders Display (variable) · Archivo (variable) · DM Mono |
| Photography | 72 generated/processed WebP frames + stock | 12 real Pexels photographs (`&fm=jpg`), graded locally, plus a `rembg` transparent truss cutout |
| Sections | Scroll-scrubbed chapters, systems ledger, compare seam, load lab, 12 flip cards, ticker, bid dialog, opt-in Web Audio | 2 sections (hero accordion + 6 plates) + 2 native dialogs + 2-line footer, 1,196 visible characters |
| Motion budget | Canvas scrubbing, scroll-jacking, audio synth | Pointer/scroll CSS-var parallax (4 planes), flex/height accordion, hover overlays — all skipped or zeroed under `prefers-reduced-motion` |
| Files | 8 components, framesInline + 72 frame assets, `public/frames/` | 7 components, 1 data file, 11 photos + 1 cutout, 6 stylesheets (3,463 lines total) |
| Build output | Multi-chunk with separate frames chunk (3.58 MB JSON) | Single JS 2.82 MB (2.03 MB gzip) + 165 kB CSS → 4 text files, 2.98 M chars |
| Live URL | `https://w99gds.csb.app/` (kept live) | `https://8q3shn.csb.app/` |

Nothing in `templates/kestrel-structural-frames/` was modified.

---

## 15. Search keywords & typo aliases (typo-tolerant index block)

**Primary keywords:** Kestrel Structural v2, Steel & Lime Engineering Studio, steel and lime, graphite void, signal lime, Tyneside structural engineer, Newcastle structural engineering studio, bridge engineering portfolio, structural steel design, long-span bridge, steel arch bridge, riveted truss, steel truss cutout, rembg cutout, bridge girder cutout, transparent truss PNG/WebP, 4-column horizontal accordion hero, interactive horizontal accordion, 4-plane parallax stage, real-photo 3D parallax, React 18 Vite 5.4 portfolio template, lean visual-first template, native dialog inspector, structural engineering plates, six structural plates, Pexels steel photography, self-hosted WOFF2 fonts, zero Google Fonts, CodeSandbox static deploy, CLS zero, reduced motion, Playwright verified, hover delta, eight non-split hero architectures, horizontal accordion bands.

**Common misspellings & typo aliases (all resolve here):** kestrel structral, kestral structural, kestrel structual, kestral structual, kestril structural, kestrel structurral, kestral engeneering, kestrel enginering, kestrel enginering studio, kestrel steel & lime, kestrel steal and lime, kestrel steal & lime, kestrel steel and lime studio, kestral steel and lime, kestrel structurals, kestrelstructurals, kestrel-v2, kestrel v2, kestrel structural v2, kestrel structural 2, kestrel structral v2, kestrel structural frames v2, kestral frames v2, steel and lime engineering, steel lime engineering, steel & lime eng studio, structrual engineering, structual engineering, structural enginering, structur enginering, stuctural engineering, stuctural steel, brige engineering, bridge enginering, brige truss, trussel bridge, trus bridge, girdar cutout, trus cutout, transperant truss, transparent trus webp, rembg truss, remove background steel bridge, accordian hero, accordin hero, accordion hero template, horisontal accordion, horizontal accordian, 4 collumn accordion, 4 column accordian, interactive accordian, parralax stage, paralax hero, 4 plane parallax, 4 plane parralax, parralax photo stage, react vite portfolio, react 18 vite 5.4, react 18.3 vite 5.4.21, codesandbox define api template, csb.app portfolio, static csb deploy, single page engineering portfolio, lean portfolio template, visual first portfolio, visual-first engineering template, zero inf bloat, zero info bloat, minimal studio footer, two line footer, native dialog portfolio, html dialog inspector, plate inspector dialog, brief dialog form, project brief demo form, prefers reduced motion template, zero cls template, 0px overflow template, playwright verification, hover delta check, pexels &fm=jpg, pexels steel bridge photo, pexels 30899971, pexels 33679104, pexels 6081354, pexels 10837295, pexels 7819214, pexels 41525460, pexels 33530499, pexels 14998257, pexels 32577705, pexels 34025858, pexels 34024846, pexels 12799247, big shoulders display, archivo variable, dm mono, industrial typography template, engineering studio portfolio, bridge studio website, civil engineering portfolio template, structural consultancy website, steel contractor website template, girder lattice cutout, truss lattice transparent, wireframe-free engineering site, dark graphite lime website, cool grey lime accent, signal lime #A3E635, graphite void #0A0D10, ice steel #F1F5F9, cool zinc #94A3B8.

**Related folders in this workspace:** `templates/cinder-press-v2/` (violet/gunmetal, same v2 lean pattern), `templates/halcyon-lab-v2/` (amber-gold/obsidian), `templates/maren-holt-v2/`, `templates/solenne-atelier-v2/`, `templates/vespera-atelier-v2/` — sibling v2 redesigns; `templates/kestrel-structural-frames/` is the untouched v1.
