# Veloce GT-9 — Real 3D Electric Concept Coupe Showroom (7 Real-Time Effects)

> **CATEGORY TAG: `Automotive / 3D Product Showroom Portfolio`**
> (also indexed as: electric car showroom template, 3D car configurator, concept coupe showcase, automotive studio site, luxury EV landing page, car paint configurator, WebGL car showroom, Three.js 7-effects showcase, car dealership one-pager, vehicle launch page, hypercar/coupe showroom template, interactive 3D vehicle portfolio, wind-tunnel visualisation page)
>
> A real, usable single-page **Automotive Studio Showroom** for **Veloce GT-9** — a fictional Italian-inspired electric grand tourer. Built with **Vue 3.5 + Vite 5.4 + Three.js r170 + lucide-vue-next**.
>
> **THE HERO IS A LIVE, PROCEDURAL 3D CONCEPT COUPE** — not a photo, not a boxy primitive kit: a low-slung fastback body lofted from 67 parametric cross-sections (4.72 m long, wide rear haunches, tapered nose, ducktail, carbon splitter and diffuser), a smoked-glass canopy over a sculpted cockpit, four multi-spoke turbine wheels with drilled rotors and anodised calipers, LED blade headlights and a full-width crimson OLED tail blade with a glowing `GT-9` badge. Above the fold you see only the wordmark, five quiet pills (`3/4 · Side · Rear · Interior · FX`) and one interaction hint. Everything else lives behind the collapsible **FX drawer**: **7 individually toggleable real-time effects** (PBR clearcoat, soft shadows, procedural HDRI strips, planar reflection, volumetric fog, particles, colour grading), **5 live paint finishes** and **4 art-directed look presets**. No external models, textures, HDRIs, images, fonts or CDN calls — the entire site ships as text.

| | |
|---|---|
| **Live preview** | **https://47m2r6.csb.app/** (CodeSandbox sandbox id `47m2r6`, static template) |
| **Editor** | https://codesandbox.io/s/47m2r6 |
| **Category** | **Automotive / 3D Product Showroom Portfolio** — a working configurator + spec sheet + inquiry site, not a landing-page mock |
| **Subject** | Veloce GT-9 — fictional electric GT coupe by *Veloce Automobili*; 5 paints (Liquid Titanium, Rosso Corsa, Verde Bosco, Midnight Cobalt, Satin Graphite) |
| **Stack** | Vue 3.5 SFCs (`<script setup>`) · Vite 5.4.21 · Three.js r170 — `WebGLRenderer` (ACESFilmic, PCFShadowMap), `MeshPhysicalMaterial` clearcoat paint, parametric lofted body, `ExtrudeGeometry` / `LatheGeometry` wheel parts, `PMREMGenerator.fromScene` HDRI, `Reflector` planar floor, `FogExp2`, `THREE.Points`, `EffectComposer` + `UnrealBloomPass` + custom GLSL Grade `ShaderPass`, runtime `CanvasTexture`s · lucide-vue-next icons |
| **Palette** | Gunmetal `#13161B` · Brushed Slate `#262B33` · Cool Silver `#B4BDC7` · Anodised Aluminium `#D9DFE5` · Ink Text `#E8EDF2` · Muted `#8B95A3` · Ice Accent `#8FD8F2` (never pure `#000000`, never warm cream) |
| **Type** | Sora 500/600/700 (display) · Geist 400–600 (body) · Geist Mono 400–500 (specs, kickers, paint meta) — self-hosted WOFF2 inlined as data URIs, **zero Google Fonts / CDN requests** |
| **Interactions** | Drag to orbit · scroll / pinch to zoom · double-click to reset · camera pills `3/4 · Side · Rear · Interior` (damped spring transitions) · collapsible **FX drawer** (closed by default): 7 effect switches, 5 paint swatches, 4 look presets, Headlights + Rolling / Wind-Tunnel toggles · wheels spin + airflow streamlines in Wind Tunnel · finish cards below the fold drive the live model · effects list rows jump to the matching FX switch · validated private-viewing form returning `VG-26-####`, `mailto:` draft and one-tap Copy email |
| **Verification** | **600 / 600 checks passed · 0 failed** on the local `dist/` and **599 / 599 · 0 failed** on the live `csb.app` URL across `1440×900`, `390×844` touch, `844×390` touch, `prefers-reduced-motion` and the WebGL-off `?no3d` fallback: 0 app console errors, 0 external requests, 0 failed requests, 0 px horizontal overflow at top / mid / bottom, CLS ≤ 0.0107, 137 meshes / 52,928 triangles in the WebGL scene, measured pixel diffs for every camera preset, orbit drag, drawer open and every effect toggle (see §11) |
| **Screenshots** | `downloads/veloce-car-live.png` (1440×900 live 3/4 hero, FX closed) · `downloads/veloce-car-rear.png` (1440×900 rear/tail — OLED blade & reflection) · `downloads/veloce-car-fx-night.png` (1440×900 FX drawer open + Rainy Midnight + headlights) · `downloads/veloce-car-mobile.png` (390×844 live mobile portrait) |
| **Build** | `npm install && npm run build` → `dist/` (≈ 895 KB total: ~701 KB JS + ~193 KB CSS incl. 5 inlined WOFF2 faces, 0 bitmap assets, 4 files) |

> **Fictional sample content.** Veloce Automobili, the Veloce GT-9, every specification figure (610 km WLTP, 2.7 s, 580 kW, 108 kWh, 1,890 kg, 305 km/h, 0.21 Cd…), viewing hours and `hello@veloce-automobili.example` are illustrative demo data written for this template. Nothing here is a real company, vehicle record or person, and no real trademark or logo appears anywhere. Everything renders from `src/data/showroom.js`.

