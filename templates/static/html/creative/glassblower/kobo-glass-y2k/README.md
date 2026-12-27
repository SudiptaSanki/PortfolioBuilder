# Kobo & Glass — Y2K / Frutiger Aero architectural glass, dichroic light and object studio

**Kobo & Glass** is a four-page portfolio template for an architectural glass studio: cast screens, dichroic light and facade systems. It is built as a full-bleed interactive stage with a four-plane real-photo 3D depth stack, a Voronoi daylight-to-dusk light study, twelve holographic foil edition cards, a working refraction bench and a studio-visit booking flow.

| | |
|---|---|
| **Live** | https://nx7ccz.csb.app/ |
| **Editor** | https://codesandbox.io/s/nx7ccz |
| **Stack** | Static HTML + CSS + vanilla ES2015 modules. No build step, no framework, no dependencies. |
| **Deploy** | CodeSandbox static (`sandbox.config.json` = `{"template":"static"}`), 17 text files, 0.56 MB payload |
| **Pages** | `index.html`, `editions.html`, `refraction-lab.html`, `atelier.html` |
| **Palette** | Deep Sapphire `#071324` (60 %) · Ice Porcelain `#F2F7FB` (30 %) · Electric Sky `#38BDF8` + Dichroic Coral `#FB7185` (10 %) |
| **Type** | Unbounded (display) · Jost (body) · Azeret Mono (labels) — all self-hosted WOFF2 as data URIs, no Google CDN |
| **Photography** | 17 licence-free Pexels photographs, every URL pinned with `&fm=jpg` |
| **Cut-outs** | 2 real photographs with the background removed by `rembg` (u2net), trimmed to alpha bounds, embedded as WebP-with-alpha |

---

## 1 · The four planes of the hero

The hero is not a two-column split. It is a single full-bleed stage with a bottom editorial bar, and the depth comes from four planes that move at different rates under the pointer and on scroll.

| Plane | z | What is on it | Implementation |
|---|---|---|---|
| **L1** | −180 px | A glass-roofed atrium: white steel ribs, blue glazing, daylight raking down the walls | Real Pexels photograph `39863285`, `object-fit: cover`, a four-layer gradient wash and one skewed sun patch |
| **L2** | −90 px | Frutiger Aero caustic rings and glass bubbles over a Y2K wireframe blueprint grid | 2D canvas (rings leaving the pointer, five drifting bubbles, a specular streak) + a CSS perspective floor grid + a hand-authored SVG of crosshairs, orbit rings and dimension marks |
| **L3** | +40 px | The display type `KOBO` / `& GLASS` | Unbounded at `clamp(3rem, 8.4vw, 7.4rem)`, an iridescent chrome gradient clipped to the text, the second line in outline with a coral ampersand |
| **L4** | +145 px / +105 px | Two objects with their backgrounds removed | `K-01 Fan Screen` (dichroic fan, 1.42 m) and `L-03 Lamp 04` (chrome task lamp), both `rembg` cut-outs; the fan tilts ±11 px, the lamp ±18 px on the pointer |

The bottom bar carries the week's slate, three edition chips and two calls to action. It is glass, not a footer: `backdrop-filter` on the bar only, never on the fixed header (see §9).

---

## 2 · Page map

### `index.html` — the atelier
1. **Four-plane stage** (§1) with the bottom editorial bar.
2. **Position** — manifesto, two paragraphs, five statistics (2001 / 14 people / 3 furnaces / 1,150 °C / 0.4 mm).
3. **Light study** — the same atrium at 14:20 and 19:40, split by a Voronoi fracture. Drag anywhere on the frame, or focus the handle and use ←/→ (Shift for 10 %), Home, End, Enter.
4. **Commission ledger** — six open commissions, each row opens a bench note (pour, anneal, tolerance, who signed it).
5. **Three families** — Glass (6 editions), Light (3), Structure (3), each linking into the filtered catalogue.
6. **Process** — Melt / Cast / Cut / Set, plus two workshop plates.
7. **Closing** — "Bring us a drawing and a reason", visit hours, the two primary routes.

