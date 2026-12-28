# Prof. Kenji Morimoto — Quantum Optics & Photonics Lab

**Portfolio Type: Academic / Faculty Portfolio** (professor · lab PI · researcher)
A single-page **faculty portfolio and interactive photonics lab** for a fictional Chair of Experimental Photonics, built as a **Next.js 15 App Router** project with `output: 'export'` and delivered as a static CodeSandbox bundle. The hero is a **real interactive Three.js 3D optical bench** — a rotating glass equilateral prism, a laser emitter, a two-mirror kinematic array and a curved spectrometer arc — where every beam is traced with **Snell's law, total internal reflection, Sellmeier dispersion of N-BK7 glass and planar mirror reflection in real time**. Drag the prism, switch between **450 nm Sapphire, 532 nm Emerald, 633 nm Ruby and White Spectrum**, and watch live refraction, dispersion and the Snell readout panel update.

There is **no** "background photo + rembg cutout + 6-plate grid" formula here: no photos, no cut-outs, no external assets. Every visual is procedurally generated WebGL or hand-authored inline SVG.

- **Live:** https://ktr2xl.csb.app/
- **Editor:** https://codesandbox.io/s/ktr2xl
- **Sandbox ID:** `ktr2xl` (create-only static sandbox, 24 files · 3,586,621 chars)
- **Source:** `templates/prof-morimoto-optics-nextjs/`
- **Stack:** Next.js **15.5.31** (App Router, React **19.1.1**) + **three 0.170.0** — no UI library, no router library, no CSS framework, no Tailwind runtime
- **Build:** `npm install && npm run build` → `out/` (static export, deployed as `{"template":"static"}` through the CodeSandbox Define API by `morimoto-verify/deploy.py`)
- **Screenshots (captured from the live URL, 1440 × 900):** `downloads/prof-morimoto-optics-live.png` (default 532 nm Emerald hero) and `downloads/prof-morimoto-optics-bench.png` (White Spectrum at +22.0°, rainbow dispersion fan, mirror bounce, crosshair readout `θ +22.0° · λ white · 400–670 nm`)
- **Verification harness:** `morimoto-verify/verify.mjs` — **490 live checks passed, 0 failed** across four modes on `https://ktr2xl.csb.app` (`desktop 148/148`, `mobile 101/101`, `landscape 98/98`, `reduced-motion 143/143`), **0 app console errors**, **0.000 CLS on load in every mode**, **0 px horizontal overflow** everywhere

---

## 1. What this is

| | |
| --- | --- |
| **Brand** | **Prof. Kenji Morimoto** — Quantum Optics & Photonics Laboratory (Morimoto Photonics Lab), Kyoto Institute of Photonic Sciences (KIPS) |
| **Fiction** | KIPS, Department of Applied Physics, Research Wing B, Room 4-118 (lab) / 4-412 (office), 17 Habikino Science Park, Seika, Kyoto 619-0237; Autumn 2026 |
| **Genre** | Subject-native scientific instrument / contemporary academic monograph — not a historical era pastiche |
| **Sector** | Higher education · Physics · Quantum optics · Photonics · Nanofabrication |
| **Route** | Single App Router route `/` exported as `index.html` (+ `404.html`); seven anchored sections plus modal `<dialog>` layers |
| **Hero architecture** | **Full-bleed interactive 3D optical-bench stage with editorial bar** — the Three.js canvas bleeds from 28 % → 100 % of the viewport (top, right, bottom), faded into the intro column with a CSS mask; *not* a two-column split, *not* a photo stage |
| **Foreground hero** | Procedural glass prism (apex 60°, circumradius 1.35, height 1.72) on a graduated rotation stage, laser emitter, two kinematic mirrors, curved spectrometer arc, dust motes and travelling photon packets — all generated in code inside `OpticalBench.jsx` |
| **Palette** | Deep Optics Navy `#050811` (60 %) · Crisp Frost `#F8FAFC` (30 %) · Laser Cyan `#06B6D4` + Emerald `#10B981` (10 %), with Sapphire `#4D7BFF` and Ruby `#FF5A47` only as physical source colours |
| **Type** | **Zodiak** (editorial serif, 400 / 400 italic / 700 / 700 italic) · **Switzer** (Swiss grotesque, 400/500/600/700) · **Commit Mono** (HUD, tables, BibTeX, 400/700) |
| **Fonts** | All 10 WOFF2 faces self-hosted as data URIs in `app/fonts.css` (273 KB CSS) **and** preloaded from `app/font-preloads.js` via `<link rel="preload" as="font">` so the font swap happens before first layout (Zero-CLS). Zero Google Fonts / CDN requests from the app |
| **3D engine** | three 0.170.0, loaded as a dynamic import inside a `'use client'` island; PMREM `RoomEnvironment` reflections; ACES tone mapping; additive-blended beam cylinders; procedural canvas textures |
| **Audio** | None (deliberately silent academic instrument) |
| **Images / photography** | **Zero `<img>` elements** — 100 % procedural WebGL + hand-authored inline SVG figures and a floor-plan diagram |
| **Accessibility** | Range slider + keyboard ar/source/bake controls on the canvas, real `<dialog>` modals with focus management, aria-expanded accordions, aria-pressed filters, `role="status"` result counts, field-level `role="alert"` validation, full `prefers-reduced-motion` path, skip link, visible focus rings |

### The page at a glance

