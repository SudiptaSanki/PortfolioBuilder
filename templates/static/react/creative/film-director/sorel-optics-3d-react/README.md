# Sorel Optics — Creative 3D Director & Optical Portfolio (Template #180)

**A working director's portfolio built around a sculpted procedural 3D anamorphic cinema lens.** The lens is the stage: a full-bleed hero in deep cool graphite where an anodised slate barrel, knurled focus rings, brass index marks, an engraved barrel band, a nine-blade iris and four coated glass elements sit in front of you — scroll and the barrel opens into an exploded optical diagram; hover the glass and the iris breathes in; click it and the aperture opens wide. Below the hero sits a complete, usable portfolio: six case-sheet works, a craft statement, three services, and a validated booking form with `SO-26-####` references, a `mailto:` draft and copy-email. Zero sound, zero HUD clutter, zero raster images.

- **Live (CodeSandbox `csb.app`)**: https://rv34g5.csb.app/
- **Editor**: https://codesandbox.io/s/rv34g5
- **Sandbox ID**: `rv34g5`
- **Source folder**: `templates/sorel-optics-3d-react/`
- **Stack**: React 18.3.1 · Vite 5.4.21 · Three.js r170 · lucide-react 0.468 (no runtime CDN fetches; fonts self-hosted as WOFF2 data URIs; every texture — brushed metal, engraved barrel label, lens flare streak, grain — painted on Canvas 2D at runtime)
- **Final build**: `dist/assets/index-CpwNskXg.js` + `dist/assets/style-C-L6wxL6.css` (deployed as 4 static files, 1,025,649 chars)
- **Audience tags**: `creator` · `professional` · `personal` · `business`

---

## 1. Search keywords, synonyms & typo aliases

Use this block to find the template from the master site search, even through misspellings.

**Core terms**: Sorel Optics · Sorel Optics 3D lens portfolio · creative 3D director portfolio · director & optical artist portfolio · filmmaker portfolio · film director portfolio · title designer portfolio · motion designer portfolio · cinematographer portfolio · look development portfolio · real-time 3D portfolio · anamorphic lens portfolio · cinema lens 3D · 3D optical prism · optical portfolio · lens barrel explosion · exploded lens · camera lens portfolio · photography-adjacent director portfolio · React 18 template · Vite template · Three.js r170 template · CodeSandbox live template · csb.app template.

**3D / WebGL keywords**: procedural cinema lens · anamorphic lens 3D model · lathe geometry glass element · coated glass lens elements · thin-film iridescence · clearcoat glass · transmission material · biconvex element · meniscus element · lens barrel · knurled focus ring · gear geometry knurl · focus ring index marks · brass witness marks · engraved lens barrel label · nine-blade iris · aperture blades · iris closing animation · aperture breathing · optical prism · triangular glass prism · dispersion · anamorphic flare streak · optical streak · dust motes · studio HDRI · RoomEnvironment · PMREMGenerator · ACES filmic tone mapping · scroll-linked 3D · exploded view on scroll · WebGL lens · Three.js lens · Real-time optical bench.

**Portfolio keywords**: selected work · case sheet · case study dialog · camera notes · frame specs · role · deliverables · craft statement · services ledger · film direction · commercial direction · title design · motion identity · look development · LUT pack · glass shader library · booking form · validated inquiry form · project brief · SO-26-#### reference · mailto draft · copy email · newsletter-free contact · director's note.

**Palette / style keywords**: deep cool graphite · brushed gunmetal · optical amber · cyan coating · dark studio · anodised slate · technical editorial · radical restraint · quiet wordmark · no HUD · light 3D hero · cinematic portfolio · lens studio.

**Content proper nouns (fictional)**: Émile Sorel · Sorel Optics · Halide · Northlight Pictures · Low Orbit · Kestrel Audio · Second Exposure · Ardent Camera Co. · Aperture Studies · Tidewater · Fathom Records · Silverprint · Lantern Theatre · hello@soreloptics.example · SO-26-####.

**Typo aliases (typo-tolerant search)**: sorel optcs · sorel optiks · sorel optics portfoilo · sorel optix · sorrel optics · sorel opitcs · 3d lenz · 3d lense · 3d lens portfoilo · anamorphic lenz · cinema lenz · cinema lense · lenz portfolio · optcs portfolio · optiks portfolio · directr portfolio · directer portfolio · film directr · creative directr · cinma portfolio · cinima portfolio · cinama portfolio · cinematograpy · portfoilo · portfolo · portfoloi · portolio · 3d portfoilo · prism portfolio · optical prsim · prisim · aperature iris · apeture · anamorfic · anamorphc · lens barel · lensberel · explode lens · exploded lenz · scroll lens 3D · react lens template · threejs lens portfoilo · surreal optics.

**Use it for**: film directors, motion designers, title designers, cinematographers, creative technologists, look-dev artists, camera and lens studios — or as the base for any portfolio that wants a real, procedurally modelled object as its hero instead of a static image.

---

## 2. Why / What / How

