# 🍕 Forno Nove — Wood-Fired Neapolitan Pizzeria & Catering Studio · Interactive 3D Pizza Builder (React 18 + Vite 5.4 + Three.js)

**Forno Nove** is a subject-native **Business / Restaurant portfolio template** with a real
**Three.js 3D pizza stage** and a live **Build-Your-Own-Pizza configurator**. Instead of a
background photo with a cutout and a six-plate grid, the pie itself is the interface: the hero
is a rotating, drag-to-spin Margherita on a volcanic stone slab with rising embers, and the
builder lets visitors click any of **seven toppings** and watch each one **drop onto the pie with
a real bounce**, flip the crust between **Classic Leopard** and **Extra Char**, spin it, and watch
the price and bake time update before sending the exact build into a native `<dialog>` reservation
flow. Around it: an oven-temperature preloader (`20°C → 485°C` + split-shutter reveal), a floating
dynamic pill navbar with magnetic links and a live *Oven Lit · Open Till 23:00* status, a custom
magnetic dot + ring cursor, a velocity-skew kinetic ingredient marquee, interactive menu tabs with
a floating photo-preview card, private-events catering tiers, clip-path curtain photo reveals for
the chef story, a zero-shift stacked review slider, and a clean two-line footer.

> **Hook:** Fire, flour & ninety seconds — *spin the pie, then build your own.*
> Every topping drops in live 3D, the crust chars on command, and the price follows every click.

| | |
|---|---|
| **Live preview** | **https://8chy88.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/8chy88 |
| **Sandbox ID** | `8chy88` — create-only static sandbox, **4 files / 877,265 chars** (`index.html`, `assets/index-C59FH9bG.js`, `assets/style-dIVUr-6m.css`, `sandbox.config.json`) |
| **Stack** | React 18.3.1 · ReactDOM 18.3.1 · **Three.js r170** · Vite 5.4.21 · @vitejs/plugin-react 4.7.0 · hand-written CSS (5 source files, ~2,930 lines) · three self-hosted WOFF2 families inlined as data URIs |
| **Source folder** | `templates/forno-nove-pizza-react/` |
| **Build** | `npm install && npm run build` → `dist/` (2 JS/CSS bundles; `base: './'` for any static host or CodeSandbox) |
| **Verification harness** | `forno-verify/` — `verify.mjs`, `deploy.py`, `deliver-shots.mjs`, `run.sh`, `run-one.sh`, JSON reports `verify-local-*.json` + `verify-live-*.json`, screenshots in `shots/` |
| **Local checks** | **362 / 362 PASS** — `1440×900` (101), `390×844` (85), `844×390` (84), `prefers-reduced-motion` (92) · **0 failed · 0 app errors · 0 px overflow · CLS 0.000** |
| **Live checks** | **362 / 362 PASS** on **https://8chy88.csb.app/** — same four profiles, same gates (builder drops, char swap, drag-spin, menu tabs + preview, catering dialog, reservation validation + confirmation, reduced motion) |
| **Delivery screenshots** | `downloads/forno-nove-pizza-live.png` (1440×900, live hero) · `downloads/forno-nove-pizza-builder.png` (1440×1010, live builder with all 7 toppings → Custom Nove · $41 · 123s) |
| **Archive** | **No `.zip` produced** (per brief). `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` was not touched. |

---

## 1. Brief → delivery map

