# Sola Coco — Cold-Pressed Green Coconut Water (3D Electric-Cyan Splash Hero)

> **CATEGORY TAG: `Food & Beverage / Product Showcase`**
> (also indexed as: coconut water brand site, beverage product hero, drink splash 3D website, canned drink template, cold-pressed juice site, beverage DTC one-pager, product configurator + stockists + wholesale inquiry, hero interactive 3D product template, MotionSites Coconut Water style)
>
> A real, usable single-page **beverage brand & product** site for **Sola Coco** — a fictional cold-press coconut water label putting out tall slim 330 ml cans in three flavors. Built with **Vue 3.5 + Vite 5.4 + Three.js r170 + lucide-vue-next**.
>
> **THE HERO IS A LIVE, HAND-CODED 3D SLIM CAN IN AN ELECTRIC-CYAN SPLASH** — a procedural beverage can (lathe-profiled aluminum body, rolled rim, recessed lid, extruded pull tab, rivet, 84 condensation beads and a 2048 × 800 canvas-drawn label) ringed by **5 glassy splash ribbons, a 5-lobed rising splash crown, a contact shadow + accent glow pool, 92 orbiting glass droplets and 30 additive sparkles**. Clicking **Raw / Lime Twist / Hibiscus Chill** (hero pill, flavor cards or the nutrition sheet) re-bakes the can's label texture and blends the whole scene's glow accent — ribbons, crown, droplets' glow light, floor glow and the CSS backdrop variable — with a quick 360° turntable spin. Pointer movement tilts and orbits the can; wheel scroll spins it and expands the splash **without ever hijacking the wheel**. No external models, textures, images, fonts or CDN calls: the entire site ships as text — one HTML file, one CSS bundle (2 WOFF2 faces inlined as data URIs) and one JS bundle.

| | |
|---|---|
| **Live preview** | **https://xz2rrh.csb.app/** (CodeSandbox sandbox id `xz2rrh`, static template) |
| **Editor** | https://codesandbox.io/s/xz2rrh |
| **Category** | **Food & Beverage / Product Showcase** — a working brand + product + stockist + order site, not a static landing mock |
| **Subject** | Sola Coco — cold-pressed green coconut water, 330 ml slim cans; three flavors (No. 1 Raw, No. 2 Lime Twist, No. 3 Hibiscus Chill) |
| **Stack** | Vue 3.5 SFCs (`<script setup>`) · Vite 5.4 · Three.js r170 (`WebGLRenderer`, `LatheGeometry`, `CylinderGeometry` label band, `ExtrudeGeometry` tab, `PMREMGenerator` studio env, runtime `CanvasTexture` label art, `InstancedMesh` droplets/sparkles/beads, custom `BufferGeometry` ribbons + crown) · lucide-vue-next icons |
| **Palette** | Ice Spray White `#F7FCFF` · Electric Lagoon Cyan `#00A8E8` (deep `#0074B4`) · Deep Reef Teal `#005F7F` (block `#00506B`) · Sunlit Lime `#C7F464` (single bright zing) · Deep Ink `#062433` · Muted Reef `#3D6A83` — flavor accents: Raw `#00A8E8`, Lime Twist `#9FDB2A`, Hibiscus `#F0558C` |
| **Type** | Bricolage Grotesque variable 600–800 (display) · Instrument Sans variable 400–600 (body) — self-hosted WOFF2 inlined as data URIs, **zero Google Fonts / CDN requests** |
| **Interactions** | 3D can + splash hero: flavor pill switcher (live label texture + accent blend + turntable spin), pointer tilt/orbit, scroll-driven spin + splash expansion · three flavor cards that switch the hero flavor (synced `aria-pressed`, "Showing" badge, live line) · native `<dialog>` nutrition & ingredient sheets (10-row table, Escape / backdrop / ×, `overscroll-behavior: contain`, order CTA) · sourcing story with 4-step cold-press timeline + 4 promises · pack selector (4 / 12 / 24) with live price summary → pre-fills the order form · 5 city stockist rows · validated wholesale/order form → `SC-26-####` confirmation, `mailto:` draft, one-tap Copy email, reset · scroll-spy nav · full-screen `<dialog>` mobile menu · scroll reveals |
| **Verification** | **483 / 483 checks passed · 0 failed** on the local `dist/` **and again on the live csb.app URL** across `1440×900` (124), `390×844` (118), `844×390` (118) and `prefers-reduced-motion` (123): 0 app console errors, 0 external requests, 0 Google Fonts requests, 0 px overflow at top / mid / bottom, CLS 0.006 / 0.000 / 0.000 / 0.000, live WebGL scene (5 ribbons · 92 droplets · 30 sparkles · 3 distinct label hashes), flavor swaps settle to the exact accent (`#9fdb2a`, `#f0558c`, `#00a8e8`), full turntable spin, pointer parallax, scroll-driven spin + splash scale ≥ 1.06, wheel scroll past hero, card → hero sync, dialog Escape/backdrop/×/CTA, pack → form prefill, form validation → `SC-26-####` → `mailto:` → clipboard copy → reset, mobile menu sheet, 44 px targets, Hover-Delta on 6 controls, CSSOM audit (0 `:hover` outside `@media (hover: hover)`, 0 `ease-in`, 0 `scale(0)`) |
| **Screenshots** | `downloads/sola-coco-live.png` (1440×900 live hero) · `downloads/sola-coco-flavors.png` (1440×900 live Flavors section, Lime Twist showing) · `downloads/sola-coco-mobile.png` (390×844 live mobile hero) |
| **Build** | `npm install && npm run build` → `dist/` (≈ 834 KB total: 653 KB JS · 179 KB CSS incl. 2 inlined WOFF2 faces · 0 bitmap assets) |

> **Fictional sample content.** Sola Coco, Veppal Grove, the three flavors, pack prices, nutrition values, stockists, `orders@solacoco.example` and all copy are illustrative demo data written for this template. Nothing here is a real company, product record, person or shop. Everything renders from `src/data/catalog.js`.

---

## 1. What makes this a usable **Food & Beverage / Product Showcase**

A drinks brand has to make you want the can, tell you what's in it, tell you where it came from, let you pick a pack and route a café's inquiry. Each section does exactly one of those jobs, and every control works.

