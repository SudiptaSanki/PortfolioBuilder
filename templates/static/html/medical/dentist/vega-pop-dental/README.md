# Vega Dental Studio — Pop-Art / Halftone dental clinic template

A four-page, zero-dependency static site for a modern dental, clear-aligner and preventive-wellness
clinic, built in an authentic **Pop Culture / comic-print** idiom: Ben-Day dot screens, 2px ink rules
with hard offset shadows, comic starburst callouts, CMYK-flood photography and extruded display type —
set on **real copyright-free photography** in a **four-plane depth stage** with a **transparent cut-out
clinician** floating in front of the type.

Use this file to find the template, to see what it can do, or to re-skin it for another practice.
Every alias and common misspelling is collected at the bottom.

---

## 1. Identity & live links

| | |
|---|---|
| **Template name** | Vega Dental Studio |
| **Folder** | `templates/vega-pop-dental/` |
| **Live site (csb.app)** | https://t3p64l.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/t3p64l |
| **Sandbox config** | `sandbox.config.json` = `{"template":"static"}` |
| **Era / art direction** | Pop Culture · comic pop-art print · Ben-Day halftone · CMYK contrast |
| **Hero architecture** | **Asymmetric bento mosaic (5 interlocking sheets)** around a **four-plane real-photo depth stage** — no left-text / right-image split |
| **Pages** | `index.html` · `treatments.html` · `smile-lab.html` · `book.html` |
| **Profession** | Doctor / clinic — dental, clear aligners, preventive care |
| **Tech** | Semantic HTML5, hand-written CSS (no framework, no build step), vanilla ES2020 JS (no modules, no bundler), inline SVG, self-hosted WOFF2 |
| **Type** | Barlow Condensed (poster display) · Archivo (heavy/extrusion) · Inter Tight (text) · Commit Mono (labels), all self-hosted as inlined `woff2` data URIs |
| **Photography** | Pexels (free licence), remote CDN URLs, 20 distinct photographs — every one verified `naturalWidth > 0` |
| **Cut-outs** | Python `rembg` (U²-Net) alpha extraction, trimmed, shipped as four `.webp` files in `assets/img/` |
| **Source size** | 4,200 lines · 13 deployed files · 328 KB of cut-outs · 304 KB inlined fonts |

### Palette — exact hex

| Role | Name | Hex | Where it lives |
|---|---|---|---|
| 60% | **Crisp Paper** | `#F8FAFC` | page ground, sheets, chips, cards |
| 30% | **Ink Navy** | `#0F172A` | type, rules, shadows, dark panels, footer |
| 10% | **Electric Cobalt** | `#1D4ED8` | primary buttons, filters, the lab console, the "next chair" sheet |
| 10% | **Pop Magenta** | `#EC4899` | starbursts, duotone floods, hover rules, review stars |
| 10% | **Sunburst Yellow** | `#FACC15` | highlights, price tags, today's hours, plate stamps |
| support | Ink Mid / Soft / Faint | `#1B2942` `#3E4E68` `#6A7A93` | secondary text, legal lines |
| support | Paper Warm / Deep | `#EEF2F8` `#DCE4EF` | halftone grounds, photo beds, table stripes |
| support | Cobalt Deep · Magenta Deep | `#1637A0` `#BE185D` | extrusion steps, text-safe accents on paper |

Deliberately **not** warm cream and terracotta: the ground is a cool, slightly blue paper; the darks are
navy ink, never pure black; and the only warm note is one sunburst yellow used for actions and prices.

---

## 2. Page map

1. **`index.html` — the studio.** Bento mosaic hero (stage + metric + duotone smile + starburst + next chair),
   the marquee ticker, a sticky four-plate "what happens, in the order it happens" deck, three treatment
   cards, an ink audit band with the arch cut-out, the founder block, three patient quotes, and a visit sheet
   with a live hours table.
2. **`treatments.html` — the menu.** Oversized outline type over a five-photo filmstrip, a **sticky filter bar**
   (six categories, live counts, deep links), **ten 3D flip cards**, an aligners-vs-braces comparison table,
   and a two-sheet fine-print band.
