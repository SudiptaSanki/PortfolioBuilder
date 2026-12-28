# Vexor R1 — Hall-Effect Pro Game Controller, Exploded 3D PCB Teardown (React 18 + Vite 5.4 + Three.js r170)

**Template #154 — Vexor R1.** A hardware-grade product showcase for a fictional control-hardware label, **Vexor Instruments**, launching the **Vexor R1** Hall-effect pro controller. The hero is a real procedural Three.js game controller built from beveled extruded silhouettes and five separate layers — **matte cutaway top shell → controls (dual Hall-effect sticks, beveled D-pad, four face buttons, aluminum bumpers) → six-layer forest-green PCB with a 1600×1000 canvas-painted copper trace map → rumble motors and replaceable Li-Po cell → rear-paddle grip shell** — that **explodes upward on scroll**, or from three quiet text selectors (*Assembled · Exploded · PCB focus*). Hovering or tapping any part isolates that layer, dims the rest, glows its materials and updates one quiet caption line. No HUD boxes, no fake FPS/latency chrome, no KPI strips.

Direction studied: the **MotionSites "Game Controller"** exploded-hardware-teardown idea, rebuilt from scratch with 100% original brand, geometry, textures, copy, palette and code. Nothing from the reference is reused.

- **Live (csb.app):** https://rqk24v.csb.app/
- **Editor (CodeSandbox):** https://codesandbox.io/s/rqk24v
- **Source:** `templates/vexor-pad-teardown-react/`
- **Sandbox id:** `rqk24v`
- **Deliverable screenshots (live URL):** `downloads/vexor-pad-live.png` (1440×900 hero), `downloads/vexor-pad-exploded.png` (1440×900 exploded teardown), `downloads/vexor-pad-mobile.png` (390×844 mobile), plus bonus `downloads/vexor-pad-pcb-focus.png` (1440×900 PCB focus).

---

## 1. Quick facts

| Field | Value |
| --- | --- |
| Template number | #154 (Vexor R1) |
| Kind | Product showcase / single-page site (one connected vertical scroll, zero scroll-trap) |
| Brand fiction | Vexor Instruments — control hardware, 441 Foundry Row, Portland, Oregon |
| Product | Vexor R1 Hall-effect controller, from $149 USD, first run of 1,200 units, ships February 2027 |
| Stack | React 18.3.1 + Vite 5.4.21 + Three.js 0.170.0 + lucide-react 0.468.0 |
| 3D | One procedural `THREE.Group` controller: 5 layer groups, ~250 parts, extruded bezier silhouettes, canvas-generated PCB / stick / key / cell textures |
| Layers | 0 Top matte shell · 1 Controls · 2 Main PCB · 3 Rumble motors & cell · 4 Rear paddles & grip shell |
| Explosion | Local `LAYER_EXPLODE_Z = [3.2, 1.6, 0.0, -1.6, -3.2]` world units along Y (world Y = local +Z after the −90° table rotation) |
| PCB texture | 1600 × 1000 canvas: copper trace buses, ENIG pads, via stitching, MCU/USB/BATT/MOTOR footprints, silk labels (`VEXOR INSTRUMENTS`, `VX-R1 MAIN REV C`, `VX64-A2`, `HALL_L/R`, `TP1–12`, `VX-LABS 2026`) |
| Fonts | Self-hosted WOFF2 data URIs: **Archivo** variable (wght 100–900, wdth 62–125%) + **Geist Mono** (400–600). `font-display: block` for zero CLS. Zero CDN requests at runtime |
| Palette | Charcoal `#0E0F12` · Deep `#08090B` · Surface `#14171C` · Graphite `#1A1D23` · Forest solder mask `#10241F` / `#16352C` · Ceramic `#F0F2F5` · Steel `#8A909B` · Signal Copper `#E87A3E` / bright `#F2955E` · Gold ENIG `#D9A441` |
| Sections | Hero teardown stage → Hardware Layers → Precision Specs → Editions (3) → Reserve / Inquiry → Footer |
| Static output | `dist/` — 5 text files: `index.html`, `assets/index-*.js`, `assets/three-*.js`, `assets/style-*.css`, plus `sandbox.config.json` at deploy time (~913 KB of text for the Define API) |
| Verification | **154 checks passed, 0 failed** on the local build and **154 passed, 0 failed** on the live `csb.app` URL (desktop interactions 70 · profiles 79 · WebGL-disabled fallback 5) |
| Screenshots | `downloads/vexor-pad-live.png`, `downloads/vexor-pad-exploded.png`, `downloads/vexor-pad-mobile.png`, `downloads/vexor-pad-pcb-focus.png` |

