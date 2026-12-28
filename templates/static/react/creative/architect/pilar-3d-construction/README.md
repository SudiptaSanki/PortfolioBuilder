# PILAR · 3D Construction & Structural Engineering

An original, studio-grade **3D construction & structural engineering** website built in **React 18 + Vite 5 + Three.js (0.170)**. It recreates the **exact 8 scroll mechanics** of `@WebLoved`'s viral 3D construction site — but with PILAR's own brand, copy, models, engineering data and a deliberately clean mobile-first UI.

| | |
|---|---|
| **Live preview** | https://p4wtgt.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/p4wtgt |
| **Folder** | `templates/pilar-3d-construction/` |
| **Stack** | React 18.3 · Vite 5.4 · Three.js 0.170 · self-hosted WOFF2 · zero runtime CSS/JS libraries beyond React + Three |
| **Hero architecture** | Full-bleed 3D stage with centered PILAR wordmark — the `I` is a real 3D extruded HEB 220 steel section that a crane lifts out on scroll (non-split; no left-text/right-image hero) |
| **Palette** | Asphalt Charcoal `#0B0E13` (60%) · Blueprint Concrete `#F3F5F8` (30%) · Crane Amber `#F97316` + Structural Cyan `#38BDF8` (10%) |
| **Type** | Archivo Black (display) · Space Grotesk (body) · IBM Plex Mono (telemetry) — latin WOFF2 inlined as data URIs in `src/fonts.css` |
| **Experience length** | `760vh` pinned stage with 4 scroll acts: Lift → Road → Portal → 72-frame Build |
| **Frames** | 72 reused QA-patched WebP frames from `templates/kestrel-structural-frames/public/frames/` (960×540, 2.37 MB), inlined as data URIs in an async JS chunk |
| **Live verification** | 135 / 135 checks passed on the live `csb.app` build across `1440×900`, `390×844`, `844×390` and `prefers-reduced-motion: reduce` |
| **Screenshots** | `downloads/pilar-3d-hero-live.png`, `downloads/pilar-3d-truck-live.png`, `downloads/pilar-3d-tower-live.png`, `downloads/pilar-3d-mobile-live.png` |
| **Archive** | No zip was created (as requested) |

---

## 1. The 8 exact mechanics — what is built and how it works

All mechanics live in `src/components/ExperienceStage.jsx` (single pinned stage, scroll progress `p ∈ [0,1]`) plus three scene modules. Debug telemetry is exposed on `window.__pilar` for verification.

### 1. Logo `I` as a real 3D HEB 220 steel beam
- `src/components/HeroScene.jsx` builds an extruded **I-section** (`THREE.Shape` + `THREE.ExtrudeGeometry`): normalized width `0.50`, height `1.00`, flange `0.16`, web half-width `0.072`, extrusion depth `0.30`, with bevels (`bevelSize 0.012`, `bevelThickness 0.014`, 2 segments).
- The DOM wordmark renders `P` + an empty `.beam-slot` + `LAR`, so the WebGL beam slots exactly into the typographic `I` at scroll 0. The slot is measured with `getBoundingClientRect()` and mapped into camera world space (`wpp = visibleHeight / viewportHeight`, `baseX/Y` from slot centre).
- Material: cool steel `MeshStandardMaterial` (`#a9c2dc`, metalness `0.56`, roughness `0.34`, `envMapIntensity 0.85`, subtle emissive) with a procedural PMREM environment map, warm crane key, cyan rim and cool top light. An emissive amber weld seam runs up the web front/back.
- On scroll, `lift = smoothstep(0.42, 1, heroRaw)` carries the beam from its slot onto the hook; it turns (`rotation.y → -0.62 rad`, `rotation.x → 0.16`, `rotation.z → 0.07` plus pendulum) and rises up to `liftTravel = min(0.27·viewH, …)` world units, leaving a clean gap in `P LAR` behind it.
- A CSS fallback I-beam (`.beam-slot--fallback`) renders only if WebGL context creation fails.

### 2. Scroll-driven crane hook drop (no static rembg cutout)
- The crane cable, hook block, sheave, shank, curved hook, amber safety beacon and two slings are **real Three.js geometry** in `HeroScene.jsx`. There is no `hook.webp` or static cutout anywhere in this build.
- Scroll drop: `dropCable = lerp(SHORT_CABLE, LONG_CABLE, drop)` where `drop = smoothstep(0, 0.42, heroRaw)`. `LONG_CABLE` is computed from the live wordmark slot so the hook always lands exactly on the beam.
- Lift phase: `cableLength = lerp(dropCable, liftCable, lift)`; the cable cylinder scales and repositions to the physical distance, hook group follows `-cableLength`, and slings are aligned dynamically between the hook attach point and both beam flange corners.
- Pendulum: `cranePivot.rotation.z = Math.sin(t * 2) * 0.03` (ax = exactly ±0.03 rad); disabled under reduced motion (`swing = 0`).
- Debug: `window.__pilar.{heroP, heroDrop, heroLift, cableLength, cableShort, cableLong, swing, beamX, beamY, beamBaseX, beamBaseY, beamLifted}`.

