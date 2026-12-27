# Bellini & Co. — Macchine per Caffè, Milano 1958

A four-page **1950s Mid-Century Modern / Italian industrial** website for a fictional Milanese espresso-machine atelier and roastery: lever and boiler machines, a roast ledger, a nine-bar brew lab, and a tasting bar with a three-step booking dialog. Real Pexels photography, a four-plane 3D hero stage, and a `rembg` cut-out that floats in front of the type.

**Live:** https://d9hhsz.csb.app/ · **Editor:** https://codesandbox.io/s/d9hhsz · **Source:** `templates/bellini-midcentury-50s/`

---

## 1. Identity

| | |
|---|---|
| Brand | **Bellini & Co.** — *Macchine per caffè · Milano · dal 1958* |
| World | Via Melzo 12, Milan. A courtyard workshop that casts, chromes and wires lever machines by hand, roasts eight lots a week, and serves three tasting flights a day at a nine-seat bar. |
| Era | 1950s Mid-Century Modern — Eames/Olivetti/Milanese industrial. Atomic and boomerang curves, brushed-chrome telemetry, tight grotesk display, mustard labels, teal/coral enamel accents. |
| Language | Italian (site copy), English (this README) |
| Pages | `index.html` (Atelier) · `machines.html` (Macchine) · `roast-lab.html` (Laboratorio) · `tasting.html` (Assaggio) |
| Size | 17 files, 588 KB on disk · 16 files / 694 K characters in the deployed static sandbox |
| Stack | Hand-written HTML + CSS + ES modules, no framework, no build step, no external CSS/JS CDN. One local binary: the cut-out (`assets/img/moka.webp`). |
| Fonts | Self-hosted WOFF2 as data URIs (`assets/fonts.css`): **League Spartan** (display), **Instrument Sans** (text, variable), **Space Mono** (telemetry). All SIL OFL 1.1. |
| Photography | Pexels Free License, 17 photographs, every URL pinned `&fm=jpg`. Provenance ledger in §8. |

---

## 2. The hero stage — flipped right editorial over four planes

The brief banned the left-text/right-image split. The hero is an **asymmetric flipped editorial**: a full-bleed vertical photo panorama bleeds off the left edge, the display word `BELLINI · 58` and every text line are right-aligned to the right margin, and the columns are deliberately unequal (42 vw / 58 vw) so the composition reads as one photograph with type laid over it, not as two boxes.

| Plane | Z | Element | Asset / technique |
|---|---|---|---|
| **L1** | −180 px | Left-bleed vertical panorama, three crossfading plates | Pexels `34337584` (chrome lever machine + cups, portrait), `37749569` (teal-tile bar), `34654509` (retro café corner). `object-fit:cover`, warm grade, `translate3d(0, var(--py))` scroll parallax, 1.1 s opacity crossfade driven by three `aria-pressed` dot buttons. |
| **L2** | −90 px | Mid-century lattice + golden-hour rim | Two CSS planes: an 80 px grid with a radial "orbit" motif masked top/bottom, and a `screen`-blend warm rim (mustard from top-right, teal bottom-left) over the photograph. |
| **L3** | +40 px | `BELLINI · 58` display typography | League Spartan 800, `clamp(78px, 9.6vw, 152px)`, `-0.045em`, coral interpunct, `58` in 1.4 px `-webkit-text-stroke` outline. Right-aligned, `white-space:nowrap`. |
| **L4** | +145 px | `rembg` cut-out: black moka with steam | `assets/img/moka.webp` (1040 × 1327, alpha), bottom-anchored at the panorama seam, `drop-shadow` ×2, pointer tilt (`perspective(900px) rotateY ±9° / rotateX ±6°`, fine pointers only) plus `--cutY` scroll parallax. |

Under the stage: a telemetry strip (`9 bar · 58 mm · 5 L · settimanale · una mano · fuso a mano · otto lotti`) that scrolls horizontally on narrow screens without touching page width.

**Cut-out pipeline** (reproducible):

