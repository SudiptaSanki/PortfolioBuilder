# Kanso Living — Architectural Residences & Spatial Studio · 3D Sun-Path Pavilion Template

> **Category:** Business / Architecture Studio Portfolio · **Stack:** Next.js 15 (App Router, static export) + Three.js r170 · **Hero architecture:** Full-bleed interactive **3D WebGL pavilion with corner HUD** (no two-column split, no photo-plate grid).

A subject-native website template for an architectural residence and spatial studio — *Kanso Living, Tokyo* — built
around a **real, interactive Three.js glass-and-timber pavilion** instead of stock photography. Visitors drag to
orbit the house, scrub a **live sun-path from 06:00 dawn to 22:00 night** (real directional shadows, sky dome,
stars, warm interiors), and switch to a **cutaway floorplan** where the roof lifts away and rooms are labelled in
place. The rest of the page is a lean, visual-first business portfolio: a **live Material & Finish Swapper**
(Charred Cedar / Honed Travertine / Brushed Brass) with a second 3D specimen viewer and live spec readout, a
**horizontal-scroll showcase of six residences** with hand-drawn SVG elevations and a `<dialog>` floorplan + room
schedule + pricing sheet, **Studio Process & Sustainability Metrics**, and a validated **Private Viewing /
Inquiry `<dialog>`** — closed by a clean two-line footer.

- **Live:** https://vdhly5.csb.app/ · **Editor:** https://codesandbox.io/s/vdhly5 (sandbox `vdhly5`, 25 files / 1,785,440 chars)
- **Source:** `templates/kanso-living-3d-nextjs/` · **Build:** `npm install && npm run build` → `out/` (static export, deployed with `sandbox.config.json` `{"template":"static"}` via the CodeSandbox Define API)
- **Live screenshots (captured from `https://vdhly5.csb.app/`):**
  - `downloads/kanso-living-3d-live.png` — 1440 × 900 hero at **13:00 Solar noon** (PV roof array, travertine plinth, pool)
  - `downloads/kanso-living-3d-sunpath.png` — 1440 × 900 hero at **18:30 Golden hour** (sun arc, 8.1° elevation, 21.1 m shadow readout)
- **Harness:** `kanso-verify/verify.mjs` (+ `run.sh`, `serve.mjs`, `deploy.py`, `capture-live.mjs`) — **424 checks passed, 0 failed** across four live passes:
  `desktop 112/112 · CLS 0.0073` · `mobile 102/102 · CLS 0.0014` · `landscape 102/102 · CLS 0.0097` · `reduced 108/108 · CLS 0.0075` — **0 app console errors**, **0 px horizontal overflow**, Hover-Delta on every interactive family, Zero-CLS (< 0.01 on every viewport).
- **Fonts:** self-hosted WOFF2 as data URIs in `app/fonts.css` (232 kB; Big Shoulders Display variable, Instrument Serif, Switzer 400/500/600, Commit Mono 400/700) — zero Google Fonts / CDN requests.
- **Assets:** zero image files. Every surface, sky, leaf and spark is procedural geometry, a canvas-generated texture or a GLSL shader.

---

## 1. What this is

| | |
| --- | --- |
| **Brand** | **Kanso Living** — Architectural Residences & Spatial Studio (`KANSO°`) |
| **Fiction** | 2-14-6 Komaba, Meguro-ku, Tokyo 153-0041 · +81 3 6455 0162 · studio@kansoliving.jp · Est. 2014 · 35.6762° N / 139.6503° E |
| **Sector** | Architecture studio · architectural residences · property development · interior & spatial design |
| **Template type** | **Business / Architecture Studio Portfolio** — single-route, static-exported Next.js 15 site |
| **Era / design language** | Contemporary Tokyo minimalism — architectural obsidian, warm amber-brass, limestone type, drafting-sheet marks, mono survey HUD |
| **Hero architecture** | **Full-bleed interactive 3D stage + corner HUD overlays** (title block bottom-left, solar-study panel top-right, drawing caption bottom-left) — never a left-text / right-image split |
| **Signature interaction** | Drag to orbit the Three.js pavilion · Sun-Path slider 06:00 → 22:00 with preset chips (Dawn 06:30 · Noon 13:00 · Golden 18:30 · Night 22:00) · Exterior ↔ Cutaway plan toggle |
| **Secondary interactive** | Material & Finish Swapper with live 3D corner-joint specimen + procedural texture + 8-row specification readout |
| **Commerce surface** | 6 residences · `<dialog>` floorplan (SVG) + room schedule + itemised pricing sheet (JPY, 10% consumption tax) + Private Viewing request form with validation, confirmation reference (`KL-XX-XXXX`) |
| **Palette** | Deep Architectural Obsidian `#080A0C` (~60%) · Warm Amber-Brass `#D97706` / `#F59E0B` (~10%) · Crisp Limestone `#F8FAFC` (~25%) · Cool Slate `#94A3B8` (~5%) |
| **Type** | **Big Shoulders Display** (variable 100–900, condensed drafting display) · **Instrument Serif** (italic editorial accent) · **Switzer** (400/500/600 body) · **Commit Mono** (400/700 HUD, specs, schedules) |
| **Motion** | Three.js WebGL scene (rAF, IntersectionObserver pause), blueprint-grid preloader + shutter wipe (~1.36 s), staggered full-screen index, hero title reveal, metric bars on scroll, hover deltas everywhere — all disabled or snapped under `prefers-reduced-motion` |