| | |
|---|---|
| **Why** | Film directors and creative engineers need a portfolio that proves 3D craft the moment it loads — without burying clients in fake telemetry, HUD boxes or pill stacks. |
| **What** | A sculpted procedural **3D anamorphic cinema lens and prism**: anodised slate barrel with knurled focus rings, brass index marks, an engraved barrel band, stacked coated glass elements with specular sheen, and a nine-blade iris that closes as the barrel opens. Around it, a full-scroll usable director portfolio. |
| **How** | Scroll pins the hero and explodes the barrel into a near-profile optical diagram while the iris closes; hovering the glass breathes the iris and leans the lens toward the pointer; clicking latches the aperture wide open. Work plates open native `<dialog>` case sheets (frame specs, camera/lens notes, role, year, deliverables). The booking form validates inline, issues an `SO-26-####` reference, builds a ready-to-send `mailto:` draft and copies the email address. |

### What is original

Everything. The lens is built from code (`LatheGeometry`, `ExtrudeGeometry`, gear-shaped `Shape`s, a `ShapeGeometry` iris), the six works and clients are invented, the copy is written for this template, the palette and type pairing are new, and no text, name, brand or asset was taken from any reference portfolio. "Sorel Optics" and "Émile Sorel" are fictional.

---

## 3. Palette & type

| Role | Hex | Share | Where |
|---|---|---|---|
| Deep Cool Graphite | `#12151B` | 60% | Page background, hero stage base, inputs |
| Graphite well | `#0E1116` / `#10141B` | — | Craft and Book section wells, hero vignette |
| Brushed Gunmetal | `#1D222B` (panel `#232A35`) | 30% | Book panel, dialog body, barrel materials |
| Optical Amber | `#E8A44A` (hi `#F2B767`) | ~6% | CTA, eyebrow labels, brass marks, accent dot |
| Cyan Coating | `#58C4DD` | ~4% | Glass coating rings, cyan rim light, copied state, focus rings |
| Ink | `#E9EDF2` / soft `#B4BDCA` / muted `#7E8896` | — | Type |

**No pure black. No warm cream background. No terracotta.** The palette is a cool-graphite studio with an amber + cyan complementary accent pair (warm key light vs cool rim light — literally the lighting of the 3D scene).

**Type (self-hosted WOFF2 data URIs, SIL OFL 1.1)**:

- **Bricolage Grotesque** (display, 200–800 variable) — headline, section titles, work titles, dialog titles.
- **Hanken Grotesk** (UI, 300–800 + italic) — body copy, buttons, form fields.
- **Fragment Mono** (400 + italic) — eyebrows, nav labels, lens markings, reference numbers, micro-labels.

---

## 4. The hero (radical restraint)

Above the fold there are only these light elements over the 3D stage:

1. **Top bar** — quiet aperture mark + `Sorel Optics` on the left; four plain text links on the right: `Work · Craft · Services · Book` (Fragment Mono uppercase, hairline underline follows the section in view). On ≤900 px the links collapse into a `Menu` button that opens a full-viewport overlay.
2. **Hero copy** (bottom-left) — one headline, `Light, given a story.` (the period is amber), one human sentence, one CTA button (`See selected work`). The copy lifts and fades away (`--hp`) as the barrel opens.
3. **Two cue lines** (bottom-right, 10.5 px mono) — `Scroll — open the barrel` with a pulsing dotted ring, and `Click the glass to breathe the iris`. Hidden in the WebGL fallback and on short screens.
4. **The 3D stage itself** — no floating cards, no counters, no KPI strips, no coordinates, no pill rows.

Scroll pinning: `.hero-track` is `210svh` tall (`190svh` on mobile) with a `100svh` sticky `.hero-pin`; progress `0→1` drives the explosion and the camera.

---

## 5. The 3D lens — anatomy & mechanics (`src/lib/stage.js`)

The whole model is procedural; there is no imported geometry, model file or texture.

### Barrel parts (9 independently animated groups)

| # | Part | Built from | Assembled Z | Explode Δ (world) |
|---|---|---|---|---|
| 1 | **Front ring** — knurled front barrel (104 teeth) + inner baffle + amber inlay torus + 48 brass lip ticks + engraved barrel band (1.1 rad cylinder carrying a 2048×280 canvas texture) | `knurlGeo`, `ringGeo`, `tubeGeo`, textured cylinder | 0.97 | +1.20 z, +0.08 / +0.14 x-y, tilts |
| 2 | **Glass A** — big biconvex element r 1.22, cyan-coated | `LatheGeometry` (14-step profile, 64 radial) + additive coating torus | 0.52 | +0.84 z |
| 3 | **Focus ring** — chunky 76-tooth knurl, two flanges, inner sleeve, 36 brass/amber index marks + 1 cyan distance index + amber witness torus | `knurlGeo`, `ringGeo`, `BoxGeometry` marks | 0.33 | +0.48 z |
| 4 | **Glass B** — meniscus r 1.08, amber-coated | `LatheGeometry` | 0.13 | −0.04 z |
| 5 | **Iris unit** — seat tube, front/back lips, dark cavity plate, amber lip ring and **nine iris blades** | `ringGeo`, `CircleGeometry`, 9 × `ShapeGeometry` blades (annular sector, 0.5 rad half-span, 17° overlap) | −0.03 | −0.44 z, **tilts −0.52 rad toward camera and lifts +0.30** so the blades face you in the exploded view |
| 6 | **Glass C** — biconvex r 1.02, cyan-coated | `LatheGeometry` | −0.27 | −0.68 z |
| 7 | **Rear barrel** — tube, two lips, brass groove torus | `tubeGeo`, `ringGeo` | −0.52 | −0.94 z |
| 8 | **Glass D** — rear element r 0.86, amber-coated | `LatheGeometry` | −0.75 | −1.30 z |
| 9 | **Mount ring** — brushed steel ring, inner sleeve, 3 bayonet lugs, amber index dot | `ringGeo`, `BoxGeometry`, sphere | −0.93 | −1.50 z |

