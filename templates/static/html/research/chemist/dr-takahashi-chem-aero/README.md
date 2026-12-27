# Dr. Clara Takahashi — Organic Chemistry &amp; Molecular Synthesis Professor · Y2K / Frutiger Aero course hub

**Dr. Clara Takahashi** is a four-page website template for a university chemistry professor: a full-bleed **four-plane real-photo 3D hero** with a centred floating glass monolith and a transparent flask cut-out, an interactive **Voronoi UV-vs-ambient reaction compare**, a **mint publication &amp; course ledger**, **twelve filterable syllabus modules** that flip in 3D to one-sheet protocols, an **Arrhenius kinetics bench** with live canvas plots and four lamp presets, and an **office-hours booking dialog** with real date validation and a seven-question FAQ.

The whole build follows the 2003–2009 **Frutiger Aero / Y2K** grammar — wet glass, chrome-bevel display type, aerogel bubbles, a benzene lattice HUD, glossy gel buttons — over a **Deep Lab Emerald / Mint Mist / Teal / Coral** palette. No framework, no build step, no dependency and no CDN request at runtime.

| | |
|---|---|
| **Live** | https://k89nh6.csb.app/ |
| **Editor** | https://codesandbox.io/s/k89nh6 |
| **Template folder** | `templates/dr-takahashi-chem-aero/` |
| **Pages** | `index.html` · `syllabus.html` · `kinetics-lab.html` · `advising.html` |
| **Stack** | Hand-written HTML5 + CSS3 + vanilla ES modules. Zero dependencies, zero build step. |
| **Deploy** | CodeSandbox static (`sandbox.config.json` = `{"template":"static"}`), **17 text files, 604,451 characters, 0.59 MB payload** |
| **Palette** | Deep Lab Emerald `#041E1A` (60 %) · Mint Mist `#ECFDF5` (30 %) · Teal `#14B8A6` + Coral `#FB7185` (10 %) |
| **Type** | Michroma (chrome display) · Sora (body) · DM Mono (lab labels) — all self-hosted WOFF2 inlined as data URIs in `assets/fonts.css`, no Google CDN |
| **Photography** | 12 licence-free Pexels photographs, 11 served from `images.pexels.com` pinned with `&fm=jpg`, 1 used for the local `rembg` cut-out |
| **Cut-out** | `assets/img/flask-cutout.webp` — three borosilicate Erlenmeyer flasks, background removed with `rembg` (u2net), clear glass interior made genuinely transparent, 777 × 870 WebP with alpha, inlined in `assets/css/cutout.css` |
| **Theme** | Y2K / Frutiger Aero · organic chemistry · molecular synthesis · university professor · faculty · syllabus · kinetics lab · advising |
| **Identity** | Dr. Clara Takahashi, Professor of Organic Chemistry &amp; Molecular Synthesis, Kōsei University, Department of Chemistry, Lab 4-12 (fictional — see §12) |

---

## 1 · The four planes of the hero

The hero is **not** a two-column split. It is a single stage, `perspective: 1500px`, with a **centred frosted-glass monolith** floating over four planes that each carry a real `translateZ` depth plus a pointer/scroll parallax multiplier. Four CSS custom properties (`--mx`, `--my`, `--rx`, `--ry`) are animated with a lerp on the scene; `--sy` (scroll) feeds each plane's own `--sp` factor.

| Plane | z (`--z`) | Parallax (`--d` / `--sp`) | What is on it | Implementation |
|---|---|---|---|---|
| **L1** | **−180 px** | −0.18 / +0.045 | A synthesis bench lined with glass condensers and stopcocks — the real lab | Pexels **32769363** (`&fm=jpg`, 1800 px), `object-fit: cover`, emerald wash, one rotated light sweep, `scale(1.19)` to cover the negative-Z shrink |
| **L2** | **−90 px** | −0.09 / +0.09 | Translucent aero bubbles + hexagonal **benzene lattice HUD** + a Y2K perspective floor grid | 2D canvas (20 drifting bubbles with specular highlights, 42 max with pointer-spawned micro-bubbles) + 14 `<use href="#benz">` benzene rings (hexagon + aromatic circle + atom nodes) + reticle/measurement marks |
| **L3** | **+40 px** | +0.04 / −0.05 | Chrome-bevel **`TAKAHASHI`** / **`· CHEM`** display type inside the frosted glass monolith | Michroma at `clamp(1.95rem, 6.2vw, 4.75rem)`, 9-stop chrome gradient clipped to text, coral dot, `backdrop-filter: blur(20px) saturate(1.35)`, glass gloss layer, 4-stat strip (12 modules · 4 lab benches · 42 papers · 9 researchers) |
| **L4** | **+145 px** | +0.145 / −0.16 | **Three clear borosilicate flasks** with the background *and* the clear glass interior removed | `rembg` (u2net) + backdrop-deviation alpha post-process → `assets/img/flask-cutout.webp` (777 × 870) → data URI in `assets/css/cutout.css`; `--sc: .905` cancels perspective growth so it floats in front of the monolith's right edge with a 7.5 s float animation and a drop shadow |

