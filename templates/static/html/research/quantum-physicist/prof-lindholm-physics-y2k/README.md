# Prof. Henrik Lindholm — QED · Y2K / Cyber-2000 Quantum Physics &amp; Optics Lecturer

A four-page static site for a fictional university physics and optics lecturer, built in the
**Y2K / Cyber-2000** design language: an oversized chrome top-band wordmark over a **4-plane
real-photo 3D depth stage**, a `rembg` cut-out of a brass Petzval lens, a Voronoi crack-seam
laser-vs-white-light compare, holographic-foil flip syllabus cards, a working double-slit and
wave-packet simulator, and a thesis-advising booking dialog with real date validation.

| | |
|---|---|
| **Live site** | https://3ydc56.csb.app/ |
| **Editor** | https://codesandbox.io/s/3ydc56 |
| **Template folder** | `templates/prof-lindholm-physics-y2k/` |
| **Pages** | `index.html` · `lectures.html` · `wave-lab.html` · `office-hours.html` |
| **Stack** | Hand-written HTML, CSS and vanilla ES modules. No framework, no build step, no dependency, no CDN request. `sandbox.config.json` = `{"template":"static"}`. |
| **Type** | Self-hosted WOFF2 as data URIs — Orbitron (display), Schibsted Grotesk (body), JetBrains Mono (HUD / ledger). Three variable faces, 121 kB total, zero Google Fonts call. |
| **Photography** | 7 Pexels photographs, free licence, served from `images.pexels.com` and pinned with `&fm=jpg` so Chrome gets a JPEG, never an AVIF. |
| **Cut-out** | `assets/img/brass-lens.webp` — an antique brass Petzval lens (Pexels 12458073), background removed locally with `rembg` (`isnet-general-use`), 480 × 820, 44 kB transparent WebP. Inlined as a data URI on `csb.app` by the deploy script. |
| **Theme** | Y2K / Cyber-2000 · university physics · optics · quantum · academic · professor portfolio &amp; course hub |
| **Identity** | Prof. Henrik Lindholm, Chair of Applied Optics, Nordhavn University · Dept. of Quantum Optics &amp; Photonics · Room C-412 · Lab C4, Bench 07 (fictional) |
| **Hero architecture** | **Oversized Top-Band Wordmark** (`LINDHOLM · QED`) over a **4-plane real-photo 3D depth stage** — no two-column split anywhere |
| **Palette** | Deep Cobalt `#071022` (60%) · Ice Lab `#F1F5F9` (30%) · Electric Cyan `#22D3EE` + Amber `#F59E0B` (10%) |
| **Era note** | Era-hopping wave build (2026-12-15 direction) — period design language paired with a different profession. Not a seasonal theme. |

---

## 1. What this template is

A complete academic hub for a working lecturer, not a one-page poster. Every page does a job a
student would actually use:

- **Hub (`index.html`)** — the 4-plane hero, a drivable laser-vs-white-light prism compare, the
  Spring 2027 semester ledger with expandable rows, three teaching rules, and a full-bleed
  professor portrait with a teaching record.
- **Lecture atlas (`lectures.html`)** — 12 modules across three tracks (Physics · Optics ·
  Quantum), a live filter with counts, and 12 holographic-foil 3D flip cards that turn over to
  show the syllabus, assessment weighting and set text.
- **Wave lab (`wave-lab.html`)** — a canvas double-slit interference bench and a single-photon
  wave-packet mode: slit spacing `d` (µm), wavelength `λ` (nm), screen distance `L` (m), four
  lab-light presets (He–Ne 632.8, Sodium D 589.0, Argon-ion 488.0, He–Cd 441.6 nm), live Δy / θ₁ /
  fringe-count / path-difference readouts, pause/resume, reset, and a "Fire 200 photons" button
  that builds the fringes one detection at a time.
- **Office hours (`office-hours.html`)** — a five-day timetable with today highlighted, TA bench
  sessions, a thesis-advising `<dialog>` with weekday / past-date / horizon / holiday-blackout
  validation and a reference code, and eight FAQ answers.

