# DITHER GATE — Print-meets-Shader Editorial Lab & Interactive Web Studio Portfolio with a Dual-Pass Ordered-Dither ↔ ASCII Split-Portal Three.js Hero (Next.js 15 + React 19)

**Template #164 — DITHER GATE.** A high-contrast graphic-print portfolio for a fictional print-meets-shader editorial lab and interactive web studio. The hero is a **live Three.js r170 dual-pass stage**: an interlocking toroidal knot and faceted monolith are lit and rendered into an offscreen render target, then a full-screen GLSL post shader draws the frame **twice** — as a **4×4 Bayer ordered dither** across the whole screen and as **crisp glyph-cell ASCII** inside rectangular **split portals** that open in hard frames, slide across the frame, cross each other (where two cross, the dither returns — XOR), and cut out. Pointer movement steers the inspection portal, dragging tilts the sculpture, and one segmented pill (`Split / ASCII / Dither`) lets a visitor compare the three looks. Below it, one connected scroll: a **filterable Case Archive of six original projects** with procedural Bayer/ASCII canvas covers and native `<dialog>` colophon sheets, **three expandable Field Notes** on dithering, glyph ramps and print-grid rhythm, and a **validated inquiry form** that returns a `DG-26-####` receipt with a `mailto:` draft and one-tap Copy email.

Direction studied: the Codrops **Dec 22, 2026** discovery *“ASCII shaders: A Three.js study of ASCII and dithered rendering”* (`https://tympanus.net/codrops/discover/ascii-shaders/`, a personal study by Thibaut Lefrançois). Rebuilt from scratch with 100% original brand name, case fiction, copy, palette, math, shader code and assets. Nothing from the reference is reused — not its name, horse, storm, audio-beat camera system, code or assets.

- **Live (csb.app):** https://vx83tf.csb.app/
- **Editor (CodeSandbox):** https://codesandbox.io/s/vx83tf
- **Source:** `templates/dither-gate-portal-nextjs/`
- **Sandbox id:** `vx83tf`
- **Deliverable screenshots (live):** `downloads/dither-gate-live.png` (Split portal) · `downloads/dither-gate-ascii.png` (ASCII mode) · `downloads/dither-gate-work.png` (Case Archive) · `downloads/dither-gate-mobile.png` (390×844)
- **Verification harness:** `dither-gate-verify/` (`verify.mjs`, `metrics.mjs`, `deploy.py`, `deliver-shots.mjs`)

---

## 1. Quick facts

| Field | Value |
| --- | --- |
| Template number | #164 (Dither Gate) |
| Kind | Creative technology / digital publication / editorial lab studio portfolio, single connected vertical scroll (Hero → Case Archive → Field Notes → Contact → Footer) |
| Brand fiction | Dither Gate — an independent print-meets-shader editorial lab and interactive web studio for publishers, galleries and software teams |
| Desk email | `desk@dithergate.example` |
| Inquiry receipt | `DG-26-####` (FNV-1a hash of name, email, type and time, mapped to 1000–9999) |
| Headline | “Every image has two prints.” |
| Stack | Next.js 15.5.31 App Router (`output: 'export'`, `trailingSlash`, `images.unoptimized`), React 19.1.1, Three.js r170 (0.170.0), lucide-react 0.469.0 |
| Build route sizes | `/` **160 kB** (263 kB First Load JS, includes the 181 KB inline fallback WebP); shared JS 103 kB; Three.js r170 is a separate async chunk (~499 kB) loaded only when the stage boots |
| Static output | `out/` — 22 files on disk (21 exported + `sandbox.config.json`; `index.txt` skipped), 1,747,920 chars, **1,786,791-byte** Define API POST body, 1.8 MB on disk |
| Palette | Cool Newsprint Slate `#13161B` ground · Crisp Chalk `#ECEFF3` ink · Signal Acid Green `#3CFF8F` seam & active indicator · Electric Violet `#9B7BFF` dither midtones · `#FF8C8C` error text only |
| Fonts | Self-hosted WOFF2 data URIs: **Archivo** variable (wght 100–900, 34,928 bytes) + **IBM Plex Mono** 400 (14,648 bytes) and 500 (14,904 bytes) → 64,480 raw bytes, `fonts.css` 87,414 chars. Zero Google Fonts / CDN requests from the app |
| Hero engine | `app/lib/ditherStage.js` — Three.js r170 `WebGLRenderer` (preserveDrawingBuffer, DPR capped 1.5) → `WebGLRenderTarget` at 0.5× canvas → full-screen `ShaderMaterial` post pass |
| Dither | 4×4 Bayer thresholds (bit-exact `b2(p*.5)*.25 + b2(p)`), **6 CSS px** square cells, **5 ink levels** (slate → violet-slate → violet → violet-chalk → chalk) |
| ASCII | **9×15 CSS px** glyph cells, 10-rung ramp `' .:-=+*#%@'`, glyph atlas 28×44 px per glyph (280×44, IBM Plex Mono 500 34 px), luminance + neighbour-gradient silhouette edges + dim background dot lattice |
| Portals | Inspection portal **A** (follows pointer, or drifts on a slow Lissajous when the pointer is away; 4 hard-frame unfold steps over 190 ms) + roaming portal **B** (opens in 4 hard frames over 170 ms, holds 2.2–3.5 s while sliding, cuts out in 3 frames over 110 ms, re-spawns after 0.7–1.6 s). **XOR**: inside exactly one portal → ASCII; inside both → dither. Seam = 2.5 CSS px acid green |
| Pointer / touch | Fine pointer: `pointermove` steers portal A (follow 5.2, 16 while dragging); mouse drag tilts the sculpture (tilt target `±1` across 2.8× viewport, rig tilt `y = 0.5·tiltX`, `x = 0.38·tiltY`, eased 5.5). Touch: tap pins the gate to the tap point; `touch-action: pan-y` so page scroll is never blocked |
| Reduced motion | No rAF loop: one static frame at `t = 1.15`, portal A open at a fixed centre (0.50, 0.52), portal B disabled; mode switches and resize redraw instantly |
| WebGL fallback | `.hero.is-fallback`: canvas hidden, 1200×750 WebP still print (`data:image/webp`, 180,962 bytes) shown under the same scrim; toggle hidden; status note; every section + form stays live |
| Verification | **174 checks passed, 0 failed** locally **and 174 / 0 live** on `csb.app` — desktop 103 · mobile 26 · landscape 19 · reduced-motion 15 · WebGL fallback 11 |
| Measured live metrics | CLS **0.0004** desktop · **0** mobile · **0** landscape · **0.0004** reduced · **0.0082** fallback; horizontal overflow **0 px** everywhere; **0** app errors; frame diff **4.97%** / 400 ms (desktop) · **8.32%** (mobile); pointer portal shift **25.69%** pixel diff; drag tilt **24.85%**; Split↔ASCII **32.60%**; ASCII↔Dither **42.95%**; Split↔Dither **19.11%**; reduced-motion frozen diff **0** |

