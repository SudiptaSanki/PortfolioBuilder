# Solara Optics — Precision Cinema Lens & Anamorphic Optical Atelier

A four-page template for a cinema lens atelier in a converted glassworks in Pantin:
twelve lenses, three collimation benches, one grade. Real copyright-free photography, a
four-plane 3D stage with a `rembg` cut-out floating over the type, a caustic light field
on canvas, a Voronoi crack-seam grade compare, holographic coating-foil flip cards, and a
working depth-of-field bench that computes bokeh from the optics.

- **Live:** https://mhz6mv.csb.app/
- **Editor:** https://codesandbox.io/s/mhz6mv
- **Source:** `templates/solara-optics-3d/`
- **Stack:** plain HTML, CSS and vanilla ES modules. No framework, no build step, no
  dependencies, no external font or script request. `sandbox.config.json` is
  `{"template": "static"}`.
- **Screenshots:** `downloads/solara-optics-3d-live.png` (1440 × 6553, full home page),
  `downloads/solara-optics-3d-lenses.png` (1440 × 3416, full line page, one card open)

---

## 1. What this is

| | |
| --- | --- |
| Brand | **Solara Optics** — precision cinema lenses & anamorphic optics |
| Founded in the fiction | 2004, in Bay 7 of the former Verrerie Lumen |
| Base | 41 rue des Verriers, 93500 Pantin, Paris · 48°53′ N 2°24′ E |
| Sector | Cinema lens design, collimation, rental, rehousing |
| The line | 12 lenses: 6 S1 primes · 4 A2 2× anamorphics · 2 Z7 zooms |
| Pages | 4 — `index.html`, `lenses.html`, `optics-lab.html`, `book-bay.html` |
| Hero architecture | **Full-bleed four-plane stage + bottom editorial bar** — no two-column split |
| Foreground hero | `rembg` (U²-Net) cut-out of a real lens rear cell and brass mount, feathered alpha, WebP |
| Palette | Optical Slate `#070B12` (60 %), Crystal Ash `#F1F5F9` (30 %), Anamorphic Cyan `#06B6D4` + Amber Flare `#F59E0B` (10 %) |
| Type | Saira Condensed (display, lens engraving) · IBM Plex Sans (body) · IBM Plex Mono (serials, T-stops, tables) |
| Fonts | All three self-hosted as WOFF2 data URIs in `assets/fonts.css` — 182 kB, zero CDN calls |

### The four pages

| File | What it holds |
| --- | --- |
| `index.html` | Four-plane stage, bottom editorial bar, bench statement + five stats, **grade compare** (Voronoi crack seam), five-row **bench ledger** with expandable notes, three series cards, two bench plates, four-stage process, closing band |
| `lenses.html` | Page head over a real photograph, sticky **three-filter rail + free-text search**, twelve **coating-foil flip cards** drawn to barrel length, spec sheet on the back, empty state, "how to read a card", rental rate band |
| `optics-lab.html` | **Depth bench**: focal length, T-stop, focus distance, three formats, 2× anamorphic switch, four lighting presets, live canvas scene (chart + practicals + bench), eight computed readouts, formula disclosure |
| `book-bay.html` | Three bays with **half/full-day rate switch**, booking dialog with real date rules (Tue–Sat, two working days ahead, four months out), generated docket reference, six-question FAQ, desk block |

---

## 2. The four-plane stage (Z-depth map)

One `perspective` stage fills the viewport. Each plane moves at its own rate on scroll;
the cut-out also takes pointer tilt. Nothing below the stage is allowed to become a second
hero.