```bash
python3 -c "from rembg import remove, new_session; from PIL import Image; \
s=new_session('u2net'); im=Image.open('src/40175095.jpg').convert('RGBA'); \
out=remove(im, session=s).crop(remove(im, session=s).getbbox()); \
out.resize((1040, round(out.height*1040/out.width)), Image.LANCZOS).save('moka.webp','WEBP',quality=90,method=6)"
```

Source photo: Pexels `40175095` (Bastian Riccardi) — a moka on a grey seamless with real steam, which is why the cut separates cleanly without halos.

---

## 3. Component inventory

### `index.html` — Atelier
- Hero stage (3 plates, lattice, rim, display word, cut-out, spec notes, 3-stat meta strip, 2 CTAs)
- Telemetry strip
- Manifesto: ghost `1958` numeral, two-paragraph atelier copy, **photo stack** (4:3 tall + square overlay with a 5 px chalk frame + a coral `1958` plate note), teal boomerang flourish, four-fact rule
- Banco band: full-bleed roastery photo, duotone gradient, pull quote with italic mustard clause
- Stats band: four oversized figures on chalk (9 / 8 / 7 / 1) with hairline dividers
- **Roast ledger**: 8 lots, 4 filter chips, 3 sorters, accordion panels with tasting note, tasting pills, 6-field spec grid, per-lot CTA to the booking dialog
- **Machine rail**: horizontal snap rail, 4 cards, prev/next arrows + progress bar
- Visit band: hours table, address, two CTAs, two thin mustard/coral arcs
- Footer (3 link columns, credits, licence line)

### `machines.html` — Macchine
- Catalogue head with architectural arc drawing + live family counts (9 / 4 / 3 / 2)
- **Sticky filter bar**: 4 family chips, search field, sort select (year ↑↓, boiler ↑↓), live `n di 9` counter
- **9 flip cards**: photo front (5:6 → 4:5 at ≥1180), index stamp, family badge, year/groups/boiler meta, one-line story, price, `Scheda` pill; spec back with 8-row table, finish swatches (cromo, crema, turchese, corallo, notte), dossier CTA, `Torna alla foto`
- Empty state with reset
- Officina band (chalk): restauro / ricambi / manutenzione with prices + two CTAs

### `roast-lab.html` — Laboratorio
- Instrument panel split 1.55 / 0.95: **chalk chart card** (SVG roast curve, first-crack marker, drop point, axis in °C / minutes, pressure gauge with needle and two live figures) and **dark control column** (verdict pill, 4 range sliders, 6 readouts, 4 profile bars, copy/reset)
- 5 preset chips (also clickable as table rows below): Milano 1958, Leva turbo, Chiaro nordico, Roma scuro, Decaffeinato lento
- Protocol: four steps, then the five recipe sheets and a roaster-drum photo

### `tasting.html` — Assaggio
- Head with a live "next free bar" counter computed from the real date (skips Sunday/Monday)
- Three flight cards (€14 / €26 / €180) with inclusion lists and a booking button each
- The bar band: photo, copy, four-row bar spec
- Showroom: illustrative SVG block map (streets, courtyard, dashed route, `BELLINI` pin), hours, metro line
- FAQ: six accordion questions
- **Booking dialog**: three steps + confirmation, described in §4

---

## 4. Interaction & state inventory

Everything below is wired and was exercised on the live URL (§11).

