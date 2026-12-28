# Helix 6 — Zero Gravity 3D · Spatial Product Design Collective

> **CATEGORY TAG: `Spatial Product Design / Industrial Hardware & 3D Interaction Collective Portfolio`**
> (also indexed as: helix portfolio, zero gravity website, 6g studio inspired portfolio, glass monolith hero, 3d spiral gallery, helix ribbon portfolio, spatial ui studio, industrial design collective portfolio, three.js vue 3 portfolio, WebGL product design studio, refractive glass shader, canvas 2d procedural artwork, drag-free zero gravity mode, design collective site, creative engineering studio, hardware consultancy template, helix-zero-gravity-vue)

> **Helix 6** is a six-person collective designing spatial interfaces, industrial hardware and brand systems. The hero is a real **Three.js r170 stage**: a translucent refractive glass torus-knot monolith wrapped by a **helical ribbon of eight project plates**, every one drawn procedurally on Canvas 2D. Scroll rotates and travels the helix; the pointer tilts the camera; hovering a plate lifts it forward; clicking a plate opens its case sheet. A single **Zero Gravity** toggle inverts the whole page to negative-space dark (`#11151B`) and **releases all eight plates off the spiral track to drift with gentle angular momentum**, then spring-snaps them back onto the helix. The page continues into a filtered 8-project index, three practice pillars with a six-person roster, and a validated inquiry form that issues an `H6-26-####` receipt with a ready `mailto:` draft and one-tap Copy email.
>
> **Fictional studio, 100 % original content.** Built with **Vue 3.5 + Vite 5.4 + Three.js r170 + lucide-vue-next**. Zero images, zero external requests, zero trackers: each plate is painted at runtime from `src/three/plateArt.js`, the fonts are inlined WOFF2 data URIs.

| | |
|---|---|
| **Live preview** | **https://rjvr57.csb.app/** (CodeSandbox sandbox id `rjvr57`, static template) |
| **Editor** | https://codesandbox.io/s/rjvr57 |
| **Category** | **Spatial Product Design / 3D Interaction Collective Portfolio** — a usable studio portfolio, not a poster |
| **Subject** | **Helix 6** — fictional six-person collective (Rotterdam / Copenhagen / Lisbon / Kyoto / Bengaluru / Beirut); eight 2026 projects: Orbit Lens, Tide Chair, Lumen Case, Vantablue Identity, Form Zero, Pulse Deck, Aster Roof, Kite OS |
| **Stack** | Vue 3.5 SFCs (`<script setup>`) · Vite 5.4 · Three.js r170 (`WebGLRenderer`, custom `ShaderMaterial`s) · lucide-vue-next 0.468 · no other runtime libraries |
| **Palette** | Cool Mist Silver `#E8EDF2` ground · Translucent Frosted White `#F7F9FC` cards · Slate Ink `#18202A` · Electric Cobalt `#2455FF` primary · Signal Mint `#0EA57A` active dot. **Zero Gravity mode:** `#11151B` negative-space ground, `#1A212B` luminous cards, `#F2F6FA` ink, `#7E9CFF` cobalt. No warm cream, no pure black |
| **Type** | **Syne** 400–800 (display: wordmark, headlines, project titles, numerals) · **Hanken Grotesk** 300–800 (body, UI, forms, dialog prose) · **DM Mono** 400/500 (plate caption, index numbers, receipt code, small data labels) — self-hosted WOFF2 inlaid as data URIs, **zero Google Fonts / CDN requests** |
| **Signature interaction** | Scroll-turned 3D helix of 8 Canvas-drawn plates around a refractive glass torus-knot monolith · pointer parallax · hover lift with accent frame ring + pointer cursor · click-a-plate → matching `<dialog>` case sheet · **Zero Gravity toggle** = full-page dark inversion (CSS variables + background/glass/plate shader uniforms) and free-drift plates with spring return · filter-synced helix (non-matching plates dim, first match turns to the front) |
| **Verification** | **337 / 337 checks passed on the live `csb.app` URL** across desktop `1440×900` (84), mobile `390×844` (80), landscape `844×390` (80), `prefers-reduced-motion` (76), WebGL-disabled fallback (8) and 9 static CSS/copy audits; **337 / 337 local dist** too. `0` console / page / request errors · `0 px` overflow · **CLS = 0** on load and full scroll in all four profiles |
| **Screenshots** | `downloads/helix-6-live.png` (gravity on, 1440×900) · `downloads/helix-6-zerog.png` (Zero Gravity mode, 1440×900) · `downloads/helix-6-sheet.png` (case study dialog, 1440×900) · `downloads/helix-6-mobile.png` (390×844). Extras in `helix6-verify/screenshots/final-*.png` |
| **Build** | `npm install && npm run build` → `dist/` = 3 files, 789 KB text: `index.html` 1.5 KB + `assets/index-*.js` 623 KB (174 KB gzip: Vue + Three.js + lucide, all shaders + plate art inline) + `assets/style-*.css` 164 KB (107 KB gzip, includes 3 inlined WOFF2 families). Zero bitmap assets, zero network calls |

