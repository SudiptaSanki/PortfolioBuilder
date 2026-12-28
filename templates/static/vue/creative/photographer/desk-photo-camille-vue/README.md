# Camille Beauregard — Photographer's Light-Table Desk · Template #166

> **`desk-photo-camille-vue`** — an original, fully interactive top-down 3D desk portfolio for a fictional editorial & medium-format documentary photographer, **Camille Beauregard**. Look down at a brushed anodised-graphite table, then work the **glowing 5500 K slide light table**: slide the brass **loupe** across eight backlit slides (each click opens a full editorial *series sheet* `<dialog>`), flip the power rocker to drop the whole room into **safelight red**, click the silver **Halden R·1 rangefinder** to fire a shutter click (flash + aperture tick) and open **Gear & Clients**, open the black leather **Contact Sheets** book so it slides to the table centre and unfolds into an **Exhibitions & Press** spread, or click the **red grease pencil and film canisters** for **Booking & Rates** — copy email, a printable tearsheet CV `<dialog>` and a validated booking form that returns a `CB-26-####` receipt and a `mailto:` draft. Everything on the desk except the nine photographs is drawn procedurally with Canvas 2D; fonts and photos are inlined, so the page makes zero external requests.

| | |
| --- | --- |
| **Live preview** | https://qlgs9g.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/qlgs9g |
| **Template number** | #166 (Desk #2 of the 10-kinds 3D tactile desk series; Desk #1 = #161 Mina Park, Desk #3 = #167 Matteo Ferretti) |
| **Stack** | Vue 3.5 · Vite 5.4 · Three.js r170 · lucide-vue-next 0.468 |
| **Source folder** | `templates/desk-photo-camille-vue/` |
| **Verification suite** | `desk-photo-verify/verify.mjs`, `desk-photo-verify/fallback.mjs`, `desk-photo-verify/live-shots.mjs`, `desk-photo-verify/deploy.py` |
| **Screenshot set** | `downloads/desk-photo-live.png`, `downloads/desk-photo-safelight.png`, `downloads/desk-photo-sheet.png`, `downloads/desk-photo-mobile.png` |
| **Asset work folder** | `desk-photo-work/` (Pexels downloads, crops, fonts, `prep_photos.py`, `fetch_fonts.py`) |

---

## 1. What you get, in one breath

A full-bleed WebGL canvas fills `100svh`. In the default `desk` view you look down at an anodised-graphite table from 12° off vertical (9° in portrait):

- **Anodised Graphite table** `#181A1E` — a 2048×1280 procedural slab: satin sheen, brushed horizontal micro-streaks, broad anodised bands, faint diagonal highlight, hairline scratches, dust, darker rim. Zero warm cream, zero pure black.
- **Glowing Slide Light Table** (centre) — an 8.5 × 4.46 world-unit light box with an anodised frame (engraved `BEAUREGARD · SLIDE VIEWER LT·2`, `ATELIER BEAUREGARD — LYON`, format line, corner screws), a frosted acrylic glass panel and a **halo spill** onto the desk. It holds **8 mounted slides** in a 4 × 2 grid: five 35mm mounts (1.56 × 1.12) and three 6 × 6 medium-format mounts (1.14 × 1.14), in lightbox-white, graphite and Kodak-amber mounts, some carrying red grease-pencil ticks, circles or `PRINT`. A **power rocker switch** with a glowing pilot LED sits top-right on the glass; clicking it (or the **Light** pill, or the `L` key) cross-fades the entire scene from **5500 K white** to **safelight red** — glass emissive, slides, halo, hemisphere/key/fill/glow lights, exposure, metal reflections, rocker + LED, plus a radial safelight vignette in CSS.
- **Brass & Glass Loupe** (resting on the light table) — a lathed brass ring with a knurled outer band, a brass handle + knob, and a real **2.5× magnified lens**. The loupe lives on a heavy spring: hover over the slides (or drag on touch) and it glides to the pointer, its 384 px lens canvas re-painting a magnified patch of the mount + photographic plate underneath; leave the table and it glides back to the active slide.
- **Vintage Silver Rangefinder "Halden R·1"** (top-left) — brushed top plate with engraved `HALDEN`, `R·1 No. 618442`, viewfinder + rangefinder windows, accessory shoe, `0.722×`, corner screws; real 3D knurled shutter-speed dial with printed speeds, advance lever, shutter button, rewind knob; a four-part lens (mount flange, barrel, numbered aperture ring, knurled focus ring, engraved name ring, coated front glass). Click: the camera springs forward, the **shutter fires** (6 blade spokes + dark lens cap fade over the glass, aperture ring ticks, button depresses, a radial DOM flash pops, a toast confirms `1/125 s · f/5.6`) and the **Gear & Clients** panel slides in beside it.
- **Black Leather Contact-Sheet Book** (right) — pebbled leather cover with blind-tooled double frame, foil-stamped 35mm frame mark, `CONTACT SHEETS`, `CAMILLE BEAUREGARD`, `2019 — 2026`, `VOL. II · LYON`, a crimson grease-pencil monogram, a crimson ribbon bookmark. Click: the book **slides to the centre of the light table and its cover hinges 180° open** (spring), revealing a B&W contact-sheet flyleaf, and the camera flies onto the spread where a DOM **Exhibitions & Press** spread is projected over the pages (two pages side by side on desktop; tabs on phones).
- **Red Grease Pencil & Film Canisters** (bottom-right) — a printed card tray (`Archive strip`, `RESERVE → BOOK`), three lying 35mm canisters with original film-stock labels (**Ambre 400**, **Onyx 800**, **Halide 125**) and metal lids, and a hexagonal crimson grease pencil with wood cone and wax tip laid diagonally across the tray. Click: the camera glides in and the **Booking & Rates** docket opens.
- **Ambient dressing** — a 35mm amber negative strip (procedural, sprocket holes punched transparent, five inverted frames drawn from the slide photos) curling across the bottom-left, a stack of five loose slide mounts (one shown open with blank film), two stacked **contact prints** (B&W photo in a white border with pencil caption and red wax ring, top-right), and the light table's power cable snaking off the top edge.

