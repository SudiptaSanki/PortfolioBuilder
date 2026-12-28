# Dr. Priya Nair — Medical Researcher's Lab Bench · Template #170

> **`desk-lab-priya-vue`** — an original, fully interactive top-down 3D lab-bench portfolio for a fictional cellular biophysicist, **Dr. Priya Nair** (`lab@priyanair.example`, refs `PN-26-####`). Look down at an epoxy-slate bench, then work the **binocular fluorescence microscope**: its circular stage is a live procedural micrograph that plays **six animated cellular samples**, drawn entirely with Canvas 2D, and the **UV** pill (or the lamp on the microscope head) cross-fades the whole bench between crisp **Brightfield** and glowing **Fluorescence Teal/Lime** darkroom mode. Scroll or click the **slide rack** of six glass slides to change the sample and open its **Publication & Study Dossier** `<dialog>`; click the **pipette stand / 96-well plate** for **Lab Methods, Grants & Team** with a live, keyboard-operable plate map that drives the 3D plate; open the hardcover **Lab Protocol Binder** so it slides to the centre and unfolds into **Protocols / Datasets / Open Code**; or click the **laminated lab badge** for **Collaborate / Speak / Join Lab** — copy email, a printable **Academic CV** `<dialog>` and a validated enquiry form that returns a `PN-26-####` receipt and a `mailto:` draft. **Every surface is procedural Canvas 2D; fonts are inlined — the page makes zero external requests.**

| | |
| --- | --- |
| **Live preview** | https://34kt5p.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/34kt5p |
| **Template number** | #170 · Desk #6 of the 10-Desk Interactive 3D Series (#161 Mina Park, #165 Toma Kagawa, #166 Camille Beauregard, #167 Matteo Ferretti · Desk #3, #168 Kenzo Sato · Desk #4, #169 Sofia Lindström · Desk #5, **#170 Dr. Priya Nair · Desk #6**, #171 Henri Delacroix · Desk #7, plus the ceramics and watchmaker desks) |
| **Stack** | Vue 3.5 · Vite 5.4 · Three.js r170 · lucide-vue-next 0.468 |
| **Source folder** | `templates/desk-lab-priya-vue/` |
| **Verification suite** | `desk-lab-verify/verify.mjs` (local, 4 profiles), `desk-lab-verify/live-verify.mjs` (live csb.app, 4 profiles), `desk-lab-verify/fallback.mjs` (WebGL-off, local + live), `desk-lab-verify/live-shots.mjs`, `desk-lab-verify/deploy.py` |
| **Screenshot set** | `downloads/desk-lab-live.png`, `downloads/desk-lab-uv.png`, `downloads/desk-lab-sheet.png`, `downloads/desk-lab-mobile.png` |
| **Asset work folder** | `desk-lab-work/` (`fetch_fonts.py` — the only external asset is the three open-source font families, inlined) |

---

## 1. What you get, in one breath

A full-bleed WebGL canvas fills `100svh`. In the default `desk` view you look down at an epoxy-slate lab bench from 12° off vertical (9° in portrait):