### 3. Split-screen 3D truck + horizontal road
- **Top half** (`TruckScene.jsx`): a complete procedural Three.js semi-truck at origin — white/amber tractor cab (windshield, side glass, grille, mirrors, stacks, tanks, beacon, fifth wheel), charcoal container with branded corrugated side skins, 6 axles / 12 wheels, chrome locking bars, hinges, amber marker lamps, interior ribs, cargo bundles and contact shadow. The truck is static in world space; lane dashes, road texture offset, roadside barriers, street lamps, cantilever gantries and city blocks move toward the camera to sell forward travel.
- **Camera fit**: road framing is computed in `recalcFit()` from the real viewport, header height and `.road-panel.offsetTop`; it scales camera distance `k` and `setViewOffset` so the **entire truck including wheels** always sits above the road panel on desktop, portrait mobile and short landscape (measured `k`: `1.0` desktop, `1.507` at 390×844, `1.318` at 844×390).
- **Bottom half** (`RoadPanel` in `TruckScene.jsx` + `.road-panel` CSS): dark asphalt panel with moving lane dashes and a wide horizontal track — lead statement `STEEL STRUCTURES · CONCRETE · CIVIL`, four discipline cards (`STEEL STRUCTURES`, `CONCRETE & CAISSONS`, `CIVIL INFRASTRUCTURE`, `FACADE & ENVELOPE`), giant ghost indices, and an `END OF CARRIAGEWAY / PORTAL AHEAD` card.
- **Exact horizontal formula**: `translateX = -roadP * Math.max(0, trackWidth - window.innerWidth)`, applied to `.road-track` as `translate3d(...)`. Measured max shift: `887px` at 1440×900, `1107px` at 390×844, `628px` at 844×390. The track is clipped by `.road-panel` (`overflow:hidden`) and the page itself has zero horizontal overflow.
- The page "becomes the road": the panel top border is a dashed lane line driven by `--road-shift`, the track translates laterally while the truck drives above, and the top `truck-hud` shows live `KM xx / 36`.

### 4. True wheel rotation physics
- `distance = roadP * 360` world units. `WHEEL_RADIUS = 0.52` (m). Every one of the 12 wheels gets `rotation.x = -distance / WHEEL_RADIUS` each frame — no decorative spin, no slippage. Amber lug markers and five spokes make rotation visible.
- Debug: `window.__pilar.{roadP, travel, wheelRadius, wheelRotation}`; verified at multiple scroll positions that `wheelRotation === -travel / wheelRadius` and changes with scroll.

### 5. 110° container door portal fly-through
- `DOOR_OPEN_DEG = 110`; left and right door pivots are hinged at `x = ±1.25, z = 6.0` with real panels, ribs, locking bars, cams, hinges, amber hazard stripes and textured rear skins. `leftDoor.rotation.y = -openAngle`, `rightDoor.rotation.y = +openAngle`, where `openAngle = 110° × smoothstep(0, 0.5, portalP)`.
- Camera choreography over `portalP = segment(p, 0.50, 0.62)`:
  1. **Swing** (`smoothstep(0, 0.52, portalP)`): road chase pose → behind-truck `[0, 2.95, 15.4]`, looking at `[0, 2.65, 0.9]`; road-panel fades/slides away while the HUD flips to `PORTAL · DOOR 02` live degrees.
  2. **Fly** (`smoothstep(0.48, 0.98, portalP)`): camera moves from `[0, 2.95, 15.4]` to `[0, 2.68, 2.05]` — crossing the door plane at `z = 6.0` and entering the dark container — while `fov` opens from `38°` to `57°`.
- Inside the container: dark inner planes, structural ribs, side HEB cargo bundles, amber floor guide strips and two dim interior point lights create a visible tunnel before the cut.
- **Seamless dark swap**: `.portal-blackout` opacity = `smoothstep(0.70, 0.985, portalP) × (1 − smoothstep(0, 0.085, tlP))`. At `p = 0.62` the screen is fully dark while the truck layer covers the time-lapse; the time-lapse layer becomes visible underneath at `p ≥ 0.59` and is revealed as the blackout clears from `tlP 0 → 0.085`. The time-lapse layer is hidden (`opacity 0`, `visibility hidden`) before that so frame 1 never leaks during the hero→road crossfade.
- Debug: `doorAngleDeg`, `cameraPos`, `cameraFov`, `truckOffsetY`, `portalP`.

### 6. Scroll-scrubbed construction time-lapse (72 WebP frames)
- Reuses the verified, QA-patched frames from `templates/kestrel-structural-frames/public/frames/frame_001.webp … frame_072.webp` (960×540, 72 files). They include the earlier fixes for **frame 50** (sky blob/halo patch), **frames 56–57** (cross-dissolve crane dismantle), **frame 32** (spark burst), **frame 04** (melted excavators/trucks) and 9-storey continuity.
- `src/data/framesInline.js` imports every frame from `src/assets/frames`; Vite `assetsInlineLimit: 100000000` inlines them as `data:image/webp;base64,…` into one async chunk (`assets/frames-DOr7-FXv.js`, 3,167,853 chars) via a dynamic `import()` in `TimelapseScene.jsx`.
- Preload order: keyframes `1, 9, 18, 27, 36, 45, 54, 63, 72` in parallel, then the remaining 63 in batches of 8; no explicit `img.decode()` (avoids headless-Chromium decoder crashes on many data-URI WebPs). Nearest-loaded fallback prevents blank flashes.
- Canvas draw: object-fit `cover` math, DPR capped at 2, high-quality smoothing, rAF `damp()` interpolation (`lambda 14`; disabled under reduced motion), and the 2-frame cross-dissolve across the scene cut `frame 14 → frame 15` with a `0.34·sin(πt)` dark dip.
- `tlP = segment(p, 0.62, 1.0)`; frame index = `round(tlP × 71)` → `FRAME 01 / 72 … FRAME 72 / 72`. Debug: `{timelapseP, timelapseFrame, timelapseDrawn, timelapseTarget, timelapseLoaded, timelapseFallback, timelapseDissolve}`.