Nothing on the desk is a picture of a UI: every object is a lit 3D mesh with real shadows (PCF shadow map, refreshed only while something moves), every hover lifts and tilts its object, every click springs the camera into a new pose, and every zoomed view carries a working, accessible DOM layer for its text.

---

## 2. Interaction map

### Camera views & how to reach them

| View | Trigger | What happens |
| --- | --- | --- |
| `desk` | default / **Back to desk** pill / `Esc` | Hero. Drag anywhere off the glass to pan (±1.5 × ±0.85 world units, fling + subtle pointer parallax). Hover a slide → it lifts 0.05 and the loupe glides to the pointer; hover camera / book / canisters → lift + pointer cursor; hover the power switch → rocker glow. Pointer world position is ray-cast onto the glass plane and clamped inside the light table. |
| `camera` | click the **rangefinder** (or **Gear** pill) | Shutter fires first (DOM flash 440 ms + 3D blades/aperture tick), then the camera springs to a close-up framed left of the panel and **Gear & Clients** slides in from the right (bottom sheet on phones). Clicking the camera again re-fires the shutter. |
| `press` | click the **contact-sheet book** (or **Press** pill) | Book slides from its desk spot to (1.70, 0.42) on the light table and the cover hinges 180°, camera flies to the open spread (halfW 3.02 × halfH 2.32), and `.press-host` is projected over the spread quad each frame via `stage.placeOverlay()` — left page **Exhibitions** (5 solo + 3 group shows with year/venue/city/note), right page **In print** (5 press quotes) with an *Open tearsheet CV* button. Under 760 px wide or portrait aspect the spread switches to **Exhibitions / Press tabs** and expands to ≥93 vw × 64 vh. |
| `booking` | click the **canisters / grease pencil** (or **Book** pill) | Camera glides onto the canisters (left), the **Booking & Rates** paper docket slides in (right / bottom sheet): 4 rate rows, **Copy email**, **Tearsheet CV**, and a validated 6-field form. |
| `sheet` (dialog) | click any **slide** on the light table (or **Slides** pill) | Native `<dialog>` editorial series sheet: photograph, series number / format, serif title, place + year, mono meta table (camera · lens · film · exposure · print), the photographer's note, **Prev / Next** (`←` / `→` cycle all 8, wrapping) and a 44 px close. `Esc` / backdrop click closes; focus returns to the page. |
| `cv` (dialog) | **Tearsheet CV** from the booking panel or the press spread | Printable one-page CV `<dialog>`: practice rows, selected clients, solo + group exhibitions, press quotes, teaching, footer. **Print** calls `window.print()`; `@media print` hides the desk and prints only the CV sheet. |

### Input summary

- **Mouse / touch**: pointer-drag on the light-table glass = move the loupe; drag elsewhere on the desk = pan; click / tap = open. Touch users tap slides directly (the loupe drags while the finger moves on the glass and never triggers a click when moved > 9 px).
- **Keyboard**: `Tab` reaches every pill (44 px, amber `:focus-visible` ring, instant); `Esc` = back from any zoomed view or closes a dialog; `L` toggles the light-table mode; inside the series dialog `←` / `→` step through slides.
- **Reduced motion** (`prefers-reduced-motion: reduce`): every spring **snaps** to its target on the next frame (camera pose, light mode, book slide + cover, loupe, shutter blades held for one rendered frame), the lightbox breathing and loupe bob stop, faithful idle frames are pixel-identical (`changedFrac 0.00000`, `meanAbs 0`), and every CSS transition / animation is cut to `0.01 ms`.

### Chrome (radical restraint)

- Top-right, one line: **Slides · Gear · Press · Book · Light** pills (glass graphite, 44 px, 16 px blur) — `Light` carries a pilot dot (white ↔ crimson) and `aria-pressed` / `data-light` reflect the mode. On narrow phones the pill row moves to the bottom, lifted 54 px so it clears a preview-shell badge.
- Top-left (zoomed views only): **Back to desk** pill with a lucide arrow.
- Bottom-centre: **one** whisper hint pill, contextual per view (hidden on narrow/short screens for sub-views where a sheet is present).
- One **toast** pill for confirmations (`Copied studio@camillebeauregard.example`, `Shutter fired · 1/125 s · f/5.6`, `Copied brief CB-26-####`).
- No HUD boxes, no telemetry, no fake clocks/coordinates, no uppercase eyebrows, no counters.

---

## 3. Architecture

