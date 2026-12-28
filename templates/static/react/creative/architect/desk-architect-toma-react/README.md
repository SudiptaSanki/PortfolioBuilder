# 📐 Toma Kagawa — Architect's Drafting Desk · 3D Blueprint-Slate Cutting-Mat Portfolio (React 18 + Vite 5.4 + Three.js r170)

**Category: Architecture / Residential & Civic Portfolio** · **Template #165** · **Desk #1 of the 10-different-kinds 3D tactile desk series**
**Template ID:** `desk-architect-toma-react`

**Toma Kagawa** is a fictional Kyoto / Osaka architect whose whole practice sits on one interactive top-down 3D drafting desk: a **Blueprint-Slate cutting mat** (`#162332`) printed with a cyan-blue grid, a ruler border, angle guides and stencil annotations, holding **six things you can pick up**: a **bundle of rolled blueprints** that unrolls into three architectural sheets (Site Plans · Sections · Elevations), a **foam-and-timber scale model** of six selected buildings that spins and swaps, a **tracing-paper stack** of Practice & Awards sheets that flip like a pad, a **brass drafting compass & scale ruler** that opens Specs & Tools, a **swing-arm architect's lamp** that swaps daylight for a warm drafting lamp, and a **vermilion redline contact card** with copy-email, a printable studio CV and a validated inquiry form that stamps a `TK-26-####` receipt and builds a `mailto:` draft.

Everything is original and procedural: no photographs, no external assets, no network fonts — Canvas 2D drawings, massing geometry and textures are all generated in the browser; four type families are inlined as base64 WOFF2.

> **Hook:** *Light buildings, drawn slowly, built to be repaired.*

| | |
|---|---|
| **Live preview** | **https://rcrq2n.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/rcrq2n |
| **Sandbox ID** | `rcrq2n` — create-only static sandbox, **4 files / 1,052,627 chars** (`index.html` 1,700 · `assets/index-BLY67w1f.js` 794,776 · `assets/style-hJ_0IOEa.css` 256,130 · `sandbox.config.json`) |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · **Three.js r170** · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · lucide-react 0.468 · hand-written CSS (4 files) · four self-hosted WOFF2 families inlined as data URIs |
| **Source folder** | `templates/desk-architect-toma-react/` — 26 source files in `src/` (≈ 8,200 lines incl. styles & data) |
| **Build** | `npm run build` → `dist/` (1 JS + 1 CSS bundle, `base: './'`, 1.1 MB) |
| **Verification harness** | `desk-architect-verify/` — `verify.mjs` (4 profiles × 6 sessions), `fallback.mjs`, `live-shots.mjs`, `deploy.py`, `png.mjs`, `lib.mjs`, `serve-lib.mjs`; reports `verify-loc.json`, `verify-live.json`, `fallback-loc.json`, `fallback-live.json`; shots in `desk-architect-verify/shots/` |
| **Local checks** | **512 / 512 PASS** — `1440×900` (130) · `390×844` touch (126) · `844×390` touch (126) · `prefers-reduced-motion 1440×900` (130) · **0 failed · 0 console/page/request errors · 0 px overflow · CLS max 0.00027** · **fallback 20/20** |
| **Live checks** | **512 / 512 PASS** on **https://rcrq2n.csb.app/** — same four profiles, same sessions · **fallback 20/20** |
| **Delivery screenshots** | `downloads/desk-architect-live.png` (1440×900 hero) · `downloads/desk-architect-lamp.png` (1440×900 warm drafting lamp) · `downloads/desk-architect-model.png` (1440×900 zoomed model view) · `downloads/desk-architect-mobile.png` (390×844, DPR 2) · extra `downloads/desk-architect-case-sheet.png` |
| **Archive** | **No `.zip` produced** (per brief). |

---

## 1 · Search terms & typo aliases (for the studio's template finder)

**Primary keywords:** toma kagawa · kagawa atelier · architect portfolio · drafting desk · drafting desk portfolio · architect drafting desk 3d · blueprint desk · cutting mat desk · 3d desk portfolio · interactive 3d portfolio architect · residential architect · civic architect · kyoto architect · osaka architect · japanese architect portfolio · foam scale model · massing model · architectural scale model · rolled blueprint · blueprint unroll · tracing paper vellum · vellum sheets · architect lamp · swing-arm lamp · drafting lamp · compass and scale ruler · scale ruler · triangular scale · redline · redline contact card · studio CV · commission inquiry form · react three.js portfolio.