Total: **4 pages, 12 modules, 13 ledger rows, 5 day columns, 11 timetable blocks, 1 simulator
with 2 modes and 7 live readouts, 1 modal, 8 FAQs, 0 dead controls.**

### Page map

| Page | File | Sections |
|---|---|---|
| Hub | `index.html` | Hero (top-band wordmark + 4-plane stage) → instrument ribbon → Field test 01 compare (`#compare`) → Spring 2027 ledger (`#ledger`, Ice band) → three bench rules → About (`#about`) → CTA |
| Lectures | `lectures.html` | Page hero → filter bar + 12 flip cards (`#atlas`) → chalkboard photo strip → term structure (`#term`, Ice band) → CTA |
| Wave lab | `wave-lab.html` | Page hero → `WAVE_LAB.EXE` simulator (`#lab`) → oscilloscope photo strip → bench notes (`#read`, Ice band) → CTA |
| Office hours | `office-hours.html` | Page hero → `HOURS.EXE` week board (`#timetable`, Ice band) → advising section (`#booking`) + `<dialog>` → advising photo strip → FAQ (`#faq`) → CTA |

---

## 2. The 4-plane hero stage (`index.html`)

One CSS `perspective: 1800px` stage. The four planes sit in the same grid cell
(`grid-area: 1 / 1`) inside a `transform-style: preserve-3d` container; pointer movement feeds
`--px / --py` (−0.5…+0.5, lerped in `home.js`) and scroll feeds `--sp` (0…1). Every plane reads
those variables and multiplies them by its own factor, and the whole stage tilts
`rotateX(var(--py) × −2.2°) rotateY(var(--px) × 2.8°)`.

| Plane | Z depth | Content | Technique | Motion |
|---|---|---|---|---|
| **L1 — Backdrop photograph** | `−180px` | Pexels 8533133 (green-lit lab bench with lamp and microscope), `w=1920&fm=jpg`, `object-position: 54% 46%` | `scale(1.24)`; `filter: hue-rotate(58deg) saturate(.92) brightness(.58) contrast(1.08)` pulls the green lamp lab to cobalt/cyan; `.hero__grade` adds a cobalt top/bottom gradient plus a cyan and an amber radial lift | `translate3d(px·−20, py·−12 + sp·−70)` |
| **L2 — Wave-interference canvas + oscilloscope HUD** | `−90px` | `<canvas>` (1/4 res, 2-source interference field `I = cos²(kΔr − phase)`, cyan base shading to amber-white at the crests), CSS oscilloscope grid (92 / 23 px double grid) and an SVG dual-trace oscilloscope line (cyan CH1, dashed amber CH2) | Canvas repainted at ~11 fps only while visible (`IntersectionObserver`); `mix-blend-mode: screen`; grid masked top and bottom | `translate3d(px·26, py·14 + sp·30)` |
| **L3 — Chrome wordmark + editorial bar** | `+40px` | Oversized top-band `LINDHOLM · QED` (Orbitron 900, `clamp(2.4rem, 9.6vw, 9.4rem)`, `.hero__mark-a/b` filled with a 5-stop chrome gradient via `background-clip: text`, cyan dot and amber-tinted QED glow), eyebrow, compact Bench 07 HUD (λ 632.8 nm · d 42 µm · L 2.40 m · Δy 36.2 µm, our addition), bottom editorial bar (name/role, deck, two gel CTAs) | `scale(.977)`; links get `pointer-events: auto` while the plane itself lets clicks pass | `translate3d(px·8, py·5 + sp·−18)` |
| **L4 — Brass Petzval lens cut-out** | `+145px` | `assets/img/brass-lens.webp` (480 × 820, `rembg` isnet-general-use, 44 kB) — real Pexels 12458073, warm brass kept as the amber accent | `rotate(calc(−6deg + px·5deg))`; 9 s float loop; ellipse contact shadow with breathing scale; two-layer drop shadow (ambient + amber rim) | `translate3d(px·−32, py·−18 + sp·90)` |