| Brief line | Delivered |
|---|---|
| **No “bg photo + rembg cutout + 6-plate grid”** | Zero cutout hero, zero six-plate grid. Hero = procedural Three.js pizza on a stone slab + oversized Bodoni wordmark; menu = editorial list rows with a cursor-chasing floating preview |
| **Hero: real interactive Three.js 3D rotating Neapolitan pizza on a wood-fired stone stage** | `createPizzaStage()` hero scene: hand-wobbled torus cornicione, sauce & dough canvas textures, melted fior di latte pools, basil leaves, parmigiano shavings, volcanic stone slab, glowing ember ring, 110 additive embers, flickering ember point-lights, auto-turntable, drag with inertia, pointer parallax |
| **Configurator: 7 named toppings that animate/drop onto the pie** | San Marzano DOP · Fior di Latte · Burrata · Calabrian Nduja · Charred Basil · Black Truffle Honey · Aged Parmigiano — every click drops clustered meshes from above with `easeOutBounce` physics; removing lifts them off |
| **Live crust char toggle (Classic Leopard / Extra Char)** | Two canvas crust textures generated from the same seed so char deepens in place; swaps `map` + `bumpMap` on the rim, and boosts the ember ring glow |
| **Live price, bake time, “Order / Reserve This Pie”** | Base **$12** (dough + fire) + per-topping price; bake **90s** at 485°C + per-topping seconds; button opens the reservation `<dialog>` pre-filled with pie name, toppings, char, bake time and price |
| **Preloader: 20°C → 485°C counter + split-shutter reveal (~0.7s), skipped under reduced motion** | Fixed 3-digit counter cells (zero re-centering), ember progress bar, two 50.5 % shutters sliding apart in 0.7 s; component renders `null` under `prefers-reduced-motion: reduce` |
| **Floating Dynamic Pill Navbar, magnetic links, live “Oven Lit · Open Till 23:00”** | Blurred floating pill, 5 magnetic links (0.28 strength), pulsing **basil** status dot, ember Reserve pill, full-screen mobile menu with staggered links, status and phone |
| **Custom magnetic dot + ring cursor (desktop)** | 8 px ember dot (instant) + 40 px ring (0.16 lerp), expands 1.55× over interactive elements, 0.7× over fields, hidden on touch and under reduced motion |
| **Velocity-skew kinetic ingredient marquee** | Ember band, 18 doubled items, 78 px/s base up to ~598 px/s with scroll velocity, skew ±9° from scroll speed, static under reduced motion |
| **Clip-path curtain photo reveals for kitchen/oven story** | 3 Pexels photographs behind `inset(0 100% 0 0) → inset(0)` curtains (1.05 s, `cubic-bezier(.77,0,.18,1)`) + inner photo scale 1.05→1 + delayed captions |
| **Interactive menu tabs — Wood-Fired Pies / Natural Wines / Private Catering (not a 6-plate grid)** | Cream “paper menu” section: 3 ARIA tabs with arrow/Home/End keyboard navigation, editorial rows, floating tilted preview card that follows the cursor (hidden on coarse pointers; mobile gets 64 px inline thumbs) |
| **Usable business sections** | Live builder · Menu & Pricing · Private Events & Catering tiers (3) · Chef Story & Sourcing · Guest Reviews · Table & Catering Reservation `<dialog>` · clean 2-line footer |
| **Palette** | Deep Charcoal Slate `#0C0B0A` · Ember Terracotta-Orange `#EA580C` · Basil Emerald `#16A34A` · Crisp Cream-White `#FAFAF9` |
| **Self-hosted WOFF2, zero Google Fonts CDN** | Bodoni Moda (variable 600–900) + Familjen Grotesk (variable 400–700) + IBM Plex Mono (400/500), Latin WOFF2 inlined as data URIs (`src/fonts.css`, 127 KB); 0 CDN font requests verified |
| **Deploy / verify / screenshots / README** | CodeSandbox static Define API (`8chy88`), 362/362 local + 362/362 live Playwright checks across 4 profiles, two delivery PNGs in `downloads/`, this README |

---

## 2. Page anatomy (single page, anchor-scrolled)

| # | Section | Anchor | What lives there |
|---|---|---|---|
| — | **Preloader** | overlay | “Preheating the stone — Forno Nove”, `20 → 485°C` counter, ember progress bar, 20°/185°/350°/485° scale, split-shutter exit |
| 1 | **Hero** — oversized top-band wordmark + 3D stage + editorial bar | `#home` | `FORNO` (cream) `NOVE` (ember) Bodoni wordmark; live 3D Margherita (sanmarzano · fior di latte · basil · parmigiano) on stone; “Drag the pie to spin it” + `485°C · Margherita Nove · 105s`; tagline, sub-copy, primary CTA *Build your own pie*, secondary *Reserve a table*, 3 stats (485°C / 72h / 90s) |
| 2 | **Kinetic marquee** | — | Ember band: San Marzano DOP ✦ Fior di Latte ✦ Burrata ✦ Calabrian Nduja ✦ Charred Basil ✦ Black Truffle Honey ✦ Aged Parmigiano ✦ 485°C Stone Hearth ✦ 72-Hour Dough (doubled, velocity-skew) |
| 3 | **Build-your-own 3D configurator** | `#build` | Stage card with 3D canvas + pie-name chip + readout bar (`Your build $`, `Bake at 485°C`, *Order / Reserve This Pie*); panel with 4 signature presets, Classic Leopard / Extra Char toggle, 7 topping buttons, base-price note, *Clear the pie* |
| 4 | **Menu & Pricing** (light paper section) | `#menu` | Tabs: Wood-Fired Pies (6) · Natural Wines (5) · Private Catering (4). Hovering a row lifts an ember inset bar, recolours name & price, and shows a 220 px tilted photo preview with caption; mobile rows show 64 px thumbs |
| 5 | **Private Events & Catering** | `#catering` | Three tier cards — **Il Cortile** (up to 20, from $1,450) · **La Festa** (up to 50, from $3,200, *Most booked*) · **La Nove** (up to 70, from $6,800) — photo zoom + lift on hover, *Plan this event* prefills the dialog |
| 6 | **Chef Story & Sourcing** | `#story` | 12-col editorial collage: chef photo (span 7), story + 5-item sourcing list (span 5), oven-fire photo (span 5, offset 2), San Marzano still-life (span 3), 72h / 485°C / 90s stat rail (span 2); all photos behind clip-path curtains |
| 7 | **Guest Reviews** (light paper section) | `#reviews` | 4 quotes stacked in one CSS grid cell (height reserved for the longest → no layout shift), 5-star row, avatar monogram, arrows + 4 pill dots, 7 s auto-advance (paused on hover, off under reduced motion) |
| 8 | **Closing CTA** | — | “Bring your people. We’ll bring the fire.” + *Reserve a table* / *Plan a catering event* |
| 9 | **Footer** | — | **Exactly two lines**: brand · 5 nav links · address + phone / © 2026 · hours · “Oven lit at noon” |
| — | **Reservation `<dialog>`** | native | Modes: table / “Reserve this pie” / catering. Name, Email, Experience, Date (min = today), Time (17:00–22:00), Guests (1–8, 9–20, 20+), Notes; pie or tier summary block; native validation; confirmation with `FN-####` reference |