### The single route at a glance

| Section | ID | What it holds |
| --- | --- | --- |
| Preloader | — | Blueprint grid draw (`KANSO // 35.6762° N`) + two-panel shutter wipe; skipped entirely under reduced motion |
| Corner HUD + Index | — | Fixed monogram, survey coordinates, `INDEX` trigger → full-screen staggered architectural index (01 Pavilion · 02 Materials · 03 Residences · 04 Method · 05 Private viewing) |
| 01 Hero — Pavilion | `#pavilion` | Interactive 3D glass-and-timber pavilion, drag orbit / wheel zoom / arrow-key orbit, Sun-Path slider + 4 presets + SVG sun arc + Elev/Azim/Shadow readouts, Exterior / Cutaway plan toggle with projected room labels |
| 02 Materials | `#materials` | Finish tabs (Charred Cedar · Honed Travertine · Brushed Brass), live Three.js specimen stage, procedural swatch thumbnails, 8-row spec panel |
| 03 Residences | `#residences` | Six cards, hand-drawn SVG elevations, sticky horizontal scroll on desktop / native snap scroll on touch & reduced motion, arrows, counter 01/06, `<dialog>` floorplan + schedule + pricing sheet |
| 04 Method | `#method` | Four-step process ribbon (Listen · Draw · Build · Handover) + four animated sustainability bars (−68% operational carbon · 74% site energy · 100% FSC® timber · −41% embodied carbon) |
| 05 Visit | `#visit` | Closing statement, studio facts, `Request private viewing` → validated `<dialog>` form with confirmation state |
| Footer | — | Clean two-line footer — copyright/address and survey/contact |

---

## 2. The 3D pavilion & sun-path engine (`app/lib/pavilionStage.js`)

Everything in the hero is generated at runtime from `createPavilionStage({ canvas, labels, telemetryEl, reducedMotion, initialTime, initialCutaway, onReady })`.
No model files, no textures, no environment maps — a `RoomEnvironment` PMREM is generated once for glass, brass and water reflections.

### 2.1 The building (≈ 250 draw calls, all primitives)

| Element | Geometry | Material / detail |
| --- | --- | --- |
| Plinth & floor | 14.8 × 0.34 × 10.8 travertine slab + oak interior floor | Procedural travertine & oak canvas textures |
| Engawa deck | 20 oak boards (`InstancedMesh`) with 3 cm shadow gaps, walnut nosing | Procedural oak map |
| Pavilion frame | 8 cedar columns, back wall, side returns (charred cedar) + bronze-mullioned glass curtain walls (front 12.05 × 2.56 m, west & east returns) | Procedural **Yakisugi charred cedar** (grain, alligator char, checks); `MeshPhysicalMaterial` glass with warm emissive at night |
| Roof | 16.6 × 0.3 × 11.8 floating slab, dark parapet, **brass fascia reveal**, 44-slats cedar soffit (`InstancedMesh`), standing-seam ribs, **5 × 3 rooftop PV array** | Roof slab & soffit move together in the cutaway |
| Interiors | Travertine kitchen island + back counter + brass faucet + 3 stools; oak dining table + 4 chairs; 2 tatami mats + low table + tea set + cushions; garden-facing bench; **travertine hearth monolith** with glowing fire slot & flickering point light; glowing **shoji screen**; sleeping suite (platform, mattress, duvet, pillows, headboard, bench, candle, wardrobe); sideboard, vases, potted maple | Heated by 3 pendant point lights + fire light + emissive mats (intensity follows the sun keyframes) |
| Site | 7.4 m **reflecting pool** with travertine coping, animated bump ripples, horizon-tinted emissive, warm edge light lines; 6 stepping stones; entry lantern; path bollards; 5 basalt rocks; **two faceted autumn maples** in the three amber tones; board-formed boundary walls with groove lines | All procedural |

