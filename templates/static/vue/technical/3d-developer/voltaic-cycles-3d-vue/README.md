# Voltaic Cycles — Electric Urban Mobility & Industrial Design Studio

> **CATEGORY TAG: `Business / Industrial Design Portfolio`**
> (also indexed as: business portfolio, studio portfolio, industrial design portfolio, product design studio site, electric mobility portfolio, e-bike brand template, EV product configurator, hardware studio portfolio, B2B design studio one-pager, product configurator + spec sheet site)
>
> A real, usable single-page **Business / Industrial Design** portfolio for **Voltaic Cycles — Electric Urban Mobility & Industrial Design Studio** (`rotterdam / taichung`). Built with **Vue 3.5 + Vite 5.4 + Three.js r170**.
>
> **THE HERO IS A LIVE THREE.JS PRODUCT CONFIGURATOR** — a procedurally sculpted electric bike (hydroformed *Power Spine* frame with an integrated 540 Wh battery, hub-motor rear wheel, belt drive, fenders, cockpit and technical turntable plinth) that you **drag to orbit**, re-finish in **4 Frame Finishes** (*Raw Titanium / Signal Cobalt / Stealth Carbon / Acid Volt*), switch across **3 Assist Modes** (*Eco 120 km / Urban 85 km / Boost 95 Nm*) and wrap in **Wind-Tunnel Aero Streamlines** (128 GLSL flow lines + 260 shader particles). There is **no background-photo + cutout + 6-plate-grid formula** anywhere: the entire site contains **zero `<img>` elements** and zero external image, font or CDN requests.

| | |
|---|---|
| **Live preview** | **https://f9g9xs.csb.app/** (CodeSandbox sandbox id `f9g9xs`, static template) |
| **Editor** | https://codesandbox.io/s/f9g9xs |
| **Category** | **Business / Industrial Design Portfolio** — a working studio + product-configurator site, not a generic landing page or photo-led template |
| **Subject** | Voltaic Cycles — electric urban mobility & industrial design studio; platform **V—01** with three editions (V1 City, V2 Cargo, V3 Gravel) |
| **Stack** | Vue 3.5 SFCs (`<script setup>`) · Vite 5.4 · Three.js r170 (`WebGLRenderer`, `PMREMGenerator` + `RoomEnvironment`, custom swept-tube geometry, `ShaderMaterial` GLSL streamlines & particles) · zero runtime UI libraries |
| **Palette** | Deep Carbon `#08090C` · Acid Volt `#C6FF3D` · Electric Blue `#3B82F6` · Crisp Titanium `#F8FAFC` |
| **Type** | Panchang 700/800 · Switzer 400/500/600/700 · Commit Mono 400/700 — self-hosted WOFF2 inlined as data URIs, **zero Google Fonts / CDN requests** |
| **Interactions** | Speedometer telemetry preloader (00→45 km/h + shutter wipe) · corner-HUD header + full-screen staggered spec menu · aerodynamic velocity-trail cursor · real-time 3D configurator (finish / assist / wind tunnel / drag orbit / reset) · scroll-driven sticky horizontal 3-edition showcase with hand-authored SVG elevation drawings · native `<dialog>` geometry & component spec sheet · interactive Spec & Range Simulator · interactive Aero Drag Bench + validation log · programme tiers, process, measured client outcomes & testimonials · Test-Ride & Dealer Inquiry `<dialog>` with validation, success receipt & reference · clean 2-line footer |
| **Verification** | **455 / 455 checks passed · 0 failed** on the live csb.app URL across `1440×900` (117), `390×844` (113), `844×390` (113) and `prefers-reduced-motion` (112): 0 px overflow, 0 app errors, Zero-CLS (max CLS 0.0008), 17 Hover-Delta checks per config, every button, slider, dialog and scroll mechanism clicked and asserted |
| **Screenshots** | `downloads/voltaic-cycles-3d-live.png` (1440×900 live hero: Raw Titanium · Urban · quiet air) · `downloads/voltaic-cycles-3d-aero.png` (1440×900 live hero: Acid Volt · Boost · wind-tunnel streamlines ON) |
| **Build** | `npm install && npm run build` → `dist/` (960 KB total: ~690 KB JS + ~278 KB CSS incl. 8 inlined WOFF2 faces, 0 bitmap assets) |

> **Fictional sample content.** Voltaic Cycles, platform V—01, every edition, price, dealer hub, validation figure, client outcome, quote and email address (`hello@voltaiccycles.example`) is illustrative demo data written for this template. Nothing on the page is a real company, product record or person. Replace the data in `src/data/platform.js`.

---

## 1. What makes this a usable **Business / Industrial Design Portfolio**

A hardware / industrial design studio site has to prove the object exists, let a buyer explore it, quantify the claims, and open a conversation. Every section below exists for one of those jobs, and every control works.

| # | Section (id) | Job | What is actually inside |
|---|---|---|---|
| 1 | **Hero + 3D Configurator** (`#top`) | Show the product, let people play with it | Full-bleed Three.js stage; oversized top-band `VOLTAIC` wordmark; **CONFIGURATOR · V—01** deck: 4 frame finishes (with live material + note + code), 3 assist modes (with live RANGE / TORQUE / TOP SPEED readout), Wind-Tunnel Aero Streamlines toggle with `ON · 45 KM/H · CdA 0.28 m²` readout, RESET VIEW; drag-to-orbit canvas; live `YAW 035° · PITCH +6.0°` HUD readout; 4 platform stats (540 Wh · 95 Nm · 16.2 kg · 0.28 m² CdA); scroll cue |
| 2 | **Editions** (`#editions`) | Three SKUs, one platform | Sticky horizontal scroll showcase (320vh) of **V1 City / V2 Cargo / V3 Gravel** — each panel: index, price, name, tagline, description, 4 metrics (range, mass, payload, tyre), 3 highlights, two CTAs, and a bespoke hand-authored **SVG side-elevation technical drawing** (dimension lines, callouts, rotating spoke groups). Prev/next pager, counter `01 / 03`, progress bar; scroll-snap rail on narrow/short/reduced-motion viewports |
| 3 | **Geometry & Component Spec Sheet** (`dialog.sheet`) | Technical due diligence | Native `<dialog>` per edition: 8-row **geometry table** (reach, stack, head/seat angle, chainstay, wheelbase, BB drop, standover), 8-row **component specification** (motor, battery, drive, brakes, tyres, cockpit / cargo / fork, frame, mass), drawing, highlights, retail price, `Book a test ride` cross-link, Previous/Next pager (+ ← → keys), Escape / backdrop / × close |
| 4 | **Spec & Range Simulator** (`#range`) | Quantify range for *this* rider | Live sliders for **rider weight** (50–120 kg) and **route grade** (−6% … +12%), 3 assist-mode buttons, reactive terrain profile SVG, formula line, semicircular range gauge with big readout, chips, 4 derived stats (Wh/km, pack, % left after a 20 km commute, full charge time), `Book a test ride with this setup` CTA that pre-fills the inquiry |
| 5 | **Engineering & Wind-Tunnel Validation** (`#aero`) | Prove the claims | **Aero Drag Bench**: road-speed slider (20–45 km/h), 3 rider postures (Upright 0.52 m² / Sport 0.38 m² / Aero 0.28 m²), animated streamline diagram whose speed follows the slider, live Drag Force / Aero Power / Saved-vs-Upright readout (`F = ½·ρ·CdA·v²`, `P = F·v`, ρ 1.225). **Validation log**: 4 test cards (46 h aero cell, 212k frame-fatigue cycles, 1,450 km drive dyno, 12.4 m wet brake stop + climate/IP67) and a `Scope a validation run` CTA |
| 6 | **Studio — Programmes, Process & Proof** (`#studio`) | How to hire the studio | 3 engagement tiers (**Frame Architecture Sprint** 6 wks from €18k · **Drive & Battery Integration** 10 wks from €42k *Most booked* · **Full Vehicle Programme** 16–24 wks from €95k), each with scope bullets, price and `Scope a programme` CTA that pre-fills a studio inquiry; 4-step process strip; 3 case studies with hard stats (22% faster depot loops · 96.4% fleet uptime · 6 wks to rideable mule); 2 client quotes; 5 studio facts |
| 7 | **Closing band — Test Ride & Dealer Inquiry** (`#contact`) | Convert | `Ride it before you order it.` + `Book a test ride` / `Dealer & fleet inquiry` CTAs + mailto link; **Test-ride hubs** panel (RTM Rotterdam · CPH Copenhagen · BER Berlin · LIS Lisbon, demo) with `20 MIN RIDE · HELMET PROVIDED · NO DEPOSIT` strip |
| 8 | **Inquiry `<dialog>`** (`dialog.inq`) | Working transaction | Enquiry-type radio pills (Test ride · Dealer / retail · Fleet & cargo · Studio programme), Full name, Email, City, Edition select, optional preferred date (min tomorrow, max +180 days), message textarea with `0 / 600` counter; client-side validation with a floating `role="alert"` summary + inline field errors + `aria-invalid`; studio type hides edition/date; success state with reference **`VC-26-####`**, receipt table and a clear *“Nothing was sent or stored — demo only”* notice; `Send another inquiry`, Close, ×, backdrop and Escape all work; reopening resets the form |
| 9 | **Footer** | Close cleanly | Exactly **two lines**: line 1 = brand mark + `© 2026` + 6 section links + `Back to top ↑`; line 2 = single colophon (fictional demo · Business / Industrial Design portfolio template · Vue 3.5 + Three.js · Self-hosted WOFF2 · No trackers) |

