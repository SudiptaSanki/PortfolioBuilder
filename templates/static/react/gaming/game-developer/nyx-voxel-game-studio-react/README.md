# Nyx & Voxel — Indie Game & Interactive Worlds Studio

> **PORTFOLIO TYPE: BUSINESS / GAME STUDIO PORTFOLIO · USABLE & DETAILED**
> A deployable one-page business portfolio for an indie game studio, interactive worlds agency or co-development team — not a gallery mock-up and **not** the retired “background photo + cutout + 6-plate grid” formula. Built with **React 18 + Vite 5.4 + Three.js (WebGL)**: a real, playable **3D isometric voxel diorama** hero with drag-to-orbit, three live **Lighting Modes** (Daylight / Dusk / Neon Night) and three live **Weather Particles** modes (Clear / Fireflies / Rain), a `60 FPS // WORLD READY` split-curtain preloader, a minimalist corner HUD + full-screen 6-panel staggered curtain menu, a target crosshair + interactive ring cursor with contextual labels, sticky stacking world cards with procedural SVG key art and native `<dialog>` devlog / engine / stats inspectors, an interactive capability console, a filterable devlog timeline, a staggered studio team grid, and a validated Publisher / Client Inquiry `<dialog>`.

| | |
|---|---|
| **Portfolio type** | **BUSINESS / GAME STUDIO PORTFOLIO** — usable for indie studios, co-dev teams and interactive agencies |
| **Template name** | `nyx-voxel-game-studio-react` |
| **Stack** | React 18.3 · Vite 5.4.21 · Three.js 0.170 (WebGL + GLSL) · plain modern CSS (zero UI framework, zero animation library) |
| **Live preview** | **https://7xlk32.csb.app/** · editor: https://codesandbox.io/s/7xlk32 · sandbox ID `7xlk32` |
| **Source folder** | `templates/nyx-voxel-game-studio-react/` |
| **Hero architecture** | Full-bleed **Three.js WebGL isometric voxel diorama** (floating stepped islands, GLSL water, beacon tower, lantern path, observatory cabin, crystal groves, ruin arch, shader waterfall, 160 GPU fireflies, 460 rain streaks) with editorial typography and a live HUD control deck — no background photo, no cutout, no 6-plate grid |
| **Palette** | Deep Arcade Void `#07060E` · Neon Mint `#34D399` · Electric Coral `#FB7185` · Crisp White `#F8FAFC` |
| **Type** | Unbounded (display, variable 200–900) · Space Grotesk (body, variable 300–700) · JetBrains Mono (HUD/mono, variable 400–800) — self-hosted WOFF2 data URIs, zero Google Fonts CDN |
| **Photography** | 6 verified Pexels photographs, every URL pinned with `&fm=jpg` (HTTP 200 + loaded in Chromium): 4 team portraits, 1 studio-floor photo, 1 playtest-corner photo |
| **Motion & interactivity** | Three.js drag orbit + inertia + idle drift · live lighting/weather lerp · GLSL water + rain ripples · `60 FPS // WORLD READY` preloader · corner HUD + 6-panel curtain menu · target crosshair + ring cursor with contextual labels · sticky stacking cards + 3D tilt/glare · SVG key-art animations · interactive capability tabs · filterable timeline + press-facts copy · `<dialog>` devlog/engine/stats tabs · validated inquiry form + success ref · full `prefers-reduced-motion` path |
| **Deliverable screenshots** | `downloads/nyx-voxel-game-live.png` (1440×900 live hero, Dusk + Fireflies) · `downloads/nyx-voxel-game-diorama.png` (1440×838 six-panel live diorama sheet: 3 lighting × 3 weather modes) |
| **Verification** | **306 / 306 live checks passed** at 1440×900 (84), 390×844 (75), 844×390 (75) and `prefers-reduced-motion` (72) — 0 app errors, 0px overflow, CLS 0.0004–0.0038, Hover-Delta 5/5 |

---

## 1. What makes this a usable **Business / Game Studio Portfolio**

A gallery of pretty screenshots is not a portfolio a game studio can send to a publisher, client or platform holder. This template ships the real sections a business or studio needs, with clean hierarchy, short scannable copy, and working interactions around every one of them.