| Page | Control | Behaviour |
|---|---|---|
| all | Index drawer | Opens from the masthead under 980 px, focus moves to the first item, `aria-expanded`, body scroll lock, Escape closes and returns focus, closes on link click, auto-closes on resize. |
| all | `Suono` toggle | Opt-in Web Audio: filtered-noise steam with a slow gain wander, 47 Hz saw pump with tremolo, portafilter knock + steam purge every 7–14 s. Nothing runs until pressed; second press ramps to zero. `aria-pressed` + label change. |
| all | Reveal on scroll | IntersectionObserver, disabled under `prefers-reduced-motion`. |
| all | Toast | `role="status"`, chalk pill, used by copy/booking actions. |
| index | Plate dots | Crossfade the three panorama plates, update `01–03` index and the photographer credit. |
| index | Ledger chips | Filter by monorigine (6) / miscela (1) / decaffeinato (1) / tutti (8). |
| index | Ledger sorters | Registro, Nome (A–Z), Tostatura (light → dark) — real DOM reorder. |
| index | Ledger rows | Accordion (one open at a time), `aria-expanded` + `aria-controls`, plus sign rotates, left rule turns mustard. |
| index | Rail arrows | Scroll by one card, progress bar tracks visible fraction, arrows disable at the ends, snap with `scroll-padding`. |
| machines | Chips / search / sort | Combined filter (family AND query AND order), live count, empty state, reset restores 9 and refocuses search. |
| machines | `Scheda` / card back | 3D `rotateY(180deg)` flip, `inert` swapped between faces, Escape closes, focus moves into the back and back to the pill on close, one card open at a time. |
| machines | Deep link | `#leva-58`, `#sirena`, … clears filters if needed, scrolls the card into view, flashes a mustard frame. |
| roast-lab | Presets | Set all four sliders + the roast curve; chips and table rows stay in sync via `aria-pressed`. |
| roast-lab | 4 sliders | Pressure 4–12 bar (gauge needle), dose 14–22 g, temperature 88–96 °C, time 20–38 s → shot weight, ratio, flow, TDS, extraction yield, four profile bars, verdict (sotto-estratta / regolare / sovra-estratta). |
| roast-lab | `Copia ricetta` | Writes a six-line recipe to the clipboard (async API with `execCommand` fallback) and toasts. |
| tasting | Flight buttons | Open the dialog with that flight preselected. |
| tasting | Dialog step 1 | Date min = tomorrow, max = +60 days, Sunday/Monday rejected with an Italian message, time slots rebuilt per weekday (Saturday = morning only), guests 1–8, leva privata capped at 4. |
| tasting | Dialog step 2 | Flight radios, machine select (nine editions), notes; over-4 guests on leva falls back to volo lungo with a toast. |
| tasting | Dialog step 3 | Name, email, phone, consent validated with inline errors; live summary (Italian weekday date, slot, guests, flight, machine, total €). |
| tasting | Confirm | Issues a `BL-####` reference and a personalised confirmation line; `Chiudi` / Escape / scrim close; focus returns to the opener. |
| tasting | `?machine=` / `?lot=` | Prefills the select or the notes and opens the dialog — how the catalogue's "Richiedi dossier" links land. |
| tasting | FAQ | Six panels, one open at a time. |

---

## 5. Palette and type

Roles follow 60-30-10, and buttons carry their own colours (coral primary, teal secondary, chalk ghost, ink on light).

| Token | Hex | Share | Use |
|---|---|---|---|
| `--ink` Deep Walnut-Slate | `#141214` | 60 % | Page ground, hero, ledger, footer |
| `--chalk` Cool Chalk | `#F5F6F8` | 30 % | Manifesto, stats, officina, instrument card, dialog |
| `--turq` Mid-Century Turquoise | `#0D9488` | ~4 % | Secondary buttons, chart line, meters (chiaro), boomerang |
| `--coral` Signal Coral | `#F43F5E` | ~3 % | Primary buttons, interpunct, marks, scuro meters |
| `--mustard` Mustard | `#EAB308` | ~3 % | Eyebrows, numerals, labels, active states, first crack |
| `--ink-2 / --ink-3` | `#1B181B` / `#262229` | — | Raised cards, drawer, hover fills |

Type: `League Spartan` 800 for display (`.h1` 152 px max, line-height .84–.92, −0.045em), `Instrument Sans` 400–700 for text (15–20 px, 1.5–1.62), `Space Mono` 400/700 at 8–12 px / 0.1–0.22em for every label, figure, price and axis. No Google Fonts request at runtime — `assets/fonts.css` carries five base64 WOFF2 faces (160 KB).

Motifs: archived chrome rule (a 9-stop gradient), atomic dot marks, boomerang stroke, architectural arcs, 2.6 px halftone screen on photography, 5 px chalk frames on overlay prints.

---

## 6. Layout & responsive rules