### 2.2 Sun-path model (`app/lib/sunPath.js`)

- Slider domain **06:00 → 22:00** (step 3 min). Solar noon **13:00** (elevation 62°), sunset **19:00**.
- Elevation: `62° · sin(u·π/2)` for 06:00–13:00, `62° · cos(u·π/2)` for 13:00–19:00. Azimuth swings **+58° (east)** → 0° (south) → **−62° (west)**. At 18:30 the sun sits at **8.1° elevation / 57° west**, giving a 21.1 m shadow from a 3 m eave.
- Night shift 19:00–22:00: a moon arc (24°–42° elevation) blends in through `nightBlend = smoothstep(18.75, 20.0)`; light direction, colour and intensity are interpolated continuously so the key light never pops.
- Seven atmosphere keyframes (06:00, 07:36, 13:00, 16:30, 18:30, 19:24, 22:00) drive: sky top / horizon / ground, hemisphere sky & ground light, key-light colour & intensity, fog, exposure, **interior light factor**, horizon glow and night factor.
- **Sky dome:** custom GLSL `ShaderMaterial` on a 210 m sphere — vertical gradient + sun halo + horizon band, linear-to-sRGB output.
- **Sun & moon discs**, 620 **stars** (opacity by night factor), `PCFSoftShadowMap` 1024² orthographic shadows that only re-render when the sun or the cutaway moves (`shadowMap.autoUpdate = false`).
- **Interior response:** 4 point lights, 8 emissive materials (pendants, fire slot, pool edge, deck strip, shoji, candle, lantern, bollards), glass emissive and water horizon emission all scale with the interpolated `interior` keyframe (0 at noon → 1 at night).
- HUD readouts computed in React from the same module: clock, phase label (Dawn light / Morning / Solar noon / Afternoon / Golden hour / Night), elevation, azimuth (E/W), shadow length for a 3 m eave, SVG sun-path arc with travelling sun/moon marker, and a live sky-chip swatch.

### 2.3 Cutaway floorplan mechanic

- Toggling **Cutaway plan** (or pressing the canvas with keyboard arrows while in plan) animates `cut` 0 → 1: the **roof group lifts 9.5 m and hides**, pendant group hides, and the **shell group compresses vertically to 26%** (a physical cut-model wall height) while the camera eases to a near-plan view (`theta 0.05`, `phi 0.36`, `r 27.5`, azimuth-first so north is up).
- A **floorplan overlay group** fades in: amber/slate room zone tints (Kitchen/Dining, Tatami/Living, Sleeping Suite, Engawa), `LineLoop` outlines, 1 m drafting grid, footprint outline and a 3D **north arrow**.
- Four DOM room labels (`KITCHEN / DINING 34 m²`, `TATAMI / LIVING 79 m²`, `SLEEPING SUITE 38 m²`, `ENGAWA DECK 24 m²`) are projected from world anchors to screen every frame and fade in above `cut > 0.55`.
- Toggling back restores the exact exterior orbit the visitor had before.

### 2.4 Orbit controls & accessibility

- Pointer drag orbit with inertia, wheel zoom (16–55 m radius), and **arrow-key orbit / +− zoom** on the focusable canvas (`tabIndex=0`, `aria-label`).
- Gentle 0.016°/frame auto-drift when idle in exterior view; stops on interaction and never runs under reduced motion.
- `touch-action: pan-y` lets mobile visitors scroll past the hero while still orbiting horizontally.
- `ResizeObserver` handles portrait framing (FOV 42°, radius factor up to 2.3×, fog scaled with radius).
- Frame delta is clamped at 0.3 s so camera and cutaway transitions complete in real time even at low frame rates.
- If WebGL is unavailable the component catches the error, shows a status note and keeps every other section working.

---

## 3. Material & Finish Lab (`app/lib/materialStage.js` + `app/components/MaterialLab.jsx`)