Pointer tilt: the scene rotates up to ±2.4° (X) / ±2.8° (Y); each plane offsets by `pointer × --d`. Scroll adds `scrollY × --sp`. `prefers-reduced-motion` removes every transform and stops the float animation.

Other hero details: bottom editorial bar (Spring slate, 3 section chips, booking CTA), `L4 · Borosilicate 250 mL` tag, skip link, fixed header with sound toggle.

---

## 2 · Page map

### `index.html` — The faculty

1. **Four-plane stage hero** (§1).
2. **00 · The chair** — manifesto, two paragraphs, portrait plate (Pexels 8392831) and four statistics (14 years at the bench · 42 papers · 9 researchers · 3 named routes).
3. **01 · UV versus ambient** — **Voronoi crack-seam compare**. Two identical layers of Pexels 10188001: the left layer is graded as a 365 nm UV lamp (dark room, violet-blue fluorescence, scanlines); the right is ambient daylight. The seam is a **nine-vertex Voronoi ridge polygon** whose kinks alternate either side of the cut; it clips the UV layer with `clip-path: polygon(…)` and strokes an SVG seam with a glow.
   - Drag anywhere on the frame (pointer capture), or focus the frame and use **← →** (±2, Shift ±10), **Home / End**, **PageUp / PageDown**; the range slider `#seamRange` is two-way synced; `aria-valuenow` / `aria-valuetext` update on every move.
   - Side panel compares the two runs: UV 78 % conversion / 92 % ee / t½ 9 min vs ambient 21 % / 41 % / 38 min.
4. **02 · Research threads** — three cards: `T-01` photoredox in flow (Pexels 25626516), `T-02` iron–nickel relay (Pexels 9243427), `T-03` spectroscopy (Pexels 7722923).
5. **03 · Publication &amp; course ledger** — a Mint Mist paper panel with **10 records**: **5 papers · 3 courses · 2 talks**. Filter chips (`All 10 / Papers 5 / Courses 3 / Talks 2`) update `#ledgerCount` (`n of 10 records`) in an `aria-live` region and close any open row that gets hidden. Each row's toggle expands a bench note with three fact tiles.

| Code | Record | Kind | Venue / slot |
|---|---|---|---|
| C-01 | CHEM 304 · Organic Synthesis II | Course | Spring 2027 · Tue/Thu 09:00 · Bench 4 |
| P-01 | Nine-minute photoredox amination in continuous flow | Paper | Nature Chemistry · 2026 · 18, 412–420 |
| P-02 | Iron–nickel relay for C(sp²)–N coupling in aqueous micelles | Paper | J. Am. Chem. Soc. · 2025 · 147, 18802–18810 |
| C-02 | CHEM 314 · Catalysis &amp; Flow Chemistry | Course | Autumn 2026 · Mon/Wed 14:00 · Bench 2 |
| P-03 | Total synthesis of the marinopyrrole core in seven steps | Paper | Angew. Chem. Int. Ed. · 2025 · 64, e202504128 |
| T-01 | The shortest route is green | Talk | Plenary · Japan Organic Synthesis Symposium · 2026 |
| P-04 | Solvent-free acetal hydrolysis in flow: a kinetics teaching case | Paper | J. Chem. Educ. · 2026 · 103, 1120–1127 |
| C-03 | CHEM 322 · Spectroscopy &amp; Structure | Course | Spring 2027 · Fri 10:00 · NMR suite |
| P-05 | A ligand-field map for low-spin iron photocatalysts | Paper | Chem. Sci. · 2024 · 15, 9912–9921 |
| T-02 | Flow photoredox for beginners | Talk | Workshop · Kōsei Open Lab · 2025 |

6. **04 · Next** — visit prep + booking CTA, plate 02 (Pexels 8540031).

### `syllabus.html` — Twelve modules that flip

- Index-first masthead (chrome page title, four counts, reagent ribbon using Pexels 38409888).
- Track filter: **All 12 · Organic synthesis 5 · Catalysis 4 · Spectroscopy 3**. `#moduleCount` reports `Showing n of 12 modules`; hidden cards are flipped back automatically and Escape turns every flipped card back.
- **12 holographic foil 3D flip protocol cards** (`.mod__btn` → `.mod__inner`, `rotateY(180deg)`, `backface-visibility: hidden`, 0.72 s ease). The front carries a hexagon watermark and a **conic-gradient foil pass** that follows the pointer through `--fx`, `--fy`, `--fo` (set on `pointermove`, faded on `pointerleave` / blur). The back is the protocol: contact hours, assessment split, techniques, bench, reading.

