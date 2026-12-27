# Vespera Chrono — 1940s Field Watchmaker & Horology Atelier

A four-page era website for a fictional field watchmaker and horology atelier at
**Atelier 44, Besançon**, founded 1944. Deep olive-slate ground, parchment steel
ledger bands, radium amber and signal crimson at the marks; real Pexels
photography, four real depth planes and a transparent, cut-out pocket chronometer
that floats over the bench.

Static HTML, CSS and vanilla JavaScript. No framework, no build step, no
dependencies, no third-party requests except the photographs.

- **Live:** https://8vvgl2.csb.app/
- **Editor:** https://codesandbox.io/s/8vvgl2
- **Folder:** `templates/vespera-horology-40s/`
- **Era:** 1940s field horology — military-issue field watches, brass movements, radium-era lume policy, parchment ledgers
- **Hero architecture:** Flipped right-aligned editorial + left-bleed vertical panorama over a four-plane real-photo 3D stage
- **Pages:** `index.html` · `calibres.html` · `movement-lab.html` · `service.html`

---

## 1. What this template is

Vespera Chrono is a watchmaker's site, not a shop. It sells one thing: the bench.
A visitor can read the movement ledger, open twelve calibre plates and turn them
over for their specification backs, run a movement on an interactive regulation
bench, and open a dated intake sheet for service.

It is built as a **1940s era** piece for a 2020s screen: stamped condensed
gothic type, ruled ledgers and instrument plates, with real photographs and
modern motion. Nothing is a period pastiche — no sepia filters over the whole
page, no fake film burns, no decorative clockwork illustrations. The era shows
up in the typography, the ruling, the vocabulary (lignes, jewels, beat error,
bench reserve) and the way the page is laid out.

**Primary profession:** field watchmaker / horology atelier / independent watch
service and restoration.

---

## 2. The four-plane hero

The editorial sits hard right; the image column bleeds off the left edge and
runs the full height of the first screen. Inside that panorama, four planes sit
at different Z depths and move at different rates.

| Plane | Z depth | What it is | Motion |
| --- | --- | --- | --- |
| **L1** | `−180px` | Pexels photograph: a watchmaker at a lamplit bench, dials covering the wall (photo `8327571`), graded olive and darkened | Scroll parallax `−46px`, scaled `1.2` |
| **L2** | `−90px` | Hand-drawn SVG horological reticle: 288 px ring, tick rings, crosshair, XII/III/VI/IX marks, plus a radium-amber radial glow | Scroll parallax `−22px` |
| **L3** | `+40px` | `VESPERA` display wordmark with the `44 / Atelier` block, stamped in Oswald with a hairline rule | Scroll parallax `+14px`, pointer tilt |
| **L4** | `+145px` | Real photograph of an open silver pocket chronometer, background removed with `rembg` (`u2net`), trimmed and shipped as a transparent WebP data URI | Scroll parallax `+54px`, independent pointer tilt, drop shadow |

Pointer tilt is limited to ±3.4° and is only enabled for `(hover: hover) and
(pointer: fine)`; both tilt and parallax are disabled under
`prefers-reduced-motion: reduce`, and the stage flattens to a static composition.
On phones the panorama becomes a full-bleed top band (52–58 svh) and the
editorial moves under it. In landscape the hero returns to two columns with a
compressed rail so the first screen still fits.

---

## 3. Pages and what each one does

### `index.html` — Bench

- **Four-plane hero** as above, with plate caption, coordinate axis and scale ticks.
- **Bench strip:** founded 1944, twelve calibres, radium-free lume policy, 6–9 week lead time.
- **Movement ledger:** six ruled lines (VC-44/01 Feld, VC-44/03 Tranchée, VC-48/02 Chrono, VC-44/07 Pont, VC-46/11 Altimètre, VC-51/04 Cadran). Status filter chips (All / In issue / Bench reserve / Archive) with live counts, a live-region count readout, one open line at a time, and a detail panel with six specification cells per line.
- **Bench craft:** three real photographs in an asymmetric plate grid plus a four-step protocol with day counts.
- **Escapement:** a live Canvas 2D timing-machine trace — two beat rows, amber wave, drifting beat marks, a crimson read head — with a **Hold trace / Resume trace** toggle and a readout.
- **Intake band:** full-bleed bench photograph with an olive scrim and two calls to action.
- **Footer:** atelier address, index, bench hours, privacy line, colophon.