### Coatings, glass & prism

- **Glass** — `MeshPhysicalMaterial` with `transmission: 1`, `thickness` 0.22–0.30, `ior 1.52`, `clearcoat 1`, `iridescence 1` (IOR 1.32–1.36, thickness 120–540 nm), `attenuationColor` cyan `#6fd2e6` or amber `#efae5c`, `envMapIntensity 1.55`. Real refraction through the glass — the 9-blade iris is visible *through* the front elements.
- **Prism** — triangular `CylinderGeometry(…, 3)` glass wedge with `dispersion 2.4`, two amber edge wires. It rests beside the lens at bottom-right in the hero, then sweeps under the exploded barrel to the bottom-left while opening.
- **Anamorphic streak** — two additive planes using a runtime-painted gaussian streak texture (cyan core, amber fringe), breathing slowly on a sine pulse.
- **Dust motes** — 70 additive `Points` drifting on slow sines.
- **Lighting** — PMREM `RoomEnvironment` for studio reflections + 4 directional lights: warm key `#fff0dc` (3.0), cyan rim `#58C4DD` (3.4), amber rim `#E8A44A` (2.5), cool fill `#bcd3e6` (0.85). ACES Filmic tone mapping, exposure 1.08, sRGB output.
- **Backdrop** — a 48-unit inverted sphere with a small GLSL gradient (graphite base + soft cyan top-right + amber bottom-left glows + edge vignette).
- **Brushed metal** — 512² canvas streak texture used as both `roughnessMap` and `bumpMap` on all barrel materials (`MeshStandardMaterial`, metalness 0.94).

### Motion model

- **Explode** — `damp(explode, target, 4.6, rawDt)` — a frame-rate-independent exponential approach (no spring substepping), reaches 0.995 in ~5 frames even at SwiftShader's 3 fps.
- **Camera rig** — `rotY` swings from 0.44 rad (assembled 3/4 view) to 1.22 rad (near-profile exploded diagram, narrow screens 0.95 rad); `rotX` 0.10 → 0.02; distance fits the projected stack: `distA` 8.85 (assembled, lens fills ~70% height) → `distE` 7.46 (exploded, stack fills ~83% width / 78% height); narrow portrait fits by width (`distA` 15.2 → `distE` 19.3, explode travel × 0.66). Camera dollies in as the barrel opens.
- **Iris** — `openT = lerp(0.76, 0.14, explode) − 0.30·hoverT·(1 − 0.45·explode) + 1.0·latchT`, clamped `[0.03, 1]`, damped at λ 5.5; hole radius `0.075 + open·(0.64 − 0.075)`.
  **Blade kinematics** — each blade is a `ShapeGeometry` annular sector whose vertex radii are re-mapped every frame: `r′ = hole + (r − 0.64)·(1.25 − hole)/(1.25 − 0.64)`, so the inner arcs form the aperture and the outer arcs never poke through the seat ring. A whole-ring sweep `0.34·(1 − open)` adds the spiral motion. Blade colours alternate (`#3a4656` / `#5d6d82`, metalness 0.86–0.88) so the nine sectors read as separate blades.
- **Hover** — a ray test against 8 spheres sampled along the lens axis (in rig-local space, `z ∈ [-2.45, 2.05]` at full explode, radius 1.64), so the cursor finds the lens wherever it has floated. Hovering adds a small pointer parallax (`±0.16 rad` yaw, `±0.11 rad` pitch, damped λ 3.2).
- **Click** — a click on the lens toggles `latch` (aperture wide open, hole → 0.64) with a spring-damped transition (λ 7); click again to release.
- **Idle life** — slow sine yaw/pitch drift (`sin(t·0.34)·0.032`), streak pulse and dust drift — all disabled under `prefers-reduced-motion`.

### Performance notes

- `antialias: false` (software rasterisers pay dearly for MSAA; edges are clean at dpr 1), pixel ratio capped at 1.5.
- Glass is rendered with transmission **without** any composer/post-processing pass; tone mapping is the renderer's ACES.
- Geometry budgets: rings 56 curve segments, knurls 76–104 teeth, lathe 64 radial × 14 profile, tubes 64 segments, torus rings 80–96 segments.
- The stage pauses via `IntersectionObserver` when the hero track leaves the viewport (`stage.active === false`), and rebuilds itself transparently after a `webglcontextlost` → `webglcontextrestored` cycle, restoring scroll progress and aperture latch.