- **Epoxy Lab Slate bench + crisp white bench liner** — a 2048×1280 procedural resin slab (`#1C242B`, mineral-flake speckle in ice/teal/lime, old beaker rings, edge vignette) and a rounded **8.4 × 6.1** epoxy bench liner: 1428×1037 procedural Canvas texture with a metric dot grid, printed ruler along the north edge, teal double border, registration crosses, `NAIR LAB · BENCH 04`, `EPOXY BENCH LINER · KEEP LIDS CLOSED · 70% EtOH WIPE-DOWN`, `INSTITUTE OF CELL PHYSIOLOGY · ORGANELLE DYNAMICS · LIVE-CELL IMAGING · 24–26 °C`. In UV mode the liner glows faint teal under an additive spill halo.
- **1 · Binocular Fluorescence Microscope *“Axiom FL-6”*** (centre, scaled 1.12×) — rounded white-enamel base with an engraved top plate (`Axiom · FL-6 · EPI-FLUOR`, legend for field diaphragm / aperture / focus / BRIGHTFIELD ↔ UV, teal sweep band with `NAIR LAB · BENCH 04 · AXIOM FL-6 · SERIAL PN-06-0417`), dark anodised **specimen stage** (2.6 × 2.6) printed with a protractor ring and `SPECIMEN STAGE · 76 mm / PLAN-APO · 0.17 mm / UV SHIELD CLOSED BEFORE EXPOSURE`, a **circular glowing stage disc** (r 0.8, 512 px live Canvas texture, 96-segment circle) with a teal anodised bezel and four stage clips, a **head** with the printed `Axiom · PLAN APO 63× / 1.40 OIL` plate and a **UV illuminator port** (concentric emissive cap + printed dashed ring + `UV 365 nm · tap to toggle`), a **revolving nosepiece with four objectives** (lime-banded 63×, teal-banded 40× and 100×, aluminium 20×), two **binocular eyepieces** on angled tubes with rubber eyecups, teal bands and coated eye lenses, two **knurled focus knobs** per side, a live-status LED and a power cable snaking off the north-east corner. Clicking anywhere on the microscope springs the camera down the eyepiece; clicking the UV port (or the pill, or `U`) toggles the light mode.
- **2 · Slide Storage Rack** (left) — a teal anodised **3.5 × 3.9** rack with six numbered channels (`01`–`06`), five dividers, a north lip and **six glass slides** (2.85 × 0.52, tilted 11.5°) each carrying a procedural frosted-glass label: colour cap (teal/lime), sample number, `MITO · DRP1`, `Ca²⁺ SPARKS`, `ACTIN · LIFEACT`, `NUP96 · NUCLEUS`, `BODIPY · LIPID`, `ER–MITO · GFP`, a hand-written marker scribble and a barcode. Hovering a slide previews it live on the microscope stage and lifts it out of its slot; the active slide rides higher and glows; scrolling over the rack (or `↑` `↓` `←` `→` on the desk) steps the sample; clicking opens the **dossier**.
- **3 · Precision Pipette Stand & 96-Well Plate** (top-right) — a teal-anodised carousel hub with a lime cap and **three leaning pipettes** (teal / enamel / aluminium bodies with lime & teal plunger buttons, aluminium barrels and translucent tips) in their own hit pads, a teal **tip box** with ten tips, and a clear **96-well plate** (`NAIR LAB · 96-WELL CLEAR FLAT · PN-26-A7 · LOT 0417 · 48 h`, row letters A–H, column numbers 1–12) whose 96 liquid discs are an `InstancedMesh` breathing on a slow phase wave — pale in brightfield, glowing teal/lime in UV. Clicking any of it opens **Lab Methods, Grants & Team**; hovering or arrow-keying the plate map in that panel focuses the matching 3D well.
- **4 · Hardcover Lab Protocol Binder** (bottom-left) — a 2.95 × 3.85 teal cloth binder (woven-cloth procedural cover, embossed double border, riveted corners, cream label block `Lab Protocols · Volume IV · NAIR LAB · 2024 — 2026`, spine groove, lime & teal index tabs peeking out of the pages). Click: the binder **slides to the centre of the bench and its cover hinges 180° open** (spring), revealing the printed `Bench rules` inside cover, and the camera flies onto the spread where a DOM **Protocols / Datasets / Open Code** spread is projected over the pages.
- **5 · Laminated Lab Badge** (bottom-right) — a rounded 2.55 × 3.55 PVC card with a full procedural badge face (teal `NAIR LAB` header with the concentric-ring logo, `PN` monogram avatar, `PI · LAB` lime chip, `ACCESS 2026 – 27`, `Dr. Priya Nair`, `Principal Investigator`, `lab@priyanair.example`, guilloche waves, a real bar-code and `PN-26-0417`), an aluminium clip + ring and a teal lanyard cord curling round the card's north edge. Clicking opens **Collaborate / Speak / Join Lab**.
- **Ambient dressing** — two glass petri dishes with teal agar and offset lids, a lime sticky bench note (`slides 01–06 → dossier on click → wheel steps → ask Meera re: 14 s`), and the liner's printed legends. All meshes cast/receive real PCF shadows (the shadow map refreshes only while something moves).

Nothing on the bench is a picture of a UI: every object is a lit 3D mesh, every hover lifts its object, every click springs the camera into a new pose, and every zoomed view carries a working, accessible DOM layer for its text.

---

## 2. Interaction map

### Camera views & how to reach them

| View | Trigger | What happens |
| --- | --- | --- |
| `desk` | default / **Back to bench** pill / `Esc` | Hero. Drag anywhere on the bench to pan (±1.5 × ±0.85 world units, fling + pointer parallax). Hover a slide → preview on the microscope + lift; hover microscope / UV lamp / plate / binder / badge → pointer cursor + lift. Wheel over the rack or arrow keys step the active sample. |
| `scope` | click the **microscope** (or its stage disc / eyepieces) | The spring camera drops onto the circular stage disc (tilt 3°, fov 35). A DOM **scope card** (sample n/6 · mode, Spectral title, sample/channel/objective lines, a tap/click tip) sits top-left; an **SVG overlay** draws a ring + four ticks exactly on the projected disc, and an SVG **scale bar** (`20 µm` / `50 µm` / `10 µm` derived from the field size). A **control bar** (Prev · 01/06 · Next · Dossier) sits bottom-centre. Clicking the field (i.e. the disc) advances to the next sample and shows a toast; wheel and arrow keys step too. The sample swap is a live Canvas 2D repaint — the field visibly redraws. |
| `methods` | click the **pipette stand / plate / tip box** (or **Methods** pill) | Camera glides onto the 96-well plate (tilt 20°, offset in the free area left of the panel). **Lab Methods, Grants & Team** slides in from the right (bottom sheet on phones): 5 methods, the **live plate map** (8 × 12 grid, roving keyboard focus, hover/click/pin readout, legend), 4 grants with status chips and 6 team members. Hovering or arrow-keying a well dims the other 95 wells in the 3D plate and boosts the matching one. |
| `binder` | click the **protocol binder** (or **Binder** pill) | Binder slides from its bench spot to the bench centre and the cloth cover hinges 180°, camera flies to the open spread (halfW 3.04 × halfH 2.32), and `.binder-host` is projected over the spread quad each frame via `stage.placeOverlay()`. The spread carries three tabs — **Protocols (6)**, **Datasets (4)**, **Open code (4)** — a sign-off note and an **Academic CV** button. Under 760 px wide or portrait aspect the overlay expands to ≥ 93 vw × 64 vh and the cards become a single column. |
| `contact` | click the **laminated badge** (or **Contact** pill) | Camera glides onto the badge (left), the **Work with the lab** paper docket slides in (right / bottom sheet): availability, three tabs (**Collaborate / Speak / Join lab**) with their lists, **Copy email**, **Academic CV**, and a validated 5-field form. |
| `dossier` (dialog) | click any **slide** on the rack (or **Slides** pill, or **Dossier** in scope view) | Native `<dialog>` **Publication & Study Dossier**: a live procedural micrograph `<canvas>` (480², re-drawn while open, honours the current light mode) in a round frame with a scale, the study title, journal · year · `doi:… (placeholder)`, authors, a mono meta table (sample · channel · objective · mode), **Cohort & methods**, a highlighted **Key finding** block, the researcher's note in Spectral italic, and **Prev / Next** (`←` / `→` cycle all 6, wrapping; the stage sample follows) plus a 44 px close. `Esc` / backdrop closes; focus returns to the page. |
| `cv` (dialog) | **Academic CV** from the contact panel or the binder spread | Printable one-page CV `<dialog>`: headline, contact, at-a-glance rows, appointments + education timelines, honours & grants, teaching & mentoring, selected publications (6, with DOI placeholders), service & open code. **Print** calls `window.print()`; `@media print` hides the bench and prints only the CV sheet. |

