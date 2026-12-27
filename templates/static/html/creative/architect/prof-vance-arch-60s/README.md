# Prof. Julian Vance — Classical Architecture & Urban History, Thornleigh Institute

A four-page academic monograph and seminar hub set in **1968**, built in the
**Swiss International Typographic Style** as taught to a **Brutalist / academic
monograph** discipline. Real copyright-free photography, a four-plane 3D parallax
stage with a `rembg` transparent architectural model, a Voronoi crack-seam
plan-vs-elevation comparator, twelve flip-card reading seminars, a live proportion
& daylight laboratory and a booking dialog with real date rules.

- **Live:** https://qyf82v.csb.app/
- **Editor:** https://codesandbox.io/s/qyf82v
- **Source:** `templates/prof-vance-arch-60s/`
- **Stack:** plain HTML, CSS and vanilla ES modules. No framework, no build step,
  no dependencies. `sandbox.config.json` is `{"template": "static"}`.
- **Screenshots:** `downloads/prof-vance-arch-60s-live.png` (1440 × 8087, full
  home page) and `downloads/prof-vance-arch-60s-seminars.png` (1440 × 4791, full
  seminars page) — both captured from the live `csb.app` URL.
- **Harness:** 205 checks, 0 failures on the live URL (and 205 / 0 locally) at
  1440 × 900, 390 × 844 and 844 × 390.

---

## 1. What this is

| | |
| --- | --- |
| Brand | **Prof. Julian A. Vance** — VANCE · CHAIR, Thornleigh Institute of Architecture |
| Fiction | Chair of Classical Architecture & Urban History since 1958; Room 4B, Survey Wing; term 1968–69 |
| Era | 1968 — Swiss International Typographic Style × Brutalist academic monograph |
| Sector | Architecture history · Urban history · Humanities · Design faculty |
| Pages | 4 (`index`, `seminars`, `proportion-lab`, `critique`) |
| Hero architecture | **Index-First Directory (`01`–`06`)** over a **4-plane real-photo 3D depth stage** — no two-column split |
| Foreground hero | `rembg` transparent cut-out of a real plaster arch model, WebP, pointer tilt + scroll parallax |
| Palette | Charcoal `#0F1115` (60 %) · Archival Paper `#F8FAFC` (30 %) · Swiss Crimson `#DC2626` + Cobalt `#1D4ED8` (10 %) |
| Type | Archivo (variable width 62–125 %, weight 100–900) · Instrument Serif (regular + italic) · IBM Plex Mono 400 / 500 — self-hosted WOFF2, inlined |
| Audio | Opt-in Web Audio drafting desk: scale ticks + archive page-turn (synthesised, no audio files) |

### The four pages

| File | What it holds |
| --- | --- |
| `index.html` | 4-plane depth stage with letterpress `VANCE · CHAIR`, cut-out model, numbered seminar directory `01–06`; chair’s note & facts; **Voronoi crack-seam plan-vs-elevation compare** (32 cells, draggable seam); six-row expandable seminar ledger; three typographic monograph covers with press quote; three working plates; closing CTA over a lecture-hall photograph |
| `seminars.html` | **12 filterable Architecture / Urbanism / History reading seminars**; sticky filter bar (All / Architecture / Urbanism / History + free-text search + live count + reset); **3D flip reading-list cards** (front summary, back reading list + preparation note, Escape closes, inert managed); empty state; “How to read a card” rules + plate; closing CTA |
| `proportion-lab.html` | **Interactive Proportion Lab**: Golden Section φ / Doric 1:7 / Ionic 1:9 / Corinthian 1:10; bay-span slider 4.0–12.0 m; **4 daylight presets** (Dawn, Noon, Dusk, Overcast); live redrawn SVG west-portico elevation (6 columns, 5 bays, order-specific capitals, frieze, pediment, cast shadows, sun, scale bar); guides toggle; nine live readouts incl. daylight factor & sun; bench log (record / clear) |
| `critique.html` | Three critique formats (Desk crit 30′, Thesis review 60′, Jury rehearsal 90′); **booking `<dialog>`** with 4 crit types, 3 formats, weekday + winter-recess + 12-week date validation, inline errors, error summary, reference `JV-YY-XXXX` success card; “The five things” preparation list + plate; 6-item FAQ; desk strip |