---

## 6. Page sections (a connected full-scroll flow)

| # | Section | Contents |
|---|---|---|
| 0 | **Hero** (`#top`) | 3D lens stage, headline, sub-line, CTA → `#work`, cue lines, 210svh scroll track for the explosion |
| 1 | **Work** (`#work`) | "Six frames, opened up." — six plates in a 12-column asymmetric grid (spans 8+4 / 5+6 / 7+4, offset top margins), each a procedural SVG still + title/kind/year; opens the **case sheet** |
| 2 | **Craft** (`#craft`) | "How the work gets made." — three principles (Light first · The lens tells the story · Frame to final) + a quiet `Bench & kit` line (Three.js · Houdini · Nuke · DaVinci Resolve · Alexa 35 · 35mm · GLSL) |
| 3 | **Services** (`#services`) | "Three ways to work together." — a hairline ledger of 3 services (Film & Commercial Direction · Title Design & Motion Identity · Look Development & Real-time 3D) with deliverables, run length and a `Start a brief →` anchor |
| 4 | **Book** (`#book`) | "Tell me what you are making." — aside with direct email + Copy email; right: validated inquiry form or the drafted-inquiry result |
| — | **Footer** | Wordmark + one-liner, contact column, index column (Work · Craft · Services · Book · Back to top), typographic credit line |

### The six works (`src/data/content.js`)

| # | Title | Kind | Year | Client | Format | Camera · Lens | Still motif (`WorkArt.jsx`) |
|---|---|---|---|---|---|---|---|
| 01 | **Halide** | Title sequence | 2026 | Northlight Pictures | 2.39 : 1 | Arri Alexa 35 · Sorel 40mm T2.2 Anamorphic | amber sun disc dissolving into silver-halide crystals |
| 02 | **Low Orbit** | Brand film | 2025 | Kestrel Audio | 2.39 : 1 | Sony Venice 2 · Sorel 65mm T2.0 | concentric cyan/amber orbits around a dark sphere |
| 03 | **Second Exposure** | Commercial campaign | 2025 | Ardent Camera Co. | 16 : 9 | Arri Alexa Mini LF · Sorel 50mm T1.8 | warm + cool screen-blended double frame with an orb |
| 04 | **Aperture Studies** | Experimental series | 2025 | Self-initiated | 1 : 1 | In-engine (Three.js r170) · Sorel 40mm T2.2 | 9-gon iris diagram with spokes and dashed circle |
| 05 | **Tidewater** | Music film | 2024 | Fathom Records | 2.39 : 1 | Arri 435 · 35mm · Sorel 35mm T2.2 | layered sea bands, amber horizon, low sun |
| 06 | **Silverprint** | Title design | 2024 | Lantern Theatre | 1.85 : 1 | Still plates 4×5 in · Sorel 80mm T2.8 | engraved oval, hairline cross, amber margin ticks |

Every still is an inline SVG (gradients, arcs, seeded scatters) — zero raster assets — with a shared CSS grain overlay (`mix-blend-mode: overlay`).

### Case sheet (`src/components/CaseSheet.jsx`)

- Native `<dialog>` + `showModal()` (real focus trap, inert background, top-layer backdrop with blur).
- Enter: `opacity 0→1`, `translateY(22px) scale(.975)→none` on `.is-open` (added on double `requestAnimationFrame`); exit: `.is-closing` transition 200 ms then `dialog.close()`.
- Content: eyebrow (`Case 02 / 06 · Brand film`), title, subtitle, director's note, 8 spec rows (Year, Role, Client, Format, Camera, Lens, Runtime, Deliverables), footer with prev/next buttons, counter and `← → to move between cases` hint.
- Controls: **Escape**, **backdrop click**, **close button** (rotates on hover, presses on `:active`), **← / →** arrow keys (window listener while open, because stepping re-renders the inner content and drops button focus), prev/next buttons. Stepping re-keys the content (`caseIn` animation). Closing restores focus to the plate that opened it and unlocks scroll.
- Layout: 2 columns on desktop (`1.02fr / 0.98fr`), single column bottom-sheet-style stack on ≤820 px (art 150–260 px, body scrolls inside the dialog), compact 2-column (`0.72fr / 1fr`) pinned to `top: 12px` in short landscape (≤560 px tall).

---

## 7. Booking form (`src/components/BookSection.jsx`)

| Field | Rule | Error message |
|---|---|---|
| Name | required, ≥ 2 chars | "Please tell me your name." |
| Email | required, `/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/` | "A valid email so I can reply — e.g. name@studio.com" |
| Project type | select — Title sequence / Film / commercial / Music film / Real-time 3D / look dev / Something else | — |
| Timeline | select — Within a month / One to three months / Later this year / Still exploring | — |
| The brief | required, ≥ 12 chars | "A sentence or two about the piece (at least 12 characters)." |

