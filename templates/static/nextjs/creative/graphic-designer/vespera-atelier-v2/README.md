# Vespera Atelier v2 — Electric Teal & Deep Slate Monolith

A lean, visual-first single-page portfolio for a fictional sculptural atelier in Trieste making monoliths in ceramic, glass and cast stone. Built fresh as a v2 redesign of the early-December `templates/vespera-atelier/` folder (which stays untouched), in **Next.js 15.5.31 App Router with static export**, React 19.1.1 and plain CSS — no Tailwind, no UI library, no animation library, no runtime CDN fonts.

- **Live:** https://6lp23t.csb.app/
- **Editor:** https://codesandbox.io/s/6lp23t (sandbox id `6lp23t`, CodeSandbox Define API, static template)
- **Source:** `templates/vespera-atelier-v2/`
- **Live screenshots:** `downloads/vespera-atelier-v2-live.png` (1440×2615 full page) and `downloads/vespera-atelier-v2-plates.png` (1440×1606 selected-works section), both captured from the live `csb.app` URL.
- **Verification:** **438/438 local Playwright checks passed** across `1440×900`, `390×844`, `844×390` and `prefers-reduced-motion` (`110 + 109 + 110 + 109`) — **0 horizontal overflow**, **0 application errors**, **CLS = 0.0000** (initial → after full scroll), Hover-Delta passing on 7 controls, **20/20 unique in-page Pexels photographs loaded** in Chromium, and **44/44 production URLs returned HTTP 200 JPEG** (20 unique photo IDs + 1 cut-out source).
- **Live verification:** see §6 for the live `6lp23t.csb.app` results.

> CodeSandbox sandboxes are create-only. Only `6lp23t` should be shared; any earlier test sandbox is superseded.

---

## 1. What changed from v1 (the old `vespera-atelier/`)

The old folder is a four-page static HTML site from early December: a rangefinder workshop in Trieste, Carbon Obsidian / Electric Violet / Acid Lime palette, Switzer & Commit Mono fonts, a curtain-wipe hero, SVG camera cut-outs, MTF heat maps and a multi-step commission form. It is left **completely untouched** so older master zips and live links are unaffected.

v2 is a brand-new build in `templates/vespera-atelier-v2/` — the same Trieste atelier, re-founded as a sculptural monolith studio:

| | v1 (`templates/vespera-atelier/`) | v2 (`templates/vespera-atelier-v2/`) |
| --- | --- | --- |
| Stack | 4 × static HTML, vanilla JS | Next.js 15.5.31 App Router static export, React 19.1.1 |
| Pages | 4 (home, optics, lab, commission) | 1 lean page: hero → 6 plates → 2-line footer |
| Agent / subject | Rangefinder workshop | Sculptural atelier — monoliths in ceramic, glass & cast stone |
| Palette | Carbon Obsidian `#0D1117` / Electric Violet `#8B5CF6` / Acid Lime `#A3E635` | **Deep Slate `#060D10` / Electric Teal `#14B8A6` / Glacier White `#F0FDFA` / Cool Ash `#94A3B8`** |
| Hero | Curtain-wipe optical blueprint over SVG camera | **Centered floating monolith** over a **4-plane real-photo 3D parallax stage** — brutalist concrete backdrop, ribbed glass-block portal, giant VESPERA wordmark, `rembg` ceramic monolith cut-out |
| Foreground | Hand-drawn SVG rangefinder | **`rembg` (isnet-general-use) sculptural ceramic monolith** photographic cut-out, inner oval opening punched cleanly transparent |
| Work | 16 SVG optics, heat maps, ASCII DoF plots | **6 crisp visual-first plates** in an asymmetric editorial mosaic + clean native `<dialog>` inspection |
| Type | Switzer / Commit Mono | **Big Shoulders Display** (display) / **Manrope** (body) / **IBM Plex Mono** (labels) — all self-hosted WOFF2 data URIs |
| Copy | Spec sheets, lab data, 3-step form | Zero info bloat: one-line tagline, one-line plate briefs, 1–2 sentence notes |

---

## 2. Design system

### Palette — 60 / 30 / 10, strictly cool

| Role | Token | Hex | Share | Used for |
| --- | --- | --- | --- | --- |
| Dominant | `--ink` Deep Slate | `#060D10` | 60% | Page ground, work section, footer, hero base |
| Raised neutral | `--ink-2` / `--ink-3` | `#0A161B` / `#0E2027` | — | Plate frames, dialog panel, glass portal base |
| Secondary | `--ash` Cool Ash | `#94A3B8` | 30% | Lede, body copy, kickers, labels, metadata, hairlines |
| Secondary highlight | `--glacier` Glacier White | `#F0FDFA` | — | VESPERA wordmark, work heading, plate names, dialog titles |
| Accent | `--teal` Electric Teal | `#14B8A6` | 10% | CTA fill, “Atelier”, plate hover border, active thumb, focus ring, cue |
| Accent bright / deep | `--teal-bright` / `--teal-deep` | `#2DD4BF` / `#0D9488` | — | Brand seal gradient, reserved states |
| Dim neutral | `--ash-dim` | `#64748B` | — | Micro-labels, helper copy, secondary metadata |
| Ink on teal | `--teal-ink` | `#04120F` | — | Text on Electric Teal fills |
| Hairline | `--line` / `--line-strong` / `--teal-line` | `rgba(148,163,184,.18)` / `.38` / `rgba(20,184,166,.34)` | — | Borders, dividers, frame outlines, portal ring |