---

## 1. What makes this a usable **Automotive / 3D Product Showroom Portfolio**

A car showroom page has one job above the fold — let the car dominate — and four jobs below it: tell the design story, quantify the car, let the visitor configure it, and open a conversation. Each section does one of those, and every control works.

| # | Section (id) | Job | What is actually inside |
|---|---|---|---|
| 1 | **Hero stage** (`#top`, `.hero`) | Show the car; keep the frame quiet | Full-bleed Three.js canvas (100 svh). Above the fold: only wordmark `Veloce GT-9`, pills `3/4 · Side · Rear · Interior · FX`, and the hint `Drag to orbit · Scroll to zoom · Toggle lights in FX` (`Pinch to zoom` on touch). No HUD, no telemetry, no eyebrows, no tickers. The **FX drawer starts closed** |
| 2 | **FX drawer** (`#fx-drawer`) | One place for every live control | Fixed right-hand glass panel (bottom sheet ≤ 640 px, compact column in short landscape). Three groups: **Render layers** — 7 `role="switch"` rows (PBR Clearcoat · Soft Shadows · HDRI Strips · Planar Reflection · Volumetric Fog · Particles · Colour Grading); **Paint finish** — 5 swatches with caliper accent; **Look preset** — 4 cards (Showroom Studio · Sunset Coastal · Rainy Midnight · Wind Tunnel); **Light & motion** — Headlights, Rolling · Wind tunnel. Closed with ✕, `Escape`, or the pill; focus is moved into the panel on open and returned to the pill on close; rows are 44 px+ targets; `overscroll-behavior: contain` |
| 3 | **The car** (`#design`) | Design story + spec sheet | Two-column editorial: kicker `The car`, headline *A quiet electric grand tourer, drawn in one clean line.*, four short paragraphs of original copy; right column `dl.specs` — 8 figures (Range 610 km · 0–100 2.7 s · Output 580 kW · Battery 108 kWh · Kerb 1,890 kg · 10–80 % 14 min · Top 305 km/h · Cd 0.21) |
| 4 | **Finishes** (`#finishes`) | Five paints, live | 5-card row (Liquid Titanium, Rosso Corsa, Verde Bosco, Midnight Cobalt, Satin Graphite). Each card is a `<button aria-pressed>` with a gradient paint chip, finish type, blurb, caliper accent and `Apply finish ↗` / `Applied to the GT-9`. Clicking repaints the live 3D body, clearcoat sheen and anodised calipers immediately, and stays in sync with the FX drawer swatches |
| 5 | **Rendering** (`#effects`) | Explain the seven layers | Ordered list of the 7 effects — number, name, one-line description, live `Live` / `Off` dot and a sliders icon. Clicking a row scrolls to the top, opens the FX drawer and focuses that exact switch (the switch pulses) |
| 6 | **Private viewing** (`#inquiry`) | Convert | Copy + opening hours + `hello@veloce-automobili.example`; inline validated form (Name, Email, Finish select, optional Notes ≤ 400 chars with live counter). Client validation on blur + submit, inline `role="alert"` errors, `aria-invalid`, focus jumps to the first bad field. Success panel: reference **`VG-26-####`**, summary table, **Open email draft** (`mailto:…?subject=Private%20viewing%20—%20VG-26-####&body=…`), **Copy email** (clipboard API + fallback, `Copied` feedback + live region), **Start another request** |
| 7 | **Footer** | Close cleanly | Wordmark + one-line marque description, 4 section links, email, `© 2026 Veloce Automobili. A fictional marque — demo content only.`, `Back to top` |
| — | **Wordmark link** | Reset | Clicking `Veloce GT-9` scrolls smoothly to the top |

Nothing is decorative-only: every swatch, chip, switch, pill and CTA maps to a tested handler.

---

## 2. Hero architecture — the procedural Three.js concept coupe

**Engine:** `src/three/veloce.js` — `createVeloceShowroom({ canvas, stageEl, reducedMotion, initial, onState }) → api`
**Vue host:** `src/components/HeroStage.vue` (falls back to `StaticCoupe.vue` + a note if WebGL cannot start or `?no3d` is set)
**Body & wheels:** `src/three/car.js` · **FX:** `src/three/effects.js` · **Grade:** `src/three/grade.js` · **HDRI:** `src/three/environment.js` · **Textures:** `src/three/textures.js`
**Styles:** `src/styles/hero.css`, `src/styles/drawer.css`

### 2.1 Scene inventory (zero external assets)