- `noValidate` + custom validation; `aria-invalid`, `aria-describedby`, `role="alert"` on each message; focus jumps to the first invalid field.
- **Error slots are always reserved** (`.field-msg { min-height: 19px }`) so validation never shifts the layout (this is what keeps mobile CLS at 0.0045 across the whole visit).
- Valid submit → result panel: `Inquiry drafted`, mono reference `SO-26-####` (derived from a time+content seed, new on every submit), confirmation copy addressed to the sender, summary of project/timeline/brief, **Send by email** (`mailto:hello@soreloptics.example?subject=Project inquiry — SO-26-####&body=…` with reference, name, email, project, timeline and brief pre-filled), **Copy email** (clipboard API with `execCommand` fallback; label flips to `Copied` with a cyan check for 2.2 s), and **Write another inquiry** (resets the form and refocuses Name).
- The aside also carries `hello@soreloptics.example` + its own Copy email button.

---

## 8. Interaction map

| Trigger | Result | Reduced motion |
|---|---|---|
| Scroll through hero track (0→100%) | explodes barrel, camera swings to profile + dollies, iris closes, prism sweeps, hero copy fades, top bar gains blur | snaps to the same states without easing; renders only on change |
| Hover lens | iris narrows (hole 0.50 → 0.33), lens leans toward pointer | same one discrete render, no drift |
| Click lens | latch: aperture wide open (hole → 0.64); click again releases | same |
| Move pointer off lens | hover releases, iris returns | same |
| Click CTA | smooth-scrolls to `#work` | instant jump (`scroll-behavior: auto`) |
| Hover / focus work plate | art lifts 8 px + scales 1.01, art zooms 1.08, amber border + deep shadow, title turns amber, `Open case ↗` label slides in | hover styles still present; transitions ~0 ms |
| Press work plate | `:active` scale 0.984, −2 px; release opens the sheet | same |
| Open case | `<dialog>` enters, scroll locked, focus trapped | opens with no slide-in (transition 0.001 s) |
| ← / → / prev / next in sheet | step between cases with content re-key | same |
| Escape / backdrop / close button | animated close, focus returns to plate, scroll unlocked | closes synchronously |
| Mobile menu button | overlay opens, links stagger in, scroll locked, focus moves to first link | same, transitions off |
| Escape in menu | closes, focus returns to Menu button | same |
| Anchor links | smooth scroll with 84 px `scroll-padding-top`; active link underline tracks the reading line | instant |
| Submit form | inline errors or drafted result with reference/mailto/copy | result animation off |
| Copy email | clipboard write + `Copied` state 2.2 s | same |

---

## 9. Accessibility & responsive behaviour

- Semantic landmarks (`header`, `main`, `section[aria-labelledby]`, `footer`), one `h1`, a skip link to `#work`.
- Visible `:focus-visible` outlines (2 px amber, 3 px offset) on every interactive element; plates use an inset ring on the art instead of the outline.
- `dialog` gives native modal semantics; `aria-expanded` / `aria-controls` on the menu button; `aria-hidden` on the closed overlay; form fields fully labelled with error association.
- Hit areas ≥ 38–44 px for all buttons; `-webkit-tap-highlight-color: transparent`.
- Layout breakpoints: desktop ≥ 900 px (12-col work grid, ledger services, 2-col book); ≤ 899 px (single column, menu button, stacked services, single-column book, 44–54 px menu links); ≤ 560 px (single-column form rows); short landscape ≤ 560 px tall (compact hero type 30–46 px, smaller CTA, hidden click-cue, compact menu, pinned 2-col dialog); the 3D camera re-fits itself against `aspect` every resize (`narrow < 0.82`).
- `prefers-reduced-motion: reduce` — no idle drift, no intro line-rise, no pulse ring, no scroll-driven reveals, no dialog slide, instant scrolling; the stage renders only when a state actually changes (0 renders over 1.6 s at rest, verified).
- Zero audio: no `AudioContext`, no `Audio`, no `HTMLMediaElement.play` (verified by monkey-patched counters = 0).

---

## 10. Project structure

```
templates/sorel-optics-3d-react/
├── index.html                  meta, OG, inline pre-paint background, SVG favicon, noscript
├── package.json                React 18.3.1 · Vite 5.4.21 · three 0.170.0 · lucide-react 0.468
├── vite.config.js              base './', single CSS chunk
├── sandbox.config.json         {"template":"static"}
├── scripts/fetch-fonts.py      reproducible WOFF2 download + base64 embed
├── src/
│   ├── main.jsx                mounts App with fonts.css + sorel.css
│   ├── fonts.css               Bricolage Grotesque · Hanken Grotesk · Fragment Mono (data URIs)
│   ├── App.jsx                 hero track, scroll progress → stage, stage boot/rebuild, menu state, section spy
│   ├── data/content.js         BRAND · NAV · HERO · WORKS(6) · CRAFT · TOOLKIT · SERVICES · BOOK · makeReference · mailtoHref
│   ├── lib/
│   │   ├── stage.js            SorelStage — the entire Three.js scene (≈1,000 lines)
│   │   └── textures.js         brushed metal · engraved barrel label · glow sprite · streak texture
│   ├── components/
│   │   ├── TopBar.jsx          fixed bar, 4 links, mobile menu overlay
│   │   ├── Mark.jsx            aperture SVG mark
│   │   ├── HeroFallback.jsx    static SVG lens elevation (no WebGL)
│   │   ├── WorkSection.jsx     12-col plate grid + sheet state + focus restore
│   │   ├── WorkArt.jsx         6 procedural SVG stills
│   │   ├── CaseSheet.jsx       <dialog> case sheet
│   │   ├── CraftSection.jsx    3 principles + kit line
│   │   ├── ServicesSection.jsx ledger of 3 services
│   │   ├── BookSection.jsx     validated inquiry form, result, CopyEmail
│   │   └── Footer.jsx
│   └── styles/sorel.css        design system (≈2,080 lines)
└── dist/                       production bundle (index.html + 2 assets)
```