| Expected Business / Game Studio section | How this template delivers it |
|---|---|
| **Hero with studio positioning + live proof of craft** | Full-bleed Three.js 3D isometric diorama with drag-to-orbit and live **Lighting (Daylight / Dusk / Neon Night)** + **Weather (Clear / Fireflies / Rain)** controls, giant **NYX & VOXEL** Unbounded masthead, positioning line, **Explore the Worlds** + **Pitch a Project** CTAs, 4 studio stats (`04` shipped worlds · `4.8M` players · `09` craftspeople · `60` FPS on handheld), live `MODE //` + `WX //` HUD readouts, AZ degree readout + Reset View |
| **Interactive Games & Worlds Showcase** | Four fully written worlds — **Tidewalker** (co-op exploration, 2024), **Hollow Circuit** (systems roguelite, 2025), **Moss & Meteor** (cozy physics sandbox, in development 2026), **Paper Moon** (narrative puzzle-platformer, 2023). Sticky stacking cards on desktop/tablet (previous card scales + dims under the next), procedural animated SVG key art with 3D pointer tilt + glare, status/year/genre/platforms, metrics, engine highlights, stack chips and a native `<dialog>` with **Devlog (3 dated technical notes)**, **Engine Breakdown (4 modules + budget)** and **Ship Stats** tabs, plus **Next World** cycling |
| **Studio Capabilities** | Interactive 3-tab console: **01 Gameplay Systems**, **02 Custom Shaders**, **03 Worldbuilding & Audio**. Each panel loads its own animated SVG diagram (ECS node graph / shader orb + code / layered biome + audio waveform), 4 concrete deliverables, stack chips and typical rhythm/timeline. Arrow-key tab navigation included. Followed by a 4-step **Process strip** (`01 Prototype → 02 Vertical Slice → 03 Production → 04 Launch & Live-Ops`) |
| **Releases & Devlog Timeline** | Six dated entries across 2023–2026 with type filters (**All 6 · Releases 3 · Devlogs 1 · Milestones 2**), hover states, **Read entry** `<dialog>` with 4 field-note bullets and **Next** entry, plus **Copy Press Facts** for press/media outreach |
| **Studio Team** | Studio story + 4 facts (`2019`, `09`, `02`, `100%`), real studio-floor photo with reveal + caption, and four staggered team lead cards with real portraits (grayscale → colour hover), hover quote reveal (always visible on touch), role, bio, skill tags and **NOW //** current-focus line |
| **Publisher / Client Inquiry `<dialog>`** | Two commercial tracks on the closing panel — **Publisher & Co-Dev Pitch** (from $60k, 6–24 weeks) and **Brand & Interactive Commission** (from $25k, 4–10 weeks). The `<dialog>` form captures name, work email, studio/company, inquiry type, budget band, timeline, target platforms and project brief; validates 6 required fields with persistent zero-shift error slots; confirms with an **`NX-YYYY-####`** reference, summary table, **Copy Brief**, **Open Email Draft** (`mailto:hello@nyxvoxel.studio` with encoded ref + brief) and **Edit Brief**; resets cleanly on next open |
| **Footer** | Clean two-line studio footer: `© 2026 Nyx & Voxel Studio · Kyoto · Lisbon · Remote · hello@nyxvoxel.studio`, then `Indie Game & Interactive Worlds Studio · All titles, people & metrics are fictional placeholders.` |

**Who this suits:** independent game studios, co-development / porting teams, interactive-installation and brand-world studios, and game-adjacent agencies that need one credible link for publishers, platform holders, brand clients and press. Every title, person, metric and email in `src/data/content.js` is original fictional placeholder copy — swap the data file and ship.

---

## 2. Hero architecture — real Three.js 3D isometric voxel diorama (no photo cutout formula)

The retired formula (background photo + `rembg` cutout + 6-plate grid) is nowhere in this build. The hero is a **live WebGL scene** with editorial typography over it and a glass HUD control deck beside it — zero raster background, zero cutout, zero 6-plate gallery.

### 2.1 Scene inventory (`src/lib/diorama.js`, ~1,590 lines)

| Element | How it is built | Scale / detail |
|---|---|---|
| **Main floating island** | Six stepped voxel layers batched into **one `THREE.InstancedMesh`** (`InstancedMesh` with per-instance colour): grass top (`#34d399` / `#10b981` / `#22c55e`), winding slate stone path, carved pond (`CylinderGeometry` dark glass slab + glowing torus rim), and 5 tapered rock-cliff layers with occasional glowing ore seams | ~5.2-block radius, 6 layers, hundreds of instanced voxels |
| **Satellite islands** | Back-left elevated **waterfall island** (pond + shader waterfall sheet + mist glow) and back-right elevated **crystal-ruin islet** (Ruin arch + rune octahedron), plus two tiny stepping-stone islets front-left / front-right | 4 extra floating landmasses |
| **Beacon tower** | Stepped stone pedestal, 3 glowing crystal core blocks, emissive orb, **3 counter-rotating additive torus rings** (mint / coral / mint), twin additive light beams (wide cone + narrow core), pulsing glow sprite + PointLight | Tower ~3.6 units tall, rings 0.68 / 0.98 / 1.32 radius |
| **Observatory cabin** | Stepped base + two-tier roof, chimney, two emissive windows, warm glow sprite | Placed right side of main island |
| **Lantern path** | 7 voxel posts with alternating warm / coral emissive lantern cubes + additive glow sprites | Winding path from shore to beacon |
| **Voxel pines** | 11 main-island pines + 3 satellite pines built from voxel trunks and stacked canopy cubes in 5 emerald/teal shades | Each 4–6 stacked voxel tiers |
| **Crystal groves & underside crystals** | 5-shard crystal cluster on main island, 2 shards on waterfall island, 2 shards + rune on ruin islet, plus 7 hanging crystals beneath the islands — `ConeGeometry(…, 4)` with emissive mint / coral material | `CrystalEmissive` pulses with each lighting mode |
| **GLSL water plane** | `PlaneGeometry(46, 46, 92, 92)` with custom `ShaderMaterial`: 3-wave vertex displacement, colour gradient between `uColorA` → `uColorB`, glow bands, hexagonal-ish grid sparkle, **rain ripple field driven by `uRain`**, smooth fog blend into the sky colour | ~8,464 vertices, animated per frame |
| **Waterfall sheet** | `PlaneGeometry(1.02, 2.6, 1, 14)` custom shader with scrolling streaks and edge fades, tinted per lighting mode | Flows off the waterfall island |
| **Ripple rings** | 3 flat additive torus rings around the island base, breathing scale + palette colour | 5.6 / 7.3 / 9.1 radius |
| **Stars & dust** | 520 `Points` on a wide halo dome (opacity follows `starsOpacity`), 95 slow-drifting dust motes | Visible mainly at Dusk / Neon |
| **Fireflies (GLSL)** | 160 `THREE.Points` with custom `ShaderMaterial`: orbital drift + vertical bob + flicker in vertex shader, per-point hue mix between mint / warm / coral, soft radial glow in fragment shader, additive blending | Shown in **Fireflies** weather mode |
| **Rain (GLSL)** | 460 `THREE.LineSegments` (920 vertices) with custom `ShaderMaterial`: per-drop speed / phase, falling loop `mod(y - t·speed, 15)`, wind drift + 0.62-unit streak tail — zero CPU per-frame buffer updates | Shown in **Rain** weather mode; also drives water ripples |
| **Fog & sky** | `scene.background` + `THREE.Fog` lerped between modes (`#0B1A2E` / `#1A0C2E` / `#050410`) | Seamless with page void |