### 7. Day counter `001` → `640` + four phase milestones
- `day = Math.round(1 + tlP * 639)` rendered in Archivo Black in the time-lapse dock (`[data-day-counter]`), with a game-like progress rail and `FRAME xx / 72` telemetry.
- Four phases tick off at fixed day milestones (`src/data/site.js`):

| Phase | Days | Milestone | HUD state |
|---|---|---|---|
| `01 Excavation` | 001–096 | 6,400 m³ cut · piling mat | active day 1–96, then done |
| `02 Caissons & Slab` | 097–240 | 38 caissons · C40/50 raft | active day 97–240, then done |
| `03 Steel & Core` | 241–500 | 3,200 t HEB frame · 9 levels | active day 241–500, then done |
| `04 Facade & Handover` | 501–640 | 1,840 panels · final commissioning | active day 501–640 |

- Each phase shows a check mark when done, an amber bar when active, cyan bar when complete, day range and full name on desktop; compact `EXCAV / SLAB / STEEL / HANDOVER` labels on mobile/landscape.

### 8. Interactive 9-level floor picker
- Appears when `day ≥ 501` (final `Facade & Handover` phase, frame ≈ 57+) with opacity fading in over days 495–519. On desktop it sits as a floating panel bottom-right; on mobile/landscape it sits above the dock with 29px-tall pills.
- `.tower-hotspots` is positioned to the exact `object-fit: cover` frame rect computed from the stage size; `.tower-bounds` is `left 27.3% / top 5.4% / width 43.6% / height 82.4%` of the 960×540 frame and is **clipped to the tower silhouette** with `clip-path: polygon(41% 0%, 76% 9%, 99% 20%, 99% 95.5%, 1.5% 99%, 1.5% 18%, 30% 12%)`.
- **Invisible strips**: nine real `<button class="floor-strip">` elements stacked over `Level 09 → Level 01`, each with `aria-label`. Hover/focus sets `hovered`, lights one `.floor-glow` band (amber→cyan gradient, glow borders, `mix-blend-mode: screen`, screen-blend subtle), reveals the tower `L07` tag, and updates the `.floor-readout` label, e.g. **`Level 07 — Structural Bay · 1,420 m²`** with slab type and clear height.
- **Tappable pills**: nine `.floor-pill` buttons (`01…09`) mirror hover/focus and open the dialog on mobile/landscape.
- **Click/tap opens a native `<dialog class="floor-dialog">`**: Level 01–09 inspection sheet with gross area, clear height, live load, status, floor slab, primary frame and a `Back to tower` button. Esc, backdrop click, close ✕ and Back to tower all close it; focus moves to the close button on open.
- Level data (total 9): L1 Podium & Lobby 1,860 m² · L2 Structural Bay 1,740 m² · L3 1,710 m² · L4 1,680 m² · L5 1,600 m² · L6 1,520 m² · **L7 Structural Bay 1,420 m²** · L8 Sky Terrace 1,180 m² · L9 Plant & Crown 860 m².

---

## 2. Scroll choreography & stage mathematics

`STAGE` in `src/data/site.js`:

| Progress `p` | Act | Driving formulas |
|---|---|---|
| `0.00 → 0.14` | Hero hold + hook drop | `heroRaw = p / 0.18`; `drop = smoothstep(0, 0.42, heroRaw)`; beam sits in slot |
| `0.14 → 0.18` | Lift + crossfade to road | `lift = smoothstep(0.42, 1, heroRaw)`; hero fades `1 → 0`; truck/road fade in over the same window (dark stage behind, no frame leak) |
| `0.18 → 0.50` | Split-screen truck + road | `roadP = segment(p, 0.18, 0.50)`; `distance = roadP × 360`; `translateX = -roadP × (trackWidth − innerWidth)` |
| `0.50 → 0.62` | 110° portal fly-through | `portalP = segment(p, 0.50, 0.62)`; door opens 0→110° by `portalP 0.50`; camera swings then flies; blackout by `portalP 0.985` (`p ≈ 0.618`) |
| `0.62 → 1.00` | 72-frame time-lapse + day counter + floor picker | `tlP = segment(p, 0.62, 1)`; `frame = round(tlP × 71)`; `day = round(1 + tlP × 639)`; picker at `day ≥ 501` |

- Track height `760vh`; `.experience-stage` is `position: sticky; top: 0; height: 100svh; overflow: hidden`.
- Layer stack: time-lapse `z1` → truck `z2` → road panel `z4` → hero `z5` → blackout `z9` → header/drawer `z50/z80`.
- Only one WebGL scene renders at a time: hero is active for `p ≤ 0.215` (and re-activates correctly when scrolling back up), truck for the road/portal window, and the 2D time-lapse canvas only after `p > 0.575`. Two WebGL contexts exist (hero + truck), each capped at DPR ≤ 1.8 / 1.75.
- Scroll state is updated through one rAF-throttled scroll listener; HUD/React elements only re-render when `p` changes by `> 0.0002`.