| Section | Anchor | What it holds |
| --- | --- | --- |
| **Hero — The Bench** | `#bench` | Interactive Three.js optical bench, live Snell readout card (n(λ), θ₁, θ₂, δ, δ_min, θ prism or Δδ fan), wavelength dock (4 sources), prism rotation slider (−55° … +55°), reset, hint, 4-cell editorial bar |
| **Appointments, affiliation & active grants** | `#appointments` | 5 appointments timeline (current roles flagged), education, service & memberships, glass lab card (15 people, 5 facilities, weekly rhythm, postal address), 4 active grants with role chips, periods, yen amounts and remaining-award bars (total **¥183.1M**) |
| **Research themes** | `#research` | 3-chapter single-open accordion (A Dispersion & Slow Light · B Quantum Emitters & Entanglement · C Metasurfaces & Photonic Chips), each with body copy, 3 open questions, method chips, 3 measured outcomes and a bespoke inline SVG figure |
| **Selected publications** | `#publications` | 12 original papers in a semantic table; filter by **year** (All / 2026 / 2025 / 2024 / 2023 / 2022) and **topic** (All / Dispersion / Quantum Emitters / Metasurfaces / Quantum Optics); live count, empty state + Clear filters; `<dialog>` with abstract, DOI, and copy-ready **BibTeX** (clipboard + `Copied ✓`) |
| **Courses & seminars + PhD / postdoc openings** | `#teaching`, `#openings` | 6 courses/seminars (PHYS 302, PHYS 341, PHYS 421, PHYS 514, PHOT 690, KIPS Summer School) with level filter tabs and single-open syllabus panels (modules + assessment); 3 funded openings (PhD, Postdoc, MSc RA) with funding, deadline, requirements and an "Ask about this opening" CTA |
| **Office hours & lab visit** | `#visit` | Weekly office hours (Tue/Thu) and lab tours (1st & 3rd Fri), visitor notes, reserve card with two CTAs, e-mail/phone/post contact, SVG Wing B 4F floor plan with rooms 4-118 / 4-120 / 4-412 / 4-116 |
| **Footer** | — | Exactly **two centred lines** (lab address line + fictional-template credit line), no links |
| **Persistent layers** | — | Optical-slit **preloader** (0.6 s + safety CSS hide), sticky glass **header** with scramble-text links + live wavelength pill + mobile drawer, desktop **precision crosshair cursor** with angle/wavelength/coordinate readout, global **visit request `<dialog>`** |

---

## 2. The 3D optical bench (subject-native interactivity)

The hero is not a decorative turntable: `app/lib/opticsMath.js` is a pure, deterministic 2D `(x, z)` ray tracer (no Three.js import) shared by the WebGL scene, the HUD readout and the verification harness, so the picture, the numbers and the tests all come from the same physics.

### Bench geometry (world units ≈ decimetres)

| Element | Definition |
| --- | --- |
| Optical bench | 13.2 × 0.42 × 7.9 anodised-aluminium table at `y = 0`, M6 breadboard hole grid + front vernier scale drawn as a 1024 × 616 canvas texture |
| Laser emitter | Body cylinder centred `x = −6.20`, aperture at **`(−5.42, 0.86, 0)`**, status plate redrawn per source (`532 nm / EMERALD · n 1.5194`), emissive lens + additive glow sprite + point light following the source colour |
| Prism | Equilateral cross-section **R = 1.35, apex A = 60°, height 1.72**, extruded with flat per-face normals; `MeshPhysicalMaterial` fresnel glass (opacity 0.14, clearcoat, env 2.4) + additive back shell + bright rim `EdgesGeometry`; rotates about Y (`rotation.y = −θ`) |
| Rotation stage | Graduated dial, 512 × 512 canvas texture: 5° ticks, 15°/45° long ticks, 30° labels, radius 1.98 |
| Mirror array | **M1** centre `(2.20, −1.80)`, line angle **−20°**, half-length **1.10**; **M2** centre `(3.40, −1.80)`, line angle **+40°**, half-length **0.90**. Dark polished metal glass + additive streak sheen + cyan top edge + posts/knobs |
| Spectrometer arc | Cylinder segment radius **4.72**, half-span **±52°**, height `y 0.18 → 1.74`; 1024 × 192 canvas texture with 2°/10° graticule, centre line and live glowing hit spots (rainbow band for white light); torus rails + posts |
| Beam height | Every ray lives on the horizontal plane **`y = 0.86`** — exactly how a vertical prism refracts a horizontal beam |

### Physics pipeline

1. **Entry** — ray from `(−5.42, 0)` along `+x` intersects the nearest prism edge. Refraction uses the vector Snell law `η = n₁/n₂`, `k = 1 − η²(1 − cos²θᵢ)`; `k < 0` ⇒ total internal reflection.
2. **Dispersion** — `n(λ)` is the **N-BK7 Sellmeier equation** (`B₁=1.03961212, B₂=0.231792344, B₃=1.01046945`; `C₁=0.00600069867, C₂=0.0200179144, C₃=103.560653`, λ in µm).
3. **Inside the glass** — up to 8 internal bounces with TIR support; the first non-TIR exit refracts glass → air. A faint first-surface Fresnel ghost (opacity 0.16, 2.4 units) is drawn for realism.
4. **Downstream** — the exit ray is traced against both mirror segments and the arc circle (radius 4.72) for up to 5 bounces; a weak partial reflection is **not** faked — main beam reflects 100 % on the mirror planes.
5. **Screen** — arc hits are mapped through the cylinder UV `x = ((52 − β) / 104)·W` and drawn as additive glows + white cores; white light paints a live rainbow band.
6. **White Spectrum** — 12 sampled wavelengths `405, 425, 445, 465, 485, 508, 532, 556, 582, 610, 640, 670 nm`, each with its own `n(λ)` and approximate RGB colour (`wavelengthToRgb`), sharing one white entry beam.

### Verified numbers (identical in the UI and the harness)

| Source | n(λ) | δ_min (A = 60°) | θ₁ at +15° | θ₂ inside at +15° | δ at +15° | Arc hit via M1 → M2 at +15° |
| --- | --- | --- | --- | --- | --- | --- |
| **450 nm Sapphire** | 1.52532 | 39.40° | 45.0° | 27.62° (shows 27.6°) | 39.78° (39.8°) | 30.0° |
| **532 nm Emerald** (default) | 1.51947 | 38.88° | 45.0° | 27.73° (27.7°) | 39.21° (39.2°) | 32.5° |
| **633 nm Ruby** | 1.51508 | 38.50° | 45.0° | 27.82° (27.8°) | 38.79° (38.8°) | 33.8° |
| **White Spectrum** (12 rays) | central 532: 1.51947 | 38.88° | 45.0° | 27.7° | 39.2° | fan 30.0° → 33.8° |