### `editions.html` — the catalogue
- Index-first masthead with three counts (12 editions / run of 12 + 2 AP / 5-week median lead).
- Four filter buttons (`All 12`, `Glass 6`, `Light 3`, `Structure 3`), `aria-live` count line.
- **Twelve cards** that turn over on click to a spec sheet: tint, IOR, thickness, light, run, lead time, price, and a bench note. Each card carries a conic holographic foil pass that follows the pointer through `--fx` / `--fy` / `--fo` custom properties. Escape turns a card back.
- **How a run works** — reserve a number, the heat, collect or crate.

| Code | Edition | Family | Tint | IOR | Thickness | Lead | Price |
|---|---|---|---|---|---|---|---|
| K-01 | Fan Screen | Glass | Blue-teal, amber core | 1.56 | 22 mm | 6 wk | ¥420,000 |
| K-02 | Prism No. 1 | Glass | Water clear | 1.52 | 46 mm | 3 wk | ¥96,000 |
| K-03 | Aurora Dome | Glass | Dichroic rose–teal | 1.48 | 8 mm | 5 wk | ¥168,000 |
| K-04 | Vessel Study | Glass | Smoke 12 % | 1.58 | 14 mm | 4 wk | ¥124,000 |
| K-05 | Iris Panel | Glass | Rose / teal dichroic | 1.56 | 16 mm | 5 wk | ¥248,000 |
| K-06 | Chain Loop | Glass | Clear, spectrum edge | 1.52 | 12 mm | 4 wk | ¥142,000 |
| L-01 | Pendant Row | Light | Clear, 4 % frost | 1.51 | 6 mm wall | 4 wk | ¥186,000 |
| L-02 | Pendant Field | Light | Smoke rim, clear core | 1.51 | 8 mm wall | 6 wk | ¥392,000 |
| L-03 | Lamp 04 | Light | Polished chrome | 1.52 | 1.05 m reach | 3 wk | ¥112,000 |
| S-01 | Glasshouse Lantern | Structure | Laminated 12.8 mm | 1.52 | 4.2 × 3.0 m | 14 wk | from ¥4,800,000 |
| S-02 | Facade Mirror | Structure | Mirror-frit 19 mm | 1.52 | 1.8 m fins | 16 wk | from ¥2,400,000 |
| S-03 | Skylight Vault | Structure | Laminated 12.8 mm | 1.52 | 240 m² | 18 wk | from ¥8,600,000 |

### `refraction-lab.html` — the bench
- Four controls: **tint** (Clear / Smoke / Bronze / Iris), **refractive index** (1.44–1.76, step 0.01), **thickness** (6–40 mm), **lighting preset** (Daylight 5,600 K / Gallery 3,500 K / Blue hour 8,000 K / Dusk 2,400 K).
- Three **edition presets** that load the real numbers of K-02, K-04 and K-05.
- A measured canvas (§3) and four live read-outs: deviation, transmission, caustic offset, dispersion.
- A **specimen** panel: a real photograph of a cast piece, treated with the chosen tint (blend layer), transmission (brightness) and colour temperature (hue rotation).
- **Copy the spec** puts the whole configuration on the clipboard as plain text.
- Three bench notes the panel cannot show: stress, coat, load.

### `atelier.html` — visits and booking
- Masthead with slots, length and group size; a three-photograph triptych of the working building.
- **Slot board** built from the real rules: Thursday to Saturday, three slots a day, four upcoming days, some marked full.
- **Booking dialog** (`<dialog>`):
  - date must be at least two days out, inside ten weeks, Thursday–Saturday, and outside the 29 Dec – 4 Jan closure;
  - one of 10:00 / 13:00 / 15:30 must be chosen;
  - name ≥ 2 characters, a working email;
  - success replaces the form with a reference (`KG-YYMMDD-NN`), the date, slot, party and reason;
  - "Book another" resets the form and clears the errors; Escape closes the dialog.
  - Nothing is sent anywhere — the form is a request, and the page says so.
