# Hana Sato · Studio — Quiet Clay · Ceramicist & Tea Ware Portfolio

> **CATEGORY TAG: `Creator / Ceramicist & Tea Ware Portfolio`**
> (also indexed as: creator portfolio, artisan portfolio, ceramic artist portfolio, ceramic studio portfolio, potter portfolio, pottery portfolio, tea ware portfolio, teaware maker site, chawan showcase, maker portfolio, craft studio one-pager, Japanese craft portfolio, minimal gallery portfolio, maker & artisan brand site)
>
> A real, usable single-page **Creator / Ceramicist & Tea Ware** portfolio for **Hana Sato · Studio** (`Shigaraki, Shiga Prefecture`), built with **Vue 3.5 + Vite 5.4 + Three.js r170**.
>
> **THE HERO IS A LIVE THREE.JS CERAMIC STILL LIFE.** A hand-thrown chawan tea bowl and a companion yunomi cup, sculpted procedurally from `LatheGeometry` profiles with organic warped rims and procedural stoneware albedo / roughness / bump maps, turn slowly on a matte deep celadon-slate void. Scroll down to **Section 01 — The Glaze Study** and one calm row of four text tabs (`Celadon`, `Tenmoku`, `Shino Ash`, `Cobalt Slip`) tweens the actual PBR material live in the viewport: colour, roughness, metalness, clearcoat and glaze sheen. Drag the vessel to turn it in your hand. There are **zero `<img>` elements**, zero photos, zero 3D models and zero external font, image or CDN requests anywhere in the build.

| | |
|---|---|
| **Live preview** | **https://kqztsd.csb.app/** (CodeSandbox sandbox id `kqztsd`, static template) |
| **Editor** | https://codesandbox.io/s/kqztsd |
| **Category** | **Creator / Ceramicist & Tea Ware Portfolio**: a working maker site with a glaze configurator, a six-piece Edition Index, a Kiln Calendar and a validated commission inquiry |
| **Subject** | Hana Sato · Studio: chawan, yunomi and guinomi tea ware, fired in a wood-burning anagama and a gas reduction kiln in Shigaraki |
| **Stack** | Vue 3.5 SFCs (`<script setup>`) · Vite 5.4 · Three.js r170 (`LatheGeometry`, `MeshPhysicalMaterial`, `PMREMGenerator` + `RoomEnvironment`, `CanvasTexture`) · zero runtime UI libraries |
| **Palette** | Matte Deep Celadon-Slate `#0E1A18` (60) · Soft Stone Chalk `#ECEAE2` (30) · Muted Oxblood/Clay `#B85A44` (10) |
| **Type** | Newsreader variable 200–800 (display serif) · Switzer 400/500/600 (UI sans), self-hosted WOFF2 inlined as data URIs, zero Google Fonts / CDN requests |
| **Interactions** | Real-time PBR chawan + yunomi · gentle auto-rotation · pointer drag rotate with damping · scroll-driven camera orbit into the Glaze Study · 4-glaze live material tween · stage fade into the index · hover-highlighted Edition Index · piece dossier `<dialog>` · Kiln Calendar prefill · validated commission inquiry (`HS-26-####`) · full-screen WORKS drawer with focus trap · editorial text links |
| **Verification** | **439 / 439 checks passed · 0 failed** on the live csb.app URL across `1440×900` desktop (109), `390×844` mobile (109), `844×390` landscape (109) and `prefers-reduced-motion` (112): 0 console/page/network errors, 0px overflow, CLS < 0.02, hero restraint check, WebGL framebuffer probe, 4-glaze material + pixel change, dialog focus/Esc/backdrop, form validation, Hover-Delta on every interactive surface |
| **Screenshots** | `downloads/hana-sato-ceramic-live.png` (1440×900 live hero, Celadon) · `downloads/hana-sato-ceramic-glaze.png` (1440×900 Glaze Study, Cobalt Slip selected) |
| **Build** | `npm install && npm run build` → `dist/` (~868 KB: 596 KB JS + 277 KB CSS incl. 4 inlined WOFF2 faces + 1.2 KB HTML, 0 bitmap assets) |

> **Fictional sample content.** Hana Sato · Studio, every piece, dimension, price, firing date, studio fact and email address (`studio@hanasato.example`) is illustrative demo data written for this template. Nothing here records a real sale, person or kiln booking. Replace the content in `src/data/pieces.js`.

---

## 1. What makes this a usable **Creator / Ceramicist & Tea Ware Portfolio**

A ceramicist site has to put the work in front of the eye, let a visitor read the glaze and firing, show what is actually available, publish firing dates, and open a commission conversation. Every section below has one job, and every control works.

| # | Section (id) | Job | What is inside |
|---|---|---|---|
| 1 | **Hero — Quiet Clay** (`#top`) | Let the vessel breathe | Fixed full-viewport Three.js stage; small wordmark `Hana Sato` (left); one quiet `WORKS` link that opens the full-screen drawer (right); one serif title `Quiet Clay` (bottom-left); one hairline `Scroll` cue (bottom-right). No buttons, no panels, no badges, no numbers. |
| 2 | **01 — The Glaze Study** (`#glaze`) | Let visitors change the glaze live | Scroll-driven camera orbit moves the pair into a 3/4 studio view; one calm row of 4 text tabs (`Celadon`, `Tenmoku`, `Shino Ash`, `Cobalt Slip`) with a moving oxblood underline; selecting a tab tweens the actual PBR material (colour, roughness, metalness, clearcoat, clearcoat roughness, sheen) and updates one glaze-note line; drag anywhere on the vessel to rotate it; roving ArrowLeft/ArrowRight/Home/End keyboard support |
| 3 | **02 — Edition Index** (`#editions`) | Show the six pieces from the 2026 firing | Hairline labeller (`Piece · Glaze · Year · Price`) and six rows (Kumo, Yoru, Asagiri, Shio, Aiiro, Hidamari), each with its Roman numeral, form, glaze note, glaze dot, year and price. Hover (or focus) slides the name, fills the glaze dot, brightens the glaze note and washes the row in clay accent; click opens the piece dossier |
| 4 | **Piece dossier `<dialog>`** | Real detail on one piece | Native `<dialog>`: meaning, form, glaze name and dot, a short record note, and an eight-row spec table (Dimensions, Firing, Clay body, Weight, Edition, Fired, Glaze, Price); `Commission a piece like this` hands off to the inquiry prefilled with that piece; Close, ×, Escape and backdrop all work |
| 5 | **03 — Kiln Calendar** (`#kiln`) | Publish the firing schedule | Six firings from Nov 2026 to Sep 2027: date range, firing name, kiln & cone, and an availability word (`Fired`, `Open`, `2 places open`, `Waitlist`) with a dot indicator. `Ask about a firing place` opens the inquiry prefilled with the next open firing (Anagama 13) |
| 6 | **04 — Studio** (`#studio`) | Introduce the maker | Short studio note (Shigaraki, Shiga Prefecture), four studio facts (Since 2016, Studio, Kilns, Visits), an inline hairlines SVG bowl elevation, and a `Start a commission` link |
| 7 | **Commission Inquiry `<dialog>`** | Working transaction | Piece select (new + 6 pieces), preferred firing (no preference + 5 bookable), budget band, Name, Email, message textarea with `0 / 600` live counter; client-side validation with a floating `role="alert"` summary, inline field errors and `aria-invalid`; success receipt with reference **`HS-26-####`** and a clear demo-only notice; `Send another inquiry`, Close, ×, Escape, backdrop; reopening resets the form |
| 8 | **WORKS drawer** | Navigate from anywhere | Full-screen, opaque modal drawer: 4 numbered section links with a staggered rise, `Commission a piece`, studio location and email, focus trap, Escape close, focus return to the WORKS trigger, scroll lock |
| 9 | **Footer** | Close cleanly | Two rows: brand, 5 section links, `Back to top ↑`; colophon with the demo notice, category tag, stack and self-hosted font note |

