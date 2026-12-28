# Maison Varel — Art Direction & Still‑Life Photography · Tilted 3D Carousel Portfolio

> **CATEGORY TAG: `Creator / Art Director & Industrial Photographer Portfolio`**
> (also indexed as: art director portfolio, photographer portfolio, still-life photographer portfolio, industrial photographer portfolio, architectural photographer portfolio, creative director portfolio, studio portfolio, photography portfolio template, gallery portfolio, museum-white portfolio, minimal photographer website, 3D carousel portfolio, vue portfolio template, case-study portfolio, editorial photography portfolio, visual artist portfolio, commercial photographer site)
>
> A real, usable single-page **art direction & still-life photography portfolio** for **Maison Varel** (`Antwerp, Belgium`), built with **Vue 3.5 + Vite 5.4 + Three.js r170 + Lucide**.
>
> **THE SIGNATURE IS AN AIRY MUSEUM-WHITE CANVAS WITH A TILTED 3D PERSPECTIVE PLATE CAROUSEL.** Eight real, copyright-free photographs hang on a concave depth arc: the centre plate faces you flat, its neighbours recede and turn inward 50° on desktop, and two offset mini “echo” plates peek from behind each side plate. Turn the carousel with **wheel, drag + momentum, touch swipe, ← → keys or the two 44px footer buttons**; hover any plate and it gently flattens (44% of its rotation), lifts toward you and deepens its shadow. Click any plate and it opens a **full-bleed Editorial Case Study Sheet**. `Index` toggles a crisp typographic **Index Ledger** with a floating plate preview that follows the pointer (or pins to the right edge for keyboard focus). `About` and `Contact` open calm paper sheets, and the Contact sheet carries a **working validated inquiry** that prepares a referenced `MV-26-####` draft in your own mail app (demo only, nothing is sent or stored).

| | |
|---|---|
| **Live preview** | **https://mdvz92.csb.app/** (CodeSandbox sandbox id `mdvz92`, static template) |
| **Editor** | https://codesandbox.io/s/mdvz92 |
| **Category** | **Creator / Art Director & Industrial Photographer Portfolio** — gallery + index ledger + editorial case studies + about + working contact inquiry |
| **Subject** | Maison Varel — studio for art direction and still-life photography, Antwerp (founded 2018; fictional) |
| **Stack** | Vue 3.5.13 SFCs (`<script setup>`) · Vite 5.4.21 · Three.js r170 (atmosphere shader) · lucide-vue-next 0.468.0 · zero runtime UI libraries |
| **Palette** | Gallery Plaster `#F4F4F0` (60) · Slate Charcoal `#181A1C` (30) · Vermilion accent `#C2402A` / `#A2311E` (10) |
| **Type** | Instrument Serif 400 + 400 italic (display serif) · Switzer 400/500/600 (UI sans), self-hosted WOFF2 inlined as data URIs, zero Google Fonts / CDN requests |
| **Interactions** | 3D concave plate carousel (wheel · drag + inertia · touch swipe · ← → · prev/next) · hover flatten / lift Hover-Delta · echoing mini plates · Three.js gallery-light shader · caption + `01 / 08` counter sync · Editorial Case Study Sheet (focus trap, Esc, pager, arrow keys, deep links) · Index Ledger with pointer-following & keyboard-pinned previews · About sheet · validated Contact inquiry → `MV-26-####` mailto draft |
| **Verification** | **418 / 418 checks passed · 0 failed** on both the local `dist/` build and the live `csb.app` URL across `1440×900` desktop (128), `390×844` mobile (97), `844×390` landscape (95) and `prefers-reduced-motion` (98): 0 errors, 0px overflow, **CLS 0.00141 desktop / 0.000 mobile (< 0.02)**, 24/24 images loaded, all four `ui-skills.com` playbook rules + ui-skills craft rules asserted |
| **Screenshots** | `downloads/maison-varel-carousel-live.png` (1440×900 live carousel) · `downloads/maison-varel-carousel-sheet.png` (1440×900 live case-study sheet) · `downloads/maison-varel-carousel-index.png` (bonus: live Index Ledger hover preview) |
| **Build** | `npm install && npm run build` → `dist/` **1.80 MB**: JS 1,657,214 B (gzip 964.73 kB, 8 inlined WebP photos + Three.js + Vue + Lucide) · CSS 167,021 B (gzip 106.56 kB, includes 130.3 kB inlined WOFF2 faces) · HTML 1.25 kB |
| **Source** | `templates/maison-varel-carousel-vue/` (~7,400 lines of Vue, JS, CSS, data + 8 WebP photos) |
| **Verification harness** | `maison-varel-verify/verify.mjs` · `verify-local.json` · `verify-live.json` · `deploy.py` · `live-shots.mjs` |

> **Fictional sample content.** Maison Varel, its founder Maud Varel, every client, project narrative, address, phone number, edition size and email (`studio@maisonvarel.example`, reserved `.example` domain) is illustrative demo data written for this template. The eight photographs are real, free-to-use Pexels stock photographs (Pexels license), credited below and inside each case study. Nothing here records a real commission, sale or inbox.

---

## 1. What makes this a usable **Creator / Art Director & Industrial Photographer Portfolio**

A photographer's portfolio has to do four things well: put the work in front of the eye immediately, let a visitor move through a series without friction, give each project real editorial depth, and make it obvious how to start a conversation. Every surface below has a job, and every control is tested.

| # | Surface | Job | What is inside |
|---|---|---|---|
| 1 | **Work — 3D plate carousel** (`#/`) | Let the work breathe | Full-viewport museum-white stage; wordmark + descriptor (top-left); quiet 4-link nav `Work · Index · About · Contact` (top-centre); live Antwerp clock (top-right); eight real photographs on a concave depth arc with echo mini-plates; one quiet caption (`title`, `discipline`, `year`, `Open case study ↗`); hairline instruction hint that fades after first interaction; footer with © + city (left), `← 01 / 08 →` (centre), email + Instagram/Behance (right). Zero HUD cards, badges, KPI strips or coordinates. |
| 2 | **Editorial Case Study Sheet** (`#/work/{slug}`) | Real depth on one plate | Full-bleed hero photograph (16:9 desktop / 4:5 portrait mobile); sticky paper bar (`Maison Varel`, `Plate 0X / 08`, context `Work`/`Index`, 44px close ×); kicker (`Plate 01 — Architecture`); large Instrument Serif title; italic one-line summary; seven-row meta ledger (Year, Discipline, Client, Location, Role, Edition, Print — all `tabular-nums`); lede + two essay paragraphs; `Approach` list (4 points); credits (3 rows); Pexels credit line; bottom **pager** with previous/next plate thumbnails, titles and `0X / 08` counts. Escape, ×, backdrop-free full-screen paper, focus trap, ArrowLeft/ArrowRight step in place with scroll reset. |
| 3 | **Index Ledger** (`#/index`) | Scan the whole catalogue like a catalogue raisonné | Single-column border-ruled ledger: `No.` · serif title · discipline · year · arrow. Hover slides the title 12px, lights an accent bar, reveals the arrow and brings a floating plate preview that follows the pointer. Keyboard focus pins the same preview to the right edge. Mobile shows an inline 4:5 thumbnail per row. Rows are real buttons; tapping opens the case study under `#/index/{slug}` and closing returns to the Index. |
| 4 | **About sheet** (`#/about`) | Introduce the studio | Serif statement (21ch balanced), studio story, studio facts ledger (Founded, Studio, Team, Languages), four numbered services (`01–04`), Selected clients (8), Recognition (3), and `Have something in mind? → Start a conversation` handing off to Contact. |
| 5 | **Contact sheet** (`#/contact`) | Working inquiry transaction | Studio details (email, telephone, address, hours, travel note) + validated form: Name, Email, Type of work (4 options), Timeline (4 options), Project note (`0 / 600` tabular counter). Empty submit shows `role="alert"` summary + 3 inline errors and moves focus to the first invalid field; invalid email stays flagged while typing and clears as soon as it becomes valid. Valid submit produces a `role="status"` receipt with reference **`MV-26-####`** and a prefilled `mailto:` draft (subject + body + reference), focuses the receipt, and `Write another` resets and focuses Name. |
| 6 | **Intro curtain** | Hide font / image decode | Plaster curtain with wordmark and a 1px rule that fills over 760ms, then fades out (480ms ease-out): minimum 640ms, maximum wait 2.4s, skipped/instant under reduced motion. |
| 7 | **Frame & routes** | Wayfinding without clutter | Hash router (`#/` · `#/index` · `#/work/{slug}` · `#/index/{slug}` · `#/about` · `#/contact`, with `?from=index` remembered for About/Contact). Unknown hashes normalise to `#/` via `history.replaceState`. Deep links open the right sheet on load. |