**Style & era:** blueprint slate · cyan-blue cutting-mat grid · vellum white · drafting brass · signal vermilion redline · technical drawing sheet · architectural drafting · architectural presentation · model-making table · quiet dark studio desk · tactile top-down 3D · spring camera · procedural canvas textures.

**Desk props & interactions (how people will describe it):** roll of drawings · blueprint tube · scroll to roll sheets · site plan · section A–A · elevations · north & south elevation · timber library · courtyard house · ferry terminal · tea pavilion · art gallery · bathhouse · six selected buildings · case sheet dialog · prev/next building · vellum stack page flip · practice and awards · process · studio · exhibitions · specs and tools · CAD & BIM · timber joinery · kigumi · fabrication · materials · lamp toggle · daylight · warm light · redline card · copy email · TK-26 receipt · mailto draft.

**Typo aliases & misspellings (tested search strings):** `toma kagawa architech` · `tomo kagawa` · `takawa` · `kagawa architects` · `drafting desk portfolo` · `draughting desk` · `drafting desck 3d` · `architect portfolo` · `architecht portfolio` · `architecure portfolio` · `bluprint desk` · `blue print desk` · `cutting matt` · `scale modle` · `maszing model` · `vellam` · `tracing papr` · `red line contact card` · `drafting lamb` · `swing arm lampy` · `scaler ruler` · `bim specs` · `kigumi joinery` · `kyoto archtect` · `osaka archtect` · `3d tactile desk` · `desk desk series` · `deskk 165` · `template 165 architect` · `desk-architect-toma`.