| # | Section (id) | Job | What is actually inside |
|---|---|---|---|
| 1 | **Hero** (`#top`) | Show the product; let people taste-test the flavors | Full-bleed Three.js stage: solid 330 ml slim can (`LatheGeometry`, 18-point silhouette, 112 radial segments) + rolled-rim torus + recessed lid & score plate + extruded pull tab + rivet + 128-segment label band with a 2048 × 800 runtime canvas texture + 84 condensation beads; 5 glassy splash ribbons, a 5-lobed splash crown, contact shadow, additive accent glow pool, 92 orbiting droplets and 30 sparkles; quiet copy: `Sola Coco`, *Pressed green coconuts. Nothing else.*, `Explore flavors`; a single frosted pill with **Raw / Lime Twist / Hibiscus Chill** at the bottom |
| 2 | **Flavors** (`#flavors`) | Three SKUs, one press | Heading *Three flavors, one press.* + a live line *Showing in the hero: No. N …*. 3 cards, each with a hand-built SVG sleeve illustration (`CanArt.vue`, 200 × 344 viewBox — gradient body, metallic neck/lid + tab, label gradient, sun bloom, wave bands, trim stripes, accurate flavor pill), flavor name, tagline, tasting note, 3 fact chips (`330 ml`, kcal, potassium) and a `Nutrition & ingredients` button. The sleeve art is a real `<button>`: pressing it switches the site-wide flavor (hero pill, 3D can, "Showing" badge, pack summary, form flavor) |
| 3 | **Nutrition & ingredients `<dialog>`** | Due diligence | Native modal per flavor: kicker, name, sleeve art, tagline + blurb + tasting note, 4 stat tiles (Energy, Potassium, Sugars, Added sugar), ingredients paragraph, **10-row nutrition table** (per 330 ml can and per 100 ml, `tabular-nums`), Best served, Who it suits, allergen/fine print, price + `Order a 4-pack of …` CTA (closes → switches flavor → pre-fills the order form → scrolls there). Escape / backdrop click / × all close; inner sheet scrolls with `overscroll-behavior: contain`; page scroll locked via `html.modal-open` |
| 4 | **Sourcing & cold-press** (`#sourcing`) | Explain why it costs what it costs | Deep reef-teal block: heading *Pressed the morning it's picked.*, two-paragraph single-origin grove story, hand-authored SVG halved-coconut illustration (radial water gradient, husk ring, droplets, sparkles), 4 promise rows with lime check discs (*Never from concentrate*, *No added sugar*, *Nothing heated*, *No preservatives*), then *One morning, palm to can* — a 4-step timeline with real clock times (**05:40** Picked by hand · **08:15** Pressed cold · **09:05** Chilled to 2 °C · **10:30** Sealed) |
| 5 | **Pack & stockists** (`#pack`) | Let people choose a size; show where to find it | 3-option native radio pack selector — **Four to try** $14 ($3.50 a can) · **Twelve, the usual** $38 ($3.17) · **Case of 24** $69 ($2.88) — alongside a deep-ink summary card that updates live (name, cans, price, per can, delivery, current flavor) with an `Order this pack` CTA that pre-fills the form. Below: *Where to drink one cold* — 5 stockist rows (shop · area · city) |
| 6 | **Wholesale & order** (`#wholesale`) | Convert | Left: heading *Stock it, or just try it.*, lede, 3 numbered real steps, `orders@solacoco.example` mail link. Right: validated inquiry form (Name, Email, Buying as, Flavor, Pack, optional Notes ≤ 500 with live counter) — blur validation only on filled fields, submit validates everything and focuses the first bad field, errors are `role="alert"` + `aria-invalid`. Success panel: reference **`SC-26-####`**, summary rows, **Open email draft** (`mailto:` with encoded subject + body), **Copy email** (Clipboard API → `execCommand` fallback → "Copied" + live region), **Start another inquiry** (resets to a blank form, focuses Name) |
| 7 | **Footer** | Close cleanly | Deep-ink footer: wordmark + one-line description, 4 section links, email + reply-time note, fictional-brand disclaimer, `Back to top` |
| — | **Header** | Navigation | Fixed, transparent over the hero → frosted ice-white hairline after 16 px scroll; splash-drop wordmark; 4 plain-text nav links with scroll-spy underline (`aria-current`); ≤ 880 px: **Menu** button opening a full-screen native `<dialog>` sheet (64 px links, Escape / × / backdrop / link click closes, link click scrolls to the section) |

Nothing is decorative-only: every swatch, chip, pill, radio, toggle and CTA maps to a tested handler.

---

## 2. Hero architecture — the procedural Three.js can & splash

**Engine:** `src/three/solacoco.js` — `createSolacocoHero({ canvas, stageEl, reducedMotion, initialFlavor }) → { api, dispose }`
**Vue host:** `src/components/HeroStage.vue` (falls back to the SVG sleeve illustration + note if WebGL cannot start)
**Styles:** `src/styles/hero.css`

### 2.1 Scene inventory (zero external assets)