Nothing is decorative-only. Every plate, row, arrow, sheet link, close button, pager and form field maps to a tested handler.

---

## 2. Signature architecture — museum-white gallery + tilted 3D plate carousel

**Carousel:** `src/components/PlateCarousel.vue` (460 lines) · **Host & caption:** `src/components/WorkStage.vue` · **Atmosphere shader:** `src/three/atmosphere.js` · **Styles:** `src/styles/work.css`

### 2.1 The concave depth arc

Each plate is a real DOM `<button>` (for crisp images, accessible names and keyboard focus) moved with CSS 3D transforms every animation frame. For plate `i`, let `d` be its shortest signed distance from the continuous carousel position `position` (in plate units, range `[−4, +4)` for 8 plates) and `θ = d · step`:

```
x  =  R · sin(θ)                  left/right on the arc
z  = −R · (1 − cos θ)             recedes with depth (0 at centre, −248px at ±50° desktop)
rot = −θ                          turns the plate inward toward the visitor
transform: translate3d(calc(-50% + x), -50%, z + lift) rotateY(rot · (1 − 0.44h)) scale(scale)
```

This is the inside of a shallow cylinder around the viewer: the centre plate is flat (`rotateY(0deg)`), the plate on the right carries `rotateY(-50deg)` (its right edge nearer, left edge farther) and the left plate mirrors it with `rotateY(+50deg)`. That produces the reference's gallery-hang feel — side prints appear to turn toward the middle of the room rather than fanning outward. `perspective` lives on `.carousel-viewport` (1700px desktop) with `perspective-origin: 50% 46%`.

**Verified rest transforms at 1440×900 (from `window.__mv.carousel.getState()`):**

```
centre  translate3d(calc(-50% + 0px), -50%, 0px)        rotateY(0deg)   scale(1)
right   translate3d(calc(-50% + 530.87px), -50%, -247.55px) rotateY(-50deg)  scale(0.93)
left    translate3d(calc(-50% - 530.87px), -50%, -247.55px) rotateY(50deg)   scale(0.93)
far ±2  opacity 0 · visibility hidden · tabindex −1 · aria-hidden
```

### 2.2 Per-viewport metrics (computed in `computeMetrics()`)

| Viewport | Plate height `H` | `step` | Radius `R` | Perspective | Drag `stepPx` | Result |
|---|---|---|---|---|---|---|
| **1440×900 desktop** | `clamp(min(0.385·vh, 0.26·vw), 230, 375)` → **347px** | **50°** | `clamp(2.0·H, 480, 780)` → **693px** | 1700px | 240px | centre landscape plate 520×347; neighbours fully in frame with ~110px air to the centre |
| **390×844 mobile** | `clamp(0.54·vw, 180, 310)` → **211px** | **40°** | `0.85·vw` → **332px** | 1100px | `max(130, 0.42·vw)` → 163.8px | centre plate 316×211 (81vw) with side slivers at both edges; echoes hidden below 640px |
| **844×390 landscape** | `clamp(0.40·vh, 140, 260)` → **156px** | **42°** | `clamp(0.52·vw, 360, 720)` → **439px** | 1150px | 200px | full triptych + caption + footer inside 390px height |
| **Reduced motion** | same as desktop | same | same | same | same | identical layout; all motion snaps |

Plate formats alternate around the ring: **landscape 3:2** (`width = 1.5 H`) at plates 01, 03, 05, 07 and **portrait 4:5** (`width = 0.8 H`) at 02, 04, 06, 08. Width is set by `calc(var(--ph) * var(--ratio))` and the same aspect is declared with `aspect-ratio` on both `.plate` and `.plate-frame` (Zero-CLS).

### 2.3 Depth cues, veil & echoing mini plates

- **Atmospheric veil** — `.plate-veil` is a plaster-coloured overlay whose opacity is `min(0.45, 0.26 · |d|)`: 0 on the centre plate, 0.26 on each neighbour. Hover multiplies it by `(1 − 0.9h)` so the hovered plate clears.
- **Scale falloff** — `scale = (1 − 0.07 · min(1, |d|)) · (1 + 0.02h)` → neighbours sit at 0.93, hover lifts a plate ~2% larger.
- **Visibility** — a plate is visible while `|d| < 1.66`; opacity is 1 for `|d| ≤ 1` and fades linearly to 0 by `1.66`. So at rest exactly three plates are on stage (`[1, 1, 0, 0, 0, 0, 0, 1]`); during a turn a fourth can pass through at fractional opacity.
- **Echo mini plates** — every plate carries two small 4:5 plates (`.plate-echo.echo-a` at 28% of `H`, `.echo-b` at 21.5%) showing two other plates from the index (`(i+3) mod 8` and `(i+5) mod 8`). They sit in-plane at the inner edge: on left plates they peek from the right edge toward the centre (`left: calc(100% − 6px)` and `calc(100% + 0.165·H)`), mirrored on right plates. Their opacity is `clamp((|d|−0.12)·6,0,1) · clamp((1.5−|d|)·2.2,0,1) · (1−0.45h)`: fully visible on the two side plates, 0 on the centre plate, hidden entirely below 640px. This is the layered “stack of prints” detail from the reference, built in pure CSS inside each button (`pointer-events: none`, `aria-hidden`).
- **Elevation** — `.plate-frame` carries layered transparent shadows (`0 34px 62px −34px rgba(15,19,21,.38)`, `0 10px 24px −16px rgba(15,19,21,.22)`) plus a `1px solid transparent` border for forced-colors. Hover deepens the shadow (`0 46px 84px −36px …`) — measured in the harness as the Hover-Delta on the active plate.
- **Photo outline** — a pure monochrome `1px` inset `oklch(0 0 0 / 0.1)` outline is drawn by `.plate-frame::after` (and on `.case-hero::after`, `.index-preview-frame::after`, `.row-thumb::after`, `.pager-thumb::after`, `.plate-echo::after`).

### 2.4 Inputs & physics

