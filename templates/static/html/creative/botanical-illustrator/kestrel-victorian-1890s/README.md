# Kestrel & Loom — 1890s Victorian herbarium, botanical press & apothecary

A four-page static site for an invented naturalist house, built as a portfolio template: **1890s Victorian botanical-herbarium and apothecary craft**, a **stepped diagonal three-column staircase** over a **four-plane real-photo 3D stage**, a `rembg` cut-out brass microscope floating at Z +145px, and three interactive systems — a filterable set of ten flip plates with taxonomy on the reverse, an extraction bench that does the arithmetic, and a conservatory light deck with a validated consultation flow.

| | |
|---|---|
| **Live** | https://d8vrgg.csb.app/ |
| **Editor** | https://codesandbox.io/s/d8vrgg |
| **Folder** | `templates/kestrel-victorian-1890s/` |
| **Stack** | Static HTML + hand-written CSS + vanilla ES5-safe JS. No build step, no framework, no dependencies. |
| **Deploy config** | `sandbox.config.json` → `{"template":"static"}` (omit `package.json`, or CodeSandbox serves CSS as `text/html`) |
| **Pages** | `index.html` · `specimens.html` · `apothecary-lab.html` · `visit.html` |
| **Files** | 16 deployed (4 HTML, 6 CSS incl. `fonts.css`, 5 JS, 1 config) |
| **Payload** | 644,144 characters of text; 245 KB of that is six self-hosted WOFF2 faces inlined as base64 |

The house, its address (4 Kestrel Yard, Ashcombe Green), its keepers, its ledger entries and its botanical prices are invented. All photography is real, licence-free Pexels stock; all typefaces are SIL Open Font Licence and self-hosted. No zip archive was made for this build (as briefed).

---

## 1. Identity

- **Brand**: Kestrel & Loom — *Herbarium · Botanical Press · Apothecary*
- **Era**: 1890s Victorian naturalist press. Engraved hairlines, specimen frames with corner ticks, plate numbers (Pl. I–XI), a stepped brass tread rule, dotted ledger leaders, taxonomic mono labels, iron-gall ink red for stamps and closed days.
- **Voice**: dry, number-led, period-specific. Sheet counts, accession numbers, temperatures and drying times instead of adjectives. *"A trimmed sheet has lost its evidence, and evidence is the only thing a herbarium keeps."*
- **Story anchor**: Edith Kestrel drew plants for the county flora, Amos Loom dispensed for the same villages; in 1894 they took a walled yard, glazed the long range and put the press where the light fell worst. Fourteen thousand and twelve mounted sheets, 612 taxa in nine cabinets, 41 fascicles of *Folia Ashcombiensis*, 42 tinctures weighed on one brass balance that has never been sent away for repair.

### Palette (60–30–10, cool and dark by design)

| Role | Token | Hex | Where it lands |
|---|---|---|---|
| 60% | `--char` Deep Botanical Charcoal | `#0A1612` | page ground, every dark band, header, footer |
| 60% (deep) | `--char-950` | `#060E0B` | hero stage, closing, modal backdrop |
| 60% (raised) | `--char-800` | `#0E1D18` | specimen card faces, ledger rows, flip backs |
| 30% | `--mist` Cool Mist | `#F2F6F4` | the house, the catalogue desk, the bench card, the FAQ-adjacent bands |
| 10% | `--emerald` Emerald | `#10B981` | pressed filter chips, primary bench action, the closing CTA |
| 10% | `--brass` Burnished Brass | `#D4AF37` | hairlines, eyebrows, plate numbers, borders, the hero CTA |
| 10% | `--crimson` Crimson | `#E11D48` | the "Est. 1894" stamp, closed days, repair chips, filter-clear |
| text | `--text` | `#E6EDE9` | body on charcoal |
| text on mist | `--on-mist` | `#0F231B` | body on mist |

No warm cream, no terracotta, no pure black, no gradient-blob backgrounds. Brass is a hairline and a type accent; emerald fills only a pressed chip or the one primary action of a page; crimson never fills anything larger than a stamp or a state word.

### Type

| Family | Weights | Use | Licence |
|---|---|---|---|
| **Bodoni Moda** | 400–700 variable, roman + italic | wordmark, `h1`/`h2`, plate titles, figures in stat strips, the house-rule quote | SIL OFL |
| **EB Garamond** | 400, italic | body copy, standfirsts, Latin binomials, form fields | SIL OFL |
| **Courier Prime** | 400, 700 | specimen labels, accession numbers, prices, taxonomies, eyebrows, chips, buttons | SIL OFL |