> **Fictional sample content.** Helix 6, its clients (Field Atelier, Marlow Furniture, Lumen Audio, Vantablue Climate Bureau, Forma Biennale, Pulse Labs, Aster Gardens, Kite Logistics), projects, metrics, people, cities and the `.example` email (`studio@helixsix.example`) are illustrative demo data for this template. Nothing on the page is a real company or person. Edit `src/data/projects.js` to make it yours.

---

## 1. Quick facts

| | |
|---|---|
| Template number | **#163 — HELIX 6 (Zero Gravity 3D)** |
| Folder | `templates/helix-zero-gravity-vue/` |
| Live | https://rjvr57.csb.app/ · editor https://codesandbox.io/s/rjvr57 |
| Verification evidence | `helix6-verify/verify-live.json` · `helix6-verify/verify-local.json` · harness `helix6-verify/verify.mjs` · logs `helix6-verify/verify-local.log` |
| Hero architecture | **Centred 3D object stage (object-led, not a split hero)** — WebGL canvas + bottom-left editorial copy, helix right-of-centre on wide screens, lifted above the copy on portrait |
| Inspiration | Codrops, 4 Dec 2026 — *Directing a Free Fall: A Glass Avatar, a Helix of Work and a Hidden Pixel Game for 6G Studio* (`tympanus.net/codrops/2026/12/04/6g-studio-portfolio/`). Mechanics adapted, identity and assets 100 % original: no avatar, no Meshy, no pixel game, no copied names or copy |
| Data files | `src/data/projects.js` (8 projects, 3 practice pillars, 6 roster rows, inquiry options, studio email) |
| Artwork | `src/three/plateArt.js` — 8 deterministic Canvas 2D motifs on a 960 × 600 design grid (`aperture`, `arc`, `waves`, `glyph`, `panels`, `bars`, `petals`, `orbit`) shared by the Three.js texture and DOM `<PlateArt>` canvases |
| 3D module | `src/three/helixStage.js` — scene, shaders, plate transforms, hover raycast, drift + spring physics, scroll mapping, `window.__helix6` debug API |
| Reduced motion | `prefers-reduced-motion: reduce` → still helix (single frame, no idle spin, no drift, no parallax), scroll still turns the ribbon, Zero Gravity toggle is instant (no float), dialog opens without animation |
| WebGL fallback | `isWebGLAvailable()` probe → flat gallery of the same 8 procedural plates; the index grid, filters, `<dialog>` case sheets and inquiry flow all keep working |

---

## 2. What makes this template distinctive