---

## 2. What makes this template distinctive

1. **Two rendering languages, one live frame.** The reference idea — ordered-dither pixels vs glyph ASCII with rectangles switching between them — is rebuilt as a true two-pass WebGL pipeline: a real 3D scene is rendered offscreen, then a single fragment shader decides per pixel (or per cell) which language to speak. Nothing is a pre-baked image or video.
2. **A portal system, not a decoration.** Rectangular gates open in *hard frames* (4 stepped sizes in ~190 ms, so you see the line unfold), hold, drift and cut out; two portals can coexist; where they overlap the base look returns (XOR), producing stepped, print-registration shapes with an acid-green 2.5 px seam. The inspection portal follows the pointer, and on touch devices a tap pins it.
3. **A dither that reads as print.** 6 CSS px cells with an exact 4×4 Bayer matrix and five ink levels mapped from slate through two violet midtones to chalk. The matrix is anchored to the raw device-pixel grid, so the grain is stable and crisp; the slate ground picks up a faint sparse violet speckle like uncoated stock.
4. **An ASCII mode that draws a silhouette.** Each 9×15 px cell samples luminance at its centre and one neighbour in x and y; the brightness jump becomes an *edge* term that bumps the glyph one rung and turns bright rims from chalk to acid green. On top of that, a dim background dot lattice keeps empty regions lively instead of blank.
5. **The sculpture is real geometry.** A trefoil `TorusKnotGeometry(1.16, 0.34, 300, 44, 2, 3)` interlocked with a flat-shaded icosahedral core and a slim orbit ring, lit by four directional lights (white key, violet fill, acid rim, violet back) plus ambient. Drag tilts the whole rig through a separate `tiltGroup`; the base spin continues underneath.
6. **Six procedural cover plates — zero external images.** Every case cover is painted live on a Canvas 2D with the same dither/ASCII vocabulary: Halftone Atlas (ringed specimen disc + ridge field + ASCII gate), Quadrant Courier (four-ink broadsheet with imposing rules and masthead), Ramp Index (8×9 specimen grid of glyph ramps and density dots), Gatefold 04 (dithered portrait split by an ASCII gate that doubles as the fold seam), Nocturne Terminal (dithered moon over ASCII waveform ridges), Signal Field (concentric Chebyshev rings behind two ASCII gates). Mixed native ratios (4/3, 3/4, 5/4, 16/11).
7. **A colophon sheet, not a popup card.** Clicking a case opens a native modal `<dialog>` (right-side 720×900 sheet on desktop, full-screen on mobile, internally scrollable with `overscroll-behavior: contain` and a sticky close button), with Scope, Stack, Outcome, Deliverables, a pull quote, painted cover, and Previous / Next stepping with wrap-around. Enter plays `sheetIn`, exit plays `sheetOut` before the dialog closes, focus returns to the opening card.
8. **Restraint above the fold.** One wordmark + three plain nav links + one segmented pill, one headline, one sentence, one quiet hint, one scroll cue. No uppercase eyebrows, no telemetry, no KPI strips, no floating control cards, no middle dots, arrows or em dashes anywhere in copy.
9. **Motion and feedback everywhere it matters.** Sliding acid toggle thumb (`cubic-bezier(.3,1.25,.4,1)` spring), card hover = cover scale 1.045 + acid border + acid title + “Open colophon” strip reveal, press = cover 0.975, filter remount = staggered `cardIn`, notes = `grid-template-rows` accordion + rotating plus icon, form errors fade in, send button pulses, receipt slides in, Copy email morphs to an `is-copied` pill. Every hover rule lives inside `@media (hover: hover)`.
10. **Graceful without WebGL.** If `webgl`/`webgl2` context creation fails or the context is lost, the stage swaps to a captured still print (1200×750 WebP data URI) and hides the mode toggle — while the header, case archive, dialog, notes and contact form keep working fully.

---

## 3. The split-portal stage (`app/lib/ditherStage.js`, `app/components/HeroStage.jsx`)

### 3.1 Pass 1 — scene → render target

