# Mina Park — Interactive 3D Tactile Desk Portfolio · Template #161

> **`mina-park-desk-react`** — an original, fully interactive top-down 3D desk portfolio for a fictional Computer Science & Interactive Systems student, **Mina Park**. Drag to pan the charcoal desk mat, then click the lanyard ID badge (zoom + 180° flip), the sky-periwinkle **PORT / FOLIO** manila folder (unfolds into a lined *Personal File* card, scroll to fan four coloured paper sheets out of it), the gunmetal **laptop** (the lid hinges open 105° onto a live Work browser with six case studies), the handwritten **tools** sheet (hover-highlight rows) or the **phone** (wake screen: copy email, printable résumé, socials, validated note form with `MP-26-####` receipt). Everything on the desk — textures, stickers, paper grain, wallpaper, barcode, portrait — is drawn procedurally with Canvas 2D (plus one Pexels-licensed Polaroid portrait).

| | |
| --- | --- |
| **Live preview** | https://hrf9lr.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/hrf9lr |
| **Template number** | #161 |
| **Stack** | React 18.3 · Vite 5.4 · Three.js r170 · lucide-react 0.468 |
| **Source folder** | `templates/mina-park-desk-react/` |
| **Verification suite** | `desk-verify/verify.mjs`, `desk-verify/fallback.mjs`, `desk-verify/live-shots.mjs` |
| **Screenshot set** | `downloads/mina-park-desk-live.png`, `-id.png`, `-folder.png`, `-laptop.png`, `-phone.png`, `-mobile.png` |

---

## 1. What you get, in one breath

A full-bleed WebGL canvas fills `100svh`. In the default view you look down at a desk from about 13° off vertical:

- **Charcoal-slate desk mat** `#16181C` — procedural leather grain + bump map, tiled, with soft key/fill/rim lighting and real PCF shadows.
- **Gunmetal sticker-bombed laptop** `#5A6068` — brushed aluminium lid with original stickers (cobalt **M**, coral star, butter smiley, dot-matrix mint **SHIPPED** LED panel, coral **ship it** pill, sticker-bomb strip, lemon *hi!* bubble), a full keyboard-deck texture and a hinge that really rotates.
- **Sky-periwinkle `PORT / FOLIO` folder** `#A9BCEB` stamped in deep navy `#1D2C56` with a worn stencil cut and four coloured paper tabs poking out of the top: **Experience** (steel teal `#6994A6`), **Community** (kraft tan `#C29B70`), **Study & Certs** (soft butter `#E7D47A`), **Contact** (mint-sage `#9ECAB8`). A coral heart sticky note reads **KEEP GOING.**, a lemon note peeks from behind it, clipped on with a real tube-geometry paper clip.
- **Personal File index card** inside the folder — blue ruled lines, three punch holes, handwritten `hi, i'm Mina`, a paragraph, highlighted **résumé →** and **contact me →** chips, a hand-drawn orbit doodle and a paper-clipped **Polaroid** portrait (Pexels photo #3763188, square-cropped and inlined as a base64 data URI).
- **Four coloured sheets** tucked under the card — each with its own handwritten heading, ruled notes and auto-fitting body copy.
- **Iced matcha latte** in a fluted glass (real sine-fluted lathe cylinder, translucent liquid canvas, seven drifting ice cubes) on a walnut coaster, top-right.
- **Lined periwinkle `tools` sheet** with a pencil doodle and six handwritten sections (Languages, Web & 3D, Servers & Data, ML & Vision, Design, Hosting) underneath a sleek matte-obsidian **smartphone** with a starry *tap to wake* wallpaper.
- **Translucent acrylic ID badge** on a woven `MINAPARK.DEV ♥` lanyard ribbon with a metal ring, swivel and star/heart charms — bottom-left, overlapping the laptop corner like the original brief's reference.
- **Sticker backing sheet** prop at the left edge, partly off-frame.

Nothing on the desk is a picture of a UI: every object is a lit 3D mesh, every hover lifts and tilts it, every click springs the camera into a new pose, and every zoomed view has a working, accessible DOM layer for its text (Work browser, phone screen, dialogs).

---

## 2. Interaction map

### Camera views & how to reach them

| View | Trigger | What happens |
| --- | --- | --- |
| `desk` | default / **Back to desk** pill / `Esc` | Top-down hero. Drag pans the camera (clamped to ±2.1 × ±1.25 world units, with fling + small pointer parallax); hover any of `laptop`, `folder`, `idCard`, `toolsSheet`, `phone` lifts/tilts it and switches the cursor to `pointer`. |
| `id` | click the **ID badge** (or its clip/lanyard zone) | Camera springs over the card, aligned to the badge's own yaw. Clicking the card again flips it **180° about its vertical axis** (spring with a whisper of overshoot) to the back: quick facts, `AVAILABLE · SUMMER 2027`, `WHEN I AM AROUND` (replies within 48 h · 10:00–19:00 UTC+9 — no city, no fake clock), a barcode + `MP · 26 · 0161`, and a drawn **copy @minapark.dev** chip. Clicking the chip (or the DOM *Copy @minapark.dev* pill that appears when flipped) writes the handle to the clipboard and shows a toast. |
| `folder` | click the **folder** (cover, notes, tabs or the *pick up my phone* note) | Camera zooms in; the cover eases open around the left spine (rotation.z 0→180°, dropping from y 0.20 to 0.028 so it lands flat beside the folder) revealing the lined Personal File card. **Wheel / drag up / `↓` / `PageDown` / `End`** spreads the four sheets (staggered, y 0.55, plain quadratic per-sheet offsets of 0.12), the card shrinks and rises, the camera pulls back to frame 11.6 × 9.1 units, and the hint pill switches to *Click a sheet to read it*. `↑` / `Home` tucks them back. **résumé →** opens the printable résumé dialog; **contact me →** glides to the phone. |
| `sheet` | click any spread sheet (or tap on touch) | Camera flies onto that sheet alone (≈183 px per world unit on desktop, 960×1320 texture). `←` / `→` cycles sheets, `Esc` or **Back to papers** returns to the spread. |
| `laptop` | click the **laptop lid** strip or the **Work** pill | Folder slides off to the left of the desk (drops to the mat, rotates −19°), the lid hinges open to **105°** (real rotation about the hinge pivot), the screen glow fades in and a DOM **Work browser** is projected exactly over the 3D screen quad (opacity/scale transition once the camera settles). 6 project cards, 4 filter tabs (`All / ML / DevTools / Data`), any card opens a **case-study `<dialog>`** with 3 metrics, the problem, what shipped, deliverables, stack and Prev/Next across all six projects. |
| `tools` | click the **tools sheet** or the **Tools** pill | Camera zooms to the handwritten sheet; hovering (desktop) or tapping (touch) a row slides a butter-yellow highlight band over it on the 3D mesh and raises a paper **detail card** with the long-form note for that row. |
| `phone` | click the **phone** / *pick up my phone →* note / **Contact** pill | Camera zooms onto the phone, which wakes into a DOM contact screen projected over the 3D phone display: **Copy email** (clipboard + toast + button flips to *Copied to clipboard*), **Open résumé** (same printable dialog), four social links, and an inline validated **Send a note** form → inline errors (name ≥ 2 chars, valid email, message ≥ 10 chars) → success panel with receipt **`MP-26-####`**, an `Open in mail app` `mailto:` draft to `hello@minapark.example` (subject + body + receipt) and *Write another*. |

### Input summary

- **Mouse / touch**: pointerdown-drag = pan (desk) or spread (folder); click/tap = open; wheel = spread (folder) or return to spread (sheet).
- **Keyboard**: `Tab` reaches the four shortcut pills (`Work`, `Experience`, `Tools`, `Contact`) — 44 px, with visible focus rings; `Esc` = back (or closes a dialog); in folder: `↓/↑/PageDown/PageUp/End/Home` spread/tuck; in sheet: `←/→` switch sheets; in ID view: `Enter`/`Space` flips while the canvas or badge has focus.
- **Reduced motion** (`prefers-reduced-motion: reduce`): every view change, flip, spread, lid hinge, pan and hover lift **snaps instantly** (no springs, no tweens, CSS transitions reduced to 0.01 ms) and all ambient drift (ice cubes, charms) stops — verified pixel-identical idle frames.

### Chrome (radical restraint)

- Top-right: four shortcut pills — **Work · Experience · Tools · Contact**.
- Bottom-centre: **one** whisper hint pill, contextual per view, e.g. *Drag to look around. Click things to open them.*, *Scroll to spread out the papers*, *Hover a row to see the detail*, *Click a project to open its case study.*
- Bottom-left (zoomed views only): **Back to desk** (or **Back to papers** in a sheet view) + a coral arrow medallion.
- No HUD boxes, no telemetry, no fake clocks/coordinates, no KPI strip, no hero counter.

---

## 3. Architecture

```
templates/mina-park-desk-react/
├─ index.html                      meta, favicon (inline SVG folder), OG tags, #root
├─ package.json / vite.config.js   React 18.3, Vite 5.4, base './', single CSS chunk
├─ sandbox.config.json             {"template":"static"}
├─ README.md                       this file
└─ src/
   ├─ main.jsx                     fonts.css + 4 style sheets + <App/>
   ├─ App.jsx                      WebGL probe (?no3d forces fallback) → <DeskApp/> or <AccessiblePortfolio mode="page"/>
   ├─ fonts.css                    self-hosted WOFF2 faces, base64 data URIs (generated by mina-work/fetch_fonts.py)
   ├─ portraitData.js              Pexels #3763188, 640×640 JPEG → data URI (43 KB)
   ├─ data/portfolio.js            PERSON, PROJECTS (6), SHEETS (4), TOOLS (6), RESUME — all original copy
   ├─ lib/
   │  ├─ canvas.js                 2D helpers: rng, roundRect, grain, fibres, blotches, edgeShade, spacedText,
   │  │                            wrapText, squiggle, downscale (logical-size canvas → GPU texture), toTexture, hitRect
   │  ├─ layout.js                 every world coordinate: desk, laptop, folder, card, sheets, spread (landscape +
   │  │                            portrait), tools, phone, badge, matcha, stickers, tabs + propsLayout(portrait)
   │  ├─ texPaper.js               folder front (stencil PORT/FOLIO), folder inner (pocket, label, brackets),
   │  │                            tabs, heart/lemon sticky notes, pick-up-my-phone note, Personal File card
   │  │                            (ruled lines, punch holes, highlighter chips + hit rects, Polaroid + clip, orbit doodle),
   │  │                            auto-fitting coloured sheets
   │  ├─ texDesk.js                desk mat (+ bump), brushed gunmetal lid with original stickers, keyboard deck,
   │  │                            walnut coaster, matcha liquid, tools sheet (+ row hit rects), sticker sheet, lanyard weave
   │  ├─ texBadge.js               ID front (vector avatar, name, handle, barcode, pixel matrix, band),
   │  │                            ID back (facts, availability, hours, copy-handle chip hit rect, barcode), acrylic sleeve rim
   │  ├─ texScreen.js              laptop screen glow, phone starry wallpaper (rounded alpha)
   │  ├─ scene.js                  builds the whole Three.js scene: geometries (extruded rounded slabs, fluted glass,
   │  │                            extruded star/heart charms, ribbon strip), materials, lights, shadow camera,
   │  │                            hit meshes + userData (hit ids, canvas-px hit rects), downscaled textures
   │  ├─ stage.js                  DeskStage controller: WebGLRenderer, Spring integrator, camera poses/fit,
   │  │                            input (pointer/wheel/keys), raycast picking, hover resolution, click dispatch,
   │  │                            object choreography per frame, overlay projection, shadow-on-demand,
   │  │                            WebGL context-loss tracking, window.__deskDebug
   │  └─ forms.js                  note validation, receipt, mailto draft, clipboard, fontsReady
   ├─ components/
   │  ├─ DeskApp.jsx               React state ↔ stage bridge, overlays, dialogs, toast, accessible mirror
   │  ├─ Chrome.jsx                pills, hint pill, tool detail card, copy pill, toast
   │  ├─ WorkBrowser.jsx           laptop-screen overlay (filters, project cards)
   │  ├─ PhoneScreen.jsx           phone-screen overlay (copy email, résumé, socials, validated form)
   │  ├─ ProjectDialog.jsx         case-study <dialog> (prev/next, Esc, backdrop click)
   │  ├─ ResumeDialog.jsx          printable résumé <dialog> (Print / Save as PDF)
   │  └─ AccessiblePortfolio.jsx   #accessible-portfolio — sr-only mirror AND the WebGL-off page
   └─ styles/
      ├─ tokens.css                palette, type, easing, chrome tokens
      ├─ app.css                   chrome, Work browser, phone screen, compact + reduced-motion media queries
      ├─ dialog.css                case-study + résumé sheets, print styles
      └─ fallback.css              WebGL-off page styling
```

### 3.1 Camera rig (`stage.js`)

- **Springs**: a small semi-implicit `Spring` class (2–24 sub-steps per frame, dt clamped to 0.25 s so low-fps software GL still settles in wall-clock time). Camera position (x, y, z), look-at target (x, y, z), up vector (x, y, z) and FOV are each springed, so orbit→top-down changes stay smooth and interruptible.
- **Pose per view** (`computePose`): every view returns `{ pos, target, up, fov }` from the layout via `fitD(halfW, halfH, fov) = max(halfH / tan(f/2), halfW / (tan(f/2)·aspect))` — one framing routine for desktop, mobile portrait and landscape.
  - `desk` — tilt 13° (10° portrait), half-extent 8.75 × 4.85 (4.95 × 4.6 portrait), yaw wobble `-pan.x·0.032` for a gentle tilt while panning.
  - `id` — camera aligned to the badge's yaw: `up = (-sin yaw, 0, -cos yaw)`, eye slid 6° toward the card's bottom; FOV 30.
  - `folder` — lerps target/extents/tilt between the card focus (−0.68, 0.5, −0.12; half 3.64 × 2.64) and the spread bounds (0, 0.5, −0.45; half 7.3 × 4.55) with `smoothstep(spread)`.
  - `sheet` — centred on sheet *i* at half 2.0 × 2.46.
  - `laptop` — camera sits on the screen normal of the 105°-opened lid: hinge pivot (−0.8, 0.235, −4.1), screen local centre (0, −0.014, 3.6), `normal = (0, −cos105°, sin105°)`, `up = (0, sin105°, −cos105°)`; target nudged 0.62 down-screen so the hinge and a band of keyboard deck stay in frame; portrait caps the distance at 14.5.
  - `tools` — aims 0.45 sheet-units left of centre so the handwritten column fills the left 60 % and the phone stays in frame.
  - `phone` — top-down aligned to the phone's yaw.
- **Shadow on demand**: `renderer.shadowMap.autoUpdate = false`; the 1024² PCF map only re-renders while an object spring is moving (`moving || frameCount < 4`), so idle frames skip the depth pass entirely.
- **Overlay projection**: each frame in `laptop`/`phone` view the stage projects the 3D screen's four corners (`localToWorld → project`) to CSS pixels and sizes the DOM overlay panel to that rect (inset 2 px). Placement is gated on the camera being settled (`poseSettled()`), and the overlay stays `visibility: hidden` until `data-placed="1"`, so resizing never causes layout shift (CLS stays ≈ 0). On small viewports the panel expands (min 92 vw × 64 svh for the laptop; 86 vw for the phone; landscape-phone overrides 78 vw / 62 svh and 338 px wide phone panel) and clamps inside the viewport below the shortcut row and above the back pill.

### 3.2 Object choreography

| Node | Animated value | Notes |
| --- | --- | --- |
| `lidPivot.rotation.x` | `−lidT · 105°` | real hinge; lid body, lid-top sticker texture, bezel and glowing screen are all children |
| `coverPivot.rotation.z` / `.position.y` | `coverT · 180°`, y `0.20 → 0.028` | cover front (stencil), cover back (inner pocket, u-mirrored so it reads correctly once flipped), two sticky notes + tube clip ride along |
| `sheetMeshes[i]` | rest → spread, staggered `smoothstep(clamp(sp·1.36 − i·0.12))` | rest positions tucked under the card (local 0.052–0.121 y); spread in-plane rotation is `rotation.y` (geometry is baked flat) |
| `cardMesh` | rest → spread, `smoothstep(sp·1.22)`, scale 1 → 0.86 | |
| `notePhone` | rest → spread `smoothstep((sp − 0.12)·1.3)` | slides onto the desk mat by the tools sheet |
| `folderGroup` | hover lift y + rotation.x tilt; laptop view: slides to (−9.3, 0.02, 2.55), rotY −0.34, rotZ 0.34 | |
| `flipGroup.rotation.y` | `flipT · π` (+2 % overshoot allowance) | ID card print + acrylic sleeve flip together; ring, swivel, charms stay put and bob gently while inspecting |
| hover lifts | 9 springs (`laptop, folder, idCard, toolsSheet, phone, sheet0..3`) | +0.035–0.075 y, slight tilt, sheet scale 1.02 |
| `ribbonGroup` | position = ring anchor; portrait rotates +90° so the lanyard drapes left-down off the laptop | |
| ice cubes | y ±0.02 + rotation ±0.11 rad | ambient drift, disabled for reduced motion |
| `toolsMesh.highlight` | butter band plane positioned from the hovered row's hit rect | visible only in `tools` view with a row selected |

### 3.3 Picking & hit regions

A single `Raycaster` intersects the `hitMeshes` array (lids, deck, cover, notes, tabs, card, sheets, tool sheet, phone body/screen, badge print + acrylic). Every mesh carries `userData.hit` (`laptop | folder | idCard | toolsSheet | phone | card | sheet | notePhone`). Text-drawn buttons use **canvas-pixel hit rects** stored next to the texture:

- Personal File card chips — `chip:resume`, `chip:contact`
- ID back copy chip — `copyHandle`
- Tools sheet rows — `tool:0 … tool:5`
- Sheet meshes — `userData.index`

Raycast `intersect.uv` is converted back to canvas px (`px = u·W`, `py = (1−v)·H`) and tested against those rects — so a click on the drawn *résumé* highlight band maps exactly to its pixels at any resolution (textures are downscaled, hit rects stay in logical coordinates).

### 3.4 Procedural textures (all Canvas 2D, zero image files)

Logical canvases are authored at comfortable sizes and **downscaled** (`downscale(cv, f)`) before upload — the big logical canvas is zeroed immediately — so GPU memory stays modest (~50 MB instead of ~135 MB):

| Texture | Logical | GPU scale | Notes |
| --- | --- | --- | --- |
| Desk mat + bump | 512² | ×1 (tiled 5 × 3.6) | wrap-around blotches, fibres, 5.5-amplitude grain |
| Folder front | 1680×1220 | 0.66 | stencil **PORT / FOLIO** built as a mask with horizontal + vertical bridges, 6 % speckle erosion and a 16 % ghost print; grain, fibres, fold crease, stamp + star |
| Folder inner | 1680×1220 | 0.66 | dashed pocket, file label, four photo-corner brackets |
| Tabs ×4 | 512×152 | 0.80 | rounded-top, handwritten Caveat label |
| Card | 1920×1270 | 0.66 | 94 px rules, red margin, 3 punch holes, Caveat 196 px title with coral swipe, Kalam 50 px bio (8 wrapped lines), two highlighted chips, orbit doodle, tilted Polaroid + drawn paper clip |
| Sheets ×4 | 960×1320 | 0.68 | washi tape, Caveat 140 px heading + squiggle, auto-fit loop tries k = 1 → 0.72 until every entry fits above the signature |
| Sticky heart / lemon / pick-phone | 520² / 440² / 760×236 | 0.78 | |
| Laptop lid | 1700×1200 | 0.66 | 2600 brushing strokes, sticker art (all original), LED dot matrix **SHIPPED** from a 5×7 pixel font |
| Keyboard deck | 1700×1200 | 0.66 | 5 key rows with per-key widths, legends, trackpad, lip shade |
| Tools sheet | 1080×1700 | 0.70 | 6 sections × (Caveat 78 label + Kalam 48 × 2 lines) + row hit rects + pencil doodle |
| ID front / back | 1280×840 | 0.75 | vector avatar (bob hair, periwinkle hoodie, star earrings), name, handle box, barcode, pixel matrix, icon band / facts, availability, hours, copy chip, barcode |
| Acrylic sleeve | 1372×940 | 0.68 | rim stroke, inner window, glossy streaks, two hanging slots |
| Screen glow / phone wallpaper | 1280×797 / 640×1410 | 0.66 / 0.68 | |
| Matcha / coaster / stickers / lanyard / highlight | 768² / 512² / 512×700 / 512×128 / 256×128 | 0.68 / 0.72 / 0.72 / 1 / 0.5 | |

Total textures uploaded: 30 (`renderer.info.memory.textures`).

### 3.5 State & events

`DeskStage` owns the authoritative view state (`view`, `sheetIndex`, `flip`, `hover`, `tool`, `spreadTarget`, `spreadDone`) and emits a tiny snapshot through `onChange` whenever any visible field changes; React only re-renders chrome, overlays and dialogs. `window.__deskDebug` exposes `get()` (view, spread, flipAngle, lidAngle, coverOpen, folderSlide, cam, target, pan, hover, tool, frames, calls, tris, textures, ctxLost, ctxRestored, sheet positions, `settled`) and `project(x, y, z)` → CSS px (used by the verification suite to click real 3D points).

---

## 4. Design system

### Palette (fresh cool — no warm cream, no pure black)

| Token | Hex | Used for |
| --- | --- | --- |
| `--desk` | `#16181C` | charcoal-slate desk mat, page background |
| `--sky` / `--sky-2` | `#A9BCEB` / `#C7D5FA` | folder cover, active pills, acrylic highlights |
| `--sky-deep` / `--ink` | `#1D2C56` / `#1B2A55` | stencil ink, badge card, navigation blue |
| `--coral` / `--coral-2` | `#D95C4A` / `#E6775F` | heart note, chips, back arrow, accents |
| `--teal` `--kraft` `--butter` `--mint` | `#6994A6` `#C29B70` `#E7D47A` `#9ECAB8` | the four sheet/tab colours, highlights, send button |
| `--paper` | `#F7F4EC` | index card, dialogs, tool detail card |
| `--night` / `--night-2` | `#0E1320` / `#161D33` | Work browser, phone screen |

### Typography (self-hosted, inlined WOFF2 in `src/fonts.css` — 0 runtime font requests)

- **Plus Jakarta Sans** variable 200–800 — chrome pills, overlays, dialogs, sticky-note badge name.
- **Caveat** variable 400–700 — marker handwriting: tabs, headings, sticky notes, chips, tool labels.
- **Kalam** 400/700 — handwritten paper body copy.
- **JetBrains Mono** variable 400–700 — badge numbers, receipt, code chips, micro labels.

### Craft rules (`ui-skills-craft-rules.md` + `fwa-2026-spatial-archive-and-playful-ui.md`)

- Every `:hover` rule lives inside `@media (hover: hover)` (16 such rules; automated CSSOM audit = 0 outside).
- `-webkit-tap-highlight-color: transparent` on `html, body` and buttons; `overscroll-behavior: contain` on `.sheet-scroll`, `.wb-body`, `.ph-scroll`.
- Every visible button / tab / icon link / input ≥ 44 × 44 px (audited on every view & dialog; `.ph-err` rows are pre-reserved so validation never shifts layout).
- `:active` press scale 0.95 on pills (verified via `matches(':active')` + resolved transform).
- No `ease-in` tweens, no `scale(0)` origins (ease-out / spring curves only).
- `text-wrap: balance` on headings, `pretty` on body copy, `tabular-nums` on receipt / counters.
- Zero external requests, zero tracking, zero fake telemetry.
- Whisper-quiet chrome; the 3D desk carries the boldness.

---

## 5. Accessibility & graceful fallback

- **`#accessible-portfolio`** — a complete semantic mirror always in the DOM (`sr-only` while WebGL runs): `h1`, six `h2` sections (Work — six shipped projects · Experience · Community · Study & certificates · Tools · Contact), all six project write-ups, every sheet entry, all tool details, the `mailto:` link and four social links.
- **WebGL unavailable** (context probe fails, `?no3d`, or the renderer throws) → the same component renders as the page itself (`mode="page"`, `html.is-fallback`): a clean dark editorial page with table of contents, project cards, tool grid and contact block. Verified with WebGL patched out (16/16 checks, desktop + mobile).
- Dialogs are native `<dialog>.showModal()` (focus trap, `Esc`, backdrop click); `aria-pressed` on toggle pills; `aria-live` on the hint pill, toast, tool card and receipt; error inputs carry `aria-invalid` + `aria-describedby`.
- Canvas `role="img"` with a descriptive label pointing to the mirror below.

---

## 6. Responsive behaviour

- **Landscape desktop / tablet** — the composition described above.
- **Portrait (aspect < 0.82)** — a second composition: matcha moves to top-right `(3.2, −5.95)`, tools + phone to bottom-right `(2.55, 6.1)`, the badge to `(−3.15, 4.42)` with the lanyard rotated to drape left-down, sticker sheet to `(−3.95, 8.05)`; the folder & laptop stay centred. Spread layout becomes a 2 × 2 grid of sheets under the card with the camera fitting width; tapping a sheet zooms to a single-sheet reading view (≈18 px handwritten body copy on a 390 px screen).
- **Short landscape (h < 560)** — compact overlays: the Work browser expands to 78 vw, the phone panel grows to 338 px wide so the form stays usable, the tools view fits the full sheet height.
- Fixed-height chrome and measured overlays keep **CLS ≤ 0.005** on every profile and **0 px** horizontal overflow at every step.

---

## 7. Performance & robustness notes

- `renderer.shadowMap.autoUpdate = false` with on-demand updates; 1024² PCF shadow map; `setPixelRatio(min(dpr, 1.75))`.
- Textures downscaled at upload (see §3.4); mipmaps + anisotropy 8.
- All motion is spring/physics on rAF with sub-stepped integration — headless SwiftShader (~3–10 fps) still settles in wall-clock time.
- **WebGL context health**: `webglcontextlost` is preventDefault-ed and counted; `webglcontextrestored` re-flags shadows and all materials. From the test logs, software GL in this sandbox force-loses long-lived contexts roughly every 75 s; the verification suite therefore runs each tour section in a **fresh browser session** (6 short sessions) and asserts `ctxLost === 0` per session — all four profiles passed with 0 losses. Chromium also throttles page-initiated context recreation after a loss, so the stage does not try to spawn a second context.
- Debug-only URL params for experiments: `?aa=0`, `?shadow=basic|off`, `?no3d` (force fallback).

---

## 8. Verification

Scripts live in `desk-verify/` (`verify.mjs`, `fallback.mjs`, `live-shots.mjs`, `png.mjs` dependency-free PNG decoder for measured pixel diffs, `deploy.py` Define API deploy, `run.sh` env wrapper). Reports: `desk-verify/verify-local.json`, `verify-live.json`, `fallback-local.json`, `fallback-live.json`, `deploy.json`.

```sh
# local dist (4 profiles)
cd /workspace/desk-verify
./run.sh verify.mjs                       # or CFG_FILTER=desktop|mobile|landscape|reduced MERGE=1 ...
./run.sh fallback.mjs                     # WebGL disabled

# live csb.app
URL=https://hrf9lr.csb.app/ TAG=live CFG_FILTER=desktop MERGE=0 ./run.sh verify.mjs
URL=https://hrf9lr.csb.app/ TAG=live ./run.sh fallback.mjs
./run.sh live-shots.mjs                   # downloads/mina-park-desk-*.png
```

### Result matrix (final build, deployed dist)

| Profile | local dist | live `hrf9lr.csb.app` |
| --- | --- | --- |
| desktop 1440×900 | **84 / 84** | **84 / 84** |
| mobile 390×844 (touch) | **81 / 81** | **81 / 81** |
| landscape 844×390 (touch) | **81 / 81** | **81 / 81** |
| reduced-motion 1440×900 | **84 / 84** | **84 / 84** |
| **total** | **330 / 330** | **330 / 330** |

WebGL-disabled fallback: **16 / 16** local, **16 / 16** live (desktop + mobile).

### Measured proofs (desktop 1440×900, from `verify-local.json`)

| Check | Measurement |
| --- | --- |
| Hero render richness | lumMean 89.5 · lumStd 78.6 · chromaFrac 43.4 % · 1,872 unique colours · 55 draw calls · 5,846 tris · 30 textures |
| Ambient drift (ice) | 1,626 px changed between frames (0.13 %); reduced-motion idle frame: **0 px** changed |
| Drag pan | pan (0, 0) → (2.10, 0.84) clamped inside ±2.1 / ±1.25 · camera moved · pixel diff 54.6 % |
| Hover lift (folder) | hover=`folder`, cursor `pointer`, pixel diff > 0 |
| Click badge → zoom | view `id`, pixel diff 67.3 % vs desk |
| Flip 180° | flipAngle **3.1391 rad** · front vs back pixel diff 14.1 % |
| Copy handle | toast “Copied @minapark.dev” · clipboard `@minapark.dev` |
| Folder open | coverOpen 1.000 · pixel diff 92.9 % vs desk |
| Scroll spread | spread 1.000 · sheet 1 travelled **4.82 world units** · pixel diff 82.0 % · all four sheets inside viewport |
| Sheet zoom (Community) | view `sheet`, index 1 · pixel diff 75.0 % · ArrowRight → Study & Certs re-render |
| Résumé dialog | opens from card chip and phone · 6 sections · `overscroll-behavior: contain` · Print button · Esc closes |
| Contact chip → phone | view `phone` · overlay 604 × 900 inside viewport · pixel diff > 8 % |
| Copy email | button “Copied to clipboard” · clipboard `hello@minapark.example` |
| Note form | empty → 3 inline errors · bad email → 1 error · valid → receipt `MP-26-####` + `mailto:hello@minapark.example?subject=…MP-26-####…` · “Write another” resets |
| Tools hover row | hover=`tool:1` · card “Web & 3D · React · Three.js · WebGL · Vite…” · sheet repaint diff 7.5 % (desktop) / 0.4 % (portrait) |
| Laptop | lidAngle **105°** · folderSlide 1.000 · overlay 996 × 618 at (222, 81), opacity 1, 6 cards, 4 tabs · pixel diff 61.2 % |
| Work browser | ML filter → EchoLens + SkyPulse · All → 6 · EchoLens case dialog (3 metrics, ≥ 8 chips) · Next → FrameShift (diff 2 %+) · Esc → browser · Back to desk folds lid (0°) & restores folder · end frame ≈ hero |
| 44 px targets | desk 4 · ID 6 · résumé 6 · phone 15 · tools 5 · Work browser 14–15 · case dialog 15–18 · all ≥ 44 × 44 |
| `:active` press | pill hover translateY(−1px) → held scale 0.95 |
| CSSOM audit | 16 `:hover` rules, 0 outside `@media (hover:hover)` · 0 ease-in · 0 scale(0) · overscroll contain ×3 · tap-highlight set |
| CLS / errors / overflow | CLS 0.001 (desktop) · 0.005 mobile · 0 landscape · 0.00125 reduced · 0 console/page/request errors · 0 px overflow · ctxLost 0 |
| Load | 6.4 s desktop headless SwiftShader (bundle 825 KB JS / 268 KB CSS incl. fonts + portrait) |

Screenshots (live deploy, inspected): `downloads/mina-park-desk-live.png` (desk hero), `mina-park-desk-id.png` (ID badge zoom), `mina-park-desk-folder.png` (open folder + Personal File), `mina-park-desk-laptop.png` (open laptop + Work browser), `mina-park-desk-phone.png` (phone contact screen), `mina-park-desk-mobile.png` (390×844 desk). Extra QA frames in `desk-verify/shots/` (`live-03-id-back.png`, `live-05-folder-spread.png`, per-profile steps such as `local-desktop-08-sheet-community.png`, `…-16-case-echolens.png`, `…-14-tools-hover.png`, `local-fallback-desktop.png`).

---

## 9. Deploy

`desk-verify/deploy.py` posts the 3 text files of `dist/` (+ `sandbox.config.json`) to `https://codesandbox.io/api/v1/sandboxes/define?json=1` (create-only, no account). Output saved to `desk-verify/deploy.json`:

```json
{ "sandbox_id": "hrf9lr", "live": "https://hrf9lr.csb.app/", "editor": "https://codesandbox.io/s/hrf9lr", "files": 4, "chars": 1094604 }
```

Rebuild with `PATH="/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH" npm run build` inside the template folder (Vite copies `dist/`; note the Define API can only host text files — the build is text-only by design: fonts and the portrait are inlined as data URIs).

---

## 10. Originality & assets

- **Identity**: Mina Park (`@minapark.dev`, `hello@minapark.example`, badge `MP-26 · 161`) — fictional; every project, metric, role, quote and sheet line in `src/data/portfolio.js` is original to this template. No names, handles, universities, projects or copy from the reference site were reused.
- **Imagery**: zero copyrighted assets. All visuals are procedural Canvas 2D textures except the paper-clipped Polaroid portrait — Pexels photo #3763188 (Pexels License, free to use), square-cropped to 640 × 640 and inlined as base64. Fonts: Plus Jakarta Sans, Caveat, Kalam, JetBrains Mono (all SIL OFL 1.1), served from `src/fonts.css` data URIs.
- **Code**: React (MIT), Three.js (MIT), lucide-react (ISC), Vite (MIT).

---

## 11. Search index, aliases & typo-tolerance

Primary keywords: `3D desk`, `3d desk portfolio`, `top down desk`, `top-down desk portfolio`, `interactive 3d portfolio`, `interactive laptop`, `laptop lid hinge`, `manila folder`, `file folder portfolio`, `portfolio folder`, `paper sheets`, `paper spread`, `ID card flip`, `id badge flip`, `lanyard`, `acrylic badge`, `lanyard id card`, `matcha`, `iced matcha latte`, `matcha glass`, `sticky notes`, `polaroid`, `index card`, `personal file`, `student portfolio`, `student developer portfolio`, `computer science student portfolio`, `CS student 3D portfolio`, `ML engineer portfolio`, `ML student portfolio`, `machine learning portfolio`, `developer tools portfolio`, `WebGL portfolio`, `three.js portfolio`, `react three fiber style desk` (plain Three.js r170, not R3F), `tactile desk`, `desk scene`, `wake screen phone`, `résumé`, `resume dialog`, `copy email`, `contact form receipt`, `case study dialog`, `work browser`, `skills sheet`, `hover highlight rows`, `spring camera`, `reduced motion`, `accessible fallback`, `no webgl fallback`, `template 161`, `#161`, `mina park`, `@minapark.dev`.

Reference / inspiration aliases: `ranee`, `ranee portfolio`, `rmikaella`, `rmikaella vercel`, `rmikaella.vercel.app`, `ranee 3d desk`, `seavens3nt`, `Ranthropic`, `NU Manila` — this template is an **original recreation of the interaction concept**, not a copy of that person's identity, copy, projects or assets.

Common typos & misspellings (all should still find this template): `3d desck`, `3d desk portfoloi`, `topdown desk`, `top-down-desk`, `tactle desk`, `tactile 3d desk`, `interative laptop`, `intractive 3D portfolio`, `manila foler`, `manilla folder`, `filefolder`, `id card flipp`, `lanyrd`, `laynard`, `acrylic id badge`, `macha`, `matcha latter`, `matcha glas`, `iced matcha`, `stiky note`, `sticky note heart keep going`, `poleroid`, `polaroid photo clip`, `personal file card`, `indexcard portfolio`, `studnt portfolio`, `student portfolie`, `computer scince portfolio`, `cs student portoflio`, `ml enginer portfolio`, `ML portfolo`, `machien learning portfolio`, `devloper tools portfolio`, `webgl portfoloi`, `threejs desk`, `three js portfolio 3d`, `tactile desk scene`, `interactive desk portfolio`, `clickable desk`, `desktop portfolio 3d`, `paper fan spread`, `portfolio with folder`, `portfolio with lanyard`, `portfolio resume dialog`, `case study dialog portfolio`, `template no 161`, `template #161`, `mina-park-desk`, `minapark`, `mina park desk`, `mina park portfolio`.

Search phrases this README answers: *“3D portfolio with a desk and clickable laptop”*, *“portfolio where you click a folder and papers spread out”*, *“portfolio with flipping lanyard ID card”*, *“React Three.js interactive desk portfolio template”*, *“student ML portfolio with matcha and sticky notes”*, *“portfolio with phone contact screen and copy email”*, *“accessible 3D portfolio with WebGL fallback”*.

---

## 12. FAQ / gotchas

- **Why does the lid open with a full DOM browser instead of a texture?** Crisp text, real hover/focus/keyboard, native `<dialog>` case studies and zero pixelation — the 3D screen still glows behind it and the overlay is projected from the 3D quad so it tracks the lid through the hinge animation.
- **Why is the cover flipped to the left?** The folder opens along its spine like a book cover; the inner side is u-mirrored so its label reads correctly when open.
- **Where is the layout defined?** `src/lib/layout.js` — every coordinate, both orientations, spread bounds and tab placements. Views derive from it mathematically in `stage.js` (`computePose`).
- **Can I change the content?** Edit `src/data/portfolio.js` (projects, sheets, tools, person, résumé). Sheet text auto-fits; the card bio wraps to 8 lines by design; tools rows are hit-tested from the same `TOOLS` array.
- **Does anything need the network at runtime?** No. Fonts and portrait are data URIs, textures are generated in the browser.
- **Is there a real email backend?** No — the note form validates, builds a `mailto:` draft with an `MP-26-####` receipt and never sends anything server-side (stated in the fine print under the form).