Nothing is decorative-only. Every tab, row, link, dialog button and form field maps to a tested handler.

---

## 2. Hero architecture — a procedural Three.js ceramic still life (no photo-cutout formula)

**Engine:** `src/three/studio.js` — `createStudio({ canvas, reducedMotion, onFirstFrame }) → { snapshot(), probe(), setGlaze(), setOrbit(), setActive(), dispose(), glaze }`
**Vue host:** `src/components/HeroStage.vue` · **Styles:** `src/styles/hero.css`

### 2.1 Procedural scene inventory (zero models, zero image files)

| Element | Construction | Implementation |
|---|---|---|
| **Chawan (tea bowl)** | 22 hand-set profile control points → `THREE.SplineCurve` → 113 points (desktop) / 57 (soft GL); 168 segments (desktop) / 64 (soft GL). Rim radius 0.996, height 0.72, roughly 12 cm across at 1 unit = 6 cm | `THREE.LatheGeometry`, 37,632 triangles |
| **Yunomi (tea cup)** | 22 control points → 105 / 49 points; 168 / 64 segments; rim 0.566, height 0.99 | `THREE.LatheGeometry`, 34,944 triangles |
| **Unglazed foot bands** | Profile points 0–6 scaled +0.3% and re-lathed as a separate matte clay mesh | `LatheGeometry`, 101 / 48 segments, 4,848 triangles each; total scene **82,272 triangles** (desktop) / **17,920** (soft GL) |
| **Organic rim deformation** | Integer angular harmonics in θ (2θ, 3θ, 5θ) keep the lathe seam continuous; radial scale up to ±5.3% weighted by `smoothstep(0.26·H, rim)`; vertical rim warp ±0.03 weighted from 52% of height | Position pass over the attribute buffer, then `computeVertexNormals()` and seam-normal averaging across the duplicated columns (LatheGeometry stores vertices column-major: `index = col × pointsLen + row`) |
| **Hand-thrown ripple** | Radius modulation `1 + 0.0035·sin(46y + 0.9)` applied to the profile before lathing | Profile pass in `buildVessel()` |
| **Glaze depth (vertex colours)** | Outer wall 0.86 → 1.00, inner well 0.80 → 1.00 (glaze pools darker toward the centre), plus a warm lip break (+0.03 R, −0.05 B) | Per-vertex RGB attribute, multiplied by the glaze colour and albedo map |
| **Stoneware albedo map** | Near-white mottle: 150 soft radial blooms, sine-wobbled throwing bands, 1,100 wrapping iron speckles, fine grain ±14 | 1024² (desktop) / 512² (soft GL) `CanvasTexture`, SRGB, repeat 2× around, `ClampToEdge` along the profile, anisotropy up to 4 |
| **Roughness map** | Soft throwing bands + grain only (base ≈ 232/255) so the glaze sheen stays clean | Multiplies `material.roughness` |
| **Bump map** | Throwing-ring ridges + grain ±34 | `bumpScale 0.009` |
| **Pool of jade light** | 7.4 × 5.4 plane, radial gradient canvas (74,112,101 → transparent), `MeshBasicMaterial` | Grounds the pair on the void without a horizon |
| **Contact shadows** | Two radial-gradient planes (3.1 × 2.4 and 1.9 × 1.5) under each vessel | Soft grounding shadows |
| **Environment** | `PMREMGenerator.fromScene(new RoomEnvironment(), 0.04)` | Neutral studio reflections for the clearcoat |
| **Lighting** | Hemisphere 0.42 (`#9FB8B1` / `#0E1A18`) · key directional 2.9 `#FFF1E0` at (−3.1, 4.6, 3.9) · fill 0.62 `#BCD8D0` at (3.8, 1.5, 2.7) · warm rim 3.4 `#FFD9BF` at (1.7, 2.7, −4.6) · cool rim 1.1 `#8FC7B8` at (−3.4, 1.8, −3.6) | Three-point studio setup plus rim |
| **Renderer** | `WebGLRenderer` (antialias), ACES Filmic tone mapping, exposure 1.06, SRGB output, scene background `#0E1A18` | — |

**Model space:** X = across the pair, Y = up, Z = toward camera. Bowl at (−0.36, 0, 0.06); yunomi at (0.98, 0, −0.42) on wide screens, tucked behind at (0.62, 0, −0.54) scaled 0.9 on portrait.

**`window.__hana`** exposes `{ snapshot(), probe(), setGlaze(id, { immediate }), setOrbit(p), setActive(bool), dispose(), glaze }` for verification and remixing. `snapshot()` returns live material values, target values, yaw/pitch, orbit progress, camera azimuth/elevation, distance, triangle count, texture size, frames and redraws. `probe()` renders one frame and reads back a central 140² patch of the framebuffer (hash, mean RGB, lit fraction).

### 2.2 Four glazes (buttons in the Glaze Study)

| # | Glaze | Hex | Roughness | Metalness | Clearcoat / roughness | Sheen (envMapIntensity) | Note line |
|---|---|---|---|---|---|---|---|
| 01 | **Celadon** (default) | `#8FB6A5` | 0.16 | 0.02 | 1.0 / 0.055 | 1.10 | Cone 10 reduction · pale jade over iron slip · fine crackle |
| 02 | **Tenmoku** | `#4E2B1B` | 0.12 | 0.14 | 1.0 / 0.04 | 1.25 | Cone 10 reduction · iron saturate, hare's-fur sheen · glassy |
| 03 | **Shino Ash** | `#D6C0A8` | 0.42 | 0.00 | 0.42 / 0.24 | 0.72 | Cone 10 reduction · feldspar shino, ash blush · soft matte |
| 04 | **Cobalt Slip** | `#2F5089` | 0.20 | 0.04 | 0.95 / 0.07 | 1.05 | Cone 10 reduction · cobalt slip under clear glaze · deep indigo |