| Item | Value |
| --- | --- |
| Renderer | `THREE.WebGLRenderer({ canvas, antialias: false, alpha: false, depth: true, stencil: false, preserveDrawingBuffer: true, powerPreference: 'high-performance' })`; clear `#13161B`; `outputColorSpace = SRGBColorSpace`; `NoToneMapping`; DPR `min(devicePixelRatio, 1.5)` |
| Camera | `PerspectiveCamera(36, w/h, 0.1, 60)` at `(0, 0, 6.2)` → **4.03 world units visible height** |
| Knot | `TorusKnotGeometry(1.16, 0.34, 300, 44, 2, 3)`, `MeshStandardMaterial({ color: 0xe6ecf4, roughness: 0.36, metalness: 0.06 })`. Outer extent `R·1.5 + tube = 2.08` units |
| Core | `IcosahedronGeometry(0.62, 1)`, `MeshStandardMaterial({ color: 0xb7a8ff, roughness: 0.3, metalness: 0.1, flatShading: true })` |
| Orbit ring | `TorusGeometry(1.96, 0.022, 10, 140)`, `#8f9bb0`, rotated flat and slanted 0.34 rad |
| Lights | Key white 3.0 at (-3.2, 4.2, 5.4) · Fill violet 2.0 at (4.6, -1.6, 3.2) · Rim acid 2.4 at (2.4, 3.4, -4.6) · Back violet 1.6 at (-4.2, -2.6, -3.4) · Ambient `#39415a` 1.0 |
| Animation | `knot.rotation.y = 0.5 + 0.24t`, `x = 0.42 + 0.1·sin(0.21t)`, `z = 0.14·sin(0.13t)`; core counter-rotates (`y = -0.4 - 0.34t`, `x = 0.3 + 0.19t`); ring `z = 0.07t` |
| Rig placement | aspect ≥ 1.25: scale 0.68 (ultra-wide > 1.9: 0.62), pos (0.86, 0.20) / (0.8, 0.1) · 0.9–1.25: scale 0.5, pos (0, 0.4) · portrait: scale `clamp(aspect/1.15, 0.34, 0.44)`, pos (0, 0.56) — keeps the form clear of header and headline |
| Render target | `WebGLRenderTarget` at `0.5 × canvas` (min 320×200), linear filter, depth buffer, no stencil. RT content is linear-light (Three r170 always renders RTs in working colour space) |

### 3.2 Pass 2 — the post shader (`FRAG`)

A 2×2 `PlaneGeometry` + `OrthographicCamera(-1,1,1,-1,0,1)`, `ShaderMaterial` with `depthTest/depthWrite: false`. Colours are passed as raw sRGB vectors (`uBg`, `uChalk`, `uAcid`, `uViolet`) so nothing is double-converted.

```
srgb(c)   = pow(max(c, 0), 0.4545)                 // RT linear -> display sRGB
luma(c)   = dot(c, vec3(0.2126, 0.7152, 0.0722))   // Rec.709

DITHER  (cell = 6.0 * uDpr px, square)
  dp     = floor(gl_FragCoord.xy / cell)
  ld     = clamp((sceneLuma(cellCentre) - 0.05) / 0.9, 0, 0.999)
  q      = floor(ld * 4.0 + bayer4(dp)) / 4.0      // 5 levels
  q=0   -> uBg
  q=.25 -> mix(uBg, uViolet, 0.34)
  q=.5  -> uViolet * 0.84
  q=.75 -> mix(uViolet, uChalk, 0.6)
  q=1   -> uChalk

bayer4(p) = b2(p * 0.5) * 0.25 + b2(p),  b2(p) = fract(floor(p).x*0.5 + floor(p).y^2*0.75)
            (reproduces the classic [[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]] / 16 matrix exactly)

ASCII   (cell = 9 x 15 px * uDpr)
  la     = sceneLuma(cell centre);  lx = sceneLuma(+1 cell x);  ly = sceneLuma(+1 cell y)
  edge   = clamp((|lx - la| + |ly - la|) * 2.2, 0, 1)
  laN    = clamp((la - 0.05) / 0.86, 0, 0.999)
  lev    = clamp(0.105 + laN * 0.78 + edge * 0.5, 0, 0.999)     // 0.105 keeps a dim dot lattice alive
  idx    = floor(lev * 10.0)                                     // ramp ' .:-=+*#%@'
  glyph  = smoothstep(0.3, 0.52, atlasAlpha((idx + fract(px/cell).x) / 10, fract(px/cell).y))
  ink    = mix(uChalk, uAcid, smoothstep(0.6, 0.9, laN * 0.8 + edge * 0.75))
  acol   = mix(uBg, ink * mix(0.44, 1.0, clamp(laN * 2.4 + edge, 0, 1)), glyph)

PORTALS  uPortalA / uPortalB = vec4(cx, cy, halfW, halfH) in uv (y up)
  eA = min(halfW*res.x - |px.x - cx*res.x|, halfH*res.y - |px.y - cy*res.y|)
  inA = halfW*halfH > 0.001 && eA > 0
  Split : asciiOn = (inA != inB);   seam = acid where asciiOn && min(eA, eB) < 2.5 * uDpr px
  ASCII : asciiOn = true
  Dither: asciiOn = false
```

The glyph atlas is generated once at runtime on a 280×44 Canvas 2D: IBM Plex Mono 500 34 px, one glyph per 28×44 cell, drawn white on transparent, uploaded as a `CanvasTexture` (`LinearFilter`, no mipmaps, clamped). `HeroStage` waits for `document.fonts.load('500 34px "IBM Plex Mono"')` (capped at 1.5 s) before creating the stage so the atlas is drawn with the real webfont.

### 3.3 Portal motion (JavaScript state)

