# Lumen Atelier · 3D Collectible Card Editions (Template #175)

**A real-time Three.js collectible-card showcase with all seven real-world 3D studio effects, live-toggleable from a collapsible FX Inspector.**

- **Live (CodeSandbox `csb.app`)**: https://ql3lg3.csb.app/
- **Editor**: https://codesandbox.io/s/ql3lg3
- **Sandbox ID**: `ql3lg3`
- **Source folder**: `templates/lumen-cards-3d-react/`
- **Stack**: React 18.3.1 · Vite 5.4.21 · Three.js r170 · lucide-react 0.468 (zero runtime CDN fetches; fonts self-hosted as WOFF2 data URIs, every texture painted at runtime on Canvas 2D)

---

## 1. Search keywords, synonyms & typo aliases

Use this block to find the template from the master site search, even through misspellings.

**Core terms**: Lumen Atelier · Lumen Atelier 3D cards · 3D collectible cards · collectible card showcase · trading card showcase · TCG deck showcase · digital collectibles gallery · edition cards · foil cards · holographic foil cards · holo cards · iridescent cards · luxury card editions · card flip 3D · 3D card flip · card fan arc · stack formation · focus formation · FX Inspector · seven effects · 7 effects · 7 studio effects · real 3D cards React · Three.js cards · WebGL cards · React Three cards · Vite React template · CodeSandbox live template · csb.app template.

**Effect keywords**: PBR materials · MeshPhysicalMaterial · clearcoat · iridescence · thin-film interference · holographic shader · foil overlay GLSL · anisotropic brushing · micro-glitter · soft shadows · PCFShadowMap 2048 · contact shadow · HDRI lighting · procedural HDRI · PMREMGenerator studio environment · softbox lighting · planar reflection · Reflector mirror table · volumetric fog · FogExp2 · light shafts · god rays · FBM mist shader · particle system · GPU points · dust motes · sparkle burst · colour grading · ACES filmic tone mapping · AgX style grade · lift gamma gain · bloom · UnrealBloomPass · vignette · film grain · dithering · EffectComposer.

**Look presets**: Obsidian Gallery · Golden Hour · Nordic Mist · Cyber Noir · dark slate studio · amber low key · blue-grey fog · indigo teal neon · colour grade presets.

**Editions**: Meridian Nocturne · Brutalist Halo · Tidal Archive · Solar Lattice · Aurora Index · LA-01 · LA-02 · LA-03 · LA-04 · LA-05 · moon card · concrete halo card · contour tide card · rose window card · aurora ribbon card.

**Typo aliases (typo-tolerant search)**: lumen atelier · lummen atelier · luman atelier · loomen atelier · lumen atlier · lumen atalier · lumen attelier · lumenatelier · lumen cards · lumin cards · lumencards3d · 3d collectable cards (collectable) · collectable card template · collectible card template · coletible cards · tradingcards3d · card showcase 3D · 3D card gallery · 3d cards seven effects · 7 effects 3d card · holo foil card template · holografic cards · holographic card 3D · card flip template · flip card 3D webgl · threejs trading card · react three card · pbr card template · hdri cards · reflection cards · volumetric cards · particels cards · colour grading template · color grading webgl.

**Use it for**: product showcase cards, collectible / edition launches, NFT-adjacent physical-goods drops, card-game previews, packaging mockups, studio lighting / shader demos, a "what is PBR / HDRI / planar reflection" teaching piece.

---

## 2. What the landing screen shows (Radical Restraint)

Above the fold there are exactly three light elements over the 3D scene:

1. **Wordmark** (top left): a small diamond mark + `Lumen Atelier` in Bodoni Moda with italic *Atelier*.
2. **Four quiet pills** (top right): `Fan` · `Stack` · `Focus` · `FX`.
3. **One hint line** (bottom centre): `Drag to orbit · Hover to tilt · Click a card to flip` (on touch devices it swaps to `Drag to orbit · Tap a card to flip`).

There are no KPI strips, no fake telemetry, no uppercase eyebrows, no permanent HUD. The **FX Inspector drawer starts closed**. The palette is deep architectural charcoal-slate `#14171D` with cool steel, brushed titanium, champagne brass `#D6B47B` and iridescent foil; no pure `#000000` ground and no warm cream ground.