The tween is time-based (`k = 1 − e^(−4.2·dt)`) across colour, roughness, metalness, clearcoat, clearcoat roughness and `envMapIntensity`, so it is smooth at 60 fps and still finishes in a handful of frames on software GL (dt capped at 0.3 s). Under `prefers-reduced-motion` the switch snaps and redraws one frame. The UI glaze dot swatch (`#8FB6A5`, `#A26B4E`, `#D6C0A8`, `#6C93C8`) is kept lighter for Tenmoku and Cobalt so the dot reads on the dark ground.

### 2.3 Camera rig, scroll coupling and drag

- **Hero pose:** azimuth 0.04 rad, elevation 0.255 rad, zoom 1.0, target (lookX, 0.42, 0); fit distance = `max(3.95, targetW / (2·tan(15°)·aspect))` with `targetW` 4.3 wide / 2.78 narrow. `visibleH = 2·d·tan(15°)`.
- **Glaze Study pose (scroll progress 1):** azimuth 0.66 rad, elevation 0.36 rad, zoom 1.18 wide / 1.04 narrow; on wide screens `lookX` drifts from 0.2 to −0.1 and the pair drops 7.5% of the viewport so the copy in the top-left keeps its air. Landscape (height < 560 px) skips the drop.
- **Scroll progress** = `clamp(scrollY / #glaze.offsetTop, 0, 1)`; the engine damps `orbit → orbitTarget` at λ 6.5. Reduced motion snaps.
- **Stage fade:** opacity goes 1 → 0 between `#glaze.top + 0.55·height` and `+ 0.98·height`; below 0.05 the stage drops `is-active` (canvas `pointer-events: none`) and the engine idles (`setActive(false)`), so the Edition Index and below sit on plain `#0E1A18` at zero GPU cost.
- **Auto-rotation:** +0.11 rad/s gentle drift on both vessels (cup offset by 0.35 rad), paused while dragging and absent under reduced motion.
- **Pointer drag:** `pointerdown` → `setPointerCapture`; `dx × 0.0062` feeds `yawTarget` / `yawUser`; `dy × 0.0026` feeds `pitchTarget` (clamped −0.10 … 0.30, used as camera elevation offset); `dy × 0.0015` feeds `pitchUser` (camera azimuth offset × 0.55). Damping λ 7.5 (yaw) and 6 (pitch). `touch-action: pan-y` lets phones scroll vertically while horizontal drags rotate the bowl. Drag exists on the hero and in the Glaze Study because `.page`, `.hero` and `.glaze` are `pointer-events: none` and only the tabs re-enable pointer events.
- **Framing:** `ResizeObserver`-free `window resize` handler recomputes aspect, narrow mode (aspect < 0.85), lookX, cup position, fit distance and `visibleH`, then redraws once.
- **Headless / software GL:** detects SwiftShader / llvmpipe via `WEBGL_debug_renderer_info`; caps DPR at 0.72 (vs min(devicePixelRatio, 1.75) on real GPUs), geometry at 64 segments / 48–56 profile samples, textures at 512², and the loop at ~30 fps. Real GPUs run the full 168-segment, 1024², 82,272-triangle path.
- **Fallback:** if WebGL context creation or setup throws, `HeroStage` sets `data-webgl="off"` and shows an inline SVG chawan elevation with the caption `Quiet Clay · static view`.

---

## 3. Radical restraint & anti-AI-slop-HUD checklist

Checked against `tools/design-skills/radical-restraint-anti-hud.md`, and asserted by the harness at scroll position 0 in all four profiles:

- [x] Above the fold there are **exactly 2 interactive elements**: the `Hana Sato` wordmark link (top-left) and the `WORKS` drawer trigger (top-right).
- [x] Visible hero text is **only**: `Hana Sato`, `WORKS`, `Quiet Clay`, `Scroll`.
- [x] **Zero** hero buttons, floating control panels, KPI strips, corner badges, coordinates, or telemetry. The harness runs regex checks for `°`, `FIG.`, `MODE`, `KPI`, `AZ 000`, `00 / 06`, `LAT/LON`, `COORD` and requires zero matches; it also requires zero elements whose class hints at `hud|kpi|badge|telemetry|coord|panel`.
- [x] `.site-header` has exactly 2 children; `#top` has exactly 2 children (the `<h1>` and the hairline scroll cue).
- [x] The scene, the serif title and negative space do the work; controls live below the fold (`#glaze` tabs) or inside click-to-open surfaces (drawer, dialogs).
- [x] The Glaze Study selector is one horizontal row of plain text tabs with a 1px oxblood underline, not a card or a pill wall.
- [x] Section labels are factual (`01 — The Glaze Study` … `04 — Studio`), not decorative HUD codes.

---

## 4. Distinct effects vocabulary (this template's own signature)

| Effect | Where | Implementation |
|---|---|---|
| Slow ceramic turn | Hero + Glaze Study | Vessel yaw +0.11 rad/s with exponential damping; cup trails by 0.35 rad |
| Drag-to-turn with inertia | Whole stage while active | Pointer capture, damped target yaw / camera pitch; `grab` / `grabbing` cursor |
| Scroll-driven studio orbit | Hero → Glaze Study | Progress = scrollY / glaze offset; azimuth 0.04 → 0.66, elevation 0.255 → 0.36, zoom → 1.18 |
| Live glaze tween | Glaze Study tabs | Colour + 5 PBR scalars lerped each frame (λ 4.2), canvas checked by pixel probe |
| Stage dissolve | Glaze Study → Edition Index | Opacity mapped to scroll; engine idles below 0.05 |
| Hairline scroll cue | Hero | 1px scale-Y line, 3.2 s ease loop, disabled under reduced motion |
| Drawer link rise | WORKS drawer | Keyframed opacity + translateY, 70 ms per-link stagger (`--i`), off under reduced motion |
| Wordmark underline draw | Header + footer | 1px background-size 0% → 100% on hover |
| WORKS rule widening | Header | `::after` 22px → 36px + colour lift |
| Row wash + name slide | Edition Index | Background-size sweep of clay accent gradient, 6px name shift, dot scale 1.3 + fill, note opacity 0.8 → 1 |
| Moving underline tabs | Glaze Study | `scaleX` rule, label lifts 2px, colour to white on hover |
| Text-link arrow drift | Kiln, Studio | Border → accent + arrow translateX 5px |
| Button invert | Dialogs | Chalk fill/dark ink inverts to transparent/chalk on hover |
| Dialog close spin | Both dialogs | × rotates 90° and border brightens |
| Paper grain | Whole page | 5% soft-light SVG turbulence overlay, pointer-events none |

---

## 5. Palette, typography & design tokens