All names, publications, rooms, rooms’ hours and dates are **fictional**. All ten
photographs are real, free-licence **Pexels** photos; the cut-out is derived from a
real Pexels photo.

---

## 2. The four-plane stage (Z-depth map)

The hero is one `perspective` stage; each plane carries `data-depth` and moves on
scroll at its own rate, with the cut-out also taking pointer tilt. Nothing else on
the page is allowed to become a second hero.

| Plane | Z / `data-depth` | Contents | Motion |
| --- | --- | --- | --- |
| **L1** photograph | −180 (`-0.18`) | Pexels **21263262** — black-and-white neoclassical colonnade, `object-position: 52% 46%`, `grayscale(1) contrast(1.1) brightness(.7)`, charcoal wash + crimson radial glow | depth −0.18: rises slowest |
| **L2** atmosphere / grid | −90 (`-0.09`) | 12-column Swiss baseline grid (1 px hairline columns + 48 px baselines), orthographic ruler chain with 13 ticks and `12 COL · GUTTER 24 · BASELINE 8`, two corner HUD blocks (`SHEET 01 / 04 · SCALE 1 : 200 · MONOGRAPH № 04 · 1968`; `VANCE · CHAIR · WEST PORTICO STUDY · INK / BARYTA / CONCRETE`) | depth −0.09 |
| **L3** letterpress type | +40 (`0.04`) | `VANCE · CHAIR` in Archivo 900, width 125 %, `clamp(36px, 6.9vw, 100px)` desktop / stacked two-line mobile; kicker, role line; **numbered index-first directory `01–06`** at the bottom of the stage (six hairline cells, crimson numerals, arrow on hover) | depth +0.04 |
| **L4** cut-out | +145 (`0.145`, `[data-tilt]`) | `assets/img/vance-arch-model.webp` — 573 × 1134, 46.6 kB, transparent WebP: a real plaster architectural model of an arched vault & staircase, background removed with `rembg` (`isnet-general-use`, `post_process_mask`, 0.8 px alpha feather), trimmed to alpha bbox; vertical caption `Fig. A — arch study · plaster 1:50`; crimson corner registration mark behind | depth +0.145, pointer tilt ±13 px × ±8 px + slight rotation, slow float; disabled under `prefers-reduced-motion` |

Below the canvas runs the **deckbar**: term card (`Michaelmas 1968 — Lent 1969`),
three chips (12 reading seminars · 3 monographs in print · Crit desk Thu 14:00–17:00)
and the link to the full seminar calendar.

---

## 3. Palette and type

**60 / 30 / 10. No pure black, no warm cream, no terracotta.**

| Role | Colour | Use |
| --- | --- | --- |
| 60 % | `#0F1115` Charcoal (+ elevations `#15181E`, `#1B2028`, `#252B36`) | page ground, panels, footer, stage wash |
| 30 % | `#F8FAFC` Archival Paper (+ tints `#E9EEF5`, `#CBD5E1`, `#94A3B8`, `#64748B`) | paper sections, cards, drawing board, body ink |
| 10 % | `#DC2626` Swiss Crimson | primary buttons, kickers, seam line, numerals, error states, active sound |
| 10 % | `#1D4ED8` Cobalt (+ light `#60A5FA` for focus rings on dark) | Urbanism tags, dimension guides, golden-ratio rectangle, links, focus |

**Type (self-hosted WOFF2, inlined as data URIs — no Google CDN, no font request):**