| Element | Count / construction | Implementation |
|---|---|---|
| Body shell | Lofted skin, 67 lengthwise stations × 48 ring samples | Parametric `sectionHalf()` + Catmull-Rom closed ring → `BufferGeometry`; wheel arches cut by `archProfile()`; front / rear caps; sculpted fastback `yTop` and `wMax` splines (tail 0.875 → haunch 0.955 @ −1.36 m → cowl 0.866 → nose 0.532; width 0.74 → 1.015 → 0.61) |
| Glass canopy | 1 lofted smoked canopy (−1.96 … 1.06 m, peak 0.40 m) | `MeshPhysicalMaterial`: dark `#0a131c`, roughness 0.03, clearcoat 1.0 / 0.014, `envMapIntensity` 2.6, `opacity` 0.74, `depthWrite:false`, renderOrder 6 |
| Cockpit | Tub, dash, glowing console strip, steering yoke, 2 bucket seats with headrests, centre console + spine | Box / extruded / torus primitives in dark matte + subtle emissive strip |
| Wheels ×4 | `LatheGeometry` tyre with 3 tread grooves, barrel, torus lip, 10 swept turbine spokes (`ExtrudeGeometry`), hub cap, drilled rotor (`CanvasTexture`), anodised caliper arc, dark arch liner | 21-inch proportions; radii 0.350 / 0.355 m; front z ±0.83, rear z ±0.84; axle x +1.42 / −1.36. **Spin ω = 9.2 rad/s·windAmt** in Wind Tunnel |
| Aero & trim | Carbon splitter + end fences, side skirts, 5-fin rear diffuser, ducktail, front grille plane + frame, chevron emblem, LED headlight ribbons + DRL lines, full-width tail OLED blade + top line + end slashes, engraved `GT-9` badge, rear vent, side mirrors + stalks, flush handles | Satin carbon `MeshStandardMaterial` (roughness 0.62) w/ procedural carbon weave; emissive LED mats (`#d9efff` 4.6, `#ff1a2b` 4.4) |
| Paint | `MeshPhysicalMaterial`: `metalness 0.86`, `roughness 0.24`, `clearcoat 1.0`, `clearcoatRoughness 0.04`, procedural flake `normalMap` (scale 0.32) + `roughnessMap`, repeat 22×16 | Satin Graphite preset switches to roughness 0.38 / clearcoat 0.55, metalness 0.62 (soft-touch satin) |
| Studio | Base floor plane, `Reflector` floor (26×26, half-res RT, `clipBias 0.004`, `multisample 0`), concrete overlay (28×28, opacity 0.62), contact AO plane 6.2×3.44 | See §3 |
| Lights | Hemisphere, shadow-casting key directional (2048², ortho ±4.4 × 3.6, bias −0.0004, normalBias 0.04, `shadow.radius` 5), rim, warm kicker, 2 headlight `SpotLight`s, tail `PointLight`, cabin `PointLight` | Per-look intensities & colours |
| Counters | **137 meshes · 52,928 triangles · 26 programs · 24 textures · 380 dust particles · 64 airflow streak pairs** | `window.__veloce.getDebug()` |

### 2.2 Camera, orbit and framing

- **Camera presets** (`src/three/veloce.js` → `presets`): `hero` (az 0.74, elev 0.20, r 7.3, fov 30), `side` (az 0, elev 0.075, r 8.3), `rear` (az −2.3, elev 0.19, r 7.25), `interior` (az 0.98, elev 0.30, r 5.3, ty 0.96, fov 32).
- **Spring camera**: critically-over-damped spring-damper (k 26, c 13.5), sub-stepped at ~60 Hz over the real frame interval so transitions take the same wall-clock time at any frame rate. Azimuth takes the short way around.
- **Orbit**: pointer drag (mouse `az −dx·0.0056`, `elev +dy·0.0036` clamped 0.045–1.25 rad; touch horizontal only), scroll wheel zoom (r 4.2–16.5, passes through at limits), pinch zoom, double-click → hero preset. Dragging clears the active preset pill.
- **Idle breath**: gentle sinusoidal drift when untouched — automatically off for `prefers-reduced-motion` and when the stage is off-screen or the tab is hidden (`IntersectionObserver` + `visibilitychange` pause the loop).
- **Responsive profiles** (from aspect ratio): portrait < 0.8 → r ×1.62, elev +0.20, fov +10 (hero r 13.2, fov 42, az 0.88); landscape > 1.95 → r ×0.90, fov +2 (hero r 6.05, fov 32). First resize snaps; later resizes spring.
- **Reduced motion**: no idle breath, camera snaps, rendering is on-demand (2 frames per change), shader clocks frozen, wheels do not spin.
- **Context-loss recovery**: `webglcontextlost` is prevented and `webglcontextrestored` re-bakes the PMREM HDRI, re-arms the shadow map and re-compiles lit materials, so the showroom returns intact (validated with the `WEBGL_lose_context` extension).

### 2.3 Framing & resilience

| Viewport | Canvas | Camera at load | Checked |
|---|---|---|---|
| Desktop `1440×900` | 1440×900 @ DPR 1 | hero r 7.3, fov 30 | full car + reflection in frame, pills right-aligned, hint bottom-centre |
| Mobile `390×844` touch | 390×844 | profile **portrait** r 13.2, fov 42, az 0.88 | whole car visible, top bar fits without clipping, bottom-sheet FX drawer |
| Landscape `844×390` touch | 844×390 | profile **landscape** r 6.05, fov 32 | whole car visible, hint in frame, compact FX column |
| `prefers-reduced-motion` | 1440×900 | snap transitions, on-demand frames | idle loop stops, no breath |
| WebGL off / `?no3d` | — | SVG side-profile `StaticCoupe.vue` | camera pills disabled, paint/look/palette still live, note shown |

---

## 3. The 7 required real-world effects (each real Three.js, each toggleable)

All seven are **ON by default** and individually switchable inside the FX drawer — each switch updates state, ARIA (`role="switch"`, `aria-checked`), the `Live/Off` dot in the Rendering section, and the scene.