**Parallax model.** `home.js` lerps pointer targets (`px += (tx − px) × 0.12`) in a single rAF
loop; scroll progress is clamped to `scrollY / hero.offsetHeight`. On ≤900 px the grid collapses
to a flow layout (wordmark stacks `LINDHOLM` / `· QED`, lens moves to mid-right, HUD is hidden);
on short landscape (`≤520 px` tall) the hero compacts to fit 844 × 390 without scrolling.
`prefers-reduced-motion` removes every transform, the canvas animation and the float loop.

---

## 3. Field test 01 — Voronoi crack-seam compare (`index.html #compare`)

Two real Pexels photographs in one frame: white light dispersing through a glass prism
(3845162) as the base layer, coherent red/green laser beams (29746584) as the clipped top layer.
A deterministic pseudo-random generator (LCG, seed `20270111`) lays **13 jagged seam vertices**;
`paint()` builds:

- the laser layer's `clip-path: polygon()` from the seam rightwards,
- an SVG crack mesh — triangular shard edges on both sides of the seam, three off-shoot cracks,
  a 6 px cyan halo + 1.6 px `#E6FDFF` core polyline, and amber glint dots,
- the readout (`white 48% / seam 52% / laser 52%`) and the native range input.

Drag anywhere on the frame (`pointerdown/move` with pointer capture) or move the range slider
(8–92). The amber → cyan track gradient follows the seam via `--pct`. Three stat cards below
compare bandwidth, coherence length and fringe visibility.

---

## 4. Component inventory

| Area | Component | Behaviour / detail |
|---|---|---|
| Global | Header (`site-head`) | Fixed, blurred, `is-scrolled` shadow; brand prism mark; 4-link nav with numbered `<small>`; sound toggle; gel CTA; burger under 900 px |
| Global | Drawer (`drawer`) | Right-side full-height panel, veil, focus trap, Escape + veil + button close, resize auto-close, body scroll lock, big Orbitron links with `aria-current`, tone toggle, office/bench foot |
| Global | Web Audio (`site.js`) | Opt-in. 3-partial harmonic oscillator (110 Hz sine, 220 Hz sine, 330.4 Hz triangle) through a dynamics compressor, slow 0.11 Hz LFO breathing the 3rd partial for gentle beating; `tick()` plays a band-passed noise chalk tick on card flips, filter clicks, ledger opens and photon fires. Exposes `window.LindholmSound.stats()` |
| Global | Reveal-on-scroll | `IntersectionObserver` adds `.is-in` to `.rv` (with `.rv-d1…d3` delays); instant under reduced motion / no JS |
| Global | Photo strip | Full-bleed photo band with cobalt grade + display quote — chalkboard (lectures), oscilloscope (wave-lab), advising desk (office-hours) |
| Hub | Ribbon | Wrapping mono instrument strip under the hero |
| Hub | Hero HUD | 4-cell bench readout (λ · d · L · Δy) in the top-right of the top band |
| Hub | Voronoi compare | See §3 — range slider + pointer drag + SVG crack mesh + 3 stat cards |
| Hub | Semester ledger | Light `LEDGER.EXE` window; 13 rows (12 weeks + exam week); 13 toggle buttons with `aria-expanded`/`aria-controls`; note row with room, reading and prep; status chips (Open · 2 benches left · Waitlist · Hall B2); mobile hides Kind/Status columns |
| Hub | Bench rules | 3 numbered items with chrome ghost numerals and hover lift |
| Hub | About | Full-bleed professor photo, gradient shade, 2-paragraph bio, 4 facts, 4 stats, 2 CTAs |
| Lectures | Filter bar | 4 pill buttons (`aria-pressed`), live count `Showing N of 12 modules`, empty-state hook, chalk tick |
| Lectures | Flip cards ×12 | `<button class="mod__flip" aria-pressed>` containing `.mod__inner` (`preserve-3d`, 0.78 s rotateY), front (index numeral, track chip, code, title, meta, foil, sheen) and back (4 syllabus bullets, assessment, set text, flip-back). Flip on click or Enter/Space; foil conic gradient + travelling sheen on hover |
| Lectures | Term steps | 4 cards (Week 00 → Weeks 12–13) + assessment weights panel |
| Wave lab | Mode tabs | `01 · Double slit` / `02 · Wave packet` (`aria-pressed`), swaps file tag, badge, caption, Fire button |
| Wave lab | Canvas stage | DPR-aware canvas, 1/3-res offscreen field buffer, `lighter` compositing. Slit mode: plane-wave fronts, two-source field, slit plate with aperture glows, `d` dimension arrow, screen plate (80 mm mapped to 84% height), intensity curve, Δy bracket label. Packet mode: Gaussian packet in flight → two ring wavelets → hit accumulation with expected curve |
| Wave lab | Presets ×4 | He–Ne 632.8 nm · Sodium D 589.0 nm · Argon-ion 488.0 nm · He–Cd 441.6 nm — click sets λ, sync `is-active`; manually moving λ to a preset re-lights it |
| Wave lab | Dials ×3 | `d` 40–600 µm (step 5), `λ` 380–750 nm (step 0.2), `L` 0.5–5.0 m (step 0.05); native `<input type=range>` with `<output>` |
| Wave lab | Readouts ×4 | Δy (mm or µm), θ₁ (mrad), fringes across 60 mm, path difference at 1st order — recomputed on every input |
| Wave lab | Actions | Pause beam / Resume beam (`aria-pressed`), Reset bench, Fire 200 photons (packet mode only) |
| Office hours | Week board | Light `HOURS.EXE` window, 5 day columns, 11 slot cards, legend, today column highlighted by JS (`aria-current="date"` + cyan top rule + kicker label) |
| Office hours | Booking `<dialog>` | `showModal()`, backdrop click + Escape close, focus return, reset on open. Fields: name, email, topic (6 options), mode radio pills, date (`min`/`max` set from today), slot (8 options), notes (400 chars). Validation: name ≥ 2, email regex, topic, slot and date rules. Done panel: tick, reference `QED-XXXX` (deterministic from date + slot), summary line |
| Office hours | FAQ ×8 | Native `<details>/<summary>` accordion with animated plus glyph |
| All pages | Footer | 4 columns (brand, pages, find me, colophon) + bottom bar |