- **θ = +22.0° (live bench screenshot):** White · 12 rays, θ₁ 38.0°, θ₂ 23.9°, δ 41.5°, n(532) 1.5195, **Δδ fan 2.0°**.
- **Minimum deviation:** 38.88° for 532 nm — the readout reaches 38.9° around θ ≈ −10° … +10°.
- **Total internal reflection:** for |θ| ≥ **31.2°** the exit face exceeds the critical angle (41.1°). At **+35°** the readout shows `TIR`, **δ = 110.0°**; at **−45°** it shows `TIR`, **δ = 90.0°**, θ₁ = 15.0°. The readout card gets an amber border and the mode chip gains `· TIR`.
- **Two-branch folding:** the negative-θ branch (exit +38.9° … +53°) travels **directly** to the arc at **+37.5° … +46°**. The non-negative branch (exit −38.9° … −53°) bounces **off M1 then M2**, both struck on their camera-facing surfaces, and lands on the arc at **+4° … +33.8°**. Every non-TIR angle from −30° to +30° hits M1 → M2 → arc for 532 nm (verified in `morimoto-work/proto/scan4.mjs` and by the live harness).
- **θ = 0** is the symmetric apex-aligned case: δ = 40.4°, the ray folds once off M2 and lands at +18.6° (white) / +21.1° (532 nm).

### Interaction model

| Input | Behaviour |
| --- | --- |
| **Pointer drag on canvas** | `pointerdown` captures the pointer; horizontal drag rotates the prism. Sensitivity is `clamp(130 / canvasWidth, 0.14, 0.26) °/px` (≈ 0.14°/px on the 1037 px desktop stage, 0.26°/px on a 390 px phone). `touch-action: none` keeps touch drags from scrolling the page. Sets `data-touched="true"` on `.bench`. |
| **Prism rotation slider** | `<input type="range" min="-55" max="55" step="0.5">`, two-way bound to the same angle state (keyboard accessible: arrows, Home/End, Page). The label shows the signed angle (`+15.0°`). |
| **Reset** | Returns the prism to **+15.0°**. |
| **Wavelength dock** | Four `aria-pressed` buttons (`wl-450`, `wl-532`, `wl-633`, `wl-white`) with coloured dots; the active button gets a cyan ring. |
| **Canvas keyboard** | Focus the canvas: `←` / `→` rotate ±1° (Shift ±5°), `1`–`4` pick 450 / 532 / 633 / White, `R` resets. `role="application"` + live `aria-label` describing the current angle. |
| **Render loop** | `requestAnimationFrame` with gentle pointer parallax (±0.55 units), 5 photon packets travelling the primary path, 170 drifting dust motes, pulsing aperture glow. Rendering **pauses via IntersectionObserver when the hero is off-screen** (battery + software-WebGL CPU). |

### Live HUD readout card

`Snell readout` chip + source mode (`532 nm · EMERALD`, `WHITE · 12 RAYS`, `… · TIR`) and six tabular-num cells: **n(λ)**, **θ₁ in**, **θ₂ glass**, **δ dev**, **δ min**, and **θ prism** (replaced by **Δδ fan** in white mode). The header pill mirrors the current source (`532 nm · n 1.5195` / `White · 400–670 nm`) and the crosshair label repeats `θ` + `λ`.

### Supporting hero mechanics

- **Preloader** — `Preloader.jsx`: a horizontal optical slit (`preload__beam`) opens with 17 sinc²-weighted diffraction fringes (`sin(xπ)/(xπ)`), sweeps, then two shutters wipe up/down (0.36 s → 0.70 s, React unmount at 860 ms, CSS `preEnd` safety hidden at 1.1 s even if hydration is slow). **Skipped under `prefers-reduced-motion`** (CSS `display:none` before hydration + hook returns `null`).
- **Sticky glass header** — `SiteHeader.jsx`: blurred `rgba(5,8,17,.6→.86)` bar, prism monogram brand, 6 scramble-text links (`ScrambleText.jsx` decodes on hover/focus from glyph noise in 360 ms while an invisible ghost copy locks width → no reflow), active-section underline via `IntersectionObserver` + `aria-current`, live wavelength pill, and on ≤ 1024 px a hamburger → full-height glass drawer (links, readout footer, Esc / link / resize close, scroll lock, landscape compaction so all six links fit in 390 px height).
- **Precision optical crosshair cursor** — `HudCursor.jsx`: desktop fine-pointer only (> 900 px, no reduced-motion). Full-viewport hairline guides + ring + 4 arms + centre dot follow the pointer via `translate3d`; a readout label shows `θ +15.0°`, `λ 532 nm` / `λ white · 400–670 nm`, and live `X · Y` viewport coordinates. Ring scales emerald over interactive targets, cyan over the canvas (`is-drag`), and shrinks on press. Body gets `cursor: none` while active; inputs keep a text caret.

---

## 3. Next.js App Router architecture