- **Archivo** (Omnibus-Type, SIL OFL 1.1), variable `wdth 62–125` + `wght 100–900` —
  grotesque in the Akzidenz / Helvetica line. Width 125 % weight 900 for the display
  masthead and footer wordmark; width 106–116 % weight 700/800 for section headings.
- **Instrument Serif** (SIL OFL 1.1) — regular + italic. The monograph face: chair’s
  pull-quote, press quote, plate serif captions, reading-list titles, success note.
- **IBM Plex Mono** (SIL OFL 1.1) 400 / 500 — index numerals, kickers, dimension HUD,
  ledger metadata, lab readouts, tags, form labels.

Fonts live in `assets/fonts.css` (218.6 kB base64, latin subsets only; licences noted
at the top of the file).

---

## 4. Signature components (reusable)

| Component | Class / hook | Where |
| --- | --- | --- |
| 4-plane parallax stage | `.stage` / `[data-depth]` | index |
| Pointer-tilt rembg cut-out | `.stage__cut` / `[data-tilt]` (driven in `home.js`) | index |
| Index-first directory `01–06` | `.stage__index` / `.idx` | index |
| Orthographic ruler + HUD | `.stage__ruler`, `.stage__hud` | index |
| Bottom deckbar | `.deckbar` | index |
| **Voronoi crack-seam compare** | `.seam` / `[data-seam]`, `#seamSvg`, `[data-seam-range]`, `[data-seam-read]` | index |
| Expandable ledger row | `.ledger__row` / `[data-row]`, `[data-ledger-btn]` | index |
| Typographic monograph cover | `.book` `.book--paper` `.book--ink` `.book--paper-2` + `.book__motif` | index |
| Plate card with number stamp | `.plate` / `.plate__no` | index |
| Filters + search + live count + reset | `.filters` / `[data-filter]`, `[data-search]`, `[data-count]`, `[data-reset]` | seminars |
| 3D flip reading-list card | `.mcard` / `.is-flipped`, `[data-flip]`, `[data-back]` (`inert`) | seminars |
| Empty state | `.empty` / `[data-empty]` | seminars |
| Live SVG elevation bench | `[data-lab]`, `[data-svg]` (drawn in `lab.js`) | proportion-lab |
| Rule segmented control | `.seg__btn` / `[data-rule]` | proportion-lab |
| Daylight preset buttons | `.light__btn` / `[data-light-opt]` | proportion-lab |
| Guides switch | `.switch` / `[data-guides]` | proportion-lab |
| Live readout strip | `.reads` / `[data-read]` | proportion-lab |
| Bench log (record / clear, max 8) | `.bench__log` / `[data-note]`, `[data-log-add]`, `[data-log-clear]` | proportion-lab |
| Booking `<dialog>` with validation | `#critDialog`, `[data-crit-form]`, `[data-crit-success]` | critique |
| FAQ disclosure | `details.faq` | critique |
| Opt-in Web Audio desk | `[data-audio]` / `window.VanceSite.sound` | all pages |
| Header scroll state, accessible drawer | `.site-head` / `.drawer` / `[data-burger]` | all pages |
| Reveal on scroll | `.rv` → `.is-in` (IntersectionObserver, off under reduced motion) | all pages |

### Voronoi crack-seam compare — how it works

`home.js` seeds an 8 × 4 jittered grid (32 points, deterministic PRNG seed 6804),
computes each Voronoi cell with half-plane clipping against its 31 neighbours, then
clips the **plan** drawing to the union of cells whose centroid lies left of the
threshold and the **elevation** drawing to the cells on the right. Shared cell edges
between the two sides become the crimson seam (`#DC2626` 4.5 px over a 9 px paper
halo), with vertex nodes. Moving the range slider (step 1 %, 0–100) reassigns cells
instantly; the readout reports `Seam NN% · X plan / Y elevation cells` and the
`aria-valuetext` carries the same. Both drawings are vector: a measured ground plan
(grid bubbles A–H / 1–4, court with crimson columns, door swings, stairs, north point
and 0–20 m scale bar) and a seven-column west elevation (stylobate, columns with
shadows, triglyph frieze, pediment with crimson oculus, blue dimension lines).