---

## 5. Palette, type and motion

**Palette tokens (`base.css`)**

| Role | Token | Hex | Share |
|---|---|---|---|
| Ground | `--bg` | `#071022` Deep Cobalt | ~60% |
| Steps | `--bg-1 … --bg-4` | `#08162C` · `#0B1E3A` · `#0E2748` · `#12325A` | panels, windows |
| Light band | `--ice` | `#F1F5F9` Ice Lab | ~30% |
| Ink on ice | `--ink` / `--ink-mute` | `#071022` / `#44607F` | ledger, week board, bench notes, term |
| Accent A | `--cyan` / `--cyan-b` | `#22D3EE` / `#67E8F9` | ~5% — primary actions, links, live dots |
| Accent B | `--amber` / `--amber-b` | `#F59E0B` / `#FBBF24` | ~5% — brass lens, Δy bracket, advising, auspicious highlights |

No pure black; no warm cream / terracotta. Light bands flip the token block so the same `.chip`,
`.gel--ghost` and `.mono` classes read correctly on ice (`#0E7490` / `#B45309` accents).
Chrome gradient: `linear-gradient(180deg, #FFFFFF 0%, #D7E6F5 34%, #8FA8C4 50%, #F8FBFF 63%, #9FB7D2 100%)`.
Gel fills: cyan `#8DF2FC → #22D3EE → #0B9DBD`, amber `#FDE68A → #F59E0B → #B86B06`.

**Type**

- **Orbitron** 500–900 — wordmark, section titles, card numerals, stats.
- **Schibsted Grotesk** 400–700 — body, decks, labels, FAQ.
- **JetBrains Mono** 400–700 — every uppercase micro-label, readout, ledger date, HUD, chip.

**Motion**

- `cubic-bezier(.16, 1, .3, 1)` ease everywhere; 3D card flip 0.78 s; drawer 0.45 s; dialog 0.32 s.
- Keyframes: `bars` (sound bars), `pulse-dot` (live dots), `lens-float` (9 s), `shadow-breathe` (9 s), `book-in`.
- Every animation and transform is disabled under `prefers-reduced-motion: reduce`; the wave lab
  starts paused and draws a single static frame.

**Accessibility**