### Input summary

- **Mouse / touch**: drag on the bench = pan; click / tap = open; wheel over the slide rack = step the active sample; wheel in scope view = step sample; hover (pointer: fine) = preview slide / lift. Touch users tap directly (a drag > 9 px never triggers a click).
- **Keyboard**: `Tab` reaches every pill and control (44 px, teal `:focus-visible` ring, instant); `Esc` = back from any zoomed view or closes a dialog; `U` toggles Brightfield ↔ UV; arrows step the sample on the desk and in scope view; inside the dossier `←` / `→` step through samples; the plate map is a `role="grid"` with arrow keys, `Enter`/`Space` to pin and `Esc` to release.
- **Reduced motion** (`prefers-reduced-motion: reduce`): every spring **snaps** to its target on the next frame (camera pose, light mode, binder slide + cover, lifts, active-slide raise), the micrograph paints a single frozen frame (t = 1.6 s), the well wave freezes at t = 4.2 s, the light breath stops — idle frames are **pixel-identical** (`changedFrac 0.00000`, `meanAbs 0`, `maxDelta 0`) — and every CSS transition / animation is cut to `0.01 ms`. UV still cross-fades? No — it snaps in one frame and the micrograph repaints in fluorescence mode.

### Chrome (radical restraint)

- Top-right, one line: **Slides · Methods · Binder · Contact · UV** pills (glass slate, 44 px, 16 px blur) — `UV` carries a pilot dot (white ↔ lime) and `aria-pressed` / `data-light` reflect the mode; it inverts to a deep-teal glow in UV mode. On narrow phones the pill row moves to the bottom, lifted 54 px so it clears a preview-shell badge.
- Top-left (zoomed views only): **Back to bench** pill with a lucide arrow.
- Bottom-centre: **one** whisper hint pill, contextual per view (hidden in scope view, where the control bar takes over; hidden on narrow/short screens for sub-views where a sheet is present).
- One **toast** pill for confirmations (`Sample 02 — Calcium Sparks`, `Copied lab@priyanair.example`, `Copied enquiry PN-26-####`).
- No HUD boxes, no telemetry, no fake clocks/coordinates, no uppercase eyebrows, no counters.

---

## 3. Architecture

```
templates/desk-lab-priya-vue/
├─ index.html                  meta, OG, inline SVG favicon, #app
├─ vite.config.js              base './', single CSS bundle, assetsInlineLimit 16 MB
├─ sandbox.config.json         {"template":"static"}
├─ package.json                vue 3.5.13 · three 0.170 · lucide-vue-next 0.468 · vite 5.4.21 · @vitejs/plugin-vue 5.2.4
└─ src/
   ├─ main.js                  createApp + 7 stylesheets (fonts, tokens, app, chrome, panels, dialogs, fallback)
   ├─ App.vue                  <FallbackPortfolio v-if="failed"> / <DeskApp @fail="failed = true">
   ├─ data/lab.js              495 lines: PERSON, SAMPLES (6 dossiers), METHODS, PLATE (deterministic 96 wells), GRANTS, TEAM, PROTOCOLS, DATASETS, OPEN_CODE, TOPICS, COLLAB, SPEAK, JOIN, CV
   ├─ lib/
   │  ├─ util.js               170 lines: seeded rng (mulberry32), canvas helpers (rrect, speckle, brushed, spacedText, glowSprite), fontsReady, copyText
   │  ├─ layout.js             127 lines: LAYOUT (landscape + portrait desks, every prop, microScale 1.12), propsLayout(), slideLocal/World, discWorld, uvLampWorld, plateWorld, standWorld, binderWorld, spreadWorld, badgeWorld
   │  ├─ microscopy.js         917 lines: the procedural microscope — 6 kinds × 2 regimes, cached static layers per size, sprite-based dynamic layers, cross-fade compositor
   │  ├─ textures.js           955 lines: 26 Canvas 2D textures (bench, liner, base, stage, head, rack, 6 slide labels, plate, binder cover/inside/pages/edge, badge, glow, halo, knurl, UV cap, sticky note)
   │  ├─ scene.js              785 lines: plateGeo(), buildScene() — every mesh, InstancedMesh wells, material families, lights
   │  └─ stage.js              1177 lines: DeskStage — renderer, env map, Spring class, camera poses, picking, wheel/key input, binder overlay placement, well wave, applyLight(), debug(), screenOf* helpers
   ├─ components/
   │  ├─ DeskApp.vue           221 lines: stage lifecycle, state, phase wiring, window.__desk debug API, sr-only summary
   │  ├─ Chrome.vue            116 lines: pills, back pill, hint, toast
   │  ├─ ScopeOverlay.vue       83 lines: SVG ring/ticks/scale + sample card + Prev/Next/Dossier bar
   │  ├─ MethodsPanel.vue      189 lines: methods, live plate map (role=grid, roving keyboard focus), grants, team
   │  ├─ BinderSheet.vue       104 lines: Protocols / Datasets / Open code tabs + note + Academic CV
   │  ├─ ContactPanel.vue      283 lines: tabs, copy email, validated form, PN-26-#### receipt, mailto draft, copy note
   │  ├─ DossierDialog.vue     158 lines: native <dialog> + live 480² micrograph canvas + prev/next
   │  ├─ CvDialog.vue          118 lines: printable academic CV <dialog>
   │  └─ FallbackPortfolio.vue 215 lines: WebGL-off editorial page (hero, 6 samples, methods, 96-well table, grants, team, binder lists, contact, CV)
   └─ styles/                  tokens 47 · app 127 · chrome 222 · panels 1007 · dialogs 875 · fallback 727 · fonts (5 inlined WOFF2)
```