**No warm cream, bone, espresso or terracotta anywhere.** Every neutral leans blue-teal. The hero backdrop is duotoned to deep teal (`grayscale(1)` + a `#0f4b52 → #051318` `mix-blend-mode: color` layer), the glass portal is pushed teal with `sepia + hue-rotate(118deg)`, and the six plate photographs are cool-graded in CSS (`saturate(.6) contrast(1.08) brightness(.84) hue-rotate(-6deg)`, lifting to `.78 / .94 / scale(1.055)` on hover).

### Typography — self-hosted, zero external font requests

All four faces are inlined as **WOFF2 base64 data URIs** in `app/fonts.css` (120,439 bytes) — no Google Fonts / Fontshare / Typekit request at any point:

- **Big Shoulders Display** variable `wght 100–900` (SIL OFL 1.1) — the giant centered `VESPERA` wordmark, work heading, plate names, dialog titles, footer wordmark.
- **Manrope** variable `wght 200–800` (SIL OFL 1.1) — lede, body, captions, dialog copy, bar values.
- **IBM Plex Mono** 400 / 500 (SIL OFL 1.1) — kickers, indices, counters, metadata, buttons, footer line 2.

Type scale highlights: hero wordmark `clamp(7.4rem, 24.5vw, 23rem)` at `line-height .78` (measured 1098 × 275 px at 1440×900); mobile wordmark `clamp(5rem, 27vw, 11rem)`; landscape `clamp(4rem, 17.5vw, 8.6rem)`; work heading `clamp(2.7rem, 5.8vw, 5.3rem)`; plate names `clamp(1.5rem, 2.2vw, 2rem)`; mono labels 7.5–10.5 px with `.16–.28em` tracking.

**Font-load gate for Zero-CLS:** an inline script in `layout.js` adds `fonts-loading` to `<html>` before first paint; `globals.css` hides `body` while that class is present, and the script removes it on `document.fonts.ready` (1.2 s safety timeout). First paint therefore always uses the inlined faces and no text re-flows — measured CLS dropped from 0.0956 to **0.0000**.

---

## 3. Hero — centered floating monolith over a 4-plane real-photo 3D parallax stage

The hero is a single continuous stage (`height: clamp(680px, 100svh, 960px)` on desktop) built from four depth planes plus a blueprint hairline layer. The composition is **centered, not split**: a full-bleed photograph behind, a luminous glass portal in the middle, the enormous VESPERA wordmark across the stage, and the ceramic monolith floating in front of the wordmark.

| Plane | Selector | z-index | Content | Motion (CSS vars `--px`, `--py`, `--sy`) |
| --- | --- | --- | --- | --- |
| **L1 far** | `.hero__back` | 1 | Real Pexels `#17501617` brutalist ribbed concrete facade with staircase (Darya Sannikova), `object-fit: cover`, duotone teal | `translate3d(-18px·px − 24px·sy, -12px·py, 0) scale(1.1)` |
| *(decor)* | `.hero__grid` | 3 | Blueprint hairline grid (96 px), center teal hairline, vertical `L1 — L4 · MONOLITH` axis label | `translate3d(6px·px, 4px·py, 0)` |
| **L2 mid** | `.hero__portal` | 4 | Real Pexels `#5512664` ribbed glass-block panel (zhmkhv) in an arched stele: `aspect-ratio 400/640`, `border-radius 999px 999px 6px 6px`, teal hairline + soft teal glow | `translate3d(-50% + 11px·px, 8px·py − 26px·sy, 0)` |
| **L3 front** | `.hero__type` | 20 | Kicker (`Vespera Atelier — Trieste, Italy`), giant `VESPERA` (Glacier White → Ash gradient clipped text), `ATELIER` sub with teal rules, one-line lede, `View the works` CTA, `Commission a piece` ghost mailto CTA | `translate3d(-8px·px, -5px·py, 0)` |
| **L4 nearest** | `.hero__mono` | 30 | Transparent `rembg` ceramic monolith cut-out (440 × 1023 WebP data URI), floating in front of the wordmark | `translate3d(-50% + 30px·px + 12px·sy, 17px·py − 34px·sy, 0)`; inner `.hero__mono-float` idles ±7–8 px over 7.5 s; `.hero__mono-glow` breathes 0.72→1 over 6.5 s |