| Plane | Z | Contents | Motion |
| --- | --- | --- | --- |
| **L1** photograph | −180 | Pexels 40399676 — a 2× anamorphic lens on a cinema rig, warm practicals blown out. Cropped in CSS with `transform: scale(1.6)` and origin `78% 52%` so the barrel's focus and aperture scales become the backdrop and the third-party engraving leaves the frame. `saturate(.86) contrast(1.04) brightness(.8)` under a four-layer wash. | depth −0.18: rises slowest |
| **L2** caustic light | −90 | Canvas **caustic isobar field**: 15 wavefront rings leave the pointer like a point source, distorted by two sine terms; a fainter amber family sits on the window in the photograph; ten faint spokes, two internal-reflection ghosts, and a horizontal **anamorphic streak** through the source. A 96 px graticule and registration marks sit under it at 16 % | depth −0.09, rings follow the pointer with 0.12 easing, phase drifts at 0.007 |
| **L3** display type | +40 | `SOLARA` in Saira Condensed at up to 116 px, `T1.4` as an outlined figure with an amber flare dot, hairline, role line, three tags, kicker with coordinates | depth +0.04 |
| **L4** cut-out | +145 | `assets/img/lens-cutout.webp` — 831 × 855, 90 kB. Source photo Pexels 29835958, background removed with `rembg` (`u2net`, `post_process_mask`), cropped to the lens, 0.6 px alpha feather | depth +0.145, pointer tilt ±10 px, ±7 px Y, 1.4° rotate |

The **bottom editorial bar** is the fourth element of the hero, not a card: a winter bench
slate line, three lens chips that deep-link into the filter rail (`lenses.html#s1`), and the
booking action with the line count. On phones the chips drop and the bar keeps the slate
and the button.

---

## 3. Palette and type

**60 / 30 / 10. No pure black, no warm cream, no second dark ground colour.**

| Role | Colour | Use |
| --- | --- | --- |
| 60 % | `#070B12` Optical Slate (+ `#0A101A`, `#0E1622`, `#131E2C`, `#1A2635` elevations) | page ground, panels, cards |
| 30 % | `#F1F5F9` Crystal Ash (+ `#D7DEE8`, `#9AA8BA`, `#6B7A8E`, `#48566A`) | display type, body, chalk plates |
| 10 % | `#F59E0B` Amber Flare | primary buttons, RSVP actions, T-stop engraving, "REQUIRED" flags |
| accent | `#06B6D4` Anamorphic Cyan | isobars, links, active filters, focus states, slider thumbs |
| material | brass in the photograph only | the cut-out mount, the barrel mount in each card |

**Type.** *Saira Condensed* carries display because lens barrels are engraved in squared,
condensed capitals — it is the closest open face to that signage. *IBM Plex Sans* is the
engineering-documentation voice for body copy, and *IBM Plex Mono* takes every serial,
T-stop, focal length and table. No Google CDN: all three are inlined as WOFF2 data URIs
(latin subset, six faces, 182 kB of CSS).

---

## 4. Component inventory

| Component | Where | What it actually does |
| --- | --- | --- |
| **Caustic isobar field** | `index.html` L2, `home.js` | Canvas 2D. Rings recompute every third frame; pointer drives the source; the streak is a `screen` gradient; stops dead under `prefers-reduced-motion` |
| **Grade compare — Voronoi crack seam** | `index.html`, `home.js` | The same photograph drawn twice into offscreen canvases: raw (Log-C4: `saturate(.5) contrast(.82)` + a soft-light green wash) and graded (Solara 2383: contrast + a cyan→amber soft-light gradient + vignette). Composited along a 26-point jagged seam with a dark edge and a cyan filament. Drag anywhere, arrows ±2 (shift ±10), Home/End, Enter centres, `aria-valuenow`/`aria-valuetext` live |
| **Bench ledger** | `index.html`, `home.js` | Five rows with `aria-expanded` disclosures: lens, serial, state dot, next slot, bench notes as prose + `<dl>` facts. Hidden rows are truly hidden (`[hidden]` wins with `!important`) |
| **Coating-foil flip cards** | `lenses.html`, `lenses.js` | Each front is an SVG **side elevation** of the barrel, drawn to length (18 mm → 146 px tube, 200 mm → 258 px), with knurled focus ring, focus scale, aperture ring, engraved focal and T, and a brass mount. A conic spectral film with a diffraction band and a pointer-tracked specular lobe sits over it; `--hue0` is set per series so S1/A2/Z7 coat differently. Click the front or press the button to flip on a 1500 px perspective; the back carries a 9-row spec sheet |
| **Filter rail** | `lenses.html`, `lenses.js` | Series × format × mount chips + free-text search over a hidden `data-query` string (focal, series, mount, synonyms like "eighteen"). Live count, live region, empty state, reset, and hash deep links (`#s1`, `#a2`, `#z7`) |
| **Depth bench** | `optics-lab.html`, `lab.js` | Real optics, not a preset render: CoC = diagonal/1500; `H = f²/(N·c) + f`; near/far from `s`; bokeh from `f²/N · |d−s| / (d(s−f))`. Every background practical is sized by its own defocus, the chart blurs by its own, the foreground barrel blurs by its own. Four lighting presets (Tungsten 3200 K, HMI 5600 K, Neon mix, Moonlight 9000 K) re-light the wall, window, floor, practicals, chart tint and bench edge. Anamorphic switch doubles bokeh horizontally and adds the streak |
| **Booking dialog** | `book-bay.html`, `book.js` | Native date input with `min`/`max`; refuses past dates, Sunday/Monday, anything inside two working days, anything past four months; inline `role="alert"` errors; focus moves to the first invalid field. On success it hides the form, shows a docket with a generated reference (`SOL-B09-261222-WO`), date, session and rate, and plays the shutter if sound is on |
| **Shutter & focus motor** | all pages, `site.js` | Opt-in only. Web Audio: two band-passed noise clicks 70 ms apart, then a sawtooth pull through a low-pass with a little noise on top. Nothing is built until the first press; gain ramps to 0.22 |
| **Rate switch** | `book-bay.html` | Half day / full day toggles three prices and their labels; the dialog reads the same table |
| **FAQ** | `book-bay.html` | Native `<details>` accordions — keyboard and screen-reader behaviour for free |
| **Header / drawer** | all pages | Fixed header with scroll state; mobile drawer with focus trap, Escape, body lock, focus restore, resize close |