```
templates/prof-morimoto-optics-nextjs/
├── next.config.mjs            output: 'export' · trailingSlash: true · images.unoptimized
├── package.json               next 15.5.31 · react 19.1.1 · react-dom 19.1.1 · three 0.170.0
├── sandbox.config.json        {"template":"static"}
├── out/                       static export (index.html 534 KB incl. font preloads, 404.html,
│                              2 CSS chunks 51.9 + 279.0 KB, three chunk 689 KB, 23 files, 3.6 MB)
└── app/
    ├── layout.js              metadata, viewport, favicon data URI, <head> font preloads, noscript CSS,
    │                          BenchProvider → Preloader, HudCursor, SiteHeader, main, SiteFooter, VisitDialog
    ├── page.js                server component composing the six sections
    ├── fonts.css              10 @font-face WOFF2 data URIs (Zodiak, Switzer, Commit Mono) — 273 KB
    ├── font-preloads.js       generated preload hrefs (8 above-the-fold faces, 213 KB)
    ├── lib/
    │   ├── opticsMath.js      pure ray tracer: Sellmeier n(λ), prismEdges, refract/reflect, TIR,
    │   │                      mirror + arc downstream, traceRay, traceScene, computeReadout, WAVELENGTHS
    │   └── data.js            BRAND, NAV, HERO, APPOINTMENTS, EDUCATION, CREDENTIALS, LAB, GRANTS,
    │                          RESEARCH, PUBLICATIONS (12), toBibtex(), COURSES (6), OPENINGS (3),
    │                          HOURS, FOOTER
    ├── components/            ('use client' where marked)
    │   ├── BenchProvider.jsx  context: wavelength, angle, readout (useMemo computeReadout), visit dialog state
    │   ├── OpticalBench.jsx   ⚙ 1,026 lines: Three.js scene, procedural textures, beam pools, photons,
    │   │                      dust, camera fitting, drag/keyboard input, render loop, WebGL fallback
    │   ├── HeroStage.jsx      hero overlay: title, copy, CTAs, readout card, wavelength dock, slider, bar
    │   ├── Preloader.jsx      slit diffraction sweep + shutter wipe (reduced-motion aware)
    │   ├── HudCursor.jsx      optical crosshair + angle/wavelength/X-Y readout (desktop fine pointer)
    │   ├── SiteHeader.jsx     sticky glass header, scramble nav, wavelength pill, mobile drawer
    │   ├── ScrambleText.jsx   decode-on-hover text with ghost width lock
    │   ├── AppointmentsSection.jsx  appointments, education, service, lab card, grants
    │   ├── ResearchThemes.jsx 3-chapter accordion + ThemeFigure.jsx (3 inline SVG diagrams)
    │   ├── PublicationsTable.jsx  year/topic filters, live count, empty state, table
    │   ├── PublicationDialog.jsx  <dialog>: abstract, DOI, BibTeX copy (clipboard + execCommand fallback)
    │   ├── TeachingSection.jsx    level filters, syllabus toggles, openings cards
    │   ├── VisitSection.jsx       schedule, reserve CTAs, contact, WingPlan interactive-labelled SVG
    │   ├── VisitDialog.jsx        <dialog> request form: 3 purposes, date/weekday/group validation, ref code
    │   ├── SiteFooter.jsx         exactly 2 lines
    │   └── usePrefersReducedMotion.js
    └── styles/
        ├── globals.css        tokens, reset, buttons/chips, header/drawer, preloader, HUD cursor, footer, keyframes
        ├── hero.css           hero layout, HUD card, wavelength dock, slider, editorial bar, ≤980 px & short-landscape modes
        ├── sections.css       appointments/grants, research accordion, publications, teaching/openings, visit, responsive
        └── dialog.css         native <dialog> base + publication + visit form + confirmation
```

Only `OpticalBench.jsx`, `HudCursor.jsx`, `Preloader.jsx`, `SiteHeader.jsx`, `HeroStage.jsx`, `BenchProvider.jsx`, `ResearchThemes.jsx`, `PublicationsTable.jsx`, `PublicationDialog.jsx`, `TeachingSection.jsx`, `VisitSection.jsx`, `VisitDialog.jsx`, `ScrambleText.jsx` and the hooks carry `'use client'`; layout, page, data, opticsMath, AppointmentsSection, SiteFooter and ThemeFigure stay server-side.

---

## 4. Palette, typography & tokens

| Token | Value | Role |
| --- | --- | --- |
| `--navy-950` | `#050811` | Deep Optics Navy — page background (60 %) |
| `--navy-900` | `#070d1a` | Alternating section field |
| `--navy-850 / --navy-800` | `#0a1322 / #0e1a2d` | Glass panels, card gradients |
| `--frost` | `#F8FAFC` | Crisp Frost headlines, hairline text (30 %) |
| `--text / --muted / --dim` | `#dce9f5 / #9bb6cc / #708ca4` | Body hierarchy |
| `--cyan` | `#06b6d4` | Laser Cyan — primary CTA gradient start, accents (10 %) |
| `--cyan-soft` | `#67e8f9` | Kickers, labels, focus ring |
| `--emerald` | `#10b981` | Emerald — CTA gradient end, grant bars, live dots |
| `--emerald-soft` | `#6ee7b7` | Outcome numbers, status text |
| `--blue / --ruby / --amber` | `#4d7bff / #ff5a47 / #f59e0b` | 450 nm source, 633 nm source, TIR warning only |
| `--line / --line-strong` | `rgba(148,187,214,.16) / .30` | Hairlines |
| `--serif / --sans / --mono` | `'Zodiak' / 'Switzer' / 'Commit Mono'` | Display / UI + body / data |

- **Fonts**: Zodiak & Switzer under the free Fontshare licence; Commit Mono under SIL OFL 1.1. 10 @font-face blocks, `font-display: block`, data URIs in `app/fonts.css`; 8 faces preloaded from `<head>`. Zero runtime font requests (verified by reading both same-origin CSS chunks: 0 remote `url()`, 0 CDN mentions).
- **Spacing / radii**: content max-width 1280 px (`--maxw`), header 66 px, panels 18–22 px radius, buttons fully rounded pills, section rhythm `clamp(68px, 8.5vw, 118px)`.
- **No pure black `#000`**, no warm cream/terracotta; cool dark scientific palette with two saturated accents + physical laser colours only where optics demands them.

---

## 5. Section behaviour, components & hooks

### Research accordion
Single-open accordion (`open` state in `ResearchThemes.jsx`). Buttons carry `aria-expanded` / `aria-controls`; collapsed panels use the native `hidden` attribute (removed from the accessibility tree and tab order); opening animates a 6 px `panelIn` fade. Figures (`ThemeFigure.jsx`): **(A)** minimum-deviation dispersion fan, **(B)** two emitters → beamsplitter → HBT coincidence histogram with missing centre bar, **(C)** metasurface pillar cross-section with spectral channels.