| # | Effect | Implementation (file) | What you see when you toggle it OFF (measured diff) |
|---|---|---|---|
| 1 | **PBR Clearcoat** | `car.js` — two-stage metallic clearcoat `MeshPhysicalMaterial` with procedural micro-flake normal + roughness maps; satin carbon, brushed alloy barrels, matte rubber (roughness 0.88), glossy glass. 5 live paints also swap caliper accents (`state.paint`, `applyPaint()`) | Paint flattens to matte (clearcoat 0, metalness 0.38, roughness 0.72, no flake), glass thins to 0.36 — **16.41 %** of pixels change → ON |
| 2 | **Soft Shadows** | `veloce.js` — `PCFShadowMap`, 2048×2048 key directional light, `shadow.radius` 5, `bias −0.0004`, `normalBias 0.04`, manual `shadowMap.needsUpdate`; plus baked radial **under-body contact AO plane** so the car sits heavy on the floor | Key shadow + contact AO disappear → **1.89 %** overall, **8.21–8.79 %** in the under-car region |
| 3 | **HDRI Lighting** | `environment.js` — procedural automotive cyclorama rendered once through `PMREMGenerator.fromScene(envScene, 0.02, 0.1, 100)`: neutral dome, 4 long overhead strip tubes + 2 slender core tubes wide of the body, cross tubes, warm front kicker + amber top strip, cool side panels, horizon glints, rear strip | Car loses all studio reflections → **39.68 %** of pixels change (chrome→black metallic) |
| 4 | **Planar Reflection** | `veloce.js` + `three/addons/objects/Reflector.js` — half-res render target, `clipBias 0.004`, `multisample 0`, custom `FloorReflectorShader` (elliptical alpha pool + overlay blend), under a semi-transparent concrete overlay (`opacity 0.62`, procedural joint lines, mottling, radial opacity fade) | Mirror pool disappears and the matte concrete floor takes over → **69.10 %** overall, **90.0 %** in the floor region |
| 5 | **Volumetric Fog** | `veloce.js` — `FogExp2` matched to the look preset (showroom 0.028, midnight 0.033 …) + `effects.js` **3 GLSL overhead light-shaft cones** (Fresnel edge-softening, animated mist noise, additive, `depthWrite:false`) + **2 toggleable headlight beam cones** (`uIntensity`, hot near the lamp) | Scene depth haze, shafts and headlight beams vanish → **72.88 %** overall (fog + bloom interplay) |
| 6 | **Particle System** | `effects.js` — GPU `THREE.Points` **380 showroom dust motes** drifting through the shafts (size attenuated by depth, soft round sprite, additive) + **64 airflow streak pairs** (`LineSegments`, analytic body curve, ramp driven by `uAmount`) that fade in for Wind Tunnel | Dust and streamline layers hide → **0.30 %** of pixels (13,700–24,500 px sports) |
| 7 | **Colour Grading** | `grade.js` + `EffectComposer`: `RenderPass` → thresholded `UnrealBloomPass` (showroom threshold 2.2 / strength 0.27, midnight 1.95 / 0.60) → custom GLSL **Grade `ShaderPass`** (exposure & temperature → ACES Filmic → lift/gamma/gain → contrast 0.42 → saturation → manual linear→sRGB → vignette → film grain → triangular-PDF dither) → `OutputPass` (used only while grading is OFF so there is never a double tone-map) | Flat raw render without bloom/grade/vignette/grain → **57.69–57.84 %** |

**Extra headline features inside the same drawer**

- **5 paint finishes** — Liquid Titanium `#B4BDC7` + cyan calipers `#23C6E6` · Rosso Corsa `#BD1220` + gold `#E2AB3F` · Verde Bosco `#1E5C46` + gold · Midnight Cobalt `#1B3B8F` + cyan · Satin Graphite `#3B4048` + red `#D3202F`. Swatch change diff: **38.33 %**.
- **4 look presets** — *Showroom Studio* (default: gunmetal `#13161B`, fog `#141920` d 0.028, cool white strips) · *Sunset Coastal* (warm amber sun, golden fog & dust) · *Rainy Midnight* (`#08161F`, fog d 0.033, teal haze, punchy bloom, dramatic headlight beams) · *Wind Tunnel* (`#0E1A24`, ice-blue lab, wheels spin at 9.2 rad/s, airflow streamlines ramp in). Showroom → Midnight diff **50.1–50.2 %**; Showroom → Wind Tunnel **63.6 %**.
- **Headlights** switch — LED emissive, two spotlight cones, beam shader, tail light contribution: diff **1.06 %** overall, **2.82 %** in the front region.
- **Rolling · Wind tunnel** switch — coupled to the Wind Tunnel look (turning it off returns to Showroom Studio), wheels spin and streaks ramp smoothly (frame-rate independent), then fade back to 0.

---

## 4. Design system tokens (`src/styles/base.css`)

### 4.1 Colour — 60-30-10 *Gunmetal Studio + Ice Accent*

| Token | Value | Role |
|---|---|---|
| `--bg` | `#13161B` | Architectural gunmetal ground (never `#000000`) |
| `--bg-2` | `#181C23` | Raised strips / panels |
| `--slate` | `#262B33` | Brushed slate concrete surfaces, cards |
| `--slate-2` | `#2F3540` | Hover / secondary surfaces |
| `--silver` | `#B4BDC7` | Secondary ink, labels |
| `--alu` | `#D9DFE5` | Anodised aluminium — primary ink & active pill fill |
| `--text` | `#E8EDF2` | High-contrast body ink |
| `--muted` | `#8B95A3` | Captions, helper text |
| `--dim` | `#5F6876` | Decorative indices |
| `--line` / `--line-strong` | `rgba(217,223,229,.11)` / `.22` | Hairlines |
| `--accent` | `#8FD8F2` | Ice accent — focus rings, live dots, FX active state (10 %) |
| `--warn` | `#FF9D9D` | Form error ink |

**Paint presets** (data, `src/data/showroom.js`): `#B4BDC7`+`#23C6E6` · `#BD1220`+`#E2AB3F` · `#1E5C46`+`#E2AB3F` · `#1B3B8F`+`#23C6E6` · `#3B4048`+`#D3202F`.
**Look backgrounds**: showroom `#13161B` / sunset `#1B1512` / midnight `#08161F` / tunnel `#0E1A24`.

### 4.2 Typography

| Role | Face | Notes |
|---|---|---|
| Display | **Sora** 500 / 600 / 700 | Wordmark, h2 (46 px desktop, clamped on mobile), spec numerals |
| Body | **Geist** 400 / 500 / 600 (variable) | Paragraphs ≤ 62ch, form labels |
| Data / kicker | **Geist Mono** 400 / 500 | Kickers (`The car`, `Rendering`, `Private viewing`), spec labels, ref `VG-26-####`, counters |

