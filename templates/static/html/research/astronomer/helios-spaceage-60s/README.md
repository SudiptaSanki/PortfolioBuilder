# Helios & Sons — 1960s Space-Age Observatory & Orbital Telemetry Studio

A four-page station set in 1968: a dome, a dish and a prediction desk on a ridge at
2,140 metres. Built as a portfolio template with real copyright-free photography, a
four-plane 3D parallax stage, an asymmetric bento mosaic and a `rembg` cut-out of a
brass refractor floating over the type.

- **Live:** https://dcq4lh.csb.app/
- **Editor:** https://codesandbox.io/s/dcq4lh
- **Source:** `templates/helios-spaceage-60s/`
- **Stack:** plain HTML, CSS and vanilla ES modules. No framework, no build step, no
  dependencies. `sandbox.config.json` is `{"template": "static"}`.
- **Screenshots:** `downloads/helios-spaceage-60s-live.png` (full home page),
  `downloads/helios-spaceage-60s-missions.png` (full archive page)

---

## 1. What this is

| | |
| --- | --- |
| Brand | Helios & Sons — Observatory & Orbital Telemetry |
| Founded in the fiction | 1958, by Aurelio Helios, with his sons Rafael and Tomás |
| Base | Vetta Helios, above Valle Oscura · 46°31′ N, 8°47′ E · 2,140 m |
| Era | 1968 — Space Age, Eurostile signage, tracking-station print, sodium-red domes |
| Sector | Optical observing, satellite tracking, printed ephemeris cards |
| Pages | 4 (`index`, `missions`, `telemetry-lab`, `passes`) |
| Hero architecture | **Asymmetric bento mosaic + floating cut-out** over a four-plane stage — no two-column split |
| Foreground hero | `rembg` (U²-Net) cut-out of a real brass refractor, feathered alpha, WebP |
| Palette | Midnight Void `#080B14` (60 %), Lunar Chalk `#F3F4F6` (30 %), Tangerine `#F97316` + Orbital Cyan `#06B6D4` (10 %) |
| Type | Michroma (Eurostile line) · Arimo (Helvetica metrics) · DM Mono |

### The four pages

| File | What it holds |
| --- | --- |
| `index.html` | Four-plane stage with a five-tile bento mosaic, bottom editorial bar, station story, five-row mission ledger with expandable flight logs, four instrument cards + dome plate, three archive plates, closing pass plate |
| `missions.html` | 18 records with five filters and free-text search, 3D flip cards with telemetry backs, empty state, "how to read a card" rules, deep links into the pass form |
| `telemetry-lab.html` | Orbital bench: inclination and altitude drive period, velocity, revolutions/day, max latitude and nodal regression; an orbit diagram with a live satellite; a draggable dish azimuth dial; four dome light presets; aperture switch; a bench log you can write to and clear |
| `passes.html` | Rate table with a one-night / three-night switch, booking modal with real date rules, a generated pass card with a reference, six-question FAQ, desk block |

---

## 2. The four-plane stage (Z-depth map)

The hero is one `perspective` stage. Each plane moves on scroll at its own rate; the
cut-out also takes pointer tilt. Nothing else in the layout is allowed to become a
second hero.

| Plane | Z | Contents | Motion |
| --- | --- | --- | --- |
| **L1** photograph | −180 | Pexels radio-telescope-under-stars photograph, object-position 64/46, `saturate(.76) brightness(.72)`, over a navy wash and a cyan/tangerine double glow | depth −0.18: rises slowest |
| **L2** atmosphere | −90 | 56 px telemetry grid, three SVG orbital arcs in cyan and tangerine, two blurred rim glows, a domed floor gradient | depth −0.09 |
| **L3** display type | +40 | `HELIOS` in Michroma at up to 118 px, `· 68` as an outlined figure, a hairline and a mono role line, three tags | depth +0.04 |
| **L4** cut-out | +145 | `assets/img/telescope-cutout.webp` — 1,000 × 1,372, 163 kB, a real brass refractor with the background removed by `rembg` (u2net, `post_process_mask`) and an 0.8 px alpha feather | depth +0.145, pointer tilt ±9 px, slow float |