---

## 3. The 3D pizza stage — technical anatomy (`src/lib/pizzaStage.js`, 1,065 lines)

`createPizzaStage(canvas, opts)` is a single factory shared by **two WebGL canvases** on the page:

| | Hero (`mode: 'hero'`) | Builder (`mode: 'builder'`) |
|---|---|---|
| Camera | low cinematic 3/4: base `(0, 2.1, 4.35)` → target `(0, -0.3, 0)`, FOV 30° | higher 3/4: base `(0, 3.9, 4.35)` → target `(0, -0.5, 0)`, FOV 34° |
| Auto-rotate | 0.16 rad/s | 0.08 rad/s (slower, easier to inspect) |
| Signature state | Margherita (`sanmarzano, fiordilatte, basil, parmigiano`) | Margherita preset (`sanmarzano, fiordilatte, basil`) — editable |
| Extras | Pointer parallax (`camera ±0.52 / ∓0.26`), drag inertia | `setTopping(id, on)` with `easeOutBounce` drop + lift-off removal, `setChar()` |

**Everything is generated in code — zero 3D asset downloads:**

- **Procedural canvas textures** (seeded `mulberry32` so renders are deterministic)
  - `crustTexture('classic' | 'extra')` — 1024×256 gradient + flour clouds + 54 / 118 wrapped leopard blisters (same seed, so Extra Char darkens in place) + char speckles; `wrapS = RepeatWrapping`.
  - `doughTexture()` — flour dust, hand-press dimples, baked outer ring.
  - `sauceTexture()` — irregular San Marzano pool edge, mottled deep/light reds, skins, oil highlights.
  - `cheeseTexture()`, `ndujaTexture()` (chili flecks), `leafTexture()` (midrib, side veins, charred tip).
  - `stoneTexture()` — speckled volcanic slab with a warm hearth tint; `shadowTexture()` — fake contact shadow; `emberTexture()` — soft additive glow.
- **Geometry**
  - **Crust rim**: `TorusGeometry(1.125, 0.235, 26, 128)` rotated flat, Y-squashed 0.62×, then every vertex displaced by angular harmonics (3/7/11-lobe stretch, 4/9-lobe height wobble) and re-normalled → a hand-stretched cornicione rather than a perfect ring.
  - **Dough base**: `CylinderGeometry(1.13, 1.10, 0.05, 72)` so the pie has real edge thickness from the low hero angle.
  - **Toppings**: clusters of `SphereGeometry` blobs (fior di latte 16 pools / 4 drop clusters, nduja 12 dollops / 3 clusters, burrata 4 torn dollops), shaped basil leaves (`ShapeGeometry` + normalized UVs, 7 leaves / 3 clusters), truffle-honey drizzle as two `TubeGeometry` Catmull-Rom threads + 8 truffle flakes, parmigiano as 16 irregular thin shards / 3 clusters, tomato chunks merged with `BufferGeometryUtils.mergeGeometries`. Each topping group is invisible until selected.
- **Drop physics**: activating a topping reveals its clusters above the pie (`y = +2.7`) and runs `1 - easeOutBounce(t)` from `t = 0…1` over 0.54 s with per-cluster delays (0, 0.09, 0.18 s) → a real fall, impact and double bounce; removal lifts clusters 0.9 units while easing cubically out over 0.22 s.
- **Char toggle**: `setChar('extra')` swaps the rim material `map`/`bumpMap` to the heavier blister texture and raises the ember ring emissive from 2.2 to 3.1.
- **Atmosphere**: hemisphere light (warm sky / ember ground), warm key directional, cool-cream fill, two flickering ember `PointLight`s behind the slate, glowing `TorusGeometry` ember ring at the slab base, 110 `Points` embers with per-particle angle, radius, speed, wobble and HSL colour, `ACESFilmicToneMapping` @ exposure 1.08.
- **Interaction**: pointer-down on canvas → horizontal drag spins `pizzaGroup.rotation.y` (0.0088 rad/px) with inertia decay `e^(-4.2·dt)`; `touch-action: pan-y` keeps vertical page scrolling natural on touch; hero adds pointer-driven camera parallax.
- **Performance & resilience**: DPR capped at 1.75, `ResizeObserver` drives size + camera fit (`fitW 4.3 hero / 4.25 builder`, so the stone always fits narrow portrait canvases), `IntersectionObserver` pauses rendering off-screen while **still advancing topping state** so animations never freeze mid-drop, and `dispose()` releases every geometry, material, texture, observer and the WebGL context on unmount.
- **Reduced motion**: no auto-rotate, static embers, no parallax, toppings appear instantly (`setTopping` forces instant), char swap remains immediate.
- **Test hooks (data attributes on `<canvas>`)**: `data-scene`, `data-ready`, `data-canvas-toppings`, `data-canvas-char`, `data-canvas-drops`, `data-canvas-animating`, `data-canvas-rot`. *(Named `canvas-*` so they never collide with UI `data-char` controls.)*