- **Portal A (inspection):** target = pointer uv when hovering, otherwise a slow Lissajous `(0.5 + 0.1·sin(0.23t) + 0.03·sin(0.71t), 0.52 + 0.08·sin(0.19t + 1.2))`. Eased with frame-rate-independent `1 − exp(−dt · follow)` (follow 5.2, 16 while dragging) and clamped inside the frame. Half-sizes by aspect: desktop 0.155×0.27 (~446×486 px at 1440×900), square-ish 0.24×0.24, portrait 0.36×0.145 (~281×245 px at 390×844). Expands 8 % while dragging.
- **Open sequence:** 4 hard frames `[0.06, 0.42, 0.74, 1]` of height over 190 ms on first paint (a line that unfolds vertically, width already full).
- **Portal B (roaming):** deterministic LCG (`seed 20261226`): position 0.2–0.8 × 0.26–0.76, half 0.07–0.115 × 0.09–0.175, velocity ±0.016–0.046 × ±0.006–0.02 /s with edge bounce, hold 2.2–3.5 s, open `[0.06, 0.4, 0.72, 1]` over 170 ms, close `[0.55, 0.24, 0]` over 110 ms, idle 0.7–1.6 s. First spawn 1.5 s after start.
- **Telemetry for tests only:** the stage element exposes `data-ready`, `data-mode`, `data-reduced`, `data-portal-x/y`, `data-portal-open`, `data-tilt-x/y`, `data-frames`, `data-roam`, `data-fallback`. These are DOM dataset hooks, not visible UI.
- **Lifecycle:** rAF loop pauses rendering when the stage is offscreen (`IntersectionObserver`, 40 px margin) or `document.hidden`; `ResizeObserver` re-sizes renderer, RT, uniforms and layout; `prefers-reduced-motion` (tracked live via `matchMedia` change) swaps between rAF and single-frame `renderOnce()`.
- **Pointer plumbing:** `window.pointermove` (passive), `canvas.pointerdown` (passive; mouse button 0 starts drag with `setPointerCapture`), `window.pointerup/pointercancel`, `document.pointerleave` clears hover unless a touch tap pinned the gate. Touch never calls `preventDefault`.

### 3.4 WebGL fallback

If `new THREE.WebGLRenderer(...)` throws, or the canvas fires `webglcontextlost`, `HeroStage` catches it, sets `.hero.is-fallback` + `data-fallback="1"`, disposes the stage, hides the canvas and the mode toggle (`Site` sets `webglOk = false`), and renders:

```jsx
<img className="hero-fallback" src={FALLBACK_ART} width="1440" height="900" alt="Still print of the Dither Gate sculpture ..." />
```

`app/lib/fallbackArt.js` holds a 1200×750 WebP (180,962 bytes, quality 80) captured from the real stage canvas with `toDataURL` (the portal framed over the knot), resized with PIL and inlined as a data URI so the static export stays text-only. Build script: `dither-gate-work/make_fallback.py`; capture: `dither-gate-verify/make_fallback.mjs`.

---

## 4. Header, mode pill & scroll flow

- **Header** (`SiteHeader.jsx`): fixed, transparent gradient scrim at the top (`rgba(19,22,27,.72) → 0`), switching to a solid `rgba(19,22,27,.95)` + blur + hairline when `scrollY > 24`. Row: gate-mark SVG + **Dither Gate** wordmark + quiet mono tag `print and shader studio` (hidden < 1080 px) · nav `Work / Notes / Contact` · segmented `role="radiogroup"` with `Split / ASCII / Dither` radios and a sliding acid thumb (`transform: translateX(var(--mode-idx) * 100%)`, 0.42 s spring). Arrow keys move selection and roving focus; the checkbox state is `aria-checked`; `:active` scale 0.96. Under 760 px the header wraps to two rows with the toggle spanning the full width (all buttons ≥ 44 px).
- **Scroll-spy:** `Site.jsx` computes the active section on scroll (`top <= headerBottom + 140`, last section wins at the page bottom) and marks the nav link with `aria-current="location"` → acid underline `::after` scaleX 1.
- **Hero** (`HeroStage.jsx`): `100svh` (min 600 px; 360 px in short landscape), canvas absolute inset 0, scrim gradients top/bottom, headline `clamp(46px, 5.7vw, 88px)` Archivo 800 with tight −0.038em tracking, one-sentence lede, pointer hint (fine pointer: “Drag to tilt the form. Move to steer the gate.” / coarse: “Tap the stage to move the gate.”), and a `Case archive` link with a lucide `ArrowDown`.
- **Anchor navigation:** `html { scroll-behavior: smooth; scroll-padding-top: 86px }`, sections carry `scroll-margin-top` (122 px on mobile for the two-row header). Clicking `Case archive` lands the Case Archive heading below the fixed header with the hash updated.

---

## 5. Case Archive & procedural covers

### 5.1 The six cases (`app/lib/content.js`)

| # | Code | Name | Type | Year | Card line | Cover ratio / span |
| --- | --- | --- | --- | --- | --- | --- |
| 1 | DG-01 | **Halftone Atlas** | Shaders | 2026 | A museum collection rendered as living four-by-four Bayer print. | 4/3 · 7 cols |
| 2 | DG-02 | **Quadrant Courier** | Print | 2025 | A quarterly broadsheet that sets its photographs in ordered dots. | 3/4 · 5 cols |
| 3 | DG-03 | **Ramp Index** | Shaders | 2026 | Sixty-four glyph ramps tested against live video for an art school. | 5/4 · 5 cols |
| 4 | DG-04 | **Gatefold 04** | Print | 2025 | A box-set catalogue where every portrait is halftoned to newsprint. | 4/3 · 7 cols |
| 5 | DG-05 | **Nocturne Terminal** | Web | 2024 | An interactive annual report for an independent record label. | 16/11 · 6 cols |
| 6 | DG-06 | **Signal Field** | Web | 2026 | A browser instrument that gates dither and ASCII with one rectangle. | 4/3 · 6 cols |