- Six FAQ entries in native `<details>`.

---

## 3 · How the refraction bench actually works

The canvas is a real 2D ray trace, not an illustration.

1. A **32° wedge** is drawn in section, apex down, on a bench line.
2. The incident ray enters the left face at **38° from the face normal**.
3. `n₁ sin θ₁ = n₂ sin θ₂` is solved twice — entering and leaving — for three wavelengths at `n − 0.008`, `n`, `n + 0.008` (red, green, violet).
4. The exit rays land on a **600 mm measurement screen**. The screen's own millimetre rule is used to convert pixels into millimetres, so the number on the dial and the drawing cannot disagree.
5. **Deviation** = angle between the incident and exit directions. **Caustic offset** = distance between the undeviated line's landing and the mean landing. **Dispersion** = red-to-violet spread on the screen.
6. **Transmission** = `base × e^(−k · thickness)`, with `base` and `k` taken from the chosen tint.

Typical values at 1.52 / 22 mm / clear: deviation ≈ 18.4°, transmission 91 %, caustic ≈ 126–147 mm, dispersion ≈ 3.2–3.8 mm.

---

## 4 · Component inventory

| Component | Where | Behaviour |
|---|---|---|
| Fixed header | all pages | transparent at rest, solid gradient after 20 px of scroll (deliberately no live blur, §9) |
| Drawer | all pages ≤ 940 px | focus trap, Escape, resize close, returns focus to the burger |
| Glass chime toggle | header + drawer | opt-in Web Audio; four inharmonic partials (1 : 2.74 : 5.18 : 8.61) over a noise tick; nothing is built until the first press |
| Sound-aware micro-rings | cards, filters, tints, presets, ledger, booking, copy | only ever audible when the toggle is on |
| Stage planes | index | scroll parallax + pointer tilt, gated by an IntersectionObserver |
| Caustic field | index | canvas, pointer-driven, no free-running animation |
| Voronoi compare | index | layered `<img>` plates + `clip-path` polygon + SVG crack, keyboard accessible |
| Ledger | index | `aria-expanded` rows with hidden bench notes |
| Edition card | editions | 3D flip (`preserve-3d`), managed `inert` / `aria-hidden`, foil pointer pass |
| Filter bar | editions | `aria-pressed` chips, live count, closes any open card that is filtered out |
| Range + swatch + preset groups | lab | native inputs, pressed states, preset loader |
| Specimen treatment | lab | CSS variables set from the same state as the canvas |
| Booking dialog | atelier | native modal, inline validation, closure and weekend rules, reference state |
| FAQ | atelier | native `<details>` |

---

## 5 · Design system

**Palette (60-30-10)**

```
--bg        #071324  Deep Sapphire     60 %  page ground
--bg-1..4   #0A1A2E → #17334F          panels, cards, drawers
--ice       #F2F7FB  Ice Porcelain     30 %  text, type, light
--sky       #38BDF8  Electric Sky      10 %  structure, links, focus
--coral     #FB7185  Dichroic Coral    10 %  emphasis, warnings, heat
```

**Type**

- Display: **Unbounded** — wide, rounded, 2001-futurist; used for the wordmark, section heads and edition names.
- Body: **Jost** — geometric Futura lineage; 16.5 px / 1.64.
- Labels: **Azeret Mono** — 8–10 px, `letter-spacing: .12–.2em`, uppercase, tabular figures.

**Motion**: `cubic-bezier(.16,1,.3,1)` for every reveal, 0.78 s card flips, 0.35–0.45 s drawer and dialog. Everything collapses under `prefers-reduced-motion: reduce`, including the parallax and the pointer tilt.

---

## 6 · Photography and cut-outs

All 17 photographs are Pexels, licence-free, pinned with `&fm=jpg` (Pexels serves AVIF otherwise, which some headless browsers never paint).