---

## 4. Builder logic, pricing & presets

`src/data/site.js` is the single source of truth for toppings, presets, menu, tiers, story and reviews.

| Topping | Origin (copy) | Price | Bake secs | 3D element |
|---|---|---|---|---|
| San Marzano DOP | Sarno valley, Campania | +$3 | +4 s | Wobbly sauce disc + 12 tomato chunks |
| Fior di Latte | Agerola, Campania | +$4 | +6 s | 16 melted pools, 4 drop clusters |
| Burrata | Andria, Puglia | +$6 | +0 s (post-bake) | 4 torn white dollops |
| Calabrian Nduja | Spilinga, Calabria | +$5 | +12 s | 12 fiery dollops with chili flecks |
| Charred Basil | Our window boxes | +$2 | +3 s | 7 veined leaves with charred tips |
| Black Truffle Honey | Umbria | +$6 | +0 s (post-bake) | 2 glossy ribbon threads + truffle flakes |
| Aged Parmigiano | Reggio Emilia, 24 months | +$3 | +8 s | 16 pale shards |

**Formula:** `price = $12 + Σ topping.price` · `bake = 90 s + Σ topping.seconds` at 485°C.

| Preset | Toppings | Price | Bake |
|---|---|---|---|
| **Margherita Nove** *(default)* | San Marzano · Fior di Latte · Charred Basil | **$21** | 103 s |
| **Diavola Calabrese** | San Marzano · Fior di Latte · Calabrian Nduja | **$24** | 112 s |
| **Bianca Tartufo** | Fior di Latte · Burrata · Black Truffle Honey · Aged Parmigiano | **$31** | 104 s |
| **Nduja e Miele** | San Marzano · Calabrian Nduja · Black Truffle Honey | **$26** | 106 s |
| *Custom* | any other combination | live | live |
| *Plain Dough* (Clear) | none | **$12** | 90 s |

All 7 toppings on the pie → **Custom Nove · $41 · 123 s** (the live delivery screenshot).
*Order / Reserve This Pie* passes `{ name, toppings[], price, seconds, char }` into the dialog’s
“Your build” summary and the confirmation receipt.

---

## 5. Palette, type & effects tokens

| Token | Hex | Role |
|---|---|---|
| `--ink` | `#0C0B0A` | Deep Charcoal Slate — 60 % of the page (hero, builder, catering, story, closing, footer) |
| `--cream` | `#FAFAF9` | Crisp Cream-White — type on dark and the “paper menu” & reviews sections (~30 %) |
| `--ember` | `#EA580C` | Ember Terracotta-Orange — 10 % punch: CTAs, marquee band, active states, focus rings |
| `--basil` | `#16A34A` | Basil Emerald — live “Oven Lit” status dot, success mark |
| `--ember-hot` / `--ember-deep` | `#FF7A2F` / `#C2410C` | Hover states on dark / accessible ember text on cream |
| `--ink-2` / `--ink-3` | `#141110` / `#1B1816` | Elevated dark surfaces & hover fills |
| `--cream-dim` / `--muted` / `--muted-2` | `#D6D3D1` / `#A8A29E` / `#78716C` | Body on dark / labels / metadata |

**Harmony:** split-complementary (ember orange ↔ basil green, rounded by crisp cream on charcoal).
**Contrast discipline:** ember buttons use ink text (5.5:1) rather than cream (3.5:1); section-title
ember on cream uses `--ember-deep`; body copy is `--cream-dim` on `--ink`.

**Typography (self-hosted, OFL 1.1, Latin WOFF2 data URIs in `src/fonts.css`):**

- **Bodoni Moda** (600–900) — Italian didone display: `FORNO NOVE`, section titles, taglines, prices, ratings numbers, quote text.
- **Familjen Grotesk** (400–700) — UI, body copy, buttons, forms.
- **IBM Plex Mono** (400/500) — kickers, readout labels, captions, metadata, preloader scale.

`src/main.jsx` awaits `document.fonts.load(...)` for the faces before mounting React, so the didone
display type never swaps in after layout (**CLS = 0.000** across every verified profile).

**Effects quick-reference:**