| Token | Value | Role | Contrast |
|---|---|---|---|
| `--bg` | `#0E1A18` | Matte Deep Celadon-Slate, 60% of surface; also Three.js clear colour and page background | — |
| `--bg-raise` | `#132320` | Dialog card + select option background | chalk on raise 13.53:1 |
| `--chalk` | `#ECEAE2` | Soft Stone Chalk, 30%; all primary text, titles, vessel highlight | **14.78:1** on `--bg` |
| `--chalk-70` / `--chalk-55` | chalk at 72% / 56% | Secondary copy, labels, captions | 8.12:1 / 5.35:1 on `--bg` (AA for body and small text) |
| `--accent` | `#B85A44` | Muted Oxblood/Clay, 10%; rules, dots, active underline, large numerals, focus ring, error borders | 3.89:1 on `--bg` (AA for large text ≥ 24px and non-text UI ≥ 3:1); not used for small text |
| `--accent` + white | `#FFFFFF` on `#B85A44` | Text selection highlight | 4.58:1 |
| Error tint | `#E0A591` | Inline field error text (an AA tint derived from `--accent`, since accent fails 4.5:1 at 12px) | 8.44:1 on `--bg`, 7.73:1 on `--bg-raise` |
| `--hair` / `--hair-strong` | chalk at 15% / 32% | Hairline rules, borders, input outlines | non-text decoration |

**Type families**

- **Newsreader** (Production Type, SIL Open Font License 1.1) — variable `wght 200–800` with an `opsz 6–72` optical-size axis, one 128.9 kB WOFF2 file, declared `font-weight: 200 800; font-display: block`. Used for the wordmark, `Quiet Clay`, section titles, glaze tab labels, piece names, numerals, prices and dialog titles. `font-optical-sizing: auto`.
- **Switzer** (Indian Type Foundry / Fontshare, ITF Free Font License) — 400 (16.3 kB), 500 (19.1 kB), 600 (19.2 kB). Used for body copy, eyebrow labels, navigation, tables, forms and buttons.
- All four faces live in `src/assets/fonts.css` as `data:font/woff2;base64` URIs (245.9 kB), generated by `hana-sato-verify/build_fonts.py`. No Google Fonts, no Fontshare CDN, no runtime fetch.

**Type scale** — hero title `clamp(3.3rem, 7.5vw, 7.1rem)` Newsreader 400, tracking −0.02em, line-height 0.94; section titles `clamp(32px, 3.8vw, 50px)`; piece names `clamp(24px, 2.2vw, 32px)`; glaze tabs `clamp(17px, 1.65vw, 22px)`; eyebrow 11px / 0.22em tracking uppercase Switzer 500; body 15–16px / 1.62.

**Geometry & spacing** — `--gutter: clamp(22px, 4vw, 60px)`, `--maxw: 1280px`, section padding `clamp(84px, 11vh, 136px)`, hairlines 1px, zero border-radius across the UI (a gallery of flat surfaces), square dialogs with a 1px strong hairline and a deep shadow.

---

## 6. Source map

```
templates/hana-sato-ceramic-vue/
├─ index.html                  # title, meta description, theme-color #0E1A18, data-URI favicon (bowl mark)
├─ package.json                # vue ^3.5.13 · three ^0.170.0 · vite ^5.4.21 · @vitejs/plugin-vue ^5.2.4
├─ vite.config.js              # base './' , cssCodeSplit false, assetsInlineLimit 4 MB (fonts inline)
├─ sandbox.config.json         # {"template":"static"} for CodeSandbox Define API
├─ README.md
└─ src/
   ├─ main.js                  # waits for the 4 WOFF2 faces (Zero-CLS boot), mounts App, registers v-reveal
   ├─ App.vue                  # activeGlaze / navOpen / pieceOpen / commissionOpen + prefill state
   ├─ assets/fonts.css         # Newsreader variable + Switzer 400/500/600 as data URIs
   ├─ data/pieces.js           # BRAND · GLAZES (PBR + notes) · PIECES (6) · CALENDAR (6) · STUDIO_FACTS · NAV_LINKS · BUDGETS
   ├─ three/studio.js          # the whole ceramic still life engine (889 lines)
   ├─ components/
   │  ├─ SiteHeader.vue        # wordmark + WORKS trigger, scroll shadow gradient
   │  ├─ HeroStage.vue         # fixed canvas + vignette + fallback, scroll orbit / fade, engine lifecycle
   │  ├─ HeroSection.vue       # h1 "Quiet Clay" + hairline scroll cue
   │  ├─ GlazeStudy.vue        # Section 01: 4 tabs (tablist) + live note line
   │  ├─ EditionIndex.vue      # Section 02: 6-piece index rows
   │  ├─ PieceDialog.vue       # native <dialog> dossier + commission hand-off
   │  ├─ KilnCalendar.vue      # Section 03: 6 firing rows + ask CTA
   │  ├─ StudioNote.vue        # Section 04: note, facts, inline SVG bowl elevation
   │  ├─ CommissionDialog.vue  # validated inquiry <dialog> + HS-26-#### receipt
   │  ├─ NavDrawer.vue         # full-screen WORKS drawer (focus trap, Esc, scroll lock)
   │  └─ SiteFooter.vue        # 2-row footer
   └─ styles/
      ├─ base.css              # tokens, reset, .wrap, .eyebrow, .text-link, .btn, v-reveal, reduced motion
      ├─ header.css            # header, wordmark, WORKS, grain, drawer
      ├─ hero.css              # stage, canvas, vignette, hero, scroll cue, Glaze Study
      ├─ sections.css          # Edition Index, Kiln Calendar, Studio, footer
      └─ dialogs.css           # dialog shell, dossier specs, inquiry form, success receipt
```

Harness (workspace root, outside the template):

```
hana-sato-verify/
├─ verify.mjs                 # 439-check Playwright suite (4 profiles)
├─ live-shots.mjs             # delivery screenshots from the live csb.app URL
├─ lib.mjs · serve-lib.mjs · run.sh
├─ deploy.py                  # CodeSandbox static Define API (create-only)
├─ build_fonts.py             # regenerates src/assets/fonts.css
├─ peek.mjs · look.mjs · zoom.mjs   # visual inspection helpers
├─ shots/                     # local + live QA screenshots
└─ verify-local.json / verify-live.json / *.log
```

---

## 7. Content data model (`src/data/pieces.js`)

Everything visible on the page is derived from this one file.