1. **A real 3D stage, not a video loop or a CSS trick.** `renderer` is a Three.js r170 `WebGLRenderer` (`antialias`, DPR capped at 2) with a full-screen **background shader plane** (light `#F3F7FB → #D8E3EE`, dark `#191F28 → #0B0F15`, radial cobalt glow, vignette), a **refractive glass torus-knot** (`TorusKnotGeometry(0.92, 0.27, 126, 20, 2, 3)`), an **icosahedron core + wireframe cage**, two thin orbital rings and 110 dust particles.
2. **The glass monolith is a hand-written shader.** `GLASS_FRAG` fakes refraction (`refract(-V, N, 1.36)` sampled against a procedural sky gradient, a slow band shimmer), Fresnel rim (`pow(1 − N·V, 2.3)` → cobalt or light blue depending on `uDark`), two specular lobes and layered `DoubleSide` transparency. In Zero Gravity mode `uDark` moves 0 → 1 and the same glass turns deep cobalt.
3. **Eight plates, eight original Canvas 2D artworks.** Each project paints its own motif plus a scrim and typographic block (index, title, category) on a 960 × 600 canvas; the Three.js `CanvasTexture` gets mipmaps + anisotropy 4, and the same routine paints the DOM thumbnails at device pixel ratio. The plate fragment shader draws a **rounded-rect SDF** (`sdRoundBox`), a translucent frame ring, hover accent ring, filter desaturation, depth fade, and samples the artwork **un-mirrored on the back face** so the ribbon never shows blank slabs.
4. **Connected scroll choreography.** Over one viewport of scroll the helix turns `7 × 1.3744 = 9.62 rad` (about 1.53 turns) and travels `3.15 → −3.15` local units so that **plate `i` is front-centre exactly at `progress = i / 7`**. The caption pill follows whichever plate is nearest the front (`Plate 04 / Vantablue Identity` at 42 % scroll), and the mapping is scaled by `helixScale` so plate 0 stays composed on every aspect ratio.
5. **Zero Gravity mode is the signature moment.** One pill toggle flips `html.is-zerog` (37 CSS variables: ground, surface, ink, muted, line, accent, accent-ink, mint, danger, shadows, `color-scheme`), updates `meta[theme-color]`, and sends the shaders to dark. Every plate leaves the track: seeded outward + tangential velocity with gentle buoyancy (`sin` drift), slow angular momentum, soft spherical bounds (radius 1.65, rotation 0.62 rad), then a damped spring (`k = 120, c = 15.5`, rotation `k = 95, c = 13`) snaps all eight back onto the helix when toggled off. Measured: drift `0.29 → 0.50` within 2 s, snapped back to **`≤ 0.005`** after toggle off.
6. **Tactile plate hover.** Raycasting runs every frame while the pointer is over the stage. The hovered plate lifts `0.44` units along its outward normal, tilts `−0.10 rad`, scales `1.055`, its frame ring switches to the cobalt accent and the canvas cursor becomes `pointer`. Measured hover delta: **10.1 % of hero pixels changed**, hover value 0.75–0.91, settled back below 0.2 on leave.
7. **The index grid is synced to the 3D ribbon.** Filtering to **Hardware** dims the five non-matching plates (`uDim → 1`), turns plate 02 Tide Chair to the front (`focusIndex = 1`, caption `Plate 02`), and rotates/travels the helix to centre it. Opening a card from the grid rotates the ribbon to that plate too. Grid swap, chain of chips (All 8 · Spatial 3 · Hardware 3 · Brand 2), and status line (`3 projects shown`) were all verified.
8. **A complete working site after the hero.** Native `<dialog>` case sheets (2 paragraphs, 3 metrics, 6 deliverables, prev/next, ← → keys, Esc, backdrop click, wrap-around, `overscroll-behavior: contain`, scroll lock), a compact Practice section (3 pillars + 6-person roster), and a validated inquiry form (inline errors, `aria-invalid`, alert role, shake, focus first invalid, `H6-26-####` receipt, `mailto:` draft with subject/body, Copy email with clipboard + "Copied" state, reset).
9. **Radical restraint above the fold.** Single-line header = helix mark + `Helix 6` + Work / Practice / Contact + one `Zero gravity` pill (mobile: pill + 44 px menu button with a glass dropdown). Hero copy = caption pill + one headline ("Objects that fall, float and settle.") + one sentence + two buttons + a quiet scroll cue. No HUD boxes, no fake clocks, no coordinates, no counters, no pill walls.
10. **Craft gates built in.** Every hover rule inside `@media (hover: hover)`; `-webkit-tap-highlight-color: transparent`; every visible control ≥ 44 × 44 px; `:active` press scale **0.96** (measured `matrix(0.96, 0, 0, 0.96)`) on buttons, chips, cards, nav toggle, icon buttons; instant `:focus-visible` ring; `text-wrap: balance` / `pretty`; `font-variant-numeric: tabular-nums` on the receipt, years and counts; `aspect-ratio: 16 / 10` on every art container; zero `text-transform: uppercase`; zero middle dots, arrows, em or en dashes in rendered copy.

---

## 3. Scroll mapping & Zero Gravity physics (`src/three/helixStage.js`)

**Constants**

| Name | Value | Meaning |
|---|---|---|
| `RADIUS` | `2.62` | cylinder radius of the helix |
| `Y_STEP` | `0.9` | vertical spacing between consecutive plates |
| `TURNS` | `1.75` | helix turns across the ribbon |
| `ANG` | `2π × 1.75 / 8 = 1.3744 rad` | angle between consecutive plates |
| `TRAVEL_HALF` | `3.5 × 0.9 = 3.15` | half the vertical span |
| `SPAN_ROT` | `7 × ANG = 9.621 rad` | rotation over one viewport of scroll |
| `SPAN_Y` | `7 × 0.9 = 6.3` | travel over one viewport of scroll |

Plate `i` rest pose: `θ = i·ANG`, `x = sin θ · R`, `y = −TRAVEL_HALF + i·Y_STEP`, `z = cos θ · R`, `rotation.y = θ`.
Scroll progress `p = clamp(scrollY / heroHeight, 0, 1)` is fed by `HeroStage.vue` on scroll/resize.