---

## 5. Interaction inventory (what the harness exercises)

Every control below was clicked or keyed in headless Chromium at **1440 × 900,
390 × 844 and 844 × 390** against the live `csb.app` URL.

- **All pages:** 0 px horizontal overflow; one `h1`; all three fonts report loaded;
  drawer opens via burger (aria-expanded true, 4 links, panel inside viewport,
  scrollable), closes on Escape and on veil click; 0 app console errors.
- **Index:** 4 planes present; hero word reads `VANCE · CHAIR`; 6 directory cells;
  cut-out loaded; pointer move changes the cut-out transform; scroll changes the
  photo plane transform; header gains `is-scrolled`; sound toggle creates the
  AudioContext on first press (gain up, ≥ 1 tick, ≥ 1 page-turn) and stops on
  second press; seam has 32 cells split 16/16 at 50 %, moving to 22 % shifts cells
  and readout, to 85 % shifts them back the other way; six ledger rows, row 01 and
  row 03 open and close with `aria-expanded`; all internal links 200.
- **Seminars:** 12 cards; filters return 12 / 4 / 4 / 4 with exclusive
  `aria-pressed`; search `VITRUVIUS` → 1 card (s01) and count `1 seminar`; `zzzz` →
  0 + empty state; empty-state reset → 12; History + `archive` → 2; sticky reset →
  12; card s01 flips (all flip buttons `aria-expanded=true`, back leaves `inert`,
  width > 0), Escape flips back and restores `inert`, the back-face button returns
  the card, flipping another card closes the first; all internal links 200.
- **Proportion lab:** initial readouts `Golden Section φ · 6.40 m · Ø 0.84 m ·
  h 7.25 m · 1:8.6 · E 1.24 m · H 10.36 m · 1.618 : 1 · 64° · Noon · 8.0 %`;
  Doric → `Doric 1:7`, `H 19.91 m`, `3.112 : 1`, `1:7.0`, triglyphs drawn; Ionic →
  `Ionic 1:9`; span 8.0 m → `8.00 m`, height and daylight both change and the SVG
  `data-height` follows; Dusk → `8° · Dusk` with a lower daylight factor; Overcast
  → `30° · Overcast`, `4.1 %`; light buttons exclusive; guides switch removes and
  restores `[data-guides-group]`; bench log records an entry with note (snapshot
  `IONIC 1:9 · S 8.00 M · H 30.39 M · OVERCAST 4.1%` + italic note), records an
  auto entry with empty note, clears to 0 and shows the empty message; Reset
  restores Golden / 6.40 / Noon / guides; all internal links 200.
- **Critique:** 6 FAQ disclosures open and close; first format card opens the dialog
  with `Desk crit · 30 min` preselected; empty submit shows 4 field errors, 4
  `aria-invalid` controls and the summary; `2026-12-19` → “weekends” error;
  `2026-12-25` → “winter recess” error; `2026-12-10` → “passed” error; `2027-06-01`
  → “twelve weeks” error; malformed email `ada@` → “not look complete”; a valid
  weekday (`2026-12-21`, Mon) shows the success card with reference matching
  `JV-26-####`, formatted date `Monday 21 December 2026`, crit type and format;
  “Book another” resets the form; close button, Escape and backdrop click each
  close the dialog; header CTA opens it; all internal links 200.

**Harness result (live `https://qyf82v.csb.app/`): 205 checks, 0 failures**
(104 viewport / layout / drawer checks + 3 image-sweep checks + 98 interaction
checks). Local run before deploy: 205 checks, 0 failures. Image sweep: 11 distinct images loaded, 0 broken, 10 Pexels
instances all `&fm=jpg`.

The only console noise on `*.csb.app` is CodeSandbox's own
`/api/v1/sandboxes/{id}/phishing` host-origin message, which is not part of the
template. First visit to a `*.csb.app` preview also shows the one-time
“Yes, proceed to preview” gate.