---

## 3. Clean mobile UI & anti-clutter rules (the fix vs the previous build)

- **Hero at 390×844**: single compact 58px top bar with brand mark + hamburger (desktop nav, header CTA, `/STRUCTURAL` sub-label all hidden); only large `PILAR` wordmark, one-line `WE LIFT CITIES.` and `Scroll to lift` cue over the clean 3D stage. `.hero-eyebrow`, `.hero-sub`, `.hero-spec-tag`, `.hero-bottom`, `.hero-blueprint` are `display:none` below 900/768px, and stats/tickers live in the Method section and drawer instead.
- **Mobile hero overlap test**: Playwright compares bounding boxes of header, wordmark, headline and cue — all clear at 390×844 and 844×390.
- **Mobile road**: truck camera fit scales for portrait (`k = 1.507`) and landscape (`k = 1.318`); road panel starts at 45% portrait / 43% landscape; track cards are 246px wide with 238px min-height and ghost indices; `0px` page overflow and no dock/picker overlap.
- **Mobile time-lapse**: compact dock at 12px insets, day counter + active phase + frame meta on row one, four short phase segments on row two; floor pill panel above the dock at `bottom: 126px`, readout at top; dock and picker both fit 390px with no overlap.
- **Landscape 844×390**: 54px header, hero wordmark `22vh`, hero sub hidden, road panel top 43%, truck fit above panel, single-row compact dock (39px high), floor picker above dock, drawer scrollable with CTA reachable.
- **Mobile drawer**: right slide-over (`min(89vw, 390px)`), opens instantly for focus, focuses first control, traps Tab, closes on Escape/veil/close button, restores focus to burger and body scroll, auto-closes at ≥1080px. Reduced-motion-safe transitions.
- **Breakpoints**: 1079px (desktop nav → burger), 900px (compact dock/road/sections), 767px (mobile-specific hero/drawer/grids), `max-height: 520px and orientation: landscape` (short landscape phones).

---

## 4. Sections below the 3D experience

1. **`#method` — Method / Specs (light, `#F3F5F8`)**: section eyebrow `04 / METHOD / SPECS`, two-column headline/intro, 4-cell stats band (`640 days`, `9 storeys`, `42,000 m²`, `±1.5 mm`), 4-row editorial service ledger (`Steel Structures`, `Concrete & Caissons`, `Civil Infrastructure`, `Facade & Envelope`) with specs, plus a 4-step process strip (`Model → Lift → Pour → Hand over`).
2. **`#projects` — Selected Work (dark, `#0B0E13`)**: six real-photo project cards — Meridian Gateway, Arc Works Long-Span Roof, Northbank Core & Slabs, Quay Light Tower, Calder River Crossing, Eastline Underpass — with working filter pills (`All 6 / Steel 2 / Concrete 2 / Civil 2`, `aria-pressed`, live `SHOWING 0x / 06` count). Each card has code, category badge, location, year, blurb, metric and tag chips.
3. **`#contact` — Next Lift CTA band** and dark footer with experience/studio/contact columns.
4. **Bid dialog (`src/components/BidDialog.jsx`)**: native `<dialog>` opened from header, drawer, contact band and footer; fields name*, company, work email*, phone, project type*, site city/postcode*, required start date*, budget, notes. Validation: required fields, email regex, optional phone regex, start date at least **14 days from today**, **not Sunday**. Success replaces the form with a receipt and generated reference `PL-XXXXX` (5 chars from unambiguous alphabet, excludes I/O/0/1); reopening after a receipt gives a fresh form. Esc, ✕, Cancel and backdrop click close it.

---

## 5. Design system

| Token | Hex | Role |
|---|---|---|
| Asphalt Charcoal | `#0B0E13` | 60% — page ground, stage, dock, drawers, footer |
| Blueprint Concrete | `#F3F5F8` | 30% — light Method/Contact sections, display type on dark |
| Crane Safety Amber | `#F97316` | 10% — primary action, seam light, active phase, CTA (`#C2410C` amber text on light for AA contrast) |
| Structural Cyan | `#38BDF8` | 10% — telemetry, blueprint grid, links, cyan floor band |
| Steel | `#8B95A5` | secondary labels / meta |

- **No warm cream / terracotta / pure black**: base is cool charcoal blue, section ground is cool blueprint concrete; amber is a safety accent, not a cream/gold palette.
- **Type**: Archivo Black 400 for the PILAR wordmark, big numerals and headings; Space Grotesk 400–600 for body/UI; IBM Plex Mono 400–600 for every telemetry string, kicker, spec and day counter. All three families are self-hosted latin WOFF2 data URIs (`src/fonts.css`, 116 KB raw) and warmed with `document.fonts.load()` before React mounts to avoid FOIT/CLS; `main.jsx` waits up to 900ms.
- **Shape**: square corners on panels, inputs, cards and buttons (industrial); pill radius only for filter pills / floor pills / scroll cue.
- **Focus**: 2px cyan `:focus-visible` outlines; amber close-button hover states; skip link to `#method`.
- **CSS**: one hand-authored `src/styles/main.css` (~165 KB with fonts), custom properties, no framework, no runtime CSS-in-JS.

---

## 6. Real photography & frame provenance