The bento mosaic sits in the same stage on the lower left: a chalk **ephemeris card**
(five rows of passes), a **photograph tile** (dome at blue hour), an **orbit tile**
(inclination diagram), a tangerine **next-pass tile** and a mono **readings tile**
(seeing, dome temperature, wind, humidity). Widths are deliberately uneven
(1.52 / 1.04 / 0.82 / 1). Below the planes runs the editorial bar: season card, three
pass chips with codes and elevations, and the archive link.

On screens above 1,600 px a fixed station rail shows altitude, azimuth, seeing and
dome temperature, all of which answer to scroll position; the UTC clock is pinned to
UTC in the fiction, never the visitor's zone.

---

## 3. Palette and type

**60 / 30 / 10. No pure black, no warm cream, no second dark ground colour.**

| Role | Colour | Use |
| --- | --- | --- |
| 60 % | `#080B14` Midnight Void (+ `#0B1020`, `#111829`, `#182137` elevations) | page ground, cards, panels |
| 30 % | `#F3F4F6` Lunar Chalk (+ `#DFE3EA`, `#B9C0D0`, `#8D95A8`) | display type, body, the chalk ephemeris card |
| 10 % | `#F97316` Tangerine Boost | primary buttons, codes, next-pass tile, error states |
| accent | `#06B6D4` Orbital Cyan | orbit lines, active states, presets, telemetry |

Every divider uses a single `--hair` gradient (chalk → cyan → tangerine) so the station
reads as one instrument across four pages.

**Type (self-hosted WOFF2, inlined as data URIs — no Google Fonts, no font request):**

- **Michroma** 400 — the extended, squared grotesque of the Eurostile / Microgramma
  line that lettered mission rooms and prediction cards. All-caps display at
  `letter-spacing: -0.03em`.
- **Arimo** 400 / 500 / 700 — metric twin of Helvetica (1957/1961), the period-correct
  body face for print and instrument panels.
- **DM Mono** 300 / 400 / 500 — telemetry, codes, tables, labels; tabular figures.

Fonts live in `assets/fonts.css` (161 kB of base64, latin subsets only; OFL licences
noted at the top of the file).

---

## 4. Signature components (reusable)

| Component | Class / hook | Where |
| --- | --- | --- |
| Four-plane parallax stage | `.stage` / `[data-depth]` | index |
| Asymmetric bento mosaic | `.tiles` / `.tile--eph` `.tile--photo` `.tile--orbit` `.tile--pass` `.tile--stat` | index |
| RemBG cut-out with pointer tilt | `.cut` / `[data-tilt]` (driven in `home.js`) | index |
| Chalk ephemeris card | `.tile--eph` | index |
| Bottom editorial bar | `.deckbar` | index |
| Station rail with scroll telemetry | `.rail` / `[data-tel]` | index ≥1,600 px |
| Expandable ledger row + flight log | `.ledger-row` / `[data-row]` | index |
| Instrument card | `.inst` | index |
| Plate card with number stamp | `.plate-card` | index |
| Filter chips + live count + reset | `.chips` / `[data-filter]` | missions |
| 3D flip card, front record / back telemetry | `.mcard` / `.is-flipped` | missions |
| Orbit diagram with live satellite | `#orbGroup` `#orbEllipse` `#sat` | telemetry-lab |
| Ground-track sparkline | `#trackPath` `#trackPathB` | telemetry-lab |
| Analogue azimuth dial (drag + keyboard) | `.dial` / `[data-dial]` | telemetry-lab |
| Light presets (CSS filter grade) | `[data-light-opt]` / `.dome[data-light]` | telemetry-lab |
| Bench log (append / clear) | `.benchlog` | telemetry-lab |
| Rate switcher (1 night / 3-night block) | `.rates__switch` / `[data-block]` | passes |
| Booking modal with date rules + focus trap | `.modal` / `[data-form]` | passes |
| Generated pass card + copy reference | `.docket` / `[data-ref]` | passes |
| FAQ disclosure | `.faq__item` | passes |
| Opt-in Web Audio telemetry pulse | `[data-audio]` / `window.HeliosSite.sound` | all pages |
| Header, drawer (focus trap, Escape, resize close) | `.site-head` / `.drawer` | all pages |
| Reveal on scroll (IntersectionObserver, off under reduced motion) | `.rv` | all pages |