### 2.2 Live Lighting Modes (smoothly lerped in the render loop)

Every palette property — sky, fog, hemisphere / sun / fill / ambient colours and intensities, point-light colours and intensities, water colours, foam, waterfall tint, pond colour, crystal / lantern / beacon emissive intensities, glow-sprite opacity, star opacity, firefly colours, rain colour, cloud tint and beam opacity — interpolates with `1 - exp(-dt · 4.8)` so switching modes feels like time passing rather than a hard cut.

| Mode | Sky / mood | Key light | Beacon / Crystals | Water | Particles |
|---|---|---|---|---|---|
| **Daylight** | Deep cool blue `#0B1A2E`, turquoise water | Warm sun `#FFF1D0` 1.18 + cyan fill | Mint `#34D399`, calm glow | `#0B6E6A` → `#38BDF8` | Soft dust, no stars |
| **Dusk** | Violet-plum `#1A0C2E`, coral horizon | Low coral sun `#FF8A5C` + violet fill | Coral `#FB7185` beacon, mint-teal crystals | `#3B1A6E` → `#FB7185` | Stars 45%, 160 fireflies |
| **Neon Night** | Near-black void `#050410` | Cyan sun `#22D3EE` + coral fill | Bright mint `#34D399` + coral crystals | `#032523` → `#34D399` | Stars 95%, rain + ripples |

### 2.3 Live Weather Particles

| Mode | What changes live |
|---|---|
| **Clear** | Fireflies and rain fade out; ambient dust and stars remain; water stays calm |
| **Fireflies** | 160 additive GPU fireflies drift and flicker around the islands; hue blends mint → warm coral by phase |
| **Rain** | 460 slanted additive rain streaks fall and loop in the vertex shader; water shader raises wave amplitude and adds animated rain ripples (`uRain` 0 → 1) |

### 2.4 Camera, orbit & responsiveness

- **Drag to orbit** — pointer drag rotates azimuth and polar angle with clamped tilt, velocity inertia and decay; gentle idle drift resumes after 2.2 s; live `AZ 045°` readout updates while dragging; **Reset View** returns to 45°.
- **Pointer parallax** — pointer position nudges the camera target slightly (±0.55 x, ±0.32 y) when not dragging.
- **Responsive fit** — camera FOV (`38°` portrait / `32°` desktop / `30°` wide), fitted radius (`15–46`) and `setViewOffset` composition nudge adapt to 1440×900, 390×844 and 844×390 so the diorama stays clear of copy and control deck.
- **Drag touch handling** — canvas uses `touch-action: pan-y`, so vertical page scrolling still works on phones while horizontal drags orbit the world.
- **Software WebGL detection** — SwiftShader / llvmpipe drops pixel ratio to 1.25 and uses `PCFShadowMap`; real GPUs render at `min(dpr, 1.75)` with `PCFSoftShadowMap`.
- **Paused off-screen / hidden** — `IntersectionObserver` on the canvas and `visibilitychange` stop the rAF loop when the hero is out of view or behind another tab; it resumes on return.
- **No WebGL / fallback** — `HeroScene` renders a CSS voxel-plate fallback (`.hero-webgl-fallback`) if WebGL context creation fails; lighting / weather buttons remain present.
- **`prefers-reduced-motion`** — the engine runs a **single static frame** (`renderStatic`) with no rAF loop; changing lighting or weather or resetting the view redraws one frame on demand. The preloader and custom cursor are not rendered.

---

## 3. Distinct effects vocabulary (React Bits / GSAP / Codrops style, no repeated formula)