### 3.1 Camera rig (`stage.js`)

- Eight springs per camera vector (`camPos`, `camTarget`, `camUp`, `camFov`; k = 58–70, c = 15–17), stepped with sub-stepping (`dt ≤ 8 ms`) for stability at low frame rates.
- `computePose()` returns a pose per view: `desk` (tilt 12°, fov 35, fit `max(halfH/t, halfW/(t·aspect))`, pan ±1.5/±0.85 + pointer parallax, short-landscape fit halfW 10.6), `scope` (tilt 3°, disc-centred, halfH 1.78 / halfW 1.42 portrait), `methods` (tilt 20°, halfW 2.55, shifted into the free area beside the 478 px panel via `panelShift()`), `binder` (tilt 5°, halfW 3.04), `contact` (tilt 8°, halfW 2.5). Portrait aspects (< 0.82) swap to `propsLayout(true)` and their own poses.
- `poseSettled()` gates the projected binder overlay and the `settled` flag used by the harness.

### 3.2 Object choreography

| Thing | Spring | Where applied |
| --- | --- | --- |
| `lightT` (1 = brightfield, 0 = UV) | k 44, c 12.5 | `applyLight()` — 20+ colours/intensities + micrograph cross-fade |
| `binderT`, `coverT` | k 82/138 | binder position lerp + rotation; `coverPivot.rotation.z = cov · π` |
| `panX/panZ`, `parX/parZ` | k 105/45 | desk pose target |
| lifts (6 slides, microscope, plate, binder, badge) | k 210 · c 25 | hover lifts: slides +0.05 & tilt, plate +0.035 & yaw, badge +0.035 + roll, binder +0.05 |
| active slides (`act0..5`) | k 150 · c 22 | active slide +0.085, rotation.x −0.07, yaw 0.02 |

### 3.3 Picking & hit regions

`hitMeshes` is a flat list of meshes carrying `userData.hit` (`'microscope' | 'uv' | 'slide' | 'plate' | 'binder' | 'badge'`). Every slide, the UV lamp, the pipettes, the tip box, the plate and the badge have generous **invisible hit pads** (`colorWrite: false`) so targets are comfortable at 1440×900 and on phones. In desk view the UV lamp also gets a **screen-space priority circle** (radius ≥ 30 px) so its click never loses to the eyepiece pads in front of it. `pointInRack(clientX, clientY)` projects the rack quad each wheel event for the scroll-to-step behaviour.

### 3.4 Procedural textures (`textures.js`, all Canvas 2D, seeded with mulberry32, built once in ~200 ms)

| Texture | Size | Notes |
| --- | --- | --- |
| `bench` | 2048×1280 | epoxy slate `#1C242B`, resin mottling, 9,000 mineral flakes (ice / aluminium / teal / lime), 260 chips, polish streaks, 7 old beaker rings, vignette |
| `mat` | 1428×1037 | liner: grid dots, north ruler, teal double border, corner crosses, printed legends, ring marks |
| `microBase` / `stageTop` / `armTop` | 1000×1026 / 1040×1040 / 640×750 | enamel base with legend & serial; anodised stage with protractor ring, lime index wedge, UV-shield warning; head plate with UV two-ring print |
| `rackTop` + 6 `slideLabels` | 1024×1141, 912×186 | slot channels + numbers; frosted labels with colour cap, code, scribble, barcode |
| `plateTop` | 1054×731 | clear-plate frame, row letters, column numbers both edges, header line |
| `binderCover` / `binderInside` / `binderPages` / `pageEdge` | 1024×1336 ×3, 64×256 | cloth weave + label block; bench rules + stamp; protocol log with handwriting; page lines |
| `badge` | 768×1068 | header band, logo ring, monogram avatar, chips, name block, guilloche, barcode, laminate glare |
| `glowSpill`, `halo`, `knurl`, `uvCap`, `sticky` | 512–128 | additive spill, UV halo ring, knurl band, concentric UV lamp cap, the bench note |

### 3.5 Microscopy painter (`microscopy.js`)

Six sample **kinds**, each painted in two regimes (`bright` = transmitted light, `dark` = fluorescence) with a shared sprite set (`glowTeal`, `glowLime`, `glowWhite`, `glowSoftTeal`, `droplet`, `dotTeal`):

| Kind | Static layer | Dynamic layer |
| --- | --- | --- |
| `mito` — *Fission Tide* | 14 wobbly cells + nuclei | 84 drifting, bending mitochondria (lime/teal rods with additive halos) |
| `sparks` — *Calcium Bloom* | 8 striated cardiomyocytes | 38 spark sites (30 single + 8 paired echoes) — radial flashes that grow and fade on individual periods |
| `actin` — *Actin Swell* | 10 spread cells + stress fibres | a 3-band travelling wave clipped to each cell, expanding from its pole |
| `pores` — *Pore Lattice* | 3 nuclei + 6 small cells | ~170 rim/interior pores twinkling with a slow sweep highlight |
| `droplets` — *Lipid Glow* | 8 hepatocytes + 30 teal mitochondria | 52 jiggling droplets (sprite gradient) |
| `contacts` — *Contact Sites* | 6 cells, 15 ER tubules, 22 mitochondria | 16 cargo vesicles travelling the ER + 20 pulsing contact sites |