```
helix.rotation.y  → damp(current, −p·SPAN_ROT + filterRot)     λ = 6.5 / s
helix.position.y  → damp(current, (TRAVEL_HALF − p·SPAN_Y + filterY) · helixScale)
```

`helixScale` (from `ResizeObserver`): `clamp(min(0.86, visH/6.33·0.95, (visW/2·0.97)/2.95), 0.40, 0.86)`; camera `z = 9.2` (7.6 in landscape ≥ 1.9 aspect), `fov = 38`, `root.position.x = +1.5` on wide screens (copy stays clear), `root.position.y = +1.05` on portrait (plate 0 clears the headline).

**Zero Gravity transition**

| Stage | Behaviour |
|---|---|
| Toggle on | store `heldRot / heldY`; re-seed each plate's velocity (`0.30–0.52` outward + `±0.21` tangential + `0.10–0.34` up, even plates × 0.78) and angular velocity (`≤ 0.55 rad/s`); `uDark` damps to 1 with λ = 5.5 |
| Drift | `v += buoyancy·dt`, `v *= 1 − 0.045·dt`, `p += v·dt`; soft spherical bound at `|p| = 1.65` reflecting the outward component; rotation bounded at `0.62 rad`; bob `sin(t·0.7 + phase)·0.04`; `helix` transform frozen at the held pose |
| Toggle off | zero buoyancy, damped spring toward origin (`k = 120, c = 15.5`; rotation `k = 95, c = 13`, ζ ≈ 0.72 → a crisp slight overshoot), helix resumes `damp` to the scroll target; `uDark → 0` |
| Reduced motion | no drift, no idle spin, no parallax; `uDark` snaps 0 ↔ 1; helix snaps to the scroll target; every render is demand-driven (`needsRender`) |

**Animation loop**: `requestAnimationFrame`, paused while the hero is off-screen (`IntersectionObserver`) or `document.hidden`. `dt` clamped to 0.05 s. `document.fonts.ready` triggers `refreshTextures()` so plate typography is painted with Syne/DM Mono.

**Debug / verification API** — `window.__helix6.getState()` returns `{ scrollP, zeroG, dark, hoverIndex, focusIndex, rotY, groupY, scale, rect, maxDrift, plates[8] }` where each plate has `{ i, x, y, z, wx, wy, front, drift, hover, dim }` (screen + world coordinates). `window.__helix6.isFallback` is `true` when WebGL is unavailable.

---

## 4. Page inventory

| # | Section | Component | What it does |
|---|---|---|---|
| 0 | Header | `SiteHeader.vue` | Fixed single line (`72 px`, `64 px` mobile); brand helix mark + `Helix 6`; Work / Practice / Contact anchors; **Zero gravity** switch pill (`role="switch"`, `aria-checked`, 46 × 28 track, mint dot, spring 0.46 s cubic-bezier overshoot); mobile menu button (lucide `Menu`/`X`) opening a glass dropdown, closes on link, Escape, outside click; frosted glass background after 18 px scroll |
| 1 | Hero | `HeroStage.vue` + `helixStage.js` | `100svh` 3D stage; overlay copy: live caption pill (`Plate 01 / Orbit Lens`), `Objects that fall, float and settle.`, one-sentence lede, `See selected work` + `Start an inquiry`, `Scroll to turn the helix`; WebGL fallback = flat gallery of 8 plates (`data-testid="webgl-fallback"`) |
| 2 | Selected work | `WorksSection.vue` | `#work`; 8-project responsive index (4 → 2 → 1 columns) of `<button>` cards with procedural `<PlateArt>` canvases; All / Spatial / Hardware / Brand filter chips with counts; status live region; per-card stagger `cardIn`; hover lift −6 px + accent border + artwork zoom 1.055 + title accent; click opens `<dialog>` and turns the helix to that plate |
| 3 | Case sheet | `CaseDialog.vue` | Native modal `<dialog>`: sticky top bar (category / year / `Plate 0X of 08` + 46 px close), large artwork, headline, 2 paragraphs, 3 metrics, 6 deliverables with mint checks, role, Previous / Next buttons (64 px) with names, wrap-around, ← → keys, Esc, backdrop click, `overscroll-behavior: contain`, `html.is-dialog-open { overflow: hidden }`, focus on close button, mobile sheet 370 px wide scrollable |
| 4 | Practice | `PracticeSection.vue` | `#practice`; three pillar cards (Spatial interfaces / Industrial hardware / Brand and motion) with lucide icons (`Orbit`, `Box`, `PenTool`), body + three checked points; `The six` roster: 2-column list of six people (monogram, name, role, base city) |
| 5 | Contact | `ContactSection.vue` | `#contact`; intro + `studio@helixsix.example` card with `Copy email`; form (Name, Email, Engagement select, Timeline select, Message) with inline validation, `aria-invalid`, error ids, alert summary, shake 0.4 s, focus first invalid; valid submit → `H6-26-####` receipt (mono tabular), summary rows, `Open mail draft` (`mailto:` with encoded subject + body), `Copy email` (clipboard API + fallback), `Start another inquiry` reset |
| 6 | Footer | `SiteFooter.vue` | Two lines: `Helix 6, spatial product design collective.` · `© 2026 Helix 6. studio@helixsix.example` |