### Project photos (Pexels, licence-free, pinned `&fm=jpg`, local copies)
All six photos were fetched at `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&cs=tinysrgb&w=900&fm=jpg`, verified HTTP 200, then center-cropped to 3:2, resized to 800×533 and recompressed to JPEG q74 progressive (44–94 KB each) in `src/assets/projects/`.

| File | Pexels ID | Source title |
|---|---|---|
| `meridian.jpg` | 10143241 | Tower cranes under night sky |
| `arcworks.jpg` | 31197870 | Structural steel frame against clear sky |
| `northbank.jpg` | 29152268 | Industrial construction site with concrete columns |
| `calder.jpg` | 39855722 | Massive bridge under construction with cranes |
| `quaylight.jpg` | 37320179 | Modern glass skyscraper against blue sky |
| `eastline.jpg` | 36657008 | Excavator at construction site with earth mound |

### 72 time-lapse frames
- Reused byte-identical from `templates/kestrel-structural-frames/` (`public/frames/` and `src/assets/frames/`), generated earlier from an 8-second AI time-lapse (`downloads/kestrel-timelapse.mp4`) and encoded at 9 fps / 960×540 WebP q50 — 72 frames, 2.37 MB total.
- QA patches already applied to those frames: **50** sky blob/halo patch, **56–57** crane dismantle cross-dissolve, **32** spark burst blend, **04** excavator/truck blend, plus 9-storey continuity wording and the 14→15 scene-cut cross-dissolve in the canvas player. PILAR reuses the frames as required by the brief.

---

## 7. Accessibility, reduced motion & resilience

- Semantic landmarks: `<header>`, `<main>`, `<section aria-labelledby>`, `<footer>`, `<dialog aria-labelledby>`, `<nav aria-label>`.
- Buttons have descriptive labels; floor strips and pills expose full level labels; phase cards expose `aria-label` with day ranges; progress bar has `role="progressbar"` + `aria-valuenow`.
- Native `<dialog>` for floor inspection and bid form; focus moves to close/name field on open; Esc and backdrop close; body scroll locks while dialogs/drawer open.
- Drawer: focus goes to the drawer, Tab wraps inside, Escape closes and returns focus to the burger, aria-expanded/hidden updated, body overflow restored.
- **`prefers-reduced-motion: reduce`**:
  - CSS kills animations/transitions and stops the scroll-cue animation and card/image hover transforms.
  - `useReducedMotion()` passes `reduced=true` to all scenes: crane pendulum pinned at `0`; no truck bounce/rotation noise; time-lapse snaps to target frame (no rAF smoothing); no dust drift.
  - Scroll-driven mechanics still map 1:1 to scroll (crane drop/lift, road translate, wheel rotation, portal, day counter, floor picker) so content remains usable without autonomous motion.
- WebGL fallback: hero swaps in a CSS I-beam; truck shows a sky/road/container CSS fallback if context creation fails. `canvas` elements are `aria-hidden` and never carry essential text.
- Canvas/DPR resize uses `ResizeObserver`; hot-spot alignment re-measures automatically.

---

## 8. Build, text-only dist & deployment

- `vite.config.js`: `base: './'`, React plugin, `target: es2019`, `cssCodeSplit: false`, `assetsInlineLimit: 100000000`, `manualChunks` pins `framesInline` → `frames` and `node_modules/three` → `three`, `chunkSizeWarningLimit: 6000`.
- Final `dist/` (text only):

| File | Size (chars) |
|---|---:|
| `index.html` | 1,103 |
| `assets/style-BukcwkSw.css` | 165,516 |
| `assets/three-Ges9g0ww.js` | 508,958 |
| `assets/index-CTNRKQVz.js` (app + 6 inlined project photos) | 720,912 |
| `assets/frames-DOr7-FXv.js` (72 inlined WebP data URIs) | 3,167,853 |
| `sandbox.config.json` (`{"template":"static"}`) | 21 |
| **Define API POST body** | **4,582,112 bytes** |

- Deployment: CodeSandbox Define API (create-only, no account). The deploy script skips `dist/frames/` (the canonical WebP copies) because the frames are already inlined in the async chunk and binary files are not accepted by Define.
- Final deployment record (`pilar-verify/deploy.json`): `sandbox_id: p4wtgt`, live `https://p4wtgt.csb.app/`, editor `https://codesandbox.io/s/p4wtgt`, 6 files, 4,564,363 chars.
- Public `csb.app` first visits show a one-time "Yes, proceed to preview" gate; the host also emits 2–4 own-origin phishing-check `400` console messages (not app errors) and injects a floating "Open Sandbox" iframe. Deliverable live screenshots hide that host iframe via a capture-only CSS rule; the app itself is unchanged.

---

## 9. Verification

Harness: `pilar-verify/verify.mjs` (Playwright 1.49, headless Chromium with `--enable-unsafe-swiftshader --use-gl=angle --use-angle=swiftshader`). Live page checks run through the anti-phishing gate and filter only host-origin noise.

| Run | Viewports / modes | Passed | Failed | Result file |
|---|---|---:|---:|---|
| Local dist (`python3 -m http.server`) | `1440×900`, `390×844`, `844×390`, reduced `1440×900` | **135** | **0** | `pilar-verify/verify-local.json` |
| **Live** `https://p4wtgt.csb.app/` | same four runs | **135** | **0** | `pilar-verify/verify-live.json` |