Static layers are cached per `(kind, mode, size)`; the dynamic layer is drawn each tick. `paint(kind, uvness, t)` paints the bright frame and composites the dark frame at `alpha = uvness` during a transition (single-frame paint at 0 or 1). The stage repaints at ≈ 24 fps (frozen at t = 1.6 s under reduced motion); the dossier dialog runs its own 480² painter at ≈ 14 fps.

### 3.6 State & events

`stage.emit()` pushes `{ view, light, sampleIndex, hover, overlayReady, reduced, portrait, circle }` to Vue via `onChange` (deduped by JSON key). Stage → Vue callbacks: `onOpenDossier(i)`, `onToast(msg)`, `onLight(mode)`, `onSample(i)`. Vue → stage: `go(view)`, `back()`, `toggleLight()`, `setSample(i)`, `stepSample(±1)`, `setPlateFocus(i|null)`, `attachOverlay(el)`. `window.__desk` exposes `{ stage, get, slide(i), microscope(), uv(), plate(), well(i), binder(), badge(), scopeCircle(), openDossier(i), closeDossier(), go(v), toggleLight(), setSample(i), setPlateFocus(i) }` for the harness.

---

## 4. Design system

### Palette (clinical cool — no warm cream, no pure black)

| Token | Hex | Use |
| --- | --- | --- |
| Epoxy Lab Slate | `#1C242B` | bench, glass chrome, dark surfaces |
| Slate 2 / 3 | `#232E36` / `#2C3944` | glass hover, inner panels |
| Clinical Teal | `#14B8A6` (+ hi `#5EEAD4`, ink `#0B7269`) | brand accent, bezel, binder, pills, focus ring |
| Fluorescence Lime | `#84CC16` (+ hi `#BEF264`, ink `#4D7C0F`) | UV pilot, gain wells, key finding bar, tags |
| Borosilicate Ice | `#D8ECEF` | lines, glass, secondary text |
| Anodized Aluminum | `#8A99A8` | stage, knobs, objectives, clips |
| Crisp Lab White | `#F0F6F7` | light text, paper dockets, enamel |

Brightfield is built from white liner + white enamel + 1.28 key light; UV mode drops the frame luminance from **84.8 → 38.4** and pushes mean G/R to **4.0** (measured).

### Typography (self-hosted, inlined WOFF2 in `src/styles/fonts.css`, 0 runtime font requests)

- **Spectral** (Production Type, SIL OFL) — display serif for titles, study names, quotes (`400`, roman + italic only, as it ships).
- **IBM Plex Sans** (IBM, SIL OFL) — variable `wght 100–700`, UI and long-form.
- **IBM Plex Mono** (IBM, SIL OFL) — 400/500 for instrument labels, plate coordinates, DOIs, receipts; `tabular-nums` on every number.

### Craft rules applied (`ui-skills-craft-rules.md` + `fwa-2026-spatial-archive-and-playful-ui.md`)

- `@media (hover: hover)` around **every** `:hover` rule (CSSOM audit: 0 outside), `-webkit-tap-highlight-color: transparent`, `:active { transform: scale(0.96) }` on 10+ controls.
- `overscroll-behavior: contain` on every scrollable dialog, panel, spread body, receipt and the binder host.
- No `ease-in`, no `scale(0)` opens (CSSOM audit 0/0); crisp ease-out / spring curves; dialogs scale from 0.97 not 0.
- `aspect-ratio` on the dossier micrograph frame; `text-wrap: balance` on headings, `pretty` on body copy.
- 44 × 44 px minimum on every chrome control and form control (audited).
- The error slot in the contact form is reserved (`min-height: 17px`, `visibility` toggled) so inline validation never shifts fields — measured CLS stays < 0.003 on every profile.
- Radical restraint: five pills, one back pill, one hint, one toast; the only "chrome" in the 3D world is printed on the instruments themselves.
- Real UI animation everywhere: spring camera, hover lifts, the breathing well wave, the live micrograph, the binder hinge, the UV darkroom swap, SVG scope ring tracking the projected disc.

---

## 5. Accessibility & graceful fallback

- **Semantics**: canvas `role="img"` with a descriptive label; a `.sr-only` outline carries the h1, bio, all six samples with their findings and a control summary. Panels are `<aside role="region" aria-label>` with labelled tabs (`role="tab"` + `aria-selected`), the plate map is a `role="grid"` with `aria-label` per cell and live readout (`role="status" aria-live="polite"`), dialogs are native `<dialog>` with `aria-labelledby`, toasts and scope card are `aria-live`.
- **Keyboard**: everything is reachable; `Esc` backs out; `U` toggles UV; arrows step samples; plate-map arrows/Enter/Space/Esc.
- **Focus**: `:focus-visible` ring in teal, instant (never tweened); focus moves to the dialog close button on open and returns after close.
- **WebGL off**: `DeskStage.init()` failures bubble to `App.vue`, which mounts **`FallbackPortfolio`** — a calm, scrollable editorial page: hero with copy email + Academic CV, all six samples with method/finding/note, the five methods, a real 8 × 12 numeric plate `<table>`, grants, team, all protocols/datasets/open-code rows and the Collaborate/Speak/Join lists. Verified with WebGL disabled via `getContext` override — **9/9 checks local and live** (`desk-lab-verify/fallback-local.json`, `fallback-live.json`).
- **Reduced motion**: springs snap, micrograph frozen, well wave frozen, ambient diff exactly 0, CSS cut to 0.01 ms.