| Code | Module | Track | ECTS | Weeks |
|---|---|---|---|---|
| CHEM 304-01 | Retrosynthesis &amp; disconnection | Organic synthesis | 6 | 1–3 |
| CHEM 304-02 | Stereocontrol &amp; chiral pools | Organic synthesis | 6 | 4–5 |
| CHEM 304-03 | Cross-coupling: Pd, Ni, Fe | Organic synthesis | 6 | 6–7 |
| CHEM 304-04 | Pericyclic cascades | Organic synthesis | 4 | 8–9 |
| CHEM 304-05 | Total synthesis case studies | Organic synthesis | 6 | 10–11 |
| CHEM 314-01 | Homogeneous catalysis &amp; ligand design | Catalysis | 6 | 2–4 |
| CHEM 314-02 | Photoredox &amp; energy transfer | Catalysis | 6 | 5–6 |
| CHEM 314-03 | Organocatalysis &amp; enamine cycles | Catalysis | 4 | 7–8 |
| CHEM 314-04 | Flow &amp; continuous manufacturing | Catalysis | 6 | 9–10 |
| CHEM 322-01 | NMR: 1D, COSY, HMBC | Spectroscopy | 6 | 1–4 |
| CHEM 322-02 | IR, Raman &amp; UV–Vis | Spectroscopy | 4 | 5–7 |
| CHEM 322-03 | HRMS &amp; structure elucidation | Spectroscopy | 4 | 8–11 |

- Below the grid: a Mint Mist **“How a module runs”** band (Lecture 2 × 50 min · Bench block 4 h · Tutorial 50 min · NMR clinic Fri 10:00).

### `kinetics-lab.html` — The Arrhenius bench

- **Controls**: pH `0–14` (step 0.1), temperature `250–360 K` (step 1), catalyst concentration `0–10 mM` (step 0.1) — styled glass range inputs with live outputs.
- **Model** (printed in the UI; `window.KineticsBench.compute()`):

  ```
  Ea_eff = max(38, Ea0 − 4.2 · c)        (kJ/mol)
  A_eff  = A0 · (1 + c)
  k_arr  = A_eff · exp(−Ea_eff · 1000 / (R · T))       R = 8.314462618
  f(pH)  = exp[ −(pH − pH_opt)² / (2 · w²) ]
  k_obs  = k_arr · f(pH)        t½ = ln2 / k        X(3 min) = 1 − exp(−k · 180)
  ```

- **Three procedure presets** retune `Ea0`, `A0`, `pH_opt`, `w` and load their real numbers:

  | Preset | Ea0 | A0 | pH optimum / width | Defaults | k at defaults |
  |---|---|---|---|---|---|
  | Acetal hydrolysis | 84 kJ/mol | 2.4 × 10¹⁰ | 4.5 ± 1.4 | pH 4.5 · 298 K · 2.0 mM | 4.04 × 10⁻³ s⁻¹ |
  | Diels–Alder dimerisation | 102 kJ/mol | 6.0 × 10¹¹ | 7.0 ± 3.0 | pH 7.0 · 338 K · 0 mM | ~1.0 × 10⁻⁴ s⁻¹ |
  | Photoredox amination | 62 kJ/mol | 3.0 × 10⁵ | 8.5 ± 2.2 | pH 8.5 · 313 K · 4.0 mM | 4.3 × 10⁻² s⁻¹ |

  Touching a slider deactivates the preset chip (no fake active state); clicking a preset restores it.
- **Arrhenius canvas** (DPR-aware, redrawn on every input and resize): log₁₀ k vs 250–360 K, decade grid, solid teal curve for the current loading, dashed coral curve for 0 mM, filled area, glowing ring + dashed drop line + label at the current temperature.
- **pH bell canvas**: f(pH) over 0–14 with optimum guide and the current pH marker.
- **Six read-outs**: `k` (s⁻¹, scientific notation with true superscripts), half-life (auto ms/s/min/h/d/yr), conversion at 3 min (%), Ea effective, pH factor, rate vs no catalyst (×).
- **Four lamp presets** relight the specimen photo (Pexels 9243427) with CSS filters + tint overlays: **Daylight 5600 K**, **UV lamp 365 nm**, **Tungsten 3200 K**, **Sodium vapour 589 nm**. Each updates `#specimen[data-light]`, the pill `#lampOut` and `aria-pressed`.
- **Copy the run sheet** puts a six-line plain-text summary on the clipboard (async clipboard with a `textarea` + `execCommand` fallback) and reports status; the same text is available from `window.KineticsBench.buildSheet()`.
- Three bench notes (pH bell, catalyst ceiling, third-minute quench) and a closing mint band.

### `advising.html` — Slot board, booking dialog, FAQ

- **Slot board** (Mint Mist paper band): 3 weeks × 2 days (Tue/Thu) × 3 times (14:00, 15:00, 16:00) = **18 slots — 12 open, 6 full** (disabled, line-through). Clicking an open slot opens the dialog with date + time prefilled.
- **Rotation cards**: Rotation I (11 Jan – 5 Feb), II (15 Feb – 12 Mar), III (22 Mar – 16 Apr); each opens the dialog with topic = rotation and a note prefix.
- **Before you come** — three preparation steps + portrait plate (Pexels 6208726).
- **Booking `<dialog>`** (`showModal()`; closes on ×, Cancel, Escape, or backdrop click; body scroll lock; focus restored to the trigger):
  - fields: date, time (14:00 / 15:00 / 16:00), name, email, topic, optional note, consent checkbox;
  - **date validation** (all errors collected and listed in `#bookError[role=alert]`, invalid fields get `aria-invalid="true"`):
    1. date required;
    2. **at least 2 days** from today;
    3. **within 12 weeks** (84 days);
    4. **Tuesday or Thursday only**;
    5. blocked closures **24 Dec 2026 – 3 Jan 2027** (winter closure) and **8–12 Feb 2027** (reading week);
    6. time must be one of 14:00 / 15:00 / 16:00, and the slot must not be one of the 6 full board slots or already requested this session;
    7. name ≥ 2 characters, valid email, topic valid, consent ticked.
  - success shows a confirmation panel with reference **`CT-YYMMDD-HH`** (e.g. `CT-270112-14`), the full summary line, marks the board slot **Requested ✓**, appends to the session **“Your requests this session”** list, and offers **Book another slot** (full reset).
  - `advising.html#book` (the header CTA target) opens the dialog automatically on arrival.