Each case carries: `code`, `name`, `type`, `year`, `line`, `art` key, `ratio`, `span`, `blurb`, `scope`, `stack`, `outcome`, 4–5 `deliverables`, and a fictional pull quote with attribution. Grid: 12 columns with asymmetric spans (7/5, 5/7, 6/6) and desktop offsets on items 2, 4 and 6 (`margin-top` 64 / 56 / 28 px); ≤ 1020 px collapses to 2 columns, ≤ 680 px to 1 column. Filters `All / Shaders / Print / Web` are `aria-pressed` pills with an `aria-live` count (`2 projects`, `6 projects`); the grid is re-keyed on filter change so cards replay a 0.5 s staggered `cardIn` (55 ms per card).

### 5.2 Cover painter (`app/lib/coverArt.js`)

Deterministic Canvas 2D painters, ~11×15 px glyph cells and 8 px dither cells, repainted once `document.fonts.ready` resolves so canvas type uses Archivo / IBM Plex Mono:

| Key | Native size | Composition |
| --- | --- | --- |
| `atlas` | 960×720 | Sky gradient, ringed specimen disc (centre 0.46, radius 0.255) with lift highlight, three ridge silhouettes, an ASCII gate (x .07–.48, y .12–.62) slicing through the disc and ridge, corner ticks, plate label |
| `quadrant` | 720×960 | Four inked quadrants with radial lift, heavy 3 px cross rules + 16 px gutters, 800-weight `QUADRANT` masthead, acid `COURIER 04`, three rows of glyph bars as footer band |
| `ramp` | 900×720 | Top ruler ticks, 8×9 grid of glyph-ramp strips with per-cell density dots (bright cells acid), reference ramp `' . : - = + * # % @'` along the bottom, acid rule |
| `gatefold` | 960×720 | Dithered portrait (head, neck, shoulders, rim light) straddling x = 0.5; right page is an ASCII gate whose left border doubles as the gatefold seam |
| `nocturne` | 960×660 | Dithered twilight sky with a cratered moon; lower half is four ASCII sine ridges, horizon rule, acid tick |
| `signal` | 960×720 | Chebyshev-distance concentric rings as dither, one large ASCII gate (x .32–.68) and one small gate (top left), corner ticks |

### 5.3 Colophon `<dialog>`

`CaseDialog.jsx` keeps the `<dialog>` in the tree closed; the `index` prop triggers `showModal()`, scroll lock (`html.modal-open` + `--sbw` scrollbar compensation), scroll reset and focus on the close button. Contents: kicker (`Shaders, 2026`), close button (`X`, 44 px, rotates 90° on hover), painted cover at the case's native ratio, title, blurb, `Scope`, `Stack`, `Outcome`, `Deliverables` list, quote block, and a two-column `Previous / Next` nav naming the neighbouring cases. Steps wrap around (`Signal Field → Halftone Atlas → Quadrant Courier`), reset `scrollTop`, and are reachable at the bottom of the sheet. `Escape` (cancel), backdrop click and the close button all run `beginClose()`: `.is-closing` plays `sheetOut` (0.26 s; instant under reduced motion), then `dialog.close()`, unlock, `onClosed()` → parent clears `activeIndex` and refocuses the card that opened it.

---

## 6. Field Notes

Three expandable essays (`NOTES` in `content.js`), each with a one-sentence lede, three paragraphs and one printed figure:

1. **Ordered dithering, briefly** — why a fixed 16-value threshold matrix beats random noise, how the 5 ink levels are chosen, why the grain survives newsprint and risograph. Figure: the 4×4 Bayer matrix rendered as 16 numbered tiles tinted by their threshold (00 08 02 10 on the first row).
2. **Choosing a glyph ramp** — what a ramp is, why weight matters at 9×15 px, and the two silhouette tricks (rung bump + acid rim). Figure: the ten-rung ramp `' .:-=+*#%@'` as weighted cells.
3. **Print-grid rhythm** — baseline grid, twelve-column measure and the ASCII cell as the same idea at three scales. Figure: a twelve-column grid strip with acid top wash.

Accordion: first note open by default; buttons carry `aria-expanded` / `aria-controls`; panels animate `grid-template-rows: 0fr → 1fr` over 0.44 s with inner opacity/translate; the plus icon rotates 45° and fills acid; any open note can be collapsed (all closed is allowed); keyboard Enter/Space works.

---

## 7. Contact & receipt

Two-column layout (single column ≤ 900 px): left = “Write to the desk”, lede, `desk@dithergate.example` mail link and a one-tap **Copy address** button; right = validated form.

- **Fields:** Name (required), Studio or publication (optional), Email (required, regex-validated), Project type (select: `Editorial site`, `Shader and WebGL build`, `Print and identity`, `Not sure yet`), Brief (required, ≥ 12 chars). Every control has a bound `<label>`.
- **Validation:** `noValidate`; on submit the button pulses (`btnPulse` 0.32 s); errors render as `.field-err` with `role="alert"`, `aria-invalid="true"`, `aria-describedby`, and an `errIn` fade; focus jumps to the first invalid control (`f-name` → `f-email` → `f-type` → `f-brief`).
- **Receipt:** on success the form is replaced by a `role="status" aria-live="polite"` receipt with the code **`DG-26-####`** (FNV-1a of name, email, type, timestamp and a random salt, mapped into 1000–9999), the sender facts, an **Open email draft** `mailto:` link (`mailto:desk@dithergate.example?subject=New inquiry: {studio or name} ({type})&body=...` containing brief, name, studio, email, type and reference), a **Copy email** button (copies the full draft `To: / Subject: / body` to the clipboard, turns into a chalk `is-copied` pill labelled “Copied”), and **Start a new inquiry** (restores the empty form and focuses Name).
- **Clipboard:** `navigator.clipboard.writeText` with a hidden-textarea `execCommand('copy')` fallback.