| Effect | Implementation notes |
|---|---|
| Preloader | `20 → 485°C` over 0.86 s starting on the first painted rAF; 3 fixed-width digit cells (`0.62em` each) so digits never move; ember bar `scaleX`; two shutters translate ±101 % in 0.7 s; unmounts; skipped entirely under reduced motion |
| Navbar | Fixed `z-index: 900`; pill `min(1160px, 100%)`, glass blur, border brightens on scroll (no height jump); `.magnetic` links lean `0.22–0.28 ×` pointer offset, spring back in 0.3 s; reduced motion disables lean; mobile burger → full-screen menu (`role="dialog"`, focus `preventScroll`, scroll-lock, Escape, link closes, staggered `.mobile-link`) |
| Cursor | Only when `(pointer: fine)` and not reduced motion; `html.has-cursor` hides native cursor; dot follows raw pointer, ring lerps 0.16/frame; `.is-hover` 1.55× ember ring, `.is-text` 0.7×, `.is-down` 0.82× |
| Marquee | rAF loop: base 78 px/s + scroll-velocity boost up to ~598 px/s, skew `clamp(scrollVel × 0.09, ±9°)`, seamless wrap at half `scrollWidth`; static under reduced motion |
| Story curtains | `.story-fig.in .curtain { clip-path: inset(0 0 0 0) }` from `inset(0 100% 0 0)`, 1.05 s; figure (unclipped) is the IntersectionObserver target (`threshold 0.04`, bottom margin −5 %) so short landscape screens still trigger; under reduced motion `clip-path: none` |
| Menu tabs + preview | ARIA tablist (`aria-selected`, roving `tabIndex`, ←/→/Home/End); panel remounts with `panelIn`; `.menu-preview` fixed 220 px card, `rotate: -3deg`, positioned `clientX + 30 / clientY − 150` clamped to viewport; hidden on `(hover: none), (pointer: coarse)` |
| Reviews | All 4 quotes and people stacked in single grid cells; active toggles `opacity/visibility/transform`; 7 s interval paused by hover/focus, off under reduced motion |
| Reservation `<dialog>` | Native `showModal()`; `flushSync` resets form state **before** opening (dialog opens at final height in one paint — no flash, no CLS); backdrop click + `cancel`/`close` + close button all unlock scroll; required / `minLength` / `type=email` / `min=today` native validation; confirmation shows `FN-####`, experience, date · time, party, pie/tier summary, notes |
| Reveal system | `useReveal()` observes `[data-reveal]` + `[data-curtain]`; reveal = opacity + `translateY(26px)` only (no layout shift); stagger via `--d` |
| Zero-CLS measures | Fonts decoded before first paint; `scrollbar-gutter: stable`; preloader digit cells; fixed overlay UI; reserved aspect ratios + width/height on every photo; stacked review grid; dialog opened after `flushSync` |

---

## 6. Real photography (Pexels, `&fm=jpg`, verified)

Every photo is a free-to-use Pexels image pinned to JPEG. **All 19 URL patterns (18 unique photos)
returned HTTP 200 `image/jpeg`** in a direct final check, and the live verification pass observed
15 unique Pexels responses — all 200.

| Role | Pexels ID(s) |
|---|---|
| Menu — pies | `15215605` Margherita Nove · `38671997` Diavola Calabrese · `2295285` Bianca Tartufo · `32872596` Burrata & Charred Basil · `10802332` Marinara d’Inverno · `35759991` Nduja e Miele |
| Menu — wines | `30417796` · `5086618` · `7339315` · `5083908` · `8856580` |
| Menu — catering | `5083908` · `37907759` · `941861` · `5086618` |
| Catering tiers | `27559006` Il Cortile · `37907759` La Festa · `38635229` La Nove |
| Chef story | `5056624` (Nico stretching dough) · `1878346` (pizza in the blazing wood oven) · `5386721` (San Marzano + basil still-life) |

The 3D pizza itself uses **no photo textures** — it is fully procedural so the configurator can
redraw every topping state instantly.

---

## 7. Verification (`forno-verify/`)

```bash
# local (serves dist/ on a free port)
./run-one.sh local desktop      # 1440×900
./run-one.sh local mobile       # 390×844 touch
./run-one.sh local landscape    # 844×390 touch
./run-one.sh local reduced      # 1440×900, prefers-reduced-motion: reduce

# live deployment
./run-one.sh live desktop   https://8chy88.csb.app
./run-one.sh live mobile    https://8chy88.csb.app
./run-one.sh live landscape https://8chy88.csb.app
./run-one.sh live reduced   https://8chy88.csb.app

python3 deploy.py               # rebuild dist/ first, then push to CodeSandbox Define API
BASE=https://8chy88.csb.app ./run.sh deliver-shots.mjs   # the two downloads/ PNGs
```

| Profile | Local | Live (`8chy88`) | Key gates proven |
|---|---|---|---|
| Desktop 1440×900 | **101 / 101** | **101 / 101** | Preloader counter + 2 shutters + reveal; 5 magnetic links + spring-back; dot/ring cursor; hero auto-rotate (Δ0.024) + drag (Δ1.15 rad); marquee moves + skews to 9°; builder pricing $21→$26→$31→$41, drop anim `animating 1→0`, `drops` counter, char swap, drag, clear, pie dialog; menu 3 tabs + keyboard + preview swap + preview hide; catering dialog prefill; clip-path curtains `inset(0px)` ×3 + 3 loaded story photos; reviews next/prev/dot/wrap; footer 2 lines; dialog validation → success `FN-####`; **11 Hover-Delta checks** (nav link, hero CTA, preset, topping row, char opt, menu tab, menu row, tier card, review arrow, footer link, dialog close) + ember focus ring; Pexels 15/15 × 200; visible images all loaded; **0 px overflow (1425 ≤ 1440)**, **CLS 0.000**, 0 errors |
| Mobile 390×844 (touch) | **85 / 85** | **85 / 85** | Hero wordmark stacked + CTA in first screen; burger menu open/5 links/status/link-jump/Escape/Reserve; builder instant-free drops + settle; menu thumbs loaded; dialog fits 390×844 + full success flow; **0 px overflow**, **CLS 0.000** |
| Landscape 844×390 (touch) | **84 / 84** | **84 / 84** | Wordmark on one line, 260 px 3D stage, burger menu, story figures reveal on short viewport (observer threshold 0.04), dialog scrolls inside 90 svh, **0 px overflow**, **CLS 0.000** |
| Reduced motion 1440×900 | **92 / 92** | **92 / 92** | No preloader rendered; no `has-cursor`; magnetic links still; hero rotation frozen; marquee static; toppings appear instantly (`drops 0`, `animating 0`); curtain `clip-path: none`; reviews don’t auto-advance (7.4 s wait); scroll-behavior auto; **CLS 0.000** |

