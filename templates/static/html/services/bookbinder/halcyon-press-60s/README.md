# Halcyon Press — 1960s Swiss International Typographic Style / Brutalist bookbindery

A four-page template for a fictional Zürich bindery and architecture publisher, founded 1964. The era is the Swiss International Typographic Style of the mid-1960s crossed with brutalist concrete: hairline rules, tabular indices, asymmetric hierarchy, letterpress impressions, and photography that is always a real photograph — never a generated scene.

| | |
|---|---|
| **Template** | `halcyon-press-60s` |
| **Live preview** | https://fj95yd.csb.app/ |
| **Editor** | https://codesandbox.io/s/fj95yd |
| **Stack** | Static HTML + hand-written CSS + vanilla ES5-compatible JavaScript. No build step, no framework, no npm dependency, no external font CDN. |
| **Pages** | `index.html` · `editions.html` · `grid-lab.html` · `commission.html` |
| **Hosting** | CodeSandbox static sandbox (`sandbox.config.json` → `{"template": "static"}`) |
| **Photography** | Pexels, free licence, pinned with `&fm=jpg` (16 unique photographs across 20 image slots) |
| **Cut-out** | `assets/img/typewriter.webp` — Continental portable typewriter, background removed locally with `rembg` (`isnet-general-use`), 1000 px, 169 KB |
| **Fonts** | Archivo variable (width 62–125, weight 100–900) + IBM Plex Mono 400/500/600, self-hosted as WOFF2 data URIs |

---

## 1. What this template is for

Halcyon Press is a house that prints, sets and binds books about buildings. The template is built for anyone who sells something that has to look measured rather than decorated: architecture publishers, bookbinders, letterpress studios, editorial design offices, typography-led agencies, museum catalogues, print shops, small presses, and portfolio sites for graphic designers who want the 1960s Swiss argument rather than another dark SaaS landing page.

The whole site is an argument about the grid. The home page is an index, the catalogue is a plate deck, the third page is a working grid instrument, and the fourth is a commission form that ends in a reference number. Nothing on the site is decorative filler: every section states a measure, a stock, a press or a date.

**Era markers used deliberately**

- A twelve-column house grid with a 20 mm gutter, stated in the copy and demonstrable in the Grid lab.
- Tabular numerals throughout (`font-variant-numeric: tabular-nums lining-nums`).
- Hairlines at 1 px, never more; no drop shadows except on the photographs and the floating artefact.
- Vermilion only where a printer would put red: active rows, plate numbers, errors, the second colour on a specimen.
- German micro-labels (`Buchbinderei & Verlag`, `Pl. A`, `Raster`) beside English body copy, the way a Swiss catalogue printed for export reads.
- Letterpress type treatment on the display word: a hard extrusion of six 1 px shadows plus a chalk hairline on the top edge, imitating an impression in cotton paper.

---

## 2. Identity and palette

| Token | Hex | Share | Role |
|---|---|---|---|
| `--graphite` | `#0E1117` | ~60 % | Grounds: hero stage, studio band, rates, footer, grid-lab instrument |
| `--graphite-2` | `#151A22` | — | Panel fills inside graphite sections |
| `--graphite-3` | `#1E242E` | — | Hover and inset surfaces |
| `--chalk` | `#F8FAFC` | ~30 % | Paper: ledger, editions deck, process, FAQ, modal |
| `--chalk-2` | `#EDF0F4` | — | Card stock behind plate media |
| `--chalk-3` | `#DDE2E8` | — | Hairline-heavy areas, disabled paper |
| `--vermilion` | `#DC2626` | ~5 % | Signal: active plate bar, section marks, errors, toast dot, specimen field |
| `--cobalt` | `#1D4ED8` | ~5 % | Second colour: studio-band duotone tint, in-print state dots, baseline grid |