When a card is flipped, a compact caption chip slides up at the bottom centre: a `Back` pill, the edition serial + foil name, the edition title, and edition / material line, with previous / next chevrons. Everything else stays quiet.

---

## 3. The five collectible editions

| Serial | Edition | Trim | Core stock | Foil pattern | Run |
|---|---|---|---|---|---|
| LA-01 | **Meridian Nocturne** | Champagne brass `#D6B47B` | Obsidian slate | Concentric arcs + moon ring + horizon | No. 007 / 240 |
| LA-02 | **Brutalist Halo** | Brushed titanium `#D7DEE6` | Slate stone | Dotted halo ring + block top edges | No. 041 / 180 |
| LA-03 | **Tidal Archive** | Pale brass `#E0C48C` | Deep teal | Crest contours + sun ring | No. 112 / 240 |
| LA-04 | **Solar Lattice** | Rose copper `#C8927A` | Aubergine | 12 radial spokes, 2 rings, node dots | No. 019 / 120 |
| LA-05 | **Aurora Index** | Iridescent steel `#BCC9D9` | Indigo linen | Ribbon cores, rails, index ticks | No. 063 / 200 |

Each edition has its own 768×1080 Canvas 2D artwork (albedo), its own foil mask, its own roughness/metalness/iridescence ORM map and its own Sobel-generated micro-engraving normal map, plus an engraved brushed-metal backplate with serial monogram, story, material specs and edition number. Data lives in `src/data/content.js`; artwork lives in `src/lib/textures.js`.

---

## 4. The seven real-world 3D effects (all ON at boot, each independently switchable)

Open **FX** (top-right pill) to see the inspector: seven `role="switch"` rows, four look chips and a `Deal Again` button. Toggling any row changes the live Three.js scene, not a CSS filter.