- **FAQ accordion** (7 items, single-open): prerequisites, rotations, reference letters, group size, chemistry minor, assessment split, missed lab bench.

---

## 3 · Palette, type and surfaces

Exact hex values — nothing defaults to pure black or warm cream:

| Role | Token | Hex | Share |
|---|---|---|---|
| Ground | `--bg` | `#041E1A` Deep Lab Emerald | 60 % |
| Raised ground | `--bg-1` … `--bg-4` | `#062822` `#08342C` `#0B4339` `#0E5347` | — |
| Light surface / text | `--mint` | `#ECFDF5` Mint Mist | 30 % |
| Mint tint | `--mint-2` | `#C7EFE2` | — |
| Primary accent | `--teal` / `--teal-b` | `#14B8A6` / `#5EEAD4` | 10 % |
| Secondary accent | `--coral` / `--coral-b` | `#FB7185` / `#FDA4AF` | — |
| Ink on mint | `--ink` | `#04201C` | — |
| Secondary ink on mint | — | `#1F4A41` · `#3F6F64` · `#0F766E` | — |

- **Type**: Michroma 400 (display, wide techno Y2K caps, chrome gradients clipped to text), Sora 400–700 variable (body; weights 400–700), DM Mono 400/500 (labels, data, HUD). All WOFF2 files are inlined as base64 `data:` URIs in `assets/fonts.css` and the raw files sit in `assets/fonts/` for reference. **Zero runtime font requests.**
- **Surfaces**: three recurring materials — (1) frosted emerald glass (`rgba` gradient + `backdrop-filter: blur + saturate` + 1 px inner top highlight), (2) Mint Mist paper panels (soft mint gradient, 34 px rule lines, ink text) used for the ledger, the rhythm band, the slot board and the closing bands, (3) glossy gel pill buttons (multi-stop gradient + inset specular highlight + teal/coral glow; `--ink` variant for use on mint).
- **Icons**: inline SVG only — benzene brand mark, arrows, copy glyph, check mark, close cross.

---

## 4 · Component inventory

| Component | Where | Count / notes |
|---|---|---|
| Pages | all | **4** (`index`, `syllabus`, `kinetics-lab`, `advising`) |
| Shared CSS / JS modules | `assets/` | `fonts.css`, `cutout.css`, `base.css`, `home.css`, `syllabus.css`, `lab.css`, `advising.css`; `site.js`, `home.js`, `syllabus.js`, `lab.js`, `advising.js` |
| Hero depth planes | index | **4** at −180 / −90 / +40 / +145 px |
| Aero bubbles | index L2 canvas | 20 seeded, up to 42 with pointer-spawn |
| Benzene rings in HUD | index L2 SVG | **14** `<use>` instances + reticles + orbit circles |
| Voronoi seam vertices | index compare | **9** alternating-ridge vertices, pointer + keyboard + range |
| Ledger records | index | **10** (5 papers, 3 courses, 2 talks) with 4 filter chips and 10 expandable notes |
| Research thread cards | index | 3 |
| Syllabus modules | syllabus | **12** across 3 tracks; 3D flip + foil pointer pass + 4 filters |
| Range sliders | kinetics lab | 3 (pH, temperature, catalyst) + 3 procedure presets |
| Canvas plots | kinetics lab | 2 (Arrhenius 64-sample curve, pH bell 84-sample curve) |
| Read-outs | kinetics lab | **6** live values |
| Lamp presets | kinetics lab | **4** (day / UV / tungsten / sodium) |
| Bench notes | kinetics lab | 3 |
| Board slots | advising | **18** (12 open, 6 full) + **3** rotation cards |
| Booking dialog | advising | `<dialog>` with 7 fields, 5 rule families, confirmation + reference + session list |
| FAQ items | advising | **7** (single-open accordion) |
| Header + drawer | all pages | 4 nav links, drawer with sound toggle, focus trap, Escape, resize close |
| Opt-in Web Audio | all pages | glass clink (4 inharmonic partials + noise tick) + fume-hood hum (brown noise + 55/110 Hz + 0.11 Hz LFO) |
| Images | all | 12 `<img>` elements, 11 unique remote Pexels URLs, all `&fm=jpg`; 1 local WebP cut-out via CSS |

### Keyboard &amp; accessibility