```
templates/desk-photo-camille-vue/
├── index.html                     meta, OG, inline SVG favicon (lightbox with 4 slides)
├── package.json · vite.config.js · sandbox.config.json
├── src/
│   ├── main.js                    mount + CSS import order
│   ├── App.vue                    DeskApp ↔ FallbackPortfolio on WebGL failure
│   ├── data/portfolio.js          PERSON, SLIDES (8), GEAR, CLIENTS, EXHIBITIONS, PRESS, RATES, CV
│   ├── assets/photos/             8 slide WebPs + 1 contact-print WebP (inlined at build, ~574 kB)
│   ├── components/
│   │   ├── DeskApp.vue            canvas + stage lifecycle + state + overlays + __desk debug API
│   │   ├── Chrome.vue             pills, back pill, hint pill, toast
│   │   ├── GearPanel.vue          Gear & Clients (dark glass side sheet / bottom sheet)
│   │   ├── PressSheet.vue         Exhibitions & Press spread (2 pages ↔ tabs when narrow)
│   │   ├── BookingPanel.vue       rates, copy email, tearsheet trigger, validated form, CB-26 receipt
│   │   ├── SlideDialog.vue        series `<dialog>` with prev/next + arrow keys
│   │   ├── TearsheetDialog.vue    printable CV `<dialog>`
│   │   └── FallbackPortfolio.vue  full semantic WebGL-off page
│   ├── lib/
│   │   ├── util.js                canvas helpers, seeded PRNG, image loader, fontsReady, copyText
│   │   ├── layout.js              LAYOUT + propsLayout(portrait) + slideLocal/World + spreadWorld
│   │   ├── textures.js            every procedural Canvas 2D texture (see §3.4)
│   │   ├── scene.js               all meshes, lights, materials, plateGeo(), buildNegRibbon()
│   │   ├── loupe.js               createLoupePainter() + clampLoupe()
│   │   └── stage.js               DeskStage: renderer, springs, poses, picking, loop, overlay, debug()
│   └── styles/                    tokens · app · chrome · panels · dialogs · fallback · fonts (inlined)
├── dist/                          index.html + 1 CSS + 1 JS (text-only; Define-API ready)
└── README.md
```

### 3.1 Camera rig (`stage.js`)

- `Spring(v, k, c)` semi-implicit integrator, substepped to ≤ 8 ms (≤ 48 substeps) so low frame rates stay stable.
- Camera channels: `camPos/camPosY/camPosZ`, `camTgt*`, `camUp*`, `camFov` (k 58–70, c 15.2–17), plus `panX/panZ` (k 105, c 21) and parallax `parX/parZ` (k 45, c 13).
- `framePose(center, halfW, halfH, tiltDeg, fov, shift)` fits any framing by `d = max(halfH / tan(fov/2), halfW / (tan(fov/2) · aspect))`; `shift.x / shift.z` are fractions of the visible half-extents used to push the subject left of a side panel (landscape) or above a bottom sheet (portrait). View targets: `desk` (cx 0.05, cz 0.10, halfW 9.3, halfH 5.85, tilt 12°, fov 35, ×1.025 margin) · `camera` (centre of the camera model via `localToWorld(0.52, 0.45, 0)`, halfH 2.34 / 2.62 on short screens, shift x 0.205–0.27; portrait halfW 2.5, shift z 0.58) · `press` (spread world centre = `bookPress.x + hingeX`, halfW 3.02, halfH 2.32, tilt 5°) · `booking` (canisters + 0.34, halfW 2.45, halfH 2.3, shift x 0.215; portrait halfW 2.6, shift z 0.70).
- Desktop and portrait layouts differ (`propsLayout(portrait)`): in portrait the camera sits top-centre (−0.72, −8.05), contact prints right of it, light table centre (y 0.36), negative strip + mounts mid, canisters bottom-left (−1.75, 7.4) and book bottom-right (2.5, 7.35); the desk view frames cx 0, cz 1.15, halfW 5.6, tilt 9°.

### 3.2 Object choreography

| Channel | Spring | Drives |
| --- | --- | --- |
| `lightT` | k 46, c 12.5 | `applyLight()` — glass emissive colour/intensity, halo colour/opacity, glow point light, hemisphere/key/fill lights, exposure, metal `envMapIntensity`, slide emissive colour/intensity/base colour, rocker tilt (+ 0.6 rad), rocker emissive, pilot LED, lens sheen. 5500 K targets: glass `#F0F4F8` emissive 1.52, glow light 15, key 1.42. Safelight targets: glass `#D9383A` emissive 0.27, glow 3.1, key 0.4, slides tinted `#FF5A52`. |
| `bookT` | k 82, c 19 | book position lerp(desk spot → `bookPress` 1.70, 0.42, y 0.386) |
| `coverT` | k 138, c 21 | `coverPivot.rotation.z = coverT · π` (cover lands flat to the left of the hinge at x = −1.36) |
| `shutterT` | k 260, c 26 | shutter disc opacity (`shutterDiscMat`), 6 blade spokes (`bladeGrp`), aperture ring `rotation.x` + 0.17 rad tick, shutter button press 0.024; held for 3 rendered frames (2 when reduced) so the click is visible even on slow software GL |
| `loupeSX / loupeSZ` | k 78, c 19 | loupe world position (clamped to glass − 0.62 / 0.60) + loupe painter redraw; gentle y bob 0.006 (off when reduced) |
| `lifts[]` | k 210, c 25 | 8 slides (+0.052 y, 1.4 % scale, 0.012 rad), camera (+0.055 y, 0.014 rad roll), book (+0.05), canisters (+0.05), power (rocker glow) |

Shadow map is `autoUpdate = false`; it refreshes only on frames where an animated spring is still moving (plus the first 4 frames).

### 3.3 Picking & hit regions

