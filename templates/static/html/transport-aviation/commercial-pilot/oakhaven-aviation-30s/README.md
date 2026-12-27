# Oakhaven & Co. — 1930s Golden Age of Aviation & Streamline Moderne atelier

A four-page charter and travel house set in 1936: four aircraft, nineteen printed
routes, a dispatch desk that answers before the second ring. Built as a portfolio
template with real copyright-free photography, a four-plane 3D parallax stage and a
`rembg` cut-out propeller floating over the type.

- **Live:** https://pv9k87.csb.app/
- **Editor:** https://codesandbox.io/s/pv9k87
- **Previous build of this folder:** https://n22ms5.csb.app/ (same code before the final
  card-exposure pass; the `pv9k87` sandbox is the one to share)
- **Source:** `templates/oakhaven-aviation-30s/`
- **Stack:** plain HTML, CSS and vanilla ES modules. No framework, no build step, no
  dependencies. `sandbox.config.json` is `{"template": "static"}`.
- **Screenshots:** `downloads/oakhaven-aviation-30s-live.png`,
  `-routes.png`, `-lab.png`, `-docket.png`, `-mobile.png`

---

## 1. What this is

| | |
| --- | --- |
| Brand | Oakhaven & Co. — Charter & Travel Atelier |
| Founded in the fiction | 1931, by Alethea Voss-Oakhaven |
| Base | Oakhaven Field, Wrenmoor · 51°07′ N, 0°58′ E · elevation 214 ft |
| Era | 1936 — Golden Age of Aviation, Streamline Moderne, speedline chrome |
| Sector | Air charter, scheduled mail/passenger routes, travel atelier |
| Pages | 4 (`index`, `routes`, `cockpit-lab`, `charter`) |
| Hero architecture | **Full-bleed interactive stage + bottom editorial bar** — no two-column split |
| Foreground hero | `rembg` (U²-Net) cut-out of a real propeller-and-spinner photograph, plus a brass compass cut-out |
| Palette | Aviation Navy `#071122`, Cloud Silver `#F1F5F9`, Signal Vermilion `#E11D48`, Brass Gold `#F59E0B` |

### The four pages

| File | What it holds |
| --- | --- |
| `index.html` | 4-plane 3D stage, fixed telemetry rail, bottom editorial bar, the house, fleet register (4 tabbed airframes), route ledger with expandable flight logs, field notes + live weather board, closing plate |
| `routes.html` | Filterable ledger of all 19 routes (6 region filters + text search), 3D flip cards with flight-log backs, "reading the card" rules |
| `cockpit-lab.html` | Bench instrument: altitude slider, compass steering, four atmospheric light presets, four power settings, live air data, bench log you can write to and clear |
| `charter.html` | Fare table with single/return switch, booking modal with date + party validation and a generated docket, five-question FAQ, dispatch desk block |

---

## 2. The four-plane stage (Z-depth map)

The hero is one `perspective: 1400px` stage; each plane moves on scroll and pointer
tilt at its own rate. Nothing else in the layout is allowed to become a second hero.

| Plane | Z | Contents | Motion |
| --- | --- | --- | --- |
| **L1** photograph | −180 | Pexels hangar photograph (a 1930s twin-engine biplane under roof lights), object-position 58/52, `saturate(.78) brightness(.62)`, over a navy wash + amber rim gradient | −0.18 depth: rises slowest on scroll |
| **L2** atmosphere | −90 | 96 px navigation grid, six SVG speedlines with a silver→brass gradient, golden-hour rim light, bottom haze | −0.09 depth |
| **L3** display type | +40 | `OAKHAVEN` in Big Shoulders Display 800 with a five-stop 3D text-shadow stack, `· 36` as a brass outline figure, kicker + three hairline tags | +0.04 depth: leads the scroll |
| **L4** cut-outs | +145 | `assets/img/prop-cutout.webp` (1,100×1,124, 78 kB) and `assets/img/compass-cutout.webp` (520×464, 39 kB), both real photographs with the background removed by `rembg` and feathered alpha | +0.145: pointer tilt ±5° and its own drift animation |

The bottom editorial bar sits below the planes: season card on the left, three route
chips (AT-1 / AL-2 / CO-3) with block times in the middle, "Board the ledger" and the
field report on the right, with a chrome hairline across the top.

A fixed telemetry rail (ALT / HDG / IAS / OAT + field clock) reads the scroll position:
ALT climbs to 12,480 ft at the foot of the page, IAS and OAT follow, and the field clock
is pinned to GMT in the fiction — the page never reads or prints the visitor's own zone.

---

## 3. Palette and type

**60 / 30 / 10, no pure black, no warm cream.**

