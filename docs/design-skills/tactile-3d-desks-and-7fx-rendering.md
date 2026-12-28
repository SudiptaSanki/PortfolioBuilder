# Skill #34 — Tactile 3D Workbenches & 7-Effect Real-World Rendering

Distilled from **Mina Park (#161)**, the **10-Desk Interactive 3D Series (#165–#174)**, and our 2026-12-27 Three.js r170 real-world rendering research (**Lumen Atelier #175** & **Veloce GT-9 #176**).

## Part A — Tactile 3D Profession Workbench Pattern (#165–#174)
Every interactive 3D desk replaces a scrolling landing page with a **physical top-down studio surface** where visitors explore a real craft by clicking its tools:

1. **Five profession-native interactive props** (never repeat laptop/folder/matcha):
   - **Hero centerpiece** (drafting board, light table, butcher block, turntable, specimen press, microscope, dress form, watch movement, banding wheel, risograph lightbox) with 4–6 live-swapping states/works + `<dialog>` dossier.
   - **Scene lighting toggle prop** (desk lamp, darkroom safelight, kiln oxidation/reduction switch, UV hood, blacklight dial, daylight/spotlight) that shifts lights, emissive materials, and CSS accents together (target ≥ 20% pixel diff).
   - **Process / craft tool cluster** (parallel ruler, loupe, knives, tonearm, calipers, pipettes, chalk/shears, screwdrivers, wire ribs, squeegee) opening a single-open accordion or process guide.
   - **Bound archive / ledger** (flat-file folio, contact sheet book, recipe tin, vinyl crate, herbarium binder, lab notebook, swatch book, leather service ledger, firing notes, zine rack) with 180° hinge or spread overlay.
   - **Inquiry / booking artifact** (stamped packing tag, order slip, wax-sealed envelope, prescription pad, woven label) opening validated form → `XX-26-####` receipt, `mailto:` draft, Copy email, and printable rate/schedule sheet.
2. **Material & palette rules**:
   - Rotate surfaces (blueprint slate, anodized graphite, olive soapstone, walnut console, linen parchment, ceramic lab bench, charcoal wool, watchmaker green mat, raw clay slate, riso cutting slate).
   - No warm cream defaults, no pure `#000000` ground.
   - Self-hosted WOFF2 fonts (zero external font fetches).
3. **Minimal chrome & fallbacks**:
   - Top-right whisper pills (`4–5` nav items + lighting toggle), bottom hint pill, zero HUD bloat, zero uppercase eyebrows, zero fake telemetry.
   - Mobile (`390×844`) & short-landscape (`844×390`) responsive camera framing + `>= 44×44` touch targets + `?no3d` full-text/Canvas 2D fallback.

## Part B — The 7-Effect Real-World Three.js r170 Pipeline (#175–#176)
Use this exact physical rendering stack whenever a build demands photoreal depth & studio polish:

1. **PBR Materials (Preserve the lighting stack)**:
   - Use `THREE.MeshPhysicalMaterial` with procedural Canvas 2D texture maps (`map`, `metalnessMap`, `roughnessMap`, `normalMap`, `clearcoat: 1.0`, `clearcoatRoughness: 0.04–0.08`, `iridescence: 1.0`, `iridescenceIOR: 1.3–1.8`, `iridescenceThicknessRange: [100, 600]`).
   - Add custom holographic foil or metallic flake response via `onBeforeCompile` (tangent-space tilt vector driving spectral sheen + anisotropic grooves + discrete micro-glitter), **never** replacing Three.js PBR with an unlit `ShaderMaterial`.
   - Set `texture.colorSpace = THREE.SRGBColorSpace` for colour maps and `THREE.NoColorSpace` for roughness/metalness/normal maps.
2. **Soft Shadows**:
   - Use `THREE.PCFShadowMap` (`PCFSoftShadowMap` removed in r186) with a tight orthographic key shadow frustum (`2048×2048`), tuned `shadow.radius` (`4–6`), and `shadow.bias = -0.0004`.
   - Pair with a **dynamic soft contact-shadow occlusion plane** directly beneath floating objects or tires that tightens and darkens as elevation approaches `0`.
3. **HDRI Lighting (Procedural, Zero Fetch Failures)**:
   - Bake a custom studio HDRI scene via `PMREMGenerator.fromScene(envScene, 0.03–0.04)` containing warm key softboxes, cool side fill strips, and overhead horizontal light tubes (crucial for crisp liquid-horizon reflections on curved cars and foil cards).
4. **Planar Reflection (No Double Tone-Mapping)**:
   - Use `Reflector` from `three/addons/objects/Reflector.js` (`clipBias: 0.004`, half-res render target, `multisample: 0` for cross-driver headless WebGL stability).
   - Layer a semi-transparent textured PBR slate/concrete floor plane (`y + 0.003`, `opacity: 0.60–0.68`, micro-roughness + radial Fresnel edge mask) directly over the `Reflector` so reflections feel grounded and physical.
5. **Volumetric Fog & Light Shafts**:
   - Combine `THREE.FogExp2` matched to the active Look Preset horizon with **custom GLSL volumetric god-ray cones / headlight beams** (`AdditiveBlending`, `depthWrite: false`, Fresnel edge-softening, vertical falloff, slow animated FBM mist noise).
6. **Particle System (GPU Atmosphere + Event Bursts)**:
   - Drive ambient dust motes & wind-tunnel airflow streaks via custom GPU `THREE.Points` shaders with trig curl turbulence, brightening motes inside the volumetric light cones.
   - Add a radial burst pool triggered on click, card flip, or mode switch.
7. **Colour Grading (Single Tone-Map Pass + Presets)**:
   - Chain `EffectComposer` → `RenderPass` → subtle thresholded `UnrealBloomPass` (glints/LEDs only) → custom GLSL **Colour Grade `ShaderPass`** (**AgX / ACESFilmic** tone mapping, 3-way lift/gamma/gain balance, subtle lens vignette, luminance-dependent micro film grain, and **triangular dither** after sRGB to prevent banding in dark fog).
   - Drive lighting, fog, particles, and grade together through **art-directed Look Presets** (*Showroom*, *Golden Hour*, *Nordic Mist*, *Cyber Noir* / *Wind Tunnel*), and expose individual effect toggles in a collapsible `FX` drawer that starts **CLOSED**.