The palette is a cool system on purpose: no warm cream, no terracotta, no gold. The photographs are pushed to graphite with `filter: grayscale(1) contrast(1.1) brightness(.7…)`, so the only colour on any page is type and rule. The one exception is the studio band, where a cobalt radial tint sits over a duotone photograph — the "10 %" accent doing structural work.

**Type**

- Display: Archivo at `font-variation-settings: 'wdth' 84` and weight 700, tracked to `-.045em`; a second, narrower setting (`'wdth' 76`) for the outlined `64`.
- Text: Archivo 400–600 at `'wdth' 96–98`.
- Data: IBM Plex Mono 400/500, `letter-spacing: .06–.12em`, uppercase for labels, tabular numerals for all prices and plate numbers.
- Both families are inlined in `assets/fonts.css` as base64 WOFF2 (181 KB of CSS) so the static sandbox carries no `fonts.gstatic.com` request at runtime.

---

## 3. The hero: an index-first directory over a four-plane depth stage

The hero is **not** a two-column split. It is one full-bleed stage with the workshop index printed across its lower half. The directory rows (`01`–`06`) are the primary structure; the photograph, the grid sheet, the display type and the cut-out artefact are planes behind and in front of them.

| Plane | Z / offset | Content | Motion | Source |
|---|---|---|---|---|
| **L1** | `Z −180px` conceptually; implemented as `scale(1.04)` + `translateY(var(--sy) * .16)` | Real brutalist concrete photograph, duotoned to graphite | 0.16 × scroll | 6 Pexels plates, one per index row (see §7) |
| **L2** | `Z −90px`; `translateY(var(--sy) * .09)` | Swiss 12-column field + 32 px baseline sheet in screen blend, plus three architectural light shafts at 101° | 0.09 × scroll | Generated in CSS (no image) |
| **L3** | `Z +40px`; `translateY(var(--sy) * .05)` | `HALCYON` letterpress display type and the outlined `64`, in flow so the directory can never collide with it | 0.05 × scroll | Archivo variable |
| **L4** | `Z +145px`; `translateY((var(--sy) * -.22) + tilt)` | Cut-out Continental typewriter, floating with a vermilion registration frame offset behind it | −0.22 × scroll, ±8° pointer tilt, `perspective(1400px)` | `assets/img/typewriter.webp` |

The tilt is a lerped pointer loop (`--mx`, `--my` set on the figure, transform composed in CSS). Scroll parallax writes a single `--sy` custom property on the stage from one `requestAnimationFrame`; no library, no layout thrash.

**Index behaviour.** Each row is a real `<button>` with `aria-pressed`. Clicking selects a plate: the L1 photograph crossfades (0.9 s), the readout line under the directory changes with `aria-live="polite"`, and the row takes a vermilion 2 px bar plus a tinted background. On fine pointers, hovering or focusing a row previews its plate without changing the pressed state; leaving restores the committed plate. On touch, only the tap selects — no hover state to get stuck in.

---

## 4. Page anatomy

### `index.html`

| Section | What it does | Key classes |
|---|---|---|
| Stage | 4-plane depth hero, 100 svh | `.stage`, `.stage__plates`, `.stage__grid`, `.hero__type`, `.stage__cut` |
| Index legend | Live cue + house counts | `.index-legend` |
| Directory | Six department plates, `01`–`06` | `.directory`, `.dir-row` |
| Hero strip | Changing readout, catalogue link, scroll cue | `.hero__strip`, `.scroll-cue` |
| Monograph ledger | 8 entries, sortable, expandable colophon panels | `.ledger`, `.ledger__head`, `.ledger__row`, `.ledger__panel` |
| Studio band | Cobalt duotone photograph, house statement, four statistics | `.studio`, `.studio__plate`, `.stat` |
| Method | Four stages, vertical-rule columns | `.method__list`, `.method__item` |
| Signal | Commission call with terms | `.signal` |
| Colophon | Footer with address and colophon line | `.colophon` |

### `editions.html`

Filterable plate deck: nine editions, each a flip card whose reverse is the printer's colophon (format, extent, stock, binding, press, edition size, price) and a request link that carries `?item=` into the commission form.