**Total: 362 / 362 local + 362 / 362 live.** Zero app console errors or page errors; zero Google
Fonts CDN requests; zero `.zip`.

Notable issues caught & fixed during verification:
1. Engine canvas attributes originally used `data-char` / `data-toppings`, colliding with the
   builder’s own `[data-char]` buttons → renamed to `data-canvas-*`.
2. Story curtain `clip-path` on the observed figure itself made IntersectionObserver see an empty
   box → moved the curtain to an inner `.curtain` wrapper.
3. Preloader counter started before a slow WebGL warm-up → clock now starts on the first painted
   frame; digit cells fixed-width so the counter causes **0 CLS**.
4. Webfonts were swapping after first paint (nav & preloader shifted) → fonts are decoded before
   React mounts; `scrollbar-gutter: stable` reserves the scrollbar.
5. Re-opening the `<dialog>` briefly painted the previous success state (height change) →
   `flushSync` resets state before `showModal()`.
6. Builder readout used to overlay the pizza on mobile → stage became a flex column with a
   `.builder-canvas-box`, so the 3D view is never covered.
7. Active-state hover gaps on preset / char / tab / dot → explicit `:hover` rules for `.is-active`.

---

## 8. 5-minute cross-profession remix guide

The engine is subject-native to a wood-fired pizza kitchen, but the *mechanic* — a procedural
3D object on a lit stage + a live configurator with drop-in parts, a mode toggle and live
price/time + booking dialog — ports cleanly. Start with `src/data/site.js` (copy & prices),
then `src/lib/pizzaStage.js` (geometry), then the accent hexes in `src/styles/base.css`.

| New business | 3D stage swap | Configurator parts | Mode toggle | Preloader / temps | Keep as-is |
|---|---|---|---|---|---|
| **Ramen & noodle bar** | Lathe bowl (`LatheGeometry`) on a hinoki counter; replace ember particles with rising steam sprites | Chashu, Ajitama, Menma, Nori, Scallion, Chili Oil, Black Garlic | Broth: *Shoyu / Tonkotsu* (swap broth disc texture) | 20 → 98°C (simmer) | Pill nav, marquee (“18-hour broth ✦ …”), menu tabs, dialog, footer |
| **Patisserie / cake studio** | Layered cake cylinder on marble slab; replace flames with sugar-dust particles | Vanilla sponge, Pistachio, Raspberry, Lemon curd, Meringue, Gold leaf, Dark chocolate | Crust → *Caramelisation: Blonde / Deep* | 20 → 180°C (oven) | Menu tabs (Cakes / Petits Fours / Wedding), tiers, reviews |
| **Coffee roaster** | 3D bean pile inside a cooling-tray ring; embers → chaff flecks | Origin, Roast level, Grind, Brew method, Milk, Syrup, Cocoa dust | Roast: *City / Full City* | 20 → 220°C (drum) | Navbar status → “Roastery Open · Roast Tue–Sat”, builder → “Build your blend” |
| **Taquería** | Tortilla disc on a plancha stone; embers → lime mist | Al Pastor, Carne Asada, Carnitas, Queso Oaxaca, Pickled Onion, Cilantro, Salsa Verde | Tortilla: *Corn / Flour* | 20 → 260°C (plancha) | Menu tabs (Tacos / Aguas / Catering), catering tiers |
| **Gelateria** | 3D gelato cup with a slab base; embers → cold vapour | Pistachio, Stracciatella, Fior di Latte, Amarena, Lemon Basil, Espresso, Crushed Amaretti | Serving: *Coppetta / Brioche* | 20 → −12°C (batch freezer) | Reviews, dialog → “Reserve this coppetta” |
| **Ceramics studio** | Thrown vase (`LatheGeometry`) on a kiln shelf; embers → kiln sparks | Clay body, Slip, Glaze A/B/C, Oxide wash, Sand grit | Firing: *Cone 6 / Cone 10* (glaze colour swap) | 20 → 1260°C (kiln) | Menu tabs (Tableware / Commissions / Workshops), tiers → studio sessions |
| **Boutique burger bar** | Stacked 3D burger (bun, patty, cheese, lettuce) that assembles layer by layer | Single/Double patty, Smoked Cheddar, Crispy Onion, Pickles, House Sauce, Jalapeño, Bacon | Bun: *Brioche / Pretzel* | 20 → 320°C (grill) | Everything else unchanged |