All five WOFF2 files are base64-inlined in `src/assets/fonts.css` (≈ 172 KB, OFL licences noted in the header) — no network font request ever leaves the page.

### 4.3 Space, radii, motion

- Container `--wrap: 1160px`; gutter `clamp(18px, 4vw, 40px)`; section rhythm `clamp(72px, 9vw, 128px)`.
- Radii: pills 999px · cards 18–22 px · inputs 12 px · drawer 22 px (bottom-sheet 22 px top).
- Motion: drawer `cubic-bezier(.2,.8,.2,1)` 0.32 s translate+opacity; pills 0.18 s; camera spring k 26 / c 13.5; all `transition`/`animation` disabled under `prefers-reduced-motion`.
- Hover styles live inside `@media (hover: hover)` so touch devices never see sticky hover.

### 4.4 Above-the-fold restraint checklist

- ✅ Wordmark only as headline; no `<h2>`/paragraph in the hero stage (verified: `hero.innerText === hint`).
- ✅ Only 5 pills in the top-right cluster, each ≥ 44 px tall.
- ✅ One bottom hint (`Drag to orbit · Scroll to zoom · Toggle lights in FX`; touch variant `Pinch to zoom`).
- ✅ FX drawer closed on load (`aria-expanded="false"`, `aria-hidden="true"`, `inert`).
- ✅ No uppercase eyebrows, no telemetry, no tickers, no floating stat cards.

---

## 5. Content model — everything is data (`src/data/showroom.js`)

| Export | Shape | Drives |
|---|---|---|
| `BRAND` | `{ name:'Veloce', model:'GT-9', full:'Veloce Automobili', domain:'veloce-automobili.example', email:'hello@veloce-automobili.example', … }` | Wordmark, footer, mailto, copy-email |
| `PAINTS[5]` | `{ id, name, hex, caliper, caliperName, satin?, kind, blurb }` | FX swatches, Finishes cards, `<select>` options, 3D `applyPaint()` |
| `LOOKS[4]` | `{ id, name, line, swatch[2] }` | FX look cards |
| `LOOK_RENDER[4]` | background, fog colour/density, key/hemi/env intensities, exposure, bloom strength/radius/threshold, grade uniforms, dust/shaft/beam intensities, reflector tint, floor tint, streak colour, sun/temp | `applyLook()` — every look is pure data |
| `EFFECTS[7]` | `{ key, name, desc }` | FX drawer rows & Rendering section list |
| `CAMERA_PILLS[4]` | `{ id, label, aria }` | Top-right camera pills |
| `SPECS[8]` | `{ label, value, unit, note? }` | `#design` spec grid |
| `HINTS` | mouse / touch hint strings | Hero hint (`pointer: coarse` swap) |
| `DEFAULT_STATE` | `{ effects: all true, paint:'titanium', look:'showroom', headlights:true, wind:false, camera:'hero' }` | Initial state in `App.vue` |
| `INQUIRY` | viewing hours, note, finishes | `#inquiry` section |

Change a hex, a name, a spec figure or a look's fog density in this one file and the whole page follows.

---

## 6. File tree

```
templates/veloce-gt9-car-3d-vue/
├── index.html                     # single page, meta, theme-color #13161B, title “Veloce GT-9 — Electric Grand Tourer”
├── package.json                   # vue ^3.5.13 · three ^0.170.0 · lucide-vue-next ^0.468.0 · vite ^5.4.21
├── vite.config.js                 # base './' · cssCodeSplit:false · assetsInlineLimit 4 MB · target es2020
├── sandbox.config.json            # {"template":"static"} for CodeSandbox
├── README.md                      # this file
└── src/
    ├── main.js                    # waits document.fonts.ready (≤ 1.4 s) then mounts App
    ├── App.vue                    # state, top bar, pills, FX drawer host, section order
    ├── assets/fonts.css           # Sora 500/600/700 · Geist 400–600 · Geist Mono 400–500 (WOFF2 data URIs)
    ├── data/showroom.js           # brand, paints, looks, LOOK_RENDER, effects, specs, state
    ├── three/
    │   ├── veloce.js              # engine: renderer, camera spring, lights, floor+Reflector, composer, FX state, context recovery
    │   ├── car.js                 # procedural coupe: lofted body, canopy, cockpit, wheels, aero, LEDs, materials, applyPaint
    │   ├── environment.js         # procedural cyclorama studio → PMREM HDRI
    │   ├── effects.js             # volumetric shafts, headlight beams, 380 dust motes, 64 airflow streaks
    │   ├── grade.js               # GLSL grade pass (ACES, lift/gamma/gain, contrast, saturation, vignette, grain, dither)
    │   └── textures.js            # CanvasTextures: flake normal/roughness, concrete floor, contact AO, rotor, grille, carbon, GT-9 badge
    ├── components/
    │   ├── HeroStage.vue          # canvas host, reduced-motion, fallback switch, exposes live API
    │   ├── StaticCoupe.vue        # ?no3d SVG side-profile coupe (paint/look aware)
    │   ├── FxDrawer.vue           # collapsible FX inspector (7 switches, 5 paints, 4 looks, lights & motion)
    │   ├── DesignSection.vue      # #design story + 8 specs
    │   ├── FinishesSection.vue    # #finishes 5 live finish cards
    │   ├── EffectsSection.vue     # #effects 7-row list → deep-links to FX switches
    │   ├── InquirySection.vue     # #inquiry validated form → VG-26-#### → mailto / copy
    │   └── SiteFooter.vue         # footer nav + Back to top
    └── styles/
        ├── base.css               # tokens, reset, top bar, pills, buttons, type scale
        ├── hero.css               # stage, canvas cursor, hint (mouse/touch), fallback
        ├── drawer.css             # FX drawer: desktop panel, mobile bottom sheet, short-landscape column
        └── sections.css           # design, finishes, effects list, inquiry, footer
```