- Series chips: All / Monographs / Prints / Bindings / Specimens.
- `In print only` flag chip, live count readout (`9 of 9 plates`), title search, four orderings (newest, oldest, price, title).
- Empty state with a reset control; filters close any open colophon so no `inert` face is left facing the viewer.
- Staggered deck: `nth-child(3n+2)` and `(3n+3)` carry different vertical offsets so the grid never reads as a uniform card wall; two columns below 980 px, one below 640 px.

### `grid-lab.html`

A working instrument, not a screenshot of one. Controls write CSS custom properties on a scaled A4 specimen:

| Control | Range | Effect |
|---|---|---|
| Columns | 3–12 | `--cols`; rebuilds the vermilion column fields |
| Gutter | 8–40 px | `--gutter` |
| Margin | 16–110 px | `--margin`; also the margin field overlay |
| Baseline | 8–32 px | `--baseline`; cobalt baseline grid |
| Type scale | 1.125 / 1.2 / 1.25 / 1.333 | `--scale`; title and body sizes |
| Paper stock | Chalk 120 / News 70 / Slate 250 / Carbon 90 (four of the eight held) | `--paper`, ink colour, newsprint fibre |
| Margin field / Baseline grid | toggles | Overlay visibility |
| House presets | Monograph / Index / Plate / Caption | Sets all six values at once |
| Copy the CSS | — | Writes a `:root` block to the clipboard and confirms in a toast |

Readouts are computed against the reference page, not the screen: A4 at 96 dpi (794 × 1123 px), measure in characters at a 9.5 pt body, live area and margins in millimetres, columns per block, and the active stock. The preview is the same page scaled by `--k = sheetWidth / 794`, so a proof on a phone shows the same proportions as on a monitor.

### `commission.html`

- Four-stage process strip with week ranges, and a rate table (four formats, from CHF 980 to CHF 4,800) that states what is and is not included.
- Six-question FAQ, one panel open at a time, `aria-expanded` + grid-rows animation.
- Three-step commission modal: contact → the book → the brief.

| Step | Validated | Error behaviour |
|---|---|---|
| 1 | Name ≥ 2 characters, email pattern | Inline `.err`, `aria-invalid`, focus moves to the first bad field |
| 2 | Format radio required, edition size 50–2,000 | Group flagged with `aria-invalid`, quantity field focused |
| 3 | Notes ≥ 12 characters | Summary block is filled from the previous steps before the check |

On submit the form is replaced by a reference (`HP-64-0000`) and the modal can be closed with Escape; focus returns to the button that opened it, and reopening resets to step 1 with the requested edition preserved. Scroll is locked while open, and Tab is trapped inside the panel.

---

## 5. Chrome and shared behaviour

- **Masthead** — fixed, transparent over the hero, condensing to a 64 px graphite bar on scroll; on pages without a hero it is solid from load.
- **Drawer** — below 900 px the nav is replaced by an index drawer: full-height graphite sheet, numbered links with German subtitles, focus trap, Escape to close, scroll lock, focus restored to the trigger, `hidden` after the transition.
- **Reduced motion** — parallax and tilt are not started; reveals appear immediately; the flip and drawer become instant rather than inverted.
- **Reveals** — `[data-reveal]` with `IntersectionObserver`, one-way, 8 % root margin.
- **Contrast** — body ink on chalk is 17:1; chalk on graphite 16:1; the smallest mono label is 9.5 px at 0.62 opacity on graphite (≥ 4.5:1) and is never the only carrier of meaning.

---

## 6. Component inventory

Copy any block between the markers in the page source; all styling is in `assets/css/`.