| Element | Count / construction | Implementation |
|---|---|---|
| Can body | 1 lathe, 18 profile points × 112 radial segments | Bottom dome → chamfer → straight wall (r 0.95, y 0.27–2.72) → tapered neck → rolled rim (r 0.834 at y 3.134) → inner lip. `MeshStandardMaterial` aluminum (`#e3eaef`, metalness 0.94, roughness 0.24, envMapIntensity 1.5) |
| Lid + rim + score plate | 3 meshes | `CircleGeometry(0.772)` lid at y 3.05, `TorusGeometry(0.806, 0.016)` rim, scaled `CircleGeometry(0.36)` recessed score plate — dimmer aluminum material |
| Pull tab + rivet | 1 `ExtrudeGeometry` (rounded-rect stadium + elliptical hole, 0.024 depth, bevelled) + 1 cylinder rivet | Sits flat on the lid at a −0.42 rad slant |
| Label band | 1 open-ended `CylinderGeometry(0.956, 0.956, 2.44, 128)` at y 0.30–2.74 | `MeshPhysicalMaterial` (`map` = CanvasTexture, roughness 0.62, clearcoat 0.16, envMapIntensity 0.32) — tuned so the label's own cyan stays saturated under ACES tone mapping |
| Label art | **3 × 2048 × 800 runtime canvases** (`drawLabel(flavor)`) | Vertical 3-stop gradient, sunlit radial bloom, 3 seamless periodic wave bands, 46-dot base bubble ring, lime/cyan trim stripes, tracked micro line `COLD-PRESSED GREEN COCONUT WATER`, two-line **SOLA / COCO** wordmark (Bricolage Grotesque 800 176 px, −5 px tracking), measured flavor pill, hand-written line, `330 ML`, and back-of-can copy (ingredients + serving notes, split across the seam). `wrapS: RepeatWrapping`, `offset.x = 0.5` so canvas centre lands on +Z, sRGB colour space, anisotropy ≤ 8. Each canvas is hashed (FNV over sampled pixels) for verification |
| Condensation beads | 84-instance `InstancedMesh` (`IcosahedronGeometry(1,1)`) | Seeded PRNG (mulberry32), size 0.009–0.031 stretched 1.25–1.75× in y, glass material (opacity 0.46, clearcoat 1, envMapIntensity 1.5), parented to the can so they spin with it |
| Splash ribbons | **5** custom `BufferGeometry` strips on Catmull-Rom curves | `ribbonGeometry(points, { width, twist, segments, bulge, taperPow })`: 3 vertices across each sample (left edge / raised centre ridge / right edge), width direction rotated by a per-sample twist around the tangent frame, half-width tapered by `sin(πs)^0.72`. Widths 0.36–0.88 u, 80–170 segments. `MeshPhysicalMaterial` glass-water (accent colour, opacity 0.70 / 0.46, emissive accent 0.34 / 0.26, clearcoat 0.55, envMapIntensity 0.95, `DoubleSide`, `depthWrite: false`) |
| Splash crown | 1 custom polar-grid mesh, 132 × 10 | `crownGeometry()`: radius 1.05 → 2.55 u, height = 0.6 × (5-lobe crest + 2× secondary crest) × radial rise curve — a rising splash skirt around the base |
| Floor | contact shadow plane + additive accent glow disc | Radial-gradient `CanvasTexture`s; glow disc `AdditiveBlending`, colour follows the accent |
| Droplets | **92** `InstancedMesh` (`IcosahedronGeometry(1,1)`, glass) | Seeded orbital shells (r 1.28–3.78 u, y 0.18–3.68), per-drop orbit speed/direction, vertical bob, stretch, twinkle |
| Sparkles | **30** `InstancedMesh` billboards (additive radial sprite) | Camera-facing sparkle glints, accent-tinted toward white, scale pulses |
| Environment | PMREM studio from 6 emissive panels | Overhead sun softbox (×3.4), front key (×1.5), left white strip, right cyan wall, low lime bounce, back sky glow over a `#6fc1de` base → `scene.environment`, intensity 0.5 |
| Lights | key `#ffffff` 1.05 · rim `#9fe4ff` 1.0 · fill `#fff6d8` 0.3 · hemisphere 0.34 · accent `PointLight` 3.2–3.9 at the splash | `ACESFilmicToneMapping`, exposure 0.94, alpha canvas (`clearColor` alpha 0) over the CSS lagoon backdrop |

**World space:** can centred on the Y axis (r ≈ 0.95, height 3.1 u), camera from +Z. `splash` group holds ribbons, crown, droplets and sparkles; `canRig` (bob + tilt) → `canGroup` (yaw spin) holds the can.

### 2.2 Camera framing per aspect bucket

| Bucket | Trigger | Framing | Result |
|---|---|---|---|
| Portrait phone | `aspect < 0.82` | Visible width 3.15 u, can centre at 62 % height | Tall can fills the column, splash arcs exit the sides, copy sits above at ≤ 240 px |
| Short landscape phone | `aspect ≥ 2.0` or `vh < 480` | Visible height 5.1 u, can centre at 70 % width / 53 % height | Copy left, can right, flavor pill bottom-left |
| Tablet | `0.82 ≤ aspect < 1.25` | Visible width 4.5 u | Can centred under the headline |
| Desktop | everything else | Visible height 6.9 u, can centre at 66 % height | 1440×900: can ≈ 400 px tall (y ≈ 392–796 px), splash crest clears the `Explore flavors` link, switcher pill sits below at 828–876 px |

Camera position = `(tx, ty + dist·sin(elev), dist·cos(elev))`, `lookAt(tx, ty, 0)`; pointer parallax shifts camera x by −0.32 × pointer.x and y by +0.14 × pointer.y (+ a small ambient drift on GPU).

### 2.3 Flavor swap choreography

`setFlavor(id)` — called from the hero pill, the flavor cards, the dialog CTA and on mount:

1. `labelMat.map = labelTextures[id]` — the new canvas label appears instantly.
2. `accentTarget` ← flavor accent; every accent-following material lerps each frame (`Color.lerp`, k = 6.5/s): ribbon + thin-ribbon + crown colour/emissive, glow disc, glow point light, sparkle tint, and the `--glow` CSS variable on the hero `section`.
3. `spinRemaining = 2π` — the can does one eased 360° turntable turn (step = `dt · 9 · max(0.22, remaining/total)` rad) so the new sleeve art sweeps across the front.
4. `labelVersion`, `interactions` increment; `getDebug()` exposes `flavor`, `label`, `labelVersion`, `labelHash`, `accent`, `spinTurns`.

Under `prefers-reduced-motion`, the accent snaps exactly, the spin is skipped, and a single frame is rendered.

### 2.4 Pointer, scroll and loop behaviour