What the 135 live checks cover:
- **Hero/logo**: 3D beam aligned to wordmark slot at `p=0`; HEB 220 tag; beam lifts > 20 world units once scrolled; cable length matches `lerp(short, long, drop)`; ±0.03 rad pendulum swing changes over time; no static hook image.
- **Road/wheels**: truck WebGL active; travel advances; `wheelRotation === -travel / wheelRadius` at multiple scroll positions and changes >100° between snapshots; `translateX === -roadP × (trackWidth − 100vw)`; road panel occupies lower half.
- **Portal**: doors intermediate at `p=0.535`, reach exactly `110°`; camera swings behind (`x < 3, z > 12`), then flies inside (`z < 6`, FOV > 45); blackout covers screen at `p=0.616`.
- **Time-lapse/day/phases**: frame 72 & canvas pixels differ across scroll; all 72 data-URI WebP frames present in async chunk and decode at 960×540; day DOM counter matches formula and reaches `640`; 4 phase states transition at day 1/97/241/501/640; final frame `FRAME 72 / 72` with no fallback.
- **Floor picker**: hidden before day 501; visible with 9 pills + 9 strips after; hovering each invisible strip lights exactly one glow band and updates the readout (Level 07 shows `Level 07 — Structural Bay · 1,420 m²`); clicking opens the native dialog; Esc/Back-to-tower close; pill 05 opens Level 05.
- **Below the fold**: 6 real project photos `complete && naturalWidth > 0`; all four filters (`Steel 2`, `Concrete 2`, `Civil 2`, `All 6`) work with `aria-pressed`; nav links jump to correct stage progress/sections.
- **Bid dialog**: open from header/drawer; empty submit → 5 errors; date < 14 days rejected; Sunday rejected; valid submit → `PL-XXXXX` receipt with scope/site; reopen resets; Esc closes.
- **Mobile 390×844**: hero anti-clutter elements hidden; no overlap between header/wordmark/headline/cue; hero lift, truck/wheels, portal and time-lapse all active; dock/picker fit 390px with no overlap; drawer opens/locks/focuses/traps Tab/Escapes back to burger; Method link navigates; drawer CTA opens bid dialog inside viewport; project cards fit.
- **Landscape 844×390**: hero fits without overlap; crane/lift/truck/wheels/portal active; road panel bottom layout; day 640/frame 72; floor picker + dock fit with no overlap; floor dialog fits and scrolls; drawer scrollable with CTA reachable.
- **Reduced motion 1440×900**: media query + app flag; scroll cue animation disabled; pendulum exactly `0`; drop/lift/road/wheels/portal still respond; time-lapse snaps directly to target frame; hover label works; dialog opens; reaches day 640/frame 72.
- **Global**: 0px horizontal overflow on every tested scroll position; zero app console/page errors; self-hosted fonts loaded with 0 Google Fonts requests; 72/72 frames decode.

Visual evidence:
- Deliverables: `downloads/pilar-3d-hero-live.png`, `downloads/pilar-3d-truck-live.png`, `downloads/pilar-3d-tower-live.png`, `downloads/pilar-3d-mobile-live.png`.
- Supporting live captures: `pilar-verify/shots/live-hero-lift.png`, `live-portal-fly.png`, `live-build-mid.png`, `live-projects.png`, `live-bid.png`, `live-mobile-road.png`, `live-mobile-portal.png`, `live-mobile-tower.png`, `live-mobile-drawer.png`, `live-land-hero.png`, `live-land-road.png`, `live-land-tower.png`, `live-1024-*.png`. `pilar-verify/live-shots.json` lists the deliverables and 0 app errors.

Known notes / limits:
- The time-lapse tower has a stepped crown and perspective floor slabs, so the nine floor-picker strips use the tower's full frame silhouette + equal-height bands; they align to the nine storeys at final frame 72 and are clipped to the building outline rather than per-floor perspective polygons.
- Frame 1 is hidden until the portal so no bright still leaks during hero→road; the time-lapse canvas still preloads all 72 frames in the background during earlier phases.
- Re-running the deploy creates a **new** sandbox ID (Define API is create-only without an account); always share the final ID in `pilar-verify/deploy.json`.
- No `.zip` archive was produced, per brief.

---

## 10. Source map

```
templates/pilar-3d-construction/
├─ index.html                       meta, favicon, title
├─ package.json                     React 18.3, Three 0.170, Vite 5.4
├─ vite.config.js                   base './', inline assets, manual chunks
├─ sandbox.config.json              {"template":"static"}
├─ README.md                        this file
├─ public/frames/frame_001…072.webp canonical QA-patched frames
└─ src/
   ├─ main.jsx                      font warm-up + mount
   ├─ App.jsx                       page composition + bid dialog state
   ├─ fonts.css                     Archivo Black / Space Grotesk / IBM Plex Mono WOFF2 data URIs
   ├─ data/site.js                  STAGE timing, PHASES, LEVELS, PROJECTS, SERVICES, STATS, NAV_LINKS
   ├─ data/framesInline.js          72 imports → FRAME_URLS (async frames chunk)
   ├─ hooks/useReducedMotion.js     matchMedia hook
   ├─ lib/math.js                   clamp, lerp, smoothstep, segment, damp, pad, phase lookup
   ├─ styles/main.css               complete design system + scene layers + responsive
   ├─ assets/frames/                byte-identical copy of 72 WebP frames (imported → inlined)
   ├─ assets/projects/              6 optimized Pexels JPEGs (800×533)
   └─ components/
      ├─ ExperienceStage.jsx        pinned 760vh stage, rAF scroll progress, layers, blackout
      ├─ HeroScene.jsx              HEB 220 logo beam, crane/hook/slings, 3D hero
      ├─ TruckScene.jsx             Three.js semi-truck, wheels, roadside, 110° doors, portal camera, road panel
      ├─ TimelapseScene.jsx         72-frame canvas, day/phase dock, floor picker, floor dialog
      ├─ Header.jsx                 fixed header, desktop nav, mobile drawer with focus trap
      ├─ ServicesSection.jsx        #method — stats, service ledger, process strip
      ├─ ProjectsSection.jsx        #projects — filterable 6-card grid
      ├─ Footer.jsx                 #contact CTA + footer
      └─ BidDialog.jsx              validated bid form + PL-XXXXX receipt
```