### Accessibility

Skip link, one `h1` per page, `aria-current` on the active nav item, focus-visible rings on
every control, 3D cards that manage `inert` + `aria-hidden` on the face they are not showing,
a labelled slider role for the compare seam, `role="status"` for filter counts, dialog
semantics with a trap and restore, and a full `prefers-reduced-motion` path that stops the
parallax, the field loop and every transition. A `<noscript>` style reveals all `.rv` content
if scripts never run.

---

## 5. Verified on the live build

Headless Chromium against https://mhz6mv.csb.app/, 16 December 2026.

| Check | Result |
| --- | --- |
| Horizontal overflow, 1440×900 | **0 px** on all four pages |
| Horizontal overflow, 390×844 | **0 px** on all four pages |
| Horizontal overflow, 844×390 | **0 px** on all four pages |
| Console / page errors | **0** on every page at every viewport (host phishing/CORS notices excluded) |
| Photographs | **5 / 5** on `index`, **1 / 1** on `lenses`, `naturalWidth > 0` after scroll; cut-out is an inlined WebP |
| Fonts | 5 families loaded from the local `fonts.css`; no fonts.googleapis / gstatic request |
| Grade seam | drag 52 % → 74 %, ArrowLeft → 72 %, `aria-valuenow` tracks |
| Ledger | row 1 opens (`aria-expanded="true"`, log height > 20 px) and closes |
| Sound | `aria-pressed="true"`, AudioContext `running`, master gain 0.22 |
| Filters | 12 → 4 (A2) → 1 (A2 + search "45") → reset 12; empty state appears at 0 |
| Flip cards | front tap flips, `inert` moves to the front, back button returns; tapping the spec sheet no longer closes it |
| Depth bench | 58 mm T2 f/2.4 m → 2.69–2.87 m; 135 mm T8 → 2.76–2.79 m; NEON MIX + 2× updates the HUD and the iris readout |
| Booking dialog | Bay 09 preselected, `min=2026-12-18`, Sunday refused with the weekday message, valid Tuesday produces `SOL-B09-…` with the half-day rate |

---

## 6. File map