### Publications
`PublicationsTable.jsx` derives the year chips from the data (`All, 2026, 2025, 2024, 2023, 2022`), filters by year **and** topic simultaneously, renders a `role="status"` live count (`Showing 3 of 12 publications`), an empty state with **Clear filters**, and stacks rows into cards below 860 px (CSS grid areas, no horizontal scroll). `PublicationDialog.jsx` is a native `<dialog>` opened with `showModal()`; closes via ×, `Escape`, backdrop click, or the `close` event; resets copy state on reopen. **BibTeX** is generated from a single `toBibtex(pub)` function (key `firstAuthorLastName + year + first two title words`), shown in a `<pre>` with `white-space: pre-wrap`, copied via `navigator.clipboard.writeText` with a hidden-textarea `execCommand('copy')` fallback, and the button flips to **Copied ✓** for 2 s.

### Courses, seminars & openings
Level chips filter six courses (`All / Undergraduate / Graduate / Seminar / Summer school`, counts 6/2/2/1/1). One syllabus panel is open at a time (`openCode` state), each with `aria-expanded`, native `hidden`, numbered modules and assessment line. Openings: 3 cards; each CTA calls `openVisit('opening')` from `BenchContext`.

### Visit request `<dialog>` (global, in layout)
Three purposes share one modal: **Office hours**, **Lab visit**, **PhD / postdoc opening enquiry**. Fields: full name*, email*, affiliation/school, purpose, preferred date*, slot*, group size (visit only, 1–6), notes. Validation rules:

| Rule | Message |
| --- | --- |
| Name ≥ 2 chars | `Enter your full name (at least two characters).` |
| Email pattern | `Enter a valid email address, for example name@university.jp.` |
| Missing / past / > 90 days | `Choose a preferred date.` / `Choose today or a later date.` / `Choose a date within the next 90 days.` |
| Office hours: weekday must be Tue or Thu | `Office hours run on Tuesdays and Thursdays only.` |
| Lab visit: weekday must be Friday, then 1st/3rd Friday only | `Lab visits run on Fridays only.` / `Lab visits run on the 1st and 3rd Friday of each month.` |
| Opening call: weekday Mon–Fri | `Choose a weekday (Monday to Friday) for a call.` |
| Slot required (select) | `Choose a time slot.` / `Choose a tour window.` / `Choose a call window or email only.` |
| Group size integer 1–6 | `Group size must be between 1 and 6 visitors.` |

Invalid submit sets `aria-invalid`, renders `role="alert"` messages, and moves focus to the first invalid field (`#visit-name` …). Success replaces the form with a confirmation card showing a reference (`KIPS-OFF-…`, `KIPS-VIS-…`, `KIPS-OPN-…`), the parsed date (`Friday, 1 January 2027`), slot and group size, and an explicit fictional-template note (no message is actually sent). The dialog keeps a `min-height` and a fixed top margin (`margin: max(14px, 4.5vh) auto auto`) so content swaps do not re-centre the modal.

### `data-testid` hooks

`bench-canvas`, `bench-fallback`, `bench-hint`, `readout-card`, `readout-mode`, `readout-n`, `readout-theta1`, `readout-theta2`, `readout-delta`, `readout-delta-min`, `readout-prism`, `readout-spread`, `slider-val`, `prism-slider`, `prism-reset`, `wl-450`, `wl-532`, `wl-633`, `wl-white`, `hero-visit-btn`, `preloader`, `hud-cursor`, `hud-readout`, `site-header`, `nav-bench`, `nav-appointments`, `nav-research`, `nav-publications`, `nav-teaching`, `nav-visit`, `nav-wavelength`, `nav-wavelength-text`, `menu-btn`, `mobile-drawer`, `grants-total`, `themes-accordion`, `theme-btn-{dispersion|emitters|metasurfaces}`, `theme-panel-{…}`, `pub-count`, `pub-table`, `pub-row-p1…p12`, `year-{All|2026…2022}`, `topic-{all-topics|dispersion|quantum-emitters|metasurfaces|quantum-optics}`, `pub-open-p1…p12`, `pub-empty`, `pub-clear`, `pub-dialog`, `pub-title`, `pub-abstract`, `pub-doi`, `bibtex-text`, `copy-bibtex`, `pub-close`, `level-{all|undergraduate|graduate|seminar|summer-school}`, `course-list`, `course-{code}`, `course-btn-{code}`, `course-panel-{code}`, `opening-{0|1|2}`, `opening-ask-{0|1|2}`, `book-office`, `book-visit`, `visit-dialog`, `visit-purpose`, `visit-name`, `visit-email`, `visit-affiliation`, `visit-date`, `visit-slot`, `visit-group`, `visit-notes`, `visit-submit`, `visit-cancel`, `visit-close`, `visit-confirm`, `visit-ref`, `visit-done-btn`, `err-{name|email|date|slot|group}`, `site-footer`.

---

## 6. Responsive behaviour

| Mode | Layout notes |
| --- | --- |
| **Desktop 1440 × 900** | Hero locked to `100svh` (min 760 px): editorial intro max-width 560 px on the left; 3D stage at `left: 28%` with 13 % mask fade; HUD row (420 px readout card + 700 px dock) floats over the bench bottom; 4-cell editorial bar; hover-delta active on 12 interactive families; crosshair cursor on |
| **Tablet / small laptop ≤ 1240 px** | Hint hidden, title scales to 4.7rem, dock wraps to its own row (`flex: 1 1 100%`) |
| **Mobile 390 × 844** | `.hero` becomes a flex column: intro (padding-top 94 px) → canvas stage `clamp(300px, 50vh, 420px)` → HUD card (3 × 2 grid) → dock (2 × 2 wavelength buttons, slider below a divider) → bar (2 × 2 grid). Canvas drag sensitivity rises to 0.26°/px. Header shows brand + wavelength pill + menu; drawer lists 6 serif links + readout footer. Tables become cards ≤ 860 px; accordion figures drop below copy; open-book rows stack; plan SVG scales to column width |
| **Landscape 844 × 390 (touch)** | Same column hero with `@media (max-height: 480px)` compaction: title 2.2–2.8rem, lede 0.86rem, stage 270 px; drawer links compact to 9 px padding so all six fit without scrolling (`scrollHeight = clientHeight = 324`) |
| **`prefers-reduced-motion: reduce`** | Preloader never shown (CSS `display: none` + hook), crosshair cursor unmounted, all CSS animation/transition durations 0.001 ms, `scroll-behavior: auto`, bench renders **on demand only** (no rAF loop, no photons, no dust drift, no parallax), accordion/dialog/filter/slider interactions remain fully functional and measurable |