| Input | Behaviour | Details |
|---|---|---|
| **Wheel** | One plate per gesture, smooth tween | `deltaX` dominates when horizontal; `deltaMode` normalised (line ×18, page ×320); 36px threshold; a gesture disarms further steps until 220ms of wheel silence. `preventDefault()` only while the Work view is active and ready. |
| **Drag (mouse / pen)** | 1:1 follow, release with velocity projection | `target = startTarget − dx / stepPx` updated on `pointermove` on `window`; drag starts after a 6px threshold so clicks still work; velocity is smoothed `0.72·v + 0.28·inst`, clamped ±0.0045 plates/ms and projected `+v × 90ms`, then snapped to the nearest whole plate with ±2 clamp. A 240px desktop drag advances exactly one plate (verified). |
| **Touch swipe** | Same pointer pipeline, `touch-action: none` | Synthetic touch pointer events in the harness confirm fractional tracking (`dragging: true`) and snap to plate 02. |
| **Keyboard** | `←` / `→` step one plate | Window listener only while Work is active; ignored inside inputs, with modifiers, or when a sheet is open. |
| **Prev / Next buttons** | `stepBy(-1)` / `stepBy(+1)` | 44×44 round hairline buttons in the footer centre, flanking the tabular `01 / 08` counter. |
| **Plate click / Enter / Space** | Opens that plate's case study | Real `<button>`; a click suppressed only when a drag just occurred (`suppressClick` cleared after 70ms). Visible plates are tabbable; hidden far plates are `tabindex="-1" aria-hidden="true"`. |
| **Focus on a tabbable plate** | Brings that plate to the centre | `onPlateFocus` calls `goTo(i)` so the keyboard user can walk the ring with Tab; focus stays on the plate. |

**Spring:** every frame the rendered `position` chases the integer `target` with `position += (target − position) · (1 − e^(−dt·λ))`, `λ = 12.5` (20 while dragging), `dt` capped at 0.08s, snapping when within `0.001`. Sampling 45ms after `ArrowRight` shows intermediate values (`0.03 → 0.97`) before settling — measured by the harness. `activeIndex` and the caption update as soon as `round(target)` crosses the midpoint, so title, discipline/year, footer counter and the atmosphere light agree immediately.

### 2.5 Hover flatten (Hover-Delta)

On hover-capable pointers only (`pointerenter` with `pointerType !== 'touch'`), the hovered plate's rotation is multiplied by `(1 − 0.44h)`, receives `lift = 30h px` in Z and `scale + 0.02h`; `h` eases toward 0/1 at `1 − e^(−dt·13)`. Measured on the right neighbour: `rotateY(-50deg) scale(0.93)` → `rotateY(-28deg) scale(0.9486)` while hovered. All hover-only CSS lives inside `@media (hover: hover)`; touch devices never latch a hover state. Under `prefers-reduced-motion` hover easing is disabled (`h = 0`), so transforms stay byte-identical (asserted).

### 2.6 Three.js gallery-light atmosphere

`src/three/atmosphere.js` mounts a single full-screen orthographic plane (`PlaneGeometry(2,2)`, custom `ShaderMaterial`, `transparent: true`, `depthTest: false`) fixed behind the Work view (`pointer-events: none`). It provides the air around the plates without any HUD:

1. **Main window glow** — Gaussian pool drifting slowly with the carousel position (`uPos`) from the top-left (`exp(−dot(d,d)·3.4)` plus a tight core).
2. **Cool counter-pool** — a pale slate pool low on the right (`vec3(0.845,0.875,0.885)`), which keeps the plaster from going flat.
3. **Two diagonal window bands** — very low-alpha white stripes.
4. **Cool edge & corner falloff** — museum plaster vignette (`shadeCol vec3(0.80,0.825,0.835)`).
5. **Static plaster grain** — hash noise at ±0.022 alpha.
6. **Twelve dust motes** — procedural drifting points caught in the glow, twinkling slowly.

The canvas is rendered with the default premultiplied-alpha WebGL context (a first-pass bug that created the context with `premultipliedAlpha:false` while Three writes premultiplied framebuffer values was fixed by removing that flag — the plaster now composites to `#F6F6F2`-ish light instead of grey). `renderer.outputColorSpace = SRGBColorSpace`, `NoToneMapping`. DPR is `min(devicePixelRatio, 1.5)` or `0.8` on software GL (SwiftShader / llvmpipe detected through `WEBGL_debug_renderer_info`). The rAF loop stops on `visibilitychange` and whenever `setVisible(false)` (Index view, About/Contact, any sheet, or before ready). `setProgress(i / 7)` smoothly shifts the light (`λ 4.2`) as plates turn. Under reduced motion `createAtmosphere` renders one static frame and never starts the loop. If WebGL is unavailable, `WorkStage` adds `.is-fallback` and a layered CSS radial-gradient approximation paints instead — no error is thrown. `window.__mv.atmosphere.probe()` reads a real pixel via `gl.readPixels` for the harness.

**Why CSS 3D for plates and Three.js for the room?** DOM plates stay pixel-sharp with native `<button>` semantics, real alt text, 44px targets and zero layout cost; Three.js supplies the light, depth and slow-moving dust that make the white canvas feel like a gallery rather than a flat page.

---

## 3. Radical restraint & anti-AI-slop-HUD checklist

Checked against `tools/design-skills/radical-restraint-anti-hud.md` and asserted on every profile (`1440×900`, `390×844`, `844×390`, reduced motion):

- [x] **Header has exactly 3 children**: one quiet wordmark block (`Maison Varel` + descriptor), one 4-link text nav (`Work · Index · About · Contact`), one tiny clock (`Antwerp 03:34`). No hamburger, no CTA pill, no badge.
- [x] **Above-the-fold copy is under 420 characters** (harness counts visible text). There is no hero paragraph overlay, no stat strip, no pill row.
- [x] **Zero floating HUD panels**, fake coordinates, `FIG.` captions, `MODE //` labels, KPI walls or nested glass cards. The harness regex-rejects `°`, `FIG.`, `MODE`, `KPI`, `COORD`, `LAT`, `LON`, `TELEMETRY` and any element whose class contains `hud|kpi|badge|telemetry|coord|widget`.
- [x] **The plates are the interface**: clicking a plate opens its dossier; the only text controls are the caption's `Open case study ↗`, the two footer arrows and the 4 nav links. A single hairline hint (`Drag, scroll or use ← → to turn the plates` / `Swipe to turn the plates`) fades out after the first interaction.
- [x] **Deep content lives in click-to-open sheets**: case study, About and Contact are full-screen paper sheets, not crowded above the fold.
- [x] **The Index is a plain ledger**, not a card grid: hairline rules, serif titles, tabular numbers, one accent bar on hover.
- [x] **No audio.** A silent photography gallery is a deliberate choice, matching the editorial reference.
- [x] **One accent, spent sparingly** (`#C2402A` / `#A2311E`): active Index row bar & number, case-study `Plate 01` kicker, `Index` feedback, `Inquiry ready` / error states, focus-validate borders. Everything else is plaster + slate ink.

---

## 4. Distinct effects vocabulary (this template's own signature)