---

## 6. Responsive behaviour

| Profile | What changes |
| --- | --- |
| **1440×900 desktop** | Landscape composition, right-hand panels (462 px), binder spread 1193 × 740 over the open binder, scope ring r 219, pills top-right. |
| **390×844 phone (touch)** | Portrait composition (`propsLayout(true)`: rack top-left, pipette stand + plate top-right, microscope centre, binder + badge bottom), pills move to the bottom row, panels become bottom sheets (max 47–60 svh), spread fills ≥ 93 vw × 64 vh as a single column with the tab row on top, scope card spans the width, scope bar sits above the pill row, hint wraps to two lines. |
| **844×390 landscape phone (touch)** | Short-landscape desk fit (halfW 10.6, content shifted south), compact side panels (`min(356px, 43vw)`, top 64 / bottom 54), scope card trimmed to two meta rows, scope bar at the bottom edge, binder spread 773 × 268 with two-column cards and a scroll body. |
| **1440×900 reduced motion** | Identical layout; every spring snaps on the next frame, micrograph & well wave frozen, ambient diff 0.000. |

---

## 7. Performance & robustness notes

- **26 textures** built once (~180–360 ms) with seeded PRNG; **192 draw calls**, **36.6k triangles**, **26 GPU textures** at rest; `InstancedMesh` for the 96 well rings + 96 well liquids; a single CanvasTexture (512², mip-mapped) for the stage.
- Micrograph repaint throttled by signature (`kind:uvQuantised:frame24`) — single paint per tick at rest, double only during the ~1 s UV cross-fade; a `paint` is **0.3 ms** (4.2 ms cross-fade) in headless SwiftShader.
- `PMREMGenerator` + `RoomEnvironment` env map only on metallic materials (metalness ≥ 0.45); shadow map refreshed only while springs move or for the first 4 frames.
- WebGL context loss/restore handled (counters in `debug()`, `needsUpdate` on all materials after restore).
- `window.__desk.get()` exposes `frames, calls, tris, textures, buildMs, ctxLost, ctxRestored, settled, paintCount, plateFocus, lightT, binderT, coverT` for the harness.
- Headless software-GL frame time is ~0.25–1.5 s per frame (SwiftShader); real GPUs render at display refresh. The local harness tolerates slow frames with state polling and a hard 15–20 s timeout on every evaluate / screenshot / input.

---

## 8. Verification

```sh
# local dist (4 profiles, one per run to keep browser sessions short)
cd /workspace/desk-lab-verify
CFG_FILTER=desktop  MERGE=0 ./run.sh verify.mjs
CFG_FILTER=mobile   MERGE=1 ./run.sh verify.mjs
CFG_FILTER=landscape MERGE=1 ./run.sh verify.mjs
CFG_FILTER=reduced  MERGE=1 ./run.sh verify.mjs
./run.sh fallback.mjs                      # WebGL off → fallback-local.json

# live csb.app (fresh session per profile; short sessions keep SwiftShader healthy)
URL=https://34kt5p.csb.app/ PROFILES=desktop   MERGE=0 ./run.sh live-verify.mjs
URL=https://34kt5p.csb.app/ PROFILES=mobile    MERGE=1 ./run.sh live-verify.mjs
URL=https://34kt5p.csb.app/ PROFILES=landscape MERGE=1 ./run.sh live-verify.mjs
URL=https://34kt5p.csb.app/ PROFILES=reduced   MERGE=1 ./run.sh live-verify.mjs
URL=https://34kt5p.csb.app/ TAG=live ./run.sh fallback.mjs
URL=https://34kt5p.csb.app/ PART=desktop ./run.sh live-shots.mjs   # → downloads/*.png
URL=https://34kt5p.csb.app/ PART=mobile  ./run.sh live-shots.mjs
```

- `verify.mjs` (620+ checks runner, real Playwright mouse / wheel / keyboard / tap input) → `verify-local.json`.
- `live-verify.mjs` (the csb.app preview shell stalls CDP input acknowledgements after screenshots, so the live pass opens fresh short sessions and drives the page through its own DOM handlers — `element.click()`, dispatched `PointerEvent` pairs at the projected disc, native-setter form fills — while measuring screenshots + state) → `verify-live.json`.
- `fallback.mjs` blocks WebGL via `getContext` override → `fallback-local.json` / `fallback-live.json`.

### Result matrix (final build `index-DJchFoe7.js` / `style-BxLqKSUO.css`, sandbox `34kt5p`)

| Profile | Local `verify.mjs` | Live `live-verify.mjs` (`https://34kt5p.csb.app/`) | WebGL-off fallback |
| --- | --- | --- | --- |
| desktop 1440×900 | **80 / 80** | **36 / 36** | local **9 / 9** · live **9 / 9** |
| mobile 390×844 (touch) | **78 / 78** | **36 / 36** | — |
| landscape 844×390 (touch) | **78 / 78** | **36 / 36** | — |
| reduced-motion 1440×900 | **81 / 81** | **35 / 35** | — |
| **total** | **317 / 317** | **143 / 143** | **18 / 18** |

Zero console errors, zero page errors, zero failed requests, zero external requests, 0 px horizontal overflow on every profile, local and live.

### Measured proofs