All six faces are downloaded from the Google Fonts CSS API at build time and inlined as base64 WOFF2 inside `assets/fonts.css` (Bodoni roman 45.2 KB + italic 52.5 KB, EB Garamond roman 23.3 KB + italic 24.8 KB, Courier Prime 18.2 + 18.9 KB). No CDN request at runtime, no `@import`, no third-party FOUT.

---

## 2. The four-plane 3D depth stage (hero)

`index.html` → `.stage__scene` (`perspective: 1500px`, `perspective-origin: 50% 42%`, `transform-style: preserve-3d`). Each plane is absolutely positioned inside one perspective context, so the planes move at different rates on pointer tilt **and** on scroll.

| Layer | Z | Content | Asset | Motion |
|---|---|---|---|---|
| **L1** | `−180px` (`scale(1.14)`) | Interior of a Victorian glasshouse: iron ribs, palms, a path to the far doors | Pexels `38610973` (1600w, `&fm=jpg`), graded `saturate(.7) contrast(1.16) brightness(.55)` under an emerald `multiply` wash `rgba(6,50,36,.5)` and a 103° charcoal veil | `--mx`×7px, `--my`×5px pointer parallax |
| **L2** | `−90px` (`scale(1.06)`) | Three volumetric light shafts (`feGaussianBlur stdDeviation=9`, brass→transparent polygons) + a double engraved frame with corner ticks, a plate caption and a scale bar | inline SVG + CSS frame, no external file | `--mx`×3px, `--my`×2px |
| **L3** | `+40px` (`scale(.98)`) | `Kestrel · 1894` / `& Loom` in Bodoni, `Kestrel` at `clamp(3.2rem, 9.6vw, 8.6rem)`, four-layer text-shadow extrusion (brass edge → charcoal → shadow), 34rem standfirst, two CTAs | type only | `--mx`×−2px, `--my`×−1.4px (inverse, so the type floats against the room) |
| **L4** | `+145px` | Antique brass microscope, background removed, standing on the rail | `assets/img/microscope.webp` — 908×1247, 131 KB, straight alpha | `rotateX(--rx) rotateY(--ry)` from the pointer (±5°/±7°), 9s float loop, scroll lift `--sy` = −0.13 × scrollY |

Behind the type sits a two-part scrim (a radial pool at 20%/50% plus a vertical gradient) so the standfirst stays legible over the bright glass roof. The whole scene is wrapped in an engraved frame (`inset: clamp(14px,2.2vw,34px)`) with 16px corner ticks — the specimen-mounting frame that recurs on every plate image in the site.

### Stepped diagonal three-column staircase (the hero architecture — explicitly **not** a 2-column split)

Directly under the stage, three `.stair__col` blocks sit on a **descending diagonal**: column 1 at the top, column 2 `clamp(1rem,3vw,2.4rem)` lower, column 3 `clamp(2rem,6vw,4.8rem)` lower again. Each column carries a stepped brass tread rule (an L-shaped SVG that notches up at its right end), a two-digit index, a name in Bodoni and three lines of copy:

1. **01 The Herbarium** — nine cabinets, 14,012 sheets, Bentham & Hooker, pencil only
2. **02 The Press** — a Hopkinson iron hand press, 41 fascicles, eight plates a number
3. **03 The Apothecary** — 42 tinctures, 11 oils, 4 salves, signed twice

On <900px the staircase flattens into one vertical run with a hairline between treads, so the diagonal never becomes three cramped columns on a phone.

---

## 3. Component inventory