Additional hero furniture:

- **Bottom editorial bar** (`.hero__bar`, z 40, 56 px) — three cells: `Atelier — Trieste, Italy — est. 2016`, `Practice — Ceramic · Glass · Cast stone`, and the `Selected works — 06 ↓` cue; blurred deep-slate gradient with a 1 px top hairline.
- **Header** — teal monolith seal + `VESPERA / Atelier · Trieste` brand, `Works` and `Inquire` nav links.
- **Pointer & scroll loop** — one `requestAnimationFrame` loop reads pointer position over the hero (`--px`, `--py` in −0.5…0.5) and scroll depth (`--sy` in 0…1), eases with a 0.1 lerp, and writes CSS custom properties plus `data-px/py/sy` attributes (used by the verification harness). When idle it drifts on a slow sine/cosine so touch devices still feel depth.
- **Measured desktop geometry (1440×900):** backdrop `0,0 1440×900`; portal `x 502→941, y 91→793` (439×702); monolith `x 618→827, y 177→663` (209×486); wordmark `x 170→1268, y 189→464`; lede `y 682→733`; CTAs `y 761→805`; bar `y 844→900`. Monolith clears the lede by 19 px and is horizontally centered (±0.5 px) in front of the wordmark.
- **Responsive hero:**
  - `> 980px` — absolute 4-plane stage described above.
  - `≤ 980px` (`390×844` measured) — stacked composition in the same stage: portal `69,98 253×405`, monolith `113,178 167×388` (centred, overlapping the wordmark’s lower edge), wordmark `31,111 327×82`, lede `23,607 343×62`, actions `y 679→716`, bar `y 786→844`. Hero height `max(100svh, 760px)`.
  - `(orientation: landscape) and (max-height: 560px) and (min-width: 640px)` (`844×390` measured) — single-viewport stage exactly 390 px tall: title `208,50 427×107`, portal `325,34 195×312`, monolith `358,19 131×304`, CTAs stacked on the right `681,158 140×74`, lede hidden, bar 40 px.
- **Reduced motion** — the hook `useReducedMotion()` sets `.hero.is-reduced` / `data-reduced="1"`; the rAF loop never starts; the CSS `prefers-reduced-motion` block zeroes every parallax transform and idle animation while keeping portal/monolith horizontal centring (`translateX(-50%)`). All controls and dialog interaction remain fully functional; measured 0 running animations.

### Monolith cut-out (`public/vespera-monolith-cut.webp` → `app/cutout.js`)

- **Source:** Pexels photo **`#28486231`** “Abstract Ceramic Sculpture in Soft Lighting” by **Onur Kaya** (Pexels licence), 4160 × 5200 original.
- **Processed locally** with **`rembg` 2.0.92** (`new_session('isnet-general-use')`, `post_process_mask=True`) at 1600 × 2000; silhouette bounding box `(547, 592)–(1047, 1776)` = 500 × 1184.
- **Inner negative space punched transparent:** the sculpture has a pale oval opening in its upper centre. `rembg` left the background visible through that opening opaque, so `vespera2-work/build_cutout.py` flood-fills the connected bright, low-saturation region inside the window `x 748–806, y 996–1114` (luminance > 125, saturation < 62), expands it 2 px (`MaxFilter(5)`), feathers it (`GaussianBlur(1.3)`), and multiplies the image alpha by `1 − mask`. **2,779 pixels** were made transparent; sample hole pixel `(775, 1055)` went from alpha 255 to **0**.
- Cropped with an 8 px pad, LANCZOS-resized to **440 × 1023**, encoded WebP q88 method 6 at **60,424 bytes**.
- Because CodeSandbox’s static Define API stores text only, the WebP is embedded as a `data:image/webp;base64,…` URI in `app/cutout.js` (81,023 bytes JS module). `public/vespera-monolith-cut.webp` is kept as the editable master asset and copied to `out/`, but is not referenced at runtime.
- **In-browser canvas alpha probe on the live page:**
  - inner opening centre `(201, 402)` → alpha **0** (cleanly transparent)
  - ceramic body left `(140, 402)` → alpha **255**; lower body `(200, 700)` → **255** (opaque)
  - outer corner `(20, 20)` → alpha **0**
  - probe window `(160, 330, 85×150)` across the opening: **13.4% transparent / 84.1% opaque** (the rest is the antialiased inner rim and shadowed lip).

---

## 4. Selected works — 6 visual-first plates + `<dialog>` inspection

Each plate is a semantic `<button aria-haspopup="dialog" aria-controls="plate-dialog">` wrapping a fixed-aspect frame (cover photograph, veil gradient, `01` number pill, hover `Inspect ↗` pill) and a caption line (uppercase Big Shoulders name + mono programme · place · year). Hover/focus lifts the image `scale(1.055)`, switches the frame border to Electric Teal with a soft glow, reveals the Inspect pill, shifts the title 4 px and brightens the metadata.