- **`BRAND`** — name `Hana Sato`, studio `Hana Sato · Studio`, tagline `Quiet Clay`, place `Shigaraki, Shiga Prefecture`, email `studio@hanasato.example`.
- **`GLAZES`** (4) — `{ id, name, hex, swatch, roughness, metalness, clearcoat, clearcoatRoughness, sheen, line, body }`. `hex` and the PBR scalars drive the live Three.js tween; `swatch` is the UI dot; `line` is the note under the tabs and in the index.
- **`PIECES`** (6) — `{ id, numeral, name, meaning, form, glaze, year, dims, firing, clay, weight, edition, price, fired, blurb }`.
  | # | Piece | Meaning | Form | Glaze | Edition | Price |
  |---|---|---|---|---|---|---|
  | I | Kumo | Cloud | Chawan | Celadon | One of one | $420 |
  | II | Yoru | Night | Yunomi | Tenmoku | Edition of 4 | $260 |
  | III | Asagiri | Morning Mist | Chawan | Shino Ash | One of one | $480 |
  | IV | Shio | Tide | Yunomi | Celadon | Edition of 6 | $240 |
  | V | Aiiro | Indigo | Guinomi | Cobalt Slip | Edition of 8 | $190 |
  | VI | Hidamari | Sun Spot | Chawan | Tenmoku | One of one | $460 |
- **`CALENDAR`** (6) — `{ id, date, title, detail, status, tone, bookable }`. Nov 2026 is `past` (`Fired`); Jan 2027 has `2 places open`; Mar/Jul/Sep 2027 are `Open`; May 2027 is `Waitlist`. The 5 bookable rows populate the inquiry's firing select; the first `open` row (Anagama 13) is the prefill from the Kiln Calendar CTA.
- **`STUDIO_FACTS`** (4) — Since, Studio, Kilns, Visits.
- **`NAV_LINKS`** (4) — `glaze`, `editions`, `kiln`, `studio` with numerals 01–04.
- **`BUDGETS`** (5) — `Under $200`, `$200 – $400`, `$400 – $700`, `$700 and above`, `Not sure yet`.
- Helpers: `glazeById(id)`, `pieceById(id)`, `formatPrice(n)`.

---

## 8. Interaction & state map

| State | Stored in | Behaviour |
|---|---|---|
| `activeGlaze` | `App.vue` ref → `GlazeStudy` prop + `HeroStage` prop | Tab click or arrow key updates it → `api.setGlaze(id)` tweens the live material; opening a piece also sets it to that piece's glaze (Yoru → Tenmoku, etc.) |
| `navOpen` | `App.vue` ref → `NavDrawer` v-model | WORKS opens; link click closes then smooth-scrolls to the section; Escape / Close returns focus to WORKS; body scroll locked via `html.modal-open` |
| `pieceOpen` + `pieceId` | `App.vue` refs → `PieceDialog` props | Row click opens dossier; Esc / backdrop / × close and return focus to the row; commission button closes and emits `{ pieceId }` |
| `commissionOpen` + `commissionPrefill` | `App.vue` refs → `CommissionDialog` props | Prefill from dossier (`pieceId`), Kiln CTA (`firingId`), Studio/footer (none); form errors, threshold checks, success receipt `HS-26-####`, reset-on-reopen |
| Engine | `window.__hana` API | `setGlaze`, `setOrbit`, `setActive`, `snapshot`, `probe`; auto-driven by rAF (or snap-on-demand under reduced motion) |

**Focus handling:** both dialogs use native `showModal()` (top layer, inert background) with explicit focus into the dialog (close button in the dossier, Name field in the inquiry, success panel after submit, alert summary after a failed submit) and manual focus return on close. The drawer traps Tab / Shift+Tab across its 7 focusable elements (Close, 4 section links, Commission, email) and restores focus to the WORKS trigger.

---

## 9. Responsive behaviour

| Viewport | What changes |
|---|---|
| **Desktop 1440×900** | Pair side by side at fit width 4.3; hero title 108px; Glaze Study copy left, vessel centre-right, tabs centred at the bottom; 5-column index rows |
| **Tablet / short landscape 844×390** | `max-height: 560px` rules: hero title 56px, scroll cue 24px line; Glaze Study hides its h2/lede and keeps the eyebrow, tabs and note; vessel pair stays side by side without the vertical drop; dialogs cap to the viewport height and scroll internally |
| **Mobile 390×844** | Yunomi tucks behind the chawan at (0.62, 0, −0.54) × 0.9 and fit width narrows to 2.78; hero title 52px; Glaze Study tabs shrink to 15.5–19px and the note reserves 3.1em; index rows collapse to numeral / name+note+meta / price, with the glaze name moved into a mobile meta line; kiln rows stack date+status / firing / detail; studio becomes single column and hides the decorative SVG; dialogs become single-column cards with `clamp` padding |
| **Reduced motion** | One static frame, no auto-rotation, no transition or animation (0.001 ms), drawer links appear immediately, scroll jumps are instant, orbit and glaze changes snap with one redraw each |

Horizontal overflow is 0 px at every scroll position (measured by a full-page sweep in all four profiles).

---

## 10. Accessibility & reduced motion

- Landmarks: `<header>`, `<main>`, `#top` hero section with the single `<h1>`, numbered `<section aria-labelledby>` for 01–04, `<footer aria-label="Footer">`, `<nav aria-label="Sections">` in the drawer and `<nav aria-label="Footer sections">`.
- Skip link (`Skip to content` → `#glaze`), visible on focus.
- Canvas: `role="img"` with a descriptive label ("A hand-thrown chawan tea bowl with a companion yunomi cup, glazed in pale celadon and turning slowly under soft studio light. Drag to turn the vessels."); `aria-hidden` on vignette, grain and decorative glaze dots.
- Glaze tabs: `role="tablist"` / `role="tab"`, `aria-selected`, roving `tabindex`, ArrowLeft / ArrowRight / Home / End, live note as `role="status" aria-live="polite"`.
- Dialogs: native `<dialog>` with `aria-labelledby`, `role="document"` cards, 42px close buttons with `aria-label`, `@cancel` handled (Escape), backdrop click handled, background scroll locked via `html.modal-open`.
- Forms: every control has a `<label for>`; errors linked with `aria-describedby` + `aria-invalid`; top-level `role="alert"` summary receives focus and lists each field; counter is plain text.
- Focus ring: `1px solid var(--accent)` with 4px offset, visible on all interactive elements; the input focus state uses a 1px chalk border + 1px chalk box-shadow.
- All text contrast meets AA: chalk 14.78:1, chalk-70 8.12:1, chalk-55 5.35:1, error tint 8.44:1; accent reserved for rules, dots, active underlines, large numerals and non-text UI (3.89:1 ≥ 3:1).
- `prefers-reduced-motion: reduce` is honoured in JS (engine static frame, drawer/nav scroll instant, reveal instantly in) and in CSS (`animation/transition-duration: 0.001ms`).

---

## 11. Performance & Zero-CLS engineering