A second, smaller Three.js scene (canvas sized to its column, IntersectionObserver-paused) shows **one architectural corner
joint** — floor plate, back panel, column, cantilevered beam, upright fin and two brass pins — rotating on a travertine
plinth above a dark basalt turntable ringed in amber.

| Finish | Code | Live texture (`app/lib/textures.js`) | Material response | Spec rows (8) |
| --- | --- | --- | --- | --- |
| **Charred Cedar** 焼杉 | M-01 | Yakisugi char: gradient base, 190 sinuous grain streaks, 120 alligator-char ellipses with bevel highlights, 26 drying checks | `roughness .82 · metalness .04` + bump 0.6 | Kiso Valley origin, 3-pass brush, 0.41 g/cm³, Class A, 40–60 yr life, re-oil 7 yr, −0.62 kg CO₂e/kg, applications |
| **Honed Travertine** トラバーチン | M-02 | 26 wavy strata bands, 560 open pores, 16 calcite veins | `roughness .74 · metalness .02` + bump 0.22 | Tivoli Classico, honed satin, 2.45 g/cm³, 78 MPa · Mohs 3.5–4, Class A1, <0.2% absorption, re-seal 5 yr, applications |
| **Brushed Brass** 真鍮 | M-03 | Vertical gradient + 620 brush lines + 14 patina clouds; also used as roughness map | `roughness .36 · metalness 1.0` | Takaoka foundry, unlacquered living finish, 8.5 g/cm³, HV 120 · 340 MPa, non-combustible, ~18-month patina, dry cloth, applications |

- Selecting a finish (click or ↑/↓/←/→ on the `role="tablist"`) swaps the material on all five pieces, turns the specimen
  toward the viewer with a settle, updates the badge code + Japanese name, rewrites the spec panel (`key` remount animation)
  and sets telemetry `data-material` for tests.
- The three swatch thumbnails are **generated from the same procedural canvases** at runtime (`swatchDataURL`) — no image files.
- Drag the specimen to rotate with inertia; idle auto-turn resumes after 1.8 s; reduced motion shows a still frame.

---

## 4. Residences (`app/components/ResidenceShowcase.jsx` + `ResidenceArt.jsx`)

Six fictional current works, each with a bespoke hand-authored SVG elevation (`Elevation` variants: `court`, `ridge`,
`cantilever`, `atrium`, `terrace`, `row`), card metadata and a `<dialog>` sheet.

| Code | Residence | Place | Year | Status | Gross / Site | Price from | Turnkey total (incl. 10% tax) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| K-01 | **Komaba Court** | Komaba, Meguro-ku, Tokyo | 2025 | One remaining | 214 / 386 m² | ¥268,000,000 | ¥330,440,000 |
| K-02 | **Karuizawa Pinewood** | Karuizawa, Nagano | 2024 | By appointment | 286 / 1,204 m² | ¥342,000,000 | ¥422,290,000 |
| K-03 | **Hakone Mist House** | Sengokuhara, Hakone | 2026 | Completing spring 2026 | 178 / 642 m² | ¥296,000,000 | ¥375,980,000 |
| K-04 | **Setagaya Atrium** | Seijō, Setagaya-ku, Tokyo | 2025 | Reserved | 162 / 208 m² | ¥224,000,000 | ¥278,850,000 |
| K-05 | **Kamakura Tide Pavilion** | Zaimokuza, Kamakura | 2024 | Available now | 198 / 412 m² | ¥252,000,000 | ¥309,540,000 |
| K-06 | **Kyoto Lantern Row** | Higashiyama, Kyoto | 2026 | Completing autumn 2026 | 240 / 318 m² | ¥318,000,000 | ¥396,880,000 |

- **Desktop (≥ 1000 × 680 px, standard motion):** the section pins (`position: sticky`) and vertical scroll translates the
  track horizontally (`translate3d`, driven in rAF). Counter (`01 / 06`), progress hairline and K-01…K-06 dot tabs update live;
  ← → buttons scroll the window to the matching card. Section height = `100vh + overflow`.
- **Touch, short landscape and reduced motion:** native horizontal scroll-snap track (`scroll-padding-inline-start` aligned
  to the page grid), ← → buttons call `viewport.scrollTo`, active card tracked from `scrollLeft`.