| # | Switch | What actually happens in the scene | Where |
|---|---|---|---|
| 1 | **PBR Foil** | `EXTENDED/LINKED` `MeshPhysicalMaterial` front faces: `map`, `roughnessMap`, `metalnessMap`, `normalMap`, `iridescenceMap` (packed ORM: R = foil mask, G = roughness 0.62 ink / 0.17 foil, B = metalness), `clearcoat 1.0`, `clearcoatRoughness 0.065`, `iridescence 1.0`, `iridescenceIOR 1.8`, `iridescenceThicknessRange [100, 600]`. A second additive **thin-film holographic overlay** (`foilShader`) drives view-angle diffraction colour from the real camera/view vector plus pointer tilt, anisotropic brushed streaks and per-cell micro-glitter flecks that only flash when their jittered micro-normal aligns with the key light. OFF swaps in a plain art material and hides the overlay. | `src/lib/stage.js` (`_buildCards`), `src/lib/shaders.js` (`foilShader`), `src/lib/textures.js` (`createCardTextures`) |
| 2 | **Soft Shadows** | `renderer.shadowMap.enabled = true`, `type = THREE.PCFShadowMap`; 2048×2048 directional key light with tight ortho frustum (left/right ±4.6, top 4.7, bottom −4.6, near 1, far 22), `bias = -0.0004`, `normalBias = 0.022`, `radius = 5`. Each card also owns a **dynamic soft contact-shadow plate** under it whose opacity (0.66 → 0.14) and scale (0.86 → 1.42) tighten and soften live with the card's elevation above the floor. OFF disables `keyLight.castShadow` and hides the contact plates. | `src/lib/stage.js` (`_buildLights`, `_buildFloor`, `_update`) |
| 3 | **HDRI Lighting** | A procedural light-tight studio (nested warm overhead softbox, cool left strip, warm right strip, back horizon wash, front fill, eight small hard glint panels, dark dome, bounce disc) is baked with `PMREMGenerator.fromScene(envScene, 0.04, 0.1, 90)` and cached per look; zero `.hdr` fetch. Each of the four looks has its own studio palette. OFF sets `scene.environment = null` so only the three practical lights remain. | `src/lib/environment.js` (`buildStudioEnvScene`, `bakeStudioEnv`), `stage._applyEnv()` |
| 4 | **Planar Reflection** | A `Reflector` (`three/addons/objects/Reflector.js`) lies horizontally at `y = 0` under the floating cards with `clipBias: 0.004`, a half-resolution `HalfFloatType` render target (multisample 0), tinted per look. Layered `+0.003` above it is a semi-transparent PBR slate plane (`transparent`, `opacity 0.62`, `depthWrite false`) with procedural micro-roughness, veins and a radial alpha fade so reflections read as a soft-sheen architectural mirror table. OFF hides the Reflector and raises the slate opacity to 0.94 (matte floor). | `src/lib/stage.js` (`_buildFloor`), `stage.setFX('reflection')` |
| 5 | **Volumetric Fog** | `THREE.FogExp2` matched to the look horizon and auto-scaled by camera distance so every aspect ratio reads the same, plus **four GLSL light-shaft cones** (`ShaderMaterial`, `AdditiveBlending`, `depthWrite false`, `DoubleSide`): Fresnel edge falloff (`pow(abs(dot(N,V)), 1.7)`), vertical attenuation, top/bottom softening and slow animated 4-octave FBM mist drift with radial ray striation. OFF detaches the fog and hides the shafts. | `src/lib/shaders.js` (`shaftShader`), `stage._buildShafts()` |
| 6 | **Particles** | Custom `THREE.Points` + GLSL: **380 ambient dust motes** drifting through two octaves of trig curl turbulence, glowing brighter inside the four light-cone volumes (`uCones[4]`) and fading near scene edges, twinkling per-seed; plus an **80-flake sparkle burst pool** emitted radially (with gravity, star-cross sprite, life fade) on every flip, card cycle and formation change. OFF hides dust and burst. | `src/lib/shaders.js` (`dustShader`, `burstShader`), `stage._buildDust()`, `_buildBurst()`, `emitBurst()` |
| 7 | **Colour Grading** | `EffectComposer`: `RenderPass` → `UnrealBloomPass` (thresholded so only HDR foil glints bloom) → custom **grade `ShaderPass`**: exposure, Narkowicz **ACES Filmic** tone map, contrast pivot, **3-way lift / gamma / gain**, saturation, elliptical lens vignette, luminance-weighted display-space film grain, single linear→sRGB encode, triangular dithering against dark-fog banding. `renderer.toneMapping = NoToneMapping` and there is no `OutputPass`, so nothing is ever tone-mapped twice. OFF disables bloom and the grade pass outputs a plain clamped sRGB image (no tone map, no grade, no grain). | `src/lib/shaders.js` (`gradeShader`), `stage._buildComposer()` |

The renderer never calls a tone mapper: tone mapping happens exactly once, inside the grade shader.

---

## 5. The four art-directed Look Presets (inside the FX drawer)

| Look | Air | Key / rim | Grade notes |
|---|---|---|---|
| **Obsidian Gallery** (default) | Slate `#14171D`, cool steel floor | Champagne brass key, icy blue rim | Neutral-cool gain, vignette 0.44, grain 0.028 |
| **Golden Hour** | Warm amber low key, peach haze, sunlit dust | Amber `#FFB264` key, coral rim | Warm gain (1.08, 0.96, 0.83), vignette 0.50, saturation 1.09 |
| **Nordic Mist** | Soft blue-grey fog `#94A3B0`, alabaster softboxes | Alabaster key, pale blue rim | Desaturated 0.82, low contrast, light-ink UI (CSS variables flip to a light glass drawer) |
| **Cyber Noir** | Deep indigo `#070B1C` | Cyan key, magenta rim, magenta/cyan shafts | Cool-magenta gain, contrast 1.10, bloom strength 0.42, threshold 0.8 |

Switching a look re-lights the HDRI studio, practical lights, fog, shafts, dust, floor tint, reflector tint, bloom and grade in one frame; the baked cube for each look is cached after first use.

---

## 6. Interaction map