| Use | Pexels ID | Photographer |
|---|---|---|
| Hero atrium (L1) | 39863285 | Adrien Olichon |
| Light study (day + dusk) | 32967976 | ddlogg |
| K-01 Fan Screen | 4258560 | Antonio Friedemann |
| K-02 Prism No. 1 | 3845161 | Design Bits |
| K-03 Aurora Dome | 36304043 | Rafael Minguet Delgado |
| K-04 Vessel Study | 6070339 | Jill Burrow |
| K-05 Iris Panel | 29930227 | Landiva Weber |
| K-06 Chain Loop | 40118619 | Marie Gaebel |
| L-01 Pendant Row | 38132516 | FR11D0M DU |
| L-02 Pendant Field | 2290070 | Waldemar Brandt |
| L-03 Lamp 04 | 7184401 | Nataliya Vaitkevich |
| S-01 Glasshouse Lantern | 18166628 | Kunio Hori |
| S-02 Facade Mirror | 31768375 | Miguel Delima |
| S-03 Skylight Vault | 36804065 | Adrien Olichon |
| Atelier bench | 29487649 | Vladimir Srajber |
| Atelier furnace | 36504385 | Tim Mossholder |
| Atelier flat bed | 36428390 | Alina Komarevska |
| Lab specimen | 40118619 | Marie Gaebel |

The two hero cut-outs were produced locally:

```bash
U2NET_HOME=/workspace/.rembg python3 - <<'PY'
from rembg import remove, new_session
from PIL import Image
sess = new_session('u2net')
im = Image.open('fan.jpg').convert('RGBA')
out = remove(im, session=sess)
out.crop(out.split()[3].getbbox()).save('glass-fan.webp', 'WEBP', quality=82)
PY
```

`assets/css/cutouts.css` carries both WebP files as data URIs, so the static CodeSandbox deploy stays text-only and each plane loads in the same request as its stylesheet.

---

## 7 · Accessibility

- Skip link, landmarks, one `<h1>` per page, ordered headings.
- Focus visible on every control (`2px` Electric Sky, 3 px offset).
- The compare handle is a real `role="slider"` with `aria-valuenow` / `aria-valuetext` and arrow, Home, End and Enter keys.
- Flip cards manage `aria-expanded`, `aria-hidden` and `inert` so a keyboard or screen-reader user never lands on the hidden face; Escape turns the card back.
- The dialog is a native `<dialog>`: `showModal()` traps focus and Escape closes it; errors are `role="alert"` and inputs get `aria-invalid`.
- `prefers-reduced-motion` removes parallax, tilts, flips and the caustic field.
- Colour is never the only signal: states carry a dot, a label and text.

---

## 8 · Files

```
kobo-glass-y2k/
├── index.html              four-plane stage, light study, ledger, families, process
├── editions.html           twelve flip cards, filter bar, how a run works
├── refraction-lab.html     bench, read-outs, specimen, bench notes
├── atelier.html            triptych, slot board, booking dialog, FAQ
├── sandbox.config.json     {"template":"static"}
├── assets/
│   ├── fonts.css           Unbounded + Jost + Azeret Mono, WOFF2 data URIs
│   ├── css/
│   │   ├── base.css        tokens, reset, header, drawer, buttons, footer
│   │   ├── cutouts.css     the two rembg WebP cut-outs as data URIs
│   │   ├── home.css        stage planes, compare, ledger, families, process
│   │   ├── editions.css    masthead, filters, foil cards, spec backs
│   │   ├── lab.css         rig, controls, read-outs, specimen, notes
│   │   └── atelier.css     triptych, slot board, dialog, FAQ
│   ├── js/
│   │   ├── site.js         header, drawer, glass chime, reveals
│   │   ├── home.js         parallax, caustic field, Voronoi seam, ledger
│   │   ├── editions.js     filters, flips, foil pointer pass
│   │   ├── lab.js          ray trace, read-outs, specimen, copy spec
│   │   └── atelier.js      slot board, date rules, validation, confirmation
│   └── img/
│       ├── glass-fan.webp  source cut-out A (also inlined in cutouts.css)
│       └── chrome-lamp.webp source cut-out B
└── deploy.py               CodeSandbox Define API deploy, text only
```