### `index.html` — the house
1. **Fixed header** — transparent over the stage, solid `rgba(6,14,11,.93)` + 14px blur after 24px scroll; fern-roundel monogram, Bodoni wordmark with a brass italic ampersand, 4-link mono nav with a brass underline on `aria-current`, an outline "Book a consultation" button, and a three-line burger under 940px.
2. **Full-screen drawer** — 4 numbered links in Bodoni, brass hatch wash, body scroll lock, Tab focus trap, Escape and resize-to-desktop auto-close, focus returned to the burger.
3. **Four-plane hero stage** (above) + **stepped staircase trio** (above), with a figure rail under the stage: coordinates, reading-room hours, holdings, and an animated "Descend" cue.
4. **The house** (mist) — asymmetric 5/7 editorial with a rotated plate photograph (`15517921`) in corner brackets, a crimson "Est. 1894" stamp hung off the frame, a 4-stat strip (14,012 · 612 · 41 · 132), and a signature rule.
5. **The herbarium ledger** — a real `<table>` of 10 accessions (1894→2026) with accession numbers in mono, taxa in Latin italic, tabular sheet counts, and state chips (Type / Mounted / On loan / Repaired / In press). Rows wash emerald at 6% on hover; the table scrolls inside its own frame under 660px.
6. **From the press** — three staggered mounted prints (`36910690`, `3309961`, `37193699`) with plate captions, edition copy and prices in shillings.
7. **The drying loft** — a full-bleed band (`37859633`) under a 90° veil with a pull quote in italic Bodoni and a four-figure climate strip (18°C · 62% / 26°C · 31% / 11 days / ~240 sheets a season).
8. **On the second shelf** — a sticky intro against four priced tincture rows with dotted leaders and an emerald price.
9. **Visiting strip** — CTA pair against a dotted-leader hours ledger.
10. **Closing** — an eight-frond engraved rosette (one `<symbol>` rotated eight times) behind a centred CTA pair, in emerald and outline.
11. **Footer** — brand, three link columns, address and hours, fictional-house + licence disclaimer, coordinates.

### `specimens.html` — ten plates & tinctures
1. **Band hero** — a graded herbarium-sheet photograph (`8807910`) with a plate stamp at top-left, a title that overlaps the band's lower edge, and a four-figure meta rail beneath (10 plates · 6 preparations · 612 taxa · 41 fascicles).
2. **Sticky filter rail** — three `role="group"` chip sets: **Class** (Fern 2, Flower 6, Root & bark 1, Resin 1), **Preparation** (Pressed sheet 3, Tincture 1, Infusion 2, Oil 2, Decoction 1, Resin 1), **Habitat** (Glasshouse 3, Woodland 2, Meadow 5). Live count, a "Clear filters" affordance that appears only when a filter is active, `aria-live` announcements, and horizontal chip scrolling under 900px.
3. **Ten flip plates** — `aspect-ratio: 3/4.16`, `perspective: 1600px`, faces on `rotateY(180deg)`:
   - *front*: photograph graded at `saturate(.78)`, plate number in a bordered mono tag, common name in Bodoni, Latin name, a facts rail (class · preparation · habitat) and a shilling price with sheet count or volume;
   - *back*: a six-row taxonomy `<dl>` in mono with dotted leaders (Order, Family, Collector, Locality, Cut date, Accession), **a hand-drawn SVG annotation of the specimen** (four variants: frond, flower, root, twig, each with a 76 mm scale bar), a period note, a "Request a viewing" link and a "Face" button that turns the card back.
4. **Flip behaviour** — clicking the turn icon rotates the card; the hidden face is made `inert` + `aria-hidden` so its link never catches a stray Tab; opening one card closes the others; Escape unflips everything; `prefers-reduced-motion` removes the rotation entirely.
5. **Empty state** — "Nothing on that combination", with an inline clear button, when the three filters intersect at zero.
6. **The mounting standard** (mist) — four numbered rules (Paper, Adhesive, Label, Repair) as a hairline ledger, with a sticky intro.
7. **Closing CTA** — "six hundred and two taxa are not photographed".

### `apothecary-lab.html` — the bench and the still room
1. **Light stage** — one photograph (`39060552`), four measured states set as custom properties on `[data-mood]`:

   | Preset | Time | Grade | Veil / shafts / lamps |
   |---|---|---|---|
   | Morning | 07:20 | `saturate(.6) contrast(1.02) brightness(.74)` | pale charcoal veil, shafts .3, no lamp |
   | Noon | 12:40 | `saturate(.74) contrast(1.1) brightness(.66)` | light veil, shafts 1.0 |
   | Dusk | 16:50 | `saturate(.86) contrast(1.06) brightness(.56) sepia(.22)` | umber veil, shafts .42, lamps .45 |
   | Frost lamp | 21:10 | `saturate(.3) contrast(1.3) brightness(.36)` | emerald radial pool to near-black, shafts .06, lamps 1.0 |

   A single `multiply` emerald layer welds the photograph into the palette across all four states. Each button carries `aria-pressed`; the caption (time, temperature, two sentences) is swapped under an `aria-live="polite"` region.