| Proof | Local desktop | Local mobile | Live desktop | Live mobile |
| --- | --- | --- | --- | --- |
| **UV ↔ brightfield pixel diff** (whole frame, threshold 26) | 60.6 % changed, mean Δ 51.5 | 56.8 %, 46.6 | 60.5 %, 51.2 | 56.8 %, 46.1 |
| **UV colour swing** (mean lum / mean G÷R) | 84.8 → 38.4, G/R 4.0 | 80.2 → 38.9, 3.5 | 84.7 → 38.6, 3.9 | 80.3 → 39.7, 3.4 |
| **Slide swap in scope** (eyepiece disc region) | 25.0 % changed, mean Δ 16.9 | 25.7 %, 16.0 | 25.0 %, 16.8 | 26.1 %, 16.2 |
| **Well-plate wave** (plate region over ~1 s) | 16.8 %, mean Δ 3.28, inst Δ 0.159 | 3.3 %, 0.60, inst Δ 0.179 | 17.1 %, 2.38, inst Δ 0.177 | 3.5 %, 0.59, inst Δ 0.197 |
| **Well focus (B8)** (plate region, before → after) | 28.3 % changed, mean Δ 11.3 | 5.6 %, 2.28 | 31.2 %, 13.1 | 6.0 %, 2.37 |
| **Contact form → receipt** (panel region, live) | — (local verifies receipt DOM) | — | 18.2 % changed, mean Δ 20.6 | 27.0 %, 32.0 |
| **Dossier dialog micrograph canvas** (distinct colours) | 45–48 (480²) | 43 | dialog verified, canvas live | dialog verified |
| **Scope ring vs projected disc** (cx, cy, r error px) | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 | 0 / 0 / 0 |
| **CLS** | 0.0003 | 0.0003 | 0.0029 | 0.0000 |
| **Reduced-motion idle diff** | 0.00000 / meanAbs 0 | — | — | — |
| **Ambient motion** (non-reduced, ~1.2 s) | 0.37 % changed | 0.35 % | — | — |

Example receipt produced by the live run: `PN-26-xxxx` with `mailto:lab@priyanair.example?subject=Lab%20enquiry%20PN-26-…%20—%20Imaging%20collaboration&body=…` (the id hashes name + email + topic + timestamp, 4 digits).

Screenshots for visual inspection: `downloads/desk-lab-live.png` (brightfield desk), `downloads/desk-lab-uv.png` (UV fluorescence), `downloads/desk-lab-sheet.png` (dossier on sample 03 · Actin Swell), `downloads/desk-lab-mobile.png` (390×844). Extras in `desk-lab-verify/shots/`: `live-scope.png`, `live-methods.png`, `live-binder.png`, `live-contact.png`, `live-mobile-scope.png`, `live-mobile-uv.png`, `fb-local-top.png`, `fb-local-samples.png`, `fb-local-methods.png`, `fb-local-cv.png`.

---

## 9. Deploy

```sh
cd /workspace/templates/desk-lab-priya-vue && PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH npx vite build
cd /workspace/desk-lab-verify && python3 deploy.py        # dry run: python3 deploy.py --dry
```

`deploy.py` POSTs the text-only `dist/` (`index.html`, one CSS bundle with inlined WOFF2, one JS bundle, `sandbox.config.json` — 4 files, ~925k chars, zero binaries) to `https://codesandbox.io/api/v1/sandboxes/define?json=1` and writes `desk-lab-verify/deploy.json`.

- **Final sandbox**: `34kt5p` → live **https://34kt5p.csb.app/** · editor **https://codesandbox.io/s/34kt5p**
- Earlier iterations (superseded, kept for the record): `xw7yfn`, `hht89d`, `qrn6n8`, `67xnqy`.

---

## 10. Originality & assets

- **Person, lab, institute, journals, DOIs, grants, datasets, tools and all copy are original and fictional.** DOIs use the reserved `10.5555` example prefix with an explicit “(placeholder)” label and resolve to nothing.
- **No photographs, no external images, no 3D model downloads**: every surface, glyph of text and micrograph is drawn procedurally in Canvas 2D with seeded randomness (`mulberry32`) at build time; the only binary assets are three open-source font families (Spectral — Production Type, SIL OFL 1.1; IBM Plex Sans & IBM Plex Mono — IBM, SIL OFL 1.1), inlined as WOFF2 data URIs in `src/styles/fonts.css` (generated by `desk-lab-work/fetch_fonts.py`).
- **Palette** is unique to this desk: Epoxy Lab Slate / Clinical Teal / Borosilicate Ice / Fluorescence Lime / Anodized Aluminum / Crisp Lab White — no warm cream ground, no pure black, and no palette reused from the other desks in the series.
- **Props** are original to a cellular-biology bench (fluorescence microscope with a live stage disc, slide rack, pipette carousel + 96-well plate, ring binder, laminated badge) — no shared models, layouts or copy with any other desk.
- No edits were made to `effects-shelf/`, `component-packs/` or `scheduled-actions/.../notes.md`; no `.zip` was produced.

---

## 11. Search index, aliases & typo-tolerance

**Primary keywords:** Dr Priya Nair lab bench portfolio · desk #6 · desk #170 · template 170 · medical researcher portfolio · cellular biophysicist portfolio · principal investigator portfolio · research lab portfolio · scientist portfolio · medical lab template · laboratory 3D template · microscope 3D portfolio · fluorescence microscope · binocular microscope · brightfield · fluorescence · UV mode toggle · darkroom toggle · 96-well plate · microplate · pipette stand · slide rack · glass slides · protocol binder · lab notebook · lab badge · ID badge · academic CV · study dossier · publication dossier · DOI placeholder · grants · lab team · methods · plate map · datasets · open code.