- **Pointer:** window `pointermove` (mouse/pen only) → normalized `tx/ty`; smoothed in `applyCamera`. Drives camera parallax, can yaw (±0.42 rad), can tilt (±0.055 / 0.045 rad) and a tilt of the splash light. Reset on `pointerleave`.
- **Scroll (zero scroll-trap):** `touch-action: pan-y`, no wheel listeners, no `preventDefault`. Each frame reads hero progress `p = clamp(−rect.top / rect.height, 0, 1.15)`, smooths it, and drives: can yaw `+ 2.1·p` rad, can lift `+ 0.1·p`, splash scale `1 + 0.30·p` (+ 1.2 % pulse), splash yaw `+ 0.85·p`, droplet orbit/expansion. A `scroll` listener also wakes the loop on software GL.
- **Loop control:** `requestAnimationFrame` pauses when the canvas leaves the viewport (`IntersectionObserver`, threshold 0.01) or the tab is hidden. On **software GL** (SwiftShader / llvmpipe) ambient motion is switched off and idle redraws are skipped (`update()` returns whether anything moved — pointer, accent blend, scroll, spin), so idle frames never hog the main thread; the loop keeps ticking and logs `loops` separately from rendered `frames`. On software GL the frame `dt` clamp is widened to 0.4 s so time-based blends still finish in real time on a slow rasteriser.
- **`prefers-reduced-motion`:** no ambient sway, no pointer, no scroll transforms, one static frame; flavor switches re-render once and stop again (verified: `frames` stops advancing while idle, wakes on a switch, stops again).
- **Debug API:** `window.__solacoco` = `{ getDebug(), setFlavor(id), setPointer(x, y), getLabelDataUrl(id), renderNow(), dispose() }`; `window.__solacocoReady = true` once mounted. `getDebug()` returns `{ webgl, softGL, ambientOn, renderer, flavor, label, labelVersion, labelHash, labelHashes, accent, accentTarget, interactions, spinTurns, spinning, yaw, scroll, splashScale, splashRot, ribbons, droplets, sparks, frames, loops, visible, reducedMotion, width, height, aspect, camera, pointer }`.

---

## 3. Distinct effects vocabulary (this template's own signature)

| Effect | Where | Implementation |
|---|---|---|
| Canvas-baked sleeve label | 3D hero | 2048 × 800 canvas per flavor → `CanvasTexture` (`offset.x = 0.5`), swapped on `labelMat.map`; hash-compared in tests |
| Eased 360° turntable spin | 3D hero | `spinRemaining` decay with ratio-scaled step (`dt·9·max(0.22, r)`) |
| Accent cross-fade across scene + CSS | 3D hero | `Color.lerp` (k 6.5/s) driving ribbons, crown, glow disc, point light, sparkles, `--glow` var |
| Glass splash ribbons | 3D hero | 3-vertex twisted strips on Catmull-Rom curves, curved cross-section, tapered ends, `DoubleSide` physical glass |
| Rising splash crown | 3D hero | Polar-grid `BufferGeometry`, 5 lobes + secondary crests × radial rise |
| Orbiting droplet field | 3D hero | 92-instance `InstancedMesh`, seeded orbital shells, bob + stretch + scroll expansion |
| Twinkle sparkles | 3D hero | 30 billboarded additive sprites, sine twinkle, accent→white tint |
| Scroll-driven spin + splash expansion | 3D hero | Smoothed hero scroll progress → yaw, lift, splash scale/yaw, droplet orbit; wheel never intercepted |
| Flavor-synced sleeve cards | Flavors | `CanArt.vue` SVG (gradient body, metal neck, label bands, `textLength`-fitted pill) + `.is-active` accent ring + "Showing" badge |
| Card → hero sync | Flavors → 3D | Shared `flavorId` in `App.vue`; card click calls `setFlavor` immediately (hero catches up when scrolled back) |
| Native nutrition sheet | `<dialog>` | `showModal()`, inner scroll + `overscroll-behavior: contain`, `html.modal-open` lock, scale-in keyframes (never `scale(0)`), Escape/backdrop/× |
| Pack radio cards + live summary | Pack | Real `<input type="radio">` inside styled labels (`:has(input:focus-visible)` ring), `v-model` → summary card + deep-ink price block |
| Pack → order prefill | Pack → Wholesale | `preset` nonce prop → sets pack/flavor/buyer, focuses Name, smooth-scrolls |
| Validation with focus management | Wholesale | Blur validates only filled fields (no surprise layout shifts), submit validates all, `role="alert"` errors, first bad field focused |
| Confirmation code + mailto draft | Wholesale | `SC-26-####` reference, encoded `mailto:` subject/body, clipboard copy (API → `execCommand` fallback), live-region status |
| Halved-coconut line illustration | Sourcing | Hand-authored SVG with radial water gradient, husk ring, `<use>` droplets & sparkles |
| Timeline with real times | Sourcing | 4 columns (grid) → 2 columns → vertical hairline on phones |
| Scroll reveal | Sections | `IntersectionObserver` adds `.is-in` → opacity + `translateY(16px)` (transform/opacity only → Zero CLS) |
| Scroll-spy underline | Header nav | `IntersectionObserver` with `-42% / -52%` root margin → `aria-current` + `.is-active` |
| Header glass-on-scroll | Header | `.is-scrolled` at `scrollY > 16`: rgba ice + `backdrop-filter: blur(16px) saturate(1.3)` + hairline |
| Full-screen menu sheet | `<dialog>` | Native modal, slide-down fade 300 ms, `overscroll-behavior: contain`, link click closes then scrolls |

---

## 4. Design system tokens

### 4.1 Colour (60–30–10 — Sunlit Lagoon + Single Lime Zing)

| Role | Token | Hex | Use |
|---|---|---|---|
| 60 % surface | `--ice` | `#F7FCFF` | Page base, cards, form fields; hero top gradient |
| 60 % surface alt | — | `#E9F8FE → #D5F0FC` | Wholesale band gradient |
| 30 % brand | `--cyan` | `#00A8E8` | Primary brand cyan — hero glow pool, label base, links underline, active nav underline, check discs, focus accents |
| 30 % brand deep | `--cyan-deep` | `#0074B4` | Hover text, kicker links, small strong labels |
| 30 % brand soft | `--cyan-soft` | `#D9F3FD` | Raw flavor tint, dialog default |
| 30 % dark block | `--reef` / `--reef-deep` | `#00506B` → `#033F55` | Sourcing section gradient |
| 30 % ink surface | `--ink` | `#062433` | Text, primary buttons, pack summary card, footer |
| 10 % zing | `--lime` | `#C7F464` | Sun disc, timeline times, pack price, footer email, check icons, pack CTA, confirmation reference |
| Text | `--ink` / `--ink-soft` / `--muted` | `#062433` / `#0F3A4E` / `#3D6A83` | Headings · secondary · body-muted (≥ 4.5 : 1 on ice, white and the tinted bands) |
| On dark | `--muted-on-dark` | `#A9CFDD` | Body-muted on reef & ink (≥ 4.6 : 1) |
| Danger | `--danger` | `#B02652` | Form errors (6.5 : 1 on white) |
| Hairlines | `--hairline` / `--hairline-strong` / `--hairline-dark` | ink 10 % / 20 % · ice 14 % | Dividers, inputs, selected states |
| Flavor accents | `--card-accent` / `--card-deep` | `#00A8E8` / `#0069A3` · `#9FDB2A` / `#4E7A0F` · `#F0558C` / `#A41F53` | Card rings, taglines, 3D glow, label palettes |