Nothing is decorative-only: every swatch, chip, arrow, slider, toggle, pager and CTA maps to a tested handler.

---

## 2. Hero architecture — a real Three.js electric-bike configurator (no photo-cutout formula)

**Engine:** `src/three/voltaic.js` — `createVoltaicHero({ canvas, stage, reducedMotion, onReadout }) → { api, dispose }`
**Vue host:** `src/components/HeroStage.vue` · **Styles:** `src/styles/hero.css`

### 2.1 Procedural scene inventory (zero external models, zero textures except a generated soft-shadow canvas)

| Element | Count / construction | Implementation |
|---|---|---|
| **Power Spine down tube** (holds the 540 Wh battery) | 1 variable-radius swept tube, 56 × 18 rings | Custom `sweepTube()` along a `CatmullRomCurve3`; radius peaks at **0.078** mid-span; elliptical section flattened **0.66** (aero-deep, narrow laterally) |
| Top tube, seat tube, head tube | 3 swept tubes (40×14, 36×14, flared 0.037) | Same sweep helper with tapered radius functions |
| Chainstays / seatstays | 2 + 2 swept tubes | Tapered 0.018→0.010 and 0.013→0.0085 |
| Fork blades + crown | 2 swept blades + crown cylinder | Tapered 0.020→0.0115, 0.125 wide crown |
| Battery side panel + charge LEDs | 2 capsules + 8 emissive LED bars | `CapsuleGeometry` pills hugging the spine at t = 0.5; `BoxGeometry` LED cells share the assist-accent emissive material |
| **Hub-motor rear wheel** | Tyre torus, rim torus, steel lip, reflective rim stripe, 12 aero spokes, **motor shell** (r 0.088), **6 cooling-fin rings**, 2 **glowing assist rings** (r 0.065), hub cap, rear sprocket, 2-ring brake rotor + 6 spider arms | `TorusGeometry` / `CylinderGeometry` / `BoxGeometry`; emissive rings track the assist mode colour |
| Front wheel | Same rim/tyre/spokes, slim hub (r 0.032), 2 accent rings, brake rotor | Torus + cylinder + box primitives |
| Belt drive + crankset | Chainring torus + disc, BB axle, 2 crank arms, 2 pedals, 2 belt runs (flattened tubes), rear sprocket | Flat belt tubes (flatten 1.8) from chainring to rear hub |
| Cockpit | Stem sweep, swept handlebar, 2 rubber grips, 2 steel brake levers, display pod + lens | Sweeps + capsules + boxes |
| Saddle | Sculpted body capsule + nose capsule + 2 steel rails | Capsule bodies scaled 1 × 0.5 × 1.55; rails sit inside the saddle group (local coords) |
| Fenders + lights | Rear fender arc (Torus arc 2.0 rad), front fender arc (1.25 rad), emissive tail-light bar, headlight housing + emissive lens | Torus tubes scaled 3.1× on Z → 37 mm-wide fender bands |
| Technical turntable plinth | Procedural radial-gradient shadow plane (CanvasTexture), elliptical disc, 3 concentric rings (blue / steel / volt), 64 tick marks | `CircleGeometry` / `RingGeometry` / `LineSegments` |
| Environment & lights | `PMREMGenerator.fromScene(RoomEnvironment)` environment map + hemisphere + key white light + Acid-Volt rim light + Electric-Blue fill light, ACES Filmic tone mapping | Reflections on metal frames; no shadow maps needed |

**Model space:** X = wheelbase axis (rear axle −0.565, front axle +0.565, wheel radius 0.355), Y = up, Z = lateral. **`window.__voltaic`** exposes `{ info, sample(), snapshot(), setFinish(), setAssist(), setAero(), finish, assist, aero, yaw, yawUser, pitch, frames, drags, aeroMix, state }` for verification and remixing.

### 2.2 Four Frame Finishes (buttons in the **FRAME FINISH** deck)

| # | Finish | Hex | metalness / roughness | Notes shown | 3D behaviour |
|---|---|---|---|---|---|
| 01 | **Raw Titanium** (default) | `#C9CED6` | 0.94 / 0.26 | Brushed Ti-6Al-4V over 6061-T6. 0.4 µm bead-blast, clear anodise. | Frame + trim (forks, rims, fenders, seatpost) colour-blended over ~0.4 s |
| 02 | **Signal Cobalt** | `#1D4ED8` | 0.72 / 0.30 · emissive `#0A1E5C` ×0.12 | Six-coat nano-ceramic enamel. Readable from a block away. | Slight internal glow; hero blue glow intensifies (`data-finish="cobalt"`) |
| 03 | **Stealth Carbon** | `#17191F` | 0.42 / 0.50 | 3K twill weave under matte clear. 180 g lighter, no decals. | Matte low-metal response from the RoomEnvironment |
| 04 | **Acid Volt** | `#C6FF3D` | 0.50 / 0.32 · emissive `#3B5200` ×0.22 | Fluoro e-coat with retro-reflective clear. The one you saw first. | Volt glow intensifies (`data-finish="volt"`) |

The blend is time-based (`lerp` factor `1 − e^(−7.5·dt)`) across `mat.frame`, `mat.trim` (and assist accents) so switching is smooth on real GPUs and exact after `sample()` fast-forwards on software GL. `deck__note` has a reserved 2-line height so text changes never shift layout.

### 2.3 Three Assist Modes