- **Floorplan & pricing `<dialog>`:** native `showModal()` dialog, anchored top-centre so it never shifts vertically.
  Left column: SVG floorplan (`FloorPlan` renders every room from grid coordinates with name + m², outdoor hatching,
  doorway marker, outer dimensions `12.4 m × 8.4 m`, north arrow, scale note), 3 feature bullets and 6 fact rows
  (Layout, Structure, Orientation, Energy, Tenure, Delivery). Right column: **Room schedule** (areas sum to gross),
  **Pricing sheet** (base price, three itemised extras, subtotal, 10% consumption tax, **Total turnkey**), and
  `Request private viewing` (closes this dialog and opens the inquiry pre-filled with that residence).
  Closes via ✕, Close button, backdrop click or Escape.

---

## 5. Process & Sustainability Metrics (`ProcessMetrics.jsx`)

- Four-step ribbon: **01 Listen** (Weeks 01–03) · **02 Draw** (Weeks 04–09) · **03 Build** (Months 03–11) · **04 Handover** (Month 12).
- Four measured metrics with bars that animate on first intersection (`scaleX`, staggered 80 ms):
  **−68%** operational carbon vs 2019 baseline · **74%** site energy self-sufficiency (PV + geothermal) ·
  **100%** FSC® chain-of-custody timber · **−41%** embodied carbon (412 kg CO₂e/m², stages A1–A5).
- Under reduced motion the bars render filled immediately and the IntersectionObserver is not created.

---

## 6. Private Viewing / Inquiry `<dialog>` (`InquiryDialog.jsx`)

- Fields: Full name, Email, Residence of interest (pre-filled when opened from a residence), Preferred viewing date
  (`min` tomorrow, `max` +90 days, dark colour-scheme date picker), optional message.
- Validation: name ≥ 2 chars; email regex; date required, within range, and **Sundays rejected** (studio closed).
  Errors appear inline in reserved hint slots (zero layout shift) with `role="alert"`, `aria-invalid`, and focus returns to
  the first invalid field.
- Success state replaces the form with a **reference `KL-XX-NNNN`**, summary rows (name, email, residence, pretty-printed
  date + 10:00 or 15:00), a note that the form is a demonstration, and Edit request / Done buttons.
- Native `<dialog>` with `aria-labelledby`, backdrop-click close, Escape, scroll lock via `html:has(dialog[open])`,
  and reset on reopen. Episode CTA appears in the hero, the full-screen index (05), the residence dialog and the Visit band.

---

## 7. Overlays & chrome

- **Preloader (`Preloader.jsx`):** SVG blueprint grid lines fade in while a 1400-length stroke draws the centre axes and two
  rings; `KANSO // 35.6762° N` + `KANSO°` wordmark + progress rule; at 760 ms two obsidian shutters wipe apart
  (`cubic-bezier(.76,0,.24,1)`, 0.58 s) and the overlay unmounts at 1.36 s. Pointer-down skips it; reduced motion hides it via CSS and exits on the first effect.
- **Corner HUD (`SiteHeader.jsx`):** fixed monogram `KANSO° LIVING`, survey coordinates with amber tick, `EST. 2014`, and the
  `INDEX` button that morphs into a close glyph. Blurs and tightens on scroll. Four drafting-sheet corner marks frame the viewport.
- **Full-screen architectural index:** blueprint-grid backdrop, five staggered rows (`animation-delay: calc(var(--i) * 70ms)`),
  large Big Shoulders labels + mono sub-labels + hover amber slide, studio/contact/hours/survey footer. Focus moves into the
  menu, Tab is trapped between first and last item, Escape or backdrop click closes and returns focus to the trigger; body scroll locks.
- **Dimension cursor (`DimensionCursor.jsx`):** on fine-pointer viewports ≥ 1024 px, hides the native cursor and draws two
  full-viewport amber guide hairlines, a tick-marked coordinate ring and a live tag `X 0412 · Y 0639` that names the hovered
  control (`OPEN`, `SUN`, `VIEW`, `PLAN & PRICE`…). Disabled on touch and narrow screens; hides itself until the first pointer move.
- **Hover-Delta family:** hero CTA, menu button, preset chips, view toggles (including the active state), material swatches,
  residence cards, card buttons, arrows, process rows, footer links, dialogs buttons — every one measurably changes background,
  border, colour, transform or padding on hover/focus.

---

## 8. Palette, type & tokens (`app/styles/globals.css`)