2. **The extraction bench** — six plants × five methods, each a `aria-pressed` chip. The card is a pale specimen sheet (mist, hatch texture, inner keyline) and computes:
   - **Charge** — 5 g per 100 ml for water methods, 20 g for a 1:5 maceration, 1.4 kg tops for distillation;
   - **Menstrum** — spring water (cold / off the boil / simmered), 40% spirit, or condensed steam;
   - **Ratio**, **Hold** (8 h, 20 min, 45 min, 21 days, 4 h — with temperature), **Yield** (% of soluble matter = method base × plant solubles ÷ 100, clamped 8–99), and **Batch** (100 ml).
   - **Aromatic profile** — top / heart / base bars per plant, animated to width.
   - **Gauge** — "Begin the maceration" animates the extraction bar to the computed yield, then prints the ready date and time computed from now + the method's hold (e.g. *"Drawn · ready Wed, 6 Jan, 01:18"*). "Reset" returns to zero and re-prints "Not started · ready …".
   - A house-rule quote fills the left column under the bars.
3. **The still room** (mist) — three staggered apparatus cards with photographs (`5480033`, `15508164`, `38279571`) and mono spec captions.
4. **The dispensing ledger band** — a full-bleed apothecary-shelf photograph (`41079013`) behind a real `<table>` of six batch entries (batch, preparation, drawn, left).
5. **Closing CTA** — "bring a plant, or a photograph of one".

### `visit.html` — the desk
1. **Centred editorial hero** — `37635099` under a radial + linear veil, centred title, two CTAs, and a four-column figure rail pinned to the hero's bottom edge (Tue–Fri, Saturday, 40 minutes, reading room). On mobile the rail unpins and stacks 2×2.
2. **Consultation form** (mist card) — date, time, party, purpose, name, email, note.
   - **Date validation**: `min` = today, `max` = today + 120 days; past dates rejected ("That day has gone."), Sundays and Mondays rejected with their own copy, dates beyond the horizon rejected ("The calendar is only written four months ahead.").
   - **Slots** are generated per day: 9 slots on Tue–Fri (09:00–16:00, 45-minute steps) and 8 on Saturday (09:00–12:30, 30-minute steps).
   - **Per-field errors** (`.err` + `aria-invalid`), a `role="alert"` summary bar, and focus jumping to the first invalid field.
3. **Confirmation dialog** — `role="dialog" aria-modal`, focus moved to the close button, Tab trapped, Escape and backdrop close, focus restored to the submit button; shows a generated reference (`KL-XXXX`), long-form date, slot, party, purpose and reply address.
4. **The desk aside** — "what happens next" (four steps), "the yard, this week" hours ledger with the closed days in crimson, and a **hand-engraved SVG plan** of Kestrel Yard: Market Row, Ashet Lane, the Green with tree circles and a footpath, the Long House (1894), the Fern House, the press, the gate, a compass rose and a 0–50 m scale bar.
5. **FAQ accordion** — six questions, one open at a time, height animated from `scrollHeight`, `aria-expanded` + `aria-controls`, re-measured on resize.
6. **Getting here** (mist) — coach, rail, on foot, car as a four-item ledger.
7. **Closing CTA** — "forty minutes, a lens, and whatever you bring".

---

## 4. Asset register

Everything is fetched at runtime from Pexels (verified HTTP 200 with `&fm=jpg`, `content-type: image/jpeg`, and `naturalWidth > 0` on the live URL). Pexels licence: free for commercial use, no attribution required — credited in the footer anyway.