| Mode | Chip | Range | Torque | Top speed | Support | Accent | Wheel spin | Flow speed |
|---|---|---|---|---|---|---|---|---|
| **Eco** | `120 km` | 120 km | 45 Nm | 25 km/h | 40% | `#3B82F6` Electric Blue | 0.55 rad/s | 0.60× |
| **Urban** (default) | `85 km` | 85 km | 65 Nm | 32 km/h | 70% | `#C6FF3D` Acid Volt | 0.95 rad/s | 0.85× |
| **Boost** | `95 Nm` | 55 km | 95 Nm | 45 km/h | 100% | `#C6FF3D` Acid Volt | 1.65 rad/s | 1.25× |

Switching a mode updates the deck telemetry (RANGE / TORQUE / TOP SPEED), the `SPIN % SUPPORT` footer, the 3D **LED battery cells**, the **hub-motor rings + front hub rings + rim stripes** (emissive colour lerp, Boost adds extra intensity), the **spoke rotation speed** and the **streamline flow speed**.

### 2.4 Wind-Tunnel Aero Streamlines (toggle in the deck)

- **128 streamlines** (one indexed `LineSegments` draw call, 42 segments each) seeded through a 1.38 m × 1.04 m cross-section, flowing front (+X 1.6) → rear (−X 1.6) and deflected smoothly around the bike envelope by a shared analytic flow field (`deflectAt` / GLSL `deflect`): vertical push 0.24 around the 0.64 body line, lateral widening 0.20, acceleration factor up to ~1.3 in compressed flow.
- **GLSL comet pulses**: each line carries `aT`, `aSeed`, `aSpeed`, `aFade`; the fragment shader moves a sharp-headed, long-tailed pulse along the line (`fract(vT − uTime·travel + seed)`), mixing Electric Blue → Acid Volt by local flow speed, additive blending, `toneMapped: false`. Lines fade softly at the plume edges (`aFade`) and cross-fade with `uMix` (0 ↔ 1 in ~0.4 s).
- **260 wind particles** (one `Points` shader) travel the same field with twinkle, soft round sprite (`gl_PointSize` perspective-scaled) and speed-dependent colour.
- Toggling updates `aria-pressed`, `data-aero="on|off"` on the hero (CSS intensifies blue/volt glows), the readout `ON · 45 KM/H · CdA 0.28 m²` / `OFF · QUIET AIR`, and the shader uniforms. `snapshot().aeroMix` reaches exactly 1 / 0.

### 2.5 Interaction model

- **Drag to orbit** — pointer events on the canvas: `pointerdown` → `setPointerCapture`; `dx` maps to yaw at 0.0072 rad/px, `dy` to pitch at 0.0042 rad/px (clamped −0.22 … +0.5 rad); `drags` counter increments; `touch-action: pan-y` allows vertical page scroll on phones while horizontal drags orbit. Layout containers are `pointer-events: none` so the whole stage between the copy and the deck is grabbable.
- **Idle auto-orbit** — slow ±0.30 rad sine at 0.36 rad/s; fades out while dragging and for 0.9 s after, pauses when the hero is off-screen (`IntersectionObserver`), when the tab is hidden, and while the spec menu (`html.menu-open`) or a dialog (`html.modal-open`) is open.
- **Scroll coupling** — leaving the hero adds up to +0.5 rad yaw and a 7% dolly-in (disabled under reduced motion).
- **Reset view** — clears `yawUser` / `pitchUser` (and renders one frame in reduced motion).
- **Card resize** — `ResizeObserver` on the stage; camera FOV 34°, fit distance `max(3.82, 2.86 / (2·tan 17°·aspect))`, 6% horizontal view offset and 1.8% vertical offset on wide screens so the bike sits clear of the copy and deck.

### 2.6 Framing, resilience, reduced motion & software-GL path

- **Fallback**: if WebGL context creation or scene setup throws, `HeroStage` sets `data-webgl="off"` and renders an inline SVG bike elevation (`STATIC ELEVATION — WEBGL UNAVAILABLE IN THIS BROWSER`).
- **`prefers-reduced-motion: reduce`**: the engine renders **one static frame** (no rAF loop, no idle orbit, no scroll coupling, no wheel spin) and still responds to every configurator control and to manual drag (one `renderNow()` per change); `snapMaterials()` jumps finishes/assists instantly. The preloader is skipped entirely, the velocity cursor is disabled, the editions section uses its snap rail, and all CSS animations/transitions are reduced to 0.001 ms.
- **Software rasteriser (headless CI / no GPU)**: detected via `WEBGL_debug_renderer_info`; adds `html.soft-gl`, caps DPR at 0.92, caps frames to ~30 fps, and swaps glass `backdrop-filter` panels (deck, scrolled header) for near-opaque panels. Real GPUs run the full-quality path.
- **Boot order**: `document.fonts` waits for the 8 inlined WOFF2 faces before Vue mounts (Zero-CLS — see §10); the engine initialises 150 ms after mount so the speedometer preloader gets its first frames before the synchronous WebGL build.

---

## 3. Distinct effects vocabulary (this template's own signature)

| Effect | Where | Implementation |
|---|---|---|
| **Speedometer telemetry preloader** | `Preloader.vue` | Semicircle SVG gauge (ticks, needle, Acid-Volt progress arc, blue inner arc), big tabular `00 → 45 KM/H` counter driven by a 16 ms interval with `easeOutCubic` (620 ms), `PACK · 540 WH` meta, progress bar, then a **two-shutter wipe** (420 ms, cubic-bezier(0.76,0,0.24,1)); 2.2 s hard safety net; `#preloader` is removed from the DOM on finish; never mounted under reduced motion |
| **Corner-HUD header + full-screen spec menu** | `SiteHeader.vue` · `header.css` | Fixed 76/64 px corner bar (brand mark, lab status line with pulsing volt dot, `MENU` pill with morphing burger→×); scrolled state adds blurred carbon glass; menu (`role="dialog" aria-modal`) shows 6 oversized links with `↗` arrows, per-link stagger (`calc(var(--i)*55ms + 80ms)`), a spec sheet card (`FRAME / MOTOR / BATTERY / MASS / AERO / WARRANTY`), CTA + email, and footer coordinates; focus trap, Escape close, focus return, scroll lock |
| **Aerodynamic velocity-trail cursor** | `VelocityCursor.vue` | Canvas-2D overlay on fine-pointer, motion-allowed devices: lagging ring that grows over interactive elements (13 → 21 px), rotating aerodynamic tick marks, leading Acid-Volt dot with glow, tapered blue→volt slipstream from a 230 ms trail, velocity streaks opposite movement; hides over text inputs so the native caret returns; disabled on reduced motion & touch |
| **Sticky horizontal edition showcase** | `EditionsSection.vue` | 320vh section with a `position: sticky` 100svh viewport; scroll progress maps to `translate3d(-pinX)` on a 3-panel track; scroll-spy active panel; pager buttons + ←/→ keys animate the window scroll (with scroll lock so optimistic state never races); automatically becomes a **native scroll-snap rail** (`scroll-padding-left`, snap-aligned) at ≤880 px, ≤560 px height, or reduced motion |
| **Vector technical drawings** | `EditionDrawing.vue` | Bespoke 640×366 SVG elevation per edition: swept frame strokes, Power-Spine battery gradient, spoked wheels with idle rotation (`ed-spin`, 46 s / 58 s reverse, paused under reduced motion), fenders, cargo deck + dashed payload box, drop bars + 40 mm fork + knob ticks, dashed leader callouts, wheelbase dimension line, drafting grid |
| **Interactive Spec & Range Simulator** | `RangeSimulator.vue` | Range sliders with CSS-var fill + custom thumb, 3 modes, reactive gauge (`stroke-dashoffset` transition), reactive terrain-profile path, deterministic formula verified in tests |
| **Aero Drag Bench** | `AeroValidation.vue` | 9 reactive SVG streamlines (CSS dash-flow, `--dur` bound to speed), speed slider, posture pills, computed Drag / Power / Saved readouts |
| **Native `<dialog>` systems** | `EditionDialog.vue` · `InquiryDialog.vue` | `showModal()`, `::backdrop` blur, `aria-labelledby`, scroll locks, cross-dialog prefill hand-off, keyboard paging, error summary + inline validation, `VC-26-####` receipt |
| **Hover-Delta on every interactive surface** | all CSS | 17 measured hover checks per config (hero CTAs, menu button, finish, assist, aero toggle, reset, pager, menu link, range mode, range CTA, posture, tier card, tier CTA, quote, inquiry pill, footer link, + dialog buttons) — every one changes transform / colour / border / shadow / padding on hover |
| **Reveal directive** | `main.js` | `v-reveal` IntersectionObserver adds `.is-in`; opacity + translateY3d only (Zero-CLS), stagger via `--rd`, no-op under reduced motion, disconnected on unmount |