| Role | Colour | Use |
| --- | --- | --- |
| 60% | `#071122` Aviation Navy (+`#040b17` ink, `#0c1a30`, `#122542` elevations) | page ground, cards, panels |
| 30% | `#f1f5f9` Cloud Silver (+`#d7e2ee`, `#a9b9cc`, `#8b9db5`) | display type, body, rules |
| 10% | `#e11d48` Signal Vermilion | primary buttons, compass needle, error states |
| accent | `#f59e0b` Brass Gold | eyebrows, codes, active states, brass hardware |

Chrome is a gradient token (`--chrome`), used for every divider, top edge and speedline
so the metal reads the same on all four pages.

**Type (self-hosted WOFF2, inlined as data URIs — no Google Fonts, no network font
request):**

- **Big Shoulders Display** 400–800 — condensed industrial display, all caps at
  `line-height: .86`, `letter-spacing: -.012em`. It is the face that makes the page look
  1930s rather than "startup".
- **Jost** 400–700 — Futura-line geometric sans for body copy (Jost is the period-correct
  geometric, not Inter).
- **Commit Mono** 400/700 — tabular telemetry, codes, fares, flight logs, labels.

Fonts live in `assets/fonts.css` (~211 kB, latin subsets only, SIL OFL licences noted at
the top of the file).

---

## 4. Signature components (reusable)

| Component | Class / hook | Where |
| --- | --- | --- |
| Speedline rule — three tapering chrome hairlines ending in a brass stop | `.speedrule` | base.css |
| Chrome section rule with brass dot | `.speedrule::after` | base.css |
| Route code pill | `.code` | all pages |
| Eyebrow label with hairline | `.eyebrow` | all pages |
| Editorial section head (number, display title, note row) | `.sec-head` | all pages |
| Fixed telemetry rail | `.rail` / `[data-tel]` | index |
| 4-plane parallax stage | `.stage` / `[data-depth]` | index |
| Cut-out float with pointer tilt | `.cut` / `[data-tilt]` | index |
| Bottom editorial bar | `.deckbar` | index |
| Fleet register tabs (roving tabindex, arrow keys) | `.fleet-row[role=tab]` | index |
| Expandable ledger row + flight log | `.ledger-row` / `[data-row]` | index |
| Field weather board with status pills | `.board` | index |
| 3D flip card (front metrics / back log) with perforated edge | `.rcard` / `.is-flipped` | routes |
| Filter chips + live result count + reset | `.filters` / `[data-filter]` | routes |
| Analogue dial (SVG, JS-drawn ticks, rotating needle / compass card) | `.gauge` / `[data-alt-needle]` | cockpit-lab |
| Atmospheric light presets (CSS filter + gradient grade) | `.bench[data-light]` | cockpit-lab |
| Bench log (append / clear, browser-only) | `.benchlog` | cockpit-lab |
| Fare switcher (single / return, 1.8×) | `.fare-switch` | charter |
| Booking modal + field validation + generated docket | `.modal` / `[data-form]` | charter |
| FAQ disclosure with brass × | `.faq__item` | charter |
| Opt-in Web Audio radial engine + wind | `[data-audio]` / `window.OakhavenSite.sound` | all pages |
| Header, mobile drawer (focus trap, Escape, resize close, body lock) | `.site-head` / `.drawer` | all pages |
| Reveal on scroll (IntersectionObserver, off under reduced motion) | `.rv` | all pages |

---

## 5. Interaction inventory (what the harness exercises)

Every control below was clicked or keyed in headless Chromium at 1440×900, 390×844 and
844×390 against the live `csb.app` URL — **154 checks, 0 failures**.

- **Header:** scroll state, sound toggle (Web Audio starts and stops), drawer open/close,
  Escape, focus-visible, resize auto-close.
- **Index:** fleet tabs (all four airframes update name, role, description, six specs and
  the photograph), ledger rows expand/collapse with the flight log, telemetry changes with
  scroll, pointer tilt and parallax planes present.
- **Routes:** each of the six filters (19 / 4 / 4 / 4 / 4 / 3), free-text search, empty
  state, reset, card flip by click and by keyboard, back face inert toggling, "Request
  AT-1" deep link carries the code into the charter form.
- **Cockpit lab:** altitude slider to 7,000 ft (needle 180°, OAT negative, IAS/TAS/DA
  recomputed), heading ±30° with wrap and "Set north", all four light presets, all four
  power settings, log two readings, clear the log, reset the bench.
- **Charter:** fare switch, modal open, 16 bookable routes + unprinted charter, rejects a
  date inside three days, rejects a Sunday, rejects a party bigger than the airframe,
  live fare estimate, valid submit issues an `OKC-…` reference docket, copy to clipboard,
  close restores the form, FAQ disclosures toggle.