---

## 5. Interaction inventory (what the harness exercises)

Every control below was clicked or keyed in headless Chromium at **1440 × 900,
390 × 844 and 844 × 390** against the live `csb.app` URL.

- **Header:** scroll state, sound toggle (Web Audio context built on first press, gain
  ramps, pulse stops), drawer open/close, Escape, focus trap, resize auto-close.
- **Index:** four planes present, bento tiles, ledger rows expand and collapse with
  their flight logs, telemetry rail answers scroll, all internal links resolve.
- **Missions:** 18 cards; filters return 18 / 7 / 5 / 4 / 2; search for `selene`
  narrows to one record; `zzzz` shows the empty state; reset restores 18; a card flips
  on click, its back leaves `inert`, Escape flips it back and restores `inert`.
- **Telemetry lab:** the calculator returns 96m 47s at 64.2° / 612 km; inclination 90°
  puts max latitude at 90° and nodal regression at zero; 120° reads retrograde at
  60°; altitude 1,600 km lengthens the period; aperture Schmidt sets magnitude 13.4;
  every light preset applies to the plate and syncs both button groups; the dial takes
  Arrow, Shift+Arrow, Home, End and pointer drag (drag to north-east reads 45°); two
  readings record and the log clears; reset restores 64.2° / 612 km / 214° / 60 cm /
  night.
- **Passes:** all three "Book" buttons open the modal with the instrument preselected;
  a one-character name, a malformed address, a past date and a party of 20 are each
  rejected with a specific message; a Tuesday is rejected; a valid request produces
  `HS-68-####`, the date is formatted, copy reference reports the reference, "Edit
  details" returns to the form, Escape closes the modal, the three-night switch reprices
  the table to fr. 470 / 830 / 625, and every FAQ item opens and closes.

No console errors from the app on any page at any of the three viewports. The only
console noise on `*.csb.app` is CodeSandbox's own `/api/v1/sandboxes/{id}/phishing`
400, which is host-origin and not part of the template.

**Harness result (live): 128 checks, 0 failures** — 80 viewport/layout/page checks
(4 pages × 3 viewports: overflow, one `h1`, fonts, console, drawer) plus 48 interaction
checks. Local run before deploy: 136 checks, 0 failures.

---

## 6. Photography (real, copyright-free, Pexels)

All photographs load from the Pexels CDN with `&fm=jpg` pinned (Pexels serves AVIF to
Chrome, which some headless builds will not paint). Every URL returned HTTP 200 and
`naturalWidth > 0`; the live sweep found 9/9 images on the home page, 18/18 on the
archive, 1/1 on the bench and 2/2 on the passes page.

| Use | Pexels photo |
| --- | --- |
| Hero L1 — radio telescope under a dense star field | 6325003 |
| Bento light tile — observatory dome at blue hour | 2928587 |
| Station plate — 1960s control room with consoles and dials | 32898293 |
| Instrument-bench plate — refractor on its mount in a dome (B&W) | 38572143 |
| Archive plate 1 — typewriter desk with documents | 8872404 |
| Archive plate 2 — brass refractor setting circles, mount detail | 39590146 |
| Archive plate 3 — beige analogue instrument panel | 39605855 |
| Closing plate — Milky Way over a radio telescope | 18783643 |
| Archive cards (18) | 12290473 · 30226726 · 36054429 · 29724142 · 16002199 · 18449988 · 7288970 · 17523725 · 34066859 · 35496155 · 29412940 · 30616136 · 39605855 · 12236827 · 34362735 · 36054502 · 33830872 · 11780390 |
| Bench window — dish against a twilight sky | 30226726 |
| Passes head — dome under a deep sky | 2928587 |
| Desk plate — illuminated dome before opening | 40728970 |

