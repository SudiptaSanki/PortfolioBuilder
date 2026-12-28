# Skill #35 — Why/What/How Product Rule, Audience-First Sorting, 20 Loaders, Living Backgrounds & Keyword Bank

**Created:** 2026-12-28 (distilled directly from Muse's 2026-12-27 & 2026-12-28 product, sorting, component, living-background, and 7-FX directives)

Use this skill on **every** new template, component pack, living background, and catalog README so users never drown in unmapped builds and can find the exact right tool through plain everyday words or typos.

---

## 1. The Core Product Rule: Why, What & How

Never ship random builds just to raise a count. Every asset must solve a real-world need and answer three questions up front:

1. **Why** — What real-world problem does this solve? Who actually needs it (e.g. a car driver/buyer configuring specs and range, a collector tracking owned editions, a startup showing upload progress, a shop displaying a live hero scene)?
2. **What** — What concrete product, profile, or component set is included? No unwanted audio, no mystery HUD pills, no AI-slop buttons.
3. **How** — How does someone drop it in, customize it, or use it immediately (copy-ready HTML+CSS+JS, Tailwind, React/JSX, `localStorage` persistence, `mailto:` + copy summary, or `KoiPond.tsx` / standalone HTML)?

---

## 2. Audience-First Sorting (13 Real-World Groups)

Users get confused when hundreds of builds sit in one pile. Always tag every template, component module, background, and tool with `audience[]` from these 13 plain groups:

| Audience Tag | Who It Serves | Example Picks |
| --- | --- | --- |
| `personal` | Individual bios & personal portfolios | Personal sites, 3D desk portfolios |
| `job-seeker` | Job / CV / Resume sites | ATS-ready CV portfolios, tearsheet resumes |
| `student` | Student showcases, coursework, project portfolios | Clean academic/dev portfolios |
| `teacher` | Teachers, professors, faculty, coaches, mentors | Academic sites, lab pages, coaching profiles |
| `business` | Established companies, studios, agencies | Agency sites, service profiles |
| `startup` | Product launches, SaaS, early-stage tech, interactive demos | Launch pages, loaders, interactive demos |
| `office` | Offices, law, clinics, vet, architecture, consulting | Practice sites, intake/booking sheets |
| `shop` | Retail, cafes, bakeries, ramen, pizza, apothecary, ceramic shops | Menu/order flows, tactile craft storefronts |
| `professional` | Doctors, engineers, pilots, researchers, tailors, watchmakers, photographers | 10-Desk interactive workbenches & specialty practices |
| `creator` | Podcasters, speakers, musicians, artists, writers, filmmakers, comic/riso artists | Outlined-portrait podcaster sites, visual archives |
| `automotive` | Cars, motorsports, EVs, transport, configurators | `Veloce GT-9 · v2` configurator, range & owner journal |
| `collector` | Limited editions, cards, archives, museums, galleries | `Lumen Atelier · v2` vault, `SPIN ARCHIVE`, `Ravenswood` |
| `developer` | UI components, shaders, loaders, living backgrounds, harnesses, anti-slop plugins | Packs #1–#20, `Living Backgrounds`, `Clone X-Ray`, `UnslopMe` |

---

## 3. Master Keyword & Typo-Tolerant Search Bank

Include plain everyday words **plus** common typos in every `README.md`, `index.json`, and `CATALOG-INDEX.json` `searchKeywords[]` entry.

### A. The 20 Loaders & Progress Indicators (`component-packs/2026-12-27-loaders-progress-pack-20/`, live: `https://m6m4vh.csb.app/`)

| # | Loader Name | Slug | Family | Keywords & Common Typos |
| --- | --- | --- | --- | --- |
| 1 | Bouncing Ball | `bouncing-ball` | Core | bouncing ball, bounce loader, bouncng, spring ball, jump dot, loading ball |
| 2 | Spinner Arc | `spinner-arc` | Core | spinner arc, spiner, circular loader, loading ring, rotating arc, busy spinner |
| 3 | Bouncing Dots | `bouncing-dots` | Core | bouncing dots, three dots, dot loader, dots loading, ellipsis loader, bouncng dots |
| 4 | Pulse Rings | `pulse-rings` | Core | pulse rings, ripple loader, radar pulse, sonar rings, heartbeat ring, puls |
| 5 | Indeterminate Bar | `indeterminate-bar` | Core | indeterminate bar, sliding bar, linear loader, top progress bar, unknown progress, bar loader |
| 6 | Skeleton Shimmer | `skeleton-shimmer` | Surfaces | skeleton shimmer, skelton, shimer, placeholder card, ghost loading, content skeleton |
| 7 | Orbit | `orbit` | Surfaces | orbit, planet loader, orbital ring, revolving dot, satellite spinner, orbt |
| 8 | Equalizer Bars | `equalizer-bars` | Surfaces | equalizer bars, eqalizer, audio bars, music bars, waveform loader, sound bars (visual only, zero audio) |
| 9 | Square Morph | `square-morph` | Surfaces | square morph, shape morph, morphing box, rotating square, geometry loader, morf |
| 10 | Liquid Fill | `liquid-fill` | Surfaces | liquid fill, water fill, wave gauge, tank meter, liquid progress, scrubber 0-100%, liqud |
| 11 | Dot Grid Wave | `dot-grid-wave` | Kinetic | dot grid wave, matrix wave, pixel wave, grid ripple, staggered dots, dot matrix |
| 12 | Infinity Trail | `infinity-trail` | Kinetic | infinity trail, infinty, figure 8 loader, lemniscate, loop trail, endless loop |
| 13 | Flipping Square | `flipping-square` | Kinetic | flipping square, 3d flip, cube flip, folding tile, flip loader, fliping |
| 14 | Gradient Ring | `gradient-ring` | Kinetic | gradient ring, conic ring, neon ring, colorful spinner, glowing arc, gradiant |
| 15 | Typing Dots | `typing-dots` | Kinetic | typing dots, chat typing, message bubble dots, thinking indicator, ai typing, typng |
| 16 | Spoke Spinner | `spoke-spinner` | Progress | spoke spinner, radial ticks, ios spinner, clock ticks, ray loader, spok |
| 17 | Percent Bar | `percent-bar` | Progress | percent bar, progres bar, percentage loader, upload progress, download bar, completion bar, 0-100% |
| 18 | Chasing Squares | `chasing-squares` | Progress | chasing squares, grid chase, four squares, tile chase, marquee squares, chasng |
| 19 | Text Shimmer | `text-shimmer` | Progress | text shimmer, shimmer text, gleaming text, thinking text, ai status text, text shimer |
| 20 | Battery Charge | `battery-charge` | Progress | battery charge, batery, charging meter, power level, low amber full green, charge indicator |

**Mandatory Loader Contract:** Zero external dependencies · zero audio APIs · scoped root class + `destroy()` · `prefers-reduced-motion` calm fallback · `role="status"` (indeterminate) or `role="progressbar"` + `aria-valuenow` (determinate) · global `Pause / Resume`, `Speed` (`0.5× / 1× / 2×`), `Size` (`SM / MD / LG`) · live `0–100%` scrubber on determinate gauges.

---

### B. 7-Effect Real-World 3D Rendering Keywords (Cards, Cars & Product Configurators)

Reference builds: **Lumen Atelier · v2** (`https://zvwqyg.csb.app/`, collectible cards) and **Veloce GT-9 · v2** (`https://zhm786.csb.app/`, electric GT coupe).

| # | Effect Name | Engineering Stack (Three.js r170) | Search Keywords & Common Typos |
| --- | --- | --- | --- |
| 1 | **PBR Materials** | `MeshPhysicalMaterial` + `onBeforeCompile` holographic foil / clearcoat / metallic / roughness / Sobel normal maps | pbr, pbr materials, physically based rendering, foil shader, clearcoat, metallic, roughness, normal map, realistic texture, holo card |
| 2 | **Soft Shadows** | `PCFShadowMap` + tight `2048×2048` frustum + dynamic contact occlusion | soft shadow, soft shadows, contact shadow, pcf shadow, grounded shadow, realistic shadow, shadw |
| 3 | **HDRI Lighting** | Procedural `PMREMGenerator.fromScene` studio softbox environment | hdri, hdri lighting, environment map, studio lighting, pmrem, softbox reflections, ibl, hdr |
| 4 | **Planar Reflection** | `Reflector` (`three/addons/objects/Reflector.js`, `clipBias: 0.004`, half-res, `multisample: 0`) under semi-transparent floor | planar reflection, planer reflection, mirror floor, glossy floor, studio floor reflection, real reflection, reflction |
| 5 | **Volumetric Fog** | `FogExp2` + additive GLSL god-ray / beam cones | volumetric fog, volumtric, god rays, light beams, atmospheric haze, depth fog, mist, volumetric lighting |
| 6 | **Particle System** | GPU `Points` turbulence, ambient dust motes & flip/impact bursts | particle system, particles, partical, sparkle burst, ambient dust, airflow streamlines, glitter flecks |
| 7 | **Colour Grading** | `EffectComposer` + `UnrealBloomPass` + AgX/ACESFilmic 3-way lift/gamma/gain + triangular dither | colour grading, color grading, colr grading, tone mapping, aces, agx, bloom, lut, filmic look, cinematic color |

**Usability Rule for 7-FX Showcases:** Keep the 7 FX live and real, tuck toggles inside a closed `Studio` / `FX` drawer so the hero stays clean, zero unwanted audio, and pair the 3D scene with a **real-world usable profile** (configurator, MSRP/price estimate, specs table, range/charging calculator, owner journal or collector vault in `localStorage`, booking/reservation form).

---

### C. Real-Image Living Backgrounds Architecture (`living-backgrounds/`, reference: `smartduke.studio/backgrounds/koi-pond`)

First shipped scene: **Living Background #01 — Real Koi Pond** (`https://t53mxl.csb.app/`).

**Core Blueprint (for Koi Pond, Hills, Rivers, Seas, Houses, Gardens, Trees, Forest Streams, Snow Valleys):**
1. **Photoreal Base Plate (Zero Baked Actors):** Real photo or photoreal AI-generated image depicting a real place (top-down pond bed, hillside, river, sea, house, garden, tree canopy) with **zero** moving subjects baked in.
2. **Real Alpha Cutouts (`rembg` — Never Toy Primitives):** Generate or photograph real subjects (koi fish, birds, boats, leaves, lily pads) on pure white `#FFFFFF` backgrounds, strip cleanly with `rembg`, verify zero white halos, and crop tight.
3. **Organic Motion (20-Slice Mesh-Spine Undulation):** Deform swimming/flying cutouts across ~20 spine slices (`head 0.04 → torso 0.18 → tail 0.95`) with submerged drop shadows so body and tail move fluidly like real footage.
4. **Water Curves & Surface Life:** Layer translucent procedural caustic ribbons/curves drifting across the scene + floating elements (lily pads, maple leaves, petals) gently pushed by wave impulses.
5. **Rock/Landmark-Targeted Sunlight:** Record exact normalized `(x, y)` coordinates of rocks, roofs, ridges, or clearings on the base plate and anchor warm dappled sunlight beams directly onto those spots.
6. **Live Mouse Physics:** Moving the pointer spawns dual-tone concentric water ripples / wave rings or wind gusts; clicking triggers a splash; living creatures react naturally (`Scatter` / `Curious` modes).
7. **Universal Drop-In Format:** Ship zero-dep Canvas 2D engine + `index.html` + standalone `<scene>.html` + React `<Scene />` wrapper + Tailwind snippet + `README.md` swap guide + `IntersectionObserver` pause + `prefers-reduced-motion` calm mode + zero audio.

**Living Background Keywords & Typos:** living background, interactive background, animated background, real image background, koi pond, coiffish, koi fish, carp pond, water ripples, mouse waves, sunlit rocks, drifting leaves, lily pad, maple leaf, smartduke style, nature background, river background, hill background, sea background, garden background, tree background, reusable hero background, canvas 2d background.