Skip link, `:focus-visible` rings on every interactive element (cyan on dark, `#0E7490` on ice),
`aria-expanded` / `aria-pressed` / `aria-current` / `aria-controls` / `aria-live` on dynamic
counts, labelled sliders with `<output>`, labelled dialog with `aria-labelledby`, error messages
linked with `aria-describedby` and `aria-invalid`, keyboard-operable cards, filters, dialog and
drawer (focus trap + Escape + return focus), semantic `<table>`, `<dialog>`, `<details>`.

---

## 6. File map

```
templates/prof-lindholm-physics-y2k/
├── index.html              38 kB   Hub: hero, compare, ledger, rules, about
├── lectures.html           35 kB   Atlas: filter bar, 12 flip cards, term band
├── wave-lab.html           18 kB   Simulator: tabs, canvas, dials, readouts, bench notes
├── office-hours.html       29 kB   Week board, advising section, <dialog>, FAQ
├── sandbox.config.json            {"template": "static"}
├── README.md
└── assets/
    ├── fonts.css          121 kB   3 variable WOFF2 faces as data URIs
    ├── css/
    │   ├── base.css        24 kB   tokens, reset, header, drawer, gel, windows, bands, footer, photo strip
    │   ├── home.css        27 kB   hero 4-plane stage, ribbon, compare, ledger, rules, about
    │   ├── lectures.css    10 kB   atlas, flip cards, foil, term
    │   ├── wave-lab.css    10 kB   simulator window, dials, presets, bench notes
    │   └── office-hours.css 14 kB  week board, advising, dialog, FAQ
    ├── js/
    │   ├── site.js          8 kB   header, drawer, Web Audio, reveal
    │   ├── home.js         10 kB   hero parallax, L2 canvas, Voronoi compare, ledger
    │   ├── lectures.js      1.5 kB filters, flip, tick
    │   ├── wave-lab.js     24 kB   double-slit + wave-packet renderer, controls
    │   └── office-hours.js  8 kB   today highlight, dialog + validation
    └── img/
        └── brass-lens.webp 44 kB   rembg cut-out (480 × 820)
```

**Deployment note.** The CodeSandbox Define API stores text only. The deploy script
(`lindholm-verify/deploy.py`) replaces `assets/img/brass-lens.webp` with a base64 `data:image/webp`
URI when uploading, skips `README.md` and binary files, and posts the remaining 16 text files
including `sandbox.config.json`. Photographs stay remote Pexels URLs (`&fm=jpg`).

---

## 7. Run locally

```bash
cd templates/prof-lindholm-physics-y2k
python3 -m http.server 8099
# open http://localhost:8099/index.html
```

No build step. Everything is static; the only network requests are the Pexels photographs.

---

## 8. Verification record (final live URL: https://3ydc56.csb.app/)

Headless Chromium (Playwright), live `csb.app`, all four pages, after a full scroll-through:

| Viewport | Page | scrollWidth / clientWidth | Overflow | Images | Fonts | Console / page errors |
|---|---|---|---|---|---|---|
| 1440 × 900 | index.html | 1440 / 1440 | 0 | 5/5 | loaded | 0 |
| 1440 × 900 | lectures.html | 1440 / 1440 | 0 | 1/1 | loaded | 0 |
| 1440 × 900 | wave-lab.html | 1440 / 1440 | 0 | 1/1 | loaded | 0 |
| 1440 × 900 | office-hours.html | 1440 / 1440 | 0 | 1/1 | loaded | 0 |
| 390 × 844 | all four | 390 / 390 | 0 | 8/8 | loaded | 0 |
| 844 × 390 | all four | 844 / 844 | 0 | 8/8 | loaded | 0 |

All 8 `<img>` elements (4 Pexels on index + 1 per sub-page + the inlined cut-out) report
`complete && naturalWidth > 0`.

**Interactions tested on the live URL (20 desktop checks, 7 mobile checks, landscape pass — 0 failures):**