No console errors from the app on any page at any of the three viewports. The only console
noise on `*.csb.app` is CodeSandbox's own `/api/v1/sandboxes/{id}/phishing` 400, which is
host-origin and not part of the template.

---

## 6. Photography (real, copyright-free, Pexels)

All photographs are loaded from the Pexels CDN with `&fm=jpg` pinned (Pexels serves AVIF
to Chrome, which some headless builds will not paint). Every URL returned HTTP 200 and
`naturalWidth > 0` in the harness.

| Use | Pexels photo |
| --- | --- |
| Hero stage L1 — biplane in an arched hangar | https://www.pexels.com/photo/a-small-airplane-is-parked-in-a-hangar-27571817/ |
| Foreground cut-out — propeller + red spinner | https://www.pexels.com/photo/vintage-fighter-plane-propeller-close-up-38038516/ |
| Foreground cut-out — brass compass | https://www.pexels.com/photo/vintage-compass-6593988/ |
| The house plate — radial engine in a workshop | https://www.pexels.com/photo/retro-propeller-aircraft-parked-in-airdrome-shed-5262808/ |
| Fleet photographs | 33337426, 33337437 (yellow trainer), 2421198 (wing above alps), 20260262 (Junkers radial) |
| Routes page head + AT-1 card | https://www.pexels.com/photo/vintage-aircrafts-flying-in-formation-against-clear-sky-33736001/ |
| Route cards | 1831271, 19095699, 39500207, 16329636, 19589879, 2382848, 30622767, 5052064 |
| Cockpit lab window | https://www.pexels.com/photo/photo-of-airplane-wing-1831271/ |
| Charter page head + cabin | https://www.pexels.com/photo/seats-in-a-plane-19589879/ |

The two cut-outs are derived locally with `rembg` 2.0.92 (`u2net`, `post_process_mask`),
trimmed to their alpha bounding box, resized and saved as WebP with alpha. They are the
only binary assets in the build and are inlined as `data:image/webp;base64,…` at deploy
time, because the CodeSandbox Define API stores text only.

---

## 7. Accessibility and motion

- Skip link, one `<h1>` per page, landmark regions, `aria-current="page"` on nav.
- Drawer and modal: `role="dialog"`, `aria-modal`, focus trap, Escape, focus returned to
  the opener, scroll lock released on close.
- Fleet register is a real tablist with roving `tabindex` and Arrow/Home/End keys.
- Route cards: the back face is `inert` until the card is flipped, so tab order cannot
  walk into an invisible face; flips work from the keyboard.
- Every decorative layer is `aria-hidden`; images carry descriptive alt text.
- `prefers-reduced-motion`: parallax, tilt, drift, hover zoom, reveals and all transitions
  are switched off (the hero still composes, it just stops moving).
- No autoplay audio: the engine note and wind are built on the first press of the sound
  button, and the lab's power setting retunes the running engine.

---

## 8. Five-minute remix guide (one profession at a time)

The whole template is a costume over a service brand: a stage, a register of "airframes",
a ledger of routes, an instrument bench and a booking docket. To repurpose it:

1. **Rename** the brand in `assets/css/base.css` (nothing brand-specific lives in CSS) and
   in the `brand__type` block of each page; change the favicon data URI.
2. **Re-palette** by editing the eight colour tokens at the top of `base.css`. Keep the
   60/30/10 ratio: ground / text / one signal colour + one metal.
3. **Swap the vocabulary** — "airframe → room", "route → package", "flight log → service
   note", "charter → booking". The `README` keyword block below is the only place where
   the aviation words must stay, so search can still find this build.
4. **Replace the photography** with six to eight Pexels URLs in the same pattern
   (`?auto=compress&cs=tinysrgb&w=1200&fm=jpg`) and regenerate one transparent cut-out
   with `rembg`.
5. **Re-write the copy** — the template's voice is dry and specific (dates, weights,
   prices, one small confession per block). Keep that and it will never read as AI slop.