---

## 6. Photography (real, copyright-free, Pexels)

All photographs load from the Pexels CDN with `&fm=jpg` pinned (Pexels serves AVIF
to Chrome, which some headless builds refuse to paint). Every URL was verified HTTP
200 before use and every image reported `complete && naturalWidth > 0` on the live
sweep.

| Use | Pexels photo | Notes |
| --- | --- | --- |
| Hero L1 — neoclassical colonnade in raking light (B&W) | **21263262** | `w=1920`, grayscale filter in CSS |
| Plate 07 — blueprints on the north desk | **34573691** | `w=1200` |
| Plate 08 — timber & card court-housing model, 1:200 | **7883882** | `w=1200` |
| Plate 09 — aerial grid survey, upper town | **14426201** | `w=1200` |
| Closing CTA background — lecture hall | **8197534** | `w=1600`, dark wash |
| Seminars masthead — lecture hall with students | **31367512** | `w=1600` |
| Seminars plate 02 — seminar room discussion | **8197545** | `w=1600` |
| Proportion Lab masthead — concrete geometric facade | **9408405** | `w=1600` |
| Critique masthead — teacher at the board | **8197553** | `w=1600` |
| Critique plate 03 — architect working on a model | **9618453** | `w=1600` |
| Hero cut-out source — plaster arch model against dark wall | **39255886** | processed locally to transparent WebP (not shipped as a photo) |

### The `rembg` cut-out

`39255886` (a real white plaster staircase-and-arch architectural model photographed
against a dark wall) was passed through **`rembg` 2.0.92** with `new_session('isnet-general-use')`
and `post_process_mask=True`. The alpha channel was feathered with a 0.8 px Gaussian,
the result trimmed to its non-transparent bounding box, and saved as WebP (`quality=86`,
`method=6`): **573 × 1134 px, 46.6 kB**, at `assets/img/vance-arch-model.webp`.
It is the only binary asset in the build and is inlined as a
`data:image/webp;base64,…` URI at deploy time, because the CodeSandbox Define API
stores text only. For local serving the file is loaded normally.

---

## 7. Accessibility and motion

- One `h1` per page; every section labelled via `aria-labelledby` or `aria-label`.
- Skip link, visible `:focus-visible` outlines (light cobalt on dark, cobalt on paper),
  semantic landmarks (`header`, `nav`, `main`, `footer`, `<dialog>`).
- Drawer: `role="dialog" aria-modal="true"`, focus moves to close button, Tab is
  trapped inside the panel, Escape and veil close it, focus returns to the burger,
  resizes above 1040 px auto-close it, body scroll locked while open.
- Flip cards: the face that is turned away carries `inert`; all flip buttons carry
  `aria-expanded`; Escape returns the card and refocuses its front button.
- Booking dialog: native `showModal()` (focus containment + inert background),
  `role="alert"` summary, per-field `aria-describedby` errors, `aria-invalid`,
  focus moves to the first invalid field and to the success heading; Escape and
  backdrop close; body scroll restored on `close`.
- Lab: controls are `<fieldset>`/`<legend>` groups with `aria-pressed` on toggles,
  a real `<input type="range">` for span, a labelled checkbox switch for guides,
  `aria-live` on the bench log count and descriptive `aria-label` rewritten on the
  SVG each render. `--pos` track gradient reflects the slider.
- Motion: scroll reveal and parallax are skipped entirely under
  `prefers-reduced-motion: reduce`; CSS transitions collapse to 0.001 ms; the sound
  toggle is off by default and only creates audio after a user gesture.

---

## 8. Five-minute remix guide (humanities / history / design professors)

No build step: edit the files and reload. Everything is plain HTML/CSS/JS. Keep the
same filenames so the four pages stay linked.