| Component | Where | Notes |
|---|---|---|
| Depth stage with parallax planes | `home.css` `.stage*`, `home.js` | One `--sy` variable drives four planes |
| Pointer-tilt cut-out | `.stage__cut`, `home.js` | `preserve-3d`, `--mx` / `--my` |
| Index-first directory row | `.dir-row` | Grid: number, name, role, plate, arrow |
| Tabular ledger with colophon panels | `.ledger__*` | Shared grid template between head and rows |
| Sort control group | `.sorter` | `aria-pressed`, DOM reorder |
| Statistic cell | `.stat` | Number + superscript unit + mono caption |
| Section head (two-column, rule) | `base.css` `.sec-head` | Used on every page |
| Plate card with 3D flip | `.plate-card`, `.face`, `editions.js` | `backface-visibility`, `inert` faces |
| Filter chip / flag chip | `.chip`, `.chip--flag` | `aria-pressed` |
| Search field, native select, custom chevron | `.search`, `.select` | No JavaScript dropdown |
| Specimen sheet | `.sheet`, `.sheet__grid`, `gridlab.js` | Scaled A4, generated fields |
| Range control with output | `.ctrl`, `input[type=range]` | Vermilion square thumb |
| Stock button with paper chip | `.stock` | Four held papers |
| Three-step modal with validation | `.modal`, `commission.js` | Focus trap, step progress, summary |
| FAQ accordion | `.faq__q`, `.faq__panel` | One open at a time |
| Toast | `.toast` | `role="status"` |
| Colophon footer | `.colophon` | Address, links, colophon line |

---

## 7. Photography ledger

All twelve photographs are Pexels, free for commercial use under the Pexels licence, pinned with `&fm=jpg` so Chrome receives JPEG rather than AVIF (headless Chromium reports `naturalWidth` on AVIF and then fails to paint it).

| Use | Photo ID | Subject |
|---|---|---|
| Hero plate 01 · Edifice | `3188582` | Curved concrete shell |
| Hero plate 02 · Letterpress | `4140941` | Heidelberg cylinder |
| Hero plate 03 · Type archive | `31211171` | Metal foundry sorts |
| Hero plate 04 · Paper store | `20062956` | Layers of paper, edge-on |
| Hero plate 05 · Reading room | `16103704` | Modern library reading room |
| Hero plate 06 · Drawing office | `17077374` | Drafting table, tools |
| Studio band | `38419579` | Brutalist tower façade, black and white |
| Editions · Concrete Measures | `11673953` | Concrete slab façade |
| Editions · Twelve Columns | `20062955` | Dark paper stack |
| Editions · Type Case 96 | `37406186` | Type tray, loose sorts |
| Editions · Zürich Pavilions | `6614835` | Architectural model |
| Editions · Blueprint Folio | `11269741` | Drawing, steel rule |
| Editions · Impression Book | `4140916` | Letterpress forme on the bench |
| Editions · Reading Room Index | `18194756` | Library, high view, monochrome |
| Editions · Paper Standard | `4219043` | Bound book edges |
| Editions · Section Prints | `11911071` | Books lit against black |
| Grid lab band | `20062956` | Paper layers (reused) |
| Grid lab specimen | `11673953` | Concrete (reused, inline plate) |
| Commission quote band | `4140916` | Letterpress forme (reused) |

The hero cut-out is a Pexels photograph (`102100`, Continental typewriter on a white surface) with its background removed locally — `rembg` with the `isnet-general-use` model, `post_process_mask=True`, trimmed to the alpha bounding box, exported to WebP at quality 78. No Pinterest pin and no generated image is used anywhere.

---

## 8. Remix in five minutes

Change one page's brand first, then the index, then the palette tokens. Nothing else has to move.