Roughly **4,690 lines** of hand-written source; no UI library, no CSS framework, no animation library, no icon package beyond `lucide-vue-next` (three icons: SlidersHorizontal, X, Check, ArrowUpRight, Minus).

---

## 7. Five-minute cross-profession remix guide

1. **Swap the brand & palette** — edit `BRAND` and the `--bg / --slate / --alu / --accent` tokens in `base.css`. To go beyond gunmetal, change `--bg` and `LOOK_RENDER.showroom.bg/fog` together.
2. **Swap the object** — `car.js` returns `{ group, mats, applyPaint, setPBR, setHeadlights }`; any procedural model exposing the same paint material hooks drops in. Keep `CAR` clearances so the wheels sit on the floor.
3. **Swap the 5 paints** — edit `PAINTS` (hex + caliper + name + blurb) and `--paint` gradients follow; nothing else needs touching.
4. **Swap the 4 looks** — edit `LOOK_RENDER` numeric fields only: fog density/colour, key/hemi/env intensity, exposure, bloom strength/threshold, grade uniforms (lift/gamma/gain/saturation/vignette), dust/shaft/beam intensity, reflector & floor tint.
5. **Swap copy** — `DesignSection.vue` paragraphs, `SPECS`, `InquirySection.vue` hours and messages are plain literals; the inquiry reference `VG-26-####` is generated in `InquirySection.vue` (`onSubmit()`).
6. **Re-target a different industry** — the same architecture (wordmark + pills + FX drawer + 3 editorial sections + validated inquiry) works for any configurable product: audio gear, watches, bicycles, cameras, furniture.
7. **Keep the craft rules** — no pure black, no warm cream, one 60-30-10 palette, FX drawer closed by default, 44 px targets, reduced-motion path, `?no3d` fallback.

---

## 8. Accessibility notes

- Semantic landmarks: `header.topbar`, `main > section`, `footer`; **one** `<h1>` (the wordmark); section `<h2>`s in order.
- Pills are real `<button aria-pressed>`; FX pill has `aria-expanded` + `aria-controls="fx-drawer"`.
- FX drawer: `role="dialog" aria-modal="false" aria-label="Effects inspector"`, `inert` + `aria-hidden` while closed, focus moves to the close button on open, returns to the FX pill on close; every switch is `<button role="switch" aria-checked>` with a visible text label and description; paint/look buttons carry `aria-pressed`.
- Deep link from the Rendering list: activates the switch and focuses it (visible ring).
- Inquiry: `<label for>` on every field, `aria-describedby` error links, `role="alert"` inline errors, `aria-invalid`, focus to first invalid field, live-region confirmation for “Copied”, ref shown as text.
- Canvas: `aria-label` describing the interaction, keyboard-accessible pills for every camera view; full `?no3d` static fallback with live paint/look controls.
- Touch targets ≥ 44 × 44 px for pills, switches, swatches, look cards, finish cards, list rows, buttons and footer links (measured in the harness).
- `prefers-reduced-motion`: no breathing, no spring animation, static shader clocks, no wheel spin, on-demand rendering.
- Focus-visible ring `2px solid var(--accent)` with 2 px offset; contrast of body ink on `#13161B` ≥ 12:1.

---

## 9. Performance

- Single WebGL canvas; **no external assets** — every texture is a small `CanvasTexture` generated at boot; the studio HDRI is rendered once through `PMREMGenerator` and disposed.
- Renderer DPR capped at `min(devicePixelRatio, 1.75)` (DPR 1 on software GL), shadow map rendered on demand (`shadowMap.autoUpdate = false`), reflector RT at half resolution with `multisample 0`.
- Render loop pauses when the stage leaves the viewport (`IntersectionObserver`) or the tab is hidden; reduced-motion renders only 2 frames per interaction.
- Total `dist/` ≈ **895 KB** (JS 701 KB incl. Three.js + Vue runtime, CSS 193 KB incl. 172 KB inlined fonts, HTML 1.4 KB); zero network requests beyond the three local files.
- CLS measured **0.00007–0.0107** (form success panel swap) — under the 0.02 budget; no layout shift at boot because fonts are inlined and the stage is `100svh`.

---

## 10. Run, build, deploy

```bash
cd templates/veloce-gt9-car-3d-vue
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
npm install            # vue, three, lucide-vue-next, vite, @vitejs/plugin-vue
npm run dev            # http://localhost:5173
npm run build          # → dist/index.html + dist/assets/index-<hash>.js + style-<hash>.css
npm run preview        # serve the production build locally
```

**Query flags**: `?no3d` (or `?3d=0`) forces the SVG fallback — useful for slow connections, print, or QA.

**CodeSandbox (static) deploy** — `veloce-verify/deploy.py` posts the four text files (`index.html`, `assets/index-*.js`, `assets/style-*.css`, `sandbox.config.json` = `{"template":"static"}`) to `POST https://codesandbox.io/api/v1/sandboxes/define?json=1` and prints the sandbox id. The live preview at `https://<id>.csb.app/` shows a one-time “Yes, proceed to preview” interstitial on first visit. The bundle is text-only by design (data-URI fonts, runtime-generated textures), so no binary upload is needed.