---

## 2. What makes this template distinctive

1. **A real procedural controller, not a sprite or a box puppet.** `src/lib/padModel.js` builds the entire R1 from a single closed bezier silhouette (shoulder curves, outer grip bulge, grip-tip radius, inner grip waist, deep centre notch, home pill shelf) and then extrudes it with bevels for the shells, the PCB substrate and the bottom tray. Every control is modelled in top-view local coordinates and re-used by the SVG finish art, the spec copy and the 3D layout.
2. **Five real layers with believable internals.**
   - **Top matte shell** — the silhouette with six punched holes (two stick wells r 0.55, D-pad rounded square 1.04, face-button circle r 0.60, home pill, and an MCU window 0.86 × 0.42 with a copper bezel line). It is cut away over the `VX64` so the board is never hidden.
   - **Controls** — two Hall-effect thumbsticks (carrier well, dome, stem, cap, 256 px rubber-ring grip texture, copper well-bezel torus), four face buttons with letter cap textures (`Y / X / B / A`), a beveled single-piece D-pad (extruded plus shape, copper centre disc and four directional nubs), home pill + two option buttons, and two anodized-aluminum shoulder bumpers with copper inlay bars.
   - **Main PCB** — a 0.935-scaled silhouette board (6-layer FR-4 forest green, beveled), a UV-mapped 1600 × 1000 canvas top face, plus 3D components: `VX64-A2` MCU with pin legs and label, `VX-HUB` chip, crystal, USB-C receptacle with port slot, Hall sensors under both sticks, motor-driver chips in the grips, four tactile switch domes under the face buttons, and five electrolytic capacitors with metal tops.
   - **Rumble motors & cell** — a rounded 1,200 mAh Li-Po cell with a canvas-printed sleeve (`VXOR CELL · 3.7V · 1200mAh · Li-Po · VX-R1`), gold terminal tabs, two foam dampers, and two copper-wound eccentric-mass motors (copper coil body, darker end bands, dark caps, gold half-disc eccentric weight on a shaft).
   - **Rear paddles & grip shell** — the bottom silhouette with copper seam loop, two raised textured grip pads, four remappable paddles peeking out at the inner grip edges with copper tips, and four screw bosses.
3. **Scroll and click drive the same scene state, with no scroll trap.** The stage is a 370 svh wrapper holding a 100 svh sticky viewport. Wheel/touch scrolling always passes straight through to the sections. Progress `p` maps to `e = smoothstep(0.10→0.44)` (explode 0→1) and `f = smoothstep(0.66→0.90)` (PCB focus 0→1). Three whisper-quiet selectors scroll to `p = 0.015 / 0.50 / 0.885`; under `prefers-reduced-motion` the wrapper collapses to 100 svh and the selectors switch states directly with one static frame per state.
4. **Damped, interruptible, and cheap to pick.** Layer positions, camera keys, per-layer opacity / glow and highlight weights are all exponentially damped (time-step based, `dt` capped at 0.1 s). Picking does **not** raycast 250 detailed meshes: five invisible low-poly silhouette *proxy cards* ride with the layer groups, so hover/tap stays a 5-shape raycast.
5. **One clean caption line instead of a HUD.** Hovering or tapping a layer glows its materials copper, dims the other layers (opacity to ~0.32) and updates a single `aria-live` caption. In PCB focus the other layers fade to ~10–12 %, the PCB gets a whisper of copper emissive, and the camera pushes in to read the traces and silk labels.
6. **Editions with real finish art.** Three finishes — *Graphite*, *Ceramic*, *Circuit* — each get a bespoke top-view inline SVG technical drawing (`FinishArt.jsx`) using their own shell/grip/cap/accent colours, circuit-trace overlays for Circuit and a gloss band for Ceramic. Clicking a card opens a native `<dialog>` spec sheet with `overscroll-behavior: contain`, focus trap, Escape-to-close and focus restore; "Reserve in {finish}" presets the form and scrolls there.
7. **Reserve flow with receipts.** Inline validation (name, email, finish, order type, optional notes), then a confirmation panel with a generated `VX-26-####` code, a prefilled `mailto:` draft, a one-tap **Copy email** (Clipboard API + `execCommand` fallback) and "Make another reservation".