---

## 4. Palette, typography & design tokens

### 4.1 Palette — Deep Carbon / Acid Volt / Electric Blue (60–30–10)

| Role | Token | Hex | Share | Usage |
|---|---|---|---|---|
| Base | `--carbon` | `#08090C` | ~60% | Page background, hero, sections, dialog surfaces |
| Deep base | `--carbon-deep` / `--carbon-2` | `#050608` / `#0C0E13` | — | Footer, gradients, shadows |
| Surfaces | `--panel` / `--panel-2` | `#10131A` / `#151923` | ~30% | Cards, decks, spec tables, input fields, hairline borders (`rgba(248,250,252,.10)`) |
| Ink | `--titanium` | `#F8FAFC` | — | Headings, body emphasis, icons |
| Secondary ink | `--muted` / `--dim` | `#9AA4B6` / `#737D90` | — | Body copy, labels, captions |
| **Primary accent / CTA** | `--volt` | `#C6FF3D` | ~6% | Primary buttons (dark ink `#0A0D05`), active states, big figures, highlights, active gauge arc |
| **Secondary data accent** | `--blue` | `#3B82F6` | ~4% | Slider-2 fill, validation codes, streamlines, hub rings, grade slider, focus accents |
| Error (forms only) | — | `#FF9D90` / `#281517` | <1% | Field validation, floating alert |

Colour harmony: a **complementary split** on the wheel — Acid Volt (≈ 70° yellow-green) sits opposite Electric Blue (≈ 217°), both cooled by the neutral Deep Carbon base; cyan casts on shadows and blue-lit edges keep the chrome/titanium PBR materials legible. CTA isolation (Von Restorff): only one Acid-Volt filled button is visible per view region.

### 4.2 Typography — self-hosted WOFF2, zero CDN

| Face | Weights | Source / licence | Role |
|---|---|---|---|
| **Panchang** | 700, 800 | Indian Type Foundry · Fontshare — ITF Free Font License | Wide extended display: `VOLTAIC` wordmark, section titles, edition names, tier names, big telemetry figures (range, power, validation numbers) |
| **Switzer** | 400, 500, 600, 700 | Indian Type Foundry · Fontshare — ITF Free Font License | UI & body copy, buttons, forms, cards, lists |
| **Commit Mono** | 400, 700 | Commit Mono (Eigil Nikolajsen) — SIL Open Font License 1.1 | Technical telemetry, spec tables, geometry sheets, HUD readouts, kickers, footer colophon |