| Area | Checks |
|---|---|
| Hero | Canvas painted (48 064 lit pixels at 1/4 res), pointer tilt updates `--px/--py`, hero fits 844 × 390 (band bottom 368 < 390) |
| Compare | Range slider → seam 30 %, clip-path rewritten, readout `white 70% / laser 30%`, 10 SVG nodes; pointer drag on frame → seam 42 % and range synced |
| Ledger | Row 03 opens (`aria-expanded=true`, note visible 98 px, `is-open`), closes again |
| Audio | Header toggle → `aria-pressed=true`, AudioContext `running`, gain 0.16, partials 110 / 220 / 330.4 Hz; second press → off. Drawer toggle on mobile works too |
| Lectures | Optics 4 · Physics 4 · Quantum 4 · All 12, counts update; card flips by click and by Enter, flips back; strip image 1800 px loaded |
| Wave lab | Preset He–Ne → 632.8 nm, Sodium D → 589.0 nm active; manual 450 nm / 300 µm / 4.00 m → Δy 6.00 mm, θ₁ 1.50 mrad, count 11, no preset lit; canvas lit 138 170 px; packet mode + Fire 200 photons → 274 → 540 accumulated detections; Pause → "Resume beam"; Reset → 240 µm / 632.8 nm / 2.40 m / 0 hits |
| Office hours | Today = Friday highlighted; FAQ opens/closes; dialog: opens with focus on name, empty submit → 5 field errors + summary, Saturday → weekday message, 28 Dec → holiday message, 1 Apr → horizon message, Tue 12 Jan → done panel `QED-HNHK`; Done closes and restores focus; header CTA reopens; Escape closes; mobile dialog 366 × 776 at x 12 inside 390 viewport |
| Navigation | 4 nav links; mobile drawer opens, 4 links, audio toggle, Escape closes with focus on burger, link navigates to lectures.html; landscape drawer shows all four links fully (69–249 px in 390 px height) |

Screenshots (live): `downloads/prof-lindholm-physics-y2k-live.png` (1440 × 900 hero) and
`downloads/prof-lindholm-physics-y2k-lectures.png` (1440 × 900 atlas grid with card 02 flipped).

---

## 9. Five-minute remix guide for other STEM professors

Everything is data-free markup + a few numeric constants. To turn this into another scientist's
site in under five minutes:

1. **Name and place.** Search-and-replace `LINDHOLM` / `Lindholm`, `QED`, `Henrik Lindholm`,
   `Nordhavn University`, `Room C-412`, `Bench 07`, `h.lindholm@nordhavn.example` (appears in
   all four HTML files and `office-hours.js` TOPICS text). Keep the wordmark ≤ 13 glyphs or adjust
   `.hero__mark` `font-size`.
2. **Colour.** Change the token block at the top of `assets/css/base.css`:
   `--bg`, `--ice`, `--cyan`, `--amber`, `--gel-cyan`, `--gel-amber`, `--chrome`. The light-band
   token flip (`.band-light`) follows automatically. For a non-Y2K look, swap
   `assets/fonts.css` (regenerate with `lindholm-work/mkfonts.py`, which fetches Google WOFF2
   and emits data URIs — keep the header comment closed!).
3. **Hero photo and cut-out.** L1 is the `<img class="hero__bg">` URL in `index.html`; the
   `hue-rotate(58deg)` grade in `.hero__bg` is tuned to pull a green lab photo to cobalt — remove
   it (or tune it) for photos that are already blue. For your own cut-out: crop the object, run
   `rembg` (`isnet-general-use`) as in `lindholm-work/cutout.py`, export a ~820 px-tall WebP to
   `assets/img/`, and update the `<img class="hero__lens">` `src/width/height`.
4. **Modules (lectures.html).** Each card is one `<li class="mod" data-track="optics">` with
   `data-track` ∈ `physics | optics | quantum`. Duplicate a card, edit code/title/meta/4 bullets,
   and update the 3 visible counts in the filter bar (`All 12`, `Physics 4`, …) and the
   `data-filter` buttons if you rename a track. `lectures.js` needs no change.
5. **Ledger rows (index.html).** Each week is a `.ledger__row` (button `aria-controls="ln-N"`)
   followed by a `<tr class="ledger__note" id="ln-N">`. Add/remove pairs; nothing else to wire.
