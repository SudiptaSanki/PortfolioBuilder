# KuroKey Studio — Machined Aluminum & Smoked-Glass Mechanical Keyboards

> **CATEGORY TAG: `Business / Product Studio Portfolio`**
> (also indexed as: boutique product studio portfolio, hardware studio site, product configurator, custom mechanical keyboard studio template, 3D product showcase, maker workshop one-pager, commission inquiry + spec sheet site, hero interactive 3D product template)
>
> A real, usable single-page **Business / Product Studio** site for **KuroKey Studio** — a fictional boutique workshop that casts smoked-glass keycaps and mills aluminum keyboard cases in small runs. Built with **Vue 3.5 + Vite 5.4 + Three.js r170 + lucide-vue-next**.
>
> **THE HERO IS A LIVE, HAND-CODED 3D GLASS KEYBOARD** — a procedural 65% machined-aluminum chassis (chamfered beveled top frame, recessed plate, glowing light-pipe outline) carrying **63 translucent smoked-glass keycaps** with a baked legend atlas, glowing under-switch lightwells and a soft additive glow carpet. **Click any keycap or type on your real keyboard** and the matching cap depresses with spring-damped return physics, flares its lightwell and sends a soft light-pulse ripple across its neighbours. A quiet controls rail under the hero switches the backlight (*Ice / Amber / Off*) and an **off-by-default Web Audio "thock"** (three synthesized switch profiles). No external models, textures, images, fonts or CDN calls: the entire site ships as text — one HTML file, one CSS bundle (fonts inlined as data URIs) and one JS bundle.

| | |
|---|---|
| **Live preview** | **https://9wzk6v.csb.app/** (CodeSandbox sandbox id `9wzk6v`, static template) |
| **Editor** | https://codesandbox.io/s/9wzk6v |
| **Category** | **Business / Product Studio Portfolio** — a working product + configurator + commission site, not a landing-page mock |
| **Subject** | KuroKey Studio — smoked-glass mechanical keyboards; four editions (K65 Obsidian, K75 Frosted, K40 Studio, K80 Brass) |
| **Stack** | Vue 3.5 SFCs (`<script setup>`) · Vite 5.4 · Three.js r170 (`WebGLRenderer`, `MeshPhysicalMaterial`, custom tapered keycap `ExtrudeGeometry`, `PMREMGenerator` studio env, `CanvasTexture` legend atlas, `Raycaster`, soft additive glow planes) · lucide-vue-next icons |
| **Palette** | Macro Obsidian `#090A0D` · Anodized Graphite `#14161C` · Smoked Glass `#1F2430` · Crisp Alabaster `#F1F3F7` · Slate Muted `#949AA8` · Electric Cyan-Ice `#38BDF8` (backlight: Ice `#38BDF8` / Amber `#FFB454` / Off `#D7DDE8`) |
| **Type** | Chakra Petch 500/600/700 (display) · Geist 400–600 (body) · Geist Mono 400–500 (specs, curve ticks, order code) — self-hosted WOFF2 inlined as data URIs, **zero Google Fonts / CDN requests** |
| **Interactions** | 3D keycap press physics + neighbour light ripple (click, tap, real keyboard) · backlight mode switch (Ice / Amber / Off) · sound toggle (off on load; synthesized thock, 3 switch profiles) · four edition cards with orthographic SVG layout drawings → native `<dialog>` spec sheets · switch selector with animated force–travel SVG curve, actuation marker and keyboard-arrow tablist navigation · "Play this switch" sample · illustrated craft log + bill of materials · validated commission form returning `KK-26-####`, `mailto:` draft and one-tap Copy email · scroll-spy nav · `<dialog>` mobile menu sheet · scroll reveals |
| **Verification** | **503 / 503 checks passed · 0 failed** on the local `dist/` **and again on the live csb.app URL** across `1440×900` (127), `390×844` (124), `844×390` (124) and `prefers-reduced-motion` (128): 0 app console errors, 0 external requests, 0 px overflow at top / mid / bottom, CLS 0.000, 63-key WebGL scene, keyboard + pointer key presses, light ripple, Ice/Amber/Off backlight, sound off-on-off, dialog Escape/backdrop/×/CTA, switch tabs (click + arrow keys), form validation → `KK-26-####` → `mailto:` → clipboard copy → reset, mobile `<dialog>` menu, 44 px targets, Hover-Delta, reduced-motion idle loop stops |
| **Screenshots** | `downloads/kurokey-obsidian-live.png` (1440×900 live hero) · `downloads/kurokey-obsidian-specs.png` (1440×900 Editions / switch curve) · `downloads/kurokey-obsidian-mobile.png` (390×844 live mobile hero) |
| **Build** | `npm install && npm run build` → `dist/` (≈ 795 KB total: ~649 KB JS + ~145 KB CSS incl. 5 inlined WOFF2 faces, 0 bitmap assets) |

> **Fictional sample content.** KuroKey Studio, its four boards, prices, lead times, switch measurements, process notes, "Portland, Oregon" workshop line and `hello@kurokey.studio` are illustrative demo data written for this template. Nothing here is a real company, product record or person. Everything renders from `src/data/catalog.js`.

---

## 1. What makes this a usable **Business / Product Studio Portfolio**

A boutique hardware workshop needs to prove the object exists, let a buyer play with it, quantify the variants, explain why it costs what it costs, and open a conversation. Each section does one of those jobs, and every control works.