---

## 5. Palette & typography tokens (`src/styles/base.css`)

| Token | Light (gravity on) | Zero Gravity (dark) | Use |
|---|---|---|---|
| `--ground` | `#E8EDF2` Cool Mist Silver | `#11151B` | page ground / hero CSS backdrop |
| `--ground-2` | `#DBE4EC` | `#0C1016` | artwork wells |
| `--surface` / `--surface-solid` | `#F7F9FC` Translucent Frosted White | `#1A212B` | cards, panels, dialog |
| `--glass` | `rgba(247,249,252,.78)` | `rgba(20,26,35,.8)` | scrolled header + menus |
| `--ink` | `#18202A` Slate Ink | `#F2F6FA` | headings, primary text |
| `--ink-soft` | `#3D4A5C` | `#C4CFDD` | body copy on surfaces |
| `--muted` | `#55637A` | `#9AA8BA` | secondary text (≥ 5:1 on ground) |
| `--line` / `--line-strong` | `rgba(24,32,42,.13 / .26)` | `rgba(242,246,250,.14 / .30)` | hairlines, borders, inputs |
| `--accent` | `#2455FF` Electric Cobalt | `#7E9CFF` | primary buttons, active chip, focus ring |
| `--accent-ink` | `#FFFFFF` | `#0B1118` | text on accent (7:1 in dark) |
| `--accent-text` | `#1C44D6` | `#9DB6FF` | accent text links on light/dark |
| `--accent-soft` | `rgba(36,85,255,.10)` | `rgba(126,156,255,.16)` | icon wells, hover washes |
| `--mint` / `--mint-ink` | `#0EA57A` / `#0B7A5B` | `#2BD3A2` / `#2BD3A2` | active switch dot, list bullets, checks |
| `--danger` | `#C2291E` | `#FF8A7E` | inline validation |
| shadows | `--shadow-1`, `--shadow-2` | deeper | elevation only; borders for structure |

Radii: cards `24 px` (+ `8 px` padding → `16 px` artwork = concentric), panels `28 px`, dialog `28 px`, inputs `14 px`, pills `999 px`. Breakpoints: `1120 px` (grid 4 → 2), `960 px` (pillars 3 → 1), `900 px` (nav → menu, contact 2 → 1, roster 2 → 1 column), `820 px` (dialog 2 → 1), `700 px` (hero scrim), `600 px` (grid 1 column, header 64 px), `480 px` (dialog edge padding), `max-height: 500 px` (short landscape hero), `359 px` (drop switch label).

Fonts are self-hosted in `src/assets/fonts.css` (3 families, 4 faces, Latin subsets, `font-display: block`). `src/main.js` waits for `document.fonts.load()` of Syne 800, Hanken Grotesk 400 and DM Mono 500 (≤ 900 ms timeout) **before mounting Vue**, so the first paint is the final paint — measured **CLS 0** everywhere.

---

## 6. Anti-slop & craft checklist