| Effect | Where | Implementation |
|---|---|---|
| Concave 3D plate arc | Work carousel | `translate3d(x,−50%,z+lift) rotateY(−θ·(1−0.44h)) scale(...)` in rAF; `x = R sin θ`, `z = −R(1−cos θ)`; perspective 1700px |
| Spring tween + snap | Wheel / arrows / buttons / drag release | Exponential chase `λ 12.5` (20 dragging), `dt ≤ 0.08s`, snap at `0.001` |
| Drag momentum | Pointer/touch drag | Smoothed velocity, clamp ±0.0045 plates/ms, `+v·90ms` projection, nearest integer, ±2 clamp |
| Hover flatten & lift | Any visible plate (hover-capable) | Rotation reduced 44%, +30px Z lift, +2% scale, deeper shadow; eased `λ 13` |
| Echo mini-plates | Side plates | Two 4:5 echo images inside each button, offset toward centre, opacity driven by `|d|` |
| Atmospheric veil | Neighbours | Plaster overlay at `0.26·|d|` (cleared on hover) |
| Three.js gallery light | Fixed full-screen behind stage | GLSL: glow + cool pool + window bands + vignette + grain + 12 dust motes; drifts with carousel position |
| Caption cross-fade | Under carousel | Vue `<Transition name="cap" mode="out-in">` 220ms enter / 120ms exit, slide 6px |
| Intro curtain | First load | Wordmark + 760ms fill rule; 640ms minimum; 480ms fade-out; reduced motion instant |
| Case study sheet transition | Open / close | Scale 0.985→1 + opacity, 320ms ease-out; exit scale 0.992 + opacity 180ms ease-out |
| Index row reveal | Index mount | Staggered `row-in` 580ms with 45ms·i delay, translateY 14px |
| Pointer-following preview | Index hover | Fixed plate, width `clamp(20vw, 210, 320)`, +28px right of cursor, flips left near edge, clamps inside viewport, 150ms fade-out / 220ms fade-in, inner frame scale 0.96→1 |
| Keyboard-pinned preview | Index focus | Same element pinned right `clamp(6vw, 24, 96)px`, vertically centred |
| Pager thumbnail zoom | Case study pager hover | `scale(1.055)` over 620ms ease-out; arrow nudges 3px |
| Contact swap | Form ↔ receipt | `<Transition name="swap" mode="out-in">` 240ms enter / 130ms exit; receipt focused after-enter |
| Round button inversion | Prev/next/close hover | Ink fill + plaster icon, 220ms ease-out; press scale 0.94 |
| Validation shake-free state | Contact fields | Ink underline → vermilion underline + `aria-invalid`; error text beneath; `role=alert` summary banner |

**Motion discipline (ui-skills craft rules):** opens use crisp ease-out (`cubic-bezier(0.16,1,0.3,1)` / `cubic-bezier(0.22,1,0.36,1)`), exits finish faster (sheet 320→180ms, view 300→160ms, caption 220→120ms, preview 220→150ms, swap 240→130ms). There is **no `ease-in`** and **no `scale(0)`** anywhere (CSSOM-audited); focus rings appear instantly and are never tweened.

---

## 5. Palette, typography & design tokens

### 5.1 Colour — 60 / 30 / 10

| Role | Token | Hex | Where |
|---|---|---|---|
| **60% Canvas** | `--plaster` | `#F4F4F0` | Page, sheets, header/footer, card backgrounds |
| Secondary surface | `--plaster-2` | `#ECECE6` | Image placeholder blocks, receipt reference chip, hover fills |
| Tertiary | `--plaster-3` | `#E1E1DA` | Reserved tonal step |
| **30% Ink** | `--ink` | `#181A1C` | Wordmark, titles, active nav, primary buttons |
| | `--ink-2` | `#414649` | Nav rest, body copy, captions, ledger meta |
| | `--ink-3` | `#63696A` | Labels, years, hints, footer sub |
| Structure | `--line` / `--line-2` | `rgba(24,26,28,.14)` / `.26` | Hairlines, row rules, round button border |
| **10% Accent** | `--accent` | `#C2402A` | Index hover bar, focus error border, form alert border |
| | `--accent-ink` | `#A2311E` | Accent text on plaster (kick-ers, ref, hover numbers) |
| Error | `--field-error` | `#9C2D1B` | Inline field errors & invalid underline |

**Measured WCAG contrast on `#F4F4F0`:** `--ink` **15.83:1**, `--ink-2` **8.67:1**, `--ink-3` **5.07:1**, `--accent-ink` **6.36:1**, `--accent` **4.69:1**, `--field-error` **6.79:1**, plaster on ink **15.83:1**. Every text token clears AA (muted labels clear 4.5:1). Placeholders (`#828887`, 3.27:1) are hints only, each paired with a visible `<label>`.

### 5.2 Typography

| Family | Files | Role |
|---|---|---|
| **Instrument Serif** (Instrument, SIL OFL 1.1) | 400 normal 20.5 kB + 400 italic 21.6 kB, WOFF2 data URIs | Wordmark, plate caption title, case-study display title (up to 126px), italic summaries & lede, Index title (84px) & ledger titles (36px), About statement (78px) & section headings, Contact title (84px), receipt heading, pager titles, intro wordmark |
| **Switzer** (Indian Type Foundry / Fontshare — ITF Free Font License) | 400 16.3 kB · 500 19.1 kB · 600 19.2 kB, WOFF2 data URIs | Navigation, meta labels, body copy (15–18px, line-height 1.62–1.68), buttons, forms, ledger meta, counters |

- Total `src/assets/fonts.css`: **130.3 kB** (5 faces, Latin subsets, base64). Zero Google Fonts or CDN requests at runtime (harness-asserted).
- All headings `text-wrap: balance`; all body copy `text-wrap: pretty` (computed-style asserted on caption, Index title/sub, case title/summary/body, About statement).
- Every number, year, plate index, counter, date, phone and reference uses `.tabular` → `font-variant-numeric: tabular-nums; font-feature-settings: 'tnum' 1`.
- The only non-breaking hyphen in the copy is in the About statement (`still‑life`) so the serif display line never splits the compound.

### 5.3 Spacing, radii, shadows

- `--pad-x: clamp(16px, 2.3vw, 36px)` side gutters across header, footer, sheets and ledger.
- **Concentric radii:** `--r-card: 2px` on plates, previews, thumbnails, alerts, primary buttons and receipt chips. Every nested media surface shares `2px` with 0 padding (`outer = inner + padding` with padding 0); circular `.round-btn` uses 50% with a single centred icon.
- Shadows are reserved for elevation only (plates, previews, thumbs, pager thumbs); structure is drawn with 1px rules. Buttons keep a `1px solid transparent` border when shadowed for forced-colors.
- **Optical padding:** `.btn-primary` is `padding: 0 18px 0 20px` (2px less on its trailing icon side); `.caption-open` is `padding: 0 4px 0 6px`; icon-only `.round-btn` is symmetric 44×44.

---

## 6. Source map