| Input | Result |
|---|---|
| Drag on empty canvas / floor / card | Cameras orbit around the arc: azimuth clamped to ±0.72 rad, polar clamped 0.94–1.50 rad so the camera never clips under the floor; damped with inertia. A drag of more than 7 px never triggers a card click. |
| Hover (mouse) | Raycast picks a card: magnetic spring lift (+0.20 y, +0.12 z, scale +5.5%), rotation toward the cursor (yaw ±0.34 rad, pitch ±0.19 rad), which drives the live foil overlay (`uTilt`), diffraction shift and glitter flashes. Cursor becomes `pointer` over a card, `grab`/`grabbing` elsewhere. |
| Click / tap a card | Camera swoops to that card (`inspect` layout: card centre, flanking cards angled back), the card flips 180° to its engraved brushed-metal backplate with a 180° spring overshoot, and an 80-flake sparkle burst fires. A caption chip appears with `Back`, serial, title and edition lines. |
| Click the flipped card again, `Back`, `Esc`, or click empty space | Flips the card back and pulls the camera out to the formation. |
| `←` / `→`, mouse wheel (throttled 380 ms) | Cycle the focused card: while flipped it hands the flip to the next edition; in Focus it moves the centre card; in Fan / Stack it enters Focus on the next edition. |
| `Fan` pill | Five-card curved hero arc: x ±1.44·spread, z arc `0.36 − k²·0.19`, yaw `−k·0.32`, roll `−k·0.05`, centre highest and closest, gentle individual hover breathing. |
| `Stack` pill | Tight stepped collectible stack: 0.108 y step, 0.175 z step, 0.09 x step, slight backward lean, contact shadows stepping with each card. |
| `Focus` pill | Single centred showcase card (scale 1.08) with four flanking cards angled cleanly back (yaw ±0.96 rad) in pairs. |
| `FX` pill | Opens the collapsible FX Inspector (right side sheet on desktop, compact side sheet in short landscape, bottom sheet on portrait phones). `Esc`, the × button or tapping the scrim closes it. While open, card keyboard shortcuts pause. |
| `Deal Again` | Replays the staggered spring fan-deal: cards sweep up from below-front with a 0.11 s per-card stagger, `easeOutBack` settle, camera eases in; all state resets to Fan. |
| `?no3d=1` in the URL, or WebGL unavailable | Static catalogue fallback (`Fallback.jsx`): the five editions drawn as inline SVG cards with names, trims, foil and run, the seven effects, the four looks and a link back to the 3D showcase. |

`prefers-reduced-motion: reduce` freezes the ambient clock (idle float, mist drift, twinkle, grain time), skips the intro deal, dims the burst, and stops the dust drift; pointer, click, flip and drawer interactions still work.

---

## 7. Accessibility & responsive behaviour

- `role="switch"` + `aria-checked` on the seven FX toggles; `aria-pressed` on formation pills and look chips; `aria-expanded` + `aria-controls` on the FX pill; the closed drawer is `inert` and `aria-hidden`.
- Touch targets ≥ 44 px at `(pointer: coarse)` for the pills, caption buttons and close button; drawer rows are 54 px (46 px in short landscape).
- Portrait `390×844` and landscape `844×390` each get adapted framing: compact layout (spread 0.62, scale 0.95) on portrait; extra headroom in short landscape; the portrait drawer becomes a bottom sheet with an internal scroll (`overscroll-behavior: contain`) and the landscape drawer a compact scrollable side sheet.
- `overscroll-behavior: none` on the app and `contain` inside the drawer; `touch-action: none` on the canvas; safe-area padding for notches.
- Focus-visible outlines on every control; `aria-live="polite"` caption and loading status.
- No horizontal overflow at any tested viewport (measured 0 px); CLS 0–0.00019.

---

## 8. Project structure