| Profession | Airframe becomes | Route ledger becomes | Cut-out hero | Keep / change |
| --- | --- | --- | --- | --- |
| **Dentist / orthodontist** | four treatment rooms (chair, scanner, steriliser, recovery) | treatment plans with block time and fee | a chrome dental mirror or a ceramic crown, cut out | keep dials → "chair telemetry"; lab → enamel shade bench |
| **Law firm** | four practice groups (litigation, property, family, private client) | matter types with fee bands, not routes | brass scales or a fountain pen nib, cut out | keep ledger, drop sound; charter → instruction form |
| **Hotel / guesthouse** | four room types | rate card by season and length of stay | a room key on a brass fob | lab → "light & temperature" panel per room |
| **Watchmaker / jeweller** | four calibres or four services | service dockets with turnaround | a balance wheel or a loupe, cut out | lab dials are already an instrument — reuse directly |
| **Architecture studio** | four project types | project index with year, site, area | a folded site model or a stone sample | ledger → project register; card backs → drawings notes |
| **Coffee roastery** | four lots or four brew methods | roast schedule by day | a portafilter or a brass scoop | lab → extraction bench (altitude → brew ratio) |
| **Recording studio** | four rooms (live, booth, mix, mastering) | session packages by day rate | a ribbon microphone, cut out | lab → monitor level and room light |
| **Wedding / event planner** | four package sizes | event dates with venue and count | a wax seal or a ring box | charter form → date + party + venue validation |
| **Aviation museum / flight school** | four aircraft | discovery flights and lectures | a propeller or a pilot's helmet | use as-is — this is the native fit |
| **Bike or watch repair** | four workbenches | turnaround table by job type | a spanner or a movement | ledger rows → job cards with photo backs |

The three structural pieces that carry the look — the four-plane stage, the speedline
rule and the flip card — are independent; you can keep the stage and replace everything
else, or keep the cards and drop the stage for a calmer page.

---

## 9. Files

```
index.html · routes.html · cockpit-lab.html · charter.html · sandbox.config.json
assets/
  fonts.css               Big Shoulders Display + Jost + Commit Mono, WOFF2 data URIs
  css/base.css            tokens, header, drawer, buttons, sections, footer, a11y
  css/home.css            4-plane stage, telemetry rail, deckbar, house, fleet, ledger, notes, CTA
  css/routes.css          filter bar, flip cards, rules
  css/lab.css             gauges, window plate, light presets, controls, bench log
  css/charter.css         fare table, booking panel, modal form, docket, FAQ
  js/site.js              header, drawer, Web Audio engine, field clock, telemetry, reveals
  js/home.js              pointer tilt + parallax, fleet tabs, ledger disclosures
  js/routes.js            19 route records, render, filters, search, 3D flip
  js/lab.js               dial ticks, air data maths, presets, power, bench log
  js/charter.js           fare switch, modal, validation, docket, deep-link prefill
  img/prop-cutout.webp    rembg propeller + spinner, 1100×1124, 78 kB
  img/compass-cutout.webp rembg brass compass, 520×464, 39 kB
```

---

## 10. Search keywords and typo aliases

Keep this block in place — it is what lets a misspelt query find the right template in a
catalogue of hundreds.

**Primary:** 1930s template · 30s template · thirties website · 1936 · Golden Age of
Aviation · aviation website template · airline template · air charter website · charter
flight booking template · travel atelier · travel agency template · Streamline Moderne ·
Art Deco aviation · speedline design · vintage aeroplane · propeller · hangar · radial
engine · brass compass · aviator · airmail · night mail · transatlantic route · alpine
flight · timetable ledger · 4 plane parallax · 3D parallax hero · transparent cut-out hero
· rembg cutout · real photography template · Pexels template · dark navy template ·
portfolio template · multipage static template · HTML CSS JS template · no framework
template · CodeSandbox template · csb.app.

**Common misspellings and typos (all deliberate):** templete · templat · tempalte ·
templeate · templte · portofolio · portfolo · portfolioo · parralax · paralax ·
parallx · parallex · parrallax · cuttout · cutt out · cut-out · cutout hero · avation ·
aviaton · avaition · aviatoin · airoplane · airplaine · airplan · areoplane · aeroplain ·
propellar · propellor · propeler · hangarr · hanger (hangar) · brass compas · compas ·
compasss · streamlin · stream line moderne · artdeco · art deco · artdeco aviation ·
vintge · vintagee · retrò · retro aviation · 1930's · 1930`s · 1930s' · 30's · 30`s ·
thirties · 193O · 19O3s · schedule ledger · timetable · time table · fair table (fare
table) · fare tabel · charrter · charters · chartr · flight ticket · book a flight ·
booking modal · date validation form · FAQ accordion · flip card · 3d flip · telemetry
dashboard · cockpit dashboard · instrument panel UI · altimeter · compass dial · light
presets · dark mode aviation · night flight · mail plane · air travel · airline site.

**Long-tail queries this page is built to answer:** "1930s aviation website template with
real photos", "vintage airline charter site 4 pages", "streamline moderne web design
example", "dark navy travel website with parallax and cut-out", "template with booking
modal and date validation", "template with filterable route cards that flip",
"cockpit instrument panel UI template", "free HTML template 1930s airline, no framework".

---

*A fictional atelier, built as a design template. All photography is from Pexels under
its free licence; all brand names, routes, aircraft, people and copy are invented.*