| # | Pexels ID | Subject | Used in | Width |
|---|---|---|---|---|
| 1 | `38610973` | Victorian glasshouse interior, palms, path | home L1 hero | 1600 |
| 2 | `15517921` | Brass microscope, flowering stem, botanical drawing | home "the house" plate | 1200 |
| 3 | `36910690` | Herbarium sheets and labels on a pale table | home press plate 1 | 1000 |
| 4 | `3309961` | Pressed rosebud taped to a book page | home press plate 2 | 1000 |
| 5 | `37193699` | Yellow daisies pressed on a book page | home press plate 3 | 1000 |
| 6 | `37859633` | Dried herb bundles hanging in a dark loft | home drying-loft band | 1600 |
| 7 | `8807910` | Herbarium pages on a wooden table, raking light | specimens band hero | 1600 |
| 8 | `29112890` | Single dried fern on a pale ground | plate I | 800 |
| 9 | `32366917` | Dark green fern fronds | plate II | 800 |
| 10 | `39921623` | Purple pressed flowers across open books | plate III | 800 |
| 11 | `9736568` | Dried herb bundle hanging against a shelf | plate IV | 800 |
| 12 | `5480259` | Mint in flower drying on a rope | plate V | 800 |
| 13 | `40557111` | Cut root in a wooden mortar | plate VI | 800 |
| 14 | `37695905` | Lavender bunches on a rustic rack | plate VII | 800 |
| 15 | `37653324` | Pressed wildflowers on a cream sheet | plate VIII | 800 |
| 16 | `6330887` | Dusty dark glass bottles on wood | plate IX | 800 |
| 17 | `37193700` | Yellow pressed flowers on an open page | plate X | 800 |
| 18 | `39060552` | Glasshouse aisle, brick, pots and borders | lab light stage | 1600 |
| 19 | `5480033` | Hands grinding green herbs in a stone mortar | lab still room 01 | 1000 |
| 20 | `15508164` | Two wooden mortars on a dark stone bench | lab still room 02 | 1000 |
| 21 | `38279571` | Steam from a glass teapot of infusion | lab still room 03 | 1000 |
| 22 | `41079013` | Backlit apothecary bottles on a dark shelf | lab dispensing-ledger band | 1400 |
| 23 | `37635099` | Rows of labelled amber bottles on a shelf | visit hero | 1600 |
| — | `12236834` | Antique brass microscope on a plain ground | **cut-out source only** (not referenced by any page) | 1600 |

23 photographs ship (24 IDs fetched). Widths were reduced from 1900→1600/1400 and 900→800 after the first verification pass, which cut the page weight by roughly 45% without visible loss at 1440 and 2× mobile.

### The cut-out hero

`assets/img/microscope.webp` — 908×1247, 131 KB, straight alpha.

```
source  : Pexels 12236834 (brass microscope), 2000w JPEG
tool    : rembg 2.0.92, u2net session, alpha_matting=False
          (alpha matting OOMs at 1600px in this 4 GB container; plain u2net is cleaner on a plain ground)
resize  : thumbnail to 1600px on the long edge before inference
cleanup : alpha < 40 zeroed (kills the studio floor shadow), crop to bbox, 0.6px Gaussian feather
output  : WebP quality 88 — 908×1247, 131 KB
```

It is inlined as a base64 `data:` URI at deploy time because the CodeSandbox Define API stores text only; locally it is a normal file in `assets/img/`. The result is checked against both brand grounds (`#0A1612` and `#F2F6F4`) before shipping; the brass edges stay clean at both.

---

## 5. Craft rules applied (and where they came from)

- **No left-text / right-image hero.** Home is a four-plane stage with a staircase below; specimens is a photo band with a title overlapping its edge and a meta rail beneath; the lab is a full-bleed light stage with a control deck; the visit page is a centred editorial hero with a figure rail. Four pages, four different shapes.
- **No warm cream, no terracotta, no repeated palette.** Botanical charcoal dominates; cool mist is the only light surface; brass is hairline-scale; emerald fills only pressed states and one primary action; crimson is a stamp and a closed-day word.
- **No primitive-shape characters.** The only illustrated object is the real photographed microscope, cut out and floated; all other ornament is linework (fern roundel, frond rosette, specimen annotations, the engraved plan).
- **Real photography, many layers, 3D depth.** Every plane above is a real photograph or vector linework over one; nothing is a procedural gradient standing in for a room.
- **Original names and copy.** Kestrel & Loom, Ashcombe Green, Kestrel Yard, the Long House, *Folia Ashcombiensis*, E. Kestrel and A. Loom, the accession numbers, the batch numbers and every price were written for this build.
- **Era discipline in the numbers.** Shilling and pence prices (`6s. 0d.`, `12s. 6d.`), drachms, 18°C/62%, 26°C/31%, eleven days pressing, a 1894 press, a 1902 glasshouse — the fiction is consistent across all four pages.
- **Interaction honesty.** Every control in the brief is wired and was exercised against the live URL (matrix below): 4 nav states + drawer, 12 filter chips + clear + empty state, 10 flip plates (front and back controls), 4 light presets, 6 plants × 5 methods, the gauge and reset, the form, the dialog, 6 FAQ rows.