| Effect | Where | How it works |
|---|---|---|
| **Preloader — `60 FPS // WORLD READY` + split curtain** | `Preloader.jsx` + `base.css` | Frame counter ticks `00 → 60 FPS` with a mint → coral progress bar and `000% → 100%` readout (~430 ms), then commits the reveal phase with `flushSync` and two full-width shutters slide apart (top up, bottom down, 300 ms) — ~0.8 s total. Uses `data-preloader` (`boot` / `reveal`) and is **not mounted at all** under reduced motion. |
| **Minimalist corner HUD navbar** | `Navbar.jsx` + `nav.css` | Fixed top HUD with voxel-cube logo + **NYX & VOXEL** wordmark, centred `01 / 06 — SECTION` indicator updated by `IntersectionObserver`, `OPEN FOR 2026–27` status dot, top 2 px scroll-progress bar, and a pill `MENU` button whose 2×2 mint blocks morph into a clean coral `×` via pseudo-elements. Condenses from 76 px to 62 px on scroll with blur backdrop. |
| **Full-screen 6-panel staggered curtain menu** | `Navbar.jsx` + `nav.css` | Clicking Menu slides 6 vertical panels down from the top in a 40 ms stagger; the inner layer fades/rises and 6 oversized Unbounded links stagger in (`--i` delays) with index numbers, descriptions, hover slide + arrow fly-out. Contains studio email/locations and a **Pitch a Project** CTA. Escape closes + restores focus to the Menu button; Tab is focus-trapped; body scroll locks via `html.menu-open`; panel and link transitions run cleanly and are collapsed under reduced motion. |
| **Target crosshair + interactive ring cursor** | `Cursor.jsx` + `base.css` | Desktop fine pointers only: a mint centre dot with 4 crosshair ticks + lagging 44 px ring (lerp 0.17). Plain interactive elements get a 62 px coral ring (`is-hover`); labelled targets get a 76 px mint ring with contextual mono text from `data-cursor-label` (`EXPLORE`, `PITCH`, `DRAG` over the diorama, `VIEW` over world key art, `DEVLOG`, `MEET` over team portraits, `BRIEF`, `RESET`, `MENU` / `CLOSE`). Hides over text inputs (native caret restored) and is display-none by default on touch/reduced contexts. |
| **Sticky stacking world cards** | `WorldsShowcase.jsx` + `sections.css` | Four cards stick at `top: 86px`; a rAF scroll handler computes `--stack-p` per card as the next card approaches, scaling the covered card to 0.955 and dimming it to ~68% brightness. On mobile the cards unstick into clean vertical cards; on reduced motion no dynamic transform is applied. |
| **3D pointer-tilt key art + glare** | `WorldsShowcase.jsx` | Moving the pointer over a card’s SVG key-art panel writes `--rx`, `--ry`, `--mx`, `--my` so the art tilts in perspective and a specular radial glare follows the cursor (desktop fine pointers, off under reduced motion). |
| **Procedural animated SVG key art** | `WorldCardArt.jsx` (4 artworks, 600×420) | No raster game screenshots: **Tidewalker** (animated lighthouse beam, waves, bobbing islands + boat, bright moon), **Hollow Circuit** (dash-animated trace pulses, breathing nodes, orbiting cards, rotating dashed chip), **Moss & Meteor** (orbiting ring, three falling meteors, bobbing planetoid, growing sprouts), **Paper Moon** (folded crescent moon, hovering origami bird, fox + ember on paper hills). Pure inline SVG + CSS keyframes; `preserveAspectRatio` switches to `meet` inside the dialog so the full art appears as a framed card. |
| **World `<dialog>` devlog / engine / stats** | `WorldDialog.jsx` | Native `showModal()` modal with fixed shell height (`min(740px, 86dvh)`) for Zero-CLS; header (kicker, title, tagline, Close), framed SVG art card, 3 tabs (`Devlog` with 3 dated technical entries, `Engine Breakdown` with 4 module cards + 3-row budget + stack chips, `Ship Stats` with 3 metrics + 4-cell grid + highlights), footer with **Next World** and **Back to Stack**. Escape, backdrop click and Close all close; focus returns natively; `html.dialog-open` locks body scroll. |
| **Interactive capability console** | `Capabilities.jsx` | Vertical 3-tab list (`aria-orientation="vertical"`, ArrowUp/Down/Left/Right keyboard support) driving a panel that swaps an animated SVG diagram + heading + prose + 4 deliverables + stack chips + rhythm line. Left active tab has an inset mint bar, gradient fill and slide arrow. |
| **Release & devlog timeline** | `DevlogTimeline.jsx` | Filter chips (`All / Releases / Devlogs / Milestones`) with live counts filter 6 entries; each card has a type-coloured node + vertical rail, hover slide/glow, **Read entry** `<dialog>` (`<dialog>` with summary + 4 bullets + **Next** entry), and **Copy Press Facts** (Clipboard API write + confirmation state). |
| **Staggered team grid with colour-reveal** | `StudioTeam.jsx` + `sections.css` | 4 portrait cards (2 flush, 2 offset 32 px on desktop) with grayscale → full-colour + zoom on hover, hover quote reveal, index/city pills, name, mono role, bio, tags and `NOW //` line. On touch devices (`hover: none`, `pointer: coarse`) quotes are visible and portraits stay lightly desaturated without hover. |
| **Publisher / Client Inquiry `<dialog>`** | `InquiryDialog.jsx` | Fixed-height shell (`min(700px, 88dvh)`) for Zero-CLS across form → errors → success. Custom validation (`noValidate`) for 6 required fields + email regex; error slots are always reserved (`.field-msg`) so error messages never shift layout; focuses first invalid field with `preventScroll`; selects and checkbox pills styled consistently; success view shows `NX-YYYY-####` reference, 6-cell summary, `Copy Brief` with confirmation, `Open Email Draft` mailto with encoded ref + brief, `Edit Brief` preserving values; opening resets to a clean empty form; `flushSync`-style state reset happens before `showModal`. |
| **Scroll reveals** | `hooks/useReveal.js` | Lightweight `IntersectionObserver` adding `.in` for opacity/translate reveals (transform + opacity only, never layout). Under reduced motion all reveal states are forced visible. |
| **Hover-Delta everywhere** | CSS | Measured Hover-Delta passes 5/5 on desktop: world card CTA (border/background/transform/shadow), capability tab (background/border/transform), timeline card (background/border/transform), team card (transform/border/shadow), footer email link (colour/border). Also designed: hero CTAs, deck light/weather pills, menu button, curtain links, close buttons, filter chips, track cards, process steps, platform pills, dialog tabs. |
| **Zero-CLS engineering** | `base.css`, `dialogs.css`, `main.jsx` | Fonts decode before first React paint; `scrollbar-gutter: stable` on `html`; fixed-height dialog shells (world & inquiry) so switching tabs / error / success never resizes the modal; reserved error slots; fixed aspect ratios on every photo frame; reveals use transform/opacity only. Live CLS: 0.0038 desktop, 0.0005 mobile, 0.0011 landscape, 0.0004 reduced. |