| Plate | Title | Programme · Place · Year | Shape | Views (Pexels IDs) | 1-line brief |
| --- | --- | --- | --- | --- | --- |
| 01 | **Marea** | Cast-glass monolith · Venice · 2026 | tall 4:5 | 15679397, 10558467, 9158960 | A tidal slab of cast glass that holds the lagoon’s light. |
| 02 | **Soglia** | Cast-concrete portal · Trieste · 2025 | wide 16:10 | 1261415, 18331829, 34629972 | A concrete threshold that turns shadow into a room. |
| 03 | **Nodo** | Stoneware monolith · Udine · 2025 | tall 4:5 | 14563977, 28486229, 28486142 | A coiled stoneware form, glazed the colour of the Karst. |
| 04 | **Lastra** | Terrazzo & light · Milan · 2025 | wide 16:10 | 7307217, 7307275, 40212145 | Two white planes and a ring cut straight through the light. |
| 05 | **Velo** | Cast glass & bronze · Ljubljana · 2024 | tall 4:5 | 4258560, 68724, 29833481 | A translucent fin of glass rising through a stairwell of light. |
| 06 | **Cuba** | Travertine & steel · Rome · 2024 | wide 16:10 | 31344071, 37537238, 40535771 | A cubic volume scored by three stair-shadow lines. |

### Asymmetric editorial mosaic

- **Desktop (> 1020 px):** 12-column grid, 3 tall + 3 wide plates, staggered with margins: `01` cols 1–4 row 1 (tall) · `02` cols 5–9 row 1 (wide, offset) · `03` cols 10–12 row 1 (tall, small offset) · `04` cols 1–4 row 2 (wide) · `05` cols 5–8 row 2 (tall) · `06` cols 9–12 row 2 (wide, offset). Measured plates block: 1319 × 1168 px at 1440.
- **Tablet (≤ 1020 px):** 2-column CSS multi-column flow (`column-count: 2`), `break-inside: avoid`; Inspect pills stay visible for touch.
- **Phone (≤ 640 px):** single column; work head stacks; aside becomes a row.
- Caption beneath each frame keeps only the title and one mono meta line; the cover `alt` text is descriptive.

### Native `<dialog>` inspection sheet

- Opens via `showModal()` (true modal, `:modal` verified), locks `html` scroll with `.is-locked`, closes on **Escape** (`cancel` event synced to React state), **× close button** or **backdrop click** (`e.target === dialog`), and returns focus to the exact plate button that opened it (`focus({ preventScroll: true })`).
- **Layout:** two-column sheet on desktop (`min(1060px, 92vw)`; measured 1060 × 559 at 1440×900) — photo frame 649 × 406 (16:10) + three view thumbnails on the left, title / place·year / view caption / brief / 2-sentence note / prev–next nav on the right (409 px). At ≤ 760 px it stacks into a scrollable 4:3 frame + details panel (94vw × 90vh max, measured inside 390×844); in short landscape it locks to 94vh with a flexible photo frame and scrolling side column (verified inside 844×390).
- **Navigation:** `Prev` / `Next` buttons cycle all six plates with wrap-around; `←` / `→` arrow keys do the same while open; switching plates resets the view counter to `01 / 03`; each plate has three thumbnails (`aria-pressed`, active Electric Teal outline) that swap the main 1600 px view and caption. Counters read `view 0n / 03` and `plate 0n / 06`.
- **No heavy specs** — only kicker, title, meta, view caption, one-line brief and one short note.

### Studio footer — exactly 2 lines

1. `Vespera Atelier — Sculptural monoliths in ceramic, glass & cast stone, Trieste, Italy` (Manrope with Big Shoulders wordmark)
2. `studio@vespera-atelier.it · Instagram · © 2026 — VESPERA` (IBM Plex Mono, 9 px; links shift to Electric Teal on hover)

Measured footer height: ~110 px; `.foot__line` count: 2.

---

## 5. Verification — 438/438 local checks

Harness: `vespera2-verify/verify.mjs` (Playwright against Chromium `chromium_headless_shell-1148`). In this container Chromium’s temp files live on the large filesystem (`TMPDIR=/workspace/vespera2-work/tmp` in `vespera2-verify/run.sh`), and `vespera2-verify/retry.sh` retries a run when the shared container PID/thread limit temporarily blocks Chromium launch.

### Local results (`out/` served on 127.0.0.1:4433)

| Mode | Viewport | Local `out/` | Horizontal overflow | App errors | CLS (initial → after scroll) |
| --- | --- | --- | --- | --- | --- |
| Desktop | 1440×900 | **110 / 110** | 0 px | 0 | 0.0000 → 0.0000 |
| Mobile | 390×844 | **109 / 109** | 0 px | 0 | 0.0000 → 0.0000 |
| Landscape | 844×390 | **110 / 110** | 0 px | 0 | 0.0000 → 0.0000 |
| Desktop, `prefers-reduced-motion` | 1440×900 | **109 / 109** | 0 px | 0 | 0.0000 → 0.0000 |