- [x] **No split hero** — centred 3D object stage with bottom-left editorial copy.
- [x] **No AI-default type** — Syne (architectural display grotesque) + Hanken Grotesk + DM Mono, self-hosted, zero CDN.
- [x] **No HUD bloat** — one pill toggle, one caption pill, one quiet scroll cue. No fake telemetry, clocks, coordinates, counters or `01/02/03` eyebrows.
- [x] **No uppercase eyebrows** — `text-transform: uppercase` never used.
- [x] **No punctuation clutter** — zero `·`, `→`, `—`, `–` in rendered copy (slashes only in the plate caption and dialog eyebrow).
- [x] **Hover only on hover-capable pointers** — 22 `:hover` rules, all inside `@media (hover: hover)` (static parser audit: 0 violations).
- [x] **Touch** — `-webkit-tap-highlight-color: transparent`; every visible target ≥ 44 × 44 px; tap a 3D plate on touch opens its case sheet; dialog scrollable on touch.
- [x] **Press feedback** — `:active { transform: scale(0.96) }` on buttons, chips, cards, nav toggle, icon buttons, nav buttons (measured 0.96).
- [x] **Focus** — instant `:focus-visible` 2 px outline, offset 3 px; dialog focuses its close button; form focuses first invalid field; skip link.
- [x] **Dialogs** — native `<dialog>.showModal()`, `overscroll-behavior: contain`, scroll lock, Esc / backdrop / ×, ← → navigation, wrap-around, focus contained.
- [x] **Zero CLS** — `aspect-ratio` on every art frame, font-gated mount, fixed header, measured CLS `0` in all profiles (gate < 0.02).
- [x] **Reduced motion** — static single-frame helix, no drift, no parallax, instant toggle, no transitions.
- [x] **WebGL fallback** — flat 8-plate gallery with all flows intact.
- [x] **WebGL context hygiene** — full `dispose()` of geometries, materials, textures and renderer on unmount; ResizeObserver + IntersectionObserver disconnected; rAF cancelled.

---

## 7. Verification (live `https://rjvr57.csb.app/` — 2026-12-26)

Harness: `helix6-verify/verify.mjs` (`./run.sh verify.mjs`, or `URL=https://rjvr57.csb.app/ TAG=live ./run.sh verify.mjs`). Headless Chromium via Playwright with SwiftShader WebGL.

| Profile | Live | Local dist | Selected measured values (live) |
|---|---|---|---|
| **desktop** `1440×900` | **84 / 84** | 84 / 84 | CLS **0** · hero luminance std 59.5 / 213 colour buckets · idle spin diff 4.3 % · pointer parallax diff 6.4 % · scroll `rotY 0 → −3.88 rad`, `groupY 3.15 → 0.52`, scroll diff **59.5 %**, caption `Plate 04 / Vantablue Identity` · hover lift `hover 0.75`, diff **10.1 %**, cursor `pointer`, settles < 0.2 · Zero Gravity `dark 0.96`, drift `0.29 → 0.50`, inversion diff **97.7 %**, back `maxDrift 0.002` · dialog diff **86.7 %** (1080 × 820) · Hardware filter diff 36.4 %, dims `1,0,0,1,1,0,1,1`, focus 1 · press scale 0.96 · receipt diff 12.1 %, code matches `H6-26-\d{4}` |
| **mobile** `390×844` touch | **80 / 80** | 80 / 80 | CLS **0** · hero std 62.1 · scroll diff 52.6 % · tap-a-plate opens Orbit Lens sheet · Zero Gravity drift `0.32 → 0.86`, inversion diff 97.6 % · dialog 370 × 793, scrollable, fits viewport · receipt diff 46.9 % · 0 overflow |
| **landscape** `844×390` touch | **80 / 80** | 80 / 80 | CLS **0** · hero exactly 390 px tall · scroll diff 53.0 % · dialog 812 × 359 scrollable · Zero Gravity drift `0.41 → 0.80` · 0 overflow |
| **reduced-motion** `1440×900` | **76 / 76** | 76 / 76 | static hero (two captures 700 ms apart diff < 0.4 %) · scroll still turns helix (`0 → −4.04 rad`, diff 59.8 %) · Zero Gravity instant `dark 1`, drift **0** · back `dark 0` · press scale 0.96 |
| **WebGL-disabled fallback** | **8 / 8** | 8 / 8 | 8 flat tiles with procedural canvases, no stage, tile → Lumen Case dialog, Hardware filter → 3 cards, inquiry → `H6-26-####`, CLS < 0.02, 0 errors |
| **static CSS / copy audits** | **9 / 9** | 9 / 9 | hover wrapping (22 rules, 0 violations), tap-highlight, overscroll contain, reduced-motion query, tabular-nums, aspect-ratio, text-wrap balance, zero uppercase, zero banned punctuation |
| **TOTAL** | **337 / 337** | **337 / 337** | 0 console errors · 0 page errors · 0 failed requests · 0 bad responses |

Run locally:

```bash
cd /workspace/helix6-verify
./run.sh verify.mjs                                       # local dist → verify-local.json
URL=https://rjvr57.csb.app/ TAG=live ./run.sh verify.mjs  # live csb → verify-live.json
./run.sh live-shots.mjs                                   # deliverable screenshots
```

Evidence files: `helix6-verify/verify-live.json`, `verify-local.json`, `verify-local.log`, `deploy.json` (`rjvr57`), `build_fonts.py`, `deploy.py`, `live-shots.mjs`, `screenshots/final-*.png`.