1. **Name and chair (2 minutes).** Search for `Vance` / `VANCE` / `Julian A. Vance`
   and `Thornleigh` in the four `.html` files plus `assets/js/*.js`. Replace:
   - `VANCE` in `.stage__word`, `.brand__type`, `.foot__word`, page `<title>`s;
   - `Prof. Julian A. Vance` in `.stage__role`, `.note__body`, `.mast__lede`;
   - `Thornleigh Institute of Architecture` and `Room 4B · Survey Wing` everywhere.
   The favicon is an inline data URI in each `<head>` (columned pediment + crimson
   square) — swap the path or `fill` values if you change the mark.
2. **Profession strings (1 minute).** The page titles, `<meta name="description">`,
   mast ledes, `.kicker` lines and the footer carry `Classical Architecture & Urban
   History`. For a literature, philosophy, design-history or law professor, rewrite
   those lines plus the four page names (`Seminars`, `Proportion Lab`, `Critique`) in
   the `<nav>`, drawer and footer of all four files.
3. **Colour (1 minute).** Only `assets/css/base.css` holds the palette tokens:
   `--ink`, `--paper`, `--crimson`, `--cobalt` and their step tints. Change four hexes
   and the whole site — buttons, seam, tags, lab guides, focus rings — follows. Keep
   a cool or dark ground and the 60/30/10 ratio (Muse’s standing rule: no pure black,
   no warm cream, no terracotta).
4. **Photography (1 minute).** Swap the ten Pexels ID numbers in the `src` attributes
   (keep `?auto=compress&cs=tinysrgb&w=…&fm=jpg`, `width`/`height`, and write real alt
   text). For a new hero cut-out: run `rembg` on any photo of an object, feather the
   alpha, trim, save as WebP in `assets/img/`, and point `.stage__cut img` at it. The
   element order inside `.stage__canvas` is the Z-stack — keep four `[data-depth]`
   planes so the pointer/scroll parallax code finds them.
5. **Lab numbers (30 seconds).** `RULES` and `LIGHTS` at the top of
   `assets/js/lab.js` hold every proportion rule and daylight preset (`hD`, `eD`,
   `capD`, `baseD`, sun altitude, sky colours, sun position). `compute()` and
   `daylight()` are the only formulas; the “How the bench counts” copy in
   `proportion-lab.html` mirrors them — update both together.
6. **Booking rules (30 seconds).** In `assets/js/critique.js`: the 84-day booking
   horizon (`setDate(today.getDate() + 84)`), the winter-recess dates
   (`month === 11 && date >= 24`, `month === 0 && date <= 3`), the format options in
   `critique.html` (`#cf-pathway`, radio group `mode`), and the time-slot `<select>`.
   Error messages are plain strings in `validate()`.
7. **Seminars (2 minutes).** Each card in `seminars.html` is one `<article class="mcard">`
   with `id="s01"…`, `data-cat="architecture|urbanism|history"`, and a generous
   `data-search` string of lowercase keywords/typos for the search box. Filters count
   visible cards automatically; if you add a fourth field, add a `[data-filter]`
   button (and a tag colour) — the counter updates itself.

To redeploy to CodeSandbox, POST every text file as `{ "files": { "path": { "content": "…" } } }`
to `https://codesandbox.io/api/v1/sandboxes/define?json=1`; include
`sandbox.config.json` = `{"template": "static"}` and omit `package.json`; inline the
WebP cut-out as a base64 data URI in `index.html`.

---

## 9. Files