Local console is completely empty. Result files: `vespera2-verify/verify-local-{desktop,mobile,landscape,desktop-reduced}.json`; logs `vespera2-verify/log-local-*.txt`; photo HTTP audit `vespera2-verify/photos-http.json` (`vespera2-work/check_photos.py`).

### Live results (`https://6lp23t.csb.app/`)

See §6.2 — live `csb.app` numbers for the four modes, with raw console count separated from CodeSandbox host noise.

### What the 100+ checks per mode cover

- **Zero-CLS** — `PerformanceObserver({ type: 'layout-shift', buffered: true })` injected before load; CLS measured after 2.4 s settle and again after scrolling the full page. All **0.0000**; the font-load gate (§2) removed the 0.0956 font-swap shift.
- **Hover-Delta (7 controls, all pass)** — computed-style signatures on element + descendants captured at rest and under the pointer (480 ms settle):
  - nav `Works` link: `color rgb(148,163,184) → rgb(240,253,250)` (+ underline scaleX)
  - hero CTA: `background rgb(20,184,166) → rgb(240,253,250)`, `color rgb(4,18,15) → rgb(6,13,16)`, `transform none → matrix(1,0,0,1,0,-2)`, box-shadow
  - plate 01 button: frame `border-color rgba(148,163,184,.18) → rgb(20,184,166)` (+ image scale, Inspect pill opacity, title shift/color)
  - footer email link: `color rgb(148,163,184) → rgb(20,184,166)`
  - dialog close: `background rgba(6,13,16,.74) → rgb(20,184,166)`, border + color
  - dialog Next: `transform none → translateY(-1px)`, background → teal, color → dark
  - dialog thumbnail: `transform none → translateY(-2px)`, border → ash; active state teal outline
- **Hero** — title `VESPERA` + `ATELIER`, aria-label, kicker, one-line lede, `#work` CTA, mailto CTA, 4 planes + grid present with z-order `1 < 4 < 20 < 30`, backdrop photograph loaded (`images.pexels.com` + `&fm=jpg`), portal photograph loaded, cut-out data URI 440 × 1023, bottom bar content, CTA unobstructed (`elementFromPoint` inside CTA), plus geometry per mode (centered portal + monolith, monolith overlapping the wordmark, monolith clearing the lede, title span, bar at base; mobile stack fits; landscape single-viewport fit with right-hand CTAs and hidden lede).
- **Parallax** — pointer moved to 84% / 26% of hero: `--px` moves from idle ≈ −0.2 to **+0.23** and all four planes change transform (backdrop, portal, type, cut-out); scroll to 30% of viewport: `--sy = 0.300` and backdrop/portal/cut-out shift.
- **Reduced motion** — `data-reduced="1"`, `--px/--py/--sy` stay `0` after pointer & scroll, backdrop/grid/type transforms are `none`, portal + monolith keep only horizontal centring, **0 running animations**, and the full dialog/hover suite still passes.
- **Cut-out alpha** — in-browser canvas probe as listed in §3 (hole centre 0, body 255, corner 0, hole window 13.4% transparent / 84.1% opaque).
- **Plates** — 6 buttons, titles in order (`MAREA → CUBA`), every cover complete with `naturalWidth > 0` and `&fm=jpg`, 3 wide + 3 tall shapes, dialog semantics attributes.
- **Dialog** — full open/state/close cycle for all six plates plus: modal match, scroll lock/unlock, title/kicker/meta/view count/plate index, 3 thumbnails all loaded, thumbnail view switching (all 18 views verified loaded at 1600 px), Next/Prev wrap-around, ArrowRight/ArrowLeft, close via button + Escape + backdrop click (rotating methods across plates), focus return to opener, sheet fully inside viewport each time.
- **Photos** — **20 unique in-page Pexels IDs loaded** in Chromium (2 hero + 18 views); separate Python audit confirmed **44/44 production URLs** (2 hero at 2400/1200, 6 covers at 1100/1400, 18 views at 1600, 18 thumbnails at 420) returned **HTTP 200 `image/jpeg`**; 1 further ID (`28486231`) is the cut-out source processed locally.
- **Footer & fonts** — 2 `.foot__line` rows < 160 px, copy checks, Big Shoulders Display + Manrope + IBM Plex Mono loaded, 0 external font `<link>`s.

---

## 6. Live deployment & live verification

### 6.1 Deployment to CodeSandbox (`vespera2-verify/deploy.py`)