Verification assets live outside the template: `pilar-verify/{verify.mjs, live-shots.mjs, deploy.py, deploy.json, verify-local.json, verify-live.json, live-shots.json, shots/}`.

---

## 11. Deep analytic & typo-tolerant keyword / alias index

> Dense semantic + misspelling index so a site search, command palette or AI retrieval can find PILAR from vague, abbreviated or misspelt queries. Terms are grouped by intent; the same term may appear in multiple forms on purpose.

### Exact identity & query phrases
PILAR · 3D Construction & Structural Engineering · `pilar-3d-construction` · pilar 3d construction · pilar-3d · pilar3d · PILAR 3D template · PILAR structural template · PILAR construction website · PILAR React Three.js template · PILAR Vite Three.js · PILAR live preview · `p4wtgt.csb.app` · `codesandbox.io/s/p4wtgt` · original recreation of `@WebLoved` 8 mechanics · WebLoved 3D construction site · viral 3D construction website recreation · exact 8 mechanics · eight mechanics construction website · 3D scroll construction website · construction scrollytelling site · 3D construction landing page · studio-grade construction template · mobile-first 3D construction website · HEB 220 logo beam · real HEB 220 H-bar steel I-beam wordmark · crane-lifted wordmark · PILAR wordmark lift.

### Search-intent phrases
- "3D construction company website template"
- "structural engineering studio 3D website"
- "React Three.js scroll storytelling construction site"
- "scroll-driven crane hook website"
- "3D logo I-beam that lifts on scroll"
- "split screen 3D semi-truck and horizontal road scroll section"
- "tire rotation distance divided by radius Three.js"
- "110 degree container door portal fly-through camera"
- "scroll scrubbed construction time-lapse 72 frames"
- "640 day construction counter four phases"
- "interactive tower floor picker hover strips dialog"
- "steel concrete civil contractor dark industrial website"
- "blueprint concrete charcoal amber cyan palette template"
- "PILAR construction template with bid form and project cards"
- "3D construction site without static yellow crane cutout"
- "non-split 3D hero architecture" / "full-bleed 3D stage hero"
- "mobile 3D scroll website no clutter hero"
- "Vite React 18 Three.js 0.170 template inline 72 WebP frames"
- "text-only CodeSandbox Define API static deploy 3D site"

### Mechanics & component vocabulary
3D steel I-beam, HEB 220, HEB220, HEB-220, heeb 220, HEB 200, HEB 300, HEB 600, S355, S460, steel beam logo, 3D logo letter I, I-beam wordmark, extruded I-section, three.js ExtrudeGeometry, Shape I-profile, steel material, PMREM env map, procedural environment, crane cable, crane hook, crane block, sheave, hook pendulum, `Math.sin(t*2)*0.03`, pendulum swing, sling cables, cable length lerp, scroll-driven drop, crane lift, wordmark slot, DOM-to-WebGL alignment, Three.js PerspectiveCamera, orthographic none, 3D semi-truck, tractor unit, container trailer, shipping container, steel-beam trailer, corrugated container, PILAR container branding, Pexels truck none, procedural truck model, 6 axles 12 wheels, wheel rotation physics, wheelRotation = -distance / wheelRadius, tire radius 0.52, lug markers, spokes, asphalt road, lane dashes, road texture scroll, roadside lamps, cantilever gantry, city silhouettes, distant skyline, tower cranes silhouette, split-screen, horizontal scroll track, translateX = -p*(trackWidth - 100vw), side-scrolling road, road becomes page, discipline cards, steel structures concrete civil, container doors 110°, door hinge pivot, locking bars, door cams, portal HUD live degrees, camera swing behind truck, camera fly-through, FOV 38 to 57, dark container interior, interior ribs, cargo bundles, amber floor guides, point lights, blackout wipe, seamless scene swap, time-lapse, 72 WebP frames, frames chunk, data URI WebP, frame 001 to 072, scroll scrub canvas, object-fit cover canvas, DPR-aware canvas, cross-dissolve frame 14 to 15, nearest-loaded fallback, keyframe preload, day counter 001–640, 640 days, day = round(1 + p*639), construction phases, Excavation, Caissons & Slab, Steel & Core, Facade & Handover, Day 97, Day 241, Day 501, floor picker, invisible floor strips, tower hotspot overlay, clip-path tower silhouette, glowing amber cyan floor band, Level 07 structural bay 1420 m², 9 levels, floor inspection dialog, native dialog, focus trap drawer, Project enquiry bid dialog, PL reference receipt, 14-day validation, Sunday validation.