### Accessibility

- Skip link, a single `h1` per page (verified: 1/1 on every page), logical heading order, `fieldset`/`legend` on the bench, `role="group"` on every filter set.
- `:focus-visible` brass outline at 2px/3px offset on every interactive element.
- `aria-pressed` on all toggles (filters, plants, methods, presets, flip buttons); `aria-current="page"` in nav and drawer.
- Hidden flip faces and the closed drawer are `inert` + `aria-hidden` so the Tab order matches what is on screen; the card back ships its own return control.
- Modal and drawer trap Tab, close on Escape, and restore focus to the trigger.
- `aria-live="polite"` for the filter count, the light caption and the bench readout; `role="alert"` for form errors.
- `prefers-reduced-motion` disables reveals, the float loop, card flips, the preset cross-fade, the gauge and the smooth scroll.

---

## 6. Verification (live URL, https://d8vrgg.csb.app)

Headless Chromium, fresh context per viewport, every page scrolled end to end, then a **sequential per-URL image audit** (each `src` loaded on its own in the page and checked for `naturalWidth > 0`) so a parallel-fetch artifact can never be mistaken for a broken asset.

| Viewport | Page | Horizontal overflow | Images (audit) | JS errors |
|---|---|---|---|---|
| 1440×900 | home | 0 px | 7 / 7 | 0 |
| 1440×900 | specimens | 0 px | 11 / 11 | 0 |
| 1440×900 | apothecary | 0 px | 5 / 5 | 0 |
| 1440×900 | visit | 0 px | 1 / 1 (plus SVG plan) | 0 |
| 390×844 | home | 0 px | 7 / 7 | 0 |
| 390×844 | specimens | 0 px | 11 / 11 | 0 |
| 390×844 | apothecary | 0 px | 5 / 5 | 0 |
| 390×844 | visit | 0 px | 1 / 1 | 0 |
| 844×390 | home | 0 px | 7 / 7 | 0 |
| 844×390 | specimens | 0 px | 11 / 11 | 0 |
| 844×390 | apothecary | 0 px | 5 / 5 | 0 |
| 844×390 | visit | 0 px | 1 / 1 | 0 |

Page heights: home 7,574 / 10,364 / 11,220 px; specimens 4,266 / 8,671 / 5,648; apothecary 4,058 / 6,027 / 5,694; visit 3,780 / 5,859 / 5,033.

**Console:** zero JavaScript errors and zero `pageerror` on all four pages at all three viewports. The only messages are host-level image fetches (`net::ERR_FAILED`) when 10–11 lazy photographs are requested at once during the programmatic scroll in this 4 GB container — the sequential audit re-requests every one and all 24 return HTTP 200 with real dimensions (verified by `curl` too: 23/23 URLs, `image/jpeg`). CodeSandbox's own preview wrapper also issues a `phishing` check and a 400 on it; neither comes from the app.

**Interaction matrix, executed against the live URL:**

| Control | Expected | Result |
|---|---|---|
| Hero pointer tilt | `--rx`/`--ry` change on the cut-out | `0.81deg` / `-4.08deg` |
| Staircase columns | 3 rendered | 3 |
| Hero cut-out | transparent WebP painted | loaded, 908 px wide |
| Ledger rows | 10 | 10 |
| Filter: Fern | 2 of 10 | count "2", 2 visible |
| Filter: Fern + Pressed sheet | 2 | count "2", 2 visible |
| Filter: Root & bark + Pressed sheet | 0 + empty state | count "0", empty shown |
| Empty-state clear | 10 visible | count "10", 10 visible |
| Flip plate | flips, front `inert`, 6 taxonomy rows, link `visit.html` | all true |
| Card back "Face" control | returns to front | unflipped |
| Escape on a flipped plate | unflips | yes |
| Light presets (noon → dusk → frost → morning) | `data-mood` cycles, caption changes | all four, caption `07:20 · diffuse, 18°C` |
| Bench: Liquorice + Decoction | 5 g per 100 ml, spring water simmered, 1:20, 45 min at 100°C, 36% | exactly that |
| Bench: Steam distillation | 1.4 kg tops, 1.4 kg : 12 ml, 4 hours at 100°C | exactly that |
| Begin maceration | gauge animates to yield, ready date printed | `36%`, "ready Wed, 16 Dec, 02:12" |
| Reset | gauge back to 0 | `0%` |
| Empty form submit | 5 invalid fields + status bar | 5 field errors |
| Sunday date | "The yard is shut on Sundays." | shown |
| Monday date | "The yard is shut on Mondays — …" | shown |
| Past date | "That day has gone." | shown |
| +121 days | "The calendar is only written four months ahead." | shown |
| Saturday | valid, 8 slots 09:00–12:30 | 8 slots |
| Weekday | valid, 9 slots 09:00–16:00 | 9 slots |
| Valid submit | dialog with reference, long date, slot, purpose | `KL-CXRY`, "Thursday 17 December 2026", 10:30 |
| Escape in dialog | closes, focus restored | closed, focus back |
| FAQ row | expands, closes the previous row | `aria-expanded` true, 116 px panel, first closed |
| Mobile drawer | opens, body locked, 4 links, Escape closes, focus to burger | all true |
| Landscape drawer (844×390) | opens, scrolls (616 px content in 390), Escape closes | all true |