```
templates/prof-vance-arch-60s/
├── index.html                 4-plane stage, Voronoi seam, ledger, monographs, plates, CTA
├── seminars.html              12 filterable flip-card seminars
├── proportion-lab.html        Golden / orders / span / daylight bench + bench log
├── critique.html              formats, booking dialog, prep list, FAQ
├── sandbox.config.json        {"template":"static"}
├── README.md                  this file
└── assets/
    ├── fonts.css              Archivo · Instrument Serif · IBM Plex Mono, base64 WOFF2
    ├── img/vance-arch-model.webp   rembg cut-out, 573×1134, 46.6 kB
    ├── css/
    │   ├── base.css           tokens, reset, header, drawer, shared mast, footer, buttons
    │   ├── home.css           hero stage, deckbar, note, seam compare, ledger, books, plates, CTA
    │   ├── seminars.css       mast, sticky filters, flip cards, how-to strip
    │   ├── lab.css            bench panel, board, readouts, bench log, notes
    │   └── critique.css       format cards, booking, prep, FAQ, dialog
    └── js/
        ├── site.js            header state, drawer trap, reveal, Web Audio desk
        ├── home.js            stage parallax + tilt, Voronoi seam, ledger
        ├── seminars.js        filter/search/reset, flip cards
        ├── lab.js             compute(), draw(), readouts, presets, bench log
        └── critique.js        dialog open/close, validation, success card
```

Total deploy payload: **16 files, 535,931 characters** (fonts 218.6 k, pages
~ 176 k, CSS ~ 81 k, JS ~ 61 k). No `package.json`, no build, no external font or
script request — the only remote requests are the Pexels photos.

---

## 10. Search keywords and typo aliases

*Dense keyword block for the catalogue search — includes common misspellings, so a
query like “Y2K doctor templete” or “swiss brutallist profesor portofolio” still
lands here.*

**Core identity:** Prof. Julian Vance, Julian A. Vance, VANCE · CHAIR, Thornleigh
Institute of Architecture, Chair of Classical Architecture and Urban History,
Faculty of Classical & Urban Studies, Survey Wing Room 4B, architectural historian,
urban historian, academic monograph, seminar hub, reading list, thesis review, studio
crit, desk crit, jury rehearsal, proportion lab, reading seminars, 1968, 1960s,
sixties, 60s, 60's, 1960's, 1968–69, Michaelmas, Lent, winter term.

**Primary keywords (exact):**
`professor` `teacher` `lecturer` `faculty` `academic` `university` `college`
`architecture` `architectural` `urbanism` `urban` `city` `history` `historic`
`classical` `antiquity` `columns` `colonnade` `portico` `golden ratio` `phi`
`classical orders` `doric` `ionic` `corinthian` `brutalist` `brutalism` `concrete`
`swiss` `swiss international` `international typographic style` `typographic`
`monograph` `editorial` `grid` `template` `theme` `portfolio` `personal site`
`faculty page` `seminar` `syllabus` `reading list` `critique` `crit` `thesis`
`booking` `voronoi` `parallax` `3d` `real photography` `drafting` `blueprint`
`architectural model` `plaster model` `measured drawing` `proportion`
`daylight` `elevation` `plan` `professor portfolio` `architecture history professor`
`urban history professor` `humanities` `design faculty` `art history` `built environment`