6. **Wave lab constants.** In `wave-lab.js`: `DEFAULTS` (d 240 µm, λ 632.8 nm, L 2.4 m),
   `T1 / T2 / HOLD` packet timings, `MAX_HITS` 1200, `wavelengthToRGB`, and the 4 preset buttons in
   `wave-lab.html` (`data-lab-preset` + colour dot). The physics is real: Δy = λL/d,
   θ₁ = λ/d, I(y) = cos²(πy/Δy)·sinc²(πy/8Δy).
7. **Advising rules (office-hours.js).** `MAX_DAYS` (60), `BLACKOUT_START/END` (2026-12-24 →
   2027-01-04), `TOPICS` labels and the slot `<option>` list. The validator produces specific
   messages for missing, past, weekend, horizon and blackout dates.
8. **Photography.** Replace the `images.pexels.com/photos/<id>/...&fm=jpg` URLs (7 unique IDs —
   see Credits). Always keep `&fm=jpg`: Chrome otherwise negotiates AVIF and some headless
   renderers never paint it.
9. **Deploy.** Upload every text file with `sandbox.config.json` = `{"template":"static"}` and no
   `package.json`; inline any local binary (cut-out, fonts) as data URIs as the deploy script does.
10. **README.** Keep this file's keyword block and rewrite the identity rows — catalogues search it.

Other STEM professions that fit this skeleton with only copy changes: chemistry lecturer (crystal
growth / spectroscopy), materials scientist (electron microscopy), astrophysics lecturer
(telescope lab), acoustics / EE professor (wave lab becomes signal lab), medical physics
(imaging physics), computer science (quantum computing course hub).

---

## 10. Search keywords (typo-tolerant)

Dense aliases so a catalogue search finds this template even when the query is misspelled.
Deliberately repetitive.

**Era / style:** y2k, y2k design, y2k website, 2000s, 2000s website, noughties, early 2000,
cyber 2000, cyber-2000, millennium, web 1.0, web 2.0 era, chrome type, chrome text, reflective
type, glossy, gel buttons, bevel, pill button, obsidian, cobalt, deep blue, ice white, cyan,
amber, grid, hud, oscilloscope, scanlines, retro futuristic, retrofuturism, techno, sci-fi,
scientific instrument, lab ui, windows xp era, desktop app window, cassette futurism, neo y2k,
y2k academic, y2k university, y2k professor.

**Profession / field:** professor, prof, teacher, lecturer, tutor, instructor, faculty, academic,
scholar, scientist, physicist, physics, quantum physics, quantum mechanics, quantum, optics,
optical, photonics, laser, laser physics, spectroscopy, interferometry, coherence, waves, wave
optics, double slit, diffraction, prism, dispersion, lens, optical bench, interferometer,
university, college, department, chair, applied optics, research, research group, dissertation,
thesis, thesis advisor, thesis advising, PhD, MSc, BSc, graduate, undergraduate, STEM, science,
laboratory, lab, physics lab, optics lab, quantum lab, course hub, course catalogue, syllabus,
lectures, modules, curriculum, course modules, lecture notes, teaching, teaching portfolio,
office hours, advising, academic portfolio, academic website, faculty page, university website,
personal academic site.

**Site type / structure:** template, templete, tempalte, templat, themplate, theme, website,
web site, site, landing page, landingpage, multipage, multi-page, four page, 4 page, one page
style hero, portfolio, portofolio, portfoli, portfolio site, personal site, profile site, static
site, html template, html css, css template, vanilla, no framework, no build, responsive, mobile
friendly, retina, zero dependency, single author, course site, course website, professor website
template, teacher website template, lecturer website template, faculty website template,
university template, physics template, science template.