---

## 4. Palette, typography & design tokens

### 4.1 Palette — Deep Arcade Void / Neon Mint / Electric Coral (zero warm cream, bone or terracotta)

| Token | Hex | Role |
|---|---|---|
| `--void` | `#07060E` | Deep Arcade Void — page & nav background |
| `--void-2` / `--panel` / `--panel-2` | `#0B0A17` / `#0E0D1C` / `#121026` | Lifted surfaces, cards, panels |
| `--white` | `#F8FAFC` | Crisp White — headings & primary text |
| `--muted` / `--muted-2` | `#A3AEC2` / `#6F7A91` | Body copy, labels, meta |
| `--mint` / `--mint-soft` / `--mint-deep` | `#34D399` / `#6EE7B7` / `#059669` | Neon Mint — primary CTA, active states, section accents, focus ring |
| `--coral` / `--coral-soft` | `#FB7185` / `#FDA4AF` | Electric Coral — secondary accents, hover ring, eyebrows, markers, errors |
| `--amber` / `--cyan` / `--violet` | `#FBBF24` / `#22D3EE` / `#A78BFA` | Lantern warmth, rain / water, devlog nodes |
| `--line` / `--line-strong` | `rgba(248,250,252,.10)` / `.18` | Hairlines and borders |

**60-30-10 in practice:** 60 % Deep Arcade Void + lifted dark panels, 30 % Crisp White / muted slate type and hairlines, 10 % Neon Mint & Electric Coral actions and live accents. Primary button: solid Neon Mint with void text (`#05130E`); secondary: ghost with mint hover; world cards carry a per-world accent (`mint` or `coral`) that switches CTA, tagline and hover glow.

### 4.2 Typography — self-hosted WOFF2, zero CDN

| Face | CSS family | Axis / weights | Use |
|---|---|---|---|
| **Unbounded** | `'Unbounded'` | variable `200 900` | Hero `NYX & VOXEL`, section titles, world titles, card headings, dialog titles, preloader headline |
| **Space Grotesk** | `'Space Grotesk'` | variable `300 700` | Body paragraphs, buttons, navigation, form fields, summaries |
| **JetBrains Mono** | `'JetBrains Mono'` | variable `400 800` | Eyebrows, HUD readouts, preloader scale, indices, chips, dates, form labels, footer |

All three variable faces are embedded as **WOFF2 data URIs in `src/fonts.css`** (built by `nyx-work/build_fonts.py` — raw 102 kB, 137 kB base64; **zero** `fonts.googleapis.com` / `fonts.gstatic.com` requests at runtime). `src/main.jsx` awaits `document.fonts.load(...)` + `document.fonts.ready` (with a 1.2 s fallback timeout) before the first React render so the first layout already uses the final fonts — no font-swap CLS.

### 4.3 Shape & motion tokens

```css
--gutter: clamp(20px, 4.6vw, 72px);
--nav-h: 76px;               /* 64px mobile, 54px landscape */
--radius: 20px;              /* cards 18–24px, pills 999px */
--ease: cubic-bezier(.2,.8,.2,1);
```

---

## 5. Source map

```
templates/nyx-voxel-game-studio-react/
├── index.html                     Meta, OG, inline SVG voxel favicon, Pexels preconnect, noscript
├── package.json                   React 18.3.1 · React DOM 18.3.1 · Three 0.170.0 · Vite 5.4.21
├── vite.config.js                 base './', react plugin, single CSS bundle, es2019 target
├── sandbox.config.json            {"template":"static"}
├── dist/                          Built static output (index.html + 1 CSS + 1 JS; text-only for Define API)
└── src/
    ├── main.jsx                   Loads WOFF2 faces before mounting React root (zero font-swap CLS)
    ├── App.jsx                    Composes Preloader, Cursor, Navbar, Hero, sections, dialogs, Footer
    ├── fonts.css                  Unbounded / Space Grotesk / JetBrains Mono as base64 WOFF2 data URIs
    ├── data/content.js            STUDIO, NAV_LINKS, HERO_STATS, WORLDS (4 with devlog/engine/budget),
    │                              CAPABILITIES + PROCESS, TIMELINE (6), TEAM (4), photos, inquiry options
    ├── hooks/
    │   ├── useReducedMotion.js    Live matchMedia listener for prefers-reduced-motion
    │   └── useReveal.js           IntersectionObserver reveal for [data-reveal]
    ├── lib/
    │   └── diorama.js             Three.js engine: instanced voxel archipelago + pond slabs + beacon +
    │                              cabin + lanterns + crystals + GLSL water/waterfall + stars/dust +
    │                              GLSL fireflies & rain + 3 palettes + palette lerp + orbit + resize +
    │                              reduced-motion static render + WebGL fallback + disposal
    ├── components/
    │   ├── Preloader.jsx          "60 FPS // WORLD READY" counter + split-curtain reveal (skipped reduced)
    │   ├── Cursor.jsx             Crosshair dot + lagging ring + contextual label + hover/text states
    │   ├── Magnetic.jsx           Small magnetic translate wrapper for buttons
    │   ├── Navbar.jsx             Corner HUD, progress bar, active section, 6-panel curtain menu
    │   ├── HeroScene.jsx          React wrapper around createDiorama + CSS fallback if no WebGL
    │   ├── Hero.jsx               Full-bleed diorama stage, editorial copy, Light/Weather control deck
    │   ├── WorldCardArt.jsx       4 animated procedural SVG key arts (tide / circuit / moss / paper)
    │   ├── WorldsShowcase.jsx     Sticky stacking world cards + 3D tilt/glare + metrics + CTAs
    │   ├── WorldDialog.jsx        Native <dialog> with Devlog / Engine Breakdown / Ship Stats tabs
    │   ├── Capabilities.jsx       3-tab capability console + 3 animated SVG diagrams + 4-step process
    │   ├── DevlogTimeline.jsx     Filterable timeline, entry <dialog>, Copy Press Facts
    │   ├── StudioTeam.jsx         Studio story + photo + 4 staggered team cards
    │   ├── InquirySection.jsx     Closing panel, 2 partnership tracks, inquiry CTA, playtest photo
    │   ├── InquiryDialog.jsx      Validated publisher/client form + NX-#### success, copy, mailto, edit
    │   └── Footer.jsx             Clean two-line studio footer
    └── styles/
        ├── base.css               Tokens, reset, buttons, chips, sections, reveals, cursor, preloader, reduced
        ├── hero.css               Hero stage, copy, HUD readouts, glass control deck, fallback, responsive
        ├── nav.css                Corner HUD, progress bar, menu button morph, curtain menu, responsive
        ├── sections.css           Worlds stack, capability console, timeline, studio/team, inquiry, footer, SVG art keyframes
        └── dialogs.css            Native dialog shells, world/devlog dialogs, inquiry form + success, responsive
```