```
templates/maison-varel-carousel-vue/
├── index.html                      Title, meta description, inline SVG favicon (plaster + ink M + vermilion dot), theme-color
├── package.json                    vue 3.5.13 · three 0.170.0 · lucide-vue-next 0.468.0 · vite 5.4.21 · @vitejs/plugin-vue 5.2.4
├── vite.config.js                  base './' · cssCodeSplit false · assetsInlineLimit 6 MB · target es2020
├── sandbox.config.json             {"template":"static"}
├── README.md                       This document
├── dist/                           Built static output deployed to CodeSandbox (index.html + 1 JS + 1 CSS)
└── src/
    ├── main.js                     Imports fonts.css, 5 style sheets, mounts App
    ├── App.vue                     Routing → WorkStage / IndexView / 3 sheets; intro preload; window.__mv debug surface
    ├── assets/
    │   ├── fonts.css               Generated: 5 WOFF2 faces base64 (Instrument Serif ×2, Switzer ×3)
    │   └── photos/                 8 optimised WebP plates (shadow-line, vessel-no-4, plaster-fold, nine-glass-spheres,
    │                               concrete-corridor, hall-seven, prism-and-tumbler, load-path)
    ├── data/
    │   ├── plates.js               The 8 plate records: title, format, aspect, image import, alt, object positions, story,
    │   │                           approach, credits, source. Helpers: plateBySlug, plateIndexBySlug, PLATE_COUNT
    │   └── site.js                 SITE (name, city, timezone, email .example, phone, address, socials), ABOUT, CONTACT
    ├── composables/
    │   ├── useRoute.js             Zero-dependency hash router + canonicalisation; NAV list; openSheet/closeSheet/stepSheet
    │   ├── useFocusTrap.js         Focus root on mount, Tab cycling, Escape → onEscape, restore focus on unmount
    │   └── useReducedMotion.js     Reactive matchMedia('(prefers-reduced-motion: reduce)')
    ├── three/
    │   └── atmosphere.js           Three.js WebGLRenderer + orthographic ShaderMaterial gallery light; probe/stats/dispose
    ├── components/
    │   ├── SiteHeader.vue          Wordmark + descriptor, 4-link nav with active aria-current, live Antwerp clock (20s tick)
    │   ├── PlateCarousel.vue       CSS 3D concave arc, echoes, veil, spring, wheel, drag+momentum, keyboard, hover flatten
    │   ├── WorkStage.vue           Work view: header, Three canvas, turn hint, carousel, caption, footer controls & links
    │   ├── IndexView.vue           Index Ledger + teleported pointer-following / keyboard-pinned preview
    │   ├── SheetBar.vue            Shared sticky paper bar: wordmark, centred label, context, 44px close
    │   ├── CaseStudySheet.vue      Full-bleed editorial case study + pager + focus trap + arrow-key stepping
    │   ├── AboutSheet.vue          Statement, story, facts, 4 services, clients, recognition, CTA
    │   ├── ContactSheet.vue        Details + validated inquiry form → receipt + mailto draft
    │   └── IntroCurtain.vue        Wordmark + fill rule curtain
    └── styles/
        ├── base.css                Tokens, reset, focus, shared buttons, intro curtain, Vue transitions, reduced motion
        ├── header-footer.css       Four-corner header + footer grid & responsive rules
        ├── work.css                Stage, carousel viewport/ring, plates, echoes, caption, hint, atmosphere fallback
        ├── index.css               Index ledger, preview, responsive thumbs, footer
        └── sheets.css              Shared sheet & bar, case study, about, contact, responsive
```

**Line counts (text source):** PlateCarousel.vue 460 · CaseStudySheet.vue 171 · ContactSheet.vue 271 · IndexView.vue 221 · WorkStage.vue 172 · App.vue ~170 · SiteHeader.vue 71 · AboutSheet.vue 85 · atmosphere.js 290 · sheets.css 893 · base.css 400 · work.css 387 · index.css 371 · header-footer.css 260 · plates.js 352 · site.js 82 · useRoute.js 148 · useFocusTrap.js 68.

---

## 7. Content data model (`src/data/plates.js`)

Each plate drives the carousel, caption, Index row/preview and Case Study Sheet from one record:

```js
{
  no: '01', slug: 'shadow-line', title: 'Shadow Line',
  format: 'landscape', aspect: '3 / 2', widthRatio: 1.5,   // or 'portrait', '4 / 5', 0.8
  image: importedWebp, alt: '…descriptive alt…',
  cardPosition: '50% 50%', heroPosition: '58% 56%',        // object-position for card crop & hero crop
  discipline: 'Architecture', client: 'Huis Verbeke', location: 'Antwerp', year: 2025,
  role: 'Photography & art direction', edition: 'Edition of 5 + 2 AP', print: '70 × 100 cm',
  summary: '…one italic line…', lede: '…opening paragraph…', body: ['…', '…'],
  approach: ['…4 points…'], credits: [{ label, value } ×3],
  source: { photographer: '…', url: 'https://www.pexels.com/photo/…' },
}
```

### The eight real photographs (Pexels license — credited in every case study)

| Plate | Title | Format | Source image | Photographer | Source URL |
|---|---|---|---|---|---|
| 01 | Shadow Line | landscape 3:2 | 1500×1000 · 82.8 kB WebP | Jan van der Wolf | https://www.pexels.com/photo/stairs-and-shadow-on-white-wall-20548064/ |
| 02 | Vessel No. 4 | portrait 4:5 | 1200×1500 · 29.3 kB | Onur Kaya | https://www.pexels.com/photo/handcrafted-ceramic-sculpture-with-organic-form-28486142/ |
| 03 | Plaster Fold | landscape 3:2 | 1500×1000 · 26.2 kB | Jan van der Wolf | https://www.pexels.com/photo/minimalist-architectural-shadow-play-wall-28449815/ |
| 04 | Nine Glass Spheres | portrait 4:5 | 1000×1500 · 39.0 kB | Jill Burrow | https://www.pexels.com/photo/small-fragile-glass-balls-with-shadows-on-white-table-in-daylight-6387850/ |
| 05 | Concrete Corridor | landscape 3:2 | 1500×1000 · 72.6 kB | Jakub Zerdzicki | https://www.pexels.com/photo/minimalist-industrial-stairwell-interior-design-33335187/ |
| 06 | Hall Seven | portrait 4:5 | 1000×1500 · 225.1 kB | Alex Urezkov | https://www.pexels.com/photo/orange-colonnade-of-the-production-hall-structure-12951627/ |
| 07 | Prism & Tumbler | landscape 3:2 | 1500×1000 · 156.4 kB | Mr Dr3igeteilt | https://www.pexels.com/photo/artistic-still-life-with-glass-and-prism-shadows-36166392/ |
| 08 | Load Path | portrait 4:5 | 1125×1500 · 139.1 kB | David Underland | https://www.pexels.com/photo/intricate-black-and-white-steel-structure-pattern-33910942/ |

All eight were sourced from Pexels search for industrial, architectural, sculptural and still-life subjects, downloaded at 1800px (`?auto=compress&cs=tinysrgb&w=1800&fm=jpg`), inspected visually on contact sheets, then re-encoded locally with Pillow to WebP (quality 80, method 6, long edge 1500, EXIF stripped) → **770.6 kB total**. They are embedded as data URIs by Vite (`assetsInlineLimit`), so the build is fully self-contained. `object-position` is tuned per plate for both the card crop and the hero crop (e.g. `cardPosition: '55% 45%'` for Nine Glass Spheres, `heroPosition: '50% 58%'` for Vessel No. 4). The studio, clients, narratives, editions and awards are original fiction written for the template.

---

## 8. Interaction & state map

### 8.1 Routes (`src/composables/useRoute.js`)

| Hash | View | Base behind | Notes |
|---|---|---|---|
| `#/` | Resolves to Work carousel (`view: 'work'`) | work | Canonical empty hash written with `history.replaceState` |
| `#/index` | Index Ledger (`view: 'index'`) | index | WorkStage stays mounted (v-show hidden) so carousel position persists |
| `#/work/{slug}` | Work + Case Study Sheet (`view: 'sheet'`) | work | Deep-linkable; invalid slug normalises to `#/` |
| `#/index/{slug}` | Index + Case Study Sheet | index | Closing returns to `#/index`; Index scroll + DOM preserved |
| `#/about` / `#/about?from=index` | About sheet | work | `from=index` remembered so Escape/× returns to Index |
| `#/contact` / `#/contact?from=index` | Contact sheet | work | Contact opened from About CTA uses current base |

Unknown paths (`#/nonsense-typo`) fall back to Work and are replaced with `#/` (verified). Navigating prev/next in a sheet uses `history` hash pushes, so the browser Back button also steps between plates.

### 8.2 State ownership