All 8 faces are inlined in `src/assets/fonts.css` as `url(data:font/woff2;base64,…)` with `font-display: block`. **Zero `fonts.googleapis.com` / `fonts.gstatic.com` requests** (asserted in verification; only CodeSandbox's own preview-gate page fetches its fonts before our app loads).

### 4.3 Shape, spacing & motion tokens

- Radii: `--radius 16px` (panels, deck, dialogs), `--radius-sm 10px` (inputs, chips), 8 px buttons, 6 px header menu, 4 px index tags, 999 px chips.
- Layout: `--pad: clamp(20px, 4.2vw, 60px)`, `--maxw: 1320px`, `--nav-h: 76px` (64 px ≤760 px), sections `clamp(72px, 9vw, 128px)` block padding.
- Motion: `--ease: cubic-bezier(0.16, 1, 0.3, 1)` (reveals, lifts), `--ease-sharp: cubic-bezier(0.76, 0, 0.24, 1)` (shutters), hover 0.25–0.43 s, dialogs 0.36 s, gauge 0.55 s.
- Motion signature: transform/opacity only; no layout-animating properties.

---

## 5. Source map

```
templates/voltaic-cycles-3d-vue/
├── index.html                 meta, theme-color #08090C, inline SVG favicon, title
├── package.json               vue ^3.5.13 · three ^0.170.0 · vite ^5.4.21 · @vitejs/plugin-vue ^5.2.4
├── vite.config.js             base './', cssCodeSplit false, assetsInlineLimit 4 MB (fonts inline)
├── sandbox.config.json        {"template":"static"}
├── README.md                  this file
├── dist/                      production build (index.html + assets/index-*.js + assets/style-*.css)
└── src/
    ├── main.js                8-face font pre-load → createApp → v-reveal directive → mount
    ├── App.vue                Preloader · VelocityCursor · SiteHeader · 6 sections · SiteFooter · InquiryDialog
    ├── assets/fonts.css       8 inlined WOFF2 @font-face faces (generated)
    ├── data/platform.js       ALL copy & numbers + computeRange() + computeAero()
    ├── three/voltaic.js       Three.js engine: sweepTube, bike assembly, plinth, aero shaders, loop, API
    ├── components/
    │   ├── Preloader.vue      speedometer sweep + shutter wipe
    │   ├── VelocityCursor.vue canvas velocity-trail cursor
    │   ├── SiteHeader.vue     corner HUD + teleported full-screen spec menu
    │   ├── HeroStage.vue      3D canvas host + configurator deck + window.__voltaic
    │   ├── EditionsSection.vue sticky horizontal showcase / snap rail + pager
    │   ├── EditionDrawing.vue per-edition SVG technical elevation
    │   ├── EditionDialog.vue  geometry & component spec sheet <dialog>
    │   ├── RangeSimulator.vue Spec & Range Simulator
    │   ├── AeroValidation.vue Aero Drag Bench + validation log
    │   ├── StudioSection.vue  tiers, process, cases, quotes, facts
    │   ├── ClosingBand.vue    test-ride hubs + CTAs
    │   ├── InquiryDialog.vue  Test-Ride & Dealer Inquiry <dialog>
    │   └── SiteFooter.vue     two-line footer
    └── styles/
        ├── base.css           tokens, reset, utilities, buttons, reveal, preloader, cursor, footer, reduced motion
        ├── header.css         HUD + spec menu
        ├── hero.css           full-bleed stage, wordmark, deck, responsive stack
        ├── sections.css       editions, range, aero, studio, closing
        └── dialogs.css        sheet & inquiry dialogs
```

Verification harness lives outside the template in `voltaic-cycles-3d-verify/` (`verify.mjs`, `live-shots.mjs`, `deploy.py`, `build_fonts.py`, `serve-lib.mjs`).

---

## 6. Content data model (`src/data/platform.js`)

| Export | Shape | Consumed by |
|---|---|---|
| `BRAND` | name, descriptor, platform `V—01`, email, availability, batteryWh | header, hero, closing, footer, dialogs |
| `HERO_STATS` | 4 × `{ value, unit, label }` | hero telemetry strip |
| `FINISHES` | 4 × `{ id, name, code, hex, metalness, roughness, emissive, emissiveStrength, swatch, note }` | hero deck + Three.js material target |
| `ASSISTS` | 3 × `{ id, label, chip, range, torque, topSpeed, support, accent, wheelSpeed, flow, note }` | hero deck, Three.js accents/spin/flow, Range Simulator |
| `MENU_ITEMS`, `MENU_SPECS` | 6 nav links + 6 spec rows | header spec menu |
| `EDITIONS` | 3 × `{ id, index, name, tagline, description, price, rangeLabel, weight, payload, tyre, gearing, accent, highlights[3], geometry[8], components[8] }` | editions showcase, SVG drawings, spec sheet dialog |
| `AERO_POSTURES` | 3 × `{ id, label, cda, note }` | Aero Drag Bench |
| `VALIDATION` | 4 × `{ code, title, figure, unit, body }` | validation log |
| `TIERS` | 3 × `{ id, name, weeks, from, body, items[4], flagship }` | studio section + inquiry prefill |
| `PROCESS` | 4 × `{ n, title, note }` | studio process strip |
| `CASES`, `TESTIMONIALS`, `STUDIO_FACTS` | 3 cases · 2 quotes · 5 facts | studio proof |
| `INQUIRY_TYPES` | test-ride · dealer · fleet · studio | inquiry dialog radio pills |

### 6.1 Spec & Range Simulator math (`computeRange`)

```
batteryWh  = 540 Wh
baseWhPerKm = 540 / { eco: 120, urban: 85, boost: 55 }
weightMul  = 1 + 0.0075 × (weight − 74)          weight clamped 50…120 kg
gradeMul   = grade ≥ 0 ? 1 + 0.075 × grade : max(0.55, 1 + 0.05 × grade)   grade clamped −6…+12 %
rawKm      = 540 / (baseWhPerKm × weightMul × gradeMul)
rangeKm    = clamp(18, 160, round(rawKm))
whPerKm    = 540 / rawKm
commutePct = max(0, round((1 − 20 / rawKm) × 100))
```

| Scenario (verified live) | Expected | Why |
|---|---|---|
| Urban · 74 kg · 0% | **85 km** | baseline (`6.35 Wh/km`) |
| Eco · 74 kg · 0% | **120 km** | baseline |
| Boost · 74 kg · 0% | **55 km** | baseline |
| Eco · 100 kg · +6% | **69 km · 7.8 Wh/km · 71% left** | weight ×1.20, grade ×1.45 |
| Urban · 50 kg · −6% | **148 km · "Long descent"** | weight ×0.82, grade ×0.70 |
| Boost · 120 kg · +12% | **22 km · 7% left** | weight ×1.35, grade ×1.90 |
| Reset to defaults | **85 km** | returns to Urban / 74 kg / 0% |

### 6.2 Aero Drag Bench math (`computeAero`)

```
ρ = 1.225 kg/m³ ;  v = speed / 3.6  (20…45 km/h)
dragN   = 0.5 × ρ × CdA × v²
powerW  = dragN × v
upright = 0.5 × ρ × 0.52 × v³
savedW  = max(0, upright − powerW)
```

| Scenario (verified live) | Drag | Aero power | Saved vs upright |
|---|---|---|---|
| 45 km/h · Aero (0.28 m²) | 26.8 N | **335 W** | **287 W** |
| 45 km/h · Upright (0.52 m²) | 49.8 N | **622 W** | 0 W |
| 25 km/h · Upright | 10.3 N | **107 W** | 0 W |
| 25 km/h · Sport (0.38 m²) | 8.1 N | **78 W** | **29 W** |

---

## 7. Interaction & state map

| Control | Selector(s) | State / effect | Verified |
|---|---|---|---|
| Finish swatch ×4 | `.finish[data-finish]` | `finish` ref, `aria-pressed`, `.is-on`, code/name label, note, engine target colour + material blend, `data-finish` on hero | button state, label and exact material hex `#c9ced6 / #1d4ed8 / #17191f / #c6ff3d` |
| Assist mode ×3 | `.assist[data-assist]` | `assist` ref, `aria-pressed`, chip, 3 telemetry values, deck footer, engine LED/ring colour, wheel speed, flow speed | telemetry 120 km/45 Nm/25; 85/65/32; 55/95/45 & engine values |
| Aero toggle | `.aeroToggle` | `aero` ref, `aria-pressed`, `data-aero="on|off"`, readout text, `uMix` → 1/0, aeroGroup visibility | mix 1 + visible → mix 0 + hidden |
| 3D canvas | `.hero__canvas` | drag yaw/pitch, `drags++`, live YAW/PITCH readout | yaw 0 → −0.936 rad, pitch 0 → −0.151 rad, readout regex |
| Reset view | `.deck__reset` | yawUser/pitchUser → 0 (renders in reduced motion) | exact 0 |
| Menu button | `.hud__menu` | opens `.specmenu` (aria-modal, scroll lock, focus first link, stagger), toggles to CLOSE/× | opacity 1, 6 links, 6 specs, focus inside |
| Menu links ×6 | `.specmenu__link[data-nav]` | close → smooth scroll to section; Escape closes & returns focus | scroll to Editions reached ±90 px |
| Edition pager | `[data-ctl="prev|next"]` | pin mode: window scroll to stage with lock until `scrollend`; rail mode: snap scroll one panel with lock | prev 02/03 → next 03/03; rail next/third panel |
| Open spec sheet | `[data-sheet]` | `dialog.sheet.showModal()`, index = edition | 8 geometry + 8 component rows, title & counter |
| Sheet pager | `[data-ctl="sheet-prev|next"]`, ← → keys | cycles 01→02→03→01, content re-animates | Next, ArrowRight, ArrowLeft all verified |
| Sheet CTA | `[data-sheet-ride]` | closes sheet, opens inquiry prefilled `test-ride` + edition | type + edition match |
| Sheet close | ×, Escape, backdrop click | closes, removes `modal-open`, unlocks scroll | all three verified |
| Edition test ride | `[data-ride]` | opens inquiry prefilled `test-ride` + edition | type + edition |
| Range inputs | `#rider-weight`, `#route-grade`, `.rmode[data-mode]` | v-model.number → `computeRange` → gauge, chips, stats, profile, formula, `aria-valuetext` | 7 scenarios |
| Range CTA | `[data-ctl="range-inquiry"]` | opens inquiry prefilled with setup summary message | message contains "Range lab setup: Urban, 74 kg rider, 0% grade → 85 km estimated" |
| Aero bench | `#aero-speed`, `.posture[data-posture]` | `computeAero` → Drag/Power/Saved, `data-power`, streamline `--dur` | 4 scenarios + animation duration changes |
| Tier CTA | `[data-scope]` | opens inquiry `studio` type with programme name in message | edition/date hidden, message prefilled |
| Closing CTAs | `[data-ctl="open-inquiry|open-dealer"]` | open inquiry `test-ride` / `dealer`, form reset | verified |
| Inquiry form | `#inq-name` `#inq-email` `#inq-city` `.itype` `#inq-edition` `#inq-slot` `#inq-message` | validation on submit; error summary (`role="alert"`, floating, Zero-CLS) + inline errors + `aria-invalid`; counter; studio hides edition/date; success reference `VC-26-####`; `Send another` resets; close ×/Escape/backdrop/Close | empty submit (4 errors), bad email (1 error), valid submit, receipt rows, studio submit, reset-on-reopen |
| Footer links | `.footer__nav a`, `.footer__top` | smooth scroll (instant under reduced motion) | Back to top → scrollY 0 |
| Keyboard | `Escape` (menu/dialogs), `← →` (sheet paging, pinned editions), `Tab` trap in spec menu, focus return | verified |

Global side-states on `<html>`: `menu-open` (spec menu), `modal-open` (any dialog), `vc-cursor-on` (custom cursor active), `soft-gl` (software WebGL detected). The WebGL loop pauses whenever `menu-open` or `modal-open` is present.

---

## 8. Responsive behaviour

| Breakpoint / condition | Behaviour |
|---|---|
| **> 980 px and > 640 px height** (e.g. 1440×900) | Hero is a full-bleed 100svh stage with wordmark band top, copy bottom-left, configurator deck bottom-right, telemetry strip bottom; editions use the pinned 320vh sticky horizontal track; proof uses the 2-column layout; process 4 columns |
| **≤ 1240 px** | Deck readout text and extra HUD tokens hide to prevent crowding |
| **≤ 1080 px** | Aero bench/log stack; proof stacks with quotes + facts in 2 columns |
| **≤ 980 px or ≤ 640 px height** (covers 390×844 and 844×390) | Hero switches to normal flow: wordmark → 3D stage (`min(46svh, 420px)`, 320 px in landscape) → copy → full-width deck → telemetry strip; editions become a snap rail; range/studio/closing stack; process 2×2 |
| **≤ 760 px** | Wordmark scales to `13.2vw` (fits `VOLTAIC` inside 350 px), nav shrinks to 64 px, tier cards 1-up, case stats inline, hub notes drop to a second grid row, section headers single-column |
| **≤ 440 px** | Hero CTAs stack full-width; process 1 column; closing CTAs full-width; deck reset button compacts |
| **≤ 400 px** | Wordmark `13.4vw`; deck swatches/assist buttons tighten padding |
| **Landscape 844×390** | Heights rule → stacked hero with 320 px stage; editions rail; dialogs use `94dvh` fixed height with internal scrolling (sheet hides the drawing under 560 px height to keep tables visible) |
| **Reduced motion** | Preloader skipped, cursor canvas absent, static WebGL frame, editions rail, reveals instant, CSS animations/transitions 0.001 ms |

All four tested viewports report **0 px horizontal overflow** (`scrollWidth` 1430/380/834/1430 vs innerWidth 1440/390/844/1440 — the 10 px difference is the reserved scrollbar gutter).

---

## 9. Accessibility & reduced motion

- Semantic landmarks: `<header>`, `<main>`, `<section aria-labelledby>`, `<footer>`, one `<h1>` with full accessible name (`Voltaic Cycles — Electric Urban Mobility and Industrial Design Studio`), ordered `h2`/`h3`/`h4`.
- 3D canvas: `role="img"` + descriptive label explaining drag + configurator controls; decorative layers are `aria-hidden`.
- Every button has an accessible name (text or `aria-label`) — asserted for every rendered button; toggles use `aria-pressed`; the menu uses `aria-expanded` + `aria-controls`; dialogs are labelled by their `<h2>`; native `<dialog>` supplies focus containment and inert background.
- Every form input has a `<label for>`; range inputs provide human `aria-valuetext` ("100 kilograms", "+6% average grade, steep climb"); the error summary is `role="alert"` with `tabindex="-1"` and receives focus on failed submit; invalid controls get `aria-invalid` + `aria-describedby`.
- Keyboard: skip link → `#editions`; spec menu Tab loop, Escape close, focus return to `MENU`; sheet `← →` paging and Escape; backdrop clicks; buttons reachable in DOM order (pin-mode panels remain in the tab order and scroll the track when focused via pager).
- Focus-visible: 2 px Acid-Volt outline with 3 px offset on every control; radio pills show focus ring on their visible span via `:has(input:focus-visible)`.
- Contrast: Titanium `#F8FAFC` on Carbon `#08090C` ≈ 19:1; Muted `#9AA4B6` ≈ 8:1; dark ink `#0A0D05` on Acid Volt `#C6FF3D` ≈ 17:1.
- `prefers-reduced-motion: reduce`: verified in a dedicated 1440×900 config (112 checks): preloader never mounts, cursor canvas absent, spoke animations 0.001 ms, WebGL renders a single static frame (frame counter unchanged over 500 ms) yet finishes, assists, aero and drag still work; dialogs/menu open and close; editions rail and pager work.

---

## 10. Performance & Zero-CLS engineering

- **Font-first boot**: `main.js` awaits `document.fonts.load()` for the 8 faces + `document.fonts.ready` before mounting Vue, so layout is measured once with final metrics (CLS dropped from 0.02 to ≤ 0.0008 on mobile).
- **Reserved dynamic heights**: deck note (`min-height: 2.8em`), deck footer (`min-height: 30px`), fixed telemetry grid columns, gauge container aspect ratio, inquiry dialog fixed inner height (`min(92dvh, 820px)`), reserved inline error slots (16 px) and a **floating absolutely-positioned validation summary** so errors never reflow the form, sheet rows sized by content; `scrollbar-gutter: stable` so lock/unlock never shifts the page.
- **Reveal & hover motion use transform/opacity/colour only** — no layout reads/writes in animation frames; scroll handlers are rAF-throttled (editions) or cheap math (hero scroll coupling).
- **WebGL efficiency**: one `LineSegments` for 128 streamlines, one `Points` for 260 particles, merged smooth normals on swept tubes, no shadow maps, physics-free analytic flow field, idle loop pauses off-screen / hidden / under overlays, 30 fps cap + 0.92 DPR under software GL.
- **Bundle**: single JS 689.8 KB (195.7 KB gzip) + single CSS 277.8 KB (171.2 KB gzip, includes 8 WOFF2 fonts); zero images, zero runtime UI libraries, zero network requests beyond the HTML/CSS/JS trio.
- **Live CLS** (PerformanceObserver, `hadRecentInput` only): desktop **0.0002**, mobile **0.0004**, landscape **0.0008**, reduced **0.0002** — gate `< 0.01`.
- **Preloader safety**: hard 2.2 s timeout guarantees the page is never held even if software GL blocks the main thread; on real GPUs the full sequence is ~1.1 s (620 ms sweep + 70 ms hold + 420 ms shutter).

---

## 11. Verification summary

**Live URL:** https://f9g9xs.csb.app/ · **Date:** 2026-12-21 · **Result: 455 / 455 checks passed · 0 failed**

| Config | Viewport | Checks | Passed | CLS | Overflow | App errors |
|---|---|---|---|---|---|---|
| `desktop` | 1440 × 900 | 117 | 117 | 0.0002 | 0 px (1430 ≤ 1440) | 0 |
| `mobile` | 390 × 844 | 113 | 113 | 0.0004 | 0 px (380 ≤ 390) | 0 |
| `landscape` | 844 × 390 | 113 | 113 | 0.0008 | 0 px (834 ≤ 844) | 0 |
| `reduced` | 1440 × 900 · `prefers-reduced-motion` | 112 | 112 | 0.0002 | 0 px (1430 ≤ 1440) | 0 |

What the suite covers (all four configs unless noted):
- **Preloader**: mounts, sweep passes through intermediate speeds and reaches `45 KM/H`, completes in 1.4–2.1 s under software GL (limit 0.3–2.6 s), removed from DOM; reduced motion: never mounts.
- **Three.js engine**: hook present (`128` streamlines, `260` particles), frames advancing (or static in reduced), 4 finish buttons → exact material hexes `#c9ced6`, `#1d4ed8`, `#17191f`, `#c6ff3d`; 3 assist modes → exact telemetry + engine state; aero toggle → mix 1/visible → mix 0/hidden; pointer drag → yaw/pitch change + drags counter + readout text; reset → zero; canvas directly draggable (not blocked by layout).
- **Velocity cursor** (desktop): canvas active + class, draws pixels after movement, native cursor hidden; absent under reduced motion.
- **Spec menu**: full-screen, opaque, `aria-modal`, scroll lock, 6 links with non-zero stagger (0 ms under reduced), focus moves inside, Escape closes + returns focus + unlocks, link navigates to Editions, link Hover-Delta.
- **Editions**: 3 panels + 3 SVG drawings (≥ 60 SVG paths), 320vh pinned mode on desktop / rail mode on mobile·landscape·reduced, scroll progress → `02 / 03` → `03 / 03` alignment, pager prev/next with scroll completion, rail snap pager + scroll-spy, pager Hover-Delta.
- **Spec sheet dialog**: opens for active edition, title/counter, 8 geometry + 8 component rows, drawing, Next + ArrowRight + ArrowLeft paging, `Book a test ride` cross-handoff, Escape close, backdrop close, scroll lock release, direct card CTA prefill.
- **Range simulator**: defaults 85 km; Eco 120 / Boost 55 / Urban 85; 4 additional formula scenarios; unit text, chips, profile label, formula coefficients, `aria-valuetext`, gauge number sync; Hover-Delta on mode + CTA; CTA prefill summary.
- **Aero bench**: defaults, Upright, Sport, speed change, `data-power`, 9 streamlines, 4 validation cards, animation duration changes with speed, posture Hover-Delta.
- **Studio**: 3 tiers, 1 flagship, 4 steps, 3 cases, 2 quotes, 5 facts; tier card / tier CTA / quote Hover-Delta; studio prefills.
- **Inquiry dialog**: in-viewport, scroll lock, labels, 4 types; empty submit → `role="alert"` summary + 4 inline errors + `aria-invalid` + focus on summary; invalid email → 1 error; counter `37 / 600`; valid submit → `VC-26-####` success + receipt rows; `Send another` resets; studio type hides edition/date and submits without edition; Close / backdrop close; reopen resets; pill Hover-Delta.
- **Footer**: 2-line structure (6 links + colophon), hover delta, Back to top → 0.
- **Cross-cutting**: palette tokens exact, 3 families loaded, 0 external font/CDN hosts (app phase), single `<h1>`, canvas `role=img`, every button named, all `<label for>` present, all `#` anchors valid, Zero-CLS, 0 px overflow, 0 console/page errors, zero external network hosts after the csb gate.

**Live-host notes:** First direct visits to `*.csb.app` show CodeSandbox's one-time `Yes, proceed to preview` anti-phishing interstitial (HTTP 400 with its own fonts) and a host-injected `Open Sandbox` badge appears bottom-right; both are CodeSandbox preview chrome, not part of the template. The harness handles the gate, clears host-gate requests, and filters the host `/api/v1/sandboxes/{id}/phishing` CORS call. Headless Chromium runs on SwiftShader software GL (hence the ~2.1 s preloader in desktop CI; real GPUs run ~1.1 s at 60 fps).

**Reproduce:**

```sh
# live (default BASE is http://127.0.0.1:4497 when URL is unset)
URL=https://f9g9xs.csb.app/ TAG=live CFG_FILTER=desktop ./voltaic-cycles-3d-verify/run.sh verify.mjs
URL=https://f9g9xs.csb.app/ TAG=live CFG_FILTER=mobile MERGE=1 ./voltaic-cycles-3d-verify/run.sh verify.mjs
URL=https://f9g9xs.csb.app/ TAG=live CFG_FILTER=landscape MERGE=1 ./voltaic-cycles-3d-verify/run.sh verify.mjs
URL=https://f9g9xs.csb.app/ TAG=live CFG_FILTER=reduced MERGE=1 ./voltaic-cycles-3d-verify/run.sh verify.mjs

# local dist preview (served in-process from templates/voltaic-cycles-3d-vue/dist on :4497)
./voltaic-cycles-3d-verify/run.sh verify.mjs
```

Reports: `voltaic-cycles-3d-verify/verify-live.json` and `verify-live.log`.

---

## 12. 5-minute cross-profession remix guide

The engine is generic *hero-product configurator* code wearing a bike costume; the data file does most of the re-skinning.

| New profession / product | Swap in `data/platform.js` | 3D & layout edits | Palette / type nudge |
|---|---|---|---|
| **Electric motorcycle / e-moped studio** | Rename `EDITIONS` to e.g. *M1 Urban, M2 Delivery, M3 Scrambler*; update range/torque/top-speed; change `FINISHES` to paint/clear-coat names; validation log → crash/brake/dyno tests | In `voltaic.js` replace frame tube coordinates (`spinePts`, `topTube`, forks) with a larger scooter body shell + chunkier tyres (`R_OUT` 0.42), add a headlight fairing | Swap `--volt` for racing orange `#FF6A2B`, keep carbon base |
| **E-cargo logistics / last-mile fleet** | Focus on **V2 Cargo** as the hero edition; tiers → Fleet pilot (40 units), Depot charging design, Driver training; cases with km/co₂/time-per-drop stats | Emphasise the cargo deck; add a range CTA tied to payload; could add a payload slider to `computeRange` | Keep Acid Volt + add safety Yellow, or go Depot Green `#22C55E` |
| **Adaptive mobility / trike & handcycle studio** | Add editions *A1 Step-through, A2 Trike, A3 Handcycle*; geometry table adds seat height, hip angle, turning radius; assist modes become *Therapy / Commute / Hill* | Add a third rear wheel (`buildWheel(false)` at x −0.75, z ±0.14) and wide seat; camera fit wider | Warm high-contrast palette (Cobalt → `#0EA5E9`, Carbon `#101418`) |
| **Electric boat / marine tender** | Platform becomes a hull; finishes → Gelcoat White / Signal Cobalt / Carbon Grey / Rescue Orange; ranges in nautical miles; range lab adds **sea state / current** instead of grade | Replace the bike group with a lofted hull + deck + outboard hub; streamlines read as wake/water flow (raise `CY` to 0.25, flatten deflection) | Deep navy `#06121F` + Aqua `#2DD4BF` + White |
| **Robotics / warehouse AGV studio** | Editions → *Tug, Pallet, Shelf*; range model uses **payload kg + ramp %**; validation log → cycle endurance, IP rating, fleet uptime | Root group swap for chassis, wheels at 4 corners, lidar mast; same orbit/preloader/menu/cursor | Industrial graphite + Signal Amber `#F59E0B` + safety blue |
| **Premium audio / hardware studio (e.g. turntable or synth)** | Finishes → Anodised Aluminium / Walnut / Signal Cobalt / Acid Volt; assists → *Phono / Line / Bluetooth*; range simulator → tone-arm tracking/rumble bench | Swap the bike mesh for a plinth product built with the same `sweepTube()`/torus helpers; keep wind-tunnel only if it fits, else rename the flow toggle to "Acoustic field" | Carbon + champagne metal + one neon accent |

Steps: (1) edit `src/data/platform.js`; (2) rename brand tokens in `BRAND`/`index.html` meta/title; (3) adjust `src/three/voltaic.js` geometry and `createVoltaicHero` comments; (4) tweak `--volt` / `--blue` in `base.css`; (5) `npm run build`; (6) run `verify.mjs` and fix selectors/copy assertions that depend on old strings.

---

## 13. Local development, build & deployment

```bash
cd templates/voltaic-cycles-3d-vue
npm install
npm run dev        # Vite dev server
npm run build      # → dist/ (single JS + single CSS + index.html)
npm run preview    # local preview of dist/
```

- **Vite config**: `base: './'` (portable on any sub-path), `cssCodeSplit: false`, `assetsInlineLimit: 4 MB` — every asset except the code bundle is inlined so `dist/` is just `index.html`, `assets/index-*.js` and `assets/style-*.css`.
- **CodeSandbox static deploy** (`voltaic-cycles-3d-verify/deploy.py`): POSTs the 4 text files (`index.html`, `assets/index-*.js`, `assets/style-*.css`, `sandbox.config.json = {"template":"static"}`) as `{ files: { path: { content } } }` to `https://codesandbox.io/api/v1/sandboxes/define?json=1` — no `package.json` / `vite.config.js` / `package-lock.json` are uploaded (uploading `package.json` flips CodeSandbox into bundler mode). Sandboxes are create-only without an account; only the final ID `f9g9xs` is shared here.
- **Harness files**: `voltaic-cycles-3d-verify/verify.mjs` (455-check suite), `live-shots.mjs` (delivery + QA screenshots from the live URL), `build_fonts.py` (regenerates `src/assets/fonts.css` from WOFF2 files), `serve-lib.mjs` (in-process static server), `lib.mjs` (Chromium launch with retry).

---

## 14. Credits & licences

- **Runtime**: Vue 3.5.13 (MIT) · Three.js r170 (MIT) · Vite 5.4.21 (MIT) · `@vitejs/plugin-vue` 5.2.4 (MIT).
- **Type**: **Panchang** 700/800 and **Switzer** 400/500/600/700 — Indian Type Foundry, distributed by Fontshare under the ITF Free Font License (free for personal & commercial use, self-hostable). **Commit Mono** 400/700 — Eigil Nikolajsen, SIL Open Font License 1.1. Latin subsets only, inlined as data URIs; licence notices belong to the font authors.
- **Assets**: **none external.** No photos, no 3D models, no icon packs, no CDN calls. The bike, plinth, shadows, technical drawings, streamlines, favicon and every icon are hand-authored geometry / inline SVG / Canvas 2D in this template.
- **Content**: all names, figures, prices, standards references, dealer hubs, quotes and email addresses are fictional demo content for a portfolio template (email uses the reserved `.example` TLD).

---

## 15. Dense typo-tolerant keyword block (for main-site search)

`voltaic cycles` `voltaiccycles` `voltaic-cycle` `voltaec cycles` `voltiac cycles` `voltaic cycle` `vaultic cycles` `voltaiccycles3d` `voltaic cycles 3d` `voltaic 3d vue` `V—01` `V-01` `V1 City` `V2 Cargo` `V3 Gravel`

**Category:** Business / Industrial Design portfolio · business portfolio · business agency template · studio portfolio · design studio portfolio · industrial design portfolio · industrial design studio · product design studio · hardware studio · mobility studio · electric mobility portfolio · EV studio portfolio · e-bike brand site · e-bike studio · electric bike configurator · bike configurator · 3D product configurator · product configurator template · vehicle configurator · car configurator alternative · spec sheet template · technical spec sheet · dealer locator template · test ride booking template · range calculator template · fleet inquiry · B2B studio site · engineering studio portfolio · manufacturing portfolio · portfolio template for studio

**Subject & features:** electric bike · ebike · e-bike · electric bicycle · urban mobility · micro-mobility · hub motor · 95 Nm · 540 Wh · 16.2 kg · hydroformed frame · 6061-T6 · power spine · battery downtube · belt drive · carbon belt · 4 frame finishes · Raw Titanium · Signal Cobalt · Stealth Carbon · Acid Volt · 3 assist modes · Eco 120 km · Urban 85 km · Boost 95 Nm · wind tunnel · wind-tunnel aero streamlines · aerodynamics · CdA 0.28 m² · drag bench · airflow particles · range simulator · range calculator · rider weight · route grade · spec & range simulator · geometry sheet · geometry table · component spec · V1 City · V2 Cargo · V3 Gravel · longtail cargo bike · gravel e-bike · validation log · fatigue test · dyno · aero cell · programmes · retainer · design sprint · frame architecture sprint · drive & battery integration · full vehicle programme · process · case studies · testimonials · dealer inquiry · test ride dialog · studio portfolio sections

**Stack & engineering:** Vue 3 · Vue 3.5 · Vue SFC · Vue `<script setup>` · Vite 5 · Vite 5.4 · Three.js · Three.js r170 · WebGL · WebGLRenderer · GLSL · ShaderMaterial · PMREMGenerator · RoomEnvironment · custom shader · particles · LineSegments · procedural 3D · zero dependency UI · CSS custom properties · CSS grid · container-free responsive · prefers-reduced-motion · reduced motion · native dialog · `<dialog>` · showModal · aria-modal · aria-pressed · aria-expanded · focus trap · focus return · keyboard navigation · Escape close · backdrop close · form validation · role=alert · aria-invalid · success receipt · VC-26 reference · Zero-CLS · CLS · cumulative layout shift · Hover-Delta · hover delta · hover state · 0px overflow · responsive · 1440×900 · 390×844 · 844×390 · landscape · mobile · tablet · desktop · cross-browser · Chrome · Edge · Firefox · Safari · CodeSandbox · csb.app · Define API · static template · sandbox.config.json · self-hosted fonts · WOFF2 · data URI fonts · zero Google Fonts · no CDN · no trackers · privacy-safe · offline fonts · Panchang · Switzer · Commit Mono · Fontshare · ITF Free Font License · SIL OFL · Deep Carbon #08090C · Acid Volt #C6FF3D · Electric Blue #3B82F6 · Crisp Titanium #F8FAFC · dark theme · industrial UI · technical UI · telemetry HUD

**Effects:** speedometer preloader · telemetry sweep 00 → 45 KM/H · shutter wipe preloader · counter preloader · corner HUD header · full-screen staggered spec menu · kinetic menu · velocity-trail cursor · custom cursor · aerodynamic cursor · drag to orbit · orbit controls · idle auto-orbit · 3D material swap · frame finish switcher · assist mode switcher · wind tunnel toggle · sticky horizontal scroll · sticky showcase · pinned section · scroll-driven horizontal gallery · scroll snap rail · SVG technical drawing · SVG elevation · vector bike drawing · spinning spokes · range gauge · semicircular gauge · terrain profile · animated streamlines · dash-flow SVG · hover lift cards · clip reveal · scroll reveal

**Common typos & aliases (search-normalised):** `voltaic` `voltaic cycles templete` `voltaic cycles template` `voltaic cycles portofolio` `voltaic cycles portfolo` `voltaic cycles portfolio` `voltatic cycles` `voltaic cyclse` `e-bike templete` `ebike template` `electric bike portofolio` `industrial desgin portfolio` `industiral design portfolio` `industral design portfolio` `idustrial design template` `bussiness portfolio` `bussines portfolio template` `buisness portfolio` `studio portofolio` `desgin studio portfolio` `product configurater` `configrator` `configurater` `confugurator` `configuratoin` `3d configurater` `three js configurator` `vue configurator` `vue3 templete` `vute template` `vue js portofolio` `vite templete` `threejs` `three js` `three.js template` `web gl` `webgl configurator` `glsl shader` `shader streamlines` `windtunnel` `wind tunnel aero` `aero dynamics` `aerodynamic streamline` `speedometre` `pre-loader` `preload animation` `cursur` `cursor trail` `curssor` `hover delta` `hoverdelta` `zero cls` `zero cumulative layout shift` `no layout shift` `reduced-motion` `prefers reduced motion` `figma to code` `dribbble style` `awwwards style` `codrops style` `godly website` `landingfolio` `dark industrial website` `acid green website` `volt green` `neon green dark ui` `blue and lime`