---

## 6. Real photography & media

All raster imagery uses verified Pexels photos with `&fm=jpg` and `auto=compress&cs=tinysrgb&w=…` — every URL returned **HTTP 200 image/jpeg** and loaded in Chromium (`naturalWidth > 0`). Fictional game key art is intentionally **procedural inline SVG** so no stock photo is misrepresented as gameplay.

| Photo ID | Subject | Where used |
|---|---|---|
| `15756409` | Artistic portrait of a young woman in dark studio | Aiko Tanaka — Co-founder & Creative Director |
| `33261966` | Contemplative professional portrait in studio | Rafael Mendes — Co-founder & Technical Director |
| `37178230` | Stylish woman in design studio setting | Maya Okafor — Art Director & Worldbuilder |
| `21967308` | Man posing against black studio background | Sora Lindqvist — Audio Director & Composer |
| `28550000` | Creative workspace with tablet and neon light | Studio story — Studio Floor photo card |
| `33050960` | Neon-lit gaming/playtest setup | Inquiry closing panel — Playtest Night banner |

---

## 7. Verification & QA evidence

Live verification was run against **https://7xlk32.csb.app/** using Playwright (headless Chromium + SwiftShader WebGL) across four profiles. Script: `nyx-voxel-verify/verify.mjs` (runner `nyx-voxel-verify/runr.sh`, deploy `nyx-voxel-verify/deploy.py`).

| Profile | Viewport / mode | Live checks | Failed | CLS | Hover-Delta | App errors | Overflow |
|---|---|---:|---:|---:|---:|---:|---:|
| Desktop | 1440 × 900 | **84 / 84** | 0 | 0.0038 | 5 / 5 | 0 | 0 px |
| Mobile | 390 × 844 (touch) | **75 / 75** | 0 | 0.0005 | touch path | 0 | 0 px |
| Landscape | 844 × 390 (touch) | **75 / 75** | 0 | 0.0011 | touch path | 0 | 0 px |
| Reduced motion | 1440 × 900, `prefers-reduced-motion: reduce` | **72 / 72** | 0 | 0.0004 | n/a | 0 | 0 px |
| **Total** | | **306 / 306** | **0** | all < 0.01 | | **0** | **0 px** |

Local `dist/` preview was also verified across the same four profiles: **306 / 306** local checks (desktop 84, mobile 75, landscape 75, reduced 72), 0 errors.

**What the harness proves**
- **Preloader**: MutationObserver capture of `.preloader` → `boot` → `is-reveal` → detached; headline matches `\d{2} FPS // WORLD READY`; 2 shutters + percentage readout; skipped and unmounted under reduced motion; scroll lock released.
- **3D diorama**: canvas fills viewport, frame loop renders (`data-frames` advances), Day/Dusk/Neon each produce **distinct live screenshot hashes**, Clear/Fireflies/Rain each produce **distinct live screenshot hashes**, drag changes azimuth ≥ 5° and updates `AZ` readout, Reset View returns to 45°, contextual cursor labels (`EXPLORE`, `DRAG`, hover ring, brand link).
- **Menu**: 6 curtain panels settle to identity transform, 6 links reveal opacity > 0.95, body locked, first link focused, Escape closes + restores focus to Menu button, link closes menu and scrolls to `#worlds`.
- **Worlds**: 4 cards, sticky on desktop/tablet (`position: sticky`) vs relative on mobile/landscape, header reveal, pointer tilt vars, `<dialog>` opens with 3 devlog entries, Engine tab shows 4 modules + 3 budget rows, Stats tab shows 3 metrics + 4 facts, Next World switches to Hollow Circuit and resets to Devlog, Escape & Close button close, key-art click opens correct world, previous card `--stack-p > 0.15`.
- **Capabilities**: 3 tabs switch panel + visual (systems → shaders → worlds), `aria-selected` updates, ArrowDown keyboard navigation works, 4 process steps present.
- **Devlog**: filter counts (3 releases / 1 devlog / 2 milestones / all 6), Copy Press Facts confirmation, entry `<dialog>` 4 bullets, Next entry, Escape closes.
- **Studio**: 4 team cards + 4 portraits + studio photo all loaded (`naturalWidth > 0`), photo frame reveal, touch quote/grayscale path on mobile & landscape, team card Hover-Delta on desktop.
- **Inquiry**: CTA opens dialog inside viewport; empty submit shows 6 errors and focuses first invalid; invalid email rejected alone; valid submit shows `NX-YYYY-####`, summary table & mailto with ref; Copy Brief confirmation; Edit Brief keeps values; Close & Escape close and unlock; reopening resets to an empty form; footer exactly 2 lines.
- **Global**: self-hosted fonts active, zero Google Fonts/Gstatic requests, every visible image loaded, all Pexels responses 200, all photos `&fm=jpg`, cumulative layout shift < 0.01, zero horizontal overflow, zero app console/page errors.