| Token | Value | Role |
| --- | --- | --- |
| `--obsidian` | `#080A0C` | Primary canvas (~60%) |
| `--obsidian-2` / `--obsidian-3` | `#0B0E12` / `#10141A` | Panels, cards, inputs |
| `--amber` / `--amber-2` / `--amber-3` | `#D97706` / `#F59E0B` / `#FBBF24` | Primary accent, CTA, sun marker, bars (~10%) |
| `--limestone` | `#F8FAFC` | Display type, active states (~25%) |
| `--slate` / `--slate-dim` | `#94A3B8` / 62% | Secondary text, HUD data (~5%) |
| `--line` / `--line-2` | `rgba(248,250,252,.10)` / `.20` | Hairlines, input borders |

```css
--display: 'Big Shoulders', 'Arial Narrow', Impact, sans-serif;   /* condensed drafting display */
--serif:   'Instrument Serif', Georgia, serif;                    /* italic accent only */
--body:    'Switzer', system-ui, -apple-system, 'Segoe UI', sans-serif;
--mono:    'Commit Mono', ui-monospace, 'SFMono-Regular', Menlo, monospace;
```

- Type ramp: hero `clamp(3.3rem, 8.4vw, 8.2rem)` / 0.82; section H2 `clamp(2.7rem, 5.4vw, 5.4rem)` / 0.88; card names 1.7–2.3 rem;
  kickers & data 8–11 px mono with 0.14–0.2 em tracking.
- Sharp corners (radius 0), 1 px hairlines, amber inset bar for active tabs, drafting grid watermark in the hero and menu.
- Responsive breakpoints: 1080 / 980 / 900 / 860 / 820 / 760 / 560 / 460 px and a dedicated
  `(max-height: 560px) and (orientation: landscape)` compact hero (inline title, 288 px panel, hidden arc/lede).

---

## 9. Accessibility, performance & verification

- **Accessibility:** skip link, semantic `<header> / <main> / <section aria-labelledby> / <footer> / <nav>`, native
  `<dialog>` with labels, `role="tablist"` materials with arrow-key navigation, `aria-pressed` toggles and presets,
  `aria-expanded` / `aria-controls` index menu with focus trap, `aria-valuetext` slider, `aria-live` counters and
  reduced-motion indicator, visible `:focus-visible` amber outlines on every control, canvas `aria-label` + keyboard orbit.
- **Reduced motion (`prefers-reduced-motion: reduce`):** preloader hidden; hero title/panel shown at once; camera and cutaway
  snap instantly; Three.js loops render single frames on demand only; index rows show without stagger; metric bars filled;
  CSS transitions/animations clamped to 0.001 ms.
- **Zero-CLS design:** WOFF2 data-URI fonts with `font-display: block`; canvases sized by CSS before first paint; fixed overlays
  for preloader/cursor/menu; hero readouts use tabular numerals and fixed flex tracks; form hints/errors share a reserved
  slot; dialogs are anchored to the top so error messages never move the box. Measured CLS: **0.0014–0.0097** across live passes.
- **Performance:** two lazy-loaded dynamic imports (`pavilionStage.js`, `materialStage.js`) keep Three.js out of the initial
  chunk (First Load JS 124 kB for the route); `InstancedMesh` for deck boards and 44 soffit slats; shadows update only on sun
  change or cutaway; rAF pauses off-screen via IntersectionObserver; pixel ratio capped at 1.5.
- **Live harness (`kanso-verify/verify.mjs`, 424 checks):**
  - preloader appears/skips, hero telemetry ready, title & canvas, overflow = 0 at load / cutaway / menu / dialogs / final;
  - sun presets (Noon 62.0° 13:00, Night moon marker, Dawn 6.9° 06:30), slider scrub 14:30, keyboard step 14:33, shadow readout;
  - drag orbit (azimuth Δ > 8°), wheel zoom, arrow-key orbit;
  - cutaway reaches `cut=1.00`, room labels visible with names/areas, exterior restores `cut=0.00` and hides labels;
  - material swap cedar → travertine → brass: name, spec rows, telemetry material, live canvas frames, arrow-key tabs, procedural swatches;
  - showcase: 6 cards, pinned desktop sticky/translate/index advance → 06 → prev, native scroll + next/prev on touch, dialog title/total switch, Escape close;
  - inquiry: validation errors, email error, Sunday rejection, valid confirmation `KL-03-xxxx`, Done close, prefill from residence;
  - metrics bars, footer two lines, menu open/5 links/focus/Escape/navigation/menu→inquiry, reduced-motion checks, Zero-CLS, zero app errors.
  - Live: `desktop 112/112 · mobile 102/102 · landscape 102/102 · reduced 108/108`. Local: same suite green before deploy.