```
templates/lumen-cards-3d-react/
├─ index.html                  title, meta, inline SVG favicon, theme-color
├─ package.json                React 18.3.1 · three 0.170.0 · lucide-react 0.468 · vite 5.4.21
├─ vite.config.js              base './', single CSS chunk
├─ sandbox.config.json         {"template":"static"} for the csb.app deploy
├─ scripts/fetch-fonts.py      rebuilds src/fonts.css from Google Fonts (latin WOFF2 → data URI)
├─ verify/                     Playwright harness (scenarios.mjs, diff.py, deploy.mjs, go.sh, run.sh)
└─ src/
   ├─ main.jsx                 mounts <App/>, imports fonts.css + styles/lumen.css
   ├─ App.jsx                  stage boot, UI state, handlers, overlay markup
   ├─ fonts.css                Bodoni Moda · Manrope · IBM Plex Mono (206 KB, self-hosted)
   ├─ data/content.js          5 editions, 4 looks, 7 FX items, 3 formations, defaults
   ├─ lib/stage.js             LumenStage: renderer, lights, reflector+floor, shafts, dust, burst, cards, composer, layout, springs, events, FX toggles, context-loss recovery
   ├─ lib/textures.js          Canvas 2D art for 5 editions, ORM packing, Sobel normals, backplates, floor, contact shadow, brushed normal
   ├─ lib/shaders.js           gradeShader · foilShader · shaftShader · dustShader · burstShader
   ├─ lib/environment.js       procedural studio scene + PMREM bake
   ├─ components/FxDrawer.jsx  FX Inspector drawer (7 switches, 4 look chips, Deal Again)
   ├─ components/Fallback.jsx  ?no3d static catalogue with inline SVG card art
   └─ styles/lumen.css         interface layer, look theming variables, responsive drawers, fallback styles
```

---

## 9. Run, build, deploy

```bash
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH   # Node 20.18.1 in this workspace
cd templates/lumen-cards-3d-react
npm install
npm run dev        # local dev server
npm run build      # → dist/index.html + dist/assets/index-*.js + dist/assets/style-*.css
```

**CodeSandbox deploy (create-only Define API)**: the static API stores text only and serves `text/html` for `src/*` if `package.json` is present, so only the flattened `dist/` is uploaded:

1. `index.html`
2. `assets/index-<hash>.js`
3. `assets/style-<hash>.css`
4. `sandbox.config.json` = `{"template":"static"}`

`verify/deploy.mjs` flattens `dist/` into `deploy-flat/`, POSTs `{ "files": { ... } }` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`, and writes `deploy.json`. Modified builds create a **new** sandbox ID; the old ones stay live, so share only the final ID (`ql3lg3`). Live payload: 4 files, 987,501 characters.

**Host note (csb.app free preview)**: the first visit shows CodeSandbox's one-time "Yes, proceed to preview" gate (HTTP 400 on the document + a CORS-blocked phishing check), and the preview injects a fixed "Open Sandbox" iframe badge bottom-right. Both are host chrome, not app code; the verification harness filters exactly those messages and hides the badge before screenshots.

---

## 10. Verification (Playwright 1.49 + bundled Chromium 1148, SwiftShader WebGL)

Harness lives in `/workspace/lumen-cards-verify/` (copy in `verify/`). Run a scenario with `./run.sh scenarios.mjs <scenario> <envLabel> shots` (local dist via `python3 -m http.server`) or `NO_SERVER=1 BASE=https://ql3lg3.csb.app ./run.sh scenarios.mjs <scenario> <envLabel> shots` (live). `go.sh <local|live> <scenario> <label>` retries when the software GL context drops mid-run. `python3 diff.py shots <local|live>` builds the pixel-diff tables.

### 10.1 Scenario results on the final build (`assets/index-DFP6UKfZ.js`)

| Scenario | Viewport | Checks | Local `dist/` | Live `ql3lg3.csb.app` |
|---|---|---|---|---|
| core-a (boot, wordmark/pills/hint, env+fx state, hover, Stack, Focus) | 1440×900 | 18 | 18/18 | 18/18 |
| core-b (click flip + burst, caption, ArrowRight cycle, Back, orbit drag, wheel → Focus) | 1440×900 | 14 | 14/14 | 14/14 |
| fx1a (drawer open, 7 switches + 4 chips, Reflection OFF/ON, Fog OFF/ON, Esc close) | 1440×900 | 13 | 13/13 | 13/13 |
| fx1b (Colour Grading OFF, Particles OFF, restore) | 1440×900 | 7 | 7/7 | 7/7 |
| fx2a (PBR Foil OFF, HDRI OFF, Soft Shadows OFF, restore) | 1440×900 | 8 | 8/8 | 8/8 |
| fx2b (Golden Hour, Cyber Noir, Nordic Mist presets) | 1440×900 | 7 | 7/7 | 7/7 |
| fx2c (preset round-trip, Deal Again mid-intro + settled, Esc) | 1440×900 | 8 | 8/8 | 8/8 |
| mobile (compact framing, touch hint, 44 px pills, bottom sheet, scrim close, scroll to Deal Again, switch toggle) | 390×844 touch, DPR 2 | 14 | 14/14 | 14/14 |
| mobile-b (tap flip + burst, caption fits, Back/arrow targets, cycle, Back exit) | 390×844 touch, DPR 2 | 10 | 10/10 | 10/10 |
| landscape (wide framing, top bar vs hint, side sheet, scroll to Deal Again, × close) | 844×390 touch, DPR 2 | 10 | 10/10 | 10/10 |
| reduced (`prefers-reduced-motion: reduce`: frozen clock, no intro, flip still works, Esc) | 1440×900 | 7 | 7/7 | 7/7 |
| fallback (`?no3d=1`: static catalogue, 5 cards, 7 effects, 4 looks, link, mobile 390) | 1440×900 + 390×844 | 9 | 9/9 | 9/9 |
| fallback-webgl (WebGL blocked → graceful static catalogue) | 1440×900 | 3 | 3/3 | 3/3 |
| deliver (4 live screenshots + state/log assertions) | 1440×900 + 390×844 | 10 | n/a | 10/10 |
| **Total** | | **138** | **128/128** | **138/138** |