**Aliases / intents:** medical lab bench template, lab portfolio Vue, Vue 3 lab template, Three.js lab bench, Three.js microscope, procedural microscopy canvas, animated cellular samples, mitochondria fluorescence, calcium sparks, actin wave, nuclear pores, lipid droplets, ER-mitochondria contacts, lab methods panel, research grants panel, lab team list, printable academic CV, printable CV dialog, validated enquiry form, mailto draft, PN-26 reference, warm-free clinical palette, teal lime scientific UI, top-down 3D desk, interactive 3D bench, 10-desk series Desk 6, template #170, desk-lab-priya-vue.

**Common typos / misspellings (search should still hit):** Priya Niar, Priya Nairr, Dr Priya Nair lab, Pria Nair, Priya Neyer, labbench, lab-bench, labbence, lap bench, microscop, microscpoe, microsope, microscopse, flourescence, florescence, flourscence, brightfeild, bright field mod, UV togel, toggle UV, well-plat, 96 well plate, 96well, ninety six well, pipet stand, pipete, pipette standd, slide rackk, slides rack, protocal binder, protocol biner, protocoll, doucment, dosier, dossierr, laboratry, labrotory, labratory, biophsicist, biophysist, biophysisist, celular, cellulr, micoscopy, microscpy, grantss, reserch, researcherr, academic CVV, acadamic CV, curriculam vitae, collaboate, colaborate, speakking, join labb, PN26, PN 26, PN-26-####, priyanair, priya nair example, desk lab, desk-lab, lab desk, labdesk, medical desk, research desk, scientist desk, bench portfolio, bench-portfolio, 3d lab templet, vue3 lab templat, vue lab templates, labs bench, tablab, lab-template.

---

## 12. FAQ / gotchas

- **Why doesn't the UV lamp click go to the microscope view?** It does when you click the microscope body; the UV port sits on the head and in front of the eyepiece pads, so `pickAt()` resolves anything inside the lamp's projected circle (≥ 30 px) to `uv` first.
- **Why is the scope ring an `<svg>`?** The ring, ticks and scale bar follow the projected 3D disc while the camera springs; position them by layout (left/top/width) and you get a real CLS entry (0.017 on mobile). SVG shapes aren't layout boxes, so the CLS stays at ~0.
- **Why does the contact form always reserve error space?** Same reason: injecting inline validation text pushed the fields below (CLS 0.007 per submit). Each `.field-err` keeps a 17 px slot and only toggles `visibility`.
- **Why two verification scripts?** The code-sandbox preview shell on `csb.app` intermittently stalls CDP input acknowledgements after a screenshot (the action still lands, the promise doesn't settle) and reaps long background browser sessions. `verify.mjs` runs the full 317-check suite with real input against the local dist; `live-verify.mjs` opens a fresh short session per profile and drives the same DOM handlers with dispatched events while measuring the live screenshots.
- **Why does the reduced-motion run report 81 checks instead of 80?** The wave-animation and reduced-motion specific checks swap (the wave check is skipped, the snap checks are added).
- **The micrograph looks different every sample — is it an image?** No. `microscopy.js` builds deterministic cell/organelle geometry per kind and draws it with glows and additive sprites, layered over a cached static canvas per regime; the cross-fade composites both regimes at `uvness` alpha.
- **Where do the colours come from?** `src/styles/tokens.css` (CSS) and the `COL` map in `src/lib/stage.js` (three.js). Changing one without the other will desync the UV cross-fade.
- **Does anything call the network?** No — fonts are data URIs, every texture is Canvas 2D, no analytics, no CDN.

---

## 13. Series context & changelog

- **10-Desk Interactive 3D Series** — Desk #6 (this build). Siblings: #161 Mina Park (React, computer science), #165 Toma Kagawa (React, architect), #166 Camille Beauregard (Vue, photographer), #167 Matteo Ferretti (Next.js, chef), #168 Kenzo Sato (Svelte, vinyl producer), #169 Sofia Lindström (React, botanist), #171 Henri Delacroix (Next.js, tailor), plus the ceramics and watchmaker desks. This desk keeps the series chrome (pills top-right, back pill, one hint, one toast), the same spring camera, overlay projection and verification rig, and its own profession, palette, props, typography (Spectral + IBM Plex) and procedural-microscopy centrepiece.
- **v1.0.0 — 2026-12-26/27**
  - Built `templates/desk-lab-priya-vue/` from scratch (Vue 3.5 + Vite 5.4 + Three.js r170 + lucide-vue-next 0.468): 9,200 lines of source, 26 procedural textures, a 917-line microscopy painter (6 kinds × 2 regimes), 5 interactive 3D props, 7 views/dialogs, WebGL-off fallback.
  - Verification: local **317/317** across desktop / mobile / landscape / reduced-motion, live **143/143** across the same four profiles on `https://34kt5p.csb.app/`, WebGL-off fallback **9/9** local and live.
  - Deploy: CodeSandbox Define API, sandbox `34kt5p`.
  - Screenshots: `downloads/desk-lab-live.png`, `downloads/desk-lab-uv.png`, `downloads/desk-lab-sheet.png`, `downloads/desk-lab-mobile.png`.
  - Iterations during the build: enlarged the stage block so the disc sits fully on it; re-centred the disc and base-band text; shrank the nosepiece turret and eyepiece pads; rebuilt the pipette carousel (pipettes were parented to the wrong group); re-routed the lanyard around the card; made the pipette hub and tip box matte to stop specular wash-out; strengthened the brightfield micrograph (cell fills, phase rims, bolder rods, more cells/mitochondria); moved the scope ring/scale to SVG; reserved the form-error slot; strengthened the well wave; single-line plate header; scale-bar contrast in brightfield; binder sign-off note.