Run it locally with any static server (`python3 -m http.server` from this folder); opening `index.html` directly also works.

---

## 9 · Notes from building it

- **No live blur on the fixed header.** A full-width `backdrop-filter` re-blurs on every scroll frame and is the single most expensive thing a page like this can do. The header uses a near-opaque gradient instead; the stage bar keeps its blur because it does not move.
- **No `filter` on layers that move.** Drop shadows on the wordmark and the cut-outs were replaced with gradient shadows and a vignette, and the hero photograph is toned with gradient overlays rather than `filter`. Re-filtering a 2,000 px image on every scroll frame stalls software rasterisers.
- **The compare is not a canvas.** Two `<img>` plates, a `clip-path` polygon and an SVG crack cost a fraction of two offscreen canvases and stay crisp at any DPR.
- **The caustic field has no animation loop.** It paints when the pointer moves and when the stage is resized, not sixty times a second.
- **The screen in the lab is the ruler.** Read-outs are measured from the drawing, so a change in the model shows up in the picture and the numbers at once.

---

## 10 · Five-minute remix, six professions

Keep the four-plane stage, the ledger pattern and the flip cards; change the copy, the palette tokens and the imagery. Every variant below is a ~15-minute pass because the CSS is tokenised and page sections are independent.

### A · Ceramicist / pottery studio
- Wordmark: `KAMA · CLAY`; hero photo: a kiln or workshop interior; cut-out: a thrown vase (rembg).
- Palette: `--bg #0B1A18` (deep celadon), `--ice #F4F1EA`, accents `#E0A458` glaze amber + `#5E8B7E` celadon.
- Swap editions for *glaze tests*; the lab becomes a **glaze calculator** (cone 6 vs cone 10, iron oxide %).
- Ledger rows: kiln loads and bisque schedules.

### B · Perfumer / scent house
- Wordmark: `ATELIER · SILLAGE`; hero: a laboratory bench or macro of resin; cut-out: a glass flacon.
- Palette: `--bg #16101E` (deep aubergine), `--ice #F6EFE7`, accents `#C084FC` + `#F59E0B`.
- Editions become *accords*; the lab becomes a **dilution bench** (top/heart/base %, alcohol grade).
- Booking: a 45-minute smelling session with a maximum of four.

### C · Lighting designer
- Wordmark: `LUMEN · WORKS`; keep the chrome lamp as the primary cut-out and add a pendant as the second.
- Palette: `--bg #071522`, accents `#FDE68A` (warm) + `#38BDF8` (cool) — the page's two colour temperatures.
- The lab becomes a **colour-temperature and beam-angle bench**; add a Kelvin slider instead of IOR.
- The light study becomes a day/dusk **scene compare** on one interior photograph.

### D · Architect / interior architect
- Wordmark: `STUDIO · VOID`; hero: a stair or atrium; cut-out: a model or a chair.
- Palette: `--bg #0E1116`, `--ice #EDEFF2`, accents `#F97316` + `#22D3EE`.
- Editions become *project types*; the "how a run works" section becomes a **RIBA-style stage plan** (concept → tender → site).
- Ledger rows: live projects with stage, drawing issue and next review.

### E · Gallery / art dealer
- Wordmark: `ROOM · NINE`; hero: a hang wall; cut-out: one sculpture.
- Palette: `--bg #101014`, `--ice #F5F3EF`, accents `#E11D48` + `#A3E635`.
- Editions become *works for sale* with availability; the flip card back carries provenance instead of specs.
- Booking becomes a **private view** request with a time window.

### F · Furniture maker
- Wordmark: `BENCH · AND · GRAIN`; hero: a workshop floor; cut-out: a chair or a joint detail.
- Palette: `--bg #14110E`, `--ice #F2EDE4`, accents `#D97706` + `#0EA5E9`.
- The lab becomes a **timber and finish bench** (species hardness, finish sheen, moisture content) — same control pattern, different maths.
- The process rooms become Cut / Joint / Finish / Deliver.