- POSTs a `{ files: { path: { content } } }` map to `https://codesandbox.io/api/v1/sandboxes/define?json=1` with `sandbox.config.json` = `{"template":"static"}`.
- Uploads **19 text files / 1,135,861 chars**: `index.html`, `404.html`, all 16 JS/CSS/JSON/TXT files under `_next/`, and `sandbox.config.json`. Single route, so no App Router `.html` flattening or `next/link` workarounds are needed (navigation is in-page `#work` / `#top` anchors, mailto links and one external Instagram link).
- Binary handling: fonts are WOFF2 data URIs inside the CSS bundle; the monolith cut-out is a WebP data URI inside the page JS chunk; the backdrop, portal and all 18 plate views are remote Pexels URLs pinned with `&fm=jpg`. The deploy script asserts no binary asset reference remains in the text payload.
- Final sandbox: **`6lp23t`** → https://6lp23t.csb.app/ · https://codesandbox.io/s/6lp23t

### 6.2 Live verification results (`https://6lp23t.csb.app/`)

| Mode | Viewport | Live `6lp23t.csb.app` | Horizontal overflow | App errors | CLS (initial → after scroll) |
| --- | --- | --- | --- | --- | --- |
| Desktop | 1440×900 | **110 / 110** | 0 px | 0 | 0.0000 → 0.0000 |
| Mobile | 390×844 | **109 / 109** | 0 px | 0 | 0.0000 → 0.0000 |
| Landscape | 844×390 | **110 / 110** | 0 px | 0 | 0.0000 → 0.0000 |
| Desktop, `prefers-reduced-motion` | 1440×900 | **109 / 109** | 0 px | 0 | 0.0000 → 0.0000 |

**Live total: 438 / 438 checks passed** (same suite as local). Live console raw count is 3 — all CodeSandbox host noise (`400` on `/api/v1/sandboxes/6lp23t/phishing` + its CORS message + `ERR_FAILED`); **0 application errors**. 20/20 unique in-page Pexels photos loaded; cut-out alpha probe identical to local (hole 0, body 255, corner 0).

Result files: `vespera2-verify/verify-live-{desktop,mobile,landscape,desktop-reduced}.json`; logs `vespera2-verify/log-live-*.txt`.

### 6.3 Live screenshots

Captured from the live URL with `vespera2-verify/live-tiles.mjs` (desktop 1440×900 viewport tiles, host “Open Sandbox” iframe suppressed) and stitched with `vespera2-verify/stitch_live.py`:

- `downloads/vespera-atelier-v2-live.png` — 1440 × 2615 full page
- `downloads/vespera-atelier-v2-plates.png` — 1440 × 1606 selected-works section (heading + 6 plates); the two-line footer closes the full-page capture below it

---

## 7. Project structure

```
templates/vespera-atelier-v2/
├── package.json                 next 15.5.31 · react 19.1.1 · react-dom 19.1.1
├── next.config.mjs              output: 'export', trailingSlash: true, images.unoptimized
├── sandbox.config.json          {"template":"static"}
├── README.md
├── public/
│   └── vespera-monolith-cut.webp    editable master cut-out (440×1023, 60,424 B)
├── app/
│   ├── layout.js                metadata, viewport, CSS imports, font-load gate script, skip link, footer
│   ├── page.js                  <Hero /> + <Plates />
│   ├── data.js                  STUDIO, HERO, 6 PROJECTS (single content source)
│   ├── cutout.js                base64 WebP data URI + dimensions (440×1023)
│   ├── fonts.css                @font-face WOFF2 data URIs (Big Shoulders Display, Manrope, IBM Plex Mono)
│   ├── components/
│   │   ├── Hero.jsx             centered 4-plane stage + rAF parallax + header + bottom bar
│   │   ├── Plates.jsx           6 plates + native <dialog> inspection state machine
│   │   ├── SiteFooter.jsx       2-line studio footer
│   │   └── useReducedMotion.js  prefers-reduced-motion hook
│   └── styles/
│       ├── globals.css          tokens, reset, font-load gate, skip link, reduced-motion freeze
│       ├── hero.css             hero planes, glass portal, monolith, parallax, stacked + landscape
│       ├── plates.css           12-column asymmetric mosaic, hover states, tablet/phone
│       ├── dialog.css           native dialog sheet, backdrop, thumbs, viewport-fit variants
│       └── footer.css           two-line footer
└── out/                         Next static export (index.html, 404.html, _next/…)
```

### Build & run

Node v20.18.1 was used (`tools/node-v20.18.1-linux-x64/bin`).

```bash
cd templates/vespera-atelier-v2
npm install          # if node_modules is absent; package.json is self-contained
npm run dev          # http://localhost:3000
npm run build        # writes static export to out/
npx serve out        # or any static server
```

In this workspace `node_modules` is a symlink to the existing Next 15.5.31 install and is excluded from master zips.

Working files kept outside the template: `vespera2-work/` (photo candidates, cut-out pipeline `build_cutout.py`, font download + `build_fonts.py`, `check_photos.py`) and `vespera2-verify/` (Playwright harness `verify.mjs`, `run.sh`, `retry.sh`, `deploy.py`, `live-tiles.mjs`, `stitch_live.py`, result JSONs and logs).