Reproduction scripts live in `kestrel-vic-verify/` (`verify.mjs` for the viewports/audit/interactions, `extra.mjs` for the second interaction pass, `deploy.py` for the Define API deploy, `serve.py` for the local server).

---

## 7. Five-minute remix guide

Nine edits turn this house into another profession. The stage, the staircase, the flip plates, the bench and the desk are the reusable bones; the copy is what you replace first.

### Global (2 minutes)

1. `assets/css/base.css` `:root` — swap the ground, light surface and the three accents. Keep the 60/30/10 ratio: one ground, one light surface, one metal, one functional colour. Suggested sets below.
2. `<title>`, meta description, the monogram `<symbol id="i-mark">`, `brand__name` / `brand__sub`, the footer disclaimer on all four pages.
3. `assets/js/lab.js` → `PLANTS` and `METHODS` objects: any six subjects × five processes. Every figure on the card is computed from `solubles`, `base`, `charge`, `ratio`, `hours`, `temp` — no need to touch the HTML.
4. `assets/js/specimens.js` needs no data: filtering reads `data-cls`, `data-prep`, `data-hab` off each `.spec`, and the counts in the chips are written by hand in `specimens.html` next to each chip.
5. `assets/js/visit.js` → `SLOTS.weekday` / `SLOTS.saturday` for opening hours, and the `checkDate()` copy for closed days.

### By profession

| Profession | Ground / light / accent | Copy swap | Keep | Drop |
|---|---|---|---|---|
| **Law firm** | `#0B1420` Oxford ink · `#F3F1EA` parchment · `#9A7B3F` muted brass | herbarium → matter archive; plates → reported cases with citations in place of accessions; ledger → docket table | four-plane stage (cut out a brass scale), ledger table, filterable archive, FAQ | extraction bench, light presets |
| **Florist / flower farm** | `#0C1F16` deep leaf · `#F2F6F4` mist · `#E8607D` rose | taxa → seasonal stems; tinctures → bouquet sizes; bench → conditioning bench (water temperature, stem cut, vase days) | flip plates (put care notes on the reverse), filter rail (season / colour / stem length), press plates | herbarium ledger scoring, FAQ rewrite |
| **Skincare / botanical cosmetics** | `#111A18` slate green · `#F4F7F5` glacier · `#C89B5A` ochre | plates → formulations; maceration → cold-press / CO₂ / steam; yields → batch sizes | extraction bench (rename methods to processes), ingredient cards with INCI on the reverse, gauge as a cure timer | shilling prices, engraved plan |
| **Tea merchant** | `#141A12` tea char · `#F5F3EE` linen · `#B8862F` amber | plates → single-estate lots with elevation and pick date; methods → gongfu / western / cold brew; light presets → tasting-room light | flip cards (terroir on the reverse), filter rail (type / oxidation / estate), hours ledger | specimen drawings, mortar cards |
| **Perfumer / fragrance house** | `#0A0F1A` ink blue · `#EEF2F7` cold glass · `#C9A227` gold | extracts → accords; aromatic bars become the top/heart/base pyramid (already built); bench → maceration of tinctures | aromatic profile bars, extraction bench, cut-out flacon at Z +145px, light deck | herbarium ledger, plate prices |
| **Archive / rare books library** | `#14110E` leather · `#F1EDE4` rag paper · `#8C6A3F` tooling | herbarium → collection; press plates → printed holdings; accession → shelfmark | ledger table, mounting standard (as conservation rules), engraved plan, reading-room booking | bench, aromatic bars |
| **Wellness clinic / herbalist** | `#0C1B18` deep pine · `#F2F6F4` mist · `#0EA5A0` teal | taxa → protocols; consultation → intake form (keep the validation); FAQ → what to expect | booking flow, FAQ, filter cards, hours ledger | prices in shillings, press section |
| **Museum of natural history** | `#101418` basalt · `#F0F2EF` chalk · `#C0563F` ochre | plates → specimens with accession and provenance; press → publications | everything structural: stage, staircase, ledger, flip cards, plan | commerce prices, tincture shelf |