---

## 11. WebGL fallback

- `?no3d` (or `?no3d=1`) skips the stage entirely; otherwise `webglAvailable()` probes `webgl2` / `webgl` on a throwaway canvas before constructing `WebGLRenderer` — so a blocked context never throws a THREE error into the console.
- The fallback is a clean **architectural elevation drawing** of the lens in SVG (knurl ticks, focus ring, coated glass rings, 9-gon iris, hairlines, anamorphic streak) sized to the hero stage, with the same headline, sentence and CTA. The "Click the glass…" cue is hidden because there is nothing to click.
- Everything else — plates, case sheet, booking form, footer — works identically without WebGL (verified 7/7 and 3/3 checks, 0 console errors).

---

## 12. Verification

Harness: Playwright + bundled Chromium 1148 (`PLAYWRIGHT_BROWSERS_PATH=/workspace/tools/pw-browsers`), SwiftShader software WebGL (`--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader`), Node v20.18.1. Scripts live in `/workspace/sorel-optics-verify/` (`scenarios.mjs`, `go.sh`, `run.sh`, `deploy.mjs`, `diff.py`). Screenshots are retried and, if software GL is mid-frame, the stage is paused for the capture.

### 12.1 Scenario results — final build (`index-CpwNskXg.js` + `style-C-L6wxL6.css`)

| Scenario | Viewport / mode | Local | Live (`rv34g5`) |
|---|---|---|---|
| `core` — hero, hover/latch, explosion, CTA, pause, audio gate | 1440×900 | **25 / 25** | **25 / 25** |
| `work` — plates, hover/press, case sheet (open, step, Esc, backdrop, close, focus) | 1440×900 | **21 / 21** | **21 / 21** |
| `book` — validation, SO-26-####, mailto, copy email ×2, reset, second ref | 1440×900 | **14 / 14** | — |
| `mobile` — hero, menu (open/Esc/link), work, explode, sheet, book, footer | 390×844 @2x touch | **20 / 20** | **20 / 20** |
| `landscape` — hero fit, explode, scrollable menu, 2-col sheet | 844×390 touch | **11 / 11** | — |
| `reduced` — static calm frame, discrete hover, snap explode, instant sheet | 1440×900 reduce | **11 / 11** | — |
| `fallback` — WebGL blocked at API level | 1440×900 | **7 / 7** | — |
| `fallback-query` — `?no3d` | 390×844 @2x | **3 / 3** | — |
| `deliver` — live hero/exploded/sheet/mobile captures + live gates | 1440×900 + 390×844 | — | **6 / 6** |

**Totals: 112 / 112 local checks · 72 / 72 live checks · 184 / 184 passed**, 0 console errors, 0 page errors, 0 failed requests (CodeSandbox host noise — preview gate + `/api/v1/sandboxes/{id}/phishing` — filtered and counted separately: 4 per live run).

### 12.2 Measured gates

| Gate | Target | Measured |
|---|---|---|
| Horizontal overflow | 0 px | 0 px at 1440×900, 390×844, 844×390, at page bottom, exploded and in fallback |
| CLS on load (desktop) | < 0.02 | **0.00096** local & live (one tiny shift at 179 ms from the nav/fonts settling) |
| CLS through hero scroll + explode | < 0.02 | **0.0010** |
| CLS over the whole mobile visit (menu → work → sheet → book → result → footer) | < 0.02 | **0.00454** local · **0.00453** live |
| CLS landscape / reduced / fallback | < 0.02 | 0.00033 / 0.00183 / 0.00118 |
| Console / page / request errors | 0 | 0 in every scenario (WebGL-blocked fallback included) |
| Audio calls (`AudioContext`, `Audio`, `play`) | 0 | **0** |
| Stage ready (SwiftShader, loaded host) | — | 2.1–5.8 s |
| Hero state at rest | explode 0, iris 0.76, hole 0.50 | 0 / 0.76 / 0.503 |
| Hover | iris narrows | hole 0.503 → **0.335** |
| Click latch | aperture wide open | hole **0.639** |
| Scroll explode end | explode 1.0, iris closed, camera dolly | 1.0, hole **0.155**, camera dist 8.85 → **7.46** |
| Reduced motion at rest | 0 renders in 1.6 s | **0 renders** (frames 3 → 3) |
| Reduced hover / explode | ≤ 1 render, no loop | 1 render each (frames 4→4, 7→7 over 1.3 s) |
| Form references | `SO-26-####` | `SO-26-8345` (1st) → `SO-26-3802` (2nd) desktop; `SO-26-6002` mobile; `SO-26-6765` fallback |
| Mailto | `mailto:hello@soreloptics.example?subject=Project inquiry — SO-26-####` | verified prefix + ref in subject & body |
| Copy email | `Copied` + clipboard = `hello@soreloptics.example` | verified (clipboard read-back) |
| Mobile plate width | fills 350 px column | 349 px |
| Landscape dialog | fits 844×390, 2 columns | rect 16,12 → 828,378; 2 cols |
| Mobile dialog | fits 390×844 | rect 10,42 → 380,802 |