> Contrast note: white text on `#00A8E8` only reaches 2.7 : 1, so the system never sets white on cyan — **Deep Ink on cyan/lime** (5.9 : 1 and 12 : 1) and **Ice on ink/reef** are used instead. The 3D label uses its own per-flavor ink (`labelInk`).

### 4.2 Type

| Role | Family | Weights | Notes |
|---|---|---|---|
| Display | **Bricolage Grotesque** (variable, `opsz` 12–96) | 600 / 700 / 800 | Wordmark, hero title (`clamp(64px, 9.2vw, 136px)`, −0.048 em), section titles (`clamp(34px, 4.6vw, 58px)`, −0.032 em), prices, timeline times, flavor names, 3D label wordmark (canvas) |
| Body | **Instrument Sans** (variable) | 400 / 500 / 600 | Copy, nav, buttons, forms, tables, captions |
| Numerals | inherited | — | `font-variant-numeric: tabular-nums` on facts chips, prices, per-can, pack summary, notes counter, timeline times, nutrition table, confirmation reference |
| Wrapping | — | — | `text-wrap: balance` on headings, `pretty` on paragraphs |

### 4.3 Radii, elevation, motion

- **Radii:** `--radius-xl 30px` cards & major panels · `--radius-lg 22px` inner cards · `--radius-md 16px` · `--radius-sm 12px` · `--radius-pill 999px` for buttons, pills, chips. Concentric: flavor card stage radius = `30 − 12 pad − 1 border = 17px`; pack option cards 22 px; dialog 28 px with 22 px inner hero panel.
- **Elevation:** layered transparent shadows only for lift (`0 26px 50px −42px rgba(6,36,51,.4)` cards, `0 40px 80px −52px` form card, dark summary `0 34px 60px −36px`), 1 px borders for inputs, dividers, selected states.
- **Motion:** `--ease-out cubic-bezier(0.22, 0.8, 0.26, 1)` and `--ease-spring cubic-bezier(0.34, 1.4, 0.5, 1)`. No `ease-in`, no `scale(0)`, open 300 ms / hover 200–420 ms, instant `:focus-visible` rings, every `:hover` wrapped in `@media (hover: hover)`, `-webkit-tap-highlight-color: transparent` on all custom controls, `prefers-reduced-motion` disables reveals, transitions, dialog/menu animations, scroll smoothness and the 3D motion.

---

## 5. Content model — everything is data

`src/data/catalog.js` is the single source of truth:

| Export | Drives |
|---|---|
| `NAV_LINKS`, `CONTACT_EMAIL` | Header, mobile sheet, footer, `mailto:` |
| `FLAVORS` (12+ fields each) | Hero switcher, 3D label canvas palettes & copy, flavor cards, SVG sleeve art, nutrition dialog, tests' expected accents |
| `FLAVOR_BY_ID` | Lookups |
| `TIMELINE` | Sourcing 4-step timeline (times, titles, text) |
| `PROMISES` | Sourcing 4 promise rows |
| `PACKS`, `PACK_BY_ID` | Pack radio cards, live summary, pack → form prefill |
| `STOCKISTS` | Stockist rows |
| `BUYER_TYPES`, `ORDER_FLAVORS`, `ORDER_PACKS` | Order form selects + confirmation labels |

Changing a price, a nutrition number, a flavor's accent or a line of copy is a one-line edit — no markup hunting. The 3D engine reads the same `FLAVORS` palette for its canvas labels and accent blends.

---

## 6. File tree

```
templates/sola-coco-splash-vue/
├── index.html                      meta, inline SVG droplet favicon, title
├── package.json                    vue 3.5 · three 0.170 · lucide-vue-next · vite 5.4
├── vite.config.js                  base './', single CSS bundle, inline assets
├── sandbox.config.json             {"template":"static"} for csb.app
├── README.md
└── src/
    ├── main.js                     font preload → mount
    ├── App.vue                     flavor state, engine bridge, dialog + preset routing, reveals
    ├── assets/fonts.css            2 self-hosted WOFF2 faces as data URIs (generated)
    ├── data/catalog.js             all copy, flavors, packs, stockists, form options
    ├── three/solacoco.js           3D engine: label canvases, can, splash, droplets, camera, loop, API
    ├── components/
    │   ├── SiteHeader.vue          fixed header, scroll-spy nav, menu trigger
    │   ├── MobileMenu.vue          full-screen <dialog> sheet
    │   ├── HeroStage.vue           canvas host + hero copy + flavor pill + SVG fallback
    │   ├── CanArt.vue              hand-built SVG sleeve illustration (cards, dialog, fallback)
    │   ├── FlavorsSection.vue      3 flavor cards + live "showing" line
    │   ├── FlavorDialog.vue        nutrition & ingredients <dialog>
    │   ├── SourcingSection.vue     grove story, coconut SVG, promises, timeline
    │   ├── PackSection.vue         pack radios + summary + stockists
    │   ├── WholesaleSection.vue    validated inquiry form + confirmation + copy email
    │   └── SiteFooter.vue          footer + back to top
    └── styles/
        ├── base.css                tokens, reset, links, buttons, reveals, reduced motion
        ├── header.css              header, nav, menu sheet
        ├── hero.css                backdrop, copy, flavor pill, landscape layout
        ├── sections.css            flavors, sourcing, pack, wholesale, footer
        └── dialogs.css             nutrition sheet, table
```

---

## 7. Five-minute cross-profession remix guide

The site is a *"beverage brand with three SKUs, a signature 3D product hero, a pack chooser, stockists and an order form"*. To repurpose it, swap one data file, the accent tokens and the label art — the 3D can/splash engine and forms stay untouched.