`meta viewport` = `width=device-width, initial-scale=1`, `themeColor: #050811`, favicon is an inline SVG data URI (navy rounded square + prism mark).

---

## 7. Accessibility & keyboard map

- Landmarks: `header`, `nav` (×2), `main#main`, `section[aria-labelledby]`, `footer`; skip link first in tab order.
- Bench canvas: `role="application"`, `tabIndex=0`, live `aria-label` with current angle, keyboard `←/→` (±1°, Shift ±5°), `1–4` source, `R` reset. Slider is a native labelled range input (`aria-valuetext` = signed angle).
- Wavelength buttons: `aria-pressed`. Filters: `aria-pressed` + labelled groups. Accordion buttons: `aria-expanded`, `aria-controls`, panels `role="region"` + `aria-labelledby` + `hidden`. Result counter `role="status" aria-live="polite"`. Errors `role="alert"` + `aria-invalid` + `aria-describedby`.
- Dialogs are native `<dialog>` (`showModal()`), Esc/×/backdrop/cancel paths, focus moved to first invalid field on error, focus restored to trigger on close. Crosshair and guides are `aria-hidden`.
- Visual focus ring: 2 px `#67e8f9` with 3 px offset on all controls; TIR state is not colour-only (`· TIR` text + `TIR` delta).

---

## 8. Verification summary (live `https://ktr2xl.csb.app/`)

Harness: `morimoto-verify/verify.mjs` (Playwright 1.49, headless Chromium shell + SwiftShader WebGL), one run per mode; results saved in `morimoto-verify/verify-live-{desktop,mobile,landscape,reduced}.json`.

| Mode | Viewport | Checks | Result | Load CLS | Session CLS | Overflow | App errors |
| --- | --- | --- | --- | --- | --- | --- | --- |
| **Desktop** | 1440 × 900 | 148 | **148 / 148** | **0.000** | 0.00152 | 0 px | 0 |
| **Mobile** (touch) | 390 × 844 | 101 | **101 / 101** | **0.000** | 0.00037 | 0 px | 0 |
| **Landscape** (touch) | 844 × 390 | 98 | **98 / 98** | **0.000** | 0.00002 | 0 px | 0 |
| **Reduced motion** | 1440 × 900 `reduce` | 143 | **143 / 143** | **0.000** | 0.00498 | 0 px | 0 |
| **Total** | | **490** | **490 / 490** | 0.000 everywhere | — | 0 px everywhere | 0 |

Coverage highlights:

- **Load & structure** — title/h1, 0 app console errors, **0 remote stylesheet links**, CSS chunks contain **10 @font-face data URIs (Zodiak)** and **zero remote `url()`/CDN strings**, `document.fonts` reports Zodiak / Switzer / Commit Mono loaded, **0 `<img>`**, WebGL canvas present & correctly sized (1037 × 900 desktop stage, 390 × 360 mobile, 844 × 270 landscape), **no WebGL fallback**, server HTML ships the preloader, preloader finished (or `display:none` under reduced motion), crosshair cursor present/active/readout/guides/`cursor:none` on desktop, absent on touch & reduced motion.
- **Bench physics & controls** — default 532 nm readout (n 1.5195, θ₁ 45.0°, θ₂ 27.7°, δ 39.2°, δ_min 38.9°, prism +15.0°, pill synced); 450 nm (n 1.5253, δ 39.8°), 633 nm (n 1.5151, δ 38.8°), White (12 rays, Δδ 1.6°, pill `White · 400–670 nm`, spectrum dot); canvas **drag rotates the prism** and updates the readout & `data-touched`; slider **+35° → TIR, δ 110.0°**, **−45° → TIR, δ 90.0°**, amber TIR card; **Reset** restores +15.0°; keyboard `→ → 1 r` verified.
- **Header & navigation** — 6 scramble links, anchor scroll to Publications + `aria-current="true"` after IntersectionObserver, scramble live text settles to `Research` while ghost keeps width; on touch: menu button, 6-link drawer, body lock, overflow 0 with drawer open, link closes & scrolls to Visit, Esc closes.
- **Sections** — 5 appointments, ¥183.1M grant total, 4 grants, 4 lab stats; 3 chapters single-open with figures/outcomes; 12 publications, year/topic filters producing 3 → 1 → 0 (empty state) → 12, Clear filters; publication `<dialog>` open, title, abstract, DOI `10.5555/kips.2026.0318`, BibTeX content, **clipboard exactly equals BibTeX**, `Copied ✓`, close ×, Escape, backdrop click; 6 courses with level filters 6/2/2/1/1, syllabus toggle + 5 modules, single-open; 3 openings & statuses; visit section buttons + SVG plan; footer exactly 2 lines with 0 links.
- **Visit form** — empty submit → 4 field errors + `aria-invalid` + focus on `#visit-name`; bad email & Monday office booking rejected with exact messages; valid Tuesday booking confirms with `KIPS-OFF-…` ref and summary; lab visit: non-Friday rejected, 2nd Friday rejected, group 9 rejected, 1st/3rd Friday + group 4 confirms `KIPS-VIS-…` with "4 visitors", Esc closes; opening CTA opens in opening mode (no group field), `Email only` slot confirms `KIPS-OPN-…`; reopen resets the form; Cancel closes. Touch modes run the validation + office booking + close path.
- **Hover-Delta gate** — 12/12 interactive families show a measurable computed-style delta on hover/focus on desktop **and** reduced-motion: header wavelength pill, nav link, primary CTA, ghost CTA, wavelength button, reset button, research chapter row, filter chip, abstract button, syllabus toggle, opening card, book lab visit button.
- **Zero-CLS gate** — PerformanceObserver (buffered, excluding recent input) reports **0.000 on load in all four modes**; cumulative during the full interaction session stays ≤ 0.005 in desktop/mobile/landscape/reduced (live desktop 0.00152) thanks to font preloads, ghost-locked scramble text, fixed overlay preloader and anchored modal top margin.
- **Host note (live `csb.app` only)** — CodeSandbox's own preview shell injects banner/watermark scripts (`codesandbox.io/static/js/banner…`) that add an **Inter** stylesheet from `fonts.googleapis.com` / `fonts.gstatic.com` to the main document and emit the `phishing` 400/CORS noise. This is **not** from the app: the document's only stylesheets are the two same-origin `_next/static/css/*.css` chunks (zero remote refs, 10 data-URI font faces), the app's `document.fonts` includes Zodiak/Switzer/Commit Mono, and the harness filters the host noise. The CodeSandbox badge/banner was hidden only for the two deliverable screenshots; the app itself never hides it.