### 12.3 Measured pixel diffs (0–255 RGB; whole frame unless crop noted)

| Comparison | Local >20/255 | Live >20/255 | >30/255 (local) | Mean abs diff (local) |
|---|---|---|---|---|
| Noise floor: hero, identical state 2 frames apart | 3.26% | 3.21% | 2.86% | 2.77 |
| **Hero hover: iris narrows + pointer parallax** | **6.62%** | **6.72%** | 5.42% | 4.93 |
| Hero click: aperture latches wide open (hover → latch) | 18.75% | 18.83% | 15.19% | 12.13 |
| Hero click from rest: base → latched | 19.73% | 19.72% | 16.05% | 12.63 |
| **Scroll explosion: assembled → exploded diagram** | **36.55%** | **36.56%** | 30.94% | 26.17 |
| Work: plate rest → hover lift + art zoom + label | 2.71% | 2.71% | 2.00% | 1.85 |
| Case sheet: work section → Halide sheet open | 17.05% | 17.05% | 12.35% | 15.41 |
| Case sheet step: Halide → Low Orbit (ArrowRight) | 14.83% | 14.83% | 12.42% | 9.55 |
| Book form → inline validation errors (panel crop) | 13.13% | — | 6.59% | 8.93 |
| Book form → drafted inquiry SO-26-#### (panel crop) | 11.67% | — | 8.24% | 13.44 |
| Mobile: hero → menu open | 28.14% | 28.16% | 25.58% | 24.73 |
| Mobile: hero → exploded barrel on scroll | 27.29% | 26.05% | 22.90% | 20.91 |
| Mobile: work list → Low Orbit case sheet | 17.31% | 17.30% | 12.53% | 17.36 |
| Mobile: sheet → drafted booking result (scroll) | 10.62% | 8.60% | 9.38% | 16.92 |
| Landscape: hero → exploded barrel | 30.42% | — | 25.86% | 21.68 |
| Landscape: hero → menu overlay | 20.72% | — | 17.56% | 18.39 |
| Landscape: hero → Halide case sheet | 36.27% | — | 30.65% | 28.76 |
| Reduced motion: assembled → exploded (single snap frame) | 36.51% | — | 30.71% | 25.80 |
| Fallback: hero → case sheet | 16.96% | — | 14.51% | 19.71 |

The noise floor (3.2%) is the lens's own idle drift + streak pulse + dust; hover (6.6%) is ~2× that, the click latch ~5.8×, and the scroll explosion 11× (36.6%). The plate hover diff is modest frame-wide because the lift is local to one 860 px plate — the transform is also asserted directly (`none → matrix(1.01, 0, 0, 1.01, 0, -8)`) and the press state (`matrix(0.984, 0, 0, 0.984, 0, -2)`). Full tables: `/workspace/sorel-optics-verify/diff-local.md` and `diff-live.md`.

### 12.4 Deliverable screenshots (captured from the live deploy, host chrome hidden)

| File | What it shows |
|---|---|
| `downloads/sorel-optics-live.png` | 1440×900 live hero at rest — assembled lens, headline, CTA, cues |
| `downloads/sorel-optics-exploded.png` | 1440×900 live hero at scroll end — exploded barrel, tilted 9-blade iris fan, coated glass, prism bottom-left, closed aperture |
| `downloads/sorel-optics-sheet.png` | 1440×900 live case sheet open — `Low Orbit` (Case 02 / 06) with specs and deliverables |
| `downloads/sorel-optics-mobile.png` | 390×844 @2x live mobile hero — lens, cues, headline, sub, CTA |

### 12.5 Honest caveats