---

## 3. The 3D layer model

### 3.1 Layer heights (local z, before the table rotation)

| # | Layer | Group base z (assembled) | Explode offset | Internal thickness | World Y span when exploded (minus 0.35 pivot) |
| --- | --- | --- | --- | --- | --- |
| 0 | Top matte shell | 0.56 | **+3.20** | 0.115 + bevel ≈ 0.17 | +3.25 … +3.75 (plus bumpers at +0.27…+0.42) |
| 1 | Controls | 0.44 | **+1.60** | carrier 0.04 → stick top 0.36 | +1.88 … +2.43 (stick caps at +2.44) |
| 2 | Main PCB | 0.30 | **0.00** | board 0.07 → components to 0.23 | +0.03 … +0.23 |
| 3 | Rumble motors & cell | 0.10 | **−1.60** | cell 0.14, motors ±0.12 | −1.68 … −1.40 |
| 4 | Rear paddles & grip shell | −0.08 | **−3.20** | 0.115 + bevel + pads/paddles | −3.44 … −3.05 |

The table group (`table`) is rotated −90° about X and offset `(0, −0.35, −0.30)` so local `+z` becomes world `+Y` — that is why scrolling explodes the layers *vertically* while the controller stays in a 3/4 top-down cinematic view. A set of four dotted copper guide rails (48 points each, positions rewritten every frame) spans from the bottom shell top to the top shell underside, fading in with `e`.

### 3.2 PCB canvas map (`drawPcbCanvas`, 1600 × 1000, world bounds x −3.25…3.25, y −2.65…1.75)

- Dark forest base `#0f241e`, 1,100 grain flecks, four lighter mask pours, board e-box border.
- 19 hand-routed copper buses (MCU → both sticks, USB, face cluster, D-pad, battery, both bumpers, both motors, four rim routes, face/DPAD links, lower-centre runner), each bus rendered as `clearance stroke + copper stroke + sheen line` with gold via rings at both ends, plus 46 seeded stitching vias.
- Footprints & pads: 12-pad Hall rings with centre pads around each stick, D-pad and face-button contacts, MCU pin rows, USB-C pad row, battery connector pads with `+ / −`, motor pads, shoulder header rows, 10 test points `TP1–TP10`, three fiducials, four mounting holes.
- Silk screen: `VEXOR INSTRUMENTS`, `VX-R1 MAIN REV C`, `U1 / U2 / Y1`, `HALL_L / HALL_R`, `D-PAD`, `FACE SW`, `MOTOR_L / MOTOR_R`, `BATT 3.7V`, `USB-C 1M`, `BUMPER_L / R`, `VX-LABS 2026`.

The canvas is used in a single `MeshStandardMaterial` map on a `ShapeGeometry` copy of the board; UVs are remapped from local x/y into 0–1 via `fitShapeUV`.

### 3.3 Camera keyframes (`stageKeys(width, height)`, FOV 34°)

| View | Direction (before normalise) | Fit box (halfW × halfH) | Target | Yaw |
| --- | --- | --- | --- | --- |
| Wide assembled | (0.02, 0.80, 1) | 4.60 × 3.10 | (−0.72, 0.00, 0.34) | −0.44 |
| Wide exploded | (0.02, 0.86, 1) | 4.60 × 5.28 | (−1.00, 0.04, 0.42) | −0.26 |
| Wide PCB focus | (0.0, 1.24, 1) | 3.00 × 2.25 | (−0.55, 0.14, 0.42) | +0.10 |
| Portrait assembled | (0.02, 1.30, 1) | 4.00 × 2.60 | (0, 0.02, 0.74) | −0.34 |
| Portrait exploded | (0.02, 0.98, 1) | 4.20 × 4.00 | (0, 0.10, 0.75) | −0.26 |
| Portrait PCB focus | (0.0, 1.42, 1) | 3.20 × 1.90 | (−0.12, 0.22, 0.40) | +0.10 |
| Short landscape assembled | (0.02, 0.90, 1) | 4.30 × 2.95 | (−0.78, 0.02, 0.02) | −0.42 |
| Short landscape exploded | (0.02, 0.86, 1) | 4.30 × 6.05 | (−1.00, 0.30, 0.35) | −0.26 |
| Short landscape PCB focus | (0.0, 1.24, 1) | 3.20 × 2.40 | (−0.45, 0.15, 0.25) | +0.12 |