3. **`smile-lab.html` — the lab.** An **eight-stage alignment timeline** you scrub, play or tick through, which
   moves a **CSS-3D arch of ten teeth** from crowded to retained; a **four-light duotone press** that re-inks
   the whole page; three measurement plates; the scan-day sequence.
4. **`book.html` — the desk.** Three live openings calculated from the clinic clock, a **four-step booking
   wizard in a modal** (treatment → day → time → details) with real validation and a reference code, a
   hand-drawn pop-art street map, clinic hours, and an eight-question FAQ accordion.

---

## 3. The four-plane depth stage

`index.html` hero, `.stage` — one perspective projection, four layers, no WebGL and no library.

| Plane | z (declared) | What is on it | How it is built |
|---|---|---|---|
| **L1** | `-180px` | A bright, modern treatment room (Pexels 7422520) | `object-fit: cover`, `scale(1.19)` to cover the projection shrink, `grayscale(.34)`, a cobalt `multiply` flood at `.34`, a 6px halftone `screen` at `.42`, and an ink gradient top/bottom |
| **L2** | `-90px` | Ben-Day screen, conic comic rays, magenta and yellow colour floods | `repeating-conic-gradient` rays masked to a disc; two `clip-path` polygons carrying a dot matrix; a masked dot screen over the whole stage |
| **L3** | `+40px` | `DR. VEGA` + `DENTAL STUDIO · EST. 2014` | Barlow Condensed 800 at `15.4cqw`, `-webkit-text-stroke` ink, `paint-order: stroke fill`, four stacked `text-shadow` steps (white → cobalt → magenta → ink) = an extrusion |
| **L4** | `+145px` | The cut-out clinician, arms folded | `rembg` alpha cut-out, `drop-shadow` in ink, `floaty` keyframes, pointer tilt and the largest parallax multiplier |

**How the depth is projected.** Each plane is painted flat and given the perspective *scale* of its z at
P = 1150px (`scale = P / (P − z)` → 0.865 / 0.927 / 1.036 / 1.144). The parallax engine moves each plane by
`pointer × depth × 52px`, plus a scroll term, and the front plane also rotates up to ±1.4°. This reads exactly
like a 3D translate, but it never asks a clipping frame to clip a 3D layer — the version that did produced a
compositor artefact over the strapline in Chrome.

**Parallax engine** (`assets/js/app.js`): pointer + scroll, rAF-throttled, eased at 0.12 per frame, disabled
under `prefers-reduced-motion` (planes then render at their resting scale) and on coarse pointers (scroll only).

---

## 4. Component inventory

| Component | Class | Where | Behaviour |
|---|---|---|---|
| Printed sheet | `.sheet` (+ `--ink/--cobalt/--magenta/--yellow`) | all pages | 2px ink rule, `6px 6px 0` ink shadow, 6px radius |
| Halftone screen | `.dots`, `.dots-fine`, `.dots-big`, `.screen` | all pages | RGB dot matrix, optional `mask-image` fade, `screen` blend over photos |
| Comic starburst | `.burst` (`--magenta`, `--cobalt`) | index, lab | 16-point `clip-path` star, `drop-shadow` ink edge, two-line label |
| Chip / tag | `.chip` (`--ink/--yellow/--cobalt/--magenta/--ghost`) | all pages | mono, 11px, 0.18em, pill or square via modifier |
| Hard-shadow button | `.btn` (`--ghost/--yellow/--magenta/--sm/--block`) | all pages | translate + shadow growth on hover, press-in on `:active` |
| Bento tile | `.tile--metric`, `.tile--photo`, `.tile--burst`, `.tile--next` | index | four different sheet languages inside one 12-column mosaic |
| Sticky plate deck | `.care`, `.plate`, `.plate__art`, `.plate__stamp` | index | `position: sticky` cards that cover each other; each plate is opaque, so no ghosting |
| Marque ticker | `.ticker`, `.ticker__track` | index | 34s CSS translate loop, pauses on hover, `aria-hidden` |
| Flip card | `.flip`, `.flip__inner`, `.flip__face--back`, `.flip__toggle` | treatments | `rotateY(180deg)` in 0.62s, `inert` on the hidden face, one card open at a time, `Escape` closes |
| Filter pill | `.filter[aria-pressed]` | treatments | `aria-pressed` chips, live count, `?f=` deep link, arrow-key roving focus |
| Comparison table | `.compare__row` | treatments | three-column grid that re-flows to a stacked card under 760px |
| Lab console | `.lab-console`, `.arch`, `.tooth`, `.range`, `.lab-ticks` | smile-lab | dark instrument panel; ten teeth on an ellipse, interpolated between stage defects |
| Preset press | `.presets`, `.preset`, `html[data-preset]` | smile-lab | four lights, each redefining `--paper/--flood/--screen/--dot` |
| Duotone viewer | `.viewer`, `.viewer__art`, `.tint` | smile-lab | grayscale + `multiply` + `screen` flood = a print duotone |
| Wizard modal | `.modal`, `.wpanel`, `.wstep`, `.cal`, `.slots`, `.field` | book | focus trap, `Escape`, backdrop click, month paging, per-step validation |
| Hours table | `.hours-row`, `.is-today` | index, book | rendered from one `HOURS` map, clinic timezone, today highlighted |
| Accordion | `.faq__q[aria-expanded]`, `.faq__a` | book | height animation, one open at a time, `aria-expanded` mirrors state |
| Drawer | `.drawer`, `.drawer__nav` | all pages | `clip-path` reveal, focus trap, `Escape`, auto-close above 920px |
| Count-up | `[data-count]`, `[data-suffix]` | index | IntersectionObserver + cubic ease, `en-IN` grouping, reduced-motion safe |
| Map | inline `<svg>` + `.map__pin` | book | hand-drawn blocks, roads with centre dashes, dotted walk route, pin on the studio block |