- **Software-GL capture is slow on a loaded host.** Under SwiftShader at 1440×900 with other builds on the same 4 cores the frame rate drops to 2–5 fps and a single screenshot can take 5–40 s; the harness retries each capture and pauses the stage only as a last resort. On a real GPU the scene is light (57,920 triangles, 268 draw calls, 140 meshes, 6 textures — measured via `renderer.info`; no post-processing stack).
- **`antialias` is off** to keep software GL usable; at dpr 1 a few thin edges (brass ticks at grazing angles, knurl teeth) show mild stair-stepping in the screenshots. Real displays at dpr 2 (pixel ratio capped at 1.5) look cleaner.
- **The iris is stylised, not a mechanical simulation.** Blades are annular sectors whose radii re-map to the aperture; the overlapping tips form a 9-sided opening rather than a true pinned-blade spiral.
- **Exploded-view occlusion**: in the exploded diagram the tilted iris module overlaps `glass C` and the rear barrel from the camera's angle — a deliberate trade so the nine blades are actually visible; the mount, rear barrel, iris, glass B, focus ring, glass A and front ring all read separately, and the prism sweeps beneath.
- **No real email is sent.** The booking form drafts a reference and a `mailto:` link; nothing leaves the page until the visitor sends it from their own mail client. `hello@soreloptics.example` is a reserved `.example` domain.
- **CodeSandbox host noise**: first visits to a fresh `csb.app` id may show the one-time "proceed to preview" gate and emit 2–4 host-origin CORS/400 console messages for `/api/v1/sandboxes/{id}/phishing`; these are filtered by the harness and are not app errors.
- **`svh` vs `vh` on emulated mobile**: the modal height caps use `vh`/`dvh` and the short-landscape dialog is pinned to `top: 12px` because Chromium's mobile emulation centres fixed dialogs inside a slightly taller layout viewport. On a real device this only makes the sheet sit 12 px from the top — intentional.
- **Both local and live diffs share the same frames** because it is the same static bundle; the live table only covers the scenarios re-run against `rv34g5` (core, work, mobile, deliver).

---

## 13. Run, build, deploy

```bash
cd templates/sorel-optics-3d-react
npm install          # react 18.3.1, react-dom 18.3.1, three 0.170.0, lucide-react 0.468, vite 5.4.21
npm run dev          # http://localhost:5173
npm run build        # → dist/index.html + dist/assets/index-*.js + dist/assets/style-*.css
npm run preview
```

Deploy (static, text-only, create-only Define API — omit `package.json`, `vite.config.js`, `package-lock.json`):

```bash
# /workspace/sorel-optics-verify/deploy.mjs flattens dist/ and posts to
# https://codesandbox.io/api/v1/sandboxes/define?json=1 with sandbox.config.json = {"template":"static"}
node deploy.mjs      # writes deploy.json → { sandbox_id, live, editor }
```

Verification (local server on a random port, or live via `BASE`):

```bash
cd /workspace/sorel-optics-verify
./go.sh local core local            # 1440×900 hero, hover/latch, explode, CTA
./go.sh local work local            # plates + case sheet
./go.sh local book local            # form validation → result
./go.sh local mobile local          # 390×844
./go.sh local landscape local       # 844×390
./go.sh local reduced local         # prefers-reduced-motion
./go.sh local fallback local        # WebGL blocked
./go.sh local fallback-query local  # ?no3d
BASE=https://rv34g5.csb.app ./go.sh live deliver live /workspace/downloads
BASE=https://rv34g5.csb.app ./go.sh live core live
python3 diff.py shots local && python3 diff.py shots live
```

---

## 14. Customizing

| To change | Edit |
|---|---|
| Name, email, role | `BRAND` in `src/data/content.js` (and `index.html` title/OG) |
| Headline / sub / CTA / cue lines | `HERO` in `content.js` |
| Works, clients, specs, notes, still motif key | `WORKS` in `content.js` + swap the `art` key (`halide · orbit · exposure · aperture · tidewater · silverprint`) |
| Craft principles, bench list, services, form selects | `CRAFT`, `TOOLKIT`, `SERVICES`, `BOOK` in `content.js` |
| Reference prefix (`SO-26-`) | `makeReference()` in `content.js` |
| Palette | `:root` tokens at the top of `src/styles/sorel.css` (and the matching material hexes / light colors in `stage.js`, backdrop shader colours in `_buildBackdrop`) |
| Lens proportions | part table in `_buildLens()`; explode offsets are the last argument of each `_part(group, baseZ, { x, y, z, rx, ry, rz })` |
| Glow / streak colours | `_buildStreak()` + `createStreakTexture()` in `lib/textures.js` |
| Barrel engraving text | `createLabelTexture()` in `lib/textures.js` |
| Camera framing | `_updateRig()` (`hFit`/`wFit` factors, `rotYA`/`rotYE`, `distE`) |
| Iris range | `baseOpen`, hover/latch terms and hole mapping in `_tick()` |
| Type | `scripts/fetch-fonts.py` (swap the Google Fonts families), then update the `--font-*` tokens |

---

## 15. Licenses

- Code in this folder: authored for this template (MIT-compatible, no third-party snippets).
- Fonts: **Bricolage Grotesque**, **Hanken Grotesk**, **Fragment Mono** — SIL Open Font License 1.1, embedded as WOFF2 data URIs (latin subset).
- Libraries: React 18.3.1 (MIT) · Three.js r170 (MIT) · lucide-react 0.468 (ISC) · Vite 5.4.21 (MIT).
- No external images, no remote fonts, no analytics, no audio.