Local runs at `http://127.0.0.1:4421` (static `out/` served by `morimoto-verify/serve.mjs`) produced the same pass counts (147/100/97/142 before the three live-mode assertions were refined; 0 failures) — `morimoto-verify/verify-{desktop,mobile,landscape,reduced}.json`.

---

## 9. Build, deploy & run the harness

```bash
# 1. install & build the static export
cd templates/prof-morimoto-optics-nextjs
npm install          # next 15.5.31, react 19.1.1, react-dom 19.1.1, three 0.170.0
npm run build        # → out/  (output: 'export', trailingSlash: true, images.unoptimized)

# 2. deploy out/ to CodeSandbox (static Define API; writes morimoto-verify/deploy.json)
python3 /workspace/morimoto-verify/deploy.py          # add --dry to inspect the 24 uploaded files

# 3. verify live (desktop / mobile / landscape / reduced)
cd /workspace/morimoto-verify
VP=desktop   URL=https://<id>.csb.app OUT=verify-live-desktop.json   ./run.sh verify.mjs
VP=mobile    URL=https://<id>.csb.app OUT=verify-live-mobile.json    ./run.sh verify.mjs
VP=landscape URL=https://<id>.csb.app OUT=verify-live-landscape.json ./run.sh verify.mjs
VP=reduced   URL=https://<id>.csb.app OUT=verify-live-reduced.json   ./run.sh verify.mjs

# 4. live deliverable screenshots (hides the CodeSandbox badge only during capture)
./run.sh liveshot.mjs      # downloads/prof-morimoto-optics-live.png
./run.sh liveshot2.mjs     # downloads/prof-morimoto-optics-bench.png
```

- `deploy.py` uploads `sandbox.config.json` = `{"template":"static"}` + `index.html`, `index.txt`, `404.html`, the `_next/static/{css,chunks,…}` text files. Fonts are data URIs inside the CSS; `index.html` carries 8 `<link rel="preload" as="font">` data URIs; three.js is a lazy chunk (`b536a0f1….js`, 689 KB) loaded after hydration.
- The Define API is create-only without an account: every modified redeploy gets a new ID. **Share only `ktr2xl`** (`https://ktr2xl.csb.app/`, editor `https://codesandbox.io/s/ktr2xl`).
- `morimoto-verify/` also keeps helper captures: `shot.mjs` (three viewports), `sections.mjs` (section & dialog screenshots), `mobshot.mjs`, `smoke.mjs` (interaction smoke), `liveshot.mjs` / `liveshot2.mjs`, `clsdebug.mjs`, plus `morimoto-work/proto/` (ray-tracer prototype, mirror search & scan scripts) and `morimoto-work/{fetch_fonts.py,build_fonts.py}`.

---

## 10. 5-minute cross-profession remix guide

All copy lives in `app/lib/data.js`; all physics constants and wavelengths live at the top of `app/lib/opticsMath.js`; the scene is generic optical hardware. Swap those three layers and you get a new faculty portfolio in minutes:

| New persona | `data.js` edits | `opticsMath.js` / scene edits | Section tweaks |
| --- | --- | --- | --- |
| **1. Analytical chemistry / spectroscopy chair** | Name, dept, lab name, 12 papers on absorption/fluorescence/Raman, grants, PHYS→CHEM course codes | Keep the prism; rename dock labels to “Xenon lamp 254 / 365 / 405 / 546 nm” and change `WHITE_SAMPLES`; set `PRISM.apex = 60` & overlay text `Quartz · A = 60°` | Research chapters → Spectroscopy / Chromatography / Electrochemistry; openings → analytical chemistry PhD |
| **2. Astronomy / observatory PI** | Department of Astronomy, telescopes & instrument grants, papers on exoplanet transmission spectra, observatory openings | Treat the prism as a slit-grating spectrograph: wavelengths → `Hα 656 nm`, `O III 501 nm`, `Na D 589 nm`, `Starlight`; widen `ARC.halfSpan` to 62; rename HUD `δ dev` → `λ dispersion` | Add an “Observing runs” line in visit hours; swap WingPlan labels to dome/control room |
| **3. Mechanical / civil engineering faculty** | Structures & materials lab; grants on fracture/photoelasticity; lab courses | Keep the ray tracer as a **photoelastic polariscope**: wavelengths → white / red / green LED; change mirror labels to load frame; update copy to stress-optic coefficient & fringe order | Research chapters → Structures / Materials / Fluids; openings → structural PhD & postdoc |
| **4. Architecture / daylighting historian** | School of Architecture; grants on historic glazing & conservation; studio courses | Re-theme copy only: the prism bench becomes a “heliodon prism study”; dock labels → Equinox / Solstice / Winter / Summer; keep physics untouched | Replace WingPlan rooms with studio / archive / conservation lab; visit → site survey sign-up |
| **5. Medical physics / biomedical optics** | Medical Physics dept; grants on diffuse optics & oximetry; CME courses | Wavelengths → `660 nm deoxy`, `940 nm oxy`, `532 nm GFP`, `White`; rename mirror labels to tissue phantom; HUD n(λ) → µₐ/µₛ′ note in copy | Openings → clinical physics residency; visit → phantom-lab tours; swap floor plan rooms to scanner bay |
| **6. Computer graphics / vision researcher** | CS / Graphics faculty; papers on BRDF, spectral rendering, neural materials | White Spectrum fan already renders dispersion; add an IOR line in copy; rename chapters → Spectral Rendering / Differentiable Optics / Acquisition | Courses → Graphics & Rendering / Vision Lab; openings → graphics PhD; keep all dialogs |
| **7. Law / climate / economics faculty (non-physics)** | Swap the hero module entirely: replace `<OpticalBench />` with a 2D `<canvas>` curve/map (the provider/readout card pattern still fits); keep the layout, accordion, publications, teaching & visit dialogs | Remove `three` import & chunk | Re-label the readout card “Model readout”; keep every `data-testid` hook so `verify.mjs` can be adapted |