| Breakpoint | Behaviour |
|---|---|
| < 620 px | Single column. Hero: 44 vh panorama band, copy below right-aligned, cut-out anchored to the band's bottom-right, caption hidden. Masthead: sound label hidden, brand mark 30 px. Ledger rows become three stacked lines. Instrument stacks chart over controls. |
| ≥ 620 px | 2-up catalogue, 3-up flights, dialog centred with 6 px radius, showroom two columns. |
| ≥ 700 px | Ledger becomes a 6-column table row, manifesto becomes a 12-column collage, stats 4-up, rail cards 250–330 px. |
| ≥ 900–980 px | Desktop hero (42 vw panorama column, 92 svh stage), full nav replaces the drawer button, instrument 1.55/0.95, catalogue 2-up at 600 → 3-up at 1180. |
| ≤ 560 px height & ≥ 640 px width (landscape phones) | Hero compresses to a single screen (stage 379 px at 844 × 390): notes hidden, lede 13.5 px, CTAs forced to one row, cut-out moved up. |

Tested at **1440 × 900, 390 × 844, 844 × 390** with 0 px horizontal overflow on every page (§11).

---

## 7. Accessibility

Skip link, one `<h1>` per page, landmark regions, `aria-current` on nav, visible `:focus-visible` mustard ring, `inert` on flip-card faces, `aria-expanded`/`aria-controls` on every accordion, `aria-pressed` on chips/toggles/plates, `aria-live` on ledger count, verdict, dialog progress and toast, labelled form fields with inline error text, `role="dialog" aria-modal="true"` with a Tab trap and focus return, `prefers-reduced-motion` disables parallax, tilt, reveal and smooth scroll. Colour pairs meet AA at body sizes; the coral is paired with ink text, not chalk.

---

## 8. Photography provenance (Pexels Free License)

| # | Pexels ID | File | Subject | Where | Photographer |
|---|---|---|---|---|---|
| 1 | 34337584 | `34337584.jpeg` | Chrome lever machine, cups on the grid, portrait | Hero plate 1 · catalogue Leva 58 | Anhelina Vasylyk |
| 2 | 37749569 | `37749569.jpeg` | Teal-tile bar, bentwood stools, globe lamps | Hero plate 2 | Bedia |
| 3 | 34654509 | `34654509.jpeg` | Retro café corner: tripod spotlight, typewriter, cameras | Hero plate 3 · manifesto tall | Việt Anh Nguyễn |
| 4 | 27729375 | `27729375.jpeg` | Lever machine + grinder on white brick | Manifesto tall alt · catalogue Cinquantotto | Alexander Mass |
| 5 | 30946791 | `30946791.jpeg` | Cream retro machine on marble | Manifesto square · catalogue Atomica | Mohammad abasi |
| 6 | 6612572 | `6612572.jpeg` | Espresso bar in backlight, cups in a row | Manifesto square alt · catalogue Caldaia 12 | Pavel Danilyuk |
| 7 | 37540263 | `37540263.jpeg` | Roaster at the drum, golden light | Banco band | Betül Üstün |
| 8 | 37540270 | `37540270.jpeg` | Beans inside the drum, top-down | Lab recipe column | Betül Üstün |
| 9 | 20156845 | `20156845.jpeg` | Colourful machine in a café | Rail · catalogue Sirena | Masud Allahverdizade |
| 10 | 36040629 | `36040629.jpeg` | Cream machine, gauge, lever | Rail · catalogue Caldaia 6 | Pew Nguyen |
| 11 | 36040628 | `36040628.jpeg` | Pale machine pulling a shot | Catalogue Pistone Minor | Pew Nguyen |
| 12 | 7577033 | `7577033.jpeg` | B/W manometer close-up | Rail · catalogue Notturno | Dongjie Chen |
| 13 | 12155110 | `12155110.jpeg` | Group heads and steam wands | Rail · catalogue Leva 58 Doppia | YOUSIF |
| 14 | 6612577 | `6612577.jpeg` | Black and silver machine, café | Catalogue Caldaia 12 | Pavel Danilyuk |
| 15 | 35411022 | `35411022.jpeg` | Dark wood counter, bottles, machine | Visit band | Züleyha Gül |
| 16 | 15924271 | `15924271.jpeg` | Barista at a bright counter | Tasting bar band | senanur ulusoy |
| 17 | 40175095 | `moka.webp` | Moka pot with steam on grey seamless → `rembg` cut-out | Hero plane L4 | Bastian Riccardi |