Note on live previews: CodeSandbox shows a one-time "Yes, proceed to preview" gate and emits host-origin `/phishing` CORS/400 messages; the harness clicks the gate and filters only those host messages from error counts.

---

## 8. File map

```
templates/helix-zero-gravity-vue/
├── index.html                     meta, OG, inline SVG favicon (helix), theme-color #E8EDF2
├── package.json                   vue 3.5.13 · three 0.170.0 · lucide-vue-next 0.468.0 · vite 5.4.21
├── vite.config.js                 base './' · cssCodeSplit false · assetsInlineLimit 4 MB
├── sandbox.config.json            {"template":"static"}
├── README.md                      this file
├── dist/                          built static site (index.html + 2 assets)
└── src/
    ├── main.js                    imports CSS, gates mount on document.fonts.load (zero CLS)
    ├── App.vue                    state: zeroG, activeFilter, dialogIndex; html.is-zerog + theme-color
    ├── assets/fonts.css           Syne 400–800, Hanken Grotesk 300–800, DM Mono 400/500 (data URIs)
    ├── data/projects.js           8 projects (copy, metrics, deliverables, art palette/motif), pillars, roster
    ├── composables/useReducedMotion.js
    ├── three/
    │   ├── plateArt.js            960 × 600 Canvas 2D artwork: 8 motifs + scrim + type; DOM + texture painters
    │   └── helixStage.js          Three.js stage: shaders, plates, monolith, particles, drift/spring, raycast
    ├── components/
    │   ├── SiteHeader.vue         brand, nav, Zero gravity switch, mobile menu
    │   ├── HeroStage.vue          100svh hero, stage lifecycle, scroll progress, caption, WebGL fallback
    │   ├── PlateArt.vue           DPR-aware canvas painting, ResizeObserver + fonts.ready redraw
    │   ├── WorksSection.vue       #work grid + filter chips + live status
    │   ├── CaseDialog.vue         native <dialog> case sheet (prev/next, arrows, Esc, backdrop)
    │   ├── PracticeSection.vue    #practice pillars + The six roster
    │   ├── ContactSection.vue     #contact validated inquiry → H6-26-#### receipt, mailto, copy email
    │   └── SiteFooter.vue         two-line footer
    └── styles/
        ├── base.css               tokens (light + is-zerog), reset, buttons, header, hero, fallback, reduced motion
        ├── sections.css           works, practice, contact, footer
        └── dialog.css             case sheet dialog + backdrop + responsive
```

---

## 9. 5-minute remix guide