**Live artifacts:** `nyx-voxel-verify/verify-live-desktop.json`, `verify-live-mobile.json`, `verify-live-landscape.json`, `verify-live-reduced.json` · local: `verify-local-*.json` · deploy record: `nyx-voxel-verify/deploy.json` (sandbox `7xlk32`, 4 files, 979,190 chars) · screenshots: `downloads/nyx-voxel-game-live.png`, `downloads/nyx-voxel-game-diorama.png`, plus `nyx-voxel-verify/shots/live-*.png` for every section, dialog, menu, mobile and landscape.

> **Host note:** CodeSandbox serves a one-time “Yes, proceed to preview” gate and injects preview-layer scripts (`sse-hooks`, watermark/“Open Sandbox” iframe) that are host chrome, not the template. The live harness hides that host iframe for capture and filters only host-origin noise; zero application errors were recorded.

---

## 8. Remix guide — make it your studio

1. **Edit `src/data/content.js`** — replace `STUDIO` (name, email, locations, season), `WORLDS` (titles, genres, metrics, highlights, 3 devlog entries, engine modules, budget), `CAPABILITIES` + `PROCESS`, `TIMELINE`, `TEAM`, `STUDIO_PHOTO`, `CLOSING_PHOTO`, and the inquiry option arrays. No component edits needed for new copy.
2. **Swap team / studio photos** — replace the six `images.pexels.com/photos/<id>/...&fm=jpg` URLs in `content.js` (keep `&fm=jpg`), or point them at your own CDN. Update `alt` text.
3. **Re-theme the diorama** — edit the three palettes at the top of `src/lib/diorama.js` (`makePalettes()`): every colour and numeric (`sunInt`, `hemiInt`, `beaconEmissive`, `waterA/B`, `glowOpacity`, `starsOpacity`, …) interpolates live. Scene geometry lives in the same file (`buildIsland`, `addCrystal`, `LANTERNS`, `TREE_SPOTS`, `cloudSeeds`).
4. **Re-theme the page** — palette tokens live in `src/styles/base.css` `:root`; dialog sizing in `dialogs.css`; section layout in `sections.css`; hero layout in `hero.css`; HUD/menu in `nav.css`.
5. **Swap fonts** — put WOFF2 files in a work folder, run a `build_fonts.py` equivalent to emit `src/fonts.css` as data URIs, update the `document.fonts.load(...)` list in `src/main.jsx` and `--font-display / --font-body / --font-mono` in `base.css`.
6. **Wire the inquiry form** — `InquiryDialog.jsx` confirms locally (`NX-YYYY-####`) and generates a `mailto:` draft. POST `submitted.message` to your Formspree / Resend / API endpoint in `onSubmit` when ready.
7. **Build & deploy** — `npm install && npm run build` then publish `dist/` as a static sandbox via the Define API (`nyx-voxel-verify/deploy.py`) or any static host (Netlify, Vercel, Cloudflare Pages, GitHub Pages). `vite.config.js` uses `base: './'` so sub-path hosting works.

---

## 9. Deep analytic, typo-tolerant keyword & search block

**Primary tags:** Business Portfolio · Game Studio Portfolio · Indie Game Studio Website · Interactive Worlds Studio · Co-Development & Publisher Pitch Portfolio · B2B Studio Portfolio · React 18 · Vite 5.4 · Three.js WebGL · GLSL · Interactive 3D Diorama · Isometric Voxel World · Usable Business Portfolio Template.

**Archetype & intent queries:** business portfolio website template, agency portfolio template, game studio portfolio website, indie game studio website template, game developer portfolio, game company portfolio, game studio landing page, interactive studio portfolio, creative technology studio website, publisher pitch portfolio, co-development studio website, b2b portfolio template, game studio one page website, playable hero website, interactive diorama website, three.js game studio site, react three fiber alternative, vanilla three.js portfolio, dark neon game studio template, futuristic game studio website, game dev portfolio with devlog, game studio with releases timeline, game studio team page, game studio contact page, publisher inquiry form, client inquiry dialog, games showcase with dialogs, interactive capabilities section, business portfolio template 2026.

**Brand & fictional names:** Nyx & Voxel, Nyx and Voxel, Nyx Voxel Studio, Tidewalker, Hollow Circuit, Moss & Meteor, Moss and Meteor, Paper Moon, Aiko Tanaka, Rafael Mendes, Maya Okafor, Sora Lindqvist, hello@nyxvoxel.studio, Kyoto game studio, Lisbon audio room, 4.8M players, 9 craftspeople.