| State | Owner | Notes |
|---|---|---|
| `position`, `target`, `activeIndex`, `hovered`, `dragging`, metrics | `PlateCarousel.vue` | `defineExpose({ stepBy, goTo, goDirect, debug() })`; emits `change`, `open`, `interact` |
| `activeIndex` mirror, `hintGone`, atmosphere instance, `atmoOk` | `WorkStage.vue` | Passes `active` to carousel & atmosphere; updates atmosphere `setProgress(i/7)` |
| `route`, `ready`, `introMounted` | `App.vue` | Computes `baseView`, `overlayOpen`, `workActive`, `indexActive`, `workInert`, `indexInert` |
| `previewIndex`, `previewMode`, `pos` | `IndexView.vue` | Pointer mode vs keyboard-pinned mode; hidden when `inert` or not active |
| `viewPlate`, scroll reset | `CaseStudySheet.vue` | Keeps last plate through the leave transition |
| `form`, `errors`, `attempted`, `receipt` | `ContactSheet.vue` | Validated on submit; re-validated per field once attempted |

### 8.3 Debug / verification surface (`window.__mv`)

- `__mv.getState()` → `{ ready, intro, reduced, view, base, sheet, from, activeIndex, activeSlug, plateCount, hash }`
- `__mv.carousel.getState()` → `{ position, target, activeIndex, dragging, hovered, metrics, transforms[8], opacities[8], veils[8], echoes[8], count }` plus `stepBy(dir)`, `goTo(i)`, `goDirect(i)`
- `__mv.atmosphere` → `{ ok, software, renderer, setVisible, setReduced, setProgress, probe(), stats(), dispose() }`
- `__mv.index.getState()` → `{ hoverCapable, previewIndex, previewMode, pos }`, `hidePreview()`
- `__mv.openSheet(slug)`, `closeSheet()`, `step(dir)`, `navigate(hash)`, `closeOverlay()`, `goBase()`

---

## 9. Responsive behaviour

| Breakpoint | Header | Carousel | Caption | Footer | Sheets |
|---|---|---|---|---|---|
| **≤ 900px** | Descriptor + clock hidden; header becomes `auto 1fr` with wordmark left and nav right; 64px tall | — | — | — | Sheet bar context hidden; wordmark 21px |
| **≤ 820px** | — | — | — | — | Case grid & pager single column; About grid, columns; Contact grid; field row single column; hero 4:5 (max 66vh) |
| **≤ 760px** | — | — | Caption 22px title, tight gaps | 2-row footer: controls centred on top, email centred below; copyright & socials hidden | — |
| **≤ 640px** | — | Echo mini-plates hidden; plate height `0.54·vw` (211px @390) | — | — | — |
| **≤ 480px** | — | — | — | — | Tighter case/About/Contact paddings, 64px pager thumbs, 1-col client list |
| **Short landscape ≤ 520px & ≥ 640px** | 52px tall, descriptor hidden | Plate height `0.40·vh` (156px @844×390) | 54px tall, title 20px | 50px tall, sub hidden | Bar 52px, tighter sheet padding |

All four playbook touch rules were re-checked at `390×844` and `844×390`: every visible `a[href]`, `button`, `input`, `select` and `textarea` measures at least **44×44px** (43.5px tolerance for sub-pixel rounding). Footer links, nav links, caption link, round buttons, sheet close, pager buttons, ledger rows, form fields and submit buttons are all confirmed.

---

## 10. Accessibility & reduced motion

- **Semantics:** `<header>`, `<main>`, `<footer>` landmarks; `<h1>` on Work (visually hidden) / Index (`Selected works`) / Contact heading / About statement; each sheet is `role="dialog" aria-modal="true"` with `aria-labelledby` pointing at its title; carousel is `role="region" aria-roledescription="carousel" aria-label="Selected photographic plates"`.
- **Plates:** real `<button type="button">` with `aria-label="Open case study: {title}, plate 0X of 08"`; side plates tabbable and focus brings them to centre; hidden far plates `tabindex="-1" aria-hidden="true"`; focus ring is a 2px ink outline 7px outside `.plate-inner` (immediate, never tweened).
- **Focus trap:** `useFocusTrap(rootRef, { onEscape })` focuses the sheet root on mount, cycles Tab / Shift+Tab inside, calls `onEscape` on Escape (capture phase), and restores focus to the opener on unmount (verified: Escape returns focus to `Open case study`; × returns to the plate).
- **Inert background:** while any sheet is open the underlying WorkStage / IndexView receive the `inert` attribute (and `aria-hidden` is unnecessary because dialog is modal); WorkStage is also inert until intro finishes.
- **Live regions:** caption wrapper `aria-live="polite"`; footer counter `aria-hidden` (caption announces); contact errors `role="alert"`; receipt `role="status" aria-live="polite"` with `tabindex="-1"` focused after the swap; character counter updates live.
- **Forms:** explicit `<label for>` on every field; `aria-invalid` + `aria-describedby` wired to inline `.field-err`; `novalidate` so custom messages are consistent; autocomplete tokens (`name`, `email`); `inputmode="email"`; readable `:focus-visible` outline + ink underline.
- **Images:** all eight content photos carry descriptive alt text (≥ 80 chars); echo mini-plates, thumbnails and preview images are `alt=""` inside `aria-hidden` wrappers.
- **Icons:** single Lucide family, `stroke="currentColor"`, `stroke-width="1.5"`, `fill="none"`, `aria-hidden="true"` on decorative icons; aria-labels on icon-only buttons (`Previous plate`, `Next plate`, `Close case study`, `Close About`, `Close Contact`).
- **Reduced motion (`prefers-reduced-motion: reduce`):** reactive ref drives every motion branch: intro skips the 640ms wait and fades in 120ms; plate entrance animation is off; `stepBy/goTo` set `position = target` immediately (verified: position equals target 45ms after keypress); hover flatten is disabled (`h = 0`); Three.js atmosphere renders one static frame and stops its rAF loop (verified frames stable over 480ms); CSS global media rule collapses all animation/transition durations to 0.001ms and strips enter/leave transforms. Layout, images and all interactions remain identical.
- **Keyboard map:** Work — `←`/`→` turn; Tab walks wordmark → nav → tabbable plates (focus centres them) → caption link → footer buttons/links. Sheet — `Tab` trapped, `Escape` closes, `←`/`→` step plates. Contact — native form controls; Enter submits; errors focus Name.

---

## 11. Performance & Zero-CLS engineering

- **Zero-CLS:** every image container declares fixed aspect ratios before pixels arrive: `.plate` & `.plate-frame` (`--ar` 3:2 or 4:5 + explicit `--ph` height / `--ratio` width), `.plate-echo` (4:5), `.case-hero` (16:9 desktop / 4:5 mobile, max-height), `.row-thumb` (4:5), `.pager-thumb` (4:3), `.index-preview-frame` (plate aspect). Carousel plates are `position: absolute` and move only via transforms (no layout invalidation). Intro curtain hides font swap. **Measured CLS: 0.00141 desktop (one sub-0.002 shift during boot), 0.000 mobile** — far under the 0.02 gate in all profiles.
- **Zero horizontal overflow:** body locked (`overflow: hidden; overscroll-behavior: none`), dynamic viewport height `100dvh`, sheets and Index scroll internally with `overscroll-behavior: contain`. 0px overflow asserted on Work and after the full tour in every profile.
- **Assets:** 8 WebP plates total 770.6 kB → ~1.03 MB base64 inside JS; 5 WOFF2 faces 130.3 kB base64 inside CSS. Single JS (1.66 MB / gzip 964.7 kB) + single CSS (167 kB / gzip 106.6 kB) + 1.25 kB HTML. Zero external requests at runtime (live csb.app host scripts excluded as host chrome).
- **GPU discipline:** plates animate only `transform` & `opacity` (with `will-change`), shadow changes are CSS transitions; Three.js atmosphere is one full-screen plane at DPR ≤ 1.5 (≤ 0.8 software GL), pauses on hidden Work view or hidden document; rAF loop is a single shared pass that reads `getState()` without Vue re-renders (DOM styles written imperatively; only `activeIndex` triggers a small reactive update when it changes).
- **Images:** `decoding="async"`, `draggable="false"`, `pointer-events: none` inside buttons; `user-select: none` on the stage; no drag ghost artifacts.
- **Fonts:** `font-display: block` with the intro curtain covering the brief block period; faces load from data URIs so there is no network waterfall.