1. **Studio identity** — `src/data/projects.js` (name isn't there; branding lives in `index.html`, `SiteHeader.vue` brand word, `HeroStage.vue` headline/lede, `ContactSection.vue`, `SiteFooter.vue`), plus `STUDIO_EMAIL`.
2. **Projects** — edit the 8 objects in `PROJECTS`. `category` must stay one of `Spatial`, `Hardware`, `Brand` (or update `CATEGORIES`). Keep each `art` descriptor `{ motif, bg, ink, accent, accent2 }`; motifs are `aperture | arc | waves | glyph | panels | bars | petals | orbit`.
3. **Plate artwork** — add or change a motif in `MOTIFS` inside `src/three/plateArt.js`. Everything is drawn in a 960 × 600 coordinate space; remember the bottom ~200 px is used by the scrim + title.
4. **Colours** — every colour is a CSS variable in `:root` and `html.is-zerog` in `src/styles/base.css`. The Three.js stage reads the same palette via uniforms (`uAccent`, `uDark` in `helixStage.js`: `BG_FRAG`, `GLASS_FRAG`, `PLATE_FRAG`, `CORE_FRAG`).
5. **Helix feel** — constants at the top of `src/three/helixStage.js`: `RADIUS`, `Y_STEP`, `TURNS`, plate size `PLATE_W / PLATE_H`, drift bounds (`1.65`), spring stiffness (`kP = 120, cP = 15.5`), scroll span (`SPAN_ROT = 7·ANG`, `SPAN_Y = 7·Y_STEP`), `uDark` damping (5.5).
6. **Copy & tone** — hero text in `HeroStage.vue`, practice pillars & roster in `projects.js` (`PRACTICE_PILLARS`, `ROSTER`), form options in `ENGAGEMENTS` / `TIMELINES`.
7. **Receipt prefix** — `H6-26-` lives in `ContactSection.vue` (`onSubmit`: `` `H6-26-${digits}` ``) and the regex in `verify.mjs`.

---

## 10. Build & deploy notes

```bash
cd templates/helix-zero-gravity-vue
npm install
npm run build        # → dist/index.html + dist/assets/index-*.js + dist/assets/style-*.css
```

- `base: './'` keeps `dist/` portable under `https://{id}.csb.app/` or any sub-path.
- CodeSandbox Define API is text-only: all three WOFF2 families are embedded in `style-*.css` (`assetsInlineLimit: 4 MB`), and there are **no bitmap assets** — plate artwork is Canvas 2D at runtime.
- Deploy from `helix6-verify/`: `python3 deploy.py` reads `dist/`, adds `sandbox.config.json` `{"template":"static"}`, posts to `https://codesandbox.io/api/v1/sandboxes/define?json=1` and writes `deploy.json`. Define sandboxes are create-only, so any change issues a new ID — share the newest one.
- Latest deploy: **`rjvr57` → https://rjvr57.csb.app/** (earlier `3jqy9x` is superseded, do not share).

---

## 11. Search keywords & typo aliases (typo-tolerant index block)

**Exact & near-exact names**
Helix 6, Helix Six, Helix-6, Helix6, helix 6 portfolio, helix six studio, Helix 6 zero gravity, Helix 6 template, helix-zero-gravity-vue, helix zero gravity vue, Helix 6 spatial collective, Helix 6 three.js, #163 helix template, template 163.

**Reference & concept searches**
6g studio portfolio, 6gstudio, 6g studio inspired, 6g studio clone alternative, Codrops 6G studio, Directing a Free Fall, glass avatar helix portfolio, helix of work, zero gravity mode website, zero gravity toggle, zero-g website, negative inversion dark mode, difference blend dark inversion, free fall portfolio, floating cards portfolio, spiral gallery 3d, 3d spiral portfolio, helical gallery, helix gallery three.js, glass monolith hero, refractive glass shader, torus knot glass hero, fresnel glass shader, spatial design collective, spatial ui portfolio, spatial product design, industrial hardware portfolio, hardware design collective, creative engineering studio, design engineering collective, 3d interaction portfolio, product design studio portfolio, AR lens portfolio, hardware studio website, brand and motion studio.

**Stack searches**
vue 3 portfolio template, vue 3.5 vite 5.4 template, vue three.js portfolio, three.js r170 template, threejs vue 3 vite, WebGL portfolio template, WebGL studio site, shader hero portfolio, custom ShaderMaterial hero, Canvas 2D procedural artwork, procedural project covers, canvas texture three.js, no images portfolio template, self-hosted fonts template, lucide-vue-next template, vite static csb.app template, CodeSandbox static vue site, CSS variable dark mode toggle, prefers-reduced-motion WebGL, WebGL fallback gallery, zero CLS template, 44px touch targets template, dialog case study native dialog.

**Component & interaction searches**
scroll driven helix, scroll rotates 3D cards, pointer parallax hero, hover lift 3D card, raycast hover three.js, click 3D plate open dialog, spring snap back 3D, damped spring cards, drifting cards physics, angular momentum cards, filter synced 3D gallery, dim non-matching 3D cards, project case study dialog, prev next dialog arrow keys, filter chips with counts, validated inquiry form template, mailto draft form, copy email button, H6-26 receipt, reach a studio contact form, agency inquiry receipt, practice pillars section, team roster section, mobile menu glass dropdown, reduced motion static 3D frame, WebGL disabled fallback.

**Common typos & misspellings (why you may have landed here)**
helx 6, helx six, helix6, heliz 6, heli 6, helex 6, helix-6, helix siv, helix sixx, helix 6 zero gravty, zero gravty, zero-gravty, ziro gravity, zero graviti, zero gravty mode, zerogravity, zero-g, helix portfolo, helix portfoloi, profolio helix, helix 3d portfolo, thre.js helix, threejs helix, three js helix portfoloi, three.js r170 helixed, vue3 helix, vue js helix portfolo, vuejs helix 3d, vite helix template, glas monolith, glass monolith shader, refraktive glass, fresnel rim shader, torus knot glas, helical ribon, helix ribon, spiral plate gallery, spatial desing collective, spatial ux portfolio, industrial hadware portfolio, product desing collective, 3d interaktion portfolio, webgl portfoloi, webGL portfolo, portfolo template vue, portfolio template 2026, design collective template, studio portfolio 2026, portfolio with zero gravity, portfolio zero gravity mode, codrops 6g, codrops 6 g, 6gstudio portfolo, 6g studio three js, "fall float settle", objects that fall float and settle, studio@helixsix, helixsix, helixsix.example, helix six example email.

**Negatives (not this template)**
helix-y2k-clinic (separate 2000s clinic template), helix bioinformatics, DNA helix, double helix science site, helix railway, helix editor, Helix Nightclub.