---

## 8. Customising

- **Content (studio name, tagline, plates, places, notes, photo IDs):** edit `app/data.js` only — `STUDIO`, `HERO.backdrop`, `HERO.portal`, `HERO.kicker/title/titleSub/cta/cta2`, and the six entries of `PROJECTS`. The mosaic shapes are driven by `shape: 'wide' | 'tall'` plus the `nth-child` grid rules in `app/styles/plates.css`.
- **Colours:** all tokens live at the top of `app/styles/globals.css` (`--ink`, `--ink-2`, `--ink-3`, `--glacier`, `--ash`, `--ash-dim`, `--teal`, `--teal-bright`, `--teal-deep`, `--teal-ink`, `--line`, `--line-strong`, `--teal-line`). The hero duotone layers are in `hero.css` (`.hero__back::after`, `.hero__portal-img`).
- **Monolith cut-out:** replace `public/vespera-monolith-cut.webp` (keep the 440 : 1023 ratio or update the width/height in `app/cutout.js`), then re-encode it into `app/cutout.js` as a `data:image/webp;base64,…` string for csb deployment. Any `rembg`-style transparent product PNG/WebP works; keep inner negative spaces truly transparent (see `vespera2-work/build_cutout.py` for the hole-punch method).
- **Fonts:** `app/fonts.css` is generated from local WOFF2 files as base64 data URIs (`vespera2-work/build_fonts.py`); swap the `@font-face` blocks or regenerate with the same pattern. No CDN links needed.
- **Copy tone:** keep the lede to one sentence, each plate `brief` to one line and `note` to 1–2 short sentences — the lean layout has room for exactly that.

---

## 9. Photography credits (Pexels licence)