---

## 5. Interactions and their state

| Control | State kept | Reset / escape |
|---|---|---|
| Category filter | `aria-pressed` on six buttons, `?f=<category>` in the URL | "All" button, or load without the param |
| Flip cards | `.is-flipped`, `aria-expanded` on both toggles, `inert` on the hidden face | `Escape`, or open another card |
| Timeline scrubber | range value 0–8, `aria-valuetext`, tick `aria-current` | drag to 0, or tick "00" |
| Play / pause | `aria-pressed`, 1150ms interval | second press, `Escape`, or reaching stage 8 |
| Preset press | `html[data-preset]`, `?preset=` in the URL | "Paper daylight" |
| Booking wizard | `state.treatment/date/time/name/phone/email/notes` in closure, visible summary | `Escape`, backdrop, ✕, or "Done" |
| FAQ | `aria-expanded` + inline height | closing the same row |
| Drawer | `body.drawer-open`, `aria-expanded` on the burger | `Escape`, ✕, any link, resize above 920px |

Validation rules in the wizard: name ≥ 2 characters; phone accepted as 10 digits starting 6–9 with optional
`+91`, spaces or dashes; email optional but must match `x@y.zz`; a day must be chosen; a slot must be chosen;
past days, Sundays and already-taken slots are disabled rather than rejected after the fact.

---

## 6. Data and content model

Everything is literal and editable in place — no CMS, no fetch, no build.

- **Treatments** (`treatments.html`): ten `<article class="flip" data-cat="…">` blocks. `data-cat` drives the
  filter; the id (`#clear-aligners`, `#hygiene`, …) is the deep-link anchor; the price chip, the three meta
  chips and the four included lines are all plain text.
- **Timeline** (`assets/js/lab.js` → `STAGES`): nine stages, each `{n, month, title, copy, set, visit}`. The arch
  is interpolated from a fixed `DEFECT` table of per-tooth offsets, so stage 0 is crowded and stage 8 is closed.
- **Opening hours** (`assets/js/app.js` → `HOURS`): minutes-from-midnight per weekday, `null` for Sunday. Slots are
  generated every 20 minutes inside those spans; a deterministic hash marks ~22% as already taken, so the demo
  has believable gaps without a backend.
- **Clinic clock**: `Intl.DateTimeFormat` with `timeZone: 'Asia/Kolkata'`, so "open now" and today's row are
  correct for the clinic even when the visitor's device is in another timezone. Calendar dates are UTC-midnight
  stamps read with UTC getters only — a browser west of UTC can never shift a slot to the previous day.