- **Zero-CLS boot:** `main.js` awaits `document.fonts.load(...)` for Newsreader + Switzer 400/500/600 and `document.fonts.ready` before mounting, so the first paint already has final metrics. Measured CLS is **0.0000** in all four profiles (threshold < 0.02).
- **Entrances are transform/opacity only** (`v-reveal`, IntersectionObserver threshold 0.08, rootMargin −6%); no element changes box size after mount.
- **Fixed stage outside the flow:** the canvas sits in a `position: fixed` layer (no layout influence); the page's hero and Glaze Study are exactly `100svh`; below the fade the engine stops rendering entirely.
- **Idle when hidden:** the rAF loop skips work when `document.hidden` or `!state.active`.
- **Bundle:** single CSS bundle (277.5 kB incl. 246 kB inlined fonts, gzip 195 kB) + single JS bundle (595.8 kB, gzip 165 kB) + 1.2 kB HTML. No images, no icon packs, no external requests.
- **Software GL path:** DPR 0.72, 64 segments, 512² textures, ~30 fps cap, 17,920 triangles; real GPUs get DPR ≤ 1.75, 168 segments, 1024² textures, 82,272 triangles.
- **Probe API** lets CI compare actual framebuffer pixels (hash, mean RGB, lit fraction) rather than trusting DOM state.

---

## 12. Verification summary

**Run on the live URL `https://kqztsd.csb.app/` — 439 / 439 checks passed, 0 failed.**

| Profile | Viewport | Checks | Result |
|---|---|---|---|
| desktop | 1440×900 | 109 | 109 / 109 |
| mobile | 390×844 | 109 | 109 / 109 |
| landscape | 844×390 | 109 | 109 / 109 |
| reduced | 1440×900 · `prefers-reduced-motion: reduce` | 112 | 112 / 112 |

The same 439 checks also pass against the local `dist/` build.

**What the suite covers, per profile**

- **Document & build:** 2xx load (csb gate handled), title / description / theme-color / lang, palette tokens exact (`--bg #0e1a18`, `--chalk #eceae2`, `--accent #b85a44`), body paints `rgb(14,26,24)` / `rgb(236,234,226)`, Newsreader + Switzer 400/500/600 loaded from `data:font/woff2` URIs, zero Google Fonts/CDN references, zero external hosts requested, zero `<img>` elements, one `<h1>` reading `Quiet Clay` in Newsreader, canvas `role=img` with descriptive label, every button named, every `#` anchor resolves, every form control has a `<label for>`, both `<dialog>` elements present.
- **Hero restraint:** exactly 2 visible interactive elements above the fold (`a "Hana Sato"`, `button "WORKS"`); 1 visible button; visible text is only `Hana Sato WORKS Quiet Clay Scroll`; zero telemetry regex matches; zero HUD/badge/KPI/panel nodes; header = 2 children, hero = 2 children; title size/position/unclipped; wordmark top-left, WORKS top-right; hairline Scroll cue in the bottom band; 0px overflow.
- **WebGL:** engine mounted (`data-webgl="on"`), canvas fills the viewport, drawing buffer live (1036×648 desktop at soft DPR 0.72; 280×607 mobile), > 10k triangles (17,920 soft / 82,272 full), framebuffer probe lit fraction > 0.15 and mean R > 40, initial Celadon PBR values exact, live frames advancing (non-reduced) or single static frame with `running === false` (reduced).
- **Drag:** pointer down → move → up raises `yawUser` > 0.35, sets then clears `dragging`, yaw follows the target with damping, vertical drag moves the camera pitch.
- **Scroll → Glaze Study:** orbit progress 1, azimuth +0.6 rad and elevation +0.1 rad from hero pose, stage active and opaque, 4 tabs (Celadon · Tenmoku · Shino Ash · Cobalt Slip) with `tablist` semantics, initial Celadon selection and note, roving ArrowRight keyboard, hover-delta (label colour, lift, underline preview).
- **Glaze tween (all four, looping back to Celadon):** material colour within tolerance of the target hex, roughness / metalness / sheen match the table, canvas pixel mean measurably changes (Δmean > 8), aria-selected and note line update.
- **Stage fade & index:** at `#editions` stage opacity < 0.06, not active, canvas pointer-events none; section opaque slate at viewport top.
- **Edition Index:** 6 rows with name, form, glaze note, glaze dot, glaze name, year, price; header labels `Piece · Glaze · Year · Price`; hover-delta across ≥ 4 of 6 properties (background sweep, name transform, note opacity, dot fill, dot scale, numeral colour).
- **Dossier dialog:** opens with focus inside, title + 8 spec rows (dims `Ø 126 × H 76 mm`, Cone 10, Shigaraki stoneware, $420), card fits viewport, Escape closes and returns focus to the row, backdrop closes, commission CTA hands off to the inquiry prefilled with `kumo`, opening Yoru sets live glaze to Tenmoku.
- **Kiln Calendar:** 6 rows (Nov 2026 `Fired` → Sep 2027), ≥ 3 open rows, title `2026–2027`, CTA prefills firing `anagama-13`.
- **Studio & footer:** Hana Sato heading, 4 facts, Shigaraki text, decorative SVG, commission link opens dialog; 2-row footer, 5 section links, Back to top returns to scrollY 0, link hover-delta.
- **Commission inquiry:** opens from footer with focus on Name; 7 piece options, 6 budget options (1 placeholder + 5 bands), 6 firing options (any + 5 bookable); card fits viewport; submit hover-delta; empty submit → `role="alert"` "Please check 4 fields: Name, Email, Budget, Message." + 4 inline errors + `aria-invalid` on all four + focus moves to summary; invalid email + 5-char message → exactly 2 errors remain; counter `5 / 600`; valid submit → receipt with `/^HS-26-\d{4}$/`, 6 receipt rows, demo-only note, focus on success; Send another resets (name empty, counter `0 / 600`, alert gone, focus back on Name); × closes and unlocks scroll; reopening shows a fresh form; backdrop click closes.
- **WORKS drawer:** role dialog + `aria-modal`, covers the viewport, 5 entries (4 numbered links + Commission a piece), focus moves inside, scroll locked, link hover turns `rgb(184,90,68)`, focus trap cycles Tab / Shift+Tab across 7 focusables, Escape closes and returns focus to WORKS, Edition Index link closes then scrolls the section to top, Commission link closes the drawer and opens the inquiry with focus inside.
- **Cross-cutting:** full-page scroll sweep for horizontal overflow (max ≤ 1px), CLS < 0.02, reduced-motion checks (orbit snaps to 1, glaze switch snaps with one redraw and exact hex `#d6c0a8`, CSS animation duration < 0.01 ms, `scroll-behavior: auto`), zero console/page errors, zero failed network requests or ≥ 400 responses.

**Live-host notes:** first direct visits to `*.csb.app` show CodeSandbox's one-time `Yes, proceed to preview` anti-phishing interstitial and the host injects an "Open Sandbox" badge; both are preview chrome, not part of the template. The harness clicks through the gate, clears gate requests from the host filter, and filters the host's `/api/v1/sandboxes/{id}/phishing` call. Headless Chromium runs on SwiftShader software GL, so the engine runs its reduced soft-GL path (64 segments, 512² textures, DPR 0.72); real GPUs run the full-quality path.