---

## 12. Verification summary

**Harness:** `maison-varel-verify/verify.mjs` (~1,150 lines) — Playwright (Chromium headless, SwiftShader WebGL) against the built `dist/` served in-process and against the live `csb.app` URL. Reports: `verify-local.json`, `verify-live.json`, logs `verify-local.log` / `run-live-*.out`.

```
Local dist  (http://127.0.0.1:4598/)      418 / 418 passed · 0 failed
  desktop  1440×900  128 / 128
  mobile   390×844    97 /  97
  landscape 844×390   95 /  95
  reduced  1440×900 prefers-reduced-motion  98 / 98
Live csb.app (https://mdvz92.csb.app/)    418 / 418 passed · 0 failed
  desktop 128 · mobile 97 · landscape 95 · reduced 98
```

**Commands**

```sh
# build
cd templates/maison-varel-carousel-vue && npm run build

# local verification (all profiles, merged report)
cd /workspace/maison-varel-verify
REPORT=/workspace/maison-varel-verify/verify-local.json ./run.sh verify.mjs

# live verification
URL=https://mdvz92.csb.app/ TAG=live REPORT=/workspace/maison-varel-verify/verify-live.json ./run.sh verify.mjs

# single profile
CFG_FILTER=desktop MERGE=1 REPORT=... ./run.sh verify.mjs

# live deliverable screenshots
./run.sh live-shots.mjs   # → downloads/maison-varel-carousel-{live,sheet,index}.png
```

**Measured facts (all asserted in the harness):**

| Metric | Result |
|---|---|
| Console errors / page errors / failed requests | **0** local and live (host chrome filtered: csb.app 400 gate hit, `codesandbox.io` sse-hooks / banner / watermark scripts; all app assets HTTP 200) |
| Horizontal overflow | **0px** at boot and after the full interaction tour in all four profiles |
| CLS | **0.00141** desktop (boot + full tour), **0.000** mobile, < 0.02 gate |
| Images loaded | **24 / 24** (8 plate photos + 16 echo images) in every profile; hero + previews loaded on open |
| Fonts | Instrument Serif + Switzer 400/500/600 loaded; 0 external requests |
| Atmosphere | WebGL initialised, rAF frames > 0, `probe()` returns non-zero RGBA; reduced motion: loop paused, frames stable |
| Carousel | wheel (target 1 early → settled exact), Arrow keys smooth (fractional samples), 240px drag → exactly 1 plate + momentum snap, touch swipe → plate 02, buttons step, hover flatten measured (`-50° → -28°`, scale `0.93 → 0.9486`, shadow changes), echo/veil/opacity arrays exact |
| Sheet | opens via caption / side plate / Enter / deep link; 7 meta rows; pager + arrow keys step in place with scroll reset; focus trap holds 14 Tabs; Escape / × restore focus; 0 errors |
| Index | 8 rows, pointer preview follows (opacity 1, inside viewport), title shift + accent bar + arrow, hides on leave, keyboard focus pins right, opens `#/index/{slug}` and returns |
| About | 4 services, 8 clients, 3 recognition notes, CTA → Contact, Escape returns to origin |
| Contact | empty submit → role=alert + 3 inline errors + focus Name; bad email stays invalid; valid → `MV-26-####` receipt + prefilled mailto; Write another resets & focuses Name |
| ui-skills playbook | aspect-ratio on all plates/frames/hero/thumbs/preview; `text-wrap: balance`/`pretty`; `tabular-nums` on every counter/year/meta; 44×44 on every visible interactive element in all sheets |
| ui-skills craft | concentric `--r-card: 2px`; optical 2px icon-side padding on `.btn-primary` & `.caption-open`; `1px oklch(0 0 0 / 0.1)` insets (≥ 5 surfaces); every `:hover` rule inside `@media (hover: hover)`; tap highlight transparent; `overscroll-behavior: contain` on `.sheet` & `.index-scroll`; Lucide `currentColor` 1.5; no `ease-in`, no `scale(0)`; enter 320/300/220/240ms vs exit 180/160/120/130ms; reduced-motion media present |
| Deep links | `#/work/prism-and-tumbler` opens Prism & Tumbler directly; closing lands on Work; `#/nonsense-typo` normalises to `#/` |

**Live host notes (not app issues):** first direct visits to `*.csb.app` can show CodeSandbox's one-time “proceed to preview” anti-phishing gate and emit a 400 document hit + `phishing`/host CORS console messages; CodeSandbox also injects `sse-hooks`, `banner.js`, `watermark-button.js` and an `about:blank` “Open Sandbox” iframe. The harness and screenshot script handle/filter these explicitly; the deliverable screenshots hide the host iframe so only the site is shown.

---

## 13. 5-minute cross-profession remix guide

1. **Swap the studio facts** — edit `src/data/site.js`: `SITE.name`, `descriptor`, `city`, `timeZone`, `email`, `phone`, `address`, `founded`, `socials`, `ABOUT`, `CONTACT`. Wordmark, header descriptor, clock, footer, About and Contact all follow.
2. **Swap the plates** — drop 8 new images into `src/assets/photos/`, update the imports and records in `src/data/plates.js`. Keep `format: 'landscape'` / `'portrait'` alternating for the ring rhythm; update `cardPosition` / `heroPosition` for crops, then write fresh `summary`, `lede`, `body`, `approach`, `credits`, `source`. Works unchanged for: fashion stylist, interiors studio, furniture maker, industrial designer, jewellery house, watch atelier, architecture practice, sculptor, set designer, photographer, art director, gallery curator.
3. **Change the accent** — only two tokens matter: `--accent` / `--accent-ink` in `src/styles/base.css` (keep ≥ 4.5:1 on `#F4F4F0` for text). Keep the 60/30/10 balance: plaster 60, ink 30, accent 10.
4. **Retune the 3D arc** — `computeMetrics()` in `PlateCarousel.vue`: `H` (plate height), `step` (side rotation), `R` (radius), `persp` (perspective). Raising `step` to 55–60° makes a steeper, more dramatic chamber; lowering `R` tightens the arc. Echo plates and veil follow automatically.
5. **Change the room light** — in `src/three/atmosphere.js` tweak `lightCol`, `coolCol`, `shadeCol`, glow falloff constants, or set `uReduced` behaviour; the CSS fallback gradient lives in `.atmosphere.is-fallback` (`src/styles/work.css`).
6. **Replace the intro** — `IntroCurtain.vue` + `.intro-curtain` styles; keep the `ready` handshake in `App.vue` so plates fan in after fonts/images decode.
7. **Rebuild & deploy** — `npm run build`, then run the static Define API deploy (`maison-varel-verify/deploy.py` shows the exact pattern: upload `dist/` files only + `sandbox.config.json`, omit `package.json`/`vite.config.js`/lockfile, because binary assets are already inlined and the Define API stores text).

---

## 14. Local development, build & deployment

```sh
cd templates/maison-varel-carousel-vue
npm install            # node 20; vue, three, lucide-vue-next, vite, @vitejs/plugin-vue
npm run dev            # local dev server
npm run build          # → dist/ (index.html + assets/index-*.js + assets/style-*.css)
npm run preview        # preview built dist
```