| Become… | Keep | Swap in `catalog.js` | Swap visuals / tokens | 3D stage tweak |
|---|---|---|---|---|
| **Specialty coffee roastery** | 3 flavors → 3 roasts; pack selector; stockists; wholesale form | Flavors → *House Filter*, *Single-Origin Ethiopia*, *Decaf*; nutrition → brew guide rows (dose, water, time, yield); packs → 250 g / 500 g / 1 kg | Cyan → roast amber `#C36A2D` / cream ink `#2A1A0F`; card tints → warm oat, cherry, sage | Labels → bag artwork (same canvas function); ribbon accent → `#C36A2D` |
| **Sparkling botanical water** | Hero, cards, dialog, stockists | Flavors → *Cucumber Mint*, *Yuzu Peel*, *Elderflower*; facts → minerals | Lime zing kept; card tints lighten | Ribbons → pure-white glass (`opacity 0.5`, accent `#7FD1C8`) |
| **Craft soda / kombucha** | Everything | Flavors → 3 brews; nutrition table → sugar/kombucha cultures; wholesale copy → kegs & cases | Accent `#FF6B4A` coral; ink `#1D1B2A` | Raise droplet count (`DROPLETS = 120`), crown height `0.8` |
| **Perfume / fragrance house** | Sourcing + dialog narrative | Flavors → 3 eaux de parfum; nutrition table → notes pyramid rows (top/heart/base); packs → 30 / 50 / 100 ml | Palette → blush `#F7C9D4` + deep plum `#3A2338`; hero backdrop → soft dusk gradient | Can → bottle silhouette (edit lathe profile), ribbons → silk veils, droplets → mist |
| **Skincare serum** | Dialog, sourcing, wholesale | Flavors → 3 serums; nutrition table → INCI list + % actives; packs → 30 / 50 / duo | Palette → clinical mint `#9FD9C7` + ink `#0E2B27` | Glass material → thicker opacity; ribbons → gel swatches |
| **Peptide / protein drink** | Pack + wholesale focus | Flavors → 3 macros; facts → protein/sugar/kcal; nutrition rows → amino profile | Palette → electric blue `#00A8E8` + lime kept | Add a second label band (`drawLabel`) with macro callouts |

Checklist when remixing: ① `catalog.js` copy, numbers and palettes ② `--cyan / --cyan-deep / --lime / --ink / --reef` in `base.css` + `hero.css` gradient stops ③ `drawLabel()` wordmark + `ACcent` calls in `solacoco.js` (they read `FLAVORS[i].accent`) ④ `index.html` title / description / favicon ⑤ the `CanArt.vue` sleeve wordmark & palette bindings ⑥ re-run `solacoco-verify/verify.mjs` and update the expected accents in `ACCENTS`.

---

## 8. Accessibility notes

- Single `<h1>` (*Sola Coco*); four section `<h2>`s (Flavors, Sourcing, Pack, Wholesale); cards/steps `<h3>`; dialog and promise/sub-heads `<h4>`. Every `<section>` has `aria-labelledby` pointing at its heading.
- Canvas: `role="img"` with a descriptive `aria-label` (the flavor buttons carry the interaction copy). WebGL failure falls back to the labelled SVG sleeve + note.
- Flavor pill buttons use `aria-pressed`; flavor card stage buttons use `aria-pressed` + state-aware `aria-label`; pack options are real radios inside labels with `:has(input:focus-visible)` focus rings; the live "Showing" line is `aria-live="polite"`.
- `<dialog>` elements use `showModal()` (focus trap + inert background), `overscroll-behavior: contain` on the dialog and its inner scroller, and restore focus on close; Escape, backdrop click and the 44 px × button all close. Page scroll is locked with `html.modal-open` / `html.menu-open`.
- Form: every field has a `<label for>`; errors are `role="alert"` with `aria-invalid` + `aria-describedby`; submit focuses the first invalid field; the confirmation heading receives focus (`tabindex="-1"`); copy feedback and the notes counter are live.
- Touch targets: every button, link, pill, radio card and input is ≥ 44 px (48 px for buttons and inputs); `-webkit-tap-highlight-color: transparent` on custom controls.
- Focus: global `:focus-visible` ring (2.5 px `--cyan-deep`, lime on dark sections), never tweened.
- Motion: full `prefers-reduced-motion` path in CSS and in the 3D engine (static frame, no spin/parallax/scroll transforms, no dialog/menu animations, instant scroll).
- Reduced-motion & keyboard flows are exercised by the verification harness on every run.

---

## 9. Performance

- **Zero network assets at runtime:** no images, no fonts from a CDN, no models or HDRIs. Two text files + index.html (+ one tiny `sandbox.config.json`).
- **Textures are generated once at boot:** three 2048 × 800 canvases (~6.5 MB VRAM each), three small radial-gradient canvases (256 px). The label texture is swapped, never re-created.
- **GPU budget:** 1 lathe (112 × 18), 1 label cylinder (128 seg), 1 torus, 1 circle, 1 extrude, 1 rivet, 5 ribbons (3 × ~170 verts), 1 crown (133 × 11), 3 instanced meshes (84 + 92 + 30), 3 planes → ~20 draw calls. No shadow maps, no post-processing, no transmission passes.
- **Adaptive rendering:** DPR capped at 2 (1 on software GL); ambient motion and idle redraws are skipped on software GL; the loop pauses off-screen and in hidden tabs.
- **Zero CLS:** all media boxes use `aspect-ratio` (canvas fills a fixed `100svh` hero; sleeve art has a 200 × 344 viewBox and fixed aspect stage), fonts are awaited before mount, reveals animate transform/opacity only. Measured CLS: 0.006 (desktop load) and 0.000 on every other profile and after full scroll.
- **Bundle:** 653 KB JS (183 KB gzip) + 179 KB CSS (117 KB gzip) — the CSS carries both inlined WOFF2 faces.

---

## 10. Run, build, deploy

```bash
cd templates/sola-coco-splash-vue
npm install
npm run dev        # local dev server
npm run build      # → dist/ (index.html + assets/style-*.css + assets/index-*.js)
npm run preview
```

**Deploy (static `csb.app`, text-only Define API):** `solacoco-verify/deploy.py` walks `dist/`, rejects binary/null-byte files, adds `sandbox.config.json` = `{"template":"static"}`, POSTs `{files}` to `https://codesandbox.io/api/v1/sandboxes/define?json=1` and writes `solacoco-verify/deploy.json`. Current sandbox: `xz2rrh` → https://xz2rrh.csb.app/ · editor https://codesandbox.io/s/xz2rrh.