**Harness hooks** (exposed on `window.__veloce`, dev/QA only): `getDebug()`, `setEffect(key,on)`, `setPaint(id)`, `setLook(id)`, `setHeadlights(on)`, `setWind(on)`, `setCamera(id|null)`, `setBreath(on)`, `setPaused(on)`, `setFrozen(on)`, `snapWind()`, `renderNow()`, `dispose()`.

---

## 11. Verification (Playwright headless Chromium, SwiftShader WebGL)

Harness: `/workspace/veloce-verify/` — `verify.mjs` (per-viewport suites), `run.sh` (serves `dist/` on :8997 + env), `pixdiff.py` (pixel-diff), `deploy.py`, `deliver-shots.mjs`, `clean-diffs.mjs`, `clean-orbit.mjs`.
Desktop runs in short sub-phases (`PHASE=1, 2, 22, 23, 3, 4, 5`) to stay inside the software-GL stability window; each sub-phase boots fresh and establishes its own noise floor (measured **0.00 %** with the scene clock frozen).

| Suite | Viewport | Local `dist/` | Live `47m2r6.csb.app` |
|---|---|---|---|
| Desktop phase 1 — boot, engine inventory, camera presets, orbit drag, FX drawer open, Planar Reflection, Volumetric Fog | 1440×900 | **78 / 78** | **78 / 78** |
| Desktop phase 2 — paint swatch, Rainy Midnight look, return to Showroom | 1440×900 | **51 / 51** | **51 / 51** |
| Desktop phase 22 — Wind Tunnel (wheels + streaks), wind off, Headlights | 1440×900 | **53 / 53** | **53 / 53** |
| Desktop phase 23 — PBR Clearcoat, HDRI Strips | 1440×900 | **49 / 49** | **49 / 49** |
| Desktop phase 3 — Soft Shadows, Particles | 1440×900 | **49 / 49** | **49 / 49** |
| Desktop phase 4 — Colour Grading, restored residual, Escape/focus | 1440×900 | **50 / 50** | **50 / 50** |
| Desktop phase 5 — finishes cards, effects rows deep-link, inquiry form flow, footer, hover, 44 px targets | 1440×900 | **69 / 69** | **68 / 68** *(target-size scan is local-only)* |
| Mobile — portrait framing, touch hint, tap camera, touch orbit, pinch zoom, bottom-sheet drawer, 44 px | 390×844 touch | **60 / 60** | **60 / 60** |
| Landscape — compact framing, tap Rear, compact drawer inside viewport, internal scroll, Escape | 844×390 touch | **54 / 54** | **54 / 54** |
| Reduced motion — idle loop stops, no breath, camera snaps, no wheel spin | 1440×900 `reduce` | **49 / 49** | **49 / 49** |
| WebGL-off fallback (`?no3d`) — SVG coupe, disabled camera pills, live paint/look, 7 effects list | 1440×900 | **38 / 38** | **38 / 38** |
| **Total** | | **600 / 600 · 0 failed** | **599 / 599 · 0 failed** |

**Global gates (every run):** 0 app console errors / page errors (csb host chrome filtered on live), 0 external requests, 0 failed requests, 0 px horizontal overflow at top / mid / bottom, CLS ≤ 0.0107 (budget 0.02).

**Measured pixel diffs** (% of 1,296,000 pixels changing by > 16/255 against the frozen-clock baseline; noise floor 0.00 %):

| Comparison | Local | Live |
|---|---|---|
| Camera preset `3/4` → `Side` | **58.02 %** | 58.02 % |
| Camera `Side` → `Rear` | 45.61 % | 45.64 % |
| Camera `Rear` → `Interior` | 67.50 % | 67.54 % |
| Return to `3/4` residual vs baseline | 0.03 % | 0.08 % |
| **Orbit drag** (mouse 180 px) — separate clean session `clean-orbit.mjs` | **63.74 %** (az 0.74 → −0.268, elev 0.2 → 0.344, preset cleared) | 63.6 %*(pre-final build)* |
| **FX drawer open** (closed → open, overlay + panel) | 67.02 % | 66.99 % |
| Planar Reflection OFF (floor region) | **69.10 %** (floor **90.05 %**) | 69.09 % (floor 90.03 %) |
| Volumetric Fog OFF | **72.88 %** | 72.88 % |
| Paint swatch Liquid Titanium → Rosso Corsa | **38.34 %** | 38.33 % |
| Look Showroom → Rainy Midnight | **50.18 %** | 50.20 % |
| Look Showroom → Wind Tunnel | **63.57 %** | 63.56 % |
| Wind switch OFF (back to Showroom Studio), residual vs showroom | 1.03 % (dust drift) | 1.02 % |
| Headlights OFF (front region) | **1.06 %** (front **2.83 %**) | 1.05 % (front 2.81 %) |
| PBR Clearcoat OFF | **16.41 %** | 16.40 % |
| HDRI Strips OFF | **39.68 %** | 39.67 % |
| Soft Shadows OFF (under-car region) | **1.89 %** (under **8.21 %**) | 1.89 % (under 8.2 %) |
| Particles OFF | **0.30 %** | 0.30 % |
| Colour Grading OFF | **57.84 %** | 57.69 % |
| All effects restored residual | **0.04 %** | 0.04 % |
| Mobile tap `Side` (portrait profile) | 65.03 % | 65.07 % |
| Mobile FX bottom-sheet open | 78.01 % | 78.02 % |
| Landscape tap `Rear` | 61.62 % | 61.6 % |