Skip link, landmarks (`header`, `nav`, `main`, `footer`), `aria-current="page"`, focus-visible outlines, drawer as a labelled modal with Tab trap, compare frame as `role="slider"` with arrow/Home/End/Page keys, filter buttons with `aria-pressed` + live counts, flip cards as buttons with `aria-expanded`, FAQ buttons with `aria-expanded` + hidden panels, native `<dialog>` focus management, reduced-motion media query removing all transforms/animations and revealing content statically.

---

## 5 · The rembg cut-out pipeline (clean inner transparency)

The L4 foreground is a real photograph (Pexels **7722539**, Tara Winstead — three clear Erlenmeyer flasks on a two-tone green/white set). The pipeline, reproducible from `takahashi-work/make_cutout2.py` and `takahashi-work/embed_cutout.py`:

1. Resize the source to 1800 × 1200; run `rembg` with the **u2net** session (`post_process_mask=True`) to get the silhouette mask; soften it with a 1 px Gaussian.
2. **Estimate the backdrop per row**: for every image row, the median colour of all pixels *outside* the mask (smoothed over 15 rows) — this captures the green wall above the horizon and the white table below it.
3. **Backdrop-deviation alpha**: `dist = ‖pixel − backdrop(row)‖`; `alpha = smoothstep(0.035 → 0.255, dist) × mask`. Where the clear glass lets the backdrop through, the pixel matches the backdrop → **alpha → 0 (true inner transparency)**; where glass refracts darker or speculars brighter, alpha rises.
4. **Highlight term**: add `alpha = max(alpha, 0.95 × smoothstep(0.86 → 1.0, luminance) × mask)` so rims, white reflections and the printed “250 mL APPROX” label stay crisp.
5. **Mint-white grade**: desaturate 55 % toward luminance × mint `(0.88, 1.00, 0.95)`, lift highlights toward near-white.
6. Trim to alpha bounds (777 × 870), save WebP with alpha at q84 (164 KB), inline as a data URI in `assets/css/cutout.css` (class `.cut--flask`, `background-size: contain`).

The result on the emerald stage: the checkerboard / lab photo behind shows straight through every flask body, with clean glass highlights and printed graduations.

---

## 6 · Verification

Every page was exercised by an automated headless-Chromium harness (`takahashi-verify/verify.mjs`, Playwright `chromium-headless-shell`) **locally and live on the final sandbox** at three viewports:

| Viewport | Size | Pages | Live result |
|---|---|---|---|
| Desktop | 1440 × 900 | 4 | index 34/34 · syllabus 19/19 · kinetics-lab 27/27 · advising 31/31 |
| Mobile | 390 × 844 | 4 | index 33/33 · syllabus 23/23 · kinetics-lab 32/32 · advising 36/36 |
| Landscape | 844 × 390 | 4 | index 33/33 · syllabus 23/23 · kinetics-lab 32/32 · advising 36/36 |

**Live run on https://k89nh6.csb.app/ — 12 page×viewport combinations, 359 checks, 0 failures.**

What the harness checks on every combination:
- **0 px horizontal overflow** (`scrollWidth ≤ clientWidth`) and **all images loaded** (`complete && naturalWidth > 0`): index 8/8, syllabus 1/1, kinetics-lab 1/1, advising 2/2.
- **0 application console/page errors**. The only messages filtered are CodeSandbox's own preview-host noise (anti-phishing `/api/v1/sandboxes/{id}/phishing` 400/CORS messages and, in headless without an audio device, the `AudioContext … audio device` notice) — never app exceptions.
- Drawer opens, has 4 links, sound toggle flips on/off, **Escape closes and returns focus to the burger**, body unlocks.
- Hero: title text; L1/L2/L3/L4 computed `--z` values (`-180px`, `-90px`, `40px`, `145px`); cut-out `data:image/webp` background with `contain`; 14 benzene `<use>` nodes; bubble canvas painted; pointer tilt changes scene custom properties; glass monolith `backdrop-filter: blur`.
- Compare: initial seam 50; `clip-path: polygon(0% 0%, …)` with a 9-vertex path; ArrowLeft 48; Shift+ArrowRight 58; Home 0; End 100; pointer drag lands inside 62–78; range → 80 syncs seam, output, `aria-valuenow`, input value.
- Ledger: totals 10/5/3/2; filters give 5 / 3 / 2 records; row expands and collapses; filtering closes a hidden open row.
- Syllabus: 12 cards 5/4/3; each filter shows the right count and hides the right cards; a card flips (class, `aria-expanded`, computed 3D transform, `backface-visibility: hidden`) and its back shows the protocol; foil vars update on pointer; Escape flips back; filter closes a flipped card; catalytic card shows its own protocol.
- Kinetics lab: initial read-outs (Ea 75.6, pH factor 1.00, k in 10⁻³, conversion 51.7 %); both canvases sized and painted; temperature/pH/catalyst sliders update the right read-outs and chart note; catalyst 0 → Ea 84.0, relative rate 1.00; catalyst 10 → Ea 42.0, > 100,000×; Diels–Alder preset (pH 7, 338 K, 0 mM, relative rate 1.00); Photoredox preset (pH 8.5, 313 K, 4 mM, Ea 45.2, formula updated); acetal restored; all 4 lamps switch image filter, pill text, `aria-pressed` and single active state; **copy run sheet** writes the full six-line sheet to the clipboard and updates status; model maths (Ea 75.6, rel 89.0, Ea floor 38).
- Advising: 12 open slots, 6 disabled full, 3 weeks, 3 rotation cards, 7 FAQs; accordion single-open; slot opens dialog prefilled at 2027-01-12 14:00 and fits the viewport; rejects tomorrow, past date, >12 weeks, Monday, winter closure, reading week, full board slot, short name, bad email, missing consent (each with the right message + `aria-invalid`); valid submit hides the form, shows `CT-270112-14` + summary, marks the slot “Requested ✓”, updates the session list; **Book another** resets; rebooking the same slot is blocked; Escape closes and unlocks; `#openBook` opens empty; backdrop click closes; rotation card prefills topic + note.