---

## 8. Motion, accessibility & craft gates

- **Hover only where hover exists:** every `:hover` rule sits inside `@media (hover: hover)` (CSSOM audit: 0 hover rules outside). `-webkit-tap-highlight-color: transparent` on body, buttons and links.
- **Touch targets:** every visible interactive control is ≥ 44 px tall on desktop, mobile and landscape (audited at runtime; smallest: nav links, footer links, mode buttons, filter pills, close button, `Copy address`, `Start a new inquiry`).
- **No `ease-in`, no `scale(0)`:** transitions use `cubic-bezier(0.22, 0.8, 0.24, 1)` or the spring `cubic-bezier(0.3, 1.25, 0.4, 1)`; all scale-in/out start from ≥ 0.94.
- **Overlays:** `<dialog>` has `overscroll-behavior: contain`, a sticky top bar, and `html.modal-open` scroll lock with scrollbar-width compensation (`--sbw`) so opening never shifts the page.
- **Zero CLS:** hero stage container is absolutely positioned; covers use `aspect-ratio`; the receipt replaces the form inside the same column; measured CLS ≤ 0.0082 on every profile (0 on phone/landscape, 0.0004 on desktop).
- **Typography:** `text-wrap: balance` on headings, `pretty` on body; `font-variant-numeric: tabular-nums` on the receipt code, counts, years and figure tiles; `:focus-visible` acid outline at 3 px offset, never tweened.
- **Copy hygiene:** no uppercase eyebrows, no fake clocks/coordinates, no `01/02/03` spam, no `→ ↗ ↓ · —` glyphs in visible copy, no mention of the reference author in the page.
- **Reduced motion:** `@media (prefers-reduced-motion: reduce)` collapses transitions/animations to 0.01 ms, disables smooth scroll, and the stage draws one still frame; toggling modes or resizing redraws instantly; the dialog opens/closes with no animation.
- **Semantics:** `lang="en"`, skip link → `#main`, one `<h1>`, section `aria-labelledby`, `<nav aria-label>`, `role="radiogroup"` with `aria-checked`, `aria-haspopup="dialog"` on cards, `role="status"` receipt, `role="img"` + long `aria-label` on the canvas, alt text on the fallback still.

---

## 9. Verification (local `out/` and live `csb.app`)

Harness: `dither-gate-verify/verify.mjs` (Playwright + headless Chromium with SwiftShader; `run.sh` serves `out/` on `:8977` or takes `BASE=https://vx83tf.csb.app`). Canvas pixels are compared by drawing the WebGL canvas into a 256×160 2D scratch canvas (`preserveDrawingBuffer: true`) and diffing sampled RGB values (> 22 / 255 on any channel counts as a changed sample).

```
# local
PART=desktop bash run.sh verify.mjs          # (also: mobile | landscape | reduced | fallback | all)
# live
BASE=https://vx83tf.csb.app PART=desktop bash run.sh verify.mjs
# metrics + deliverable screenshots
bash run.sh metrics.mjs
BASE=https://vx83tf.csb.app bash run.sh deliver-shots.mjs
```

| Profile | Checks | Local | Live | What it covers |
| --- | --- | --- | --- | --- |
| Desktop 1440×900 | 103 | 103 / 0 | 103 / 0 | structure, fonts, zero external requests, ink, 400 ms animation diff, pointer portal shift (data + pixels), drag tilt + ease-back, Split↔ASCII↔Dither diffs, arrow-key radios, toggle press + hover, nav/brand hovers, anchor scroll + scroll-spy, 6 cards + painted covers + 4 filter states, card hover deltas (scale, border, title, CTA) + press 0.975, dialog open/step/wrap/Escape/backdrop/close/focus return, notes accordion (3 notes, 3 figures, mid-animation), form validation (empty, bad email, valid), receipt + mailto + clipboard (draft and address) + reset, contact/footer hovers, CSSOM (hover media, ease-in, scale(0), overscroll, tap-highlight), touch targets, copy hygiene, overflow at 5 anchors, CLS, 0 errors |
| Mobile 390×844 (touch, DPR 2) | 26 | 26 / 0 | 26 / 0 | two-row header + full-width toggle, title bounds, coarse-pointer note, 585×1266 canvas ink, animation diff, tap steers + pins the gate, 3-way mode tap with frame diff, overflow at 5 anchors, card tap → full-width sheet, prev/next + sticky close, note tap, form errors + receipt, touch targets, CLS, 0 errors |
| Landscape 844×390 (touch) | 19 | 19 / 0 | 19 / 0 | single-row header, title/lede inside 390 px, 844×390 canvas ink + animation diff, overflow at 5 anchors, sheet fits 390 px with reachable nav + Next + close, note expand, form errors, CLS, 0 errors |
| Reduced motion 1440×900 | 15 | 15 / 0 | 15 / 0 | `data-reduced=true`, portal static open, no roaming portal, scroll-behavior auto, 0.01 ms transitions, ink, frozen frame hash + frozen frame counter over 950 ms, instant static ASCII/Dither/Split switches, dialog open/Escape, note expand, receipt, overflow, CLS, 0 errors |
| WebGL fallback 1440×900 | 11 | 11 / 0 | 11 / 0 | `getContext('webgl*') → null`: `data-fallback=1`, canvas hidden, 1200×750 WebP data-URI image loaded, toggle hidden + status note, 6 cards, dialog, notes, validation → receipt, CLS, 0 errors |
| **Total** | **174** | **174 / 0** | **174 / 0** | |