Step-by-step swap checklist:
1. `src/data/site.js` — replace `TOPPINGS`, `PRESETS`, `MENU_TABS`, `TIERS`, `REVIEWS`, `STORY`, `VENUE`, `photo()` IDs.
2. `src/lib/pizzaStage.js` — edit `buildTopping()` switch, `crustTexture()` / `doughTexture()` / `cheeseTexture()` painters, `camBase`, light colours, particle logic; rename `TOPPING_IDS`.
3. `src/components/Builder.jsx` — labels (`Crust char`, `Bake at 485°C`), `INITIAL` preset, `orderPie` payload.
4. `src/styles/base.css` — swap `--ember`, `--basil`, `--ink`, `--cream` tokens (all sections inherit).
5. `index.html` — title, description, favicon glyph; `src/components/Preloader.jsx` — °C range & label.
6. Rebuild `npm run build`, push `dist/` via `forno-verify/deploy.py`, rerun the 4 verification profiles.

---

## 9. Source tree

```
templates/forno-nove-pizza-react/
├── index.html                     # meta, theme-color #0C0B0A, inline SVG flame favicon, preconnect Pexels
├── package.json                   # React 18.3.1 · three 0.170.0 · vite 5.4.21 · plugin-react 4.7.0
├── vite.config.js                 # base './', es2019, single CSS bundle, no inline assets
├── sandbox.config.json            # {"template":"static"}
├── README.md
├── dist/                          # built output (4 text files deployed to csb.app)
└── src/
    ├── main.jsx                   # decode webfonts → mount React (zero font-swap CLS)
    ├── App.jsx                    # state: preloader ready, dialog {open, mode, pie, tier}; useReveal()
    ├── fonts.css                  # Bodoni Moda + Familjen Grotesk + IBM Plex Mono (WOFF2 data URIs)
    ├── data/site.js               # toppings, presets, menu tabs, tiers, story, reviews, venue, photo()
    ├── hooks/
    │   ├── useReducedMotion.js    # live matchMedia listener
    │   └── useReveal.js           # IntersectionObserver → .in on [data-reveal], [data-curtain]
    ├── lib/
    │   └── pizzaStage.js          # 3D stage factory (textures, geometry, drop physics, embers, camera, drag)
    ├── components/
    │   ├── Preloader.jsx          # 20→485°C counter + split shutters (skipped when reduced)
    │   ├── Cursor.jsx             # magnetic dot + ring (fine pointers, not reduced)
    │   ├── Magnetic.jsx           # pointer-lean wrapper
    │   ├── Navbar.jsx             # floating pill, magnetic links, status, mobile full-screen menu
    │   ├── Hero.jsx               # wordmark + 3D stage + editorial bar + stats
    │   ├── Marquee.jsx            # velocity-skew ingredient band
    │   ├── Builder.jsx            # live configurator (presets, char, 7 toppings, price/bake, order)
    │   ├── Menu.jsx               # tabbed paper menu + floating preview / mobile thumbs
    │   ├── Catering.jsx           # 3 tier cards
    │   ├── Story.jsx              # chef story + sourcing + 3 curtain photos + stats
    │   ├── Reviews.jsx            # zero-CLS stacked review slider
    │   ├── ClosingCta.jsx         # closing headline + CTAs
    │   ├── ReserveDialog.jsx      # native <dialog> table / pie / catering reservation + success state
    │   └── Footer.jsx             # exactly two clean lines
    └── styles/
        ├── base.css               # tokens, reset, type, buttons, reveal, preloader, cursor, closing, footer, keyframes, reduced-motion
        ├── nav-hero.css           # pill navbar, mobile menu, hero layout/entrance, marquee
        ├── builder.css            # stage card, canvas box, readout bar, presets, char toggle, topping rows
        ├── sections.css           # menu paper section + preview, catering tiers, story collage/curtains, reviews
        └── dialog.css             # native dialog, form fields, focus ring, success receipt
```

Build notes: `dist/assets/index-*.js` ≈ 710 KB (194 KB gzip) includes React + Three.js; CSS ≈ 166 KB (104 KB gzip) includes the inlined fonts. All deployed files are plain text (the Define API stores text only); photos are live Pexels URLs.

---

## 10. Deep, typo-tolerant keyword & alias index (for main-site search)

**Identity / subject:** Forno Nove, wood-fired Neapolitan pizzeria, pizza restaurant portfolio, restaurant business portfolio, pizzeria website template, pizza kitchen, catering studio, private events catering, chef portfolio, culinary portfolio, food & beverage business site, table reservation website, pizza menu template, build your own pizza, make your own pizza, pizza configurator, pizza builder, interactive pizza, 3D pizza, live toppings, topping selector, crust char, leopard char, extra char, Margherita Nove, Diavola Calabrese, Bianca Tartufo, Nduja e Miele, San Marzano DOP, Fior di Latte, Burrata, Calabrian Nduja, Charred Basil, Black Truffle Honey, Aged Parmigiano, 485°C stone hearth, 72-hour dough, 90-second bake, fictional restaurant, Naples, Campania, Puglia, Spilinga, Agerola, Reggio Emilia, converted pizzeria, dark restaurant template.