---

## 10. Stack, file map & commands

```
templates/kanso-living-3d-nextjs/
├── app/
│   ├── layout.js              metadata, viewport, stylesheet imports
│   ├── page.js                renders <SiteShell/>
│   ├── fonts.css              self-hosted WOFF2 data URIs (generated)
│   ├── lib/
│   │   ├── data.js            BRAND, NAV_LINKS, MATERIALS, RESIDENCES, PROCESS, METRICS, SUN_PRESETS, PLAN_ROOMS, yen(), residenceTotal()
│   │   ├── sunPath.js         sunState(), sunEnv(), phaseLabel(), formatClock(), skyCss()
│   │   ├── textures.js        procedural canvas textures (cedar, travertine, brass, oak, gravel, tatami, water) + swatchDataURL()
│   │   ├── pavilionStage.js   Three.js hero: pavilion, sun path, cutaway, orbit, telemetry
│   │   └── materialStage.js   Three.js material lab specimen
│   ├── components/
│   │   ├── SiteShell.jsx      client shell, reduced-motion hook, inquiry state
│   │   ├── Preloader.jsx · SiteHeader.jsx · DimensionCursor.jsx
│   │   ├── HeroStage.jsx      canvas + sun-path panel + plan labels + telemetry
│   │   ├── MaterialLab.jsx    finish tabs + 3D stage + spec panel
│   │   ├── ResidenceShowcase.jsx · ResidenceArt.jsx (Elevation, FloorPlan)
│   │   ├── ProcessMetrics.jsx · VisitCta.jsx · SiteFooter.jsx · InquiryDialog.jsx
│   │   └── useReducedMotion.js
│   └── styles/                globals · overlays · hero · materials · residences · sections · dialogs
├── next.config.mjs            output:'export', trailingSlash, unoptimized images
├── sandbox.config.json        {"template":"static"}
└── package.json               next 15.5.31 · react 19.1.1 · three 0.170.0
```

```bash
npm install
npm run build         # static export → out/
# deploy: kanso-verify/deploy.py posts out/ to https://codesandbox.io/api/v1/sandboxes/define?json=1
# verify: VP=desktop|mobile|landscape|reduced  URL=https://<id>.csb.app  ./run.sh verify.mjs
```

---

## 11. Cross-profession remix guide

The mechanics are profession-agnostic; only the vocabulary changes.

- **Real-estate developer / property marketing:** keep the pavilion + residence cards + pricing sheets; swap residences for
  apartment types or plots, add a mortgage calculator beside the inquiry dialog, change currency in `yen()`.
- **Interior design / furniture studio:** keep the Material & Finish Lab as the hero instead; swap the three finishes for
  fabrics / stone / wood samples and let the finish swatch also re-skin the 3D house's accents.
- **Hospitality (ryokan, boutique hotel, resort):** rename Residences → Rooms & Villas, turn the floorplan dialog into a room
  plan with nightly rates, and repoint the Private Viewing form to a booking request.
- **Landscape architecture / urban planning:** keep sun-path + cutaway, replace the house with an urban block or garden
  section, and swap the metrics for canopy cover, runoff and biodiversity.
- **Engineering / construction studio:** keep the shadow study and pricing sheet, replace elevations with structural sheets.
- **Personal portfolio of an architect:** keep everything, collapse the residences to three built works, and link
  `Request private viewing` to a contact email.

---

## 12. Typo-tolerant keyword block (for main-site search & indexing)

**Brand & fiction:** Kanso Living, Kanso Living Tokyo, KANSO°, Kanso Studio, Kanso Architectural Residences & Spatial Studio,
Komaba pavilion, K-00 Glass & Timber Pavilion, Komaba Court, Karuizawa Pinewood, Hakone Mist House, Setagaya Atrium,
Kamakura Tide Pavilion, Kyoto Lantern Row, 2-14-6 Komaba Meguro-ku Tokyo, 35.6762° N 139.6503° E, fictional architecture studio,
Tokyo architecture studio template.