Visual captures (live, 1440 × 900, CodeSandbox's host "Open Sandbox" iframe removed for the capture only):
- `downloads/dr-takahashi-chem-aero-live.png` — live home hero.
- `downloads/dr-takahashi-chem-aero-syllabus.png` — live syllabus catalogue with the first card flipped to its protocol.
- Extra QA shots in `takahashi-verify/shots/`.

Regression commands (from the workspace root):

```sh
# local (takahashi-verify/serve.mjs on 127.0.0.1:4331)
./takahashi-verify/verify-one.sh index.html desktop      # or syllabus.html / kinetics-lab.html / advising.html × desktop|mobile|landscape
# live
cd takahashi-verify && ./verify-live-one.sh index.html desktop
```

No zip archive was produced for this template, per the brief.

---

## 7 · File tree

```
templates/dr-takahashi-chem-aero/
├── index.html                 four-plane hero · Voronoi compare · threads · ledger · visit
├── syllabus.html              masthead · filter · 12 foil flip cards · rhythm band
├── kinetics-lab.html          controls · Arrhenius canvas · read-outs · pH bell · lamp presets · run sheet
├── advising.html              slot board · rotations · visit prep · FAQ · <dialog> booking form
├── sandbox.config.json        {"template":"static"}
├── README.md                  this file
└── assets/
    ├── fonts.css              Michroma + Sora + DM Mono as base64 WOFF2 data URIs
    ├── fonts/                 michroma-400.woff2 · sora-var.woff2 · dm-mono-400.woff2 · dm-mono-500.woff2
    ├── css/
    │   ├── base.css           tokens, header, drawer, buttons, footer, subpage masthead, chips, mint paper band
    │   ├── cutout.css         L4 flask cut-out as a WebP data URI
    │   ├── home.css           stage + planes, monolith, compare, threads, ledger, closing
    │   ├── syllabus.css       filter bar, 3D foil cards, rhythm band
    │   ├── lab.css            controls, charts, read-outs, specimen + lamp filters
    │   └── advising.css       slot board, rotations, visit, FAQ, booking dialog
    ├── js/
    │   ├── site.js            header state, drawer, Web Audio (clink + fume-hood hum), reveal
    │   ├── home.js            plane parallax, bubble canvas, Voronoi seam, ledger
    │   ├── syllabus.js        track filter, card flip, foil pointer tracking
    │   ├── lab.js             Arrhenius + pH model & canvases, presets, lamps, run sheet
    │   └── advising.js        slot board prefill, validation, confirmation, session list, FAQ
    └── img/
        └── flask-cutout.webp  reference copy of the cut-out (also inlined in cutout.css)
```

### Deploying again (CodeSandbox Define API, text-only)

`takahashi-verify/deploy.py` posts every text file (`.html`, `.css`, `.js`, `.json`) to `https://codesandbox.io/api/v1/sandboxes/define?json=1` and writes `.cache/csb-dr-takahashi.json`. CodeSandbox sandboxes are create-only without an account: **every edit produces a new sandbox id** and the old URL stays live, so always share the newest id. Keep `sandbox.config.json` = `{"template":"static"}` and never upload `package.json` — otherwise CodeSandbox serves HTML fallbacks for CSS. Raster assets are inlined as data URIs (`fonts.css`, `cutout.css`); photographs stay remote Pexels URLs pinned with `&fm=jpg` so Chromium receives JPEG, never AVIF.

---

## 8 · Five-minute remix guide for other science / medical teachers

1. **Rename the persona** — search-and-replace `Takahashi` → your name, `Clara` → first name, `Kōsei University` → your institution, `Lab 4-12` / `Kōsei Hall` → your room, `CHEM 304` / `314` / `322` → your course codes (they appear in all four HTML files and `README.md`). Update the `<title>`/`<meta name="description">` and the two-letter favicon monogram if you want.
2. **Retune the palette** — edit the tokens at the top of `assets/css/base.css`: `--bg` (60 % dark ground), `--mint` / `--mint-2` (30 % light), `--teal` / `--coral` (10 % accents), plus `--ink`. All gradients in `home.css` / `syllabus.css` / `lab.css` / `advising.css` reference tokens or nearby rgba values, so a find-and-replace of the hex family (`#041E1A`, `#062822`, `#08342C`, `#0B4339`, `#0E5347`, `#14B8A6`, `#5EEAD4`, `#FB7185`, `#ECFDF5`, `#C7EFE2`) is enough for a lab-blue, violet or crimson variant.
3. **Swap photography** — replace each `https://images.pexels.com/photos/<id>/…` URL in the four HTML files; keep `&fm=jpg` and pick Pexels/Unsplash licence-free photos. For a new foreground cut-out, edit `takahashi-work/make_cutout2.py` (change the source id and output name), run it, then run `takahashi-work/embed_cutout.py`. Every photo needs a matching `width`/`height` and descriptive `alt`.
4. **Rewrite the syllabus** — in `syllabus.html` each module is one `<article class="mod" data-track="organic|catalysis|spectroscopy">` with front + back spans; edit the `aria-label`, title, meta, five protocol rows, and update the counts in the four filter chips and the `aria-live` text stays automatic. Re-label the three track chips to your own tracks (they come from `data-track` values only — no JS change needed if you rename classes accordingly in `syllabus.js`).
5. **Retune the bench** — in `assets/js/lab.js` edit the `PRESETS` object (`ea0`, `A0`, `phOpt`, `phW`, default `pH`/`T`/`cat`, `note`) and optionally the model constants (4.2 kJ/mol per mM, 38 kJ/mol floor, 3-minute quench in `compute()`). The pH formula text updates itself from the preset. Lamp presets live in `LIGHTS` + the `[data-light="…"]` filter blocks in `lab.css`.
6. **Configure office hours** — in `advising.html` edit the slot buttons' `data-date` / `data-time` / `data-label` (full buttons carry no data attributes) and the matching full-slot keys in `advising.js` (`booked` Set). Update `CLOSURES` with your term dates, and the 12-week / 2-day rules in `validate()` if your institution differs.
7. **Test &amp; deploy** — serve the folder (`python3 -m http.server` or `takahashi-verify/serve.mjs`), click every control at 1440×900, 390×844 and 844×390, then run `python3 takahashi-verify/deploy.py` and share the new `https://<id>.csb.app/` link.

**Do not** add `package.json`, a bundler, analytics or an external font `<link>`; the template is deliberately dependency-free and text-only.

---

## 9 · Keyword &amp; typo-alias index (for site search)

Dense, typo-tolerant terms so a site-wide search finds this template even when the query is misspelt or vague.

```
professor · teacher · chemistry professor · chemistry teacher · organic chemistry professor · organic chemistry teacher · molecular synthesis ·
university professor · faculty · faculty website · academic · academic portfolio · academic website · educator · lecturer · scientist ·
researcher · principal investigator · PI · research group · lab website · chemistry lab · teaching lab · course hub · course website ·
course site · class website · university course · syllabus · syllabus template · modules · curriculum · lesson modules · lab modules ·
spectroscopy · NMR · HRMS · IR · Raman · UV-Vis · catalysis · photocatalysis · photoredox · organocatalysis · cross-coupling ·
Arrhenius · kinetics · rate constant · half-life · pH · temperature · catalyst concentration · reaction rate · bell curve · activation energy ·
lab rotation · office hours · advising · student advising · FAQ · booking form · appointment booking · office-hours booking ·
publication ledger · papers · publications · research threads · total synthesis · flow chemistry · green chemistry ·
frutiger aero · y2k · Y2K aero · year 2000 web · 2000s · 2003 · 2004 · 2005 · 2006 · 2007 · 2008 · 2009 · web 2.0 · aqua · glossy glass ·
glassmorphism · frosted glass · liquid glass · chrome type · chrome bevel · aerogel · bubbles · benzene ring · hexagonal lattice · HUD ·
real photography · pexels · parallax · 3D depth · four planes · cut-out · transparent flask · beaker · Erlenmeyer flask · glassware ·
emerald · mint · teal · coral · dark green · science template · STEM · medical · clinic · doctor · teacher template ·
template · templete · templet · templatee · templat · portofolio · portfolo · portfoli · portfolio · resume · cv · personal website · personal site ·
static html · html css js · vanilla js · no framework · codesandbox · csb · 4 page template · four page site
```

### Common misspellings &amp; query variants (search aliases)

```
chemestry · chemistry · chemisty · chemstry · chemestry professor · chemestry teacher · chemistry proffesor · chemistry profesor ·
chemistry proffesor website · organic chemestry · molecular syntesis · synthesis template · prof · proff · prof. takahashi · Dr Takahashi ·
Dr. Clara Takahashi · Clara Takahashi · Takahashi chemistry · Takahashi chem ·
proffesor · profesor · proffesor website · teacher website · techer · teacer · lecturer website ·
syllibus · sylabus · sylabbus · silybus · syllbus · syllabus templete · course sylabus ·
universty · universety · university teacher · universtiy professor ·
arrhenius · arhenius · arrhenious · arhenius equation · arrhenius curve · kinetics lab · kinetiks · kinetic lab · rate law ·
catalisis · catalysis · catalisys · catalasis · photocatalisis · photoredox flow · green catalysis ·
spectroscopey · spectrocopy · spectroskopy · NMR spectroscopy · nMR · HRMS · mass spec ·
frutigar aero · frutiger aeroo · frutiger arrow · frutiger · aero template · y2k aero template · y2k chemistry template · Y2K professor ·
y2k teacher template · y2k doctors template · y2k clinic template · y2k lab template · y2k university template ·
templete · templet · templayte · portofolio · portfolo · portfoli · portfoliyo · portfolio website · personal portofolio ·
chedistry · chemisrty · chemisry · chemmistry · chemistryy · biochem · bio chemistry · synthesis · synthesys ·
lab rotation · lab rotaion · office hour · office houres · advising · advizing · book a slot · booking · apointment · appointment ·
"chemistry professor template" · "chemistry teacher website" · "organic chemistry syllabus template" · "y2k frutiger aero template" ·
"professor portfolio template" · "science teacher portfolio" · "university course hub template" · "kinetics lab interactive" ·
"arrhenius curve interactive" · "4 page chemistry template" · "four page professor site" · "chemistry 4 page template"
```

**Questions a searcher might type → where the answer lives**

| Query | Answer in the template |
|---|---|
| “Who is the chemistry professor in this template?” | Dr. Clara Takahashi, Professor of Organic Chemistry &amp; Molecular Synthesis, Kōsei University — `index.html` hero + §00 |
| “How many modules are in the syllabus?” | 12 modules across Organic synthesis (5), Catalysis (4) and Spectroscopy (3) — `syllabus.html` |
| “What is the kinetics lab?” | Interactive Arrhenius bench with pH / temperature / catalyst sliders, 3 procedure presets, 4 lamp presets — `kinetics-lab.html` |
| “How do I book office hours?” | Slot board + booking dialog with date rules and `CT-YYMMDD-HH` reference — `advising.html` |
| “Is there a contact / email form?” | The booking form is local-only (nothing is sent); the desk email style is `you@kosei-u.example` |
| “Is there a Y2K / Frutiger Aero version?” | Yes — this entire template is Y2K / Frutiger Aero (glass, bubbles, chrome type, benzene lattice) |
| “Where are the publications?” | The 10-record publication &amp; course ledger on `index.html` |
| “Can I use this for a medical / clinic teacher?” | Yes — see the remix guide §8; swap the palette and photos, rename modules |
| “What tech stack?” | Static HTML + CSS + vanilla ES modules, no build, no dependencies, 0.59 MB text payload |

---

## 10 · Photo credits (Pexels, licence-free)

| Pexels ID | Photographer | Used for |
|---|---|---|
| 32769363 | Kleison Leopoldino | L1 hero — synthesis bench with glass condensers |
| 7722539 | Tara Winstead | L4 cut-out source — three clear Erlenmeyer flasks (`rembg` + transparency post-process) |
| 10188001 | Ron Lach | Voronoi UV/ambient compare — flask and test-tube rack |
| 8392831 | Anna Tarazevich | Portrait plate 01 — chemist pipetting |
| 25626516 | Google DeepMind | Research thread T-01 — molecular model graphic |
| 9243427 | Mikhail Nilov | Research thread T-02 + kinetics specimen — hands holding green test tubes |
| 7722923 | Tara Winstead | Research thread T-03 — ball-and-stick model and pipette on bench |
| 8540031 | Kaboompics | Closing plate 02 — pipetting orange reagent into a rack |
| 38409888 | Jahra Tasfia Reza | Syllabus ribbon — rack of test tubes with reagents |
| 39190912 | Vitaly Gariev | Advising ribbon — two students writing equations on a chalkboard |
| 6208726 | cottonbro studio | Advising visit plate 06 — two students at a lab bench |

All remote URLs are pinned with `&fm=jpg`. Fonts: **Michroma**, **Sora** and **DM Mono** are self-hosted under the SIL Open Font License 1.1.

## 11 · Design notes &amp; intent

- **Era + profession pairing**: Y2K / Frutiger Aero (2003–2009) × university organic-chemistry professor. The glass, bubbles and chrome speak the era; the lab photo, flask cut-out, real spectra-style data and accurate bench language keep it credible for a working scientist.
- **No two-column hero**: the hero is a centred floating glass monolith over a 4-plane depth stage; every subpage opens with an index-first masthead + photo ribbon instead of a split.
- **Every control is real**: 4 filters, 12 flips, 3 sliders, 3 procedure presets, 4 lamps, 6 read-outs, 2 canvases, clipboard copy, 18 board slots, 3 rotation triggers, 7 FAQs, a full validation matrix and a confirmation state — nothing is decorative.

## 12 · Fictional notice

Dr. Clara Takahashi, Kōsei University, the Synthesis &amp; Catalysis group, Kōsei Hall, the publications, course numbers and citation details are **fictional**, written as illustrative template content. Pexels photographs are licence-free stock used as placeholder imagery; the people shown are not the fictional persona. Replace names, photos and citations before publishing for a real person.