**Tech & effects keywords:** React 18.3, Vite 5.4.21, Three.js 0.170, WebGL, WebGL2, GLSL shader, ShaderMaterial, custom water shader, waterfall shader, rain ripple shader, instanced voxel mesh, InstancedMesh, flat shading, PCFSoftShadowMap, ACESFilmicToneMapping, point lights, hemisphere light, directional sun, emissive crystals, glow sprite, additive blending, palette lerp, exponential smoothing, drag to orbit, orbit inertia, camera parallax, azimuth readout, reset view, lighting modes, daylight mode, dusk mode, neon night mode, weather particles, clear weather, fireflies particles, GLSL points, rain line segments, particles, volumetric beam, beacon tower, rotating rings, floating islands, voxel trees, voxel cabin, voxel lanterns, crystal ruins, pond slab, terrain, 3D diorama, isometric world, tilt-shift look, interactive hero, WebGL fallback, reduced motion static frame, `prefers-reduced-motion`, IntersectionObserver pause, ResizeObserver, SwiftShader software WebGL fallback, devicePixelRatio clamp, CSS custom properties, CSS grid, CSS keyframes, SVG animation, SVG key art, procedural game art, native `<dialog>`, showModal, backdrop click, Escape close, focus restoration, aria-modal, aria-selected, aria-pressed, aria-invalid, role=tablist, role=tabpanel, focus trap, skip link, keyboard navigation, ArrowDown tabs, sticky stacking cards, scroll-driven card scale, `--stack-p`, 3D tilt hover, pointer glare, split curtain preloader, numeric preloader, `60 FPS // WORLD READY`, corner HUD navbar, scroll progress bar, active section indicator, full-screen curtain menu, staggered panels, morph menu icon, custom cursor, crosshair cursor, ring cursor, lagging cursor, contextual cursor label, magnetic button, hover delta, zero cls, zero layout shift, cumulative layout shift, font preload, self-hosted fonts, WOFF2 data URI, base64 font, Unbounded font, Space Grotesk font, JetBrains Mono font, variable font, Pexels photography, `&fm=jpg`, Pexels portraits, studio photo, no Google Fonts CDN, no background cutout formula, no six plate grid, no rembg, standalone React template, zero UI framework, zero animation library.

**Portfolio archetype comparisons:** personal portfolio vs business portfolio, business portfolio vs agency portfolio, game studio portfolio vs personal portfolio, professional consultant portfolio, job cv portfolio, creator portfolio, academic faculty portfolio, interactive studio portfolio, co-dev portfolio, publisher pitch deck alternative, game studio press kit page.

**Common misspellings & typo aliases:** portfoloi, portfoli, protfolio, portofolio, portfolo, portfolioo, portpholio, portfoliowebsite, templete, templatee, tempalte, templat, gamestudio, game studioo, game stuido, game devlopment, game devlopement, indigame, indie gamee, indei game, intractive, interactiv, interactve, interective, diarama, dioramma, dioroma, diorammma, isometrick, izometric, isometricc, voxal, voxell, voxles, voxelz, webgl, web gl, webgl2, threejs, three js, three.js, three-js, react18, react js, vite5, vitejs, shaderr, shadeer, shadders, custom shaderr, lightening mode, lighing modes, lighting mode, lighing, wether, wheather, weather particles, fireflys, fire flies, fireflis, particels, particals, particle effect, orbit, oribit, orbt, curser, cursur, cusor, curose, custom cursur, cursur trail, preloader, preloader screen, pre-loading, loading screen, split curtain, curtain menu, fullscreen menu, sticky cards, stacking cards, sticky stacking, keyart, svg keyart, native dialouge, dialouge, dialog box, modal popup, dev log, devlog, dev-log, devlog timeline, engin breakdown, engine brake down, capabilites, capabiliteis, capabilties, abilites, teammeet, testimonals, testemonials, endorse ments, inquirry, enquery, enquiry form, contact form, publisher form, validation errors, mailto draft, zero cls, zero-cls, cumulative layout shift, hover delta, hover-delta, reduced motion, prefers reduced motion, accessibility, a11y, responsive, mobile portfolio, landscape phone, codesandbox, csb.app, define api, static deploy, static export, standalone template, npm run build, vite build.

**Long-tail exact queries:** “business portfolio website template for indie game studio”, “react three js interactive voxel diorama hero”, “game studio website with live 3D diorama lighting modes”, “three.js isometric island landing page with weather particles”, “game developer portfolio with sticky stacking game cards”, “indie game studio publisher inquiry form template”, “dark neon game studio website template react vite”, “interactive game studio portfolio with devlog timeline”, “game studio capabilities tabs custom shaders gameplay systems worldbuilding audio”, “three.js water shader with rain ripples and fireflies”, “preloader 60 fps world ready split curtain”, “corner HUD navbar full screen curtain menu game website”, “crosshair ring custom cursor context labels website”, “game studio team section with hover quotes and grayscale portraits”, “React 18 Vite 5.4 Three.js portfolio template csb.app”.

---

## 10. Credits, licences & notes

- **Fonts:** Unbounded, Space Grotesk and JetBrains Mono are licensed under the **SIL Open Font Licence 1.1**; Latin subsets are embedded as WOFF2 data URIs in `src/fonts.css`.
- **Photography:** All six photos come from **Pexels** (free to use under the Pexels licence) and are loaded directly from `images.pexels.com` with `&fm=jpg`.
- **Copy & names:** Nyx & Voxel, Tidewalker, Hollow Circuit, Moss & Meteor, Paper Moon, the four team leads, metrics, email and Kyoto/Lisbon address are **original fictional placeholder content** — replace them in `src/data/content.js` before publishing a real studio site.
- **Scope compliance:** built as a **Business / Game Studio Portfolio** without the retired “bg photo + cutout + 6-plate grid” formula; `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` was not edited and no `.zip` archive was created for this delivery.