**Category & profession:** **Business / Architecture Studio Portfolio**, architecture portfolio template, architecture studio
website, architect portfolio, architectural residence template, property developer template, real estate developer website,
luxury property portfolio, residential architecture, interior design template, spatial design studio, landscape studio,
hospitality architecture, boutique hotel template, Japanese architecture, Tokyo residence, custom home builder.

**Design language & style:** architectural obsidian, deep obsidian, warm amber-brass, amber d97706, amber f59e0b, crisp
limestone f8fafc, cool slate 94a3b8, dark luxury, drafting sheet, blueprint grid, corner HUD, survey coordinates, mono HUD,
Big Shoulders Display, Instrument Serif italic, Switzer, Commit Mono, condensed display, editorial minimalism, Japanese
minimalism, kanso 簡素, yakisugi 焼杉, shoji, tatami, engawa, hinoki, minka.

**Hero & 3D features:** Three.js pavilion, interactive 3D architecture, drag to orbit, orbit controls, wheel zoom, arrow-key
orbit, real-time sun path, sun-path slider, solar study, sun simulator, 06:00 to 22:00, dawn noon golden hour night, directional
shadows, shadow study, golden hour lighting, sky shader dome, GLSL gradient sky, stars at night, moon arc, interior warm
lights, emissive windows, cutaway floorplan, cutaway model, plan view, room labels, floorplan overlay, north arrow, radial
camera transition, PV solar array, reflecting pool, autumn maple, procedural textures, canvas textures, yakisugi charred cedar,
honed travertine, brushed brass, material swapper, material lab, live material preview, spec readout, corner-joint specimen,
RoomEnvironment PMREM.

**UI & business features:** full-screen index menu, staggered menu, architectural index, blueprint preloader, shutter wipe,
dimension cursor, crosshair cursor, coordinate readout, horizontal scroll showcase, sticky horizontal scroll, pinned section,
native scroll-snap fallback, residence cards, SVG elevation drawings, floorplan dialog, pricing sheet, room schedule, consumption
tax, turnkey total, private viewing dialog, inquiry form validation, Sunday closed, date range validation, confirmation reference,
KL reference, process ribbon, sustainability metrics, operational carbon, embodied carbon, FSC timber, site energy self-sufficiency,
ZEB ready, two-line footer, hover-delta, zero-CLS, reduced motion, prefers-reduced-motion, accessible dialog, focus trap, keyboard
navigation, tablist, aria-pressed, aria-valuetext, responsive landscape, mobile drawer-free.

**Stack & aliases:** Next.js 15, Next.js, NextJS, Next JS, nextjs, next-js, next 15, App Router, React 19, React, static export,
output export, trailingSlash, images unoptimized, Three.js, three r170, WebGL, GLSL, ShaderMaterial, InstancedMesh, PCFSoftShadowMap,
PMREM, CodeSandbox, csb.app, define API, sandbox.config.json, static template, no UI library, no Tailwind, no CSS framework,
JSX, CSS custom properties, Node, npm run build, out folder, deploy static site, template, website template, landing page,
portfolio template, business template.

**Common misspellings & typo aliases:** templete, tempalte, templet, teamplate, webstie, websit, landnig, porfolio, portofolio,
portfolo, architeture, architecure, archtecture, archetecture, architechture, arctitecture, arcitecture, arquitecture,
architectur, architecural, architectural portfolo, realestate, real-estat, proprty, property template, residance, residense,
residance template, residencies, residents template, japanesse, japaneese, tokyoo, tokyo archtecture, pavillion, pavilon,
pavilon 3d, threejs, three js pavilion, 3js, webgl archtecture, orbit contorls, sunpath, sun-path, sun path simualtor, solar
pth, son path, cutaway, cut-away, cut away plan, floor plan dialog, floorplan dialogue, floorplan dialoge, pricing sheat, price sheet,
material swaper, material swapper lab, charrd cedar, charred ceder, travertin, travatine, travetine, travertine, brass brushed,
brused brass, blue print preloader, pre loader, preloader blueprint, staggerred menu, index menue, cursor crosshair, dimention
cursor, hover delta, zero cls, zero-cls, cummulative layout shift, reduced-motion, prefers reduced motion, nextjs 15 template,
next.js architecture template, next js architecture studio, react architecture template, three.js next.js, static webgl export,
kanso living template, kanso living website, kanso 3d, kanso pavilion.