### Measured metrics (live `https://vx83tf.csb.app/`, local in parentheses)

| Metric | Desktop 1440×900 | Mobile 390×844 | Landscape 844×390 | Reduced 1440×900 | Fallback 1440×900 |
| --- | --- | --- | --- | --- | --- |
| CLS | 0.0004 (0.0004) | 0 (0) | 0 (0) | 0.0004 (0.0004) | 0.0082 (0.0082) |
| Max horizontal overflow | 0 px | 0 px | 0 px | 0 px | 0 px |
| Animation frame diff / 400 ms | 4.97% (5.73%) | 8.32% (6.64%) | 3.25% (3.81%) | frozen 0 (0) | — |
| Pointer portal steer diff | 25.69% (25.87%) | tap shift 0.188 (0.185) | — | — | — |
| Drag tilt diff | 24.85% (24.02%) | — | — | — | — |
| Split ↔ ASCII diff | 32.60% (33.23%) | — | — | — | — |
| ASCII ↔ Dither diff | 42.95% (41.53%) | 45.76% (45.56%) | — | — | — |
| Split ↔ Dither diff | 19.11% (17.79%) | — | — | 11.60% (11.60%) | — |
| App errors | 0 | 0 | 0 | 0 | 0 |

**Host noise note:** on `csb.app` the CodeSandbox preview wrapper emits its own `400` + CORS + `net::ERR_FAILED` console messages against `https://codesandbox.io/api/v1/sandboxes/vx83tf/phishing`, plus an optional "Yes, proceed to preview" interstitial. The harness clicks through the interstitial and filters only those exact host-origin messages; every other console error, page error or failed request fails the run. Under the WebGL-disabled profile, Three.js's own `Error creating WebGL context` console line is expected and filtered the same way.

---

## 10. Deployment & build

- **Static export:** `next.config.mjs` → `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`. `next build` produces `out/` (1.8 MB, 22 files).
- **CodeSandbox Define API:** `dither-gate-verify/deploy.py` reads every text file under `out/` (skips `index.txt`), adds `sandbox.config.json = {"template":"static"}`, and POSTs `{files}` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`. Result: `vx83tf` → `https://vx83tf.csb.app/` (editor `https://codesandbox.io/s/vx83tf`). Sandboxes are create-only; redeploys issue a new id.
- **Text-only guarantee:** fonts are data URIs inside `fonts.css`; the fallback still is a data URI inside `app/lib/fallbackArt.js`; cover plates are painted at runtime; no binary files exist in `out/`.
- **Replicate locally:**
  ```bash
  export PATH="/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH"
  python3 dither-gate-work/build_fonts.py       # regenerates app/fonts.css from dither-gate-work/fonts/*.woff2
  cd templates/dither-gate-portal-nextjs && npx next build
  ```
- **Fonts & licenses:** Archivo (Omnibus-Type, SIL OFL 1.1, variable 100–900) · IBM Plex Mono 400/500 (IBM, SIL OFL 1.1). Fallback stacks use `local()` metrics overrides to keep CLS at zero.
- **Runtime dependencies:** Next 15.5.31, React 19.1.1, react-dom 19.1.1, three 0.170.0, lucide-react 0.469.0. No CSS framework, no animation library, no external network calls.

---

## 11. File map

```
templates/dither-gate-portal-nextjs/
├── package.json                 next 15.5.31 · react 19.1.1 · three 0.170.0 · lucide-react 0.469.0
├── next.config.mjs              output: 'export', trailingSlash, images.unoptimized
├── sandbox.config.json          {"template":"static"}
├── README.md                    this document
├── app/
│   ├── layout.js                metadata (keywords, OG, SVG gate favicon), viewport themeColor #13161B
│   ├── page.js                  renders <Site />
│   ├── fonts.css                Archivo + IBM Plex Mono, generated (87,414 chars)
│   ├── styles/
│   │   ├── base.css             tokens, reset, header, mode toggle, buttons, footer, reduced motion
│   │   ├── hero.css             100svh stage, scrims, headline, hint, fallback image
│   │   └── sections.css         Case Archive, filters, cards, dialog sheet, Field Notes, Contact, receipt
│   ├── components/
│   │   ├── Site.jsx             mode, scroll state, scroll-spy, webglOk, reduced motion
│   │   ├── SiteHeader.jsx       wordmark, nav, Split/ASCII/Dither radiogroup
│   │   ├── HeroStage.jsx        canvas + fallback img + headline/hint, dynamic import of the stage
│   │   ├── CaseArchive.jsx      filter state, card grid, opener focus restore
│   │   ├── CoverCanvas.jsx      paints / repaints a procedural cover after fonts load
│   │   ├── CaseDialog.jsx       native modal colophon sheet, prev/next, exit animation
│   │   ├── FieldNotes.jsx       3-essay accordion + figures
│   │   ├── ContactSection.jsx   validated form, receipt, clipboard, reset
│   │   ├── SiteFooter.jsx       two-line footer
│   │   └── useReducedMotion.js  lazy first value + live matchMedia subscription
│   └── lib/
│       ├── content.js           EMAIL, MODES, FILTERS, CASES (6), NOTES (3)
│       ├── coverArt.js          6 deterministic Canvas 2D cover painters + Bayer/tone helpers
│       ├── ditherStage.js       Three.js r170 scene, render target, GLSL post shader, portals, pointer
│       └── fallbackArt.js       data:image/webp fallback still (1200×750, 180,962 bytes)
└── out/                         static export (22 files, 1.8 MB)

dither-gate-work/                build helpers (fonts/, build_fonts.py, make_fallback.py, fallback.webp, fallback-raw.png)
dither-gate-verify/              verify.mjs · metrics.mjs · metrics-*.json · verify-*.json · deploy.py · deploy.json · deliver-shots.mjs · make_fallback.mjs
downloads/dither-gate-live.png   downloads/dither-gate-ascii.png   downloads/dither-gate-work.png   downloads/dither-gate-mobile.png
```