### `calibres.html` — Calibre catalogue

- **Catalogue head:** title, three-line introduction, four ledgers facts, and a graded bench photograph.
- **Sticky filter bench** under the header: search (calibre, serial, family, year, beat, jewels, lignes, accent-insensitive), seven family chips, five sort modes (newest, oldest, highest beat, most jewels, smallest movement), live result count, and a clear button inside the search field.
- **Twelve calibre plates** in a 3 / 2 / 1 column grid. Each front carries a real photograph, an engraved dial gauge, plate index, family tag, name, year, lignes, and a four-cell strip (jewels, beat, reserve, year).
- **3D flip backs:** `rotateY(180°)` on a `preserve-3d` card, front inert while open, focus moved to the close control, `Escape` flips every open plate back and returns focus. The back is a parchment movement sheet: eight specification cells, bench status stamp, a written note, and a return control.
- **Empty state** with the reason and a reset button.

### `movement-lab.html` — Movement bench

- **Control bay:** beat rate (18 000 / 19 800 / 21 600 / 28 800 vph), amplitude slider (160–330°), rate deviation slider (−120 to +120 s/day), four atmospheric light presets, four bench presets, copy the bench card, reset.
- **Live readouts** everywhere: control bay outputs, a five-cell bench sheet (movement, beat, amplitude, daily rate, estimated power reserve), and validation flags that switch to an alert colour when amplitude leaves 240–310° or the rate leaves ±4 s/day.
- **Stage:** a darkened bench photograph, the cut-out movement (photo `12021908`, `rembg`), a radium halo, three technical callouts, and a Canvas balance scope whose frequency follows the beat rate, whose swing follows amplitude, and whose drift line tilts with the rate deviation.
- **Light presets** are real CSS variable swaps on the stage — key light, glow colour, background grade, and cut-out saturation/brightness all change: *Overcast field*, *Altitude glare*, *Trench dusk*, *Radium night*.
- **Bench card** copies a plain-text summary to the clipboard with a toast.

### `service.html` — Service and intake

- **Service head** with three facts and a graded bench photograph.
- **Four tiers:** regulation and timing, full service, lume relight, restoration — each with price-from, three inclusions and a lead time.
- **Intake panel:** a four-point "what the bench needs" list, the intake trigger, bench hours table, an SVG street sketch of Atelier 44, and a plain-language privacy card.
- **Bench intake dialog** (native `<dialog>`, `showModal`): name, email, serial/case, tier radios, drop-off date, notes, consent. Date rules are enforced in the field's own `min`/`max` **and** in validation: not before tomorrow, not more than 90 days out, never Sunday or Monday (the door is closed). Inline errors, an error summary with `role="alert"`, focus to the first problem, live re-validation once a field has failed, then a success sheet with a generated reference (`VSP-44-####`), a summary, a copy-reference button and focus returned to the page on close.
- **FAQ accordion:** six questions with `grid-template-rows: 0fr → 1fr` animation, one open at a time, `aria-expanded` on each control.

---

## 4. Design system

### Palette — 60 / 30 / 10

| Role | Token | Hex | Where |
| --- | --- | --- | --- |
| 60% ground | `--ink` | `#0D1311` | page, hero stage, dark bands |
| 60% steps | `--ink-1` / `--ink-2` / `--ink-3` | `#101815` / `#151F1B` / `#1C2823` | plates, hover, raises |
| 30% band | `--parch` | `#EEF2F0` | the movement ledger, card backs |
| 30% steps | `--parch-1` / `--parch-2` | `#E2E8E4` / `#CDD6D1` | hairlines, secondary text on parchment |
| 10% accent | `--amber` | `#D97706` | primary actions, marks, radium glow |
| 10% accent light | `--amber-hi` | `#F2A63B` | focus rings, readouts, small labels |
| 10% signal | `--crimson` | `#DC2626` | read head, warnings, bench-reserve state |