`dist = fitDist(halfW, halfH, aspect) × ~1.03–1.04`, where `fitDist` takes the larger of height-fit and width-fit for the current aspect. The wide views park the model right of centre so the headline and caption keep the left column; portrait pulls the target z forward so the model sits between the hero copy and the bottom bar. Keys were tuned with a projection helper (`vexor-work/camfit.mjs`) that projects the shell corners through the real camera and reports pixel bounds per profile.

### 3.4 Lighting, materials, and software-GL degradation

- **Lighting:** warm key directional `(5, 9, 6)` 2.5, copper fill `(-7, 4.5, 3)` 1.0, cool rim `(-4, 5, -7)` 1.15, under-fill 0.35, hemisphere 0.72 and a `RoomEnvironment` PMREM (intensity 0.52) for metal reflections. ACES tone-mapping, exposure 1.08, sRGB output.
- **Materials:** every layer material is `MeshStandardMaterial` with `transparent: true` from creation so opacity and emissive changes are pure state updates (no shader recompiles on hover). Per-material bookkeeping stores `baseOpacity`, `baseEmissive`, `baseEmissiveIntensity` and `glowGain`; the engine writes `opacity`, `depthWrite` and copper `emissive` every frame from the damped `opCur / glowCur` arrays.
- **Software-rasteriser degradation:** on mount the engine probes `WEBGL_debug_renderer_info`; if the renderer string matches `swiftshader|llvmpipe|softpipe|software|swangle` it switches to `lowfx='lowres'` (no MSAA, 0.72 internal pixel ratio, IBL kept) so headless/software machines stay interactive. A `?lowfx=full|aa|noenv|lowres` query string overrides it for debugging. Real GPUs get full MSAA + IBL.
- **Reduced motion / WebGL failure:** under `prefers-reduced-motion` the engine draws a single static frame per state change (no rAF loop). If `WebGLRenderer` construction throws, the stage swaps in an inline SVG five-layer exploded diagram (`FallbackDiagram`) and keeps selectors, caption and the rest of the page working.

---

## 4. Scroll choreography and overlays (`src/components/Stage.jsx`)

- **Wrapper:** `#stage` is `370svh` tall with a `100svh` `.stage-sticky` (position sticky, top 0, overflow hidden). `p = clamp(−rect.top / (offsetHeight − innerHeight), 0, 1)`.
- **State mapping:** `e = smoothstep(0.10, 0.44, p)`, `f = smoothstep(0.66, 0.90, p)`; overlay state = hero (`p < 0.22`) → exploded (`0.22 ≤ p < 0.70`) → focus (`p ≥ 0.70`). Selector pressed state follows the overlay.
- **Selector:** bottom-right (bottom-centre full-width on phones) translucent capsule with three 44 px text buttons; clicking calls `window.scrollTo({ behavior: 'smooth' })` to the matching progress, or snaps directly when motion is reduced / WebGL failed.
- **Overlay:** top-left hero block (h1 `Vexor R1` with copper `R1`, one-line sub) fades/translates out when the overlay leaves `hero`; bottom-left caption (`aria-live="polite"`) swaps between default, layer caption (when a layer is highlighted) and the PCB-focus caption; a tiny `Scroll to open` cue with a running copper line appears only in hero. Everything except the selector is `pointer-events: none` so the canvas receives hover/tap.
- **Picking & highlight:** pointer move → proxy raycast (only layer 2 pickable when `focus > 0.45`) → `onHover(layer)` → App's `highlight = rowHover ?? stageHover ?? pinnedLayer`. Pointer up within 8 px toggles `pinnedLayer`; clicking empty canvas clears it. Returning to hero clears pinned isolation so the assembled controller is never left ghosted.
- **Hardware Layers list** (`LayersSection.jsx`): five full-width row buttons with hover/focus highlight (copper rail, gradient wash, shifted padding, tinted action pill) and per-layer 4-up spec grid. Clicking "Isolate in 3D" pins the layer and calls `stageRef.current.isolate()` — smooth-scrolls to exploded (or, under reduced motion, switches state statically and jumps to the stage).
- **Pausing:** an `IntersectionObserver` (rootMargin 120 px) toggles `engine.setActive()` so the rAF loop stops whenever the stage leaves the viewport.

---

## 5. Page inventory