1. **Find and replace** `Halcyon Press` → your name, `Halcyon` → your display word (keep it under eight characters so it holds one line), `64` → your founding year.
2. **Palette** — edit the six tokens at the top of `assets/css/base.css`. Keep the 60/30/10 shares: one ground, one paper, one signal, and one second colour used once.
3. **Index rows** — the six `[data-plate-btn]` buttons and the `COPY` object in `assets/js/home.js` are the only two places that hold plate names. Keep the numbers (`Pl. 01`…`06`) in sync.
4. **Ledger** — duplicate a `<li class="ledger__row">`, change `data-year`, `data-title`, `data-price` (the sorters read these), the panel id and the request slug.
5. **Editions deck** — duplicate a `.plate-item`, set `data-series`, `data-year`, `data-price`, `data-title`, `data-state` (`in` / `few` / `out`), swap the image URL and the colophon `<dl>`.
6. **Commission** — the `ITEMS` map in `commission.js` translates catalogue slugs into titles; the rates table and FAQ are plain markup.
7. **Deploy** — keep `sandbox.config.json` at `{"template": "static"}`, omit `package.json`, and inline the cut-out as a data URI if you use the CodeSandbox Define API (it stores text only).

**Six professions that work with the same shell**

| Profession | Display word | Six plates become | Ledger columns |
|---|---|---|---|
| Architecture publisher | `HALCYON` → `ATLAS` | Edifice, Plan room, Press, Paper, Archive, Studio | Title, Series, Format, Year, Price, State |
| Bookbinder / bindery | `BINDERY` | Bench, Sewing, Press, Leather, Paper, Finishing | Title, Binding, Format, Year, Price, State |
| Letterpress / print studio | `PRESS` | Press room, Type, Ink, Paper, Proofing, Dispatch | Job, Client, Format, Run, Price, State |
| Editorial design office | `EDITORIAL` | Studio, Library, Grid, Archive, Desk, Press | Project, Client, Format, Year, Fee, State |
| Museum / gallery publications | `CATALOGUE` | Gallery, Store, Print room, Archive, Bindery, Desk | Title, Exhibition, Format, Year, Price, State |
| Typography-led agency | `TYPEHOUSE` | Studio, Specimen, Grid, Proof, Archive, Desk | Project, Client, Scope, Year, Fee, State |

For a studio rather than a publisher, the optional move is to re-point the commission form's step 2 (`What are we making?`) from book formats to project types and leave the rest of the instrument intact.

---

## 9. Verification (2026-12-15)

Headless Chromium against the live `csb.app` URL, at `1440×900`, `390×844` and `844×390`:

| Check | Result |
|---|---|
| Horizontal overflow, all 4 pages × 3 viewports | 0 px (12/12) |
| App console errors / page errors | 0 across 18 page loads (CodeSandbox host-origin phishing CORS and 400s filtered — they are not app errors) |
| Images painted (`naturalWidth > 0`) | 60/60 image slots across 12 page loads, 0 broken |
| Directory plates `01`–`06` | Plate 03 selected, `aria-pressed` true, readout line updated |
| Ledger colophon open / Escape / sorters | Panel 115 px → 0; price order 48 / 64 / 96; title and year orders verified |
| Drawer at 390 px | Opens, `aria-expanded` true, scroll lock; Escape closes, `hidden` restored |
| Editions series chips | Monographs 3 · Prints 2 · Bindings 3 · Specimens 1 · All 9 |
| In-print flag / search / empty state / reset | 8 of 9 · 0 of 9 with empty state · reset back to 9 of 9 |
| Editions orderings | Newest, oldest, price and title all re-order the deck |
| Flips | 9 of 9 cards open and close from the back button; front face `inert`; Escape unflips |
| Grid lab presets | Monograph 8 · Index 12 · Plate 6 · Caption 4 generated fields |
| Grid lab stocks / type scales | Four papers switch the sheet and ink; 1.125 / 1.2 / 1.25 / 1.333 all re-cut the title |
| Grid lab range extremes | Columns 3→12, gutter 8→40, margin 16→110, baseline 8→32 all recompute the readout |
| Margin field / baseline toggles | Overlays off and on |
| Copy the CSS | Clipboard received the six-value `:root` block, toast confirmed |
| Commission modal | Step 1 errors, step 2 gate, back/next, all four formats, trim select, month field, step 3 summary, reference issued, footer and steps hidden |
| Requested edition | `?item=` chip shown and cleared, carried into the modal field |
| FAQ | All six panels open, one at a time, `aria-expanded` and heights confirmed |