URL shape: `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={900|1000|1100|1200|1400|1600}&fm=jpg`. `&fm=jpg` is mandatory — Pexels otherwise negotiates AVIF, which headless Chromium can report as unpainted.

---

## 9. Deploy notes (CodeSandbox static Define API)

```bash
python3 bellini-verify/deploy.py     # → sandbox id, live URL, editor URL
```

- `POST https://codesandbox.io/api/v1/sandboxes/define?json=1` with `{"files":{...}}`; no account needed; each run creates a **new** id (create-only), so only the id in `bellini-verify/deploy.json` should be shared.
- `sandbox.config.json` = `{"template":"static"}`. **Do not** upload `package.json` or Vite configs — CodeSandbox would switch to bundler mode and serve HTML fallbacks for CSS.
- The API stores text only, so `deploy.py` replaces `assets/img/moka.webp` with a `data:image/webp;base64,…` URI before upload and asserts the binary never appears as a file. `README.md` is excluded from the payload.
- First visit to a fresh `*.csb.app` origin shows the host's "Yes, proceed to preview" prompt; the live harness clicks it. The host also injects an "Open Sandbox" chip and emits 2–3 `phishing` CORS/400 console messages — both host noise, not app errors.

---

## 10. Five-minute remix guide (6+ professions)

The skeleton — hero stage, ledger, rail, instrument, dialog — is profession-agnostic. Swap copy, photography, one accent colour and the domain numbers; keep the layout and the interaction wiring.

1. **Bakery / forno (1950s Milanese panificio).** `Bellini & Co.` → *Forno Kessia*; ledger rows become 8 loaves (name, flour, hydration %, bake, price) with `data-kind="pane\|focaccia\|dolce"`; machines → ovens and mixers with boiler volume swapped for deck size; the lab's sliders become hydration / baking time / deck temperature driving a **crust curve** instead of a roast curve; keep the mustard label language and swap `--turq` for a deep pistachio. Hero cut-out: a scored boule on a seamless (`rembg`).
2. **Optics / eyewear atelier.** Ledger = 8 frames (acetate, temple length, lens width, price); catalogue = frame models with a spec back listing bridge, temple, lens; the instrument's SVG becomes a **lens-curve diagram** (base curve, centre thickness, power) with sliders for base curve and index; tasting becomes a fitting appointment dialog with date validation; palette keeps walnut-slate and swaps coral for a warm amber.
3. **Vinyl pressing plant.** Ledger = 8 pressings (artist, lacquer cut, weight 140/180 g, colour); catalogue = pressing profiles (weight, RPM, sleeve) with flip backs showing run numbers; the lab becomes a **lacquer groove depth / stylus pressure** instrument with a live waveform instead of a curve; tasting becomes a listening-room booking.
4. **Marine instruments / chronometers.** The four-plane hero with a sextant or barometer cut-out; ledger = 8 movements (jewels, beat rate, case, price); catalogue = instruments with a flip-back certificate; lab = a **beat-rate and amplitude** instrument (sliders: amplitude, beat error) driving a live escapement trace; brass instead of mustard, oxblood instead of coral.
5. **Bookbindery / letterpress (sister build: Halcyon Press 1960s).** Ledger = edition ledger; catalogue = bindings with colophon backs; lab = an A4 grid instrument; tasting = commission dialog with three steps. Swap the hero to an index-first directory and the palette to graphite/vermilion — the same JS modules apply unchanged.
6. **Bicycle framebuilder.** Ledger = 8 frame builds (tube set, angles, weight); catalogue = models with geometry tables on flip backs; lab = a **geometry lab** (head angle, seat angle, chainstay) drawing a live frame diagram instead of a curved chart; tasting = a fitting-session booking; cut-out: a steel frame on a seamless.
7. **Perfumery / maison de parfum.** Ledger = 8 formulas (top/heart/base, concentration, price); catalogue = flacons with spec backs (ml, baudruchage, cap); lab = a **pyramid composer** (three sliders) instead of pressure/temperature; booking = a 45-minute sniffing session. Keep the chalk panels, swap teal for violet.
8. **Ceramics studio (sister build: Morita Ceramics).** Ledger = 8 glazes (cone, clay body, firing); catalogue = forms with spec backs; lab = a **firing-curve kiln instrument** with cone markers — the same SVG curve machinery reuses the `drawCurve()` function by renaming the axis labels.