```
templates/solara-optics-3d/
├── index.html                 four-plane stage, compare, ledger, line, plates, process
├── lenses.html                filter rail + 12 flip cards + reading + rates
├── optics-lab.html            depth bench canvas + controls + readouts + maths
├── book-bay.html              bays, rates, booking dialog, FAQ, desk
├── sandbox.config.json        {"template": "static"}
├── README.md                  this file
└── assets/
    ├── fonts.css              6 WOFF2 faces as data URIs
    ├── css/base.css           tokens, reset, header, drawer, buttons, footer, reveal
    ├── css/home.css           stage, editorial bar, sections, ledger, cards, closing
    ├── css/lenses.css         head, filter rail, 3D cards, foil, spec backs, sets
    ├── css/lab.css            bench frame, sliders, segmented controls, readouts
    ├── css/book.css           bays, rate switch, steps, FAQ, desk, dialog, form
    ├── js/site.js             header, drawer, Web Audio, reveals
    ├── js/home.js             parallax, caustic field, grade compare, ledger
    ├── js/lenses.js           barrel SVGs, foil tilt, flip state, filters
    ├── js/lab.js              optics maths + canvas scene + presets
    ├── js/book.js             rates, date rules, dialog, docket
    └── img/lens-cutout.webp   rembg cut-out, 831 × 855, 90 kB
```

No `package.json`, no `vite.config.js`: the Define API would treat the folder as a bundler
project and serve CSS as HTML. `sandbox.config.json` is what keeps it static.

---

## 7. Five-minute remix (any precision profession)

The template is one design system with a lens-shaped subject. Swap the subject and the
system holds. Each of these is a 20–40 minute job, most of it copy.

**The three global moves**

1. **Palette** — `assets/css/base.css`, `:root`. Keep the 60/30/10 ratio; change the four
   ground values, the ash ramp, and the two accents. Do not introduce a second dark ground.
2. **Type** — `assets/fonts.css` holds data URIs. Either swap the family names in `:root`
   and re-embed (Google Fonts CSS2 → download the latin WOFF2 → base64), or add
   `@font-face` rules pointing at local files.
3. **Words** — brand name appears in `brand__type`, the hero `stage__word`, the footer and
   the `<title>`s; the fiction lives in the statement, the ledger notes and the process
   steps. Keep the register specific: numbers, distances, materials, times.

| Profession | Keep | Swap |
| --- | --- | --- |
| **Independent watchmaker** | Four planes, ledger, compare, flip cards, bench | Hero photo → a calibre on a bench; cut-out → a balance wheel or a caseback; "lens / T-stop" → "calibre / frequency"; lab → amplitude & beat-error calculator; ledger states → "on the timing machine", "cased", "regulated" |
| **Aerospace instrument maker** | Stage, process, rates | Hero → a cockpit instrument cluster; cut-out → an altimeter face; copy in hours, altitude, tolerance; lab → an airspeed/altitude dial; bays → test cell, vibration table, clean room |
| **Pro-audio microphone atelier** | Flip cards, filters, compare | Barrel SVG → a capsule side elevation (body length by model); specs → capsule size, self-noise, SPL, pattern; compare → raw vs de-noised take; lab → polar pattern & proximity-effect bench |
| **Surgical optics / endoscope service** | Ledger, booking, process | Hero → a scope on a tray; specs → diameter, working length, angle of view; ledger → "sterilised", "in repair", "awaiting loan kit"; bays → clean room, leak test, image stack |
| **Observatory / telescope maker** | Four planes, lab | Hero → a dome slit at blue hour; cut-out → a refractor cell; lab → focal ratio, Airy disc, seeing; line → eyepiece families; rates → night sessions |
| **Architectural lighting studio** | Palette, compare, cards | Hero → a façade at dusk; cut-out → a luminaire; line → twelve fixtures with lumen/W/CCT instead of focal/T; lab → beam angle, throw, illuminance at distance; compare → unlit vs lit exposure |

### The swaps that matter most

- **Hero cut-out.** Replace `assets/img/lens-cutout.webp` with your own `rembg` cut-out at
  similar proportions (portrait-ish, object centred, transparent background). Keep it under
  ~120 kB as WebP; the deploy script inlines it.
- **Hero photograph.** One line in `index.html` (`L1` img `src`), then tune
  `object-position`, `scale` and `transform-origin` in `.stage__photo img` so the subject
  sits behind the type rather than under it.
- **The line.** In `lenses.html`, each card carries `data-series`, `data-format`,
  `data-mount`, `data-focal`, `data-query` and a spec `<dl>`. `lenses.js` draws the barrel
  from `data-focal` and the series, so changing the focal changes the drawing. Keep
  `data-query` rich — it is what the search box matches.