**Reproduce**

```sh
# local dist preview (served in-process on 127.0.0.1:4498)
./hana-sato-verify/run.sh verify.mjs
CFG_FILTER=mobile MERGE=1 ./hana-sato-verify/run.sh verify.mjs
CFG_FILTER=landscape MERGE=1 ./hana-sato-verify/run.sh verify.mjs
CFG_FILTER=reduced MERGE=1 ./hana-sato-verify/run.sh verify.mjs

# live csb.app
URL=https://kqztsd.csb.app/ TAG=live CFG_FILTER=desktop ./hana-sato-verify/run.sh verify.mjs
URL=https://kqztsd.csb.app/ TAG=live CFG_FILTER=mobile MERGE=1 ./hana-sato-verify/run.sh verify.mjs
URL=https://kqztsd.csb.app/ TAG=live CFG_FILTER=landscape MERGE=1 ./hana-sato-verify/run.sh verify.mjs
URL=https://kqztsd.csb.app/ TAG=live CFG_FILTER=reduced MERGE=1 ./hana-sato-verify/run.sh verify.mjs

# delivery screenshots from the live URL
./hana-sato-verify/run.sh live-shots.mjs
```

Reports: `hana-sato-verify/verify-local.json`, `hana-sato-verify/verify-live.json` and their `.log` files.

---

## 13. 5-minute cross-profession remix guide

The engine is a generic **single-object studio still life + glaze/finish switcher** wearing a ceramics costume. Data changes re-skin most of the site; geometry and palette edits finish it.

| New profession / subject | Swap in `data/pieces.js` | 3D & layout edits | Palette / type nudge |
|---|---|---|---|
| **Matcha & tea brand (tea ware shop)** | Rename pieces to bowls/caddies; prices become product prices; calendar → seasonal releases; add "wholesale" to budgets | Keep chawan + yunomi; add a small matcha whisk silhouette in the Studio SVG; retitle `01 — The Glaze Study` → `01 — The Firing Floor` | Keep slate; swap accent to matcha `#7A8B4A`; same fonts |
| **Glassblower studio** | `GLAZES` → `Glass Tints` (`Seafoam`, `Smoke`, `Cobalt`, `Amber`); `cone` → `annealing cycle`; calendar → `Glass Calendar` | Raise yunomi height, narrow rim, raise clearcoat to 1.0 / clearcoatRoughness 0.02 and metalness 0, roughness 0.05–0.1 for glass; drop the clay foot band (set foot mesh invisible); palette → deep indigo `#0C1220` + ice `#E8F1F8` + amber `#E2A23A` | Newsreader + Switzer unchanged; accent `#E2A23A` (large text/rules only) |
| **Independent perfumer / incense studio** | `GLAZES` → scents; `PIECES` → `Eau de Parfum 50 ml`, `Extrait`, `Travel`; `CALENDAR` → `Maceration schedule` | Swap lathe vessels for a small perfume flacon (lathe profile + rectangular cap using `BoxGeometry`), lower FOV to 26°, slower spin 0.07 rad/s; note line → top/heart/base notes | Deep plum `#150D18` + bone `#EFE8DF` + saffron `#B87A44` |
| **Woodturner / furniture maker** | `GLAZES` → `Finishes` (`Raw Ash`, `Walnut Oil`, `Kaki Urushi`, `Milk Paint`); pieces → bowls, plates, spoons; cone → `Kiln-dried · 8% MC` | Replace the chawan profile with a wide turned platter and a tall box; roughness 0.35–0.6, metalness 0, clearcoat 0.25–0.6; bump scale 0.02 for grain | Warm slate `#141A17` + oat `#ECE7DC` + rust `#B85A44` (same accent) |
| **Ceramic teacher / workshop** | `PIECES` → classes or student work; `CALENDAR` → term dates with `Enrolment open` / `Full`; inquiry budgets → course fees | Keep vessels; add a second smaller cup for a "set" hero; change the dossier CTA to `Enquire about classes` | Keep palette; switch display serif to Newsreader 300 for a lighter feel |
| **Knife maker / metal workshop (damascus)** | `GLAZES` → `Blade Finishes` (`Kurouchi`, `Kasumi`, `Damascus 67`, `Mirror`); `PIECES` → gyuto, petty, nakiri; cone → `Hardened 61 HRC` | Build the pair from `ExtrudeGeometry` blade + `CylinderGeometry` handle; metalness 0.85–1.0, roughness 0.12–0.45, clearcoat 0; remove fog warm-up | Graphite `#0B0C0D` + steel `#E6E8EA` + hi-vis orange accent `#D9481F` |
| **Hand-bound bookbinder / paper studio** | `GLAZES` → `Cover Papers`; `PIECES` → folios, notebooks, slipcases; cone → `Sewn · 3-hole coptic` | Replace lathes with `BoxGeometry` book blocks (rounded spine via lathe arc), roughness 0.6–0.85, metalness 0, lower env intensity; tilt 12° | Ink `#121A1E` + paper `#EDE6D8` + red wax `#B23A2E` |

**Steps:** (1) edit `src/data/pieces.js` (glaze PBR values, pieces, calendar, studio facts, nav); (2) update `index.html` title/description/favicon and the `BRAND` object; (3) adjust profile control points in `buildProfile()` inside `src/three/studio.js` and the glaze table comments; (4) tweak `--bg`, `--chalk`, `--accent` in `src/styles/base.css`; (5) `npm run build`; (6) update the handful of copy assertions in `hana-sato-verify/verify.mjs` and run all four profiles.

---

## 14. Local development, build & deployment

```bash
cd templates/hana-sato-ceramic-vue
npm install
npm run dev        # Vite dev server
npm run build      # → dist/ (index.html + assets/index-*.js + assets/style-*.css)
npm run preview    # local preview of dist/
```