**Misspellings & typo aliases (all resolve here):**
- professor → `proffesor`, `proffessor`, `profesor`, `professer`, `professr`, `proffesr`, `profser`, `proff`, `prof`, `proffesor portofolio`
- teacher → `teecher`, `techer`, `teachr`, `teahcer`, `teacer`, `teacher site`, `teach portfolio`
- lecturer / faculty → `lecutrer`, `lecturere`, `faculy`, `faculity`, `facultty`, `facutly`, `facultee`
- architecture → `archtecture`, `architechture`, `architeture`, `architcture`, `archtectur`, `archetecture`, `arkitecture`, `arkiteture`, `architecure`, `architecutre`, `architetcure`, `arch`
- architectural history → `architectural histroy`, `archtectural history`, `architectur history`
- urbanism → `urbansim`, `urbanizm`, `urbannism`, `urbamism`, `urban studies`, `urban desgin`
- history → `histroy`, `hystory`, `histrory`, `histry`, `histor`, `histroy professor`
- classical → `classcial`, `classic`, `clasical`, `classsical`, `classical colums`, `classical colonade`, `colums`, `colum`, `colonade`
- golden ratio / proportion → `golden ration`, `goldenratio`, `goldan ratio`, `proprotion`, `propotion`, `proportion lab`, `proprtion`
- brutalist / brutalism → `brutilist`, `brutalest`, `brutelist`, `bruttalist`, `brutlist`, `brutailst`, `brutalizm`, `brutalism architecture`, `brutilism`
- swiss → `swis`, `swiss typography`, `swize`, `swissstyle`, `swiss style`, `swiss international style`, `swisstypographic`, `typogrpahic`
- typographic / grid → `typograpic`, `typograhpic`, `tyopgraphic`, `gird`, `swiss gird`
- template → `templete`, `tempalte`, `templat`, `tempate`, `temlpate`, `templte`, `templet`, `templaet`, `themeplate`
- portfolio → `portofolio`, `portfolo`, `portfoli`, `portfilio`, `portfoilo`, `portfoliyo`, `portofoloi`, `protfolio`, `porfolio`, `portfolia`, `portfoliop`, `portfolio website`, `portfolio template`
- monograph / editorial → `monograf`, `monography`, `monograph template`, `editoral`, `editiorial`, `editoral layout`
- seminar / syllabus → `seminer`, `seminr`, `seminor`, `seminat`, `seminar hub`, `sylabus`, `syllbus`, `reading liste`, `readng list`
- critique / crit → `critque`, `critic`, `critiq`, `criteque`, `book a crit`, `studio critique`, `thesies review`, `thesis reveiw`
- daylight / elevation / proportion → `daylght`, `day light sim`, `elevaton`, `elevtion`, `proportion lab`, `proportion calculator`, `golden section calculator`
- 1960s / era → `1960s`, `1960's`, `60s`, `60's`, `sixties`, `sixtys`, `mid-century`, `midcentury`, `retro`, `vintage academic`, `swiss 60s`, `brutalist 60s`, `sixtes`
- realism / 3D → `real photo`, `pexels`, `cutout`, `cut out`, `paralax`, `parallax hero`, `4 plane`, `four plane`, `depth stage`, `voronoi crack`, `crack seam`
- faculty names → `dean`, `chair`, `department chair`, `head of department`, `lecturer page`, `academic portfolio`, `faculty portfolio`, `uni professor`, `college professor`, `history teacher site`, `architecture teacher`

**Natural-language query examples that should find this template:**
- “1960s architecture professor template”
- “Swiss brutalist academic portfolio template”
- “classical architecture and urban history professor website”
- “architecture history teacher portfolio swiss style”
- “humanities professor personal site with seminars and reading lists”
- “university faculty page with booking and FAQ”
- “golden ratio classical order calculator template”
- “brutalist academic monograph website template”
- “professor portfolio templete swis brutelist”
- “architecture teacher portofolio 60s”
- “seminars critique booking template for a professor”
- “real photo 3D parallax hero with cutout academic site”

**Machine-readable one-line tag block:**
`prof-vance-arch-60s | Prof. Julian Vance — VANCE · CHAIR | Thornleigh Institute of
Architecture | classical architecture & urban history professor | 1968 / 1960s /
sixties | Swiss International Typographic Style | Brutalist academic monograph |
index-first directory over 4-plane real-photo 3D depth stage | rembg transparent
plaster arch model cutout | Voronoi crack-seam plan-vs-elevation compare | 12
filterable flip-card reading seminars | proportion lab golden ratio doric ionic
corinthian span-to-height daylight simulator | thesis review & studio crit booking
dialog | charcoal #0F1115 / archival paper #F8FAFC / swiss crimson #DC2626 / cobalt
#1D4ED8 | Archivo Instrument Serif IBM Plex Mono | static HTML CSS JS | live
https://qyf82v.csb.app/`

---

*Template built 2026-12-18. Photography: Pexels (free licence). Type: Archivo,
Instrument Serif, IBM Plex Mono (SIL OFL 1.1). All institutional names, people,
books, quotes and dates are invented for the template.*