**Technical / stack:** React 18, React18, React.js, JSX, Vite 5.4, Vite 5, @vitejs/plugin-react, Three.js, Three.js r170, threejs, WebGL, WebGLRenderer, ACESFilmicToneMapping, procedural textures, CanvasTexture, TorusGeometry, Lathe/TubeGeometry, BufferGeometryUtils, mergeGeometries, easeOutBounce, requestAnimationFrame, IntersectionObserver, ResizeObserver, Pointer Events, pointer capture, CSS custom properties, CSS grid, CSS flexbox, clip-path inset curtain, backdrop-filter, prefers-reduced-motion, ARIA tabs, native `<dialog>`, showModal, flushSync, form validation, `document.fonts.load`, WOFF2 data URI, self-hosted fonts, zero Google Fonts, static sandbox, CodeSandbox Define API, csb.app, `sandbox.config.json`, base './', Cloud-ready static build, Zero-CLS, Hover-Delta, CLS 0.000, Playwright verification, 1440x900, 390x844, 844x390, reduced motion.

**Effects / UI vocabulary:** oven temperature preloader, 20 to 485 counter, split shutter reveal, floating dynamic pill navbar, dynamic island navbar, magnetic navbar links, live oven status pill, custom cursor, magnetic dot and ring cursor, velocity skew marquee, kinetic ingredient marquee, clip-path curtain reveal, scroll reveal, hover image preview, cursor-follow image preview, floating photo card, editorial menu tabs, paper menu section, interactive tabs keyboard, hover-delta hover states, magnetic buttons, 3D tilt-free stage, drag to spin 3D object, inertia spin, ember particles, ember ring, stone slab stage, catering tier cards, review slider carousel, stacked review quotes, reservation dialog, booking form dialog, pre-filled pie reservation, order this pie, confirmation reference, two-line footer.

**Visual / design-system words:** deep charcoal slate, ember terracotta orange, basil emerald, crisp cream white, dark culinary palette, split-complementary orange green, Bodoni Moda, didone display, Familjen Grotesk, IBM Plex Mono, editorial food typography, oversized top-band wordmark, full-bleed 3D stage, bottom editorial bar, non-split hero, not a 6-plate grid, no cutout hero, no AI slop, unslop, original brand copy, Pexels photos, real photography, wood-fired oven flames photo, pizza baking in oven photo, chef stretching dough photo, San Marzano tomatoes still life.

**Common misspellings & typos (all should match this template):**
pizza templete, pizza tempalte, pizza templat, resturant portfolio, restraunt template, resturent website, restorant site, resturant portfolio, pizerria, pizzaria, pizeria, pizzeria websit, pizzaria website, pizza resturent, pizzqa, pizza resaurant, pizza restaraunt, woodfired pizza, wood fired pizza, wood-fired pizzza, neapolitan pizza, napoletana pizza, napolitana pizza, margarita pizza (for Margherita), margheritta, fior di latte, fiordilatte, burata (burrata), njuda / nduja / ndouja, parmigiano / parmesan / parmagiano, san marzano / sanmarzano / san marzanno, truffle honey / trufel honey, stone oven pizza, brick oven pizza, 3d pizza website, 3d pizzza, interative pizza builder, interactive pizza configurater, pizza configurator / configurater / configerator, topping selector / topping selecter, build your own pie, make your own pie, crust char toggle, char toggle, react templete, react portfoliio, react portfolo, portofolio, portfoliio, vite tempalte, threejs pizza, three.js pizza, three js pizza site, webgl pizza, 3d food website, 3d restaurant website, interactive 3d food, pizza portfolio, pizza 3d portfoloio, pizzeria template react, resturant react template, restraunt 3d website, culinary portfoloio, chef portfoliio, catering website tempalte, private events website, reservation dialog template, native dialog form, zero cls template, hover delta, magnetic cursor, magnetic navbar, preloader counter, split curtain preloader, marquee skew, cursor follow preview, floating pill nav, dynamic pill navbar, playwight verify, csb deploy, codesandbox static deploy, csb.app template.

---

## 11. Placeholder & licence notes

- **All brand names, chef (“Nico Ferraro”), reviews, vendors, address (`14 Via del Forno, Old Quarter`), phone (`+1 (555) 013-4859`) and email placeholders are original, fictional content** — replace them with the real business details before going live.
- The reservation form validates and shows a local confirmation (`FN-####`); wire `onSubmit` in `src/components/ReserveDialog.jsx` to your booking endpoint / email service to actually send requests.
- **Photography:** free-to-use Pexels photos loaded via `images.pexels.com` (`&fm=jpg`); see the manifest in §6. Pexels licence allows free commercial use without attribution (attribution appreciated).
- **Fonts:** Bodoni Moda, Familjen Grotesk and IBM Plex Mono are licensed under the SIL Open Font License 1.1 and embedded as WOFF2 data URIs.
- **Libraries:** React 18.3.1 (MIT), Three.js r170 (MIT), Vite 5.4.21 (MIT), @vitejs/plugin-react (MIT).
- **No `.zip` archive** was created for this build, and `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` was not edited.
