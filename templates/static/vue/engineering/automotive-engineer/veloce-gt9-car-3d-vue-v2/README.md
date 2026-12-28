# Veloce GT-9 · v2 — Usable Driver Showroom, Configurator & Owner Profile (Real 3D, 7 Real-Time Effects, Zero Sound)

> **CATEGORY TAG: `Automotive / 3D Car Configurator + Owner Profile Portfolio`**
> (also indexed as: usable car configurator template, driver owner profile site, EV showroom configurator, car build sheet, range and charging calculator, ownership journal, test drive booking form, 3D car showroom, WebGL car configurator, Three.js 7-effects showcase, Vue 3 car configurator, automotive owner dashboard, car enthusiast profile page, electric grand tourer configurator, dealer test-drive page, car spec comparison table, track-day checklist app)
>
> The **usable v2 rebuild of Template #176 (Veloce GT-9)** — a complete, working **driver & car-enthusiast showroom and owner profile** for the fictional Italian electric grand tourer **Veloce GT-9**, built with **Vue 3.5 + Vite 5.4 + Three.js r170 + lucide-vue-next**.
>
> Where v1 was a showroom demo with a shader-debug drawer (`FX`), v2 is the page a driver can actually use: a real configurator that updates the 3D car and a live MSRP estimate (paint, wheels, calipers, interior), a spec comparison table that follows your build, a range & DC-charging planner with honest maths, an ownership journal with service plan, over-the-air release notes and a saved track-day checklist, and a validated test-drive request that carries the exact build and returns a `VG2-26-####` reference plus a `mailto:` draft.
>
> **Strictly zero sound** — no Web Audio, no engine noise, no sound buttons anywhere. **All 7 real Three.js rendering effects are kept** (PBR clearcoat, 2048² soft shadows + contact AO, procedural PMREM HDRI strips, half-res planar Reflector, volumetric fog + headlight cones, GPU dust/airflow particles, ACES 3-way colour grade + bloom + dither); they now live in one quiet **Studio** button so drivers meet a real car first, not a debug bench.
>
> **v1 is untouched** (`templates/veloce-gt9-car-3d-vue/`, https://47m2r6.csb.app/). This is a standalone folder: `templates/veloce-gt9-car-3d-vue-v2/`.

| | |
|---|---|
| **Live preview (v2)** | https://zhm786.csb.app/ (CodeSandbox sandbox id `zhm786`, static template) |
| **Editor** | https://codesandbox.io/s/zhm786 |
| **v1 (kept online, untouched)** | https://47m2r6.csb.app/ — sandbox `47m2r6` |
| **Category** | Automotive / 3D car configurator + owner profile — a working tool, not a landing-page mock |
| **Subject** | Veloce GT-9 — fictional 2026 electric grand tourer by *Veloce Automobili* |
| **Stack** | Vue 3.5 SFCs (`<script setup>`) · Vite 5.4.21 · Three.js r170 (`WebGLRenderer` ACESFilmic, `PCFShadowMap`, `MeshPhysicalMaterial` clearcoat, lofted `BufferGeometry` body, `ExtrudeGeometry` / `LatheGeometry` / `TorusGeometry` wheels, `PMREMGenerator.fromScene`, `Reflector`, `FogExp2`, `THREE.Points`, `EffectComposer` + `UnrealBloomPass` + custom Grade `ShaderPass`, runtime `CanvasTexture`s) · lucide-vue-next |
| **Palette** | Gunmetal `#13161B` · Raised `#181C23` · Slate `#262B33` · Cool Silver `#B4BDC7` · Aluminium `#D9DFE5` · Ink Text `#E8EDF2` · Muted `#8D97A5` · Ice Accent `#8FD8F2` (never pure `#000000`, never warm cream) |
| **Type** | Sora 500/600/700 (display) · Geist 400–600 (body) · Geist Mono 400–500 (labels, prices, refs) — self-hosted WOFF2 inlined as data URIs, zero Google Fonts / CDN requests |
| **Interactions** | Drag to orbit · scroll / pinch to zoom · double-click to reset · camera pills `3/4 · Side · Rear · Interior` · desktop sticky configurator (stage pins left, build sheet scrolls up right, stage narrows so the car is never covered) · 5 paints · 3 wheel designs (Aero / Forged / Track) · 4 caliper colours · 4 interior trims — all live on the 3D car · running Est. MSRP · Copy build spec · Spec table follows the build · Range planner (temperature / speed / wheel sliders) · Service plan, OTA notes · Track-day checklist saved to `localStorage` · validated test-drive form → `VG2-26-####` + `mailto:concierge@veloce-automobili.example` draft + Copy summary · Studio panel (4 lighting looks, Headlights, Wind tunnel, 7 render-layer switches) |
| **Verification** | **456 / 456 checks passed · 0 failed** on the local `dist/` and **456 / 456 · 0 failed** on the live https://zhm786.csb.app/ URL across `1440×900` desktop (4 phases), `390×844` touch, `844×390` touch, `prefers-reduced-motion` and the WebGL-off `?no3d` fallback: 0 app console errors, 0 external requests, 0 failed requests, 0 px horizontal overflow at top / mid / bottom, CLS ≤ 0.0079 (budget 0.02), 282 meshes / 66,630 triangles in the WebGL scene, `AudioContext` and media-play calls **0**, measured pixel diffs for every camera preset, orbit drag, paint, wheel, caliper, interior, each of the 7 render layers, headlights, look and the DOM tools (see §10) |
| **Screenshots** | `downloads/veloce-gt9-v2-live.png` (1440×900 hero — flush splitter + forged wheels) · `downloads/veloce-gt9-v2-config.png` (1440×900 configurator + live build price) · `downloads/veloce-gt9-v2-range.png` (1440×900 range planner + owner profile) · `downloads/veloce-gt9-v2-mobile.png` (390×844 portrait) |
| **Build** | `npm install && npm run build` → `dist/` (≈ 944 KB total: 738 KB JS + 211 KB CSS incl. ~172 KB inlined WOFF2 fonts + 1.4 KB HTML, 4 files; 0 bitmap assets; all fonts inlined) |

> **Fictional sample content.** Veloce Automobili, the Veloce GT-9, every specification, price, city, email (`concierge@veloce-automobili.example`) and software version is illustrative demo data written for this template. No real company, vehicle, trademark or logo appears anywhere. All data lives in `src/data/showroom.js`.

---

## 1. What changed from v1 → v2 (Muse's brief)

Direct brief: *"Ok for these complete this like car it looks good but how car enthusiasts, driver can use it. Need a complete profile no unwanted sound AI slops buttons."*

| Area | v1 | **v2** |
|---|---|---|
| **Front chin splitter** | Flat carbon plank at `y = 0.086` from x 1.95–2.42, width ±0.83 — stuck out past the nose and hung 23 cm below the bumper like a **floating detached shelf** | **Lofted chin blade** (`buildChinSplitter()`, x 1.895 → 2.382) whose width follows the body's own lower plan edge (`wMaxS(x)·0.865 + 0.013`) and whose height follows the rising floor line (`yFloorS(x) − 0.005`). It tucks flush under the bumper lip, ends 22 mm ahead of the nose cap and never leaves the body silhouette. The protruding v1 end-fence boxes are gone |
| **Wheels** | Wheel "barrel" cylinder was 1.5× the tyre width, poking 6.7 cm out past the sidewall, spokes buried 6.5 cm inside, tiny hub — looked like a hollow cylinder | **Real forged wheel architecture**: 21″ proportions (rim radius 0.265 m, tyre 0.350 / 0.355 m, widths 0.275 / 0.305 m), lathe tyre with real **sidewall bulge + bead + 3 tread grooves**, inner barrel confined *inside* the tyre, machined **outer lip torus + lip flange ring**, dark inner well, **recessed cross-drilled rotor + hat** and a **colour-matched caliper** visible through the spokes, hub with **5 exposed lug bolts + centre cap + polished cap ring**. Three switchable spoke designs: **Aero** (flat disc, 5 turbine slots), **Forged** (5 Y-spokes, 10 tips), **Track** (10 thin spokes, deeper dish, centre-lock hex nut in caliper colour) |
| **Configurator** | 5 paint swatches only (in the FX drawer) | Full build sheet: **Paint** (5 clearcoat finishes), **Wheels** (Aero / Forged / Track), **Calipers** (Cyan / Gold / Rosso / Machined Silver), **Interior** (Nero Leather / Cognac Leather / Grigio Alcantara / Rosso Leather) — each updates the 3D car live, the **Est. MSRP** (`base $142,000 + options`), the **spec table column** and the **test-drive build recap**. **Copy build spec** writes a text build sheet to the clipboard |
| **Specs** | Static 8-figure grid | **Editorial comparison table** with one column per wheel design (Aero 21″ / Forged 21″ / Track 21″) — 0–100 km/h, range WLTP, peak power, battery, curb weight, Cd, 10–80% charge, top speed — the column for your build is highlighted and labelled *Your build*; plus a 4-card chassis / aero breakdown |
| **Range & charging** | none | **Range & charging planner**: ambient temperature slider (−10…40 °C), motorway speed slider (70…140 km/h), wheel selector (shared with the build) → estimated range, consumption, 10–80% DC stop time, 11 kW home charge, 650 km trip stop count — with the model documented in plain text |
| **Owner profile** | none | Warranty facts, **maintenance schedule** table, **OTA software release notes** table, **track-day prep checklist** (8 items) that persists in `localStorage` (`veloce-gt9-v2.track-checklist`) with progress count and reset |
| **Test drive** | "Private viewing" inquiry with finish select | **Test Drive / Allocation Request**: name, email, city select (9 cities), preferred date (`min`/`max` validated, past dates rejected), time of day, notes ≤ 300; the build recap is attached automatically → reference **`VG2-26-####`**, summary, **Open email draft** (`mailto:concierge@veloce-automobili.example`), **Copy summary**, start another request |
| **Above the fold** | Wordmark + pills `3/4 · Side · Rear · Interior · FX` | Wordmark + practical nav **Configure · Specs · Range · Journal · Test Drive** + one quiet **Studio** button. Full-bleed 3D hero with camera pills `3/4 · Side · Rear · Interior` bottom-centre, "From $142,000" caption, one hint line. No KPI strips, no glowing badges, no toggles on top of the car |
| **Technical layer toggles** | `FX` pill on the showroom = 7 switches + paints + looks in the hero | Moved to **Studio** (right drawer on desktop, bottom sheet on mobile): 4 lighting looks, Headlights, Wind tunnel, and the 7 render-layer switches |
| **Sound** | none | **Strictly none** — no Web Audio, no `<audio>`, no media play, no sound/mute buttons; the verification harness wraps `AudioContext` and `HTMLMediaElement.play` and asserts **0 calls** |
| **v1 leftovers** | — | v1 folder untouched; v2 ships its own components, styles, data and README |

---

## 2. Page architecture (every section is a working tool)

| # | Section (id) | Job | What is actually inside |
|---|---|---|---|
| 1 | **Top bar** | Wayfinding | Wordmark `Veloce GT-9` (h1, back to top) · nav `Configure · Specs · Range · Journal · Test Drive` (desktop) · `Studio` button (icon + label; icon only ≤ 920 px, aria-label "Studio display settings") · hamburger + dropdown menu ≤ 920 px (Escape / outside click closes, focus returns) |
| 2 | **Showroom** (`#showroom` → stage + `#configure`) | Meet the car, then build it | Full-bleed 100 svh Three.js stage with camera pills. **Desktop ≥ 921 px:** the stage is `position: sticky; top: 0`; as the build sheet scrolls up on the right (`--cfg-w: clamp(400px, 36vw, 500px)`) the stage narrows to the free width so the car stays centred and uncovered, the hero UI goes `inert`, and a small build tag (`Rosso Corsa, Forged 21″`) sits top-left. **Mobile ≤ 920 px:** hero on top, build sheet in normal flow below |
| 3 | **Configurator** (`#configure`, inside `.showroom__scroll`) | Build sheet | Paint (5 swatches, ✓ on selected), Wheels (3 cards with inline SVG wheel glyphs), Calipers (4 swatches), Interior (4 two-tone swatches) — each a 44 px+ `<button aria-pressed>` with `data-paint / data-wheel / data-caliper / data-interior` hooks. Live `.build` card: base row, one row per paid option, **Est. MSRP** (announced via `aria-live`), **Book a test drive** (`href="#test-drive"`) and **Copy build spec**, fine print, visually-hidden `role="status"` live region |
| 4 | **Specifications** (`#specs`) | Numbers | 8-row × 3-column comparison table (`Aero 21″ / Forged 21″ / Track 21″`), the column matching `build.wheel` carries `.is-current` + "Your build" pill; WLTP note; 4-card chassis & aero grid (Carbon-fibre tub · Active aerodynamics · Suspension · Brakes and 800 V pack) |
| 5 | **Range & charging planner** (`#range`) | Plan a long drive | Two labelled range inputs with live `<output>` and CSS fill (`#pl-temp`, `#pl-speed`, 44 px hit height, keyboard arrows work), wheel segmented control (bound to the build → 3D, price, spec column), output card: big estimated range + meter against the 610 km WLTP figure, consumption, 10–80% DC stop, 11 kW home charge, 650 km motorway-day stop count, and the full model in the fine print |
| 6 | **Owner profile & service guide** (`#journal`) | Living with one | 4 ownership facts (warranty 4 yr / 80,000 km · battery 8 yr / 160,000 km · service 24 months / 30,000 km · roadside 4 yr) · **maintenance schedule** table (24 / 48 / 72 months) · **software release notes** table (`2026.44 → 2026.32`) · **track-day prep checklist** (8 `role="checkbox"` buttons, 48 px rows, progress bar, "N of 8 packed" live count, Reset list) persisted in `localStorage` |
| 7 | **Test drive & allocation** (`#test-drive`) | Convert | Copy + notes + `concierge@veloce-automobili.example` · form: Full name, Email, City (9-city select), Preferred date (`type="date"`, `min` today, `max` +180 days), Time of day, Notes ≤ 300 with counter · **attached build recap** (`data-td-build`, live MSRP) · validation on blur + submit, inline `role="alert"` errors, `aria-invalid`, focus jumps to first bad field · success panel: ref `VG2-26-####` (`data-ref`), summary (name, email, city, date, build, MSRP, notes), **Open email draft**, **Copy summary**, Start another request |
| 8 | **Footer** | Close | Wordmark, fictional-marque line, section links, Back to top |
| — | **Studio panel** (`#studio-drawer`) | Quiet rendering controls | Closed by default. 4 **Lighting look** cards (Showroom Studio · Sunset Coast · Rainy Midnight · Wind Tunnel) · **Light and motion** (Headlights, Rolling / wind tunnel) · **Render layers** (the 7 switches: `pbr, shadows, hdri, reflection, fog, particles, grade`). Right panel on desktop, bottom sheet ≤ 640 px, compact scroll column in short landscape; Escape closes and returns focus to the Studio button |

---

## 3. The 3D showroom (Three.js r170, zero external assets)

**Engine:** `src/three/veloce.js` → `createVeloceShowroom({ canvas, stageEl, reducedMotion, initial, onState }) → api`
**Vue host:** `src/components/HeroStage.vue` (falls back to `StaticCoupe.vue` + note when WebGL fails or `?no3d` / `?3d=0` is set)
**Body & wheels:** `src/three/car.js` · **FX:** `src/three/effects.js` · **Grade:** `src/three/grade.js` · **HDRI:** `src/three/environment.js` · **Textures:** `src/three/textures.js`

### 3.1 Scene inventory

| Element | Count / construction | Notes |
|---|---|---|
| Body shell | Lofted skin, 67 lengthwise stations × 48 closed-ring samples | `sectionHalf()` + Catmull-Rom ring → `BufferGeometry`; wheel arches cut by `archProfile()`; fastback `yTop` / `wMax` / `wTop` splines; front & rear caps |
| Glass canopy | 1 lofted smoked canopy (−1.96 … 1.06 m, peak 0.40 m) | `MeshPhysicalMaterial` dark `#0a131c`, roughness 0.03, clearcoat 1.0 / 0.014, envMapIntensity 2.6, opacity 0.74, `depthWrite:false`, renderOrder 6 |
| Cockpit | Tub, dash, glowing strip, steering yoke, hub, 2 bucket seats + inserts, centre console + spine, mirror hint | Seat / insert / cabin colours driven by the **interior trim**; `applyInterior(trim)` recolours live |
| Wheels ×4 | **See §3.2** — tyre lathe, barrel, lip torus + flange, inner well, rotor, hat, caliper, hub, lug bolts / centre-lock nut, 3 spoke designs, arch liner | Radii 0.350 (front) / 0.355 (rear) m; axle x +1.42 / −1.36; front z ±0.83, rear z ±0.84; spin ω = 9.2 rad/s · windAmt in Wind tunnel |
| Front chin splitter | `buildChinSplitter()` — 24-station lofted blade, 0.024 m thick, double-sided geometry incl. front & rear caps | Bbox measured `x 1.895 → 2.382`, `y 0.153 → 0.307`, `z ±0.806` (v1: y 0.086–0.104, x → 2.42, z ±0.83) |
| Aero & trim | Carbon side skirts, 5-fin rear diffuser, ducktail + end plates, grille plane + frame strips, chevron emblem, LED headlight ribbons + DRL, OLED tail blade + top line + slashes, engraved `GT-9` badge, rear vent, mirrors + stalks, flush handles | Satin carbon `MeshStandardMaterial` with procedural twill |
| Paint | `MeshPhysicalMaterial`: metalness 0.86, roughness 0.24, clearcoat 1.0, clearcoatRoughness 0.04, flake `normalMap` scale 0.32 + `roughnessMap` | Satin Graphite → roughness 0.38, clearcoatRoughness 0.24, metalness 0.78 |
| Studio | Base floor, `Reflector` 26×26 (half-res RT, `clipBias 0.004`, `multisample 0`, custom elliptical-falloff shader), concrete overlay 28×28 (opacity 0.62 when reflection is on), contact AO plane 6.2×3.44 | See §3.5 |
| Counters | **282 meshes · 66,630 triangles** (only the selected wheel design is visible; the other two are `visible = false`), 380 dust points, 64 airflow streak pairs | `window.__veloce.getDebug()` exposes wheels, splitter bbox, face depths, colours |

### 3.2 Wheel architecture (what makes them read as real forged wheels)

Local wheel space: **+Z is outboard** (left-side wheels mirror via `root.rotation.y = π`). Half-width `hw = 0.1375` front / `0.1525` rear, rim radius `0.265`.

| Part | Geometry | Position |
|---|---|---|
| Tyre | `LatheGeometry` profile with **bead → sidewall bulge → tread → 3 circumferential grooves → bulge → bead** (60 segments) | outer sidewall at `±hw·1.01`, tread at `R − 0.014 … R` |
| Inner barrel | open cylinder r `rimR − 0.010`, length `1.58·hw` — confined **inside** the tyre | centre `z = −0.05·hw` (v1 barrel was 1.5·W long and stuck out 6.7 cm) |
| Outer lip | `TorusGeometry(rimR − 0.001, 0.0092)` + `RingGeometry(rimR − 0.027, rimR + 0.001)` lip flange | `z = hw·0.855` / `hw·0.852` |
| Inner well | `CircleGeometry(rimR − 0.008)` near-black | `z = −0.52·hw` (spokes read against depth, not daylight) |
| Brake rotor | `CylinderGeometry(0.196, 0.196, 0.026, 56)` cross-drilled `CanvasTexture` face | `z = 0.26·hw` (recessed behind every spoke design) |
| Rotor hat | cylinder r 0.074–0.080 | `z = rotorZ + 0.020` |
| Caliper | extruded arc 0.140 → 0.228 m, 0.042 m deep, beveled, **caliper material** | `z = 0.46·hw − depth`; arc upper-rear on the right side, mirrored on the left |
| Spoke face depth | **Aero** `0.68·hw` · **Forged** `0.60·hw` · **Track** `0.52·hw` (deeper dish) | all behind the lip plane `0.855·hw` |
| Aero | extruded disc r 0.252, 5 curved turbine slots (r 0.098–0.207), raised centre ring torus r 0.086 | 0.022 m thick, bevel 0.004 |
| Forged | 5 Y-spokes: tapered stem (r 0.052–0.142) + two swept arms to r 0.25, `ribbonShape()` polygon → `ExtrudeGeometry` 0.034 m, bevel 0.0045 | 5 units × 72° |
| Track | 10 thin tapered spokes (half-width 0.0105 → 0.0145), 0.026 m deep | offset 18°, 36° apart |
| Hub | cylinder r 0.060–0.066 | front face at `faceZ + 0.005` |
| Aero & Forged hub detail | centre cap r 0.026–0.028 (dark metal), polished cap ring torus r 0.030, **5 hex lug bolts** r 0.0082 on a 0.044 m circle | lugs proud of the hub face |
| Track hub detail | **centre-lock hex nut** r 0.036–0.040 in the *caliper* colour + lock pin | `faceZ + 0.012` |

`applyWheelStyle('aero' | 'forged' | 'track')` toggles the three spoke groups per wheel and re-arms the shadow map. `applyCaliper(hex)` recolours calipers **and** the track centre-lock nut. `applyInterior(trim)` recolours seat, seat insert, cabin and dark trim.

### 3.3 The 7 real-world effects (all real Three.js, each switchable in Studio)

All are **ON by default**. Each row is a `role="switch"` in Studio → Render layers, updating state, `aria-checked` and the scene.

| # | Effect (`data-fxkey`) | Implementation | Measured pixel diff when toggled OFF (1440×900, frozen clock) |
|---|---|---|---|
| 1 | **PBR clearcoat** (`pbr`) | `MeshPhysicalMaterial` clearcoat + flake normal/roughness maps; carbon, alloy, rubber, glass | **22.95 %** of the stage (1020×900, Studio panel open in both frames) |
| 2 | **Soft shadows** (`shadows`) | `PCFShadowMap`, 2048² key directional light (`bias −0.0004`, `normalBias 0.04`, `radius 5`), manual `shadowMap.needsUpdate`, baked contact-AO plane | **2.55 %** of the stage, **12.78–12.79 %** in the under-car region |
| 3 | **HDRI strips** (`hdri`) | `PMREMGenerator.fromScene()` of a procedural cyclorama (overhead strip tubes, warm front kicker, cool side panels, rear strip) | **53.55 %** of the stage |
| 4 | **Planar reflection** (`reflection`) | `Reflector` half-res RT + custom `FloorReflectorShader` under a semi-transparent concrete overlay | **47.66–47.67 %** of the stage, **72.02–72.05 %** of the floor region |
| 5 | **Volumetric fog** (`fog`) | `FogExp2` + 3 additive GLSL light-shaft cones + 2 headlight beam cones | **20.19 %** (local) / **20.14 %** (live) |
| 6 | **Particles** (`particles`) | 380 GPU dust motes (`THREE.Points` shader) + 64 airflow streak pairs (`LineSegments`) | **0.30 %** of the stage |
| 7 | **Colour grading** (`grade`) | `RenderPass → UnrealBloomPass → Grade ShaderPass` (exposure, ACES Hill fit, lift/gamma/gain, contrast, saturation, vignette, grain, TPDF dither) → `OutputPass` only when grading is off | **84.17–84.23 %** of the stage; all layers restored leaves **0.00 %** residual |

Extras in the same panel: **4 lighting looks** (Showroom Studio `#13161B` · Sunset Coast · Rainy Midnight `#08161F` · Wind Tunnel), **Headlights** switch (LED emissive, spotlights, beams, tail light) and **Rolling, wind tunnel** (spins the wheels and ramps the airflow streaks).

### 3.4 Camera, orbit, framing

- **Presets:** `hero` (az 0.74, elev 0.20, r 7.3, fov 30) · `side` (az 0, elev 0.075, r 8.3) · `rear` (az −2.3, elev 0.19, r 7.25) · `interior` (az 0.98, elev 0.30, r 5.3, ty 0.96, fov 32).
- Spring-damper camera (k 26, c 13.5) sub-stepped at ~60 Hz; azimuth takes the short way round; orbit drag clears the active pill; scroll zoom passes through at limits; pinch zoom; double-click → hero.
- **Responsive profiles from aspect:** portrait < 0.8 → r ×1.62, elev +0.20, fov +10 (hero r 13.2, fov 42, az 0.88) · square < 1.15 → r ×1.18, elev +0.10, fov +5 (this is the desktop **configurator stage**, 940×900 → r 8.61) · landscape > 1.95 → r ×0.90, fov +2.
- **Reduced motion:** no idle breath, camera snaps, on-demand frames (2 per change), shader clocks frozen, wheels never spin.
- **Context-loss recovery** re-bakes HDRI, shadows and materials (same as v1).

### 3.5 Debug / QA hooks on `window.__veloce`

`getDebug() · setEffect(key,on) · setPaint(id) · setWheelStyle(id) · setCaliper(id) · setInterior(id) · setLook(id) · setHeadlights(on) · setWind(on) · setCamera(id) · setBreath(on) · setPaused(on) · setFrozen(on) · snapWind() · renderNow() · dispose()`.
`getDebug()` now also reports `wheelStyle`, `caliper`, `interior`, `interiorHex`, per-wheel `styleGroups` visibility, `faceZ` depth map, `rimR`, `hw`, and the `chin-splitter` bounding box.

---

## 4. Configurator — options, prices, live estimate

Base: **GT-9 base, dual motor — $142,000** (USD, before taxes, registration and delivery).

| Group | Option | Price | Effect on the 3D car |
|---|---|---|---|
| **Paint** | Liquid Titanium `#B4BDC7` (high-gloss silver) | Included | `paintMat.color` |
| | Rosso Corsa `#BD1220` (three-coat solid red) | +$3,200 | |
| | Verde Bosco `#1E5C46` (metallic forest green) | +$2,800 | |
| | Midnight Cobalt `#1B3B8F` (metallic deep blue) | +$2,800 | |
| | Satin Graphite `#3B4048` (satin, softer clearcoat) | +$4,600 | roughness 0.38, clearcoatRoughness 0.24, metalness 0.78 |
| **Wheels** | Aero 21″ (flat aero cover, 5 turbine slots) | Included | aero spoke group; range factor 1.00 |
| | Forged 21″ (5 Y-spokes, 5 lug bolts) | +$3,900 | forged spoke group; range factor 1.02 |
| | Track 21″ (10 thin spokes, centre-lock nut) | +$6,400 | track spoke group + caliper-coloured centre-lock; range factor 1.035 |
| **Calipers** | Cyan `#23C6E6` | Included | `caliperMat.color` (calipers + track centre-lock) |
| | Gold `#E2AB3F` | +$650 | |
| | Rosso `#D3202F` | +$650 | |
| | Machined Silver `#C9D0D8` | Included | |
| **Interior** | Nero Leather (black, anthracite stitching) | Included | seat `#1c2027`, insert `#2a303a`, cabin `#22262e` |
| | Cognac Leather | +$2,400 | seat `#6a4226`, insert `#8a5a33`, cabin `#2a221c` |
| | Grigio Alcantara | +$1,800 | seat `#3a4049`, insert `#4f5865`, cabin `#2c3038` |
| | Rosso Leather | +$2,600 | seat `#5c1c20`, insert `#7d282d`, cabin `#291b1c` |

- **Est. MSRP** = 142,000 + paint + wheel + caliper + interior. Default build (Titanium · Forged · Cyan · Nero) = **$145,900**. All options (Rosso Corsa · Track · Gold · Cognac) = **$154,650**.
- **Copy build spec** copies a plain-text sheet (e.g. `Veloce GT-9 — build specification … Estimated MSRP: $145,900 USD …`) via `navigator.clipboard` with a `textarea` + `execCommand` fallback; the button flips to **Copied** for 2.4 s and the result is announced in a `role="status"` live region.
- **Book a test drive** is an anchor to `#test-drive`; the test-drive form always reads the live `build` object, so the recap and the submitted request carry the exact configuration.
- **Wheel ↔ Range ↔ Specs sync:** changing the wheel in either the Configurator or the Range planner updates the 3D car, the Est. MSRP, the highlighted spec-table column and the planner estimate.

---

## 5. Specification comparison table

| Spec | Aero 21″ | Forged 21″ | Track 21″ |
|---|---|---|---|
| 0–100 km/h | 2.7 s | 2.7 s | 2.6 s |
| Range, WLTP | 610 km | 598 km | 589 km |
| Peak power | 580 kW | 580 kW | 580 kW |
| Battery, usable | 108 kWh | 108 kWh | 108 kWh |
| Curb weight | 1,890 kg | 1,890 kg | 1,882 kg |
| Drag coefficient | 0.21 Cd | 0.215 Cd | 0.22 Cd |
| 10–80% DC charge | 14 min | 14 min | 14 min |
| Top speed | 305 km/h | 305 km/h | 310 km/h |

The WLTP column is consistent with the planner's wheel factors (610 ÷ 1.02 = 598; 610 ÷ 1.035 = 589). The column matching `build.wheel` gets `.is-current` + a "Your build" pill. On ≤ 640 px the row headers wrap and the units stack under the values; nothing scrolls horizontally.

**Chassis & aero breakdown (4 cards):** Carbon-fibre tub (48:52 weight split, 42,000 N·m/deg) · Active aerodynamics (closing intake, sealed underfloor, ducktail above 90 km/h, 0.21 Cd) · Suspension (double wishbones, multi-link rear, adaptive dampers, 48 V active anti-roll) · Brakes and 800 V pack (410 / 390 mm carbon-ceramic, six-piston front, 108 kWh cell-to-pack, 350 kW DC).

---

## 6. Range & charging planner — the model, in the open

Inputs: **ambient temperature** −10 … 40 °C (step 5, default 10) · **motorway speed** 70 … 140 km/h (step 5, default 110) · **wheels** (Aero / Forged / Track, shared with the build, default Forged).

```
consumption (kWh/100 km) = (8.6 + 9.9 × (speed / 100)²) × temperature × wheelFactor
temperature factor        = 1 + 0.012 × max(0, 20 − T) + 0.006 × max(0, T − 22)
wheelFactor               = Aero 1.00 · Forged 1.02 · Track 1.035
estimated range (km)      = 108 kWh ÷ consumption × 100
10–80% DC stop (min)      = 14 × (1 + 0.025 × max(0, 10 − T))
650 km motorway day stops = max(0, ceil((650 − 0.9·range) ÷ (0.7·range)))   // start 100%, arrive on 10%, leave on 80%
home charge 10–100%       = 108 kWh ÷ 11 kW = 9 h 49 min
```

Worked examples (all asserted in the harness):

| Temp | Speed | Wheels | Consumption | Range | 10–80% | 650 km day |
|---|---|---|---|---|---|---|
| 10 °C | 110 km/h | Forged | 23.5 kWh/100 km | **459 km** | 14 min | 1 stop, about 14 min |
| −10 °C | 110 km/h | Forged | 28.5 | 378 km | 21 min | 2 stops, about 42 min |
| 10 °C | 140 km/h | Forged | 32.0 | 338 km | 14 min | 2 stops, about 28 min |
| 10 °C | 140 km/h | Aero | 31.4 | 344 km | 14 min | 2 stops, about 28 min |
| 20 °C | 110 km/h | Forged | 21.0 | 515 km | 14 min | 1 stop, about 14 min |
| 5 °C | 110 km/h | Forged | 24.8 | 436 km | 16 min | 1 stop, about 16 min |
| 25 °C | 110 km/h | Forged | 21.4 | 505 km | 14 min | 1 stop, about 14 min |
| 20 °C | 80 km/h | Aero | 14.9 | 723 km | 14 min | no stop (meter capped at 610) |

The complete model text is printed under the planner ("Estimates, not a promise…"), so visitors can see exactly how every figure is produced.

---

## 7. Owner profile & service guide

- **Ownership facts:** vehicle warranty 4 years / 80,000 km · battery & drive unit 8 years / 160,000 km · service interval 24 months / 30,000 km · roadside assistance 4 years, 24 h.
- **Maintenance schedule table:** 24 months / 30,000 km (brake & tyre inspection, cabin filter, rotation, software check — about 90 min) · 48 months / 60,000 km (brake fluid flush, drive-unit oil inspection, coolant, key-fob batteries — half a day) · 72 months / 90,000 km (above + suspension check, pad/disc measurement, air-con service — half a day). On phones each row reflows to labelled blocks (`data-label` + `::before`).
- **Software release notes table:** `2026.44` (12 Nov 2026) · `2026.40` (8 Oct 2026) · `2026.36` (3 Sep 2026) · `2026.32` (30 Jul 2026).
- **Track-day prep checklist (8 items)** — tyre pressures, charge to 80%, pre-conditioning, brake fluid & pads, torque (140 N·m bolts / 600 N·m centre-lock), clear the cabin, kit, gauge & pump. Each is a `<button role="checkbox" aria-checked>`; state is stored as a JSON array of ids in `localStorage['veloce-gt9-v2.track-checklist']`, shown as "N of 8 packed" + a progress bar, with **Reset list**. If `localStorage` throws (private mode), ticks still work for the visit and a note says so.

---

## 8. Test drive / allocation request

- Fields: **Full name**, **Email**, **City** (Milano, London, Munich, Zurich, Dubai, Mumbai, Singapore, New York, Los Angeles), **Preferred date** (date input, `min` today, `max` today + 180 days), **Time of day** (Morning 9:00–12:00 / Afternoon 13:00–17:00 / No preference), **Notes** (optional, ≤ 300, live counter).
- Validation on blur and on submit: inline `role="alert"` messages, `aria-invalid`, `aria-describedby`, focus moves to the first invalid field (`td-name` → `td-email` → `td-city` → `td-date` → `td-notes`). Past dates are rejected ("Choose a date from today onwards."), malformed emails rejected, future dates beyond six months rejected.
- The **build recap** (`[data-td-build]`) and **Est. MSRP** are attached automatically and re-render live if the build changes.
- Submit → reference **`VG2-26-####`** (crypto-free `1000 + floor(random × 9000)`), success panel focused, summary rows (name, email, city, date formatted `Wed, 30 Dec 2026, morning, 9:00–12:00`, build sentence, MSRP, notes), **Open email draft** → `mailto:concierge@veloce-automobili.example?subject=Test%20drive%20request%20—%20VG2-26-####&body=…`, **Copy summary** (clipboard + fallback, "Copied" + live region), **Start another request** (returns the form, keeps name/email/city/date, clears notes, focuses the name field).
- Nothing is sent anywhere — the page is static and the email button opens the visitor's own mail app.

---

## 9. Design system, motion & accessibility rules applied

- **Tokens** (`src/styles/base.css`): gunmetal `#13161B` ground, `#181C23` raised, slate `#262B33`, silver `#B4BDC7`, aluminium `#D9DFE5`, ink `#E8EDF2`, muted `#8D97A5`, dim `#667080`, lines at 11 % / 24 % white-alpha, ice accent `#8FD8F2`, warn `#FF9D9D`. No pure black, no cream.
- **Type scale:** Sora display (`text-wrap: balance` on headings), Geist body (`text-wrap: pretty`), Geist Mono labels with `tabular-nums` on every price, counter, table figure and slider read-out.
- **Motion:** one orchestrated moment per page (the sticky stage narrowing beside the build sheet, 0.55 s `cubic-bezier(.22,.8,.24,1)`); everything else is 0.12–0.25 s ease-out. No `scale(0)`; `:active` press scale 0.93–0.97 on every control; `@media (hover: hover)` wraps every hover style; `:focus-visible` rings appear instantly; `prefers-reduced-motion` freezes CSS transitions and the 3D idle loop.
- **Targets:** every button, swatch, pill, nav link, select, input, checkbox and menu item is at least 44 × 44 px (48 px for menu links and checklist rows on touch). The range slider is 44 px tall with a 24 px thumb.
- **Scroll containment:** Studio panel and mobile menu use `overscroll-behavior: contain`; the page uses `overflow-x: clip` so the sticky showroom keeps working without creating a horizontal scroll container.
- **Copy:** sentence-case labels, no ALL-CAPS eyebrows, no fake telemetry or clocks, no `→` spam, no glowing pill stacks. The only "·" separators left are the footer legal line.

---

## 10. Verification (Playwright headless Chromium, SwiftShader WebGL)

Harness: `/workspace/veloce-v2-verify/` — `verify.mjs` (suites: desktop phases 1, 2, 3, 4a, 4b, mobile, landscape, reduced, no3d), `runbg.sh` / `waitfor.sh` / `runone.sh` (detached runner + retry on GL context loss), `fx4.mjs` (clean within-session diffs for the other four render layers), `extra-diffs.mjs` (DOM-region screenshots for planner / checklist / test-drive), `deploy.py` (Define API) and `deliver-shots.mjs` (live deliverable screenshots), with `pixdiff.py` reused from `/workspace/veloce-verify/`.

| Suite | Viewport | Local `dist/` | Live `zhm786.csb.app` |
|---|---|---|---|
| Desktop phase 1 — boot, engine inventory (282 meshes / 66,630 tris, paint & glass materials, shadows, reflector 720×450, fog, 380 dust), chin-splitter bbox, wheel dimensions & face depths, camera preset pixel diffs, orbit drag | 1440×900 | **59 / 59** | **59 / 59** |
| Desktop phase 2 — sticky configurator geometry (stage 940 px, panel 500 px, hero UI inert, build tag), paint / wheel / caliper / interior live updates + pixel diffs, Est. MSRP totals ($145,900 → $149,100 → $145,200 → $151,600 → $152,250 → $154,650), Copy build spec clipboard text, spec comparison table + chassis cards, spec column follows the build | 1440×900 | **64 / 64** | **64 / 64** |
| Desktop phase 3 — all 5 nav links scroll to their sections, range planner (default, −10 °C, 140 km/h, Aero, 20 °C, 5 °C, 25 °C keyboard step; wheel ↔ engine ↔ price ↔ spec sync), journal facts / service / OTA tables, checklist ticks + `localStorage` + persistence across reload + reset, test-drive validation (empty → 4 errors + focus, bad email, past date) → success `VG2-26-####` → mailto draft → Copy summary → reset, footer | 1440×900 | **72 / 72** | **72 / 72** |
| Desktop phase 4a — Studio panel opens with focus on close, 7 layer switches + 2 motion switches + 4 looks, Headlights off pixel diff, Rainy Midnight look diff, back to Showroom, Escape closes & returns focus, 0 sound buttons | 1440×900 | **39 / 39** | **39 / 39** |
| Desktop phase 4b — reflection / fog / grade pixel diffs, pbr · shadows · hdri · particles round-trip (clearcoat 0↔1), all restored, wind tunnel look + wheel spin, wind off restores look | 1440×900 | **41 / 41** | **41 / 41** |
| Mobile — portrait framing, touch hint, camera pill taps + diffs, hamburger menu (5 links, closes + scrolls), configurator taps + totals + build rows, Copy build spec, planner wheel sync, checklist tap + persistence + reset, test drive → `VG2-26-####` + build recap + mailto, Studio bottom sheet inside viewport with internal scroll + toggle + close, all visible controls ≥ 44 px | 390×844 touch | **60 / 60** | **60 / 60** |
| Landscape — hero fits 390 px, Rear tap diff, menu inside viewport, Configure scrolls, fallback-flow config, Cobalt tap total, Studio panel inside viewport with its own scroll container, bottom switch reachable, Escape | 844×390 touch | **39 / 39** | **39 / 39** |
| Reduced motion — idle loop stops, camera snaps (< 2.5 s), Side diff, wheels never spin with wind on, fog toggle, Studio Escape, 0 audio calls | 1440×900 `reduce` | **35 / 35** | **35 / 35** |
| WebGL-off fallback (`?no3d`) — static SVG coupe, disabled pills, fallback flow layout (no sticky overlay), paint / wheel / caliper redraw live (forged 31 lines → aero 1 line + 10 slots → track 21 lines), totals, planner (−10 °C Track = 373 km), checklist, Studio state | 1440×900 | **47 / 47** | **47 / 47** |
| **Total** | | **456 / 456 · 0 failed** | **456 / 456 · 0 failed** |

**Global gates (every run):** 0 app console errors / page errors (CodeSandbox host chrome filtered on live), 0 external requests, 0 failed requests, 0 px horizontal overflow at top / mid / bottom, CLS ≤ 0.0079, GL context lost 0 (SwiftShader), `AudioContext` + `HTMLMediaElement.play` calls 0.

**Measured pixel diffs** (% of pixels changing by > 16/255 against a frozen-clock baseline; noise floor 0.00 %):

| Comparison | Local | Live |
|---|---|---|
| Camera `3/4` → `Side` | **56.52 %** | 56.55 % |
| Camera `Side` → `Rear` | **44.48 %** | 44.51 % |
| Camera `Rear` → `Interior` | **66.57 %** | 66.61 % |
| Return to `3/4` residual vs baseline | **0.09 %** | 0.09 % |
| Orbit drag 170 px | **57.07 %** | 57.09 % |
| Studio look Showroom Studio → Rainy Midnight (stage, panel excluded) | **70.86 %** | 70.94 % |
| Headlights OFF (stage 1020×900, Studio panel open in both frames) | **8.02 %** | 8.01 % |
| PBR clearcoat OFF (stage) | **22.95 %** | 22.95 % |
| Soft shadows OFF (stage / under-car region) | **2.55 % / 12.78 %** | 2.55 % / 12.79 % |
| HDRI strips OFF (stage) | **53.55 %** | 53.55 % |
| Planar reflection OFF (stage / floor region) | **47.66 % / 72.02 %** | 47.67 % / 72.05 % |
| Volumetric fog OFF (stage) | **20.19 %** | 20.14 % |
| Particles OFF (stage) | **0.30 %** | 0.30 % |
| Colour grading OFF (stage) | **84.17 %** | 84.23 % |
| All layers restored residual | **0.00 %** | 0.00 % |
| Paint Liquid Titanium → Rosso Corsa (configurator stage 940×900 / car region) | **16.98 % / 31.57 %** | 16.98 % / 31.57 % |
| Wheels Forged → Aero (stage / front-wheel region) | **1.02 % / 11.03 %** | 1.02 % / 11.00 % |
| Wheels Aero → Track (stage / front-wheel region) | **0.97 % / 9.56 %** | 0.96 % / 9.56 % |
| Caliper Cyan → Gold (stage / front-wheel region) | **0.18 % / 1.60 %** | 0.18 % / 1.60 % |
| Interior Nero → Cognac (interior camera, stage) | **1.24 %** | 1.23 % |
| Mobile tap `Side` (390×844) | **61.84 %** | 61.77 % |
| Mobile `Side` → `Rear` | **36.56 %** | 36.69 % |
| Mobile return to `3/4` residual | **0.03 %** | 0.04 % |
| Landscape tap `Rear` (844×390) | **58.49 %** | 58.48 % |
| Reduced motion `Side` vs `3/4` | **56.51 %** | 56.45 % |
| Range planner update: 10 °C / 110 km/h → −10 °C / 140 km/h (`.planner` region screenshot) | **2.42 %** | DOM-asserted (459 → 378 km) |
| Checklist toggle 0 → 2 ticks (`.checklist` region screenshot) | **1.50 %** | DOM-asserted (0 → 2 of 8) |
| Test-drive submit: form → success panel with `VG2-26-####` (572 × 662 common area) | **13.74 %** | DOM-asserted (`VG2-26-####`) |

Noise floor: 0.00 % in every frozen-clock pair (the scene clock is frozen with `setFrozen(true)` for captures); for the four render layers and the Studio diffs the same Studio panel is open in both the before and after frames and the reported % covers the stage area left of the panel (`0..1020 × 900`) unless noted.

**Other assertions verified:** see `verify-*.json` in `/workspace/veloce-v2-verify/` for the full check list (engine inventory, splitter bounding box, wheel dimensions, per-wheel spoke visibility, totals, copy-spec clipboard text, spec-table column sync, planner maths, checklist persistence across reload, form validation & reference, Studio Escape focus return, `AudioContext` / media-play call counters at 0).

---

## 11. Run, build, deploy

```bash
cd templates/veloce-gt9-car-3d-vue-v2
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
npm install            # vue, three, lucide-vue-next, vite, @vitejs/plugin-vue
npm run dev            # http://localhost:5173
npm run build          # → dist/index.html + dist/assets/index-<hash>.js + style-<hash>.css
npm run preview        # serve the production build locally
```

**Query flags:** `?no3d` (or `?3d=0`) forces the static SVG fallback (`StaticCoupe.vue` — the car drawing still responds to paint, wheel, caliper and look).

**CodeSandbox (static) deploy:** the built `dist/` (text-only: data-URI fonts, runtime canvas textures, zero binaries) is posted file-by-file to `POST https://codesandbox.io/api/v1/sandboxes/define?json=1` with `sandbox.config.json = {"template":"static"}`. The live preview at `https://<id>.csb.app/` shows a one-time "Yes, proceed to preview" interstitial on first visit. Deploy script: `/workspace/veloce-v2-verify/deploy.py` (reads `templates/veloce-gt9-car-3d-vue-v2/dist`).

**Project map**

```
templates/veloce-gt9-car-3d-vue-v2/
├── index.html                     meta, title, inline SVG favicon, noscript
├── package.json · vite.config.js (base './', cssCodeSplit false, assetsInlineLimit 4 MB)
├── src/main.js                    fonts ready → mount
├── src/App.vue                    header/nav/menu, showroom (sticky stage + config), sections, Studio drawer
├── src/data/showroom.js           every option, price, spec row, planner model, journal copy, checklist, helpers
├── src/three/
│   ├── veloce.js                  engine + API (setPaint, setWheelStyle, setCaliper, setInterior, …)
│   ├── car.js                     lofted body, canopy, interior, 3-design wheels, rotors/calipers, chin splitter
│   ├── effects.js                 shafts, beams, 380 dust motes, 64 airflow streaks
│   ├── environment.js             procedural PMREM studio cyclorama
│   ├── grade.js                   ACES + lift/gamma/gain + vignette + grain + dither ShaderPass
│   └── textures.js                flake maps, floor, contact AO, rotor, grille, carbon, badge
├── src/components/
│   ├── HeroStage.vue              canvas host, engine lifecycle, ?no3d fallback
│   ├── StaticCoupe.vue            SVG fallback (paint / wheel / caliper / look aware)
│   ├── Configurator.vue           build sheet + live Est. MSRP + Copy build spec
│   ├── SpecsSection.vue           comparison table + chassis grid
│   ├── RangePlanner.vue           sliders + wheel segmented + outputs
│   ├── OwnerJournal.vue           facts, service table, OTA table, localStorage checklist
│   ├── TestDriveSection.vue       validated form, VG2-26-####, mailto draft, copy summary
│   ├── StudioDrawer.vue           looks, light & motion, 7 render-layer switches
│   └── SiteFooter.vue
├── src/styles/                    base.css · showroom.css · sections.css · drawer.css
└── src/assets/fonts.css           5 inlined WOFF2 faces (Sora, Geist, Geist Mono)
```

---

## 12. Dense typo-tolerant keyword & search index

**Primary keywords:** veloce gt-9 v2, veloce gt9 v2, veloce gt-9 owner profile, usable car configurator, car configurator template, 3d car configurator vue, three.js car configurator, webgl car configurator, ev configurator, electric grand tourer configurator, car build sheet, build and price car, msrp estimator, live car configurator, car paint configurator, car wheel configurator, brake caliper color, interior trim configurator, car spec comparison table, trim comparison table, range calculator, ev range calculator, charging planner, dc fast charge time calculator, ev road trip planner, owner profile page, car owner profile, service schedule table, maintenance schedule, ota release notes, software update notes car, track day checklist, track day prep list, checklist localstorage, test drive booking form, test drive request form, mailto draft form, car dealership landing page, automotive portfolio template, driver profile website, car enthusiast page, electric coupe showroom, 3d car showroom, procedural 3d car, lofted car body, fastback coupe, forged wheels 3d, aero wheel cover, centre lock nut, brake rotor caliper 3d, chin splitter, front lip splitter, pbr clearcoat car paint, hdri studio strips, planar reflection floor, volumetric fog light shafts, headlight beam cones, dust particles showroom, colour grading aces filmic bloom, unreal bloom pass, film grain vignette dither, seven real time effects, 7 webgl effects, sticky 3d configurator, sticky showroom stage, vue 3.5 vite 5.4 three.js r170, lucide vue next, csb.app template, codesandbox static template, no external assets, self hosted fonts, data uri fonts, zero sound car site, no web audio, no3d fallback, reduced motion car, template 176, no.176, #176, veloce gt9 v2 rebuild, veloce gt-9 second version.

**Common misspellings & typos intentionally covered:** velose gt9, veloche gt-9, veloci gt9, voloce gt9, veloce g9, veloce gt 9 v2, veloce gt9 vue, veloce gt9 vite, veloce gt9 threejs, veloce gt9 three js, veloce configurater, car configerator, car configurater, configurater template, configurator templat, showrom, car show room, 3d car showrom, 3d cupe, electirc gt, electric gt cupe, grand tourer cupe, fast back coupe, brake calipar, calliper colour, caliper collor, interior trimm, range caculator, range calclator, chargin planner, charging planer, dc charge time caculator, owner profle, owners profile page, servce schedule, maintenence schedule, ota relese notes, relese notes, trackday checklist, track day check list, check list local storage, testdrive booking, test drive bookng, test drve form, book a test drive form, mailto form draft, msrp estimate, build spek, build spec copy, copy spec button, wheel styles aero forged track, aero wheal, forged weels, centre lock, center lock nut, centerlock, break rotor, break caliper, chin spliter, front splitter floating, splitter fix, wheel rim 3d, rim lip, tyre sidewall, tire side wall, lug bolts, lug nuts, five lug, pbr clear coat, clear coat paint, metalic paint, flake normal map, soft shadow, pcf shadow map, contact shadow, ambient occlussion, hdri lighting, enviroment map, pmrem, cyclorama studio, reflector floor, planar reflexion, mirror floor, volumetric fog, volumatric fog, light shafts, lightshafts, god rays, headlight beam, dust motes, partcles, airflow streaks, wind tunel, windtunnel, colour grading, color grade, aces tone mapping, bloom pass, film grain, lens vignette, dithering, sticky configurator, sticky stage, scroll pinning, reduced motion car, prefers reduced motion, no3d fallback, webgl fallback, typo tolerant readme, searchable readme, deep readme, master template 176, veloce v2, veloce gt9 v2, veloce-gt9-car-3d-vue-v2.

---

## 13. Credits & licences

- **Concept, design, 3D engine, GLSL shaders, copy** — original work created for Template #176 · v2 (Veloce GT-9). All vehicle names, figures, prices, cities and emails are fictional; no real manufacturer, model, logo or trademark is referenced or reproduced.
- **Three.js r170** — MIT © three.js authors. Modules used: `WebGLRenderer`, `MeshPhysicalMaterial`, `MeshStandardMaterial`, `MeshBasicMaterial`, `ShaderMaterial`, `EffectComposer`, `RenderPass`, `UnrealBloomPass`, `ShaderPass`, `OutputPass`, `PMREMGenerator`, `Reflector`, `FogExp2`, `LatheGeometry`, `ExtrudeGeometry`, `TorusGeometry`, `RingGeometry`, `CircleGeometry`, `CylinderGeometry`, `CapsuleGeometry`, `BoxGeometry`, `PlaneGeometry`, `BufferGeometry`.
- **Vue 3.5** — MIT © Evan You. **Vite 5.4** — MIT © VoidZero / Evan You. **lucide-vue-next** — ISC © Lucide Contributors (icons: `SlidersHorizontal`, `Menu`, `X`, `Check`, `Copy`, `Mail`, `RotateCcw`).
- **Fonts** — Sora (SIL OFL 1.1 © Jonathan Barnbrook / Indian Type Foundry), Geist & Geist Mono (SIL OFL 1.1 © Vercel), inlined as WOFF2 data URIs.