**Fonts:** `solacoco-verify/build_fonts.py` fetches the Google Fonts CSS for Bricolage Grotesque (opsz 12–96, wght 600–800) and Instrument Sans (wght 400–600), keeps the latin subset, inlines each WOFF2 as a data URI into `src/assets/fonts.css`.

---

## 11. Verification

Harness: `solacoco-verify/verify.mjs` (Playwright, headless Chromium `chromium_headless_shell-1148`, SwiftShader). Runner: `solacoco-verify/run.sh` (threaded local static server on `:8999` + Chromium libs env).

```bash
cd solacoco-verify
VP=desktop  ./run.sh verify.mjs                       # local dist
LIVE=1 BASE=https://xz2rrh.csb.app VP=mobile ./run.sh verify.mjs   # live csb.app
BASE=https://xz2rrh.csb.app ./run.sh deliver-shots.mjs            # delivery screenshots
```

| Profile | Viewport | Local dist | Live csb.app | CLS | Doc height |
|---|---|---|---|---|---|
| desktop | 1440 × 900 | **124 / 124** | **124 / 124** | 0.006 | 6,197 px |
| mobile | 390 × 844 (touch) | **118 / 118** | **118 / 118** | 0.000 | 9,315 px |
| landscape | 844 × 390 (touch) | **118 / 118** | **118 / 118** | 0.000 | 7,514 px |
| reduced | 1440 × 900 (`prefers-reduced-motion`) | **123 / 123** | **123 / 123** | 0.000 | 6,197 px |
| **Total** | | **483 / 483** | **483 / 483** | | |

What each run asserts (stored as JSON in `solacoco-verify/verify-{local|live}-{profile}.json`):