| # | Section (id) | Job | What is actually inside |
|---|---|---|---|
| 1 | **Hero** (`#top`) | Show the product; let people press keys | Full-bleed Three.js stage: 65% chassis (16.3 × 6.3 units) with chamfered extruded top frame + bottom case + recessed plate + inner light-pipe outline; 63 smoked-glass keycaps (5-sculpt rows, tapered + chamfered), legend atlas (8×8 cells, Chakra Petch), 63 under-switch lightwells, additive glow carpet, desk shadow + accent spill; low-angle camera with pointer parallax and gentle drift; quiet copy: `KuroKey`, *Machined aluminum and smoked-glass boards.*, `Explore build` |
| 2 | **Controls rail** (`#controls`) | Quiet interface for the 3D stage | One hairline strip, three cells: *Try it* hint + spec line · **Backlight** segmented text buttons *Ice / Amber / Off* (each with a colour dot, `aria-pressed`) · **Sound** toggle (`Sound off` / `Sound on`, `aria-pressed`) |
| 3 | **Editions** (`#editions`) | Four SKUs, one chassis language | 2×2 card grid — **K65 Obsidian** ($489) · **K75 Frosted** ($559) · **K40 Studio** ($329) · **K80 Brass** ($689). Each card: live **orthographic SVG top-view layout** generated from `LAYOUTS[k65|k75|k40|k80]` (63 / 83 / 43 / 87 keys; accent-filled `esc`/`enter`), layout + "from $…" meta, name, tagline, `Spec sheet ↗`. The entire card is a real `<button>` target (accessible name "Open the K65 Obsidian spec sheet") |
| 4 | **Spec sheet `<dialog>`** | Due diligence | Native modal per edition: layout kicker, name, large layout drawing, blurb, 8-row spec table (Layout, Plate, Mount, Acoustics, Finish, Weight, Lead, Switches), "Who it suits", "In the box" checklist, price + lead time, **Commission this board** (closes dialog → pre-fills the form → scrolls + focuses Name), fine-print. Escape / backdrop click / × all close; inner sheet scrolls with `overscroll-behavior: contain`; page scroll locked via `html.modal-open` |
| 5 | **Switches & acoustics** (`#switches`) | Quantify the feel | Accessible tablist with three switch cards — **Graphite T1** (Tactile), **Glass L1** (Linear), **Frost S1** (Silent); left: SVG **force–travel chart** (0–4.2 mm × 0–84 gf grid, Catmull-Rom smoothed curve, gradient area, dashed actuation guides, pulsing marker, callout "50 gf at 2.0 mm", redraw animation on change); right: name + type tag, tagline, blurb, 6-row spec grid (Actuation force, Pre-travel, Actuates at, Total travel, Bottom-out, Sound), Best-for line, **Play this switch** button (turns sound on if off + plays that switch's synthesized thock). ←/→/↑/↓/Home/End move the selection |
| 6 | **Craft & materials** (`#craft`) | Explain the price | Three process rows — **Glass casting**, **CNC chamfering**, **Gasket mount** — each with a hand-authored line-art SVG cross-section/diagram, lede, body and a margin note; then **Bill of materials** (6 rows: Case, Keycaps, Plate, Gaskets, Springs, Stabilisers) + run-size/shipping note |
| 7 | **Commission** (`#commission`) | Convert | Intro + "What happens next" list + plain email link; inline validated form (Name, Email, Board select, Switch select, optional Notes ≤ 600 chars). Client validation on blur + submit, inline errors with `role="alert"`, `aria-invalid`, focus jumps to the first bad field. Success panel: reference **`KK-26-####`**, summary table, **Open email draft** (`mailto:hello@kurokey.studio?subject=…&body=…`), **Copy email** (clipboard API + `execCommand` fallback, "Copied" feedback + live region), **Start another request** |
| 8 | **Footer** | Close cleanly | Wordmark + one-line workshop description, 4 section links, email + reply time, `© 2026 KuroKey Studio. A fictional workshop — demo content only.`, `Back to top` |
| — | **Header** | Navigation | Fixed, transparent over the hero → blurred hairlines after 16 px scroll; wordmark; 4 plain-text nav links with scroll-spy underline (`aria-current`); ≤ 860 px: **Menu** button opening a full-screen native `<dialog>` sheet with 44 px+ targets (Escape / × / backdrop / link click closes, link click scrolls to the section) |

Nothing is decorative-only: every swatch, chip, marker, toggle and CTA maps to a tested handler.

---

## 2. Hero architecture — the procedural Three.js glass keyboard

**Engine:** `src/three/kurokey.js` — `createKurokeyHero({ canvas, stageEl, reducedMotion }) → { api, dispose }`
**Vue host:** `src/components/HeroStage.vue` (falls back to an inline SVG layout drawing + note if WebGL cannot start)
**Styles:** `src/styles/hero.css`

### 2.1 Scene inventory (zero external assets)

| Element | Count / construction | Implementation |
|---|---|---|
| Bottom case | 1 extruded rounded-rect (16.3 × 6.3, r 0.44, bevel 0.06) | `ExtrudeGeometry` → `MeshStandardMaterial` (color `#181b23`, metalness 0.88, roughness 0.34) |
| Top frame | 1 extruded rounded ring with a rounded-rect hole (inner 15.34 × 5.34) + 0.04 bevel | `Shape` + `Path` hole; the bevel is the chamfered top edge |
| Plate | 1 plane 15.34 × 5.34 at y = 0.304 | `MeshStandardMaterial` near-black, semi-metallic |
| Light-pipe outline | 1 `LineLoop` around the key field at frame-top height | `LineBasicMaterial` tinted by the active backlight, `toneMapped: false` |
| Glow carpet | 1 additive plane 18.5 × 9.0 over the plate | radial-gradient `CanvasTexture`, opacity follows press ripple |
| Desk shadow + accent spill | 2 planes 36 × 22 / 30 × 17 under the board | black radial texture + additive accent halo |
| Keycaps | **63** meshes (`HERO_LAYOUT`, 5 rows, 15 units wide) | Cached tapered `ExtrudeGeometry` per (width, row-sculpt height): rounded-rect profile + bevel → rotate flat → top narrowed by `1 − 0.13·t^1.35` → recomputed normals. `MeshPhysicalMaterial`: color `#1f2531`, opacity 0.8, clearcoat 0.9, ior 1.46, envMapIntensity 1.35, per-key emissive accent |
| Legends | 63 `PlaneGeometry` quads (text keys only) parented to caps | Single 2048 × 1024 `CanvasTexture` atlas (8 × 8 cells of 256 × 128 px) drawn at runtime with Chakra Petch 600; each quad gets a centred UV sub-rect so glyph aspect never stretches; `renderOrder = 10` so legends sit over the translucent glass |
| Lightwells | 63 planes `(w − 0.16) × 0.74` under the caps | Per-key `MeshBasicMaterial`; colour = accent × `(0.5–0.62 + glow·2.6)` (or neutral white in Off mode) |
| Environment | PMREM studio from 5 emissive planes (overhead softbox, cool right strip, cyan left kicker, front fill, rear bounce) | `PMREMGenerator.fromScene()` → `scene.environment`, intensity 0.9 |
| Lights | key directional `#e6efff` 2.5, cool rim `#86b8ff` 1.5, fill 0.7, ambient 0.7, accent point light (top-front) | `ACESFilmicToneMapping`, exposure 1.08, alpha canvas |

**World space:** X = 15 key units + bezel, Z = 5 rows, Y = up. Board group yaw −0.2 rad (desktop) / −1.18 rad (portrait phone) / ≥ 2.0-aspect landscape −0.2 with the board shifted right and down.

### 2.2 Keycap press physics & ripple

Each key holds `{ press, vel, target, glow }`. Per frame (`dt ≤ 0.05 s`):

```
acc = −1500·(press − target) − 50·vel     // spring–damper, damping ratio ≈ 0.65
vel += acc·dt ; press += vel·dt           // clamped [0, 1.25] with soft bounce
mesh.position.y = baseY − 0.17·press      // 0.17-unit travel
```

On a fresh press: `vel += 5.5`, `glow = 1`, global `ripple = 0.55`, and every key within 2.0 units gets `glow = max(glow, 0.72·(1 − d/2)^1.25)` — the **light-pulse ripple** across neighbours. Glow decays exponentially (×3.9 / s), caps flare `emissiveIntensity` 0.045 → ~0.6, lightwells triple in brightness, and the carpet + outline + point light pulse with `ripple`.

- **Pointer:** `pointerdown` raycasts the 63 cap meshes → press; `pointerup` / `pointercancel` / `pointerleave` releases. Hover sets the cursor (mouse only). `touch-action: pan-y` keeps mobile scroll working; a cancelled touch releases cleanly.
- **Keyboard:** `window` `keydown` / `keyup` map `KeyboardEvent.code` 1:1 to the 63 caps (`KeyA`, `Digit5`, `Space`, `ArrowUp`, `Backspace`, `BracketLeft`, …). Ignored while typing in a form field, while any `<dialog>` is open, on auto-repeat, or with Ctrl/Alt/Meta; blur releases everything.
- **Backlight modes:** `setMode('ice' | 'amber' | 'off')` blends the accent colour over ~0.2 s across every lightwell, cap emissive, the outline line, carpet, spill, point light and the `--glow` CSS variable on the hero. *Off* switches the base glow to zero and lets pressed keys flash neutral white.
- **Sound (off on load):** the toggle is the only way to create the `AudioContext` (plus "Play this switch", itself a click). `playSwitchSound(id)` layers a sine body sweep (150→60 Hz tactile, 190→82 Hz linear, 128→54 Hz silent), a filtered noise knock (bandpass 760 / 1450 Hz, lowpass 360 Hz) and an optional 3.2 kHz click (none for silent), each with exponential gain envelopes on a 0.85 master gain. Throttled to one sound per 24 ms.
- **Camera:** per-aspect presets (`aspect < 0.82` portrait: diagonal board, `0.82–1.25`, `≥ 2.0` short landscape, else desktop); distance from horizontal span `showW` and `fov`; pointer parallax ±0.55 world units × drift factor; gentle sine drift (`drift` accumulator). All parallax and drift are disabled under `prefers-reduced-motion`.
- **Loop control:** `requestAnimationFrame` loop pauses when the canvas leaves the viewport (`IntersectionObserver`) or the tab hides. On **software GL** (SwiftShader / llvmpipe) idle redraws are skipped (`update()` returns whether anything moved — physics, pointer parallax or colour blend — and a dirty flag covers one-off events), so idle frames never hog the main thread while the visitor scrolls; the loop itself keeps ticking and logs `loops` separately from rendered `frames`. **`prefers-reduced-motion`** uses real-time dt (springs sub-stepped at ≤ 20 ms) and renders **only while physics is unsettled**, then stops (verified: `frames`/`loops` stop increasing while idle, key press wakes them, release settles and stops again).
- **Debug API:** `window.__kurokey` = `{ getDebug(), pressKey(code, down), releaseKey(code), tapKey(code), keyPoint(code), setMode(mode), setSound(on), setSwitch(id), playSwitchSound(id), setPointer(x,y), renderNow(), dispose() }`; `window.__kurokeyReady = true` once mounted. `getDebug()` returns `{ webgl, softGL, renderer, keys, codes, pressed, maxDepth, glowSum, ripple, mode, soundOn, interactions, frames, visible, reducedMotion, width, height, aspect, yaw, camera, accent, audio }`.

### 2.3 Framing & resilience

| Profile | Yaw | FOV | `showW` | Result |
|---|---|---|---|---|
| Desktop 1440 × 900 (1.60) | −0.20 | 28° | 14.6 | Macro crop: esc→enter block fills the lower two-thirds; copy sits in the dark upper third |
| Landscape phone 844 × 390 (2.16) | −0.20 | 28° | 14.9 | Copy in the top-left dark corner; board runs diagonally off the right edge |
| Portrait phone 390 × 844 (0.46) | −1.18 | 30° | 7.2 | Board stands on its diagonal and fills the column below the copy |

- **Fallback:** any WebGL throw → `fallback = true` → inline SVG keyboard + "3D preview unavailable in this browser — showing a static layout." and `emit('ready', null)`.
- **Software rasteriser (SwiftShader / llvmpipe):** detected via `WEBGL_debug_renderer_info` → DPR capped at 1, `softGL: true` in debug. Real GPUs run DPR up to 2.
- **Boot order:** `src/main.js` explicitly loads the five inlined WOFF2 faces (`document.fonts.load`) before `createApp().mount('#app')` — first paint has final font metrics (Zero CLS) and the canvas legend atlas draws with real Chakra Petch glyphs.

---

## 3. Distinct effects vocabulary (this template's own signature)

| Effect | Where | Implementation |
|---|---|---|
| Spring-damped keycap press | 3D hero | Semi-implicit spring (`k = 1500, c = 50`), cap travel 0.17 u, soft over-travel clamp |
| Neighbour light ripple | 3D hero | Distance-weighted glow injection to all keys within 2.0 u + global ripple oscillator on carpet/outline/point light |
| Lightwell flare | 3D hero | Per-key `MeshBasicMaterial` colour HDR multiply (3-way exponential decay) |
| Glass legend atlas | 3D hero | Runtime 2048 × 1024 canvas, 64 cells, UV sub-rect per key quad (aspect-preserving) |
| Backlight cross-fade | 3D + CSS | `Color.lerp` (k = 6.5/s) across 63 lightwells, 63 cap materials, line, carpet, spill, light + `--glow` var |
| Curve redraw on switch change | Switches | `pathLength="1"` + `stroke-dashoffset` keyframes keyed on the active switch |
| Catmull-Rom force–travel curves | Switches | Hand-written smooth-path builder in `SwitchSection.vue` (no chart library) |
| Actuation pulse ring | Switches | SVG circle with `transform-box: fill-box` scale+opacity keyframes |
| Card accent bloom + lift | Editions | `color-mix()` accent border/shadow + `translateY(-4px)` + layout-key stroke tint |
| Orthographic layout drawings | Editions + dialog | Data-driven SVG (`LAYOUTS`), viewBox auto-sized, accent `esc`/`enter` |
| Dialog scale-in | Spec sheet, menu sheet | `@keyframes spec-in` (opacity + `translateY(10px) scale(0.975)` → none) — never `scale(0)` |
| Scroll reveal | Sections | `IntersectionObserver` adds `.is-in` → opacity + `translateY(16px)` (transform/opacity only → Zero CLS) |
| Scroll-spy underline | Header nav | `IntersectionObserver` with `-42% / -52%` root margin → `aria-current` + `.is-active` |
| Header glass-on-scroll | Header | `.is-scrolled` at `scrollY > 16`: rgba obsidian + `backdrop-filter: blur(16px)` + hairline |
| Page grain | Whole page | Inline SVG `feTurbulence` data-URI at 4.5 % opacity (`body::after`) |
| Mobile menu sheet | `<dialog>` | Native modal, slide-down fade 260 ms, scroll locked via `html.menu-open` |
| Copy-email feedback | Commission | Clipboard API → `execCommand('copy')` fallback → "Copied" + live-region line |

---

## 4. Design system tokens

### 4.1 Colour (60–30–10 — Obsidian Glass + Single Electric Accent)

| Role | Token | Hex | Use |
|---|---|---|---|
| 60 % dark field | `--obsidian` | `#090A0D` | Page background, hero base |
| 30 % surface | `--graphite` / `--graphite-2` | `#14161C` / `#1A1D26` | Cards, dialogs, panels |
| 30 % surface lift | `--smoked` | `#1F2430` | Keycap base, stepper wells |
| 10 % accent | `--accent` | `#38BDF8` | CTA, active states, backlight *Ice*, curve, focus ring |
| Accent hover | `--accent-strong` | `#7DD3FC` | Primary hover, code readouts, mail links |
| Ink on accent | `--accent-ink` | `#05121B` | Text on primary buttons |
| Text primary | `--alabaster` | `#F1F3F7` | Headings, key values |
| Text secondary | `--body` | `#B4BAC7` | Paragraph copy |
| Text tertiary | `--slate` | `#949AA8` | Labels, captions, ticks |
| Hairline | `--hairline` / `--hairline-strong` | `rgba(241,243,247,.10/.20)` | Dividers, input borders |
| Backlight *Amber* | — | `#FFB454` | Optional second backlight |
| Backlight *Off* | — | `#D7DDE8` | Neutral press flash |
| Edition accents | data | `#38BDF8` / `#9BB8D6` / `#C8A96B` / `#E0B36A` | Esc/enter key fills, card hover bloom, dialog art glow |

Harmony: cool split-complementary (cyan 199° against a blue-violet graphite field) with amber as the single warm counterweight — one accent family per state, no gradients on text.

### 4.2 Typography

| Face | Licence | Weights | Role | Fallback stack |
|---|---|---|---|---|
| **Chakra Petch** | SIL OFL 1.1 (Cadson Demak) | 500 / 600 / 700 | Wordmark, hero title, section titles, card names, dialog titles, mobile menu links | `'Segoe UI', system-ui, sans-serif` |
| **Geist** | SIL OFL 1.1 (Vercel) | variable 400–600 | Body, nav, buttons, forms, captions | `'Inter', system-ui, sans-serif` |
| **Geist Mono** | SIL OFL 1.1 (Vercel) | variable 400–500 | Spec tables, curve ticks, order code `KK-26-####`, meta, diagram labels | `ui-monospace, Menlo, monospace` |

Scale: hero title `clamp(60px, 9.4vw, 124px)` · section title `clamp(32px, 4.4vw, 54px)` · card name `clamp(24px, 2.4vw, 32px)` · body 15–17 px / 1.6–1.7 · small 12.5–13.5 px. All prices, dates, codes and table numbers use `font-variant-numeric: tabular-nums`; all headings `text-wrap: balance`; paragraphs `text-wrap: pretty`.

### 4.3 Space, radii, motion

- Radii (concentric): card `26px` → art panel `12px` (14 px padding + 1 px border); switch panel `28px` → chart `14px`; dialog `26px` → art `16px`; inputs/buttons `12px` → segmented inner `9px`; chips `8px`.
- Spacing: wrap `min(1180px, 100% − 2·clamp(20px, 4.4vw, 64px))`; section padding `clamp(76px, 9.5vw, 136px)`; header 68 px (60 px ≤ 640 px).
- Motion: `--ease-out: cubic-bezier(.22,.8,.26,1)` for UI opens; `--ease-spring: cubic-bezier(.34,1.4,.5,1)` for the wordmark mark; opens 220–300 ms, exit instant; focus rings immediate; all transforms/opacity respects `prefers-reduced-motion`.
- Elevation: layered transparent `box-shadow` on primary button, edition hover and dialog; borders for structure (hairlines), `1px solid transparent` under shadows for forced-colors.
- Icons: `lucide-vue-next` only, `1.5–2` stroke, always `currentColor`: `ChevronDown`, `Menu`, `X`, `Check`, `CheckCircle2`, `AlertCircle`, `ArrowRight`, `ArrowUpRight`, `ArrowLeft`…, `Mail`, `Copy`, `Play`, `RotateCcw`, `Volume2`, `VolumeX`.

### 4.4 Craft-rule compliance map

| Rule | Where it lives |
|---|---|
| Hover only on hover-capable pointers | Every `:hover` rule in `base.css`, `header.css`, `sections.css` is wrapped in `@media (hover: hover)` |
| `-webkit-tap-highlight-color: transparent` | All buttons, tabs, card buttons, links, canvas |
| `overscroll-behavior: contain` | `.spec-dialog`, `.spec-dialog__inner`, `.menu-sheet` |
| `≥ 44 × 44 px` targets | `.btn` 48, `.seg__btn` 44, `.sound-btn` 46, `.switch-tab` 58, `.icon-btn` 44, `.menu-btn` 44, `.menu-sheet__link` 68, `.site-nav__link` 44, `.wordmark` 44, footer links 44, `.commission__mail-link` 44, `.confirm__reset` 44, `.link-quiet` 44 — asserted in the harness |
| `aspect-ratio` on media | Edition art `2.45`, dialog art `2.6`, craft diagrams `360/210`, curve `560/340`, hero canvas fills a `100svh` fixed stage |
| Zero CLS | fonts awaited before mount, `font-display: block`, fixed hero stage, fixed `aspect-ratio` art boxes, reveals animate only opacity/transform, `text-wrap: balance` reserved heights — measured max CLS 0 |
| No fake telemetry / HUD / eyebrows / 01-02-03 / arrow spam | Hero contains one title, one line, one link; no coordinates, FPS, counters, KPI strips or stacked pills anywhere; the only arrow glyph is the single `ArrowUpRight` on "Spec sheet" (`→` appears once in the title's own meaning) |
| One icon library | `lucide-vue-next` (single dependency) |

---

## 5. Content model — everything is data

`src/data/catalog.js` is the single source of truth:

| Export | Drives |
|---|---|
| `NAV_LINKS`, `STUDIO_EMAIL` | Header, mobile sheet, footer, `mailto:` |
| `BACKLIGHT_MODES` | Controls rail segmented switch |
| `LAYOUTS` | Four orthographic SVG drawings (edition cards + dialog) |
| `HERO_LAYOUT` | The 3D board: `[KeyboardEvent.code, legend, width]` per key (63 entries) |
| `EDITIONS` | Cards, dialog spec tables, form board select, commission pre-fill |
| `SWITCHES` | Tablist, force–travel curves (sample points), spec grid, sound profile ids |
| `CRAFT_STEPS`, `MATERIALS` | Craft log text + bill of materials |
| `FORM_BOARDS`, `FORM_SWITCHES` | Commission form selects |

Changing a price, a spec value, a curve sample or a piece of copy is a one-line edit — no markup hunting.

---

## 6. File tree

```
templates/kurokey-obsidian-3d-vue/
├── index.html                      meta, inline SVG favicon, title
├── package.json                    vue 3.5 · three 0.170 · lucide-vue-next · vite 5.4
├── vite.config.js                  base './', single CSS bundle, inline assets
├── sandbox.config.json             {"template":"static"} for csb.app
├── README.md
└── src/
    ├── main.js                     font preload → mount
    ├── App.vue                     engine state, backlight/sound, dialog routing, reveals
    ├── assets/fonts.css            5 self-hosted WOFF2 faces as data URIs (generated)
    ├── data/catalog.js             all copy, layouts, editions, switches, craft, materials
    ├── three/kurokey.js            Three.js engine (scene, physics, audio, API)
    ├── components/
    │   ├── SiteHeader.vue          wordmark, scroll-spy nav, menu trigger
    │   ├── MobileMenu.vue          <dialog> sheet menu
    │   ├── HeroStage.vue           canvas host + WebGL fallback + hero copy
    │   ├── ControlStrip.vue        Try it · Backlight · Sound rail
    │   ├── EditionLayout.vue       data-driven SVG layout drawing
    │   ├── EditionsSection.vue     2×2 edition cards
    │   ├── BoardDialog.vue         native <dialog> spec sheet
    │   ├── SwitchSection.vue       tablist + force–travel curve + specs
    │   ├── CraftSection.vue        3 illustrated process rows + materials
    │   ├── CommissionSection.vue   validated form → KK-26-#### / mailto / copy
    │   └── SiteFooter.vue          quiet footer
    └── styles/
        ├── base.css                tokens, reset, primitives, reveal, reduced motion
        ├── header.css              header, nav, mobile sheet
        ├── hero.css                hero stage, copy, fallback, responsive rules
        ├── sections.css            all scrolled sections + footer
        └── dialogs.css             spec sheet dialog
```

---

## 7. Five-minute cross-profession remix guide

The whole site is a *"boutique hardware studio with four SKUs, three measurable qualities and a commission form"*. To repurpose it, swap one data file, the accent colour and the craft illustrations — the 3D stage, physics and forms stay untouched.

| Become… | Keep | Swap in `catalog.js` | Swap visuals / tokens | 3D stage tweak |
|---|---|---|---|---|
| **Analog synth / pedal workshop** | 4 editions, 3 tabs, commission form | Editions → *Four synth voices* (mono, poly, modular, drone); Switches → **envelope curves** (attack/decay/release sweep — reuse the same sample-point chart); Craft → PCB assembly, anodised knobs, calibration | Accent `#F97316` hot orange, keep obsidian; diagrams → knob + waveform | `MODE_COLORS` → `{ ice: '#F97316', amber: '#FDA4AF', off: '#D7DDE8' }`; legends in `HERO_LAYOUT` → note names on a 16-step pad grid |
| **Ceramic tableware studio** | Section flow | Editions → dinnerware sets (bowl, plate, mug, serving); Switches → **glaze firing curves** (temperature vs time, 3 clays); Craft → throwing, trimming, glaze firing | Accent `#B4C6E7` celadon; background obsidian→deep ink `#0C1014`; keycaps read as glazed tiles | Lower `CAP_TRAVEL` to 0.1, raise opacity to 0.92, `MODE_COLORS` → porcelain white / cobalt / off |
| **Independent watchmaker** | Editions, spec dialogs, commission | Editions → 4 calibres; Switches → **mainspring torque curves**; Craft → case machining, hand-bevelling, regulation | Accent `#E6C15A` gilt, remove cyan; Chakra Petch → keep, swap Geist Mono for numbers | Yaw −0.35, elevate 0.6, replace `HERO_LAYOUT` with a 6×6 grid of square dial indices; `MODE_COLORS` → lume green |
| **Espresso machine maker** | Controls rail, editions, commission | Editions → 4 machines; Switches → **pressure-profile curves** (9 bar flat, declining, blooming); Craft → boiler, group head, bodywork | Accent `#E85D3D`; diagrams → portafilter cross-section | Keep board as the "touch pad" control panel; `MODE_COLORS` → red / amber / off |
| **Optical / camera lens workshop** | Switches curve chart, spec sheet | Editions → 4 primes; Switches → **focus-throw curves**; Craft → glass grinding, cementing, coating | Accent `#6EE7B7` (coated green); grain 6 % | `MODE_COLORS` → green / violet / off; raise `envMapIntensity` 1.6 for glassier caps |
| **Field-recorder / audio gear maker** | Everything | Editions → 4 recorders; Switches → **microphone polar patterns** (draw as radial SVG in the same panel); Craft → CNC shell, preamp, calibration | Accent `#FACC15` signal yellow | `MODE_COLORS` → amber meter / green / off |

Checklist when remixing: ① `catalog.js` copy + specs ② `--accent` / `--accent-rgb` in `base.css` ③ `MODE_COLORS` + cap/well colours in `kurokey.js` ④ `index.html` title/description/favicon ⑤ craft SVG labels in `CraftSection.vue` ⑥ re-run the verification harness.

---

## 8. Accessibility notes

- Single `<h1>` ("KuroKey"); sections use `<h2>` → cards/steps `<h3>` → dialog sub-heads `<h4>`.
- Native semantics: `<header>`, `<nav aria-label>`, `<main>`, `<section aria-labelledby>`, `<footer>`, `<dialog>` (modal, native focus trap + Escape), `<dl>` for specs, `<ol>`-like steps as `<article>`s.
- Switch tablist follows the WAI-ARIA tabs pattern: `role="tablist"`, `role="tab"`, `aria-selected`, roving `tabindex`, `aria-controls` → `role="tabpanel"`, arrow/Home/End keys.
- Form: every field has a visible `<label>`, `aria-invalid`, `aria-describedby` pointing at a `role="alert"` error line; submit focuses the first invalid field; success panel is `role="status" aria-live="polite"` and focuses its heading; copy feedback lives in an `aria-live="polite"` line.
- 3D canvas: `role="img"` + descriptive `aria-label`; the Controls rail provides the non-pointer path to backlight and sound; keyboard input mirrors the board; a static SVG fallback exists.
- Focus: `:focus-visible` 2 px `#7DD3FC` ring with 3 px offset, never tweened; `outline-offset: -4px` inside the full-card button; dialog close is first in DOM order.
- Colour: all body/label text ≥ 4.5:1 on obsidian (`#B4BAC7` ≈ 9.6:1, `#949AA8` ≈ 6.1:1); accent `#38BDF8` on `#05121B` ≈ 9.8:1.
- Reduced motion: `prefers-reduced-motion: reduce` zeroes transitions/animations, stops scroll reveals, kills parallax/drift, and the engine renders only while physics is busy.

---

## 9. Performance

- One JS bundle (~649 KB, ~182 KB gzip; Three.js r170 is ~60 % of it) + one CSS bundle (~145 KB, ~92 KB gzip; ~111 KB of that is the 5 inlined font faces).
- Zero runtime requests after load: no Google Fonts, no image CDN, no favicon request (data URI), no analytics.
- 63 keycaps share ~22 cached geometries; legends share one atlas texture + one material; lightwells are the only per-key materials (already needed for the ripple).
- No shadow maps, no post-processing passes, no transmission pass (translucent glass is faked with clearcoat physical material + emissive + lightwells) — chosen for predictable 60 fps on integrated GPUs and workable SwiftShader captures.
- Render loop pauses off-screen and when hidden; DPR capped at 2 (1 on software GL); on software GL idle frames skip WebGL redraws entirely (see §2.2).
- Hero stage is `height: 100svh` with an absolutely positioned canvas → no layout shift when WebGL boots.

---

## 10. Run, build, deploy

```bash
cd templates/kurokey-obsidian-3d-vue
npm install            # vue, three, lucide-vue-next, vite, @vitejs/plugin-vue
npm run dev            # local dev server
npm run build          # → dist/ (index.html + one CSS + one JS, all text)
```

**CodeSandbox static deploy (Define API):** POST the contents of `dist/` as `{ files: { "index.html": { content }, "assets/…": { content }, "sandbox.config.json": { content: "{\"template\":\"static\"}" } } }` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`. The build is 100 % UTF-8 text (fonts are base64 inside the CSS), so no binary handling is needed. Do **not** include `package.json` / `vite.config.js`.

---

## 11. Verification

Run with the `kurokey-verify` harness (Playwright + Chromium headless shell, SwiftShader):

| Profile | Viewport / mode | Local `dist/` | Live `https://9wzk6v.csb.app/` |
|---|---|---|---|
| Desktop | 1440 × 900 | **127 / 127** | **127 / 127** |
| Mobile | 390 × 844, touch | **124 / 124** | **124 / 124** |
| Landscape | 844 × 390, touch | **124 / 124** | **124 / 124** |
| Reduced motion | 1440 × 900, `prefers-reduced-motion: reduce` | **128 / 128** | **128 / 128** |
| **Total** | | **503 / 503 · 0 failed** | **503 / 503 · 0 failed** |

Checks cover: zero console/page errors & failed requests; zero external font/CDN requests; zero `<img>`; WebGL ready with 63 keys; font metrics; CLS < 0.02; 0 px horizontal overflow at top / mid / bottom; real wheel scroll & section ordering; keyboard press (`maxDepth`, `glowSum`, `interactions`), pointer click on a raycast cap, release return; backlight Ice → Amber → Off → Ice (debug mode + accent + CSS var); sound stays off until toggled (no `AudioContext` before the click), toggles on/off, plays without error; reduced-motion idle loop stops and wakes on press; edition cards (names, prices, SVG key counts); Hover-Delta on card / nav / button / tab; spec dialog open / content / Escape / backdrop / × close / focus lock; "Commission this board" → prefill + scroll + focus; keyboard disabled while dialog open; switch tabs via click and via arrow keys → curve `d` changes, callout & specs update; "Play this switch" turns sound on; craft steps & materials; form validation (empty, bad email, valid → `KK-26-####`, summary, `mailto:` subject/body, copy-email clipboard content, reset); header scroll state + scroll-spy; mobile menu open / Escape / link scroll; all touch targets ≥ 44 px; tap-highlight transparent; no fake-telemetry strings; single H1; fonts applied.

Final measured results (harness: `kurokey-verify/verify.mjs`, raw JSON in `kurokey-verify/verify-{local,live}-{profile}.json`):

- **Console errors:** 0 on every run (live CodeSandbox host chatter filtered; no app errors). **External requests:** 0; **Google Fonts requests:** 0.
- **CLS:** `0.000` on all four profiles; **horizontal overflow:** 0 px at top, mid-scroll and bottom; document height 6,461 px desktop / 8,797 px mobile.
- **3D scene:** WebGL ready, 63 keycaps; `KeyG` hold → `maxDepth > 0.12`, `glowSum > 1.15` (pressed cap + neighbour ripple), release → back under 0.035; raycast click/tap on `KeyK` increments `interactions`; parallax moves the camera on desktop and stays put under reduced motion.
- **Backlight:** Ice `#38bdf8` → Amber `#ffb454` → Off `#d7dde8` (pressed keys still flash neutral in Off) → Ice restored; `--glow` CSS variable follows every mode.
- **Sound:** `soundOn:false` and no `AudioContext` at boot; strip toggle flips on/off; "Play this switch" switches sound on and syncs the strip.
- **Dialog:** K65/K75/K80 content, 8 spec rows, layout drawing inside its panel, fully inside the viewport, Escape / backdrop / × close, body scroll lock on/off, keys ignored while open, "Commission this board" closes → scrolls → pre-fills `k40-studio` → focuses Name.
- **Switches:** Graphite T1 default (`50 gf at 2.0 mm`), click Glass L1 (`45 gf at 2.0 mm`, 4.0 mm, 62 gf), ArrowRight → Frost S1 (`42 gf at 2.0 mm`, 3.7 mm, 55 gf, muted thud), Home → back to first; curve `d` changes every time; dot placed on the actuation point.
- **Form:** empty submit blocks (3 errors, focus Name), bad email caught (+`aria-invalid`, `aria-describedby`), valid submit → `KK-26-####`, summary, `mailto:` subject/body decoded and checked, clipboard content verified, "Copied" feedback, reset empties all fields; typing in fields does not press 3D caps.
- **Craft diagrams:** every SVG `<text>` label's bounding box stays inside its 360 × 210 viewBox.
- **A11y:** every visible button/tab/nav/card target ≥ 44 px tall, tap-highlight transparent, canvas has `role=img` + label, all buttons named, all meaningful SVGs labelled, single `<h1>`, `lang=en`.
- **Copy audit:** no telemetry/FPS/coordinate strings, no ALL-CAPS eyebrows, ≤ 2 arrow glyphs, ≤ 2 middle dots.
- **Screenshots (captured from the live URL):** `downloads/kurokey-obsidian-live.png`, `downloads/kurokey-obsidian-specs.png`, `downloads/kurokey-obsidian-mobile.png`.

---

## 12. Dense typo-tolerant keyword & search index

**Primary keywords:** glass keyboard · glass keyboard 3d · mechanical keyboard · mechanical keyboards · custom mechanical keyboard · custom keyboard studio · smoked glass keycaps · translucent keycaps · transparent keycaps · glass keycaps · obsidian keyboard · obsidian glass keyboard · kurokey · kurokey studio · KuroKey Studio · machined aluminum keyboard · aluminium keyboard · CNC keyboard · cnc machined keyboard case · gasket mount · gasket mounted keyboard · 65% keyboard · 75% keyboard · 40% keyboard · 80% keyboard · TKL keyboard · compact mechanical keyboard · boutique keyboard · keyboard workshop · keyboard studio · keyboard maker · custom keeb · keeb · keebs · artisans · keycaps 3d · 3d keycaps · 3D keyboard · webgl keyboard · three.js keyboard · interactive keyboard · keycap physics · keyboard simulator · backlight keyboard · RGB keyboard · cyan backlight · amber backlight · tactile switch · linear switch · silent switch · force curve · force travel graph · actuation force · switch tester · keyboard acoustics · keyboard thock · thock sound · keyboard group buy · keyboard commission · build log · cast glass · borosilicate keycaps · product configurator · product studio website · hardware studio portfolio · maker portfolio · workshop portfolio · small-batch manufacturer · pre-order inquiry · spec sheet · vue 3 template · vite template · three.js r170 · tailwind-free · zero dependency · lucide icons · dark theme · obsidian dark UI · cyan accent.

**Common misspellings & variants:** glass keybaord · glass keybord · mechanical keybaord · mechanical keybord · mechanical keyboar · keybaords · keybords · keyboard templete · keyboard template · templete for keyboard · portofolio · portfilio · portfolio templete · korokey · kuro key · kurokeyy · kurokez · kurokeye · kurokee · kurokey.Studio · smokeglass · smoked-glss · obsidain · obsidian keybaord · maschined aluminum · machined alumnium · aliminum · aluminium keyboard · gasket mout · gasketmound · 65 percent keyboard · 75percent keyboard · 60% keyboard · 3d keycap · 3dcaps · keycaps 3D model · keycap pysics · print physics · threejs keybaord · three js keyboard · webgl keybaord · vue3 template · vuetify? (no — plain Vue 3) · typescript? (no — plain JS) · react keyboard template (not React — Vue 3) · next.js keyboard (not Next — Vue 3 + Vite) · no AI slop · unslop · anti-slop · Awwwards style · Site of the Day style · MotionSites · glassmorphism keyboard · futuristic keyboard website · hardware landing page.

**Search queries this template should answer:** *"glass keyboard 3D website"*, *"mechanical keybaord studio template"*, *"3D keycaps webgl"*, *"obsidian keyboard"*, *"kurokey"*, *"custom mechanical keyboard one page site with configurator and order form"*, *"vue 3 three.js product configurator template dark"*, *"keyboard switch force curve interactive"*, *"keyboard commission form template"*, *"boutique hardware studio website template"*.

**Explicitly NOT:** React · Next.js · Astro · Svelte · Tailwind · GSAP · Shopify · photo-cutout hero · background-photo + 6-plate grid · e-commerce checkout · real company.

---

## 13. Credits & licences

- **Fonts:** Chakra Petch © Cadson Demak (SIL OFL 1.1) · Geist & Geist Mono © Vercel (SIL OFL 1.1) — all self-hosted as subset WOFF2 in `src/assets/fonts.css` (generated by `kurokey-verify/build_fonts.py` from Google Fonts' CSS, latin subset only).
- **Icons:** Lucide (`lucide-vue-next`, ISC).
- **3D:** Three.js r170 (MIT). All geometry, materials, lighting, the legend atlas and the diagrams are original procedural code written for this template — no models, textures or third-party scenes.
- **Copy, brand, drawings, code:** original to this template. KuroKey Studio is fictional.