The reusable pieces, in order of value: the four-plane stage (`home.css` §stage + `home.js` §parallax), the ledger (`home.css` §ledger + the toggle in `home.js`), the flip card (`editions.css` §cards + `editions.js`), the instrument rig (`lab.css` + `lab.js`), the dialog with date rules (`atelier.css` §dialog + `atelier.js`).

---

## 11 · Search keywords

Dense, typo-tolerant, and safe to paste into a site search index.

```
Kobo and Glass, Kobo & Glass, Kobo Glass, Koboglass, Kobo and Glass Kobe,
Y2K architecture template, y2k architect portfolio, y2k architecture website,
frutiger aero website, frutiger aero template, frutiger aeroo, frutiger arrow,
window vista glass website, aero glass ui, aqua glass web design,
architectural glass studio, architectural glazing studio, glass architecture portfolio,
glass studio website, glassworks website, glass artist portfolio template,
interior architecture template, interior architect portfolio, architecture studio template,
3d parallax hero, 3d parallax website, 4 plane parallax, four plane hero,
parallax website template, parallax portfolio, parralax, paralax, parrallax,
rembg cutout website, background removed hero, transparent cutout hero, png cutout hero,
dichroic glass, dichroic lighting, iridescent glass design, chrome typography,
chrome text effect, metallic text gradient, holographic foil card, holographic card ui,
3d flip card template, flip card specs, spec sheet card,
voronoi seam, voronoi crack, crack seam slider, before after slider, image compare slider,
daylight dusk compare, colour temperature compare,
glass refraction, refraction simulator, snell law demo, ior calculator, refractive index ui,
caustic light, caustic canvas, caustic rings, light study,
book a studio visit, studio visit booking form, booking dialog html, date validation form,
appointment booking template, faq accordion template, details summary faq,
kobe design studio, japanese design studio website, minatojima kobe, kanazawa glass,
template, templete, tempalte, templat, tamplate, template design,
portfolio, portofolio, portofolio template, portfoilo, portfolio site,
website, webiste, websit, landing page, landing page template,
html css template, static site template, no framework template, vanilla js template,
codesandbox template, csb static site, free html template, free portfolio template,
dark website template, deep blue website, sapphire website palette,
glassmorphism, glass morphism, glass ui, frosted glass ui, liquid glass,
editorial layout, magazine layout web, swiss grid web, hairline rules, mono labels,
premium website design, studio grade website, award style website,
unslop, anti ai slop design, non generic website
```

---

## 12 · Verification log

Verified in headless Chromium against the live `csb.app` build at `1440 × 900`, `390 × 844` and `844 × 390`:

- **0 px horizontal overflow** on all four pages at all three viewports, including with the drawer open.
- **All 17 photographs load** (`naturalWidth > 0`) after a scroll pass; every URL also returns HTTP 200 with `&fm=jpg`.
- **0 application errors** in the console (the only messages are CodeSandbox's own preview badge and its `phishing` endpoint, which are host-origin, not page errors).
- Controls exercised: drawer open/Escape, sound on/off (+ audio context), edition filters (12 → 3 → 3 → 12), card flip and flip-back and Escape, lab tint, IOR, thickness, lighting preset, edition preset, canvas paint, copy spec, slot board, empty-form errors, Sunday rejection, valid Thursday booking, reference `KG-…`, "book another" reset, dialog Escape, FAQ open, compare seam keyboard nudge, ledger note open/close, pointer tilt on the cut-out.

Counts from the final run on the live build (`nx7ccz`): desktop 14 (editions) + 18 (lab) + 18 (atelier), mobile 7 per page, landscape 7 per page, and the index control set (compare seam, keyboard nudge, ledger note, sound on/off, audio context, pointer tilt) verified on its own because a single 1,440-wide run combining every step can starve a software-rasterised headless container; each part passes separately.

---

*Fonts: Unbounded (Aviation Beats), Jost (Owen Earl), Azeret Mono (Displaay) — SIL Open Font License 1.1. Photography: Pexels licence. Cut-outs produced with `rembg` (u2net).*