**Other assertions verified:** 137 meshes / 52,928 tris · paint `metalness 0.86, roughness 0.24, clearcoat 1.0, clearcoatRoughness 0.04, normalScale 0.32` · glass `roughness 0.03, opacity 0.74` · shadow `PCFShadowMap, 2048², radius 5, bias −0.0004`, contact AO on · environment `1.08` · reflector `visible, opacity 0.62`, RT `720×450` (half-res) · fog `FogExp2 0.028 #141920` · shafts/beams/dust `visible, 380 points`, streaks 0 · pipeline `bloom on, grade on, output off, strength 0.27, threshold 2.2` · background `#13161B` · all 9 FX switches, 5 paints, 4 looks present · 5 look presets numeric values on switch · wheel spin `wheelAngle` increases in Wind Tunnel · context-loss recovery re-bakes HDRI / shadows / materials · Escape closes drawer & restores focus · effects row scrolls to top, opens drawer, focuses `data-fxkey="fog"` · finish card applies paint (Verde Bosco `#1E5C46` + gold calipers) and syncs FX chip · inquiry: empty submit → 2 errors + focus, bad email → inline error, valid submit → `VG-26-####`, summary `Rosso Corsa · Gold calipers`, `mailto:hello@veloce-automobili.example` draft with subject `Private viewing — VG-26-####`, clipboard copy + `Copied` live region, reset.

> Notes: in this 4 GB software-GL container the SwiftShader context occasionally drops after ~85 s of a long session and three.js restores it (the engine recovers: HDRI re-baked, shadows re-armed, materials recompiled). The sub-phase split keeps every measured pair inside one clean context; the two Clean-diff helpers (`clean-diffs.mjs` for PBR/HDRI/shadows/particles/grade/headlights and `clean-orbit.mjs` for the drag) capture their pairs in fresh short sessions.

---

## 12. Dense typo-tolerant keyword & search index

**Primary:** veloce gt9, veloce gt-9, veloce gt 9, veloce gt9 car 3d, veloce electric gt coupe, veloce automobili, veloce showroom, 3d car showroom template, three.js car showroom, vue 3 three.js car, 7 effects car showcase, pbr clearcoat car paint, hdri studio car lighting, planar reflection floor three.js, reflector floor car showroom, volumetric fog light shafts, headlight beams god rays, dust particles showroom, colour grading aces filmic bloom, unreal bloom car headlights, car paint configurator, 5 car paint finishes, look presets showroom sunset midnight wind tunnel, wind tunnel car airflow streaks, spinning wheels, brake calipers anodized, procedural 3d car, lofted car body, fastback coupe, electric grand tourer, concept coupe, led lightbar headlights, oled tail light blade, panoramic glass canopy, turbine spoke wheels, carbon splitter diffuser, ducktail spoiler, car dealership landing page, vehicle launch page, automotive studio portfolio, car configurator website, 3d vehicle portfolio, ev coupe showcase, interactive car viewer, orbit camera car, drag to orbit scroll to zoom, mobile 3d car showroom.

**Common misspellings / typos intentionally covered:** veloce gt 9, velose gt9, veloche gt-9, veloci gt9, voloce gt9, veloce g9, veloce gt9 3d car, veloce gt9 vue, veloce gt9 vite, veloce gt9 threejs, veloce gt9 three js, veloce gt9 webgl, veloce gt9 csb, veloce csb.app, 3d car showroom templat, 3d car showrom, 3d coupe showroom, 3d cupe, car showrom, carshowroom, car show room, electirc gt, electric gt cupe, electic car 3d, electriq gt, concept coup, fastback coupe 3d, fast back, pojr, pbr clear coat, clear coat paint, metalic paint, mettalic paint, flake normal map, soft shadow, softshadow, pcf shadow map, contact shadow, ambient occlussion, occlusion shadow, hdri lighting, hdri stips, hdri enviroment, enviroment map, pmrem, cyclorama studio, reflector floor, planar reflection, planar reflexion, mirror floor, volumetric fog, volumatric fog, volumteric fog, light shafts, lightshafts, god rays, headlight beam, head light beam, dust particle, dust motes, partcles, particels, particle system, airflow streaks, wind tunel, windtunnel, wind tunnel effect, colour grading, color grading, color grade, colour grade, aces tone mapping, filmic tone mapping, bloom pass, unreal bloom, film grain, lens vignette, dithering, look preset, paint swatch, paint finish, caliper accent, spinning wheels, spinning wheel, rolling wheels, orbit drag, pinch zoom, touch orbit, fx drawer, fx panel, effects drawer, effects inspector, toggle effects, three.js seven effects, 7 real time effects, 7 webgl effects, vue 3.5, vite 5.4, three.js r170, lucide vue next, csb.app template, codesandbox static template, no external assets, self hosted fonts, self-hosted fonts, no3d fallback, webgl fallback, reduced motion car, prefers reduced motion, typo tolerant readme, searchable readme, deep readme, master template 176, template 176, template #176, no.176.

---

## 13. Credits & licences

- **Concept, design, 3D engine, GLSL shaders, copy** — original work created for this template (Template #176, Veloce GT-9). All vehicle names, figures, brands and emails are fictional; no real manufacturer, model, logo or trademark is referenced or reproduced.
- **Three.js r170** — MIT © three.js authors. Used modules: `WebGLRenderer`, `MeshPhysicalMaterial`, `EffectComposer`, `RenderPass`, `UnrealBloomPass`, `ShaderPass`, `OutputPass`, `PMREMGenerator`, `Reflector`, `FogExp2`, `LatheGeometry`, `ExtrudeGeometry`.
- **Vue 3.5** — MIT © Evan You. **Vite 5.4** — MIT © VoidZero / Evan You. **lucide-vue-next** — ISC © Lucide Contributors.
- **Fonts** — Sora (SIL OFL 1.1 © Jonathan Barnbrook / Indian Type Foundry), Geist & Geist Mono (SIL OFL 1.1 © Vercel), inlined as WOFF2 data URIs.
- **Icons used** — `SlidersHorizontal`, `X`, `Check`, `ArrowUpRight`, `Minus` (lucide).