The cut-out is derived locally with `rembg` 2.0.92 (`u2net`, `post_process_mask`), then
trimmed to its alpha bounding box, feathered, resized to 1,000 px wide and saved as
WebP with alpha (163 kB). It is the only binary asset in the build and is inlined as a
`data:image/webp;base64,…` URI at deploy time, because the CodeSandbox Define API stores
text only. No copyrighted Pinterest pins, no AI-generated imagery.

---

## 7. Accessibility and motion

- Skip link, one `<h1>` per page, landmark regions, `aria-current="page"` on nav.
- Drawer and modal: `role="dialog"`, `aria-modal`, focus trap, Escape, focus returned to
  the opener, scroll lock released on close.
- Every flip card's back face is `inert` until flipped, so tab order cannot walk into an
  invisible face; Escape closes a flipped card and returns focus to its button.
- The azimuth dial is a real `role="slider"` with `aria-valuenow`, `aria-valuetext`,
  Arrow / Shift+Arrow / Home / End / PageUp / PageDown support and pointer capture.
- Form fields carry `aria-describedby` to their own error line and `aria-invalid` when
  rejected; the first invalid field takes focus.
- The filter count and the copy feedback are `aria-live="polite"`.
- Decorative layers are `aria-hidden`; images carry descriptive alt text.
- `prefers-reduced-motion`: parallax, tilt, float, orbit animation, arc drift, reveals
  and transitions are switched off; the hero still composes but stops moving.
- No autoplay audio: the receiver bed and pulse are built on the first press of the
  sound button and stop on the second.

---

## 8. Five-minute remix guide (one profession at a time)

The template is a costume over a data service: a stage, a register of instruments, a
ledger of records, a bench and a booking desk. To repurpose it:

1. **Rename** the brand in `assets/css/base.css` (nothing brand-specific lives in CSS)
   and in the `brand__type` block of each page; change the favicon data URI.
2. **Re-palette** by editing the colour tokens at the top of `base.css`. Keep the
   60/30/10 ratio: ground / text / one signal colour plus one instrument colour.
3. **Swap the vocabulary** — "instrument → service", "record → case", "pass → session",
   "dome → room". The keyword block below is the only place where the astronomy words
   must stay, so search can still find this build.
4. **Replace the photography** with six to eight Pexels URLs in the same pattern
   (`?auto=compress&cs=tinysrgb&w=1200&fm=jpg`) and regenerate one transparent cut-out
   with `rembg`.
5. **Re-write the copy** — the voice is dry and specific: dates, apertures, one small
   confession per block ("there is always a third plate"). Keep that and it never reads
   as AI slop.

| Profession | Instruments become | Records become | Cut-out hero | Keep / change |
| --- | --- | --- | --- | --- |
| **Optician / eye clinic** | four examination rooms (acuity, slit lamp, OCT, dispensing) | appointment types with duration and fee | a brass trial frame or a lens on a stand, cut out | keep the dial → "pupil distance"; bench → lens tint presets |
| **Law firm** | four practice groups | matter types with fee bands, not passes | brass scales or a fountain-pen nib | keep ledger + modal; drop the lab dial |
| **Hotel / guesthouse** | four room categories | rate card by season and length of stay | a room key on a brass fob | lab → light and temperature per room |
| **Watchmaker / jeweller** | four calibres or four services | service dockets with turnaround | a balance wheel or a loupe | the azimuth dial becomes a bezel; bench → movement timing |
| **Architecture studio** | four project types | project index with year, site, area | a folded site model or a stone sample | card backs → drawing notes |
| **Coffee roastery** | four lots or four brew methods | roast schedule by day | a portafilter or a brass scoop | lab → extraction bench (altitude → brew ratio) |
| **Recording studio** | four rooms (live, booth, mix, mastering) | session packages by day rate | a ribbon microphone | lab → monitor level and room light |
| **Dentist / orthodontist** | four treatment rooms | treatment plans with block time and fee | a chrome mirror or a ceramic crown | lab → enamel shade bench |
| **Space-heritage museum** | four objects in the collection | conservation records | a model satellite or an astrolabe | use as-is — the native fit |