**What this template is NOT (so the finder does not confuse it with its siblings):** it is **not** a laptop / manila-folder / iced-matcha student desk (that is #161 `mina-park-desk-react`), not a photographer's light table (#166), not a chef's recipe counter (#167), not a graph-paper single-sheet studio site (`atelier-plume-drafting-react`). Zero laptop, zero pink folder, zero matcha; the desk is an architect's cutting mat with rolled drawings, a foam scale model, vellum sheets, a brass compass, a swing-arm lamp and a redline card.

**Explicitly original:** 100% fictional practice, buildings, awards, exhibitions, copy, drawings, textures and palette. No reference site, photograph, logo or text was copied; there are no `<img>` tags and no runtime network requests beyond the two local bundles.

---

## 2 · Brief → delivery map

| Brief item | Delivered | Verified by |
|---|---|---|
| Identity **Toma Kagawa**, `desk@tomakagawa.example`, `TK-26-####`, Kyoto / Osaka residential & civic architect | `src/data/profile.js` (`PERSON`, `WORKS`, `PRACTICE_SHEETS`, `TOOLS`, `CV`) | meta title/description, contact copy + receipt checks |
| Palette **Blueprint Slate `#162332`**, **cyan-blue cutting-mat grid `#1D3550`**, **Vellum White `#F2F4F7`**, **Drafting Brass `#D4A84B`**, **Signal Vermilion `#E04A32`**; no warm cream / no pure black | `src/lib/layout.js` `PALETTE`, `src/styles/tokens.css`, all textures | meta theme-color, CSSOM tokens, hero chroma stats (51.6 % chroma, 1872+ colours) |
| **1 · Rolled Blueprint Tube / Scroll** (center-left) → click zooms & unrolls floor-plan sheet; scroll advances across 3 sheets (Site Plans, Sections, Elevations) | 3 rolled ribbons built from a travelling-roll geometry (`createRibbon`), reading stage at `z = 40`, wheel/swipe/←→/tabs | blueprint session: 3D pick, `unroll[]`, roll X/Z positions, 61 % pixel diff, sheet-by-sheet repaint diffs (≥ 5 %) |
| **2 · 3D Folded Scale Model** (center) → click zooms & rotates freely, revealing **6 works** (*Kamo Timber Library, Sora Courtyard House, Tsubame Ferry Terminal, Nijo Tea Pavilion, Higashiyama Gallery, Arashi Bathhouse*) with `<dialog>` case sheets (plan specs, area m², year, deliverables, prev/next) | `scene.js` massing builders (foam boxes + timber gable/hip/vault prisms on a smoked-oak plinth with folded paper site sheet), `ModelPanel`, `WorkDialog` | model session: 3D pick, 6 works list, drag yaw Δ > 0.5 rad, massing swap index 2, dialog open/next/prev/Esc/close, metrics/specs/deliverables counts, 62 % dialog diff |
| **3 · Tracing-Paper Vellum Stack** (top-right) → flips through **Practice & Awards** sheets (Process, Studio, Exhibitions) | 3D vellum stack (5 translucent sheets + brass clip + red pencil) + DOM vellum pages with 3D `rotateY` flip, paper-edge tabs | practice session: 3D pick, Process (4 steps) → Studio (6 facts, 5 awards) → Exhibitions (4 shows), 3D flip transform, 30 % pixel diff per flip |
| **4 · Brass Drafting Compass & Scale Ruler** (bottom-right) → **Specs & Tools** sheet (CAD/BIM, Timber joinery, Fabrication, Materials) | brass compass + triangular scale ruler + steel ruler + protractor in 3D; `ToolsPanel` accordion (`grid-template-rows` open/close, hover on hover-capable, tap + pin) | tools session: 3D pick, 4 groups, hover-expand (h > 40 px), 13.7 % panel diff, click pin / click collapse |
| **5 · Swing-Arm Architect Desk Lamp** (top-left) → toggles **Daylight ↔ Warm Drafting Lamp** (real light colour/intensity + shadow mood transition) | lamp geometry + `DAY`/`LAMP` light presets: spotlight, bulb & shade emissive, hemispheric/key colour shift, exposure, additive beam cone, stage work-light, warm CSS chrome | hero session: lamp pick & pill, spot/hemi/key/bulb/exp assertions, 85.8 % pixel diff on toggle, restores to < 4 % |
| **6 · Redline Contact Card** (bottom-left) → **Contact** overlay: Copy email, printable studio CV `<dialog>`, validated inquiry form (`TK-26-####` + `mailto:` draft) | redline card texture + red pen in 3D; `ContactPanel`, `CvDialog` (print CSS), `forms.js` | contact session: 3D pick, clipboard read-back, 3 inline errors + focus, bad-email path, receipt `TK-26-####`, mailto subject receipt, write-another, CV dialog content + print button |
| Chrome: single-line top-right whisper pills (**Models, Blueprints, Practice, Contact + Lamp**) + single bottom hint pill; zero HUD bloat, zero uppercase eyebrows, zero fake telemetry | `Chrome.jsx`, `app.css`; blueprint view swaps the hint for one sheet bar (3 tabs + hint) + one caption card | CSSOM audit (316 rules), screenshots |
| Self-hosted fonts (zero external font requests) | `src/fonts.css` — Fraunces, Space Grotesk, JetBrains Mono, Caveat (5 `@font-face`, base64 WOFF2) | `document.fonts.check` for all 4, external-request count = 0 |
| `@media (hover: hover)` on all hover rules; `overscroll-behavior: contain` on `<dialog>`; targets ≥ 44×44; `:active` scale 0.96; reduced motion instant snap; WebGL-off semantic fallback | `app.css`, `dialog.css`, `stage.js` snap paths, `AccessiblePortfolio.jsx` | CSSOM (0 hover outside media, 0 ease-in, 0 scale(0), overscroll ≥ 3, `:active` scale rules ≥ 4); target audit in every view/session; reduced profile; `fallback.mjs` |
| Deep analytic typo-tolerant README; deploy via CodeSandbox Define API; verify local dist AND live csb.app across 4 profiles + WebGL fallback; save 4 live screenshots | this file; `deploy.py`; `verify.mjs`; `live-shots.mjs` | 512/512 local + 512/512 live, fallback 20/20 + 20/20, screenshots visually inspected |

---

## 3 · The desk, piece by piece

### 3.1 Cutting mat & set dressing
- The mat (`texMat.js`, 2048 × 1362 canvas, regenerated when orientation changes) is a self-healing cutting mat on a darker desk: Blueprint Slate base with mottled pools, subtle knife cuts & eraser smudges, a **0.5-unit minor / 2-unit bold cyan grid**, cross ticks at major intersections, 15°/30°/45°/60°/75° guides fanning from the bottom-left corner with protractor arcs, ruler ticks & numbers on all four borders, a printed legend (`KAGAWA ATELIER · CUTTING MAT 600 × 900 · TK-26-165`), and **stencil annotations beside every prop** (`BLUEPRINTS`, `SCALE MODEL`, `PRACTICE + AWARDS`, `SPECS + TOOLS`, `REDLINE CONTACT`, `LAMP`; rotated labels in portrait).
- Props: a steel **T-square** with ruler top along the north edge, a translucent cyan **set square**, a vermilion **pencil** with brass ferrule.

### 3.2 Rolled blueprints (3 ribbons · reading stage `z = 40`)
- Each roll is the sheet itself: a 140-segment ribbon geometry wrapped around a brass-knobbed paper core (`core 0.25`, `spiral 0.13` → outer radius 0.38). The printed drawing lives on the inside (front face), the outer wrap shows a **printed title strip on the back** (blueprint blue for Site Plans, vellum for Sections & Elevations) pre-mirrored so the sheet name, drawing number and scale read correctly from outside.
- Unrolling is a **travelling-roll** model: `u · L` units lie flat from the roll's start while the remaining paper wraps around a roll that rolls to the right with the tangency point; at `u = 1` the bare core rests at the far edge. Sheet 0 unrolls on click; wheel / swipe / ←→ / tabs roll the current sheet back up and unroll the next, parking the other two rolls below the stage.
- The three drawings (`texDrawings.js`, 1440 × 1008 each, drawn by hand in Canvas 2D):
  - **A-101 Site Plans** (blueprint blue, white linework): site boundary, Kamo River band, contours, two reading halls + west archive/stair link around a planted courtyard, roof overhang dashes, grid bubbles A–E / 1–4, section cut A–A, dimension chains, north arrow, scale bar, title block, hand-written redline note.
  - **A-201 Sections** (vellum, ink): longitudinal section A–A with poché walls, glulam trusses (6 bays each), book shelves in elevation, courtyard with a tree and scale figures, glazed link, level marks (`GL ±0.000`, `+0.450 FFL`, `+4.200`, `+7.100 RIDGE`), dimension strings, detail callouts 3/4, a **vermilion revision cloud** around a raised clerestory monitor with a handwritten note and a red underline under the north hall label.
  - **A-301 Elevations** (vellum, ink): north & south elevations — standing-seam roofs, plaster + timber board / sugī-fin fields, clerestory glazing bands, courtyard tree through the gap, entry canopy + steps on the south, material leaders, dimensions, level marks, a redline cloud over the fin bay (`rev B — fins 300 c/c`).
- The reading stage lives on its own dark drafting-table plane far behind the desk (`z = 40`) so the unrolled sheet never collides with the mat props; a warm work-light switches on for it when the lamp mode is on.

### 3.3 Scale model (6 massings on one plinth)
- Smoked-oak plinth 3.9 × 3.0 with brass inlaid top frame and an engraved brass plaque (`KAGAWA ATELIER · MASSING MODEL · 1:200 · TK-26-165`); a folded-paper site sheet with crease shading, two origami hills, and a fake stamped `KAMO TIMBER LIBRARY · SITE 1:200`.
- Six switchable massing groups (white foam volumes, basswood timber roofs/slats, glass, water, stone, moss, tiny figures & trees):
  0. **Kamo Timber Library** — two gabled halls, colonnade walk, courtyard, west link, entry steps.
  1. **Sora Courtyard House** — three flat-roofed wings round a courtyard, timber screen slats, stepping path.
  2. **Tsubame Ferry Terminal** — timber deck, barrel-vault canopy on timber columns, glazed waiting hall, pier fingers, bay water.
  3. **Nijo Tea Pavilion** — stone base, timber engawa deck, hipped hinoki roof on four posts, moss mounds.
  4. **Higashiyama Gallery** — stacked offset volumes, timber louvres, stair/lift tower, rooftop lantern, corner glazing.
  5. **Arashi Bathhouse** — low gable roof over two halls, timber screen wall, stone basin garden with water, trees.
- In Models view: soft turntable after 3.2 s idle, drag to turn (yaw + clamped pitch with fling, spring settle), click the model or **Open case sheet** to raise the native `<dialog>`; the left panel lists all six works — selecting swaps the massing instantly with a small pop spring.

### 3.4 Vellum stack · Practice & Awards
- 3D: five stacked translucent tracing sheets (top sheet carries a procedural pencil roof plan, notes and brass stamp), brass binder clip with wire handles, red pencil resting on the corner.
- DOM: a vellum page with ruled lines, brass binding rule, three colour-coded paper tabs (`Process` brass, `Studio` cyan, `Exhibitions` vermilion) and **Turn sheet**. Turning flips the page with a real 3D `rotateY(−166°)` around its left edge (the turned page stays visible, mirrored, like a pad), over a paper-stack perspective; tabs / ←→ jump directly.
  - **Process** — four stages (Listen & walk the site · Measure & model · Detail & make · Build & revisit) + handwritten quote.
  - **Studio** — six facts (founded 2017, team, studios, clients, collaborators, registration), five awards.
  - **Exhibitions** — four shows (Frame & Grain, Drawings for a Ferry, Nine Courtyards, The Section as Site) + next-show note.

### 3.5 Compass, rulers & protractor · Specs & Tools
- 3D: brass drafting compass (two tapered legs, hinge, cross-bar with double knurled wheels, steel needle + lead), white **triangular scale ruler** with three printed faces (1:100 / 1:200 / 1:50 ticks), brushed **steel rule** in millimetres 0–27, brass protractor arc.
- DOM panel: four accordion rows — **CAD & BIM** (6 items), **Timber joinery** (5), **Fabrication** (5), **Materials** (6) — hover opens on pointer devices, click pins/unpins; body animates via `grid-template-rows: 0fr → 1fr`.

### 3.6 Swing-arm lamp · daylight ↔ warm drafting lamp
- 3D: weighted charcoal base with brass ring, brass lower & upper arms with dark bracing rods, knuckle joints, lathed enamel shade (navy outside, cream inside with emissive dial), brass rim, top cap and bulb.
- Toggling (click the lamp in 3D, the **Lamp** pill, or press `L`): a spring drives `lampT` 0→1 blending **every light**: hemisphere sky/ground colours and intensity (1.28 → 0.58), directional key colour/intensity (2.35 → 0.56), fill & rim down, an ACES exposure lift (1.00 → 1.08), a shadow-casting **SpotLight** at the bulb (0 → 118, visible only in lamp mode), a bulb point light, bulb/shade-inner emissive, an additive beam cone, a stage work-light for the blueprints, and warm chrome CSS (`data-lamp="1"`). The pill label flips to **Daylight**.

### 3.7 Redline contact card
- 3D: vellum card printed as a contact card and marked up in vermilion — double-circled email, arrow, tick, cloud around the tiny plan, `REV C — email here, not the studio line`, `REDLINE · 165` stamp — with a vermilion red pen with brass clip lying across it.
- DOM panel: mailto email link + **Copy email** (clipboard + toast), **Open studio CV** (printable `<dialog>`: summary, 4 roles, 2 degrees, registration & teaching, 6 selected works, 5 awards, 4 capability rows, Print button + `@media print` sheet), and a validated inquiry form: name / email / message with inline errors, focus to first invalid field, 5 project-type chips, deterministic receipt `TK-26-####` (from the note itself), `mailto:` draft carrying the receipt in the subject, **Write another**.

---

## 4 · Identity, copy & palette

| Token | Hex | Where |
|---|---|---|
| Blueprint Slate | `#162332` | desk mat, ink, chrome/token base |
| Cutting-mat grid | `#1D3550` (hi `#2A5A82`) | mat grid lines, stage table |
| Vellum White | `#F2F4F7` | paper panels, vellum sheets, vellum pages |
| Drafting Brass | `#D4A84B` (deep `#9A7223`) | compass, rulers, lamp arms, kickers, focus ring |
| Signal Vermilion | `#E04A32` (deep `#C33C25`) | redline pen & notes, active states, primary buttons |
| Supporting | cyan `#7FB6D6`, timber `#B9895A`, outer desk `#0F1A26` | balance accents only |

Zero warm cream, zero pure black. Typography: **Fraunces** (display serif for titles, building names, dialogs), **Space Grotesk** (UI & body), **JetBrains Mono** (drawing annotations, kickers, numbers, tabs, chips), **Caveat** (handwritten notes & quotes) — all self-hosted in `src/fonts.css` with `font-display: block`.

People & works (all fictional): Toma Kagawa · Kagawa Atelier · Kamo Timber Library (2021, 2,480 m²) · Sora Courtyard House (2023, 310 m²) · Tsubame Ferry Terminal (2024, 3,650 m²) · Nijo Tea Pavilion (2020, 96 m²) · Higashiyama Gallery (2022, 1,140 m²) · Arashi Bathhouse (2025, 640 m²).

---

## 5 · Motion, accessibility & anti-slop gates

- **`ui-skills-craft-rules.md`**: concentric radii on paper cards & buttons; elevation via layered shadows, borders for structure; `@media (hover: hover)` wraps **every** `:hover` rule (CSSOM-verified: 0 outside); `-webkit-tap-highlight-color: transparent`; `overscroll-behavior: contain` on dialogs, panels and vellum pages; `min-height: 44px` on every interactive control (audited in every session); `:active` press scale `0.96` on pills/chips/buttons; lucide-react icons at 1.5–2.2 px stroke in `currentColor`; `aspect-ratio` on the canvas; `text-wrap: balance/pretty`; `tabular-nums` on numbers; no `ease-in`, no `scale(0)`.
- **fwa-2026 gates**: whisper chrome (one pill row + one hint pill; blueprint view swaps the hint for one sheet bar), no status badges, no telemetry clocks/coordinates, no `01/02/03` spam, no `→` clutter.
- **`prefers-reduced-motion`**: springs snap to their targets (camera, pan, unroll, lamp, model, flips), turntable and parallax off, CSS transitions/animations collapsed, page flip instant. Hover ring & lift still give state feedback instantly.
- **No-WebGL / `?no3d`**: `AccessiblePortfolio` renders the full text version (all six works with plan specs & deliverables, blueprints, practice sheets, tools, CV, contact + mailto) and an "Open the interactive desk" pill; `#accessible-portfolio.sr-only` mirrors the same content for screen readers while WebGL runs.
- **Error resilience**: `webglcontextlost` is `preventDefault`-ed; `webglcontextrestored` re-flags materials and forces shadow refresh; a browser-initiated loss during the long software-GL sessions recovered to an identical frame (0-diff) in a dedicated test.
- **Dialogs**: native `<dialog>.showModal()`, Esc via `cancel`, backdrop click closes, focus trap native; the queued native `close` event is intentionally not wired back to React (it arrives late on slow frames and would close a freshly reopened sheet).
- **State**: keyboard — `Esc` back, `L` lamp, `←/→` sheets · works · practice pages, `Enter` opens the case sheet in Models.

---

## 6 · Architecture & source map

```
templates/desk-architect-toma-react/
├── index.html                 meta, theme-color #162332, inline SVG favicon
├── package.json · vite.config.js · sandbox.config.json
└── src/
    ├── main.jsx · App.jsx     WebGL probe → DeskApp or AccessiblePortfolio(page)
    ├── fonts.css              Fraunces / Space Grotesk / JetBrains Mono / Caveat (WOFF2 data URIs)
    ├── data/profile.js        PERSON · WORKS(6) · BLUEPRINTS(3) · PRACTICE_SHEETS(3) · TOOLS(4) · CV
    ├── lib/
    │   ├── canvas.js          canvas helpers (rng, roundRect, grain, fibres, wrap, downscale, toTexture)
    │   ├── forms.js           validateInquiry · receiptFor (deterministic TK-26-####) · mailtoHref · copyText · fontsReady
    │   ├── layout.js          PALETTE · SHEET dims · landscape + portrait prop layouts · reading stage (z=40)
    │   ├── texMat.js          cutting-mat texture (grid, rulers, guides, stencil labels per layout)
    │   ├── texDrawings.js     A-101 Site Plans · A-201 Sections · A-301 Elevations (Canvas 2D architecture)
    │   ├── texMisc.js         vellum sketch · redline card · roll backs · scale strip · steel ruler · plinth · plaque · site sheet · timber/foam/brass · stage table
    │   ├── geometry.js        createRibbon (travelling-roll unroll) · makeGable · makeHip · makeVault · makeShade · makeSetSquare
    │   ├── scene.js           builds desk, T-square, set square, pencil, lamp (+beam/light parts), 3 rolls, model + 6 massings, vellum stack, tools, card; DAY/LAMP light rigs
    │   └── stage.js           DeskStage: springs, 6 view poses, raycast picking, drag pan / drag spin / swipe, wheel & keys, lamp blending, debug()
    ├── components/
    │   ├── DeskApp.jsx        stage lifecycle, view state, dialogs, tools pin logic, window.__deskDebug
    │   ├── Chrome.jsx         pills, Lamp toggle, back pill, hint pill, sheet bar + caption, toast
    │   ├── ModelPanel.jsx · PracticeSheet.jsx · ToolsPanel.jsx · ContactPanel.jsx
    │   ├── WorkDialog.jsx · CvDialog.jsx · AccessiblePortfolio.jsx
    └── styles/                tokens.css · app.css · dialog.css · fallback.css
```

**Camera poses** (`stage.js computePose`): desk (tilt 12.5°, fit 8.75 × 4.82; portrait 3.05 × 6.5 at 7.5°), blueprint reading stage (2.5° tilt, 3.35 × 2.42), model (27° azimuth, 39° elevation, shifted right of the Models panel; portrait shifted up above the bottom sheet), practice (3° over the vellum stack), tools & contact (5°/4° with subject nudged away from their panels). Camera + 25+ object springs are critically damped and component-interpolated; `debug()` exposes `settled`, `unroll[]`, `rollX/rollZ`, `yaw`, `massing[]`, `lights`, `ctxLost/ctxRestored` for the harness.

**`window.__deskDebug`** (used by the harness): `get()` → debug snapshot; `stage` → the DeskStage instance (propLayout, pickAt, projectPoint, go…); `project(x,y,z)`.

---

## 7 · Run locally

```bash
cd templates/desk-architect-toma-react
export PATH="/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH"
npm run build          # → dist/ (index.html + assets/index-*.js + assets/style-*.css)
npx vite preview       # or serve dist/ statically
```

Verify (fresh browser per session; `PORT` avoids clashing servers):

```bash
cd /workspace/desk-architect-verify
# local dist, one profile/session at a time (MERGE=1 accumulates into verify-loc.json)
CFG=desktop TAG=loc MERGE=1 SESS=hero ./run.sh verify.mjs
# live csb.app
URL=https://rcrq2n.csb.app/ TAG=live CFG=mobile MERGE=1 SESS=model ./run.sh verify.mjs
# WebGL-off fallback
TAG=loc ./run.sh fallback.mjs          # local  → fallback-loc.json
URL=https://rcrq2n.csb.app/ TAG=live ./run.sh fallback.mjs   # live → fallback-live.json
# delivery screenshots from the live URL
ONLY=hero,lamp,model,mobile ./run.sh live-shots.mjs
```

---

## 8 · Verification matrix (final deployed build `rcrq2n`)

| Profile (viewport) | local dist | live `rcrq2n.csb.app` | sessions (hero · blueprint · model · practice · contact · tools) |
|---|---|---|---|
| desktop `1440×900` | **130 / 130** | **130 / 130** | 39 · 20 · 22 · 15 · 23 · 11 |
| mobile `390×844` (touch) | **126 / 126** | **126 / 126** | 35 · 20 · 22 · 15 · 23 · 11 |
| landscape `844×390` (touch) | **126 / 126** | **126 / 126** | 35 · 20 · 22 · 15 · 23 · 11 |
| reduced-motion `1440×900` | **130 / 130** | **130 / 130** | 39 · 20 · 22 · 15 · 23 · 11 |
| **total** | **512 / 512** | **512 / 512** | |
| WebGL-off fallback (`?no3d`, desktop + mobile) | **20 / 20** | **20 / 20** | |

**What every session asserts:** 0 console / page / failed-request / external-request errors (CodeSandbox shell noise filtered on live only) · 0 px horizontal overflow (document + every visible chrome element) · every visible interactive target ≥ 44 × 44 px · no unrecovered WebGL context loss · `settled` before measuring · CLS < 0.02.

**Measured pixel diffs (local dist, desktop unless noted):**

| Transition | metric | value |
|---|---|---|
| Hero frame richness | lumStd / chroma / draw calls / triangles / textures | 63.4 / 51.6 % / 133 / 12,354 / 19 |
| Lamp toggle (day → warm) | changed pixels | **85.8 %** (mobile 84.1 %, landscape 87.4 %, reduced 90.1 %) |
| Lamp back to daylight | changed pixels vs baseline | < 4 % (asserted; parallax-neutral pointer) |
| Blueprint unroll (desk → sheet 0) | changed pixels | **61.4 %** (+ 3D state: unroll 1.0, roll core at x = +3, z = 40, strap 0) |
| Sheet switch (Site → Sections → Elevations) | changed pixels | ≥ 5 % each (asserted); wheel, ←→ and tabs all drive it |
| Model rotation (drag 150 px) | yaw Δ / changed pixels | ≥ 0.5 rad (asserted) / **16.8 %** |
| Case sheet `<dialog>` | changed pixels | **61.9 %** (landscape 69.2 %, reduced 68.0 %) |
| Practice page flip (Process → Studio) | changed pixels | **29.7 %** (flip transform = matrix3d) |
| Tools accordion expand | panel-region changed pixels | **13.7 %** |
| Contact receipt state | panel-region changed pixels | **19.8 %** (+ `TK-26-####`, toast, mailto subject) |
| CLS (desktop / mobile / landscape / reduced) | cumulative layout shift | 0.00027 / 0 / 0 / 0.00027 |
| Pointer parallax (desktop) · reduced motion | camera Δx | > 0.03 world · 0 (disabled, asserted) |

**CSSOM audit (316 rules):** 14 `:hover` rules, **0** outside `@media (hover: hover)` · 0 `ease-in` / `transition: all` · 0 `scale(0)` · `overscroll-behavior: contain` on 4 rule groups · `-webkit-tap-highlight-color: transparent` present · ≥ 4 `:active` scale(0.9x) rules.

**Harness quirk (software GL sandbox):** SwiftShader in this headless sandbox force-loses WebGL contexts after ~ 75 s of browser lifetime. `verify.mjs` therefore runs a **fresh browser per session** (6 per profile). One reduced-motion model run observed a browser-initiated loss that the app restored to an identical frame (`ctxLost 1 / ctxRestored 1`); the check accepts only losses that were restored and the final live run carried none.

---

## 9 · Delivery screenshots (live csb.app, visually inspected)

| File | What it shows |
|---|---|
| `/workspace/downloads/desk-architect-live.png` | 1440×900 hero — Blueprint-Slate cutting mat, rolled blueprint bundle, foam & timber scale model, vellum stack, brass compass & scales, swing-arm lamp, redline contact card, T-square, set square, pencil |
| `/workspace/downloads/desk-architect-lamp.png` | 1440×900 warm drafting-lamp mode — spotlight pool on the model, dimmed studio, brass lamp ring & warm chrome, pill reads “Daylight” |
| `/workspace/downloads/desk-architect-model.png` | 1440×900 Models view — model turned in 3D, Selected Buildings panel (6 works), Open case sheet |
| `/workspace/downloads/desk-architect-mobile.png` | 390×844 mobile desk (DPR 2) — compact portrait layout, 5 pills in one row, hint pill |
| `/workspace/downloads/desk-architect-case-sheet.png` | extra — Tsubame Ferry Terminal case sheet `<dialog>` (metrics, plan specs, deliverables, prev/next) |

QA extras in `desk-architect-verify/shots/`: `live-06-blueprint-site.png`, `live-07-blueprint-sections.png`, `live-08-blueprint-elevations.png`, `live-09-practice.png`, `live-10-practice-studio.png`, `live-11-tools.png`, `live-12-contact.png`, `live-13-contact-receipt.png`, per-profile `loc-*` step shots, `*-fallback-desktop.png`, `live-fallback-*.png`.

---

## 10 · Notes, limits & provenance

- **Originality:** the practice, six works, copy, drawings, massing models, textures, palette and the whole interaction are original and fictional. Nothing was copied from any reference desk or architect site; the desk concept is the studio's own 10-desk series brief.
- **No binaries in `dist/`:** fonts are base64 WOFF2 inside the CSS bundle; there are no images to fetch — hence zero runtime network requests on the local build.
- **Deploy:** CodeSandbox Define API is create-only — a redeploy creates a new sandbox id. Current id `rcrq2n` (4 text files, 1,052,627 chars).
- **Untouched:** `effects-shelf/`, `component-packs/` and `scheduled-actions/.../notes.md` were not modified; no `.zip` was created.
- **Known cosmetic nits:** on a 390×844 portrait screen the contact card's bottom edge sits just above the hint pill; the vellum Practice page scrolls internally for the longer Studio / Exhibitions sheets on short landscape phones (290 px tall) — all controls stay reachable and ≥ 44 px.