**CodeSandbox static deployment (create-only):** `maison-varel-verify/deploy.py` reads `dist/`, adds `sandbox.config.json = {"template":"static"}`, POSTs `{ files: { relPath: { content } } }` to `https://codesandbox.io/api/v1/sandboxes/define?json=1` and stores the returned `sandbox_id`. No `package.json`, `vite.config.js` or lockfile is uploaded (uploading them switches CodeSandbox to bundler mode and breaks static asset MIME types). Because the Define API stores text only, Vite inlines all eight WebP photos and five WOFF2 faces as data URIs (`vite.config.js` `assetsInlineLimit: 6 * 1024 * 1024`). This build: **sandbox `mdvz92` → https://mdvz92.csb.app/ · editor https://codesandbox.io/s/mdvz92**. Sandboxes are create-only without an account: any change produces a new id; the live URL above is the deployed final build (JS `index-DXrEcocq.js`, CSS `style-q8cWE6IO.css`, byte-identical to the verified `dist/`).

**File structure inside the sandbox:** `index.html`, `assets/index-DXrEcocq.js`, `assets/style-q8cWE6IO.css`, `sandbox.config.json` — 4 text files, 1,825,449 characters.

---

## 15. Credits & licences

| Asset | Author / Source | Licence |
|---|---|---|
| Photograph 01 — stairs & shadow on white wall (20548064) | Jan van der Wolf / Pexels | Pexels License (free to use, no attribution required; credited inside Plate 01) |
| Photograph 02 — handcrafted ceramic sculpture (28486142) | Onur Kaya / Pexels | Pexels License |
| Photograph 03 — minimalist architectural shadow play wall (28449815) | Jan van der Wolf / Pexels | Pexels License |
| Photograph 04 — glass spheres with shadows on white table (6387850) | Jill Burrow / Pexels | Pexels License |
| Photograph 05 — minimalist industrial stairwell (33335187) | Jakub Zerdzicki / Pexels | Pexels License |
| Photograph 06 — orange colonnade production hall (12951627) | Alex Urezkov / Pexels | Pexels License |
| Photograph 07 — glass & prism shadows still life (36166392) | Mr Dr3igeteilt / Pexels | Pexels License |
| Photograph 08 — black & white steel structure pattern (33910942) | David Underland / Pexels | Pexels License |
| **Instrument Serif** (normal + italic 400) | Instrument / Google Fonts | SIL Open Font License 1.1 |
| **Switzer** 400 / 500 / 600 | Indian Type Foundry (Fontshare) | ITF Free Font License |
| **Vue 3.5**, **Vite 5.4**, **Three.js r170**, **lucide-vue-next 0.468** | Vue / Vite / Three.js / Lucide contributors | MIT (Lucide icons ISC) |
| Copy, studio identity, case-study narratives, About & Contact text | Original writing for this template (with humanizer pass) | Template content — replace before publishing |

All names, clients (`Huis Verbeke`, `Atelier Dormer`, `Bureau Van Dijk`, `Glasblazerij Aerts`, `Bureau Noord`, `Metaalwerken Vos`, `Uitgeverij Hal`, `Studiebureau Verhaeghe`), addresses, phone numbers, ISBN-less print editions and references are fictional. No trademarks, no real people, no real commissions.

---

## 16. Dense typo-tolerant keyword block (for main-site search)

maison varel · maisonvarel · maison-varel · maisson varel · maisn varel · maison varrel · mason varel · maison varil · maiso varel · maison varell · maisonvareel · MV studio · maison varel portfolio · maison varel template · maison varel carousel · maison varel photography · maison varel vue

art director portfolio · art direction portfolio · art director portfolio template · creative director portfolio · art director website · photographer portfolio · photographer portfolio template · photography portfolio website · still life photographer portfolio · still life photography portfolio · still-life photographer site · product still life portfolio · industrial photographer portfolio · industrial photography portfolio · architectural photographer portfolio · architecture photography portfolio · architecture portfolio photographer · editorial photographer portfolio · commercial photographer portfolio · studio portfolio · creative studio website · visual artist portfolio · gallery portfolio · exhibition portfolio · museum white portfolio · minimal photographer website · airy portfolio · editorial portfolio · calm portfolio · quiet portfolio · photography case study · photo case study portfolio · photographer about page · photographer contact page · photo studio inquiry form

3d carousel · 3d carousel portfolio · 3d perspective carousel · css 3d carousel · three.js carousel portfolio · vue 3d carousel · vue 3.5 portfolio · vue 3 portfolio template · vue portfolio template · vite portfolio template · tilted carousel · coverflow carousel · perspective plate carousel · depth arc carousel · image carousel portfolio · drag carousel · wheel carousel · momentum carousel · inertia carousel · infinite ring carousel · hover flatten card · echo cards · stacked gallery cards · tilted gallery wall · museum carousel · gallery ledger · index ledger · typography index page · hover preview list · pointer following preview · full bleed case study · case study sheet · editorial case study template · plate metadata · prev next pager · hash router portfolio · focus trap sheet · accessible carousel · reduced motion portfolio · zero CLS portfolio

etienne studio inspired · etienne studio style · etienne.studio carousel · etienne studio portfolio · white minimal photographer portfolio · aw wwards style portfolio · awwwards carousel · gallery white · gallery plaster #f4f4f0 · slate charcoal · vermilion accent · instrument serif portfolio · switzer font template · lucide icons vue · ui-skills rules · zero cls · aspect ratio portfolio · text-wrap balance · tabular nums · 44px touch target · radical restraint · anti hud portfolio · no hud portfolio · no ai slop portfolio · humanizer copy

photographie d'art · directeur artistique · fotografia de producto · fotógrafo industrial · arquitectura fotografía · ポートフォリオ · 摄影作品集 · 사진 포트폴리오 · portfolio fotografo · stillevens fotografie · industriële fotografie · architectuurfotografie · studio fotografie Antwerpen

Typo aliases & misspellings: carrousel 3d · 3d carosel · 3d carusel · carousel portofolio · portfolio templat · fotograf portfolio · photogrpahy portfolio · photgraphy portfolio · stillife portfolio · still life fotografia · industrial fotography · architecural photography · editorial fotografia · vue3 portfolo · vue portfoli · vite portfoliotemplate · persepctive carousel · perspecive carousel · hover previev · index ledeger · casestudy sheet · zero CLS websit · zero layout shift template · reduced-motion accessible carousel · 3d gallery vue · museum white website · etienestudio · etienne-studio · maissonvarel.com · maisonvarel.csb.app · mdvz92

---

## 17. Deliverables & file paths

- **Source:** `templates/maison-varel-carousel-vue/` (`README.md`, `index.html`, `package.json`, `vite.config.js`, `sandbox.config.json`, `src/**`, `dist/**`)
- **Live:** https://mdvz92.csb.app/ · **Editor:** https://codesandbox.io/s/mdvz92
- **Screenshots (captured from the live csb.app URL, host badge hidden):**
  - `downloads/maison-varel-carousel-live.png` — 1440×900 Work view, plate 01 *Shadow Line*
  - `downloads/maison-varel-carousel-sheet.png` — 1440×900 Editorial Case Study Sheet, *Shadow Line* (scrolled to title)
  - `downloads/maison-varel-carousel-index.png` — bonus 1440×900 Index Ledger with hover preview on *Vessel No. 4*
- **Verification:** `maison-varel-verify/verify.mjs`, `verify-local.json` (418/418), `verify-live.json` (418/418), `verify-local.log`, `run-live-*.out`, `deploy.py`, `live-shots.mjs`, `sandbox_id.txt`
- **Working photos & contact sheets used for selection:** `maison-varel-work/hires/`, `maison-varel-work/candidates/`, `maison-varel-work/contact1.jpg`, `contact2.jpg`