### The three edits that change the feel most

1. **The hero photograph (L1).** Everything else is colour-neutral, so a new L1 image rebrands the page instantly. Keep the two grading lines in `.stage__l1 img` and `.stage__l1::before` — the emerald `multiply` is what welds an unrelated photo into the palette (swap `rgba(6,50,36,.5)` for your ground's hue).
2. **The cut-out (L4).** `rembg i in.jpg out.png`, convert to WebP, drop it in `assets/img/`, point `.stage__cut img` at it, and re-run `deploy.py` so it is inlined. Anything with a clean silhouette works at Z +145px — a bottle, a scale, a flacon, a horn.
3. **The staircase copy.** Three columns × four lines set the tone of the entire site. Numbers beat adjectives: "14,012 sheets · 612 taxa" reads like a house that exists; "a world of botanical wonder" reads like a template.

---

## 8. Keywords & aliases

victorian · victorian era · victorian website · 1890s · 1894 · 19th century · nineteenth century · 1800s · edwardian · gaslight · gas lamp · apothecary · apothecary website · pharmacy · chemist · druggist · dispensary · herbalist · herbal medicine · herbarium · herbarium sheet · pressed flowers · pressed plants · botanical · botany · botanist · botanical press · botanical illustration · botanical plate · naturalist · natural history · taxonomy · taxonomical · specimen · specimen label · plant specimen · flora · folio · fascicle · glasshouse · greenhouse · conservatory · orangery · fern house · fern · ferns · pteridology · fernery · tincture · infusion · decoction · maceration · distillation · still room · steam distillation · essential oil · salve · resin · mortar and pestle · brass balance · scales · drachm · shilling · vintage · antique · retro · heritage brand · heritage site · old world · cottagecore · dark academia · light academia · museum · archive · rare books · library · florist · flower shop · flowers · skincare · botanical skincare · cosmetics · clean beauty · tea · tea house · tea merchant · wellness · herbal wellness · aromatherapy · perfume · perfumery · fragrance · slow living · craft · artisan · handmade · engraved · engraving · hairline · didone · bodoni · serif · monograph · letterpress · typewriter · courier · parallax · parralax · paralax · 3d · 3D · depth · multi layer · multi-layer · multilayered · layered · cutout · cut-out · cut out · transparent png · transparent webp · rembg · background removed · photoshop cutout · floating object · tilt · pointer tilt · mouse parallax · hero · hero section · hero scene · hero stage · landing page · landingpage · onepage · one page · multipage · 4 page · four page · static site · html css js · vanilla js · no framework · no build · zero dependency · templete · template · tempalte · themplate · templat · portofolio · portfolio · portifolio · portfolio template · showcase · scene · stage · cinematic · editorial · magazine · typography · display type · self hosted fonts · self-hosted · woff2 · no google fonts · filterable · filters · chips · filter chips · flip card · flipcard · 3d flip · card flip · taxonomy back · accordion · faq · modal · dialog · form validation · date validation · date picker · booking form · appointment booking · consultation booking · time slots · opening hours · google maps alternative · svg map · engraved map · floor plan alternative · site plan · interactive · calculator · gauge · progress · chart · bars · accessibility · a11y · reduced motion · responsive · mobile · landscape · dark theme · dark mode · charcoal · emerald · brass · crimson · mist · codesandbox · csb.app · live preview · kestrel and loom · kestrel · loom · ashcombe · ashcombe green · long house · folia ashcombiensis

---

*Built for the December 2026 template wave. No build step, no dependencies, no zip archive.*