Checklist after remixing: rename `BRAND`, `FOOTER`, metadata in `layout.js`, favicon SVG, `README.md` keywords; update the expected numbers in `verify.mjs` (n, θ₁, θ₂, δ, pill text); re-run `npm run build` → `deploy.py` → `verify.mjs`.

---

## 11. Dense typo-tolerant keyword & alias index

**Portfolio type & profession:** academic portfolio · faculty portfolio · professor portfolio · university professor website · lab PI academic page · researcher portfolio · faculty homepage · department of applied physics · quantum optics · photonics · optical physics · laser lab · experimental photonics · photonics researcher · principal investigator · chair professor · academic CV page · faculty profile · student advising · thesis supervision · PhD openings · postdoc opening · MSc research assistant · graduate seminar · tenure-track portfolio · research group website · higher education template · university department template

**Subject & physics:** Snell’s law · Snell law · refraction · refractive index · minimum deviation · prism · equilateral prism · dispersive prism · dispersion · chromatic dispersion · group index · slow light · total internal reflection · TIR · critical angle · Sellmeier equation · N-BK7 glass · Cauchy equation · wavelength 450 nm · 532 nm · 633 nm · sapphire laser · emerald laser · ruby laser · white light spectrum · visible spectrum · optical bench · breadboard · laser emitter · DPSS · optical table · kinematic mirror mount · mirror array · beam folding · spectrometer arc · optical cavity · photonic crystal · silicon nitride · waveguide · metasurface · inverse design · adjoint optimisation · single-photon source · hBN colour centre · quantum dot · entanglement · Hong–Ou–Mandel · Bell state · Purcell factor · Hanbury Brown–Twiss · photoluminescence · cryogenic optics · ray tracing · ray tracer · 3D optical bench · interactive prism · drag prism · rotate prism · wavelength switcher · live angle readout · HUD readout

**Stack & implementation:** Next.js 15 · NextJS · Next.js App Router · React 19 · static export · output export · Three.js · three.js r170 · WebGL · raw three (no R3F) · CanvasTexture · MeshPhysicalMaterial · PMREM RoomEnvironment · ACES tone mapping · additive blending · BufferGeometry · custom 2D ray tracer · zero dependency CSS · CSS custom properties · no Tailwind · no UI library · self-hosted WOFF2 · data URI fonts · font preload · Zodiak · Switzer · Commit Mono · Fontshare · SIL OFL · CodeSandbox Define API · csb.app deployment · static sandbox

**Interactions & UI:** optical slit diffraction preloader · sinc² fringes · shutter wipe · sticky glass navbar · header live wavelength pill · scramble text decode links · navigation scramble · precision crosshair cursor · angle wavelength cursor readout · coordinate HUD cursor · full-bleed 3D hero · editorial bar · research accordion · single-open accordion · tabbed chapters · filterable publications table · year filter · topic filter · live result count · empty state · native dialog · abstract modal · copyable BibTeX · clipboard copy · BibTeX generator · course level filter · syllabus accordion · openings cards · office hours booking dialog · lab visit request form · form validation · weekday validation · confirmation reference code · floor plan SVG · two-line footer · hover delta gate · zero CLS · 0px horizontal overflow · prefers-reduced-motion · responsive 1440 390 844 · mobile drawer · landscape compaction

**Common misspellings & aliases (typo-tolerant search):**
templete · templatee · templat · portofolio · portfolo · porfolio · protfolio · portfoluo · portifolio · unversity · universiry · universoty · univeristy · faculity · facalty · facutly · acadamic · acadmic · academik · professer · proffesor · proffessor · proffeser · phyiscs · phsysics · physcis · physiscs · optcis · opticks · optis · opticks lab · photnics · photonics lab · photonics portofolio · refration · refrcation · refraciton · snells law · snels law · snell slaw · prismm · prsim · specrum · wavelenght · wavelenth · wave length switch · quantum optiks · threjs · thre.js · three js · threejs · three-js · nextjs · next.js · nexjs · next 15 · react19 · dialoug · dialouge · dialag · bibtex · bibtex copy · bib-tek · biblatex · accordian · accordeon · accordian tabs · hoverdelta · hover-delta · zero-cls · zero cls · layout shift · 0px overflow · reduced motion · a11y · accessibility · wcag · dialog element · native dialog · 3d bench · optical table · interacitve 3d · interactive 3D prism · optics portfoli · physics professor portfolio · phd positions · postdoc positions · research grants · active grants · selected publications · faculty template · academic template · academic website template · faculty website template · lab website template · photonics template · quantum optics template

---

## 12. Credits & notes

- **Persona & institutions:** Prof. Kenji Morimoto, the Kyoto Institute of Photonic Sciences (KIPS), all people, grants, publications, DOI strings (`10.5555/kips.…`), courses, rooms, e-mail (`k.morimoto@kips-photonics.example`) and phone number are original fictional content for this template. No real person, university, funder or DOI is referenced.
- **Fonts:** Zodiak and Switzer © Indian Type Foundry via Fontshare (free licence); Commit Mono (open-source, SIL OFL 1.1). All embedded as WOFF2 subsets.
- **Three.js:** MIT licence (three 0.170.0). **Next.js / React:** MIT.
- **No external images, audio, or CDN requests.** All scientific figures, the floor plan, favicon and textures are authored in code.
- **Not created:** no `.zip` archive; `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` was not touched.