Swap checklist: brand + address + phone (masthead, drawer, footer, dialogs), 8 ledger records, 9 catalogue records, 5 presets, 3 flights, 6 FAQ answers, 6 photos per page minimum, one accent hue, one `rembg` cut-out, then re-run `python3 deploy.py` and the harness in §11.

---

## 11. Verification (live URL, headless Chromium)

Run against **https://d9hhsz.csb.app** with `bellini-verify/live.mjs` (`BLOCK=static|index|machines|lab|taste`).

| Check | Result |
|---|---|
| Page × viewport combinations (4 pages × 1440×900 / 390×844 / 844×390) | **12 / 12** |
| Horizontal overflow | **0 px on all 12** (`scrollWidth === innerWidth`) |
| App console / page errors | **0** (host phishing/CORS messages filtered) |
| Images painted (`complete && naturalWidth > 0`) | index **12/12** · machines **9/9** · roast-lab **1/1** · tasting **1/1** at every viewport |
| Hero plates | 3/3 switch, index + credit update |
| Ledger | accordion 1-open, filters 6/1/1/8, sorts by name + roast |
| Machine rail | next/prev scroll, progress bar, end disabling |
| Audio toggle | on → `aria-pressed=true`, off → `false`, no console noise |
| Drawer at 390 | opens, locks scroll, Escape closes, hidden, no overflow after |
| Catalogue | filters 4/3/2/9, search "1961" → 1 card, "zzz" → empty state, reset 9, sort year desc → Cinquantotto |
| Spec flips | open/close with `inert` swap, Escape closes all, deep link `#sirena` lands in view |
| Brew lab | defaults 9 bar / 18 g / 93 °C / 27 s → 35.9 g, 1:2.0, TDS 9.2 %, EY 18.4 %, "Estrazione regolare"; 5 presets; table rows; pressure 12 bar → needle 90° and 50.2 g; clipboard received the recipe; reset to Milano |
| Booking dialog | step 1 blocks without date/time, Sunday rejected ("Domenica e lunedì il cortile è chiuso"), weekday builds 5 slots, step 2 → summary €180, step 3 four inline errors, confirm issues `BL-####`, Escape closes, `?machine=sirena` prefills and opens |
| Toast | hidden state not visible (opacity/visibility), shows on action |

Delivery screenshots: `downloads/bellini-midcentury-50s-live.png` (hero, 1440×900), `downloads/bellini-midcentury-50s-machines.png` (catalogue, 1440×900).

---

## 12. File map

```
templates/bellini-midcentury-50s/
├── index.html                 hero stage · manifesto · banco · stats · ledger · rail · visit
├── machines.html              catalogue head · sticky filters · 9 flip cards · officina
├── roast-lab.html             presets · instrument (curve + gauge + sliders + readouts) · protocol
├── tasting.html               flights · bar band · showroom map · FAQ · booking dialog
├── sandbox.config.json        {"template":"static"}
├── README.md                  this file (not uploaded to the sandbox)
└── assets/
    ├── fonts.css              5 WOFF2 faces as data URIs (160 KB)
    ├── css/base.css           tokens, type, shell, masthead, drawer, buttons, chips, forms, footer
    ├── css/home.css           hero stage, manifesto collage, banco, stats, ledger, rail, visit
    ├── css/machines.css       catalogue head, sticky tools, flip cards, officina
    ├── css/roastlab.css       presets, chart card, gauge, sliders, readouts, profile, protocol
    ├── css/tasting.css        flights, bar band, showroom map, FAQ, dialog, confirmation
    ├── js/app.js              masthead, drawer, toast, reveal, Web Audio espresso
    ├── js/home.js             plates, parallax/tilt, ledger, rail
    ├── js/machines.js         filter/search/sort, flips, deep links
    ├── js/roastlab.js         brew maths, roast curve, gauge, presets, clipboard
    ├── js/tasting.js          FAQ, booking steps, validation, reference, prefill
    └── img/moka.webp          rembg cut-out (1040 × 1327, alpha, 113 KB)
```