- `stage.pickAt(clientX, clientY)` ray-casts `hitMeshes` (slide boxes → `{hit:'slide', index}`, power plate/rocker/LED/invisible 0.95 × 0.56 hit pad → `power`, every camera part → `camera`, book block/spine/cover → `book`, tray + 3 canisters + every pencil part → `bookings`). The loupe is deliberately not pickable so the slides beneath it stay clickable.
- `stage.glassPointAt()` intersects the ray with the glass plane (y = 0.372) and clamps to the glass rectangle, so the loupe follows the pointer even in the gaps between slides.
- Hover is emitted as `slide:i`, `power`, `camera`, `book`, `bookings`; clicking a slide sets `slideIndex` (the loupe's rest target) and calls up `onOpenSlide(i)`.

### 3.4 Procedural textures (all Canvas 2D in `textures.js`, seeded with mulberry32)

| Texture | Canvas | Notes |
| --- | --- | --- |
| `texDesk` | 2048×1280 | graphite base, satin radial sheen, 46 anodised bands, 8 100 brushed streaks, diagonal highlight, 14 hairline scratches, 2 600 dust specks, dark rim |
| `texTableTop` | 1700×892 | frame anodising + print (`BEAUREGARD SLIDE VIEWER LT·2`, `ATELIER BEAUREGARD — LYON`, `8 × 35 mm / 6×6 · 5500 K · 12 V`), recessed glass well shadow/lip, 4 slot screws |
| `texGlass` | 1024×512 | frosted lightbox diffusion (70 soft blots + speckle + cooler edges) — map + emissiveMap |
| `texSlide` ×8 | 660×474 / 520×520 | mount surface + bevel + window (photo cover-cropped, lip shadow, glass sheen) + mount print (`CB-26 · 0n`, film stock, frame code, format) + red grease-pencil mark + separate emissiveMap (window only) |
| `texLeatherBook` | 800×1064 | pebbled leather (5 200 grains), blind-tooled frame, foil frame icon + serif `CONTACT / SHEETS`, name, years, wax monogram, corner scuffs |
| `texCoverInside` | 800×1064 | B&W contact sheet: 12 grayscale frames in a film strip with sprockets + red ring |
| `texBookPages`, `texPageEdge` | 760×1008, 128×128 | inner page with gutter shadow + footer; stacked-paper edges |
| `texCameraTop` | 1024×640 | satin brushed silver, bevels, glass viewfinder + rangefinder + sensor windows, engraved `HALDEN / R·1 No. 618442 / 0.722× / LYON / MADE 1961`, shoe outline, 4 screws |
| `texLensText`, `texApertureRing`, `texKnurl`, `texDialTop`, `texLensGlass`, `texPebble` | 1024×128 … 64×32 | engraved name ring, numbered aperture ring (`2 … 22`), knurling, shutter-speed dial (`B 1 2 4 8 15 30 60 125` + red index), coated front element, camera leatherette |
| `texCanister` ×3 | 640×300 | centred stock labels (Ambre 400 / Onyx 800 / Halide 125), crimson hairline, metal rims, side barcodes |
| `texCanisterLid`, `texTray` | 256×256, 1000×512 | spool-hub lid; `Archive strip`, `FILM ARCHIVE · 3 × 36 EXP · 35 mm · C-41`, `RESERVE → BOOK`, canister beds |
| `texPrintFull` ×2 | 900×720 | B&W contact prints with white border, mono caption, red wax ring |
| `texMountBlank` | 512×368 | loose slide mount with blank film window |
| `texNegStrip` | 2048×184 | amber negative strip: 5 inverted frames (`invert + sepia + saturate + hue-rotate`), 84 punched sprocket holes, edge code |
| `texLoupeSheen`, `texGlowSpill`, `texPowerPlate` | 256×256, 512×269, 384×200 | lens glint/rim shadow, blurred halo, `POWER · 5500 K · SAFE` plate |

### 3.5 Loupe painter (`loupe.js`)

A 384 px canvas is painted only when the loupe moves or the light mode changes. Given the loupe centre in table-local coords it maps a 0.576-world-unit square at 666 px/unit: frosted glass base (white → deep red), the slide under the lens (mount colour + grain pattern), the window region drawn straight from the 960×640 / 800×800 source photograph with safelight filter, a backlight bloom, the window lip, a safelight wash and a rim-vignette. In `stage.js` the result is a `CanvasTexture` (`LinearFilter`, no mipmaps) on a `MeshBasicMaterial` disc tucked under the brass ring, with a separate transparent sheen disc on top.

### 3.6 State & events

`DeskStage` emits `{ view, light, slideIndex, hover, overlayReady, reduced, portrait }` through `onChange` (diffed) → `Object.assign` into `DeskApp`'s reactive `state`. Callbacks up: `onOpenSlide(i)`, `onShutter('enter' | 'again')`, `onToast(msg)`, `onLight(mode)`. `window.__desk` exposes `get()`, `slide(i)`, `power()`, `camera()`, `book()`, `bookings()`, `openSheet(i)`, `closeSheet()`, `go(v)`, `toggleLight()`, `stage` for the harness.

---

## 4. Design system

### Palette (cool-dark darkroom — no warm cream, no pure black)

| Token | Hex | Use |
| --- | --- | --- |
| Anodised Graphite | `#181A1E` | table, base chrome glass, body copy backdrop |
| Graphite 2 / 3 | `#20242A` / `#2A2F36` | frame anodising, raised surfaces, hover pill |
| Lightbox White | `#F0F4F8` | glass glow, paper dockets, book pages, primary pill, CV sheet |
| Kodak Amber | `#F29F05` (+ ink `#9A5E00`) | pilot LED, amber slide mount, mono labels, successes, focus ring |
| Safe-Light Crimson | `#D9383A` (+ deep `#B8292E`) | safelight mode, grease pencil, ribbon, submit button, wax marks |
| Brushed Silver | `#BCC2C9` | camera plates, loupe-adjacent metal, secondary mono text |
| Ink | `#16181C` | text on light surfaces |

60-30-10: graphite 60 / lightbox white 30 / amber + crimson 10.

### Typography (self-hosted inlined WOFF2 in `src/styles/fonts.css`, 0 runtime font requests)

- **Instrument Serif** 400 + italic — desk titles, panel titles, series titles, press quotes, numbers, CV headline.
- **Instrument Sans** 400–700 (+ italic) — UI pills, body copy, forms, client names.
- **DM Mono** 400/500 (+ italic) — technical labels (`camera`, `lens`, `film`), receipts `CB-26-####`, captions, frame codes, mount print.

### Craft rules applied (`ui-skills-craft-rules.md` + `fwa-2026-spatial-archive-and-playful-ui.md`)

- `@media (hover: hover)` wraps **every** `:hover` rule (14 hover rules, 0 outside); `-webkit-tap-highlight-color: transparent`; `:active { transform: scale(0.96) }` on pills, buttons, arrows, submit (10 rules); instant amber `:focus-visible` ring.
- `overscroll-behavior: contain` on every scrollable panel, spread page, dialog and receipt (5 dialog/scroll rules + 2 panel rules).
- No `ease-in`, no `scale(0)` opens; crisp `cubic-bezier(0.22, 1, 0.36, 1)` eases; dialogs grow from `scale(0.97)` + `translateY(10px)` in 280 ms.
- All interactive targets ≥ 44 × 44 px (pills 44, close 44, arrows 44, ink buttons 44, submit 48, inputs min-height 44, tabs 44, spread tearsheet button 44).
- `text-wrap: balance` on headings/quotes, `pretty` on body copy; `font-variant-numeric: tabular-nums` on years, receipts, prices, counters; images carry width/height + `aspect-ratio` frames (CLS ≤ 0.0007 on every profile).
- Concentric radii: 22 px panels with 12–14 px controls; 24 px dialog with 12 px image frame.
- One icon library (`lucide-vue-next`, 1.5–2.6 px strokes, `currentColor`).

---

## 5. Accessibility & graceful fallback

- Canvas has `role="img"` + descriptive `aria-label`; an `.sr-only` outline lists the photographer, the eight slides with full meta and how to operate the desk.
- `Chrome` pills use `aria-pressed`; `Light` has a stateful `aria-label`; hint pill is `aria-live="polite"`; toast is `role="status"`.
- Dialogs are native `<dialog>` (`showModal`, focus lands on the close button, `Esc` closes, backdrop click closes, focus restores); the press overlay is `inert` + `visibility: hidden` unless active.
- Form: visible `<label>`s, `aria-invalid` + `aria-describedby` on error, `role="alert"` inline errors, focus moves to the receipt (`tabindex="-1"`, `role="status"`) on success.
- **WebGL-off fallback** (`FallbackPortfolio.vue`): when `DeskStage.init()` fails (no WebGL context), `App.vue` swaps in a calm, scrollable editorial page with every piece of content — hero, eight slide cards with full-size photos and meta, gear + clients, exhibitions + press, rates + mailto + tearsheet dialog. Verified with `getContext('webgl*') → null` on both local and live (8/8 checks, 8 photos `naturalWidth > 0`, 0 overflow, 0 errors).

---

## 6. Responsive behaviour

| Profile | Layout |
| --- | --- |
| Desktop `1440×900` | Pills top-right; panels right side (462 px, top 72 → bottom 16); press spread projected 1065 × 685 px; hint bottom-centre |
| Mobile `390×844` (touch) | Portrait composition (camera top, light table centre, canisters + book bottom); pill row at the bottom lifted 54 px; hint above it; panels become bottom sheets ending above the pill row; press spread = tabs + one page, 368 × 532 px; series/CV dialogs stack to one column; loupe drags on the table, taps open slides |
| Landscape `844×390` (touch) | Desktop-style landscape composition; pills top-right; side panels 356 px wide, bottom 54 px; press spread fills 773 × 268 px (scrolls); hint hidden in sub-views |
| Reduced motion `1440×900` | All springs snap on the next frame; idle frames pixel-identical; CSS motion cut to 0.01 ms |

---

## 7. Performance & robustness notes

- Renderer: WebGL2, `antialias: true`, pixel ratio ≤ 1.75, `ACESFilmicToneMapping`, `outputColorSpace = SRGB`, shadow map 2048 `PCFShadowMap` with `autoUpdate=false`.
- Scene cost: **182 draw calls · 11 352 triangles · 46 textures**, texture build ≈ 230–460 ms, PMREM `RoomEnvironment` reflection applied **only** to metal materials (metalness ≥ 0.45) — the large matte surfaces skip env sampling so the fragment shader stays light.
- The loupe canvas only re-paints when its key changes; the shadow map only re-renders while springs move; the GSAP-free loop is one `requestAnimationFrame`.
- Context-loss handling: `webglcontextlost` is `preventDefault()`ed and counted; `webglcontextrestored` re-uploads textures and refreshes the shadow map.
- `?aa=0` and `?shadow=off` query switches exist for low-power diagnostics (verification runs the shipped defaults).
- Software-GL note: in the headless SwiftShader harness the scene runs at ~1.7 fps (≈2.3 fps desktop with `?aa=0`), so the verification suite uses spring-settled polling (`waitSettled`, `waitLoupe`, `waitFrames`) and short browser sessions.

---

## 8. Verification

```sh
# local dist (4 profiles, one per run to keep browser sessions short)
cd /workspace/desk-photo-verify
CFG_FILTER=desktop MERGE=0 ./run.sh verify.mjs
CFG_FILTER=mobile MERGE=1 ./run.sh verify.mjs
CFG_FILTER=landscape MERGE=1 ./run.sh verify.mjs
CFG_FILTER=reduced MERGE=1 ./run.sh verify.mjs
./run.sh fallback.mjs

# live csb.app
URL=https://qlgs9g.csb.app/ TAG=live CFG_FILTER=desktop MERGE=0 ./run.sh verify.mjs
URL=https://qlgs9g.csb.app/ TAG=live CFG_FILTER=mobile MERGE=1 ./run.sh verify.mjs
URL=https://qlgs9g.csb.app/ TAG=live CFG_FILTER=landscape MERGE=1 ./run.sh verify.mjs
URL=https://qlgs9g.csb.app/ TAG=live CFG_FILTER=reduced MERGE=1 ./run.sh verify.mjs
URL=https://qlgs9g.csb.app/ TAG=live ./run.sh fallback.mjs
URL=https://qlgs9g.csb.app/ ./run.sh live-shots.mjs    # downloads/desk-photo-*.png
```

### Result matrix (final build — local dist and live `https://qlgs9g.csb.app/`)

| Profile | Checks (local) | Checks (live) | Failures | CLS (local / live) | Load (local / live) |
| --- | --- | --- | --- | --- | --- |
| desktop `1440×900` | 67 / 67 | 67 / 67 | 0 | 0.00031 / 0.00031 | 21.4 s / 19.1 s (SwiftShader) |
| mobile `390×844` touch | 64 / 64 | 64 / 64 | 0 | 0.00046 / 0.00000 | 10.6 s / 15.1 s |
| landscape `844×390` touch | 63 / 63 | 63 / 63 | 0 | 0.00000 / 0.00069 | 17.7 s / 17.7 s |
| reduced `1440×900` | 69 / 69 | 69 / 69 | 0 | 0.00020 / 0.00031 | 28.1 s / 22.1 s |
| **WebGL-off fallback** | 8 / 8 | 8 / 8 | 0 | — | — |
| **Total** | **263 / 263** | **263 / 263** | **0** | < 0.02 | — |

Reports: `desk-photo-verify/verify-local.json`, `verify-live.json`, `fallback-local.json`, `fallback-live.json`; per-check logs `v-*.log`.

### Measured proofs (live desktop, from `verify-live.json`)

| Signal | Measured |
| --- | --- |
| Hero pixels (1440×900) | lumMean 72.4 · lumStd 65.7 · chromaFrac 0.1196 · brightFrac 0.1233 · **3 048 unique colours** |
| Ambient breathing (two idle frames) | changedFrac 0.0006, meanAbs 0.66 (subtle) — reduced profile: **changedFrac 0, meanAbs 0** (pixel-identical) |
| Loupe hover | `slideIndex` 3, hover `slide:3`, slide lifts to y 0.453, loupe converges to target within 0.025 (reduced: exact) |
| Loupe drag (slide 02 → 07) | loupe (−2.76, −0.71) → (0.932, 0.717) = target; pixel diff changedFrac 0.0912, meanAbs 9.23 |
| Light toggle (power switch, 5500 K → safelight) | **changedFrac 0.80444, meanAbs 57.61, maxDelta 250**; glass sample R 84.8 / B 21.2 (R/B = 4.0); Light pill `aria-pressed=false`, `data-light=safe` |
| Shutter click | view `desk` → `camera`, `shutterFires` 1, **`shutterPeak` 1.0**, DOM flash animation running (`flashAnims` 1); second click → `shutterFires` 2 |
| Book → press | `bookT` 0.99+, `coverT` 0.99+, camera travel > 4 units; projected spread **1065 × 685 px** at (187, 116) (mobile 368 × 532; landscape 773 × 268) |
| Booking receipt | e.g. `CB-26-1217` (regex `^CB-26-\d{4}$`), 4 inline errors before fill, mailto `mailto:studio@camillebeauregard.example?subject=Booking CB-26-…`, clipboard brief contains ref + name + brief; copy email clipboard = `studio@camillebeauregard.example` |
| Targets / CSSOM audit | pills 44 px (5 on one row), 0 hover rules outside `@media (hover: hover)`, 0 `ease-in`, 0 `scale(0)`, 10 `:active` scale(0.96) rules, `overscroll-behavior: contain` on 5 scroll surfaces + 2 panels, reduced-motion block present |
| Errors | 0 console errors, 0 page errors, 0 failed requests, 0 external requests (local; on live only the preview shell's own Inter + sandbox hooks are filtered) |
| WebGL context | 0 losses, 0 restores in every phase |

---

## 9. Deploy

```sh
cd /workspace/templates/desk-photo-camille-vue && npx vite build
python3 /workspace/desk-photo-verify/deploy.py
```

The static `dist/` (4 files: `index.html`, `assets/index-*.js` 1.49 MB, `assets/style-*.css` 237 kB, `sandbox.config.json`; 1.73 M chars, all UTF-8 text — WOFF2 fonts and the nine WebP photographs are data URIs) is posted to `https://codesandbox.io/api/v1/sandboxes/define?json=1`. Current deployment: **sandbox `qlgs9g` → https://qlgs9g.csb.app/ · editor https://codesandbox.io/s/qlgs9g** (`desk-photo-verify/deploy.json`). csb.app shows its own preview gate and an "Open Sandbox" badge in the bottom-right corner; the mobile pill row is lifted 54 px so it never collides with that badge.

---

## 10. Originality & assets

- **Original identity**: Camille Beauregard, Atelier Beauregard (Lyon), the cameras **Halden R·1** (1961) and **Orvane 7** (1968), the films **Ambre 160 / 400, Halide 125, Onyx 800, Crimson 3200**, clients (*Le Carreau, Revue Vingt, Théâtre des Célestins, Musée Gadagne, Atelier Vasseur, Cafés Bonnard, Les Nuits Claires, Ambre Films, Radio Lacustre, Ville de Lyon*), venues and press titles are all fictional. Nothing is copied from Desk #1 (#161 Mina Park) or any real photographer or camera brand.
- **No laptop, no pink folder, no matcha** — Desk #2 is a light table with slides, loupe, rangefinder, contact-sheet book, film canisters and grease pencil.
- **Imagery**: 9 real photographs under the **Pexels License** (free for commercial use, attribution not required — credited here for provenance), downloaded at `w=1600`, cropped to the slide aspect and exported to WebP (q 76), then inlined as data URIs. No generative imagery.

| File (`src/assets/photos/`) | Size | Slide / use | Pexels photo | Photographer | Source |
| --- | --- | --- | --- | --- | --- |
| `slide-low-country.webp` | 960×640 | 01 Low Country | 30912412 — Solitary Tree in Misty Klampenborg Field | Lars H Knudsen | https://www.pexels.com/photo/solitary-tree-in-misty-klampenborg-field-30912412/ |
| `slide-last-crossing.webp` | 960×640 | 02 Last Crossing | 30407743 — Seattle Ferry at Twilight with Dramatic Sky | Josh Hild | https://www.pexels.com/photo/seattle-ferry-at-twilight-with-dramatic-sky-30407743/ |
| `slide-saltlight.webp` | 800×800 | 03 Saltlight (6×6) | 37228820 — Woman Reflecting on Uyuni Salt Flats at Sunset | Mycroft Roxton | https://www.pexels.com/photo/woman-reflecting-on-uyuni-salt-flats-at-sunset-37228820/ |
| `slide-high-fog.webp` | 960×640 | 04 High Fog | 29442899 — Stunning Aerial View of Fog Over Mountain Valley at Dawn | Sergio Zhukov | https://www.pexels.com/photo/stunning-aerial-view-of-fog-over-mountain-valley-at-dawn-29442899/ |
| `slide-orchard-hours.webp` | 960×640 | 05 Orchard Hours | 40233643 — Farmer Picking Apples in an Orchard | Adem Albayrak | https://www.pexels.com/photo/farmer-picking-apples-in-an-orchard-40233643/ |
| `slide-printers.webp` | 800×800 | 06 The Printers (6×6) | 4140908 — Crop faceless person with letterpress template in typography | Erik Mclean | https://www.pexels.com/photo/crop-faceless-person-with-letterpress-template-in-typography-4140908/ |
| `slide-rainline.webp` | 960×640 | 07 Rainline | 41467511 — Nighttime City Tram with Reflective Streets | Marco F. | https://www.pexels.com/photo/nighttime-city-tram-with-reflective-streets-41467511/ |
| `slide-stone-steps.webp` | 800×800 | 08 Stone Steps (6×6) | 36323781 — Charming Narrow Alleyway in Symi, Greece | Lydia Griva | https://www.pexels.com/photo/charming-narrow-alleyway-in-symi-greece-36323781/ |
| `print-bicycle.webp` | 900×600 | contact prints (corner) + negative strip frames | 37223768 — Black and White Urban Street Scene with Bicycle | Juan Pablo Daniel | https://www.pexels.com/photo/black-and-white-urban-street-scene-with-bicycle-37223768/ |

- **Fonts**: Instrument Serif, Instrument Sans (Instrument, SIL OFL 1.1) · DM Mono (Colophon Foundry, SIL OFL 1.1) — fetched once from Google Fonts by `desk-photo-work/fetch_fonts.py` and inlined as WOFF2 data URIs.
- **Work / verify folders** (not part of the template): `desk-photo-work/` (raw Pexels downloads, `prep_photos.py`, `fetch_fonts.py`, fonts, candidate sheets) and `desk-photo-verify/` (`verify.mjs`, `fallback.mjs`, `live-shots.mjs`, `deploy.py`, `lib.mjs`, `png.mjs`, `serve-lib.mjs`, `run.sh`, logs, `shots/`, `verify-*.json`).

---

## 11. Search index, aliases & typo-tolerance

**Primary keywords**: photographer portfolio template, photographer desk portfolio, light table portfolio, lightbox portfolio, slide lightbox, 3D desk portfolio, top-down 3D desk, interactive 3D portfolio, tactile desk, vue 3 portfolio, vue 3.5 portfolio, vite portfolio, three.js portfolio, three r170, WebGL portfolio, darkroom portfolio, rangefinder portfolio, camera desk portfolio, loupe magnifier, contact sheet book, contact sheets, film canisters, grease pencil, safelight, safelight red, 5500K lightbox, slide viewer, medium format portfolio, 6x6 portfolio, 35mm portfolio, editorial photographer portfolio, documentary photographer portfolio, template 166, #166, desk #2, desk photo.

**People / brands on the page**: Camille Beauregard, Atelier Beauregard, Halden R·1, Orvane 7, Ambre 160, Ambre 400, Halide 125, Onyx 800, Crimson 3200, Low Country, Last Crossing, Saltlight, High Fog, Orchard Hours, The Printers, Rainline, Stone Steps, Le Carreau, Revue Vingt, Théâtre des Célestins, Musée Gadagne, Atelier Vasseur, Cafés Bonnard, Les Nuits Claires, Ambre Films, Radio Lacustre, Ville de Lyon. Booking reference prefix `CB-26-` / `CB-26-####`.

**Aliases & common misspellings (for the main site's search)**:
- camile, camill, camille beaureguard, beauregard, beuregard, beaugard, beauregarde, camille beauregard desk, camille photographer, camille light table
- photograper, photgrapher, photographer desk, photog desk, photographer portfolo, photography portfoilio, photog lightbox, photographe lyon
- light tabel, lighttable, light boxe, lightbox, light-box, slide veiwer, slideviewer, slide viewer desk, light table desk, negatoscope, lightable
- loupe, magnifing glass, magnifyer, magnifying lens, loupe maginfier, 3d loupe, brass loupe, glass loupe
- range finder, rangfinder, rangefinder camera, camera desk, shuttter click, shutter click, halden camera, orvane camera, 6x6 camera, mediumformat, medium-format, 35mm slides, diapositive, slides on lightbox
- contact sheeet, contactsheet, contact sheet book, leather book, exhibitions press, exhibition and press spread, press clippings, editorial series sheet
- safelight, safe light, safelite, red light mode, darkroom red, 5500 k, 5500k light, lightbox toggle, day mode, red mode
- film canisters, film canister strip, canister, grease pencile, grease pencil, red pencil, wax pencil, chinar, china marker, booking form, bookink, book a shoot, tearsheet cv, tear sheet, resume cv, rates, pricing, CB-26 receipt, mailto draft
- vue3 portfolio, vuejs portfolio, vue 3.5, vite 5, threejs, three.js r170, webgl desk, webgl fallback, reduced motion, prefers-reduced-motion
- templat 166, templete 166, #166 template, 166 photographer, desk2, desk 2 photographer

---

## 12. FAQ / gotchas

- **Why does the loupe show a photo and not just glass?** The loupe's lens disc is a `CanvasTexture` re-painted by `loupe.js` from the raw slide photographs (not a render target), so magnification is pixel-crisp and cheap; the orientation is the standard `flipY` canvas mapping on a `CircleGeometry` rotated `-π/2` around X.
- **Why is the desk dark at the corners?** Vignette in `texDesk` (radial stop to `rgba(6,7,9,0.56)`) plus ACES tone mapping; the light-table halo adds `glowMat` (additive) around the box.
- **Why do canisters read left-to-right?** `CylinderGeometry` `u` wraps the circumference; the mesh is rotated `z = π` so `u = 0.5` sits on top and text flows left → right; the label design is centred in canvas x 160–480 (the top-facing band).
- **Why does the book move?** In the `press` view the book lerps to `bookPress` (1.70, 0.42, y 0.386) on top of the light table so the open spread is centred for the camera; `Back to desk` folds the cover and returns it.
- **Why is the mobile pill row lifted?** csb.app's preview shell draws a 118 × 36 "Open Sandbox" badge in the bottom-right corner; lifting the row 54 px keeps every pill clear of it.
- **WebGL off / context creation failed** → `App.vue` shows `FallbackPortfolio` (full text + photos), tested by nulling `getContext('webgl*')`.
- **Verification timing**: SwiftShader renders at ~1.7 fps; every wait in `verify.mjs` polls spring-settled state rather than sleeping a fixed time.
- **`window.print()` during tests** blocks headless Chromium; the harness stubs it before clicking Print.
- **Nothing is sent from the test form**: the booking form validates on the desk, produces the `CB-26-####` receipt and a `mailto:` draft — it never posts anywhere.

---

## 13. Series context & changelog

- **Series**: *10-different-kinds 3D tactile desk series* — #161 Mina Park (Computer Science student, React; `templates/mina-park-desk-react`), **#166 Camille Beauregard (Photographer, Vue; this template)**, #167 Matteo Ferretti (Chef, Next.js; `templates/desk-chef-matteo-nextjs`). Shared DNA: top-down spring-camera 3D desk, five interactive props, whisper chrome, 44 px targets, reduced-motion snapping, WebGL-off fallback, Playwright verification on four profiles, deep typo-tolerant README.
- **Build log (2026-12-26)**: assets sourced (9 Pexels photos cropped to 5 × 3:2 + 3 squares + 1 print; 3 OFL type families inlined) → layout + textures + scene + stage written → first render → fixes (desk texture double-wrap bug, loupe `flipY`, negative-strip UV axes, canister label centring, loupe ring/lens heights, camera plate exposure, safelight intensity, portrait compositions, mobile bottom-sheet/badge clearance, shutter hold for slow frames) → local verification 263/263 → deploy `qlgs9g` → live verification 263/263 + fallback 8/8 → screenshots `downloads/desk-photo-live.png`, `-safelight.png`, `-sheet.png`, `-mobile.png`.