- **Booking reference**: `VD-` + a base-36 hash of name + day + time (e.g. `VD-IBA`). Deterministic for demo
  purposes; swap for a server call in production.

---

## 7. Remix it for another practice in five minutes

The skeleton is profession-neutral: a hero stage, a menu of services, a process/lab page, and a booking desk.

| Step | Do this | Keep |
|---|---|---|
| **1. Rename** | `VEGA` in the brand, `DR. VEGA` in `.stage__type`, footer words, `<title>`, meta description | The `.stage__type` structure: small `Dr.`, huge surname, mono plaque |
| **2. Re-colour** | Edit nine values in `:root` (`--paper`, `--ink`, `--cobalt`, `--magenta`, `--yellow`, plus `--paper-warm/deep`). The whole site follows, including the starbursts, the lab console and the presets | The 60/30/10 split: paper ground, ink structure, one action colour |
| **3. Re-photograph** | Swap the 20 `images.pexels.com` URLs. Keep 3–4 landscape photos for the stage and plates, 1 portrait for the founder, and 9 product/room shots for the cards | The `?auto=compress&cs=tinysrgb&w=…&fm=jpg` query string and the `width/height` attributes |
| **4. Re-cut the hero** | Replace `assets/img/doctor-standing.webp` with your own `rembg` cut-out at ~1000px wide. Keep a subject that reads as a silhouette at 34% width | `plane--4` z `+145`, the `drop-shadow` pair, the `floaty` animation |
| **5. Re-word the menu** | Ten cards: change `h3`, the two-line summary, price, three meta chips, four "included" bullets and the fine-print line per card; update `data-cat` if you rename a category, and the filter counts in the `menu-bar` | The flip mechanics and the deep-link ids |
| **6. Re-point the lab** | `STAGES` copy for your own process (orthodontics → physiotherapy → cosmetic dentistry all fit). If your subject is not dental, swap the ten `.tooth` divs for ten `.tooth`-positioned nodes with your own CSS | The scrubber, play, ticks, and the preset press |
| **7. Adjust the desk** | `HOURS`, the address, the phone, `LABELS`, `PARAM_MAP`, and the FAQ copy | The wizard, validation, slot generation, `HOURS`-driven hours table |

**Other professions this drops into with copy only:** physiotherapy, dermatology, IVF and fertility,
paediatric clinic, veterinary practice, optometry, cosmetic dentistry, orthodontics, dental lab, wellness
spa, tattoo studio, barber, photographer, design studio, gallery, and any practice that has a menu of
services, a process page and a booking desk.

**If you flip to a "quiet" profession** (law, accounting, dermatology for a clinical audience): drop the
`.burst` elements, the conic rays and the flood polygons, set `--magenta` to an ink-neutral, and the same
layout becomes a clean editorial sheet without touching a single structural rule.

---

## 8. Accessibility and performance

- Landmarks: `header` / `main` / `footer`, one `h1` per page, `Skip to content` link.
- Every control is a real `button` or `a`: filters (`aria-pressed`), flips (two toggles + `inert` on the hidden
  face), ticks (`aria-current`), wizard steps (`aria-expanded` on FAQ, `aria-invalid` + `role="alert"` on errors).
- The drawer and the modal both trap `Tab`, restore focus on close, close on `Escape` and on backdrop click.
- The hidden 3D planes are decorative (`aria-hidden` where needed); the arch is `aria-hidden` and its state is
  mirrored in the range's `aria-valuetext` and the readout text.
- `prefers-reduced-motion`: reveals resolve instantly, the ticker and `floaty` stop, the stage drops its
  pointer engine, the counter jumps to its final value, play still works but steps at 1600ms.
- Contrast: ink `#0F172A` on paper `#F8FAFC` = 16.9:1; white on cobalt `#1D4ED8` = 6.0:1; ink on yellow
  `#FACC15` = 12.1:1. Magenta is used for fills, borders and stars, never for body text on paper.
- Cost: no fonts or scripts from a third party, no framework, no images above 1.6 MB, 13 files, ~0.96 MB of
  deployed text (fonts and cut-outs inlined), first paint on a cold csb.app URL under 1.5s locally.

---