- **Vite config:** `base: './'` (portable on any sub-path), `cssCodeSplit: false`, `assetsInlineLimit: 4 MB` so the WOFF2 faces stay inside the single CSS bundle. There are no bitmap assets.
- **CodeSandbox static deploy** (`hana-sato-verify/deploy.py`): POSTs the 4 text files (`index.html`, `assets/index-*.js`, `assets/style-*.css`, `sandbox.config.json = {"template":"static"}`) as `{ files: { path: { content } } }` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`. No `package.json`, `vite.config.js` or lockfile is uploaded (those flip CodeSandbox into bundler mode). Sandboxes are create-only without an account; only the final ID `kqztsd` is shared here.
- **Fonts:** `hana-sato-verify/build_fonts.py` reads the local WOFF2 files and regenerates `src/assets/fonts.css`.

---

## 15. Credits & licences

- **Runtime:** Vue 3.5.13 (MIT) · Three.js r170 (MIT) · Vite 5.4.21 (MIT) · `@vitejs/plugin-vue` 5.2.4 (MIT).
- **Type:** **Newsreader** (Production Type, SIL Open Font License 1.1) — variable wght 200–800 with opsz 6–72. **Switzer** 400/500/600 (Indian Type Foundry, Fontshare, ITF Free Font License). Latin subsets only, inlined as data URIs; licences belong to the type foundries.
- **Assets:** none external. No photos, no 3D models, no icon packs, no CDN calls. The vessels, stoneware textures, pool of light, contact shadows, inline SVG bowl elevation, favicon and every mark are generated in code (Three.js geometry + Canvas 2D + inline SVG).
- **Content:** all names, prices, firing dates, dimensions, quotes and email addresses are fictional demo content for a portfolio template (email uses the reserved `.example` TLD).

---

## 16. Dense typo-tolerant keyword block (for main-site search)

`hana sato` `hanasato` `hana-sato` `hana sato studio` `hana sato ceramic` `hana sato ceramics` `hana sato pottery` `hana sato tea ware` `quiet clay` `quietclay` `quiet-clay` `ceramicist portfolio` `ceramic portfolio` `ceramic studio portfolio` `potter portfolio` `pottery portfolio` `ceramics template` `tea ware portfolio` `teaware template`

**Category:** Creator / Ceramicist & Tea Ware portfolio · creator portfolio · creator portfolio template · artisan portfolio · maker portfolio · ceramic artist portfolio · ceramicist portfolio template · potter portfolio template · pottery portfolio template · tea ware portfolio template · chawan portfolio · Japanese craft portfolio · Kyoto craft portfolio · minimal gallery portfolio · studio portfolio one-pager · craft studio website · maker brand site · handmade studio template · personal craft portfolio · slow craft website · Japanese ceramics website

**Subject & features:** chawan · tea bowl · yunomi · guinomi · matcha bowl · sake cup · tea ware · tea ware set · stoneware · Shigaraki stoneware · Mino stoneware · iron slip · Shigaraki · Shiga Prefecture · Kyoto · celadon · seiji · tenmoku · shino · shino ash · cobalt slip · cobalt · glaze study · glaze selector · glaze switcher · four glazes · Cone 10 · reduction · anagama · wood firing · reduction 12 · anagama 13 · shino ash 07 · celadon 22 · tenmoku 09 · anagama 14 · firing schedule · kiln calendar · edition index · six pieces · Kumo · Yoru · Asagiri · Shio · Aiiro · Hidamari · one of one · edition of 4 · edition of 6 · edition of 8 · piece dossier · dimensions · firing cone · clay body · commission inquiry · commission a piece · HS-26 reference · studio note · studio visits · tea ceremony · chadō · wabi-sabi · hand-thrown · hand-thrown ceramics

**Stack & engineering:** Vue 3 · Vue 3.5 · Vue SFC · Vue `<script setup>` · Vite 5 · Vite 5.4 · Three.js · Three.js r170 · WebGL · WebGLRenderer · LatheGeometry · MeshPhysicalMaterial · clearcoat · PMREMGenerator · RoomEnvironment · CanvasTexture · procedural texture · procedural bump map · procedural roughness map · procedural albedo · vertex colors · organic deformation · vertex normals · ACES Filmic · tone mapping · glazing · PBR · zero dependency UI · CSS custom properties · CSS grid · prefers-reduced-motion · reduced motion · native dialog · `<dialog>` · showModal · aria-modal · aria-selected · role=tablist · roving tabindex · focus trap · focus return · keyboard navigation · Escape close · backdrop close · form validation · role=alert · aria-invalid · aria-describedby · success receipt · Zero-CLS · CLS · cumulative layout shift · Hover-Delta · hover delta · hover state · 0px overflow · responsive · 1440×900 · 390×844 · 844×390 · landscape · mobile · tablet · desktop · CodeSandbox · csb.app · Define API · static template · sandbox.config.json · self-hosted fonts · WOFF2 · data URI fonts · zero Google Fonts · no CDN · no trackers · offline fonts · Newsreader · Switzer · Production Type · Fontshare · SIL OFL · ITF Free Font License · Matte Deep Celadon-Slate #0E1A18 · Soft Stone Chalk #ECEAE2 · Muted Oxblood Clay #B85A44 · dark gallery theme · quiet luxury · minimal dark website · editorial serif · Japanese minimalism · radical restraint · anti-HUD

**Effects:** real-time 3D ceramic still life · procedural chawan · procedural yunomi · lathe bowl · organic rim warp · speckled stoneware · glaze sheen · clearcoat highlight · studio three-point lighting · rim light · soft contact shadow · pool of light · auto-rotation · scroll-driven orbit · drag to rotate · pointer capture · damped rotation · live PBR material tween · glaze switcher tabs · moving underline · stage fade on scroll · hairline scroll cue · staggered drawer links · focus trap drawer · hover-highlighted index rows · row wash sweep · glaze dot fill · piece dossier dialog · kiln calendar list · commission form · HS-26 receipt · inline SVG bowl elevation · digital paper grain

**Common typos & aliases (search-normalised):** `hana sato templete` `hana sato template` `hana sato portofolio` `hana sato portfolo` `hana sato portfolio` `hana sato ceramcis` `hana sato ceramices` `hana sato potery` `hana sato teaweare` `hanna sato` `hana satoo` `quiet clay templete` `ceramic templete` `ceramic portofolio` `ceramicists portfolio` `ceramist portfolio` `poter portfolio` `pottery portofolio` `teaware portofolio` `chawan templete` `chawan portfolio` `yunomi` `yonomi` `guinomi` `guinomi cup` `matcha bowl template` `tea bowl portfolio` `celadon glaze` `celedon` `celedon glaze` `tenmoku glaze` `temmoku` `tenmuko` `shino glaze` `shino ash glaze` `cobalt slip glaze` `coblat slip` `glaze selector` `glazeware` `3d ceramic` `3d pottery` `3d bowl` `three js ceramic` `threejs pottery` `three js lathe` `lathe geometry bowl` `lathegeometry` `procedural ceramics` `vue ceramic template` `vue3 templete` `vue portofolio` `vute template` `vite templete` `vue js portfolio` `vite vue portfolio` `threejs` `three js` `three.js template` `web gl` `webgl ceramics` `pbr glaze` `clearcoat glaze` `bump map stoneware` `roughness map ceramic` `radical restraint` `anti hud` `no hud portfolio` `minimal 3d hero` `quiet hero` `gallery hero` `kiln calender` `kiln calander` `kiln schedual` `edition indx` `edition index template` `commision form` `comission inquiry` `commission form` `hover delta` `hoverdelta` `zero cls` `zero cumulative layout shift` `no layout shift` `reduced-motion` `prefers reduced motion` `awwwards style` `godly website` `landingfolio` `minimal dark portfolio` `dark green portfolio` `jade website` `clay accent website`