- **Boot & copy:** single `<h1> Sola Coco`, hero line exact, cue → `#flavors`, hero has only the cue link + 3 flavor buttons (default Raw pressed), section order `top → flavors → sourcing → pack → wholesale`, 0 `<img>` elements, fonts loaded & applied, CLS < 0.02, 0 px overflow at top/mid/bottom, no fake telemetry, no arrow spam, no ALL-CAPS eyebrows, no middle-dot chains (SVG sleeve typography excluded).
- **3D hero:** WebGL ready, canvas full-bleed, inventory = 5 ribbons · 92 droplets · 30 sparkles, 3 distinct label hashes; default accent `#00a8e8` + `--glow`; switching to Lime Twist settles with `labelHash` = lime, accent within tolerance of `#9fdb2a`, `aria-pressed` + `--glow` synced, ≥ 1 full turntable spin (`spinTurns ≥ 0.98`), label version bumps; Hibiscus Chill → `#f0558c`; back to Raw → `#00a8e8`. Pointer moves the camera and tilts the can (desktop). Scroll 42 % into the hero drives `scroll > 0.3`, `splashScale > 1.06` and a yaw shift > 0.25 rad. Normal loop ticks; on SwiftShader idle redraws stop while loops continue. Reduced motion: frames stop while idle, a flavor switch renders once with an exact snapped accent and zero spin, pointer is inert, then frames stop again.
- **Scroll:** mouse wheel 420 px then 900 px carries the page past the hero (no scroll-trap), header toggles `.is-scrolled`, tall page (6,197 px), cue reaches Flavors.
- **Flavors + dialog:** 3 cards with names, facts (`330 ml`, kcal, potassium), sleeve labels; card 2 click → page-wide Lime Twist (live line, single "Showing" badge, hero pill pressed), hero 3D catches up on scroll-back; Hibiscus dialog: title, 10 nutrition rows × 3 columns, `overscroll-behavior: contain` (dialog + inner), body scroll lock, within viewport; Escape closes and unlocks; backdrop closes Raw; × closes Lime; CTA on Raw closes, switches flavor to Raw, scrolls to `#wholesale`, pre-fills `four` / `raw` / `home`, focuses Name.
- **Sourcing:** heading, 2 story paragraphs, coconut SVG + caption, 4 timeline times `05:40, 08:15, 09:05, 10:30` with titles, 4 promises, gradient block.
- **Pack & stockists:** 3 options with `$14/$38/$69` and `$3.50/$3.17/$2.88` per can, default Twelve selected (`$38 · 12 cans`), tabular numerals, choose Four → `$14` + `$4, chilled`, choose Case → `$69` + `Free, chilled`, CTA pre-fills `case` / current flavor / `home` and scrolls; 5 stockist rows (Drift Pantry, Mumbai … Aloe & Oak).
- **Form:** every field labelled; empty submit → 2 `role="alert"` errors + `aria-invalid`, focus on Name; bad email → "doesn't look right"; notes counter `46 / 500`; errors clear on fix; valid submit → confirmation with `/^SC-26-\d{4}$/`, summary (name, Home order, Raw, Case of 24, email, notes), focus on confirmation title; `mailto:` draft decodes to `mailto:orders@solacoco.example?subject=…` with reference, pack and name; Copy email → button "Copied", status line, clipboard contains the draft; reset → blank form, errors cleared, focus Name.
- **Footer / nav / menu:** footer links, mailto, disclaimer, every anchor target exists, Back to top lands at the top, desktop nav visible + scroll-spy on Sourcing and Wholesale; on narrow profiles: Menu button visible, `<dialog>` opens full-screen with 4 links, `overscroll-behavior: contain`, Escape closes + unlocks, link 3 closes and scrolls to Pack, × closes.
- **Craft & a11y:** all visible interactive controls ≥ 44 px tall, transparent tap highlight on button + canvas, canvas `role="img"` + label, every button named, meaningful SVGs labelled (decorative ones `aria-hidden`), `lang="en"`, 1 h1 / 4 h2, `text-wrap: balance/pretty`, stage `aspect-ratio`; CSSOM audit: `:hover` rules only inside `@media (hover: hover)`, 0 `ease-in`, 0 `scale(0)`, ≥ 3 reduced-motion blocks; Hover-Delta on flavor stage, flavor "more" link, pack option, primary button, nav link and wordmark (pointer profiles).
- **Network:** 0 external requests, 0 Google Fonts requests (the live run ignores only the Inter stylesheet that csb.app's own host chrome injects), 0 app console errors.

**Engineering notes from verification:**

1. *Software-GL pacing* — SwiftShader paints 1440 × 900 in ~0.4–0.6 s per frame, so a 0.05 s `dt` clamp made the accent blend and spin take dozens of seconds. The clamp widens to 0.4 s on software GL; the live flavour swap now settles within a few frames and the tests wait on engine state, not on wall-clock sleeps.
2. *Blur-validation layout nudge* — validating an empty field on blur inserted a 24 px error line while a pointer was pressing the footer's Back-to-top link, shifting the link out from under the mouse-up (the click landed on the footer div, no navigation). Blur now validates only filled fields (or after a submit), fixing both the click and the surprise error.
3. *Label saturation under ACES* — the first lighting pass over-exposed the label into pale cyan; lights/clearcoat/env intensity on the label material were lowered while the aluminum and ribbons kept their highlights, so the label reads as the true `#00A8E8` canvas art.
4. *Label pill fitting* — long flavor names ("NO. 3 HIBISCUS CHILL") overflowed the SVG pill; the pill width is computed from name length and the text is fitted with `textLength` + `lengthAdjust="spacingAndGlyphs"`.

---

## 12. Dense typo-tolerant keyword & search index

**Primary keywords:** sola coco · Sola Coco · coconut water · coconut water website · coconut water brand · coconut water template · green coconut water · cold-pressed coconut water · cold pressed · cold-press · tender coconut · tender coconut water · coconut drink · coconut beverage · canned coconut water · coconut water can · slim can · tall can · 330 ml can · beverage brand · beverage website · drink brand · drinks website · canned drink · soft drink brand · juice brand · cold-pressed juice · raw juice · fruit drink · flavored water · lime coconut water · lime twist · hibiscus drink · hibiscus tea · hibiscus chill · hibiscus coconut water · no added sugar · zero concentrate · never from concentrate · electrolyte drink · potassium drink · hydration · natural hydration · single origin · grove · Konkan coast · Veppal Grove · product showcase · product hero · product hero 3D · 3D product · 3D can · 3d can model · 3D beverage · webgl beverage · webgl can · three.js can · three.js product hero · three.js r170 · procedural 3D · procedural can · canvas label · canvas texture label · live label swap · flavor switcher · product configurator · 3D configurator · splash · liquid splash · splash hero · water splash · electric cyan · cyan splash · lagoon cyan · turquoise · turquoise drink site · aqua · ice white · sunlit lime · citrus zing · bright beverage palette · summer drink · summer 2026 · fizz · condensation · droplets · splash ribbons · glass splash · motion hero · scroll-driven 3D · turntable spin · packing selector · 4-pack · 12-pack · case of 24 · stockists · where to buy · store finder · wholesale · sample pack · order inquiry · mailto draft · copy email · confirmation code · nutrition facts · ingredients · nutrition dialog · dialog · vue 3 · vue 3 template · vue3 · vite · vite 5 · Vue SFC · composition api · lucide icons · lucide-vue-next · zero dependency assets · self-hosted fonts · bricolage grotesque · instrument sans · single page site · one pager · responsive · mobile-first · no AI slop · unslop · anti-slop · Awwwards style · Site of the Day style · MotionSites · MotionSites Coconut Water · Coconut Water template · KOKO style alternative · bright turquoise drink site · can as it scrolls.

**Common misspellings & variants:** cocount water · coconu water · cocnut water · coconat water · coconut warer · coconut watter · coconut wtaer · coco water · coco water brand · cocnut · coco nut water · coconut watre · coconut warter · coconut-water · coconutwater · sodacoco · solacoco · sola coco · sola-coco · solacocoo · solla coco · sola koko · solacoko · solacco · solacoco splash · solacoc · soloco · beverage webseite · beverge · bevrage · drinke · drinks websiet · bevarage brand · canned drink website · 3d prodct · 3d product hero · threejs can · three.js cn · 3d cn · webgl can · 3d beverage hero · splash hero section · liqud splash · electirc cyan · electric syan · turquise · turqiouse · cyan splash hero · bricolage grotesk · bricolge · insturment sans · vue3 template · vue js template · vuetify? (no — plain Vue 3) · typescript? (no — plain JS) · react coconut water template (not React — Vue 3) · next.js drink template (not Next — Vue 3 + Vite) · tailwind? (no — hand-written CSS tokens) · gsap? (no — custom rAF + CSS) · three.js r160? (r170) · blender model? (no — fully procedural) · glb? (no) · hdr photo? (no — PMREM studio).

**Search queries this template should answer:** *"coconut water brand website template"*, *"3D beverage product hero webgl"*, *"coconut water 3D can website"*, *"cold pressed juice one page site with flavors and stockists"*, *"drink splash hero electric cyan"*, *"vue 3 three.js product configurator template"*, *"MotionSites Coconut Water alternative"*, *"beverage wholesale inquiry form template"*, *"nutrition dialog drinks site"*, *"sola coco"*, *"bright turquoise drink site that turns into a can as you scroll"*, *"sunlit turquoise beverage landing page 3D can"*, *"no AI slop beverage website"*.

**Explicitly NOT:** React · Next.js · Astro · Svelte · Tailwind · GSAP · Shopify · checkout/payment · photo-cutout hero · background-photo + 6-plate grid · real company · real stockists · real nutrition claims.

---

## 13. Credits & licences

- **Fonts:** Bricolage Grotesque © Mathieu Triay (SIL OFL 1.1) · Instrument Sans © Rodrigo Fuenzalida (SIL OFL 1.1) — self-hosted as latin-subset WOFF2 in `src/assets/fonts.css` (generated by `solacoco-verify/build_fonts.py`).
- **Icons:** Lucide (`lucide-vue-next`, ISC).
- **3D:** Three.js r170 (MIT). All geometry, label art, materials, lighting, ribbons, crown, droplets and sparkles are original procedural code written for this template — no models, textures, HDRIs or third-party scenes.
- **Copy, brand, illustrations (SVG sleeve, coconut, favicon), code:** original to this template. Sola Coco, Veppal Grove, the flavors, prices, nutrition values and stockists are fictional demo content.