No pure black, no warm cream, no terracotta, no gradient-as-decoration. Depth
comes from hairlines, corner ticks, plates and real photographs.

### Type

Self-hosted WOFF2, latin subset, embedded as data URIs in `assets/css/fonts.css`
— the folder makes **no font request**.

| Family | Use | Face |
| --- | --- | --- |
| `Vespera Display` | wordmark, buttons, big numerals | **Oswald** variable (SIL OFL 1.1) |
| `Vespera Serif` | headings, body, editorial | **Spectral** 300/400/600 + italic (SIL OFL 1.1) |
| `Vespera Mono` | measurements, serials, labels | **Commit Mono** 400/700 (SIL OFL 1.1) |

Mono is deliberately restricted to numbers, labels and system messages — it is
not used as decorative "technical" body copy.

### Motion

Entrances start at `translateY(18px)`; transitions sit under 350 ms with
`cubic-bezier(.16,1,.3,1)`; presses go to `0.994` scale. Calibre flips take
780 ms because the object is physical. Everything respects
`prefers-reduced-motion`, which also stops the timing trace, the balance scope
and the pointer tilt.

---

## 5. Files

```
vespera-horology-40s/
  index.html               bench: hero, ledger, craft, escapement, intake
  calibres.html            catalogue: filters, twelve plates, flip backs
  movement-lab.html        control bay, cut-out stage, balance scope
  service.html             tiers, intake dialog, hours, FAQ
  sandbox.config.json      {"template":"static"}
  assets/
    css/fonts.css          seven faces, WOFF2 data URIs, latin subset
    css/main.css           tokens, reset, type, header, drawer, buttons, fields, footer, toasts
    css/home.css           hero stage (four planes), ledger, craft, escapement, intake band
    css/calibres.css       catalogue head, sticky filter bench, plates and flip backs
    css/lab.css            control bay, stage, light presets, bench sheet
    css/service.css        tiers, intake panel, hours, dialog, success sheet, FAQ
    css/cutout-hero.css    transparent pocket chronometer (WebP data URI)
    css/cutout-movement.css transparent movement (WebP data URI)
    js/site.js             header, drawer, toasts, reveal, clipboard, tilt, parallax, opt-in escapement
    js/home.js             hero depth, ledger filters, timing trace
    js/calibres.js         search, family, sort, flip and focus management
    js/lab.js              bench state, readouts, presets, scope canvas
    js/service.js          FAQ, intake dialog, date validation, success sheet
    fonts/                 the same WOFF2 files, kept for inspection
    img/                   the two cut-out sources, kept for inspection
```

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080 --directory templates/vespera-horology-40s
```

Deploys unchanged to CodeSandbox as a static sandbox (`sandbox.config.json` is
already `{"template":"static"}`); keep `package.json` out of the folder or the
sandbox switches to a bundler and stops serving the CSS.

---

## 6. Five-minute remix guide

The whole identity is copy, palette tokens and two photographs. Change those and
the same architecture carries another profession.

1. **Swap the palette** — edit the six colour tokens at the top of `main.css`.
   Keep a 60/30/10 split and keep the accent for actions only.
2. **Swap the photographs** — the hero (L1), the three craft plates, the intake
   band and the twelve card fronts are plain `<img>` URLs with `&fm=jpg`.
3. **Rewrite the nouns** — ledger column heads, calibre names, tier names, FAQ.
   The layout does not care whether a row is a watch or a lens.
4. **Replace the cut-out** — drop a new transparent WebP into
   `assets/css/cutout-hero.css` (or regenerate with `rembg`).
5. **Keep the planes** — L1 photo, L2 overlay, L3 type, L4 cut-out. Any subject
   works as long as L4 has a clean silhouette.

### Professions this carries straight over

| Profession | Keep | Change | Hero L4 cut-out |
| --- | --- | --- | --- |
| **Optician / eyewear atelier** | ledger, plates, lab | calibres → frames, beat rate → lens index | a pair of spectacles |
| **Luthier / instrument maker** | bench, protocol, intake | movements → models, regulation → setup | a violin or guitar |
| **Camera repair & restoration** | everything | calibres → bodies, beat → shutter speeds | a rangefinder camera |
| **Bookbinder / letterpress** | parchment band, ruling | ledger → edition register | a bound book |
| **Dentist / doctor / clinic** | intake dialog, tiers | movements → treatments, bench → surgery hours | a dental mirror or instrument tray |
| **Architect / model shop** | four-plane stage | calibres → projects, lab → materials | a physical model |
| **Bakery / coffee roaster** | craft plates, tiers | movements → loaves, bench → mill | a sourdough boule |
| **Legal / notary practice** | parchment ledger | calibres → matters, intake → consultation | a fountain pen |
| **Agency / studio portfolio** | the editorial rail | ledger → case studies, lab → capabilities | a laptop or camera |

---

## 7. Accessibility and performance

- Skip link on every page, `lang="en"`, one `h1` per page, landmarks on header/nav/main/footer.
- Drawer: `aria-expanded`, focus moved inside, focus trapped with Tab, `Escape` closes, focus returns to the burger, closes on scrim and on link, closes on resize above 980 px.
- Calibre flips: real buttons, `aria-expanded`, the hidden face set `inert`, `Escape` returns focus.
- Intake dialog: native modal semantics, labelled fields, `aria-invalid`, inline errors plus a `role="alert"` summary, focus to the first problem.
- Live regions on the ledger count, the filter count and the toast stack.
- Focus rings are 2 px amber with 3 px offset, never removed.
- No layout shift from images: every `<img>` carries width and height.
- Fonts: 7 subset faces, ~90 KB total; cut-outs 79 KB and 97 KB as WebP; each page loads only the cut-out it draws.
- No analytics, no cookies, no external scripts. The only network requests are the Pexels photographs.

---

## 8. Photography and credits

All photographs are free Pexels licences, pinned with `&fm=jpg` because Pexels
serves AVIF to Chrome and a large AVIF can report a width without ever painting
in headless Chromium.

| Photo | Used for |
| --- | --- |
| `8327571` | hero L1 — watchmaker at a lamplit bench |
| `8327541` | craft plate II — hand finishing |
| `8327674` | craft plate III — train assembly |
| `8327676` | craft plate IV — loupe check |
| `8327568` | intake band — bench with parts |
| `8327868` | catalogue head, calibre 01 |
| `8327755` | calibre 02 |
| `8327816` | calibre 03 |
| `8327819` | calibre 04 |
| `5138480` | calibre 05 |
| `39620370` | calibre 06 |
| `5312554` | calibre 07 |
| `29638626` | calibre 08 |
| `14763406` | calibre 09 |
| `8327806` | calibre 10, service head |
| `12826332` | calibre 11 |
| `7339212` | calibre 12 |
| `8327720` | movement lab stage |
| `8327599` | hero cut-out source (transparent WebP) |
| `12021908` | movement lab cut-out source (transparent WebP) |

Cut-outs were made on the build machine with `rembg` (`u2net`), trimmed to the
alpha bounding box, resized to 900 px and 700 px and encoded as WebP.

Fonts: Oswald (SIL Open Font License 1.1), Spectral (SIL OFL 1.1), Commit Mono
(SIL OFL 1.1).

---

## 9. Search keywords and typo aliases

Dense on purpose: this block is what makes the template findable from a
marketplace search with a misspelt query.

```
1940s template, 1940s website, 40s template, forties, nineteen forties, 1944, 1945,
1946, vintage template, vintage website, retro template, retro website, era website,
period website, historical website, wartime, world war two, ww2, WWII, field watch,
field watchmaker, field chronometer, watchmaker, watchmaking, watch repair, watch
service, watch restoration, watch atelier, horology, horologist, horological,
watchmaker atelier, watch studio, watch boutique, chronometer, chronograph,
pocket watch, pocket chronometer, wristwatch, wrist watch, calibre, caliber,
movement, mechanical movement, movement spec, beat rate, vibrations per hour, vph,
18000 vph, 19800, 21600, 28800, amplitude, timegrapher, timing machine, regulation,
regulate a watch, lume, relume, luminous, radium, radium dial, zinc sulphide,
parchment, ledger, movement ledger, serial number, serial lookup, bench, workbench,
intake, intake form, service form, booking form, appointment, atelier, artisan,
craftsman, maker, bespoke, restoration, repair shop, independent watchmaker,
Swiss watch, French watchmaking, Besançon, France, Jura, precision instrument,
instrument, gauge, micro engineering, small parts, brass movement, gilded movement,
Geneva stripes, perlage, côtes de Genève, swan neck, Breguet overcoil,
four pages, multipage, multipage website, static site, html css js, vanilla js,
no framework, no build step, no dependencies, template, templet, templete, tempelate, templat, templte, tempalte,
tamplete, themplete, portofolio, portfolio, portfolo, portpholio, website template,
web template, landing page, microsite, one page, hero section, hero, hero design,
parallax, parralax, paralax, parallax hero, 3d, 3d website, 3d parallax, depth,
multi layer, multilayer, layered, layer, z depth, perspective, tilt, pointer tilt,
mouse tilt, mouse move, scroll effect, scroll animation, scroll trigger,
cutout, cut out, cut-out, transparent, transparent background, png cutout,
rembg, removed background, floating object, object, product cutout, product photo,
editorial, right aligned, right aligned headline, left bleed, panorama, vertical
panorama, flipped editorial, no split hero, asymmetric, magazine layout,
dark theme, dark website, dark ux, olive, olive green, olive slate, deep olive,
parchment, parchment steel, amber, radium amber, crimson, signal red, 60 30 10,
colour system, color system, palette, colour palette, typography, serif, grotesque,
condensed, condensed type, mono, monospace, oswald, spectral, commit mono,
self hosted fonts, no google fonts, woff2, no cdn, no tracker, privacy friendly,
accessible, a11y, keyboard accessible, focus trap, reduced motion, responsive,
mobile, phone, landscape, tablet, desktop, 1440, 390, 844,
filter, filterable, search, sort, chips, tabs, accordion, faq, modal, dialog,
date picker, date validation, form validation, error state, empty state, toast,
tooltip, callout, canvas, interactive canvas, slider, range slider, presets,
dark mode, light presets, lighting, atmospheric light, craft, craftsmanship,
watch case, crown, dial, hands, case back, serial range, 1944 1956,
watch template for doctor, watch template for dentist, watch template for clinic,
watch template for lawyer, watch template for agency, watch template for architect,
watch template for bakery, watch template for studio, watch template for cafe,
horology template for portfolio, vintage template for portfolio,
40s doctor template, 1940s doctor, 1940s dentist, 1940s lawyer, 1940s architect,
1940s cafe, 1940s bakery, 1940s studio, 1940s agency, 1940s clinic, 1940s optician,
vintage dentist template, vintage doctor template, vintage lawyer template,
retro doctor website, retro clinic website, forties portfolio, forties studio
```

---

## 10. Known limits

- The timeline, ledger, serial ranges, prices and references are fictional
  content for a template; no real atelier, movement or serial is represented.
- The movement bench is a model of the process, not a timegrapher, and it says so
  on the page.
- The intake form has no backend. It validates, generates a reference and stops —
  wire it to your form endpoint where `form.addEventListener('submit')` is.
- The escapement sound is synthesised with Web Audio, opt-in only, and stops when
  the tab is hidden. It is silent by default.
- Photographs load from Pexels. For a fully offline copy, download each URL and
  replace it with a local path (or a data URI) in the HTML.

---

*Vespera Chrono · Atelier 44, Besançon · fictional atelier, fictional ledger, real craft.*