Screenshots: `downloads/halcyon-press-60s-live.png`, `downloads/halcyon-press-60s-editions.png`.

---

## 10. Search keywords and typo aliases

Dense on purpose: this block exists so the template can be found from a site search that is misspelt, partial or spoken.

**Era** — 1960s, 1960's, 60s, 60's, sixties, mid-century, midcentury, Swiss style, Swiss International Style, International Typographic Style, Swiss school, Basel, Zürich school, modernist, modernity, brutalist, brutalism, neo-brutalist, neobrutalism, concrete, béton brut, letterpress, letter press, print era, analog print, analog design, pre-digital, type specimen, specimen book, poster era, grid era, functionalism, Helvetica era, grotesque, Akzidenz.

**Typos** — templete, templat, templatee, tempalte, portofolio, portfoli, portfoilio, potfolio, portoflio, parralax, paralax, parallaxs, parrallax, cutout, cut-out, cut out, cuttout, brutlist, brutalis, brutallist, swis, swizz, swiss-typographic, typographik, typografy, architechture, architeture, archtecture, arhitecture, publising, publishng, editiorial, edtorial, book binding, bookbinder, book-bindery, bindary, bindery, lettepress, letterpres, monogragh, monograph, mono graph, catalouge, cataloge, comission, commision, commision, indexx, indx, gird, gridd, halcyon, halcyone, halcyonn press, halcyon-press, zurich, zuerich, zürich, chf, swiss franc, 1964.

**Profession** — architecture publisher, architecture books, architecture monograph, architectural print, publishing house, small press, independent publisher, art book, catalogue raisonné, exhibition catalogue, museum publication, bookbinder, bookbinding, bindery, hand binding, edition binding, sewn binding, exposed spine, case binding, quarter cloth, linen tape, letterpress printer, letterpress studio, print shop, typesetter, typographer, type foundry, foundry sorts, movable type, metal type, Heidelberg, cylinder press, proofing press, imposition, makeready, colophon, deckle, grain direction, paper stock, grammage, chalk stock, newsprint, carbon paper, Swiss brochure, perfect bound, thread-sewn, edition of 600, numbered edition, editorial design, editorial office, design studio, graphic design agency, design agency, brand studio, type-led agency.

**Structure / feature** — hero, index-first hero, index directory, plate index, tabular index, data ledger, sortable ledger, accordion colophon, book colophon, 3D flip card, flip card, card flip, staggered plate deck, deck, grid overlay, baseline grid, column grid, margin field, twelve columns, type scale, paper stock switcher, preset switcher, live preview, copy CSS, clipboard, toast, modal, multi-step form, form validation, inline errors, commission form, rates table, pricing table, FAQ accordion, drawer menu, hamburger, full-screen menu, parallax, multi-layer parallax, four-plane stage, depth stage, pointer tilt, floating cutout, transparent cutout, rembg, registration marks, crop marks, hairlines, tabular numerals, letterpress impression, 3D type, outlined type.

**Also** — portfolio, portofolio, personal site, studio site, four pages, four-page site, static site, no build step, vanilla JavaScript, no framework, CodeSandbox, csb.app, data URI fonts, self-hosted fonts, Pexels photography, free stock photos, responsive, mobile drawer, landscape, reduced motion, accessible accordion, focus trap, `aria-pressed`, `aria-expanded`, `inert`.

---

## 11. Licence and credits

- Template code: free to reuse and modify in your own projects.
- Archivo (Omnibus-Type) and IBM Plex Mono (IBM): SIL Open Font Licence 1.1, inlined as WOFF2 data URIs.
- Photographs: Pexels licence — free for commercial use, no attribution required; the IDs above are the record of provenance.
- Cut-out: derived from Pexels photo `102100`, background removed locally.
- All names, copy, prices, addresses and reference numbers are fictional; `studio@halcyonpress.example` is not a working mailbox.