| Section | Component | What it does |
| --- | --- | --- |
| Header (fixed) | `SiteHeader.jsx` | Quiet wordmark (copper V-glyph, `Vexor`, `Instruments`), 4 plain nav links (Layers, Specs, Editions, Reserve CTA), active-link scroll-spy underline, transparent → blurred charcoal on scroll. ≤ 900 px collapses into a 44 px `Menu` button that opens a native `<dialog>` right sheet (`overscroll-behavior: contain`, focus trap, Escape/backdrop close, scroll lock). |
| 1 Hero stage | `Stage.jsx` + `padEngine.js` | Scroll/click-driven exploded 3D controller; 3-state selector; hover/tap isolation with caption; pointer parallax (`±0.085 rad` yaw, gentle tilt, camera nudge) on fine pointers only; idle sway `sin(t·0.32)·0.045`; static SVG fallback. |
| 2 Hardware Layers | `LayersSection.jsx` | Heading "Five layers. Nothing glued." + lede + hint. Five interactive rows: name, meta, lead, 4 specs each, "Isolate in 3D" action. Hover/click linked to the 3D stage. |
| 3 Precision Specs | `SpecsSection.jsx` | Heading "Measured, not marketed." 5 groups (Sensing, Switches, Connection, Power, Body) × 16 hairline rows in a 2-column grid, each with value + explanatory note, `tabular-nums`. No counters, no badges, no KPI strip. |
| 4 Editions | `EditionsSection.jsx`, `FinishArt.jsx` | Three finish cards (Graphite $149 · Ceramic $159 · Circuit $169) with bespoke SVG top-view art, tagline, swatches, run size and "Open spec sheet". One shared native `<dialog>` with finish materials, in-the-box checklist, ships note, "Reserve in {finish}" and "Keep browsing". |
| 5 Reserve / Inquiry | `ReserveSection.jsx` | Editorial column (lede, 4 facts: First run 1,200 · Ships February 2027 · Deposit None today · Price From $149 USD, direct email) + form panel: segmented finish radios, name, email, order-type select, optional notes. Validates inline, returns `VX-26-####` receipt with `mailto:` draft, one-tap Copy email, live-region feedback, and reset. Confirmation scrolls the section into view. |
| Footer | `SiteFooter.jsx` | Wordmark, fictional address, concept-product disclaimer, Explore links (44 px), support email, "First run ships February 2027", Back to top, base line. |

---

## 6. Palette & typography tokens (`src/styles/tokens.css`, `src/fonts.css`)

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#0E0F12` | Anodized charcoal page surface (60 %) |
| `--bg-deep` | `#08090B` | Stage base / deepest ink |
| `--surface`, `--surface-2` | `#14171C`, `#1A1D23` | Cards, form panel, header pill (30 %) |
| `--forest`, `--forest-lit` | `#10241F`, `#16352C` | PCB solder-mask family |
| `--ink`, `--ink-2` | `#F0F2F5`, `#C9CED6` | Crisp ceramic text |
| `--steel`, `--steel-dim` | `#8A909B`, `#67707C` | Muted steel body / notes |
| `--copper`, `--copper-bright`, `--copper-deep` | `#E87A3E`, `#F2955E`, `#B65B28` | Signal copper — CTA, active selector, rails, seam, traces (10 %) |
| `--gold` | `#D9A441` | ENIG pads, fiducials, via rings, eccentric weights |
| `--line`, `--line-strong` | `rgba(240,242,245,.10/.18)` | Hairline structure |
| `--danger` | `#FF9C8A` | Inline form errors |
| `--font-sans` | `Archivo` variable (wght 100–900, wdth 62–125%) | Headlines (stretch 108–112 %, weight 690–760), UI and body |
| `--font-mono` | `Geist Mono` (400–600) | Micro-labels, spec keys, codes, receipts, meta |

Easing tokens: `--ease-out: cubic-bezier(.22,.61,.36,1)`, `--ease-spring: cubic-bezier(.34,1.3,.64,1)`. Radii: 8 / 12 / 18 / pill. Both font files are SIL OFL 1.1 and inlined as WOFF2 data URIs by `vexor-work/build_fonts.py` — zero network font requests.

---

## 7. Anti-slop & craft checklist