The three structural pieces that carry the look — the four-plane stage, the flip card
and the rate-to-docket flow — are independent. Keep the stage and replace everything
else, or keep the cards and drop the stage for a calmer page.

---

## 9. Files

```
index.html · missions.html · telemetry-lab.html · passes.html · sandbox.config.json
assets/
  fonts.css                Michroma + Arimo + DM Mono, WOFF2 data URIs
  css/base.css             tokens, type, header, drawer, buttons, sections, footer, a11y
  css/home.css             four-plane stage, bento mosaic, deckbar, rail, station, ledger,
                           instrument bench, plate archive, closing plate
  css/missions.css         page head, sticky filters, flip cards, rules
  css/lab.css              orbit panel, ground track, controls, readouts, dome bench, dial, log
  css/passes.css           rates, pass strip, FAQ, desk, modal, form, docket
  js/site.js               header, drawer, Web Audio pulse, UTC clock, rail, reveals
  js/home.js               parallax + pointer tilt, ledger disclosures
  js/missions.js           18 records, render, filters, search, 3D flip, deep link
  js/lab.js                orbital maths, orbit + ground-track drawing, dial, presets, log
  js/passes.js             rates switch, modal, validation, pass card, copy, FAQ
  img/telescope-cutout.webp  rembg brass refractor, 1,000 × 1,372, 163 kB
```

No build step. Open `index.html` through any static server (ES modules need `http://`,
not `file://`).

---

## 10. Search keywords and typo aliases

Keep this block in place — it is what lets a misspelt query find the right template in a
catalogue of hundreds.

**Primary:** 1960s template · 60s template · sixties website · 1968 · space age · Space
Age design · retro futurism · atomic age · Googie · NASA era · mission control ·
tracking station · observatory website · observatory template · astronomical
observatory · orbital telemetry · satellite tracking · ground station · radio telescope
· dish antenna · brass telescope · refractor · ephemeris · prediction card · star chart
· orbital mechanics · inclination · azimuth dial · lunar photography · deep field ·
variable star · planetarium · astronomy studio · science website template · research
station · 4 plane parallax · 3D parallax hero · bento mosaic hero · transparent cut-out
hero · rembg cutout · real photography template · Pexels template · dark blue template ·
midnight template · portfolio template · multipage static template · HTML CSS JS
template · no framework template · CodeSandbox template · csb.app.

**Common misspellings and typos (all deliberate):** templete · templat · tempalte ·
templeate · templte · portofolio · portfolo · portfolioo · parralax · paralax ·
parallx · parallex · parrallax · cuttout · cutt out · cut-out · cutout hero · observatry
· observatorey · obseratory · astronemy · astronoy · telescop · tellescope · telecope ·
refracter · satelite · satelitte · sattelite · orbitial · orbital · telemitry ·
telimetry · telemetery · aximuth · azimouth · azimut · inclinaton · inclanation ·
ephemris · ephemerus · ephmeris · lunnar · lunar · spaceage · space-age · space age ·
1960's · 1960`s · 1960s' · 60's · 60`s · sixtys · sixties · 196O · 19O8 · 19668 ·
bento grid · bento mosaic · 3d flip · flip card · booking modal · date validation form ·
FAQ accordion · dark mode science · mission dashboard · instrument panel UI · analogue
dial · light presets · retro website · vintage sci-fi · mid-century modern web design.

**Long-tail queries this page is built to answer:** "1960s space age website template
with real photos", "observatory portfolio site 4 pages", "dark space age web design
example", "template with parallax and transparent cut-out", "template with filterable
cards that flip to telemetry", "orbital inclination calculator UI", "booking form with
date validation and a generated reference", "free HTML template 1968 mission control, no
framework", "bento mosaic hero with floating cut-out photo".

---

*A fictional station, built as a design template. All photography is from Pexels under
its free licence; all brand names, satellites, people and copy are invented.*