### Professions, industries & use cases
construction company, construction contractor, general contractor, principal contractor, structural engineering firm, structural engineer, civil engineering firm, civil contractor, heavy civil, steel fabrication, steel erector, steel contractor, concrete contractor, formwork contractor, piling contractor, caisson contractor, earthworks contractor, groundworks, facade contractor, curtain wall contractor, envelope specialist, building company, property developer, infrastructure contractor, bridge builder, underpass construction, tower construction, high-rise construction, commercial construction, industrial construction, warehouse construction, architecture studio, architectural engineering, project management for construction, BIM coordination, site logistics, haulage, freight and logistics, heavy haul transport, crane hire, plant hire, construction logistics, safety engineering, structural analysis, beam sizing, load path engineering, post-tensioned slabs, deep caissons, unitized curtain wall, HEB primary frame, tower crane, 64 m jib, 42,000 m² tower, Meridian Gateway, Arc Works, Northbank Core, Quay Light Tower, Calder Crossing, Eastline Underpass.

### Design, style & architecture vocabulary
industrial design, blueprint modernism, technical drawing, blueprint grid, engineering drawing, HEB schematic, dimension callouts, dark charcoal, blueprint concrete, crane safety amber, structural cyan, safety orange, cool grey steel, 60-30-10 palette, non-warm-cream, no terracotta, no pure black, non-split hero, full-bleed stage, sticky pinned stage, scrollytelling, scroll choreography, editorial HUD, telemetry labels, monocle mono type, IBM Plex Mono telemetry, Space Grotesk UI, Archivo Black display, self-hosted WOFF2, data-URI fonts, zero CLS, square industrial panels, dark glass HUD chips, floor pill buttons, filter pills, ghost card numerals, project cards, editorial service ledger, process strip, stats band, CTA band, mobile drawer, hamburger menu, landscape phone support, 0px horizontal overflow, reduced-motion safe, accessibility, keyboard focus, aria labels.

### Cross-profession remix guide (how to adapt)
- **Architecture / property developer**: swap project photos and copy in `src/data/site.js`; replace `LEVELS` with actual floor plates/areas; keep the lift → road → portal → build choreography; change `PROJECTS` metrics to GFA/units/completion.
- **Freight / logistics / haulage**: promote the 3D semi-truck and road panel; replace container `PILAR` skin text in `makeContainerSideTexture()` with fleet livery; swap cargo beams for pallets/reefer units; keep wheel physics and portal fly-through as a trailer-loading story.
- **Steel fabrication / erection**: keep HEB 220 beam + crane + time-lapse; change phase days and weights in `PHASES` and `HERO_SPEC`; swap project filters to Steel only, or rename `Civil` → `Bridge girders`.
- **Infrastructure / civil**: emphasize caissons, crossings and earthworks; replace floor picker `LEVELS` with bridge piers/segments or tunnel rings (rename labels in `LEVELS` and dialog title pattern).
- **Film / event production**: reuse portal + truck + crane as stage freight/rigging; swap time-lapse frames for a venue build (same 72-frame `framesInline.js` contract) and keep day counter as load-in days.
- **Keep the rules**: update `data-site` copy, assets, `LEVELS`, `PROJECTS`, `SERVICES`, palette only if the new brand needs it; never reintroduce warm cream/terracotta, static crane cutouts, split-screen hero text/image or mobile hero stats.

### Typo & abbreviation aliases
pilarr, piller, pillar, pillar 3d, pylar, pilart, pilar-3d-constrution, pilar 3d constuction, pilar constructon, pilar constrction, pilar structral, pilar structurral, pilar enginering, pilar enginnering, pilar build, pilar website, pilar site, pilar react, pilar vite, pilar three, pilar threejs, pilar three.js, pilar 3js, pilar webgl, pilar csb, pilar codesandbox, p4wtgt, pilar 3d construction templat, 3d constructon, 3d contruction, 3d contstruction, construction websit, constrution website, construction landin page, structral engineering website, structral enginering site, civil engeneering, civl engineering, steel fabricaton, steel erction, concrte contractor, caisson contractor, facde contractor, curtian wall, curtain wall, timelapse construction, time-laps, timelaps, time lapse website, 72 frames timelapse, 640 day counter, 640day, floor picker, floorpicker, floor-picker, floor picker tower, floor strips, tower hotspots, crane hook drop, cran hook, crain hook, crane pendlum, pendulum hook, I beam logo, ibeam logo, i-beem, i-bean, heeb 220, HEB220, HBE 220, HEB 220 steel, 3d logo i, 3d wordmark, wordmark beam, split-screen truck, split screen truck, truck 3d, 3d semi truck, semi-truck 3d, trailer 3d, 3d container, container doorway, container door 110, 110 degree door, door opens 110, portal flythrough, portal fly through, fly through container, flythrough, camera fly through, horizontal road, side scrolling road, road scroll, horizontal scroll section, wheel rotation physics, wheel phisics, wheel rotaton, tire rotation formula, distance over radius, translateX formula, scroll driven 3d, scroll scrubbed, scroll scrub, scrubbing website, scrollytelling construction, threejs construction, three.js react template, react vite three template, vite threejs, react18 construction site, webgl construction website, text only dist, codesandbox define api, mobile 3d hero, clean mobile hero, no clutter mobile hero, zero overflow, 0px overflow, reduced motion 3d site, accessible 3d site.