All photographs are from [Pexels](https://www.pexels.com) under the [Pexels licence](https://www.pexels.com/license/) — free for commercial use, attribution not required (credited here for traceability). URL pattern:

`https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={width}&fm=jpg`

`&fm=jpg` is appended to every URL because Pexels otherwise serves AVIF to Chrome, which can fail to paint in headless Chromium. All 44 production URLs returned HTTP 200 `image/jpeg`; every image loaded with `naturalWidth > 0` in Chromium during verification.

| Role | Pexels ID | Photographer (as listed on Pexels) |
| --- | --- | --- |
| Hero backdrop — brutalist ribbed concrete facade | 17501617 | Darya Sannikova |
| Hero portal — ribbed glass-block panel | 5512664 | zhmkhv |
| Plate 01 cover — luminous glass-block field | 15679397 | Lisett Kruusimäe |
| Plate 01 view 2 — blue glass-block reflections | 10558467 | Chris F |
| Plate 01 view 3 — light through stacked glass | 9158960 | Elaine Albuquerque |
| Plate 02 cover — concrete arch sequence, Málaga | 1261415 | Javier Gonzalez |
| Plate 02 view 2 — arched underpass, black and white | 18331829 | Люси Дремалов |
| Plate 02 view 3 — underpass with a single sunbeam | 34629972 | bart graddes |
| Plate 03 cover — dark-glaze ceramic sculpture | 14563977 | Onur Kaya |
| Plate 03 view 2 — tall ceramic monolith, Karst glaze | 28486229 | Onur Kaya |
| Plate 03 view 3 — hollow ceramic study | 28486142 | Onur Kaya |
| Plate 04 cover — white block, ring, block | 7307217 | KATRIN BOLOVTSOVA |
| Plate 04 view 2 — cone, arch and cylinder on marble | 7307275 | KATRIN BOLOVTSOVA |
| Plate 04 view 3 — white oval ring sculpture | 40212145 | trip1 Travel |
| Plate 05 cover — blue/orange glass leaves | 4258560 | Antonio Friedemann |
| Plate 05 view 2 — green glass panels | 68724 | Noah Wilke |
| Plate 05 view 3 — monochrome glass curve | 29833481 | Steve A Johnson |
| Plate 06 cover — diagonal white staircase | 31344071 | Jan van der Wolf |
| Plate 06 view 2 — abstract white staircase | 37537238 | Jan van der Wolf |
| Plate 06 view 3 — concrete staircase in sunlight | 40535771 | Spain Buddy |
| Monolith cut-out source | 28486231 | Onur Kaya |

**Fictional atelier:** Vespera Atelier, its six works, places, years, staff and contact details (`studio@vespera-atelier.it`) are invented for this template. The photographs illustrate them; they are not photographs of the fictional works. The monolith cut-out was produced locally from Pexels `#28486231` with `rembg`; no copyrighted third-party asset was used.

---

## 10. Searchable keyword & typo-alias index

This block is intentionally dense so site search, grep and fuzzy search find this template through typos, abbreviations and intent phrases. (Comma-separated; includes deliberate misspellings.)

**Name & folder:** Vespera Atelier, Vespera Atelier v2, vespera-atelier-v2, vespera atelier 2, vespera v2, vespera atelier redesign, redsign vespera, redesign old vespera, vespera atelier teal, vespera teal monolith, vespera deep slate, vespera monolith, vesperra atelier, vespera atelierr, vespera atalier, vespera attelier, vespera altelier, vespera atelier italy, vespera atelier trieste, vespera atelier venice, vespera sculptural atelier, vespera ceramic, vespera glass, vespera karst, vespera.monolith, ヴェスペラ アトリエ, 维丝佩拉, vespr atelier, vesp atelier, vespera v1 vs v2, vespera monolith studio, trieste sculptural studio, italian monolith atelier.

**Theme & palette:** Electric Teal & Deep Slate, Electric Teal and Deep Slate Monolith, Electric Teal, Deep Slate, Glacier White, Cool Ash, `#060D10`, `#14B8A6`, `#F0FDFA`, `#94A3B8`, teal and slate, teal black palette, cyan teal dark portfolio, dark teal editorial, no warm cream, no bone, no terracotta, cool neutral palette, 60-30-10 palette, 60 30 10 color, near-black teal, dark monolith palette, ceramic glass cast stone, sculptural monolith, monolith portfolio, stoneware monolith, cast-glass monolith, cast-concrete portal, terrazzo and light, travertine and steel, karst glaze, Murano glass, Trieste Italy, Italian design atelier, art gallery portfolio, sculpture studio website.

**Layout & components:** centered floating monolith hero, centered floating monolith, centered monolith hero, floating monolith hero, centered hero (not split), 4-plane parallax, four-plane parallax, 4 plane 3d parallax, real-photo 3d parallax stage, real photo parallax, duotone teal backdrop, brutalist concrete backdrop, glass-block portal, arched glass portal, oversized display typography, giant display wordmark, Big Shoulders Display hero, gradient clipped text, VESPERA wordmark, monolith cutout hero, ceramic monolith cutout, rembg cutout, rembg ceramic, isnet-general-use, inner negative space transparent, transparent hole cutout, png transparency, webp data uri, six plates, 6 work plates, visual-first plates, asymmetric plate mosaic, 12-column editorial mosaic, 3 tall 3 wide plates, plate inspection dialog, native dialog, `<dialog>`, showModal, modal lightbox alternative, thumbnail switcher, prev next wrap, arrow key navigation, Escape close, backdrop click close, focus return, scroll lock, hover delta, zero cls, font load gate, reduced motion, prefers-reduced-motion, minimal footer, two-line footer, 2-line footer.

**Stack & technical:** Next.js 15, Next.js 15.5.31, nextjs 15, Next 15 App Router, App Router static export, output export, static HTML export, React 19, react 19.1.1, plain CSS, vanilla CSS, no tailwind, no ui library, no animation library, self-hosted fonts, self-hosted woff2, zero google fonts, font data uri, base64 woff2, Big Shoulders Display variable font, Manrope variable font, IBM Plex Mono, Big Shoulders Display + Manrope + IBM Plex Mono, CodeSandbox Define API, csb.app, static sandbox, sandbox.config.json, static template, Next.js portfolio template, sculpture portfolio template, ceramic artist portfolio, glass artist portfolio, architecture object portfolio, sculptural object portfolio, monolith studio template, Pexels photography, verified Pexels photography, `&fm=jpg`, photos-http audit, playwright verified template, 1440 900 390 844 844 390 tested, mobile and landscape tested, accessible dialog, keyboard accessible dialog, aria-haspopup dialog, skip link, focus-visible teal, static export deploy codsandbox, deploy nextjs to codesandbox, codesandbox static nextjs.

**Feature & intent phrases:** redesign old template into lean site, v2 redesign template, template redesign teal, lean visual-first portfolio, zero info bloat portfolio, minimal art studio portfolio, dark sculpute portfolio, hero with floating object, hero with cutout object, product cutout hero, real photo hero template, centered object hero, monolith landing page, sculptor portfolio website, ceramic studio landing page, glass workshop website, atelier landing page, luxury gallery portfolio, museum object portfolio, sculptural brand site, parallax cutout site, 3d depth hero css only, pointer parallax hero, scroll parallax hero, no WebGL parallax, courtyard cutout, unsculpted cutout, atomspheric dark hero, cinematic teal hero, editorial art portfolio, typographic hero, oversized wordmark hero, TEXT behind object hero, cutout over typography hero, monolith floating mid stage, plinths and portals, sculputre studio, sculpter portfolio, sculpoture website, monoilth, monolithh, monolith cut-out, parallaxx hero, paralax hero, parallax hero css, teal portfoilo, teall slat portfolio, vespera porfolio, vespera portfoilo, triest atelier.