Notes:
- Live `mobile-b` used a DOM-click fallback for the caption's next chevron because CodeSandbox's injected host iframe overlaps the bottom-right corner on a 390 px preview (`hostOverlayFallback: true`); on the local dist the same check is a real `page.tap`.
- `fallback-webgl` records one expected console error, `Error creating WebGL context` (logged by Three.js when WebGL is deliberately blocked) before the app renders the static catalogue; uncaught page errors and failed requests are 0.
- Live runs filter 4 host messages per page (gate 400 + phishing CORS check); app console errors, page errors and failed app requests are 0 on both local and live.

### 10.2 Measured health on the final build

| Metric | Local `dist/` | Live `ql3lg3.csb.app` |
|---|---|---|
| App console errors / page errors / failed requests | 0 / 0 / 0 (13 scenarios) | 0 / 0 / 0 (14 scenarios, host noise filtered) |
| Cumulative Layout Shift (max over scenarios) | 0.00019 | 0.00019 |
| Horizontal overflow (all viewports) | 0 px | 0 px |
| Software-GL context drops during final runs | 0 | 0 |
| Generator faults / blank frames | 0 | 0 |

### 10.3 Measured pixel diffs (final build, whole-frame unless noted; 0–255 RGB)

Noise floor = two captures of an identical state 3 frames apart (film grain + dust drift + shaft mist). Every interaction and every FX switch moves far more of the frame than the noise floor.