**Components / effects:** hero, hero section, 3d hero, top band wordmark, oversized wordmark,
oversized type, editorial bar, parallax, parralax, paralax, parrallax, depth, 3d depth, layered,
multi layer, 4 plane, four plane, plane, cutout, cut out, cut-out, transparent, webp cutout, png
cutout, floating object, rembg, pointer tilt, mouse parallax, scroll parallax, canvas, canvas
animation, interference fringes, wave field, oscilloscope grid, hud, telemetry, readout, voronoi,
voronoi seam, crack seam, shard, compare slider, before after slider, image compare, drag slider,
range slider, slider, preset, light presets, wavelength slider, slit spacing, screen distance,
simulator, interactive lab, virtual lab, physics simulator, double slit simulator, wave packet,
single photon, photodetector, photon counting, flip card, 3d flip, card flip, syllabus card,
holographic foil, foil card, iridescent, foil sheen, filter, filtering, filter bar, live count,
timetable, weekly schedule, week board, ledger, table, expandable rows, accordion, details,
faq, questions, modal, dialog, booking modal, booking form, form, form validation, date
validation, date picker, validation, reference code, audio toggle, sound toggle, web audio,
oscillator, harmonic oscillator, chalk tick, ambient sound, opt in audio, drawer, off canvas,
mobile menu, hamburger, navigation, navbar, footer, reveal on scroll, intersection observer,
photo strip, quote strip, chips, status chips, stats, stat tiles, rulings, three rules.

**Feel / intent:** premium, editorial, academic, collegiate, lecture hall, chalk and bench,
bench to board, physics teacher portfolio, physics professor portfolio, quantum physics
portfolio, optics portfolio, university lecturer portfolio, y2k professor, y2k teacher, y2k
physics, y2k science, cyber physics, frutiger adjacent, noughties university, retro science
website, optical lab website, course hub template, stem professor site, stem teacher template,
interactive physics lesson, teaching demo, science communication.

**Common misspellings covered:** templete, tempalte, templte, templaet, themplate, portofolio,
portfollio, portofoloi, portfolo, proffesor, professer, profesor, profesor, lecturor, lectorer,
lecteror, facultty, faculy, academik, acadmic, physics, physis, physcs, phisics, phyzics,
quantm, quatum, quantumn, optiks, opticks, opticss, lazer, lasor, lasar, spectroscapy,
spectromety, interfeormetry, interferometery, double slitt, dubble slit, wavepaket, wave
packett, fotonics, photnics, universty, univercity, univeristy, sylabus, sylabbus, cirriculum,
curriculam, officehours, office hour, officehours, adviseing, adviseing, scheduel, shedule,
timtable, time table, holografic, holograpic, iridescant, irridecent, parralax, paralax,
parrallax, cutt out, cuttout, voroinoi, voroni, voronoy, osciloscope, oscilliscope, wavelegnth,
wavelenght, wavelenght, wavelengh, slit spareing, scsreen distance, templete.

---

## 11. Credits and licence

- **Photography — Pexels, free licence**, each URL pinned with `&fm=jpg`:
  - 8533133 "Green Light in Office of Scientist" — Artem Podrez (hero L1 backdrop)
  - 3845162 "Optical Glass Triangular Prism" — Design Bits (compare, white-light layer)
  - 29746584 "Vibrant Red and Green Laser Light Beams" — Тимур Керимов (compare, laser layer)
  - 39190871 "Senior Academic Standing by Chalkboard with Equations" — Vitaly Gariev (about band)
  - 39191013 "Mathematician Solving Equations on Blackboard" — Vitaly Gariev (lectures strip)
  - 18471567 "A digital oscilloscope on a table with a keyboard" — Ludovic Delot (wave-lab strip)
  - 9159066 "A Professor and a Student Sitting at a Desk with a Computer and a Book" — Mikhail Nilov (office-hours strip)
  - 12458073 "Golden Item on Wood" (vintage brass lens) — Caleb Oquendo (cut-out source only, local)
- **Cut-out:** made locally from Pexels 12458073 with `rembg` (`isnet-general-use`), cropped, feathered and exported as transparent WebP. No third-party cut-out asset.
- **Fonts:** Orbitron (Matt McInerney), Schibsted Grotesk (Schibsted), JetBrains Mono (JetBrains) — all SIL Open Font License 1.1, self-hosted as WOFF2 data URIs. No Google Fonts request at runtime.
- **Template:** original layout, motion, simulation code and copy. Prof. Henrik Lindholm, Nordhavn University, Room C-412, Bench 07, the email domain and all course codes are invented for this template. The booking form validates locally and transmits nothing.