---

## 12. Customising

| To change | Edit |
| --- | --- |
| Palette | CSS variables in `app/styles/base.css` (`--slate`, `--chalk`, `--acid`, `--violet`) **and** the raw sRGB `Vector3` uniforms `uBg / uChalk / uAcid / uViolet` in `app/lib/ditherStage.js`, plus the constants at the top of `app/lib/coverArt.js` and the `themeColor` in `app/layout.js` |
| Dither cell / ink levels | `dCell = 6.0 * uDpr` and the `ld * 4.0` floor + `dcol` branches in `FRAG` |
| ASCII cell / ramp | `aCell = vec2(9.0, 15.0) * uDpr`, `RAMP` in `ditherStage.js` and the glyph atlas `cw/ch/font` in `makeAtlas()`; the `0.105 + laN * 0.78 + edge * 0.5` ladder in `FRAG` |
| Portal sizes / pacing | `sizeFor(aspect)`; `updatePortals()` (open step arrays, hold range, speeds); `onOpenT0` 190 ms in the frame loop |
| Sculpture | geometry/lights block in `createDitherStage`; rig placement in `applyLayout()`; light intensities |
| Cases, notes, copy | `app/lib/content.js`; cover art keys in `app/lib/coverArt.js` |
| Header/footer/contact copy | `SiteHeader.jsx`, `SiteFooter.jsx`, `ContactSection.jsx` |
| Metadata / search keywords | `app/layout.js` `metadata.keywords` |

---

## 13. Search aliases & typo index (for the master site search)

**Primary terms:** dither gate · dithergate · dither gate template · dither gate studio · dither gate portfolio · template 164 · #164 · ascii shader · ascii shader portfolio · ascii shaders study · bayer dither · bayer dithering · ordered dithering · ordered dither · 4x4 bayer · bayer matrix · dither shader · dither hero · split portal · portal shader · dual pass shader · dual-pass · post processing shader · render target shader · offscreen render target · three.js ascii · three.js r170 · three.js template · webgl portfolio · glsl shader · glsl post shader · glyph atlas · glyph ramp · text shader · ascii art hero · ascii art portfolio · live ascii · dithered rendering · print meets shader · print-and-shader studio · creative technology studio · editorial lab portfolio · digital publication studio · risograph web · newsprint palette · dark editorial template · violet and acid green · acid green accent · electric violet · cool newsprint slate · next.js 15 template · next.js app router · static export · react 19 · lucide-react · codrops inspired · codrops ascii shaders alternative · tympanus inspired · ascii horse inspired (concept only) · thibaut lefrancois inspired

**Feature terms:** drag to tilt · pointer portal · rotating torus knot · torus knot hero · faceted monolith · interlocking knot · split / ascii / dither toggle · mode toggle pill · case archive · colophon sheet · native dialog sheet · procedural cover art · canvas covers · field notes accordion · ordered dithering essay · glyph ramp essay · print grid essay · inquiry form · DG-26 receipt · mailto draft · copy email · copy address · webgl fallback · prefers-reduced-motion · zero CLS · 44px touch targets · self-hosted fonts · archivo · ibm plex mono · no external requests

**Common misspellings / typos:** dither gat · dither gatee · dithr gate · dithergatee · diter gate · dither gait · dither get · ascii shaderss · asci shader · asciishader · ascii shadre · assci shader · ascii shaderr · bayer dithr · bayer ditheringg · bayer ditherng · bayer matrx · baeyer dither · orderd dithering · ordered ditherng · ordered ditherin · orderd dither · split portl · splt portal · split protal · portal shadr · dual pas shader · dualpass shader · post procesing · post-prossessing · render targt · offscreen rendertarget · threejs ascii · three.js r 170 · three js template · webgl portoflio · webGL portfolio · glsl shadr · glyph atlass · glyph rampss · glyph ramps · ascii art herro · dithered rendring · print-meets-shaders · nextjs 15 template · next js 15 app router · static exprot · react19 template · lucide react icons · codrop inspired · codrops asci shaders · tympanus ascii · newsprint colur palette · violet neon palette

**Not this template:** KORN STUDIO (#160, zero-WebGL ASCII morph hero), Aino agency, Horse ASCII shader demo, DISC archive, 2026.zip, Helix 6 (#163), Korn Studio, Codrops original.

---

## 14. Credits

- Concept direction: Codrops Discovery, *ASCII shaders: A Three.js study of ASCII and dithered rendering* (Dec 22, 2026), original study by Thibaut Lefrançois. Rebuilt as an original brand, scene, math and copy; no source assets or code used.
- All names, projects, people, quotes and outcomes in this template are fiction written for the demo.
- Fonts: Archivo (Omnibus-Type, SIL OFL 1.1); IBM Plex Mono (IBM, SIL OFL 1.1).
- Icons: lucide-react (ISC).
- Built for Pickle / Muse · Template #164 · 2026-12-26.