| Comparison | Local >20/255 | Local >30/255 | Local mean abs | Live >20/255 | Live >30/255 | Live mean abs |
|---|---|---|---|---|---|---|
| Noise floor (identical state, 3 frames apart) | 7.84% | 6.10% | 7.07 | 7.87% | 6.18% | 7.10 |
| Fan → Stack | 46.83% | 37.68% | 25.33 | 46.86% | 37.70% | 25.30 |
| Fan → Focus | 37.72% | 28.88% | 20.23 | 37.86% | 29.01% | 20.29 |
| Fan → card hover lift + cursor tilt (whole frame) | 10.79% | 8.06% | 8.96 | 11.10% | 8.07% | 9.02 |
| Fan → card hover (hovered-card crop 460×510 px) | 29.07% | 22.03% | 19.88 | 29.13% | 22.01% | 19.90 |
| Fan → 180° flip + sparkle burst (2 frames in) | 58.10% | 49.29% | 32.39 | 58.09% | 49.29% | 32.37 |
| Fan → 180° flipped card settled | 62.91% | 53.67% | 34.81 | 62.88% | 53.67% | 34.78 |
| Card 03 flip → card 04 flip (ArrowRight) | 35.96% | 29.36% | 19.58 | 35.94% | 29.35% | 19.57 |
| Fan → orbit drag (camera azimuth) | 64.13% | 51.45% | 41.38 | 64.12% | 51.44% | 41.36 |
| FX drawer closed → open | 41.21% | 21.54% | 20.47 | 40.94% | 21.58% | 20.40 |
| **Planar Reflection OFF** | 33.68% | 21.15% | 18.46 | 33.42% | 21.11% | 18.39 |
| **Volumetric Fog OFF** | 53.14% | 28.84% | 22.64 | 52.96% | 28.73% | 22.50 |
| **Colour Grading OFF** | 46.79% | 21.44% | 19.47 | 46.72% | 21.49% | 19.41 |
| Particles OFF | 41.40% | 22.06% | 20.73 | 41.10% | 22.05% | 20.65 |
| PBR Foil OFF | 44.91% | 22.35% | 21.13 | 44.31% | 22.59% | 21.03 |
| HDRI Lighting OFF | 71.86% | 60.02% | 33.28 | 69.70% | 57.72% | 32.29 |
| Soft Shadows OFF | 40.18% | 22.11% | 20.14 | 39.90% | 22.82% | 20.15 |
| Look: Gallery → Golden Hour | 96.87% | 76.71% | 34.10 | 96.59% | 76.33% | 33.82 |
| Look: Gallery → Cyber Noir | 73.76% | 63.36% | 29.72 | 72.79% | 62.14% | 29.06 |
| Look: Gallery → Nordic Mist | 95.17% | 87.62% | 88.38 | 94.83% | 87.23% | 89.07 |
| Deal Again → mid-intro sweep | 24.80% | 19.06% | 14.80 | 26.14% | 20.36% | 15.38 |
| Deal Again → settled Fan (control; ambient float phase moved) | 13.56% | 9.97% | 10.05 | 15.45% | 11.93% | 10.90 |
| Mobile: Fan → FX bottom sheet open | 63.12% | 44.58% | 29.27 | 61.99% | 44.26% | 28.88 |
| Mobile: Fan → tap flip + burst | 55.20% | 43.61% | 27.80 | 57.39% | 47.84% | 30.10 |
| Mobile: Fan → flipped backplate | 61.53% | 50.13% | 31.29 | 61.28% | 49.99% | 31.04 |

### 10.4 Deliverable screenshots (captured from the live deploy)

- `downloads/lumen-cards-live.png` — 1440×900 hero Fan view, FX drawer closed
- `downloads/lumen-cards-flip.png` — 1440×900 focused 180° flipped LA-03 backplate + sparkle burst
- `downloads/lumen-cards-fx-amber.png` — 1440×900 FX Inspector open (all 7 toggles) + Golden Hour
- `downloads/lumen-cards-mobile.png` — 390×844 portrait (DPR 2), compact fan, touch hint

---

## 11. Customizing

- **Add or change editions**: edit `EDITIONS` in `src/data/content.js` (serial, name, tagline, story, specs, trim, foil colours, seed). For a new artwork motif add an entry to `ART` in `src/lib/textures.js` with `base(ctx, w, h, rnd)` and `foil(ctx, w, h)` drawing into a 768×1080 space (the foil function is scaled onto the mask canvas automatically).
- **Change a look**: edit `LOOKS` in `src/data/content.js` — `env` drives the HDRI panels (per-channel multipliers), `key/rim/fill` drive the practical lights, `shaftA/B/C` + `shaftIntensity` drive the fog beams, `bloom` and `grade` drive the composer. Set `ui: 'light'` for a look that needs dark ink on light glass (as Nordic Mist does) and add matching CSS variables in `src/styles/lumen.css`.
- **Change layout**: `LumenStage._basePoses()` holds the Fan / Stack / Focus / inspect poses; framing radius and target y are derived automatically from the poses and the viewport aspect (compact portrait spread 0.62, extra headroom under 520 px height).
- **Change copy**: interface strings live in `App.jsx`, `FxDrawer.jsx`, `Fallback.jsx`; edition copy in `content.js`; canvas micro-type in `textures.js` (`drawFrontFrame`, `drawBack`).
- **Re-bake fonts**: `python3 scripts/fetch-fonts.py` rewrites `src/fonts.css` from the three OFL families.

## 12. Licenses

- Three.js r170 — MIT · React 18.3.1 / React DOM — MIT · Vite 5.4.21 — MIT · lucide-react 0.468 — ISC
- Bodoni Moda, Manrope, IBM Plex Mono — SIL Open Font License 1.1 (embedded as latin-subset WOFF2 data URIs)
- All artwork, copy and the Lumen Atelier brand are original and fictional.