- **The lab.** `lab.js` holds `SENSORS` and `STOPS` at the top; the formulas below them are
  subject-neutral. Swap `PRACTICALS` and the `PRESETS` colours for your own scene.
- **The booking rules.** `book.js`: `RATES`, `BAY_NAMES`, `isOpen()` (currently Tue–Sat),
  `minDate` lead time, and the 120-day horizon.

---

## 8. Photography & licence notes

All photographs are Pexels, free for commercial use, no attribution required. They are
served from `images.pexels.com` with `&fm=jpg` pinned: Chrome is served AVIF otherwise, and
a large AVIF can report a size yet never paint in headless Chromium.

| Use | Pexels id | Size |
| --- | --- | --- |
| Stage L1 | 40399676 | w=2400, CSS-cropped 1.6× |
| Grade compare | 30878454 | w=1600 |
| Plate A — lens stripped on the bench | 12738910 | w=1200 |
| Plate B — camera prep | 38059010 | w=1000 |
| Closing band | 31329890 | w=1800 |
| `lenses.html` page head | 19079982 | w=1800 |
| Cut-out source | 29835958 | w=2000 → rembg → 90 kB WebP |

The cut-out is made locally, never a copyrighted pin: `rembg` U²-Net with
`post_process_mask`, cropped to the lens, alpha feathered 0.6 px, exported WebP q88. All
brand names, lens names, serials, prices and copy are original fiction.

---

## 9. Search & discovery keywords

Dense block for site search, sitemaps and typo-tolerant lookup. Solara Optics is a
**3D cinema lens atelier template** — four pages, real photography, 4-plane parallax,
rembg cutout hero, canvas shader effects, booking flow.

**Primary:** 3D cinema lens template · cinema lens atelier website · anamorphic lens studio
template · optical atelier portfolio · camera lens rental website template · lens maker
portfolio · 4-page cinema optics template · real photo 3D template · parallax lens website ·
rembg cutout hero · holographic coating card · depth of field simulator · bokeh simulator ·
grade compare slider · Voronoi crack seam · caustic light field · anamorphic flare.

**Typos and aliases:** cinema lense, camera lense, lense template, lenz, lense atelier,
anamorphic lense, optiks, optics templete, templatee, templete, templet, portofolio,
portofolio template, portfolio tempate, parralax, paralax, parallaxx, cutout hero, cut-out,
rembg hero, rem bg, shader effects, shaders, canvas effects, webgl effects, holographic
foil, foil card, flip card, 3d flip card, before after slider, compare slider, image
compare, depth of feild, depth-of-field, DOF calculator, bokeh simulater, T stop, t-stop,
focal lenght, focal length, anamorfic, anamorphik, cinemascope, 2x squeeze, lens flare,
anamorphic flare, film set, film production, cinematographer, director of photography, DoP,
camera house, rental house, lens rental, collimation, rehousing, PL mount, LPL mount,
E mount, full frame, super 35, grand format, vista vision, 4 page template, four page site,
dark slate, cyan and amber, self-hosted fonts, no dependencies, static site, csb.app.

**Aliases by page:**

- `index` — home, atelier, studio home, hero, four plane stage, editorial bar, bench ledger,
  rental ledger, calibration log, optical grade, raw vs graded, before after, process,
  plates, closing CTA. Aliases: hompage, homepge, stare page, heros.
- `lenses` — the line, catalogue, catalog, lens list, product grid, filters, spec sheet,
  coating, barrel, primes, anamorphics, zooms. Aliases: catologue, catlog, lense catalog,
  filterable grid, product cards.
- `optics-lab` — depth bench, optics lab, dof bench, bokeh lab, simulator, focal length,
  T-stop, hyperfocal, circle of confusion, lighting presets. Aliases: optic lab, optiks lab,
  simmulator, simulator page, boke lab.
- `book-bay` — booking, book a bench, reservation, rates, pricing, date validation, modal,
  dialog, FAQ, contact, desk. Aliases: boking, bookign, reservaton, priceing, book a bay,
  book the bay, appointment.

**Era / style words:** contemporary technical, precision engineering, instrument-panel,
engraved, brass and slate, anamorphic cinema, night exterior, cool dark UI.