Harness lives outside the template: `bellini-verify/` (`serve.py`, `run.sh`, `deploy.py`, `live.mjs`, `allctl.mjs`, `probe*.mjs`, `deploy.json`).

---

## 13. Search keywords and typo aliases

Dense, copy-paste ready for a site search index. Grouped by what a person might actually type — including misspellings.

**Era / style:** 1950s, 1950's, 50s, 50's, fifties, mid-century, midcentury, mid century, mid-century modern, MCM, atomic age, atomic-age, boomerang, Eames, Olivetti, Milanese, Milano, Italian industrial, industrial design, retro, vintage, period, era, archive, catalog, catalogue, poster, Swiss, grotesk, type-led, editorial, no split hero, parallax, 3D, depth, layered, cutout, cut-out, transparent png, rembg, photo-led, photography, real photos.

**Trade:** espresso, espresso machine, coffee machine, lever machine, lever, leva, boiler, caldaia, piston, pistone, group head, gruppo, portafilter, portafiltro, moka, moka pot, caffettiera, grinder, macinacaffè, barista, roastery, torrefazione, roast, tostatura, roast curve, drum, tamburo, first crack, blend, miscela, single origin, monorigine, decaf, decaffeinato, cupping, tasting, assaggio, tasting bar, showroom, atelier, workshop, officina, restoration, restauro, spare parts, ricambi, machine builders, manufacturer.

**Business / site:** business site, company site, brand site, landing page, 4 page site, four pages, portfolio, template, theme, website template, multi-page, static site, HTML template, CSS, no framework, vanilla JS, accessible, responsive, mobile, landscape, dark theme, chalk, turquoise, teal, coral, mustard, walnut.

**Intents:** buy an espresso machine, commission a lever machine, book a coffee tasting, coffee tasting in Milan, book a factory visit, roast profile calculator, espresso recipe calculator, nine bar recipe, brew ratio, extraction yield, TDS calculator, espresso machine specs, vintage espresso machine restoration, coffee roastery website, cafe website, coffee shop website.

**Common misspellings / typo aliases:** templete, templat, tempalte, templatee, themplate, portofolio, portfolo, portfoloi, parralax, paralax, paralllax, cuttout, cut out, cuttout png, espreso, expresso, esspresso, expressso, espressoo, cofee, coffe, coffe machine, cofee shop, cafe site, caffé, caffe, resturant, restauraunt, italain, itallian, industrail, industral, midcentry, mid centry, midcentruy, boomeragne, boomerng, oliveti, eames chair style, 1950s cafe website, 50s coffee website, nineteen fifties, 1958 site, milano caffe, torrefazione sito, macchine da caffè, macchina caffè, caffè espresso, caffetteria, bar italiano.

**Brand strings:** Bellini, Bellini & Co., Bellini and Co., Bellini 1958, Bellini 58, Bellini Milano, Via Melzo 12, Leva 58, Caldaia 6, Caldaia 12, Atomica, Sirena, Notturno, Cinquantotto, Leva 58 Doppia, Pistone Minor, Volo corto, Volo lungo, Leva privata.

---

## 14. Licence

Code and design: free to reuse and remix inside this workspace. Photographs: Pexels Free License (attribution appreciated, not required; credits are printed on the page and listed in §8). Typefaces: SIL Open Font License 1.1 — League Spartan (The League of Moveable Type), Instrument Sans (Instrument), Space Mono (Colophon Foundry). Brand, addresses and product names are fictional.