## 9. Verification record

Local: `http://127.0.0.1:8781` (Python `http.server`) in headless Chromium via Playwright.

| Check | Result |
|---|---|
| Horizontal overflow, `1440×900` | `scrollWidth 1440 = clientWidth 1440` — 0px |
| Horizontal overflow, `390×844` | `390 = 390` — 0px (header CTA shortens to "Book" under 640px) |
| Horizontal overflow, `844×390` | `844 = 844` — 0px |
| Console errors | 0 across four pages (local and live) |
| Images | 12/12 per page, 20 unique, `complete && naturalWidth > 0` (live) |
| Drawer | opens, traps focus, closes on `Escape`, `aria-expanded` follows |
| Filters | six pills, live count, `?f=` writes and restores, arrow keys move focus |
| Flip cards | flips, `inert` swaps, `Escape` closes, one open at a time |
| Timeline | slider drag, tick jump, play/pause; teeth transform changes per stage |
| Presets | all four set `data-preset`, re-tint the page, update the legend |
| Wizard | date validation (past + Sundays disabled), slot validation, invalid phone/name blocked with `aria-invalid`, confirmation returns `VD-…` |
| FAQ | one row open, height animates, `aria-expanded` follows |
| Clock | "Closed — opens 10:00" at 03:5x IST, "Today" row highlighted, next opening 10:00 |

Live: `https://t3p64l.csb.app/` — screenshots at all three viewports in `vega-verify/shots/`, and the two
required captures at `downloads/vega-pop-dental-live.png` and `downloads/vega-pop-dental-treatments.png`.

---

## 10. Photography, type and licences

- **Photography**: Pexels free licence, no attribution required, no copyrighted Pinterest pins, no AI imagery.
  Photo ids used (20): 7422520 · 4687337 · 10896051 · 4687403 · 6627836 · 3762402 · 28470229 · 6502309 ·
  13207280 · 4386866 · 4687416 · 3762453 · 6502294 · 6809634 · 8191884 · 37458356 · 6809637 · 5794074 ·
  6473194 · 4562895.
- **Cut-outs**: made locally with `rembg` 2.0.92 (`u2net`), post-processed mask, trimmed to alpha bounding box,
  exported as WebP q86 — `doctor-standing`, `arch-model`, `goggles-tray`, `toothbrush`.
- **Type**: Barlow Condensed, Archivo, Inter Tight and Commit Mono, all under the SIL Open Font Licence,
  self-hosted as base64 `woff2` inside `assets/fonts.css` (no Google Fonts CDN, no network font request).
- **Everything else** — copy, illustrations, SVG map, the arch, the starbursts — is original to this template.
- The clinic, its staff, prices, reviews and registration number are fictional demo content.

---

## 11. Aliases

**Keywords:** pop art · popart · pop-art · pop culture · comic · comic book · halftone · Ben-Day · benday ·
dots · print · risograph · CMYK · duotone · ink · offset shadow · starburst · speech bubble · retro print ·
kidcore · bright · bold · vibrant · doctor · dentist · dental · clinic · medical · healthcare · wellness ·
orthodontist · orthodontic · clear aligners · invisalign-style · braces · teeth · smile · whitening ·
veneers · bonding · implants · hygiene · scaling · paediatric · kids · appointment · booking · schedule ·
four page · multipage · template · theme · landing page · portfolio · parallax · 3d · depth · cutout ·
transparent png · rembg · real photography · pexels · photoshop-free · static site · html css js ·
no framework · zero dependency · accessible · responsive

**Common misspellings and variants:** templete · tempalte · templat · portofolio · portfolo · parralax ·
paralax · parralex · halfton · halftown · halfton dots · banday · bendai · popculture · popculture art ·
pop-art doctor · pop art dentist · popart clinic · comic doctor · comic clinic · denter · dentist template ·
dental templete · docter · docter website · docters · denstist · denist · clinic templete · medical templete ·
helthcare · health care template · aligner · aligners · aliner · braces template · smile clinic · tooth ·
teeth site · cutout hero · cut out image · 3d hero · 4 page website · booking modal · appointment modal ·
faq accordion · timeline slider · duotone filter · print texture · halftone texture · bengay dots.