- Zero fake telemetry, zero FPS/latency HUD, zero coordinate stamps, zero KPI stat strips, zero floating dashboard cards, zero stacked badges.
- Zero `ALL-CAPS` eyebrows above headings (only mono *group labels* in title case — Sensing, Switches, Connection, Power, Body — and the small `.layer-row__spec-k` field labels inside the specs), zero decorative `01/02/03` numbering, zero middle-dot chains in visible copy, zero arrow-spam buttons.
- Humanized industrial-design copy: specific materials, torque values, real-sounding trade-offs ("white rubber goes grey in a month"), no generic SaaS superlatives.
- Concentric radii (`dialogs 22 / 16 / 12`, `panel 20 / 12`), `2px` optical icon balance via flex gap + pill padding, `@media (hover: hover)` around every hover rule (CSSOM-audited: 0 violations), `-webkit-tap-highlight-color: transparent` on buttons, `overscroll-behavior: contain` on the menu sheet, finish dialog, dialog panel and receipt `<pre>`.
- One icon set (`lucide-react`, stroke 1.5–2, `currentColor`): Crosshair, Check, CheckCircle2, Copy, Menu, X.
- `aspect-ratio` on the finish art frames, `text-wrap: balance` on headings, `text-wrap: pretty` on prose, `tabular-nums` on prices, codes and spec figures, ≥ 44 × 44 px touch targets on every control (touch-audited), `prefers-reduced-motion` static frames + instant scroll, WebGL fallback SVG diagram.
- Zero `ease-in`, zero `scale(0)` (CSSOM-audited). Entrance animations: opacity + small translate; dialog `translateY(10px) scale(.985) → none` (280 ms ease-out); drawer slides from right (300 ms ease-out).
- Zero third-party runtime requests (checked on live csb.app after filtering CodeSandbox's own host banner/watermark scripts); self-hosted fonts as data URIs.
- Zero CLS measured (0.0006–0.0013 end-to-end in desktop checks; caption min-heights and fixed `aspect-ratio` frames prevent layout movement during teardown captions).

---

## 8. Verification

Harness: `vexor-verify/verify.mjs` (Playwright, headless Chromium + SwiftShader), runner `vexor-verify/run.sh`, per-part JSON in `vexor-verify/verify-{local,live}-*.json`, logs alongside.

```bash
# local build (serves templates/vexor-pad-teardown-react/dist on :8991)
cd /workspace/vexor-verify
PART=desktop-a ./run.sh verify.mjs        # or: PART=all (slow under SwiftShader)
PART=desktop-b ./run.sh verify.mjs
PART=profiles-light ./run.sh verify.mjs   # desktop profile (1440x900)
PART=mobile ./run.sh verify.mjs           # 390x844 touch
PART=landscape ./run.sh verify.mjs        # 844x390 touch
PART=reduced ./run.sh verify.mjs          # prefers-reduced-motion
PART=fallback ./run.sh verify.mjs         # WebGL disabled

# live csb.app
BASE=https://rqk24v.csb.app PART=desktop-a ./run.sh verify.mjs   # etc. per part
```

| Part | Checks | Local | Live `rqk24v.csb.app` |
| --- | ---: | --- | --- |
| desktop-a (boot, wheel scroll, exploded, PCB focus, sections flow, selector clicks, canvas hover picking, layer isolate + clear, specs, CLS) | 36 | 36 / 36 | 36 / 36 |
| desktop-b (editions, dialog focus trap/Escape/restore, Reserve in Circuit, validation, receipt, mailto, Copy email, reset, header nav, hover-delta gates ×6, CSSOM, touch audit, resources, CLS, errors) | 34 | 34 / 34 | 34 / 34 |
| desktop-profile 1440×900 (four-phase canvas diffs, per-section overflow, CLS, CSSOM, touch, errors) | 11 | 11 / 11 | 11 / 11 |
| mobile 390×844 touch (drawer open/link/Escape, stage phases, tap selectors, layer isolate, overflow per section, spec dialog fit, preset, reserve, copy feedback, touch audit, CSSOM, CLS, errors) | 28 | 28 / 28 | 28 / 28 |
| landscape 844×390 touch (sticky = 390 px, stage phases, selector, menu sheet fit + internal scroll + Escape, per-section overflow, dialog fit + panel scroll, reserve, touch, CLS, errors) | 20 | 20 / 20 | 20 / 20 |
| reduced-motion 1440×900 (static 100svh stage, scroll does not morph, identical static frame on return, selectors switch states without scrolling, isolate jumps statically, sections, dialog, reserve, touch, CSSOM, CLS, errors) | 20 | 20 / 20 | 20 / 20 |
| WebGL-disabled fallback (SVG diagram replaces WebGL, single-viewport stage, selectors + caption, reserve flow, non-WebGL errors) | 5 | 5 / 5 | 5 / 5 |
| **Total** | **154** | **154 / 154** | **154 / 154** |

Notes on method: headless SwiftShader renders this WebGL scene at only a few fps, so the harness (1) uses a fixed wall-clock settle after each state change instead of frame-exact pixel hashing (idle sway is continuous), (2) compares JPEG canvas clips with an in-page pixel-diff ratio — differing states measured 38–68 % changed pixels, the same state at different sway phases ≤ ~16 %, with state-difference thresholds set at 25 % and same-state at 24 %, (3) disables the app's own CSS smooth-scroll timing inside tests so click-driven jumps are deterministic, and (4) emits the compare/isolate percentages into the logs. The first live visit clicks CodeSandbox's "Yes, proceed to preview" host gate; host-origin banner/phishing noise is filtered from console/resource audits.

Measured canvas diffs: desktop assembled→exploded 53 %, exploded→PCB focus 66–68 %, assembled→focus 63–65 %, isolate highlight vs plain exploded 29–82 % (depends on whether the hover highlight has settled); mobile 45 % / 44 % / 34 %; landscape 39 % / 44 %.

---

## 9. 5-minute cross-profession remix guide

The page is a **teardown showcase** archetype. Swap the five layer contents, the PCB canvas labels, the spec rows and the edition story; everything else (scroll scrub, selector, isolate list, dialog, reserve form, receipts) stays.

| Remix | Brand + product | Layer 0 → 4 replacement | PCB canvas tweak | Copy/spec angle |
| --- | --- | --- | --- | --- |
| **Synth / guitar pedal** | "Halden Audio FD-2" fuzz-delay pedal | Knob plate → footswitches & jacks → analog main board → 9V cell & spring reverb tank → die-cast enclosure | Replace trace buses with op-amp / BBD chip footprints, silkscreen `FD-2 REV B` | "True-bypass, serviceable", editions in powder-coat colours, reserve a first batch of 300 |
| **Espresso machine** | "Arco Duo 58" lever espresso | Cup rail & top panel → group head, levers, steam wand → control board + pump → boiler & vibe pump → stainless base | Board for PID/thermoblock; silk `PID-58`, `PUMP 230V` | Pressure profile specs, finishes: Steel / Crema / Copper |
| **Mechanical keyboard** | "Kestrel 65" gasket aluminum 65 % | Case top → keycap/plate layer → hot-swap PCB → foam + battery + daughterboard → case bottom & feet | Switch matrix routing instead of MCU buses; `KESTREL65 REV D` | Switch force/travel specs, batch finishes, group-buy reservation |
| **Field recorder / audio interface** | "Fenn R2" stereo USB-C field recorder | Faceplate with XY mics → preamp knobs & transport → main converter board → battery & speaker → rear shell | ADC/DAC chip footprints, XLR pad labels, `48V` silk | Sample-rate specs, memory card slot, reserve first run |
| **Camera body** | "Orbin M7" cinema camera | Top plate & dials → sensor + mount → image board + heat pipe → battery & storage sled → chassis base | Sensor pad array + BIONZ-style chip footprint | Sensor/lens specs, editions in cine finishes, dealer inquiry form |
| **E-bike battery module** | "Voltcell 52V" range extender | End caps → BMS cover → cell matrix PCB → 60-cell pack + fuse → extruded shell with mounts | BMS trace routing, cell-tap test points | Cell chemistry specs, certification rows, dealer reservation |
| **Smart thermostat / hearable** | "Pell 01" in-ear hearing aid | Faceplate → mic/speaker transducers → flex PCB + DSP → zinc-air cell → ear shell | Tiny DSP/BT footprints, antenna keep-out silk | Audiogram specs, ear-shell sizes, clinic inquiry |

Steps: (1) edit `src/data/site.js` (`BRAND`, `LAYERS`, `SPEC_GROUPS`, `EDITIONS`, `RESERVE`); (2) in `src/lib/padModel.js` swap the silhouette/parts inside the five builder functions and edit the text/pad positions in `drawPcbCanvas`; (3) re-tune camera keys with `vexor-work/camfit.mjs` if the footprint aspect changes; (4) update the title/meta/favicon in `index.html`; (5) `npm run build`, re-run the harness parts, re-deploy with `python3 vexor-verify/deploy.py`. Keep `Effects Shelf` and `component-packs/` untouched.

---

## 10. Build & deploy notes

```bash
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
cd templates/vexor-pad-teardown-react
npm install
npm run build            # -> dist/ : index.html + assets/index-*.js + assets/three-*.js + assets/style-*.css
python3 /workspace/vexor-verify/deploy.py --dry   # inspect payload
python3 /workspace/vexor-verify/deploy.py         # POST -> sandbox_id, live, editor -> deploy.json
```

- `vite.config.js`: `base: './'`, `cssCodeSplit: false`, `assetsInlineLimit: 100 MB` (fonts become data URIs so `dist/` stays text-only for the CodeSandbox Define API), `manualChunks` splits Three.js into `three-*.js`.
- Deployment is create-only without an account: every new `deploy.py` POST mints a new sandbox id; keep the latest id (`rqk24v`) and ignore older ones.
- CodeSandbox's free tier injects an "Open Sandbox" watermark button and a one-time "Yes, proceed to preview" gate; both are host chrome, not part of this template.

---

## 11. Search keywords & typo aliases (typo-tolerant index block)

**Primary:** game controller template, gamepad product page, 3D game controller teardown, exploded controller 3D, controller PCB teardown, exploded view PCB board, Hall-effect controller, pro controller landing page, gaming hardware showcase, Vexor R1, Vexor Instruments, hardware product page React, Three.js product showcase, scroll-driven 3D product teardown, interactive exploded diagram, PCB trace texture, forest green PCB, signal copper gunmetal palette, game controller exploded 3D React Vite.

**Secondary:** thumbstick Hall effect, rumble motors, eccentric mass motor, Li-Po battery pack, 1,200 mAh cell, rear paddles, back buttons, micro-switch face buttons, D-pad, shoulder bumpers, six-layer FR-4, ENIG gold pads, solder mask, silk screen, VX64 MCU, USB-C polling 1000 Hz, dongle, Bluetooth LE, controller reserve form, preorder form with receipt, native dialog spec sheet, product editions Graphite Ceramic Circuit, finish variants, design system product page, anti-slop HUD-free product hero, radical restraint template.

**Stack & effects:** React 18 template, Vite 5.4, Three.js r170, r170 Three.js, WebGL product hero, procedural Three.js model, ExtrudeGeometry beveled shell, CanvasTexture PCB, PMREM RoomEnvironment, scroll progress scrub, sticky scroll stage, pointer parallax, raycast hover picking, pick proxies, prefers-reduced-motion static fallback, SVG WebGL fallback, lucide-react icons, self-hosted Archivo variable font, Geist Mono, WOFF2 data URI fonts, zero CDN, static csb.app deploy, CodeSandbox Define API, static export, CLS zero, hover delta, 44px touch targets, overscroll-behavior contain, focus trap native dialog.

**Common misspellings / variants (all intended to match):** game controler, game controoler, controler, controler PCB, gamepad template, game pad, gampead, gamepad pcb, PCB teardown, PCB tcardown, teardwon, teardowm, exploaded, exploted, exploded veiw, exploded 3d modle, 3d controler, 3D Threejs, Three js, three.js r170, reactjs template, react template product page, vite 5 template, hardware templete, templete, tempalte, portofolio style product page, portFolio hardware, hall efect, halleffect, hall-effect stick, thumb stick, thumbstick drift, rumble motor, ruble motor, battrey, LiPo batteri, rear padles, paddels, back padels, pcb trasce, copper trace texture, solder mash, silkscreen, ENIG pads, FR4 board, 6-layer pcb, forest gren, gunmetle, gun metal charcoal, copper accent, signa copper, product showcase templat, showcase 3d product, product landign page, pre-order form, preorder reciept, reservaton form, reserve form, editions dialog, spec sheat, dialog spec sheet, esc closes dialog, zero scroll trap, no scroll hijack, scroll freindly, accesibility, a11y product page, resposive 3d product page, mobile 390 gamepad, landscape 844 controller, reduced motion 3d falback, webgl fallback svg, logo fictive hardware brand, Vexor R1 controller, Vexor contoller, Vexor R-1, VXR1, VX-R1, VX-R1 REV C, VX64, VXOR cell, vexor pad, vexor pcb teardown, vexor-pad-teardown-react, template 154, template #154.
