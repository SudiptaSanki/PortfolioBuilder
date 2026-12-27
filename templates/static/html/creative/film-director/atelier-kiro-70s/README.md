# Atelier Kiro — 1970s analog film lab & mastering studio template

A four-page site for a film laboratory and tape mastering room built in 1974 and still running on the same Kyoto street. Warm-steel typography on espresso charcoal, silver manual pages, silver-halide contact sheets, VU meters, exposure scales and a transparent cut-out camera floating over a real darkroom photograph.

Everything here is invented: the studio, the staff, the prices, the addresses and the stock names. The photography is real and free to use (Pexels licence). Replace the copy and the prices before using it for a business.

| | |
|---|---|
| **Live** | https://w4h7vg.csb.app/ |
| **Editor** | https://codesandbox.io/s/w4h7vg |
| **Source** | `templates/atelier-kiro-70s/` |
| **Pages** | `index.html` · `stocks.html` · `darkroom.html` · `book-lab.html` |
| **Deploy** | CodeSandbox static, `sandbox.config.json` → `{"template":"static"}`, 16 text files, no build step |
| **Stack** | Hand-authored HTML + CSS + ES5-safe vanilla JS. No framework, no bundler, no CDN, no package.json |
| **Era** | 1970s analog darkroom / Swiss technical manual / reel-to-reel mastering |
| **Palette** | Espresso charcoal `#121013` (60 %) · Cool silver `#EEF1F5` (30 %) · Signal tangerine `#EA580C` + Cobalt `#2563EB` (10 %) |
| **Type** | Fraunces (display, variable opsz/SOFT/WONK) · Familjen Grotesk (text) · IBM Plex Mono (labels, ledgers, scales) — self-hosted WOFF2, inlined at deploy |
| **Photography** | 19 Pexels photographs, `&fm=jpg` pinned; two `rembg` cut-outs (Canon AE-1, Ampex 456 reel) shipped as WebP with alpha |

---

## 1. The hero: a curtain wipe over a four-plane 3D stage

No left-text / right-image split. The hero is a full-bleed photograph at four depths, with a **draggable vertical curtain** that wipes between the flat scan and the graded print of the same frame.

| Plane | Z | What is on it | How it is made |
|---|---|---|---|
| **L1** | `−180px` | The print: a real darkroom photograph (a printer at a Durst enlarger under red safelight) with an amber-tungsten grade and a vignetted base | Pexels `7205374`, `object-position 54% 33%`, `filter: sepia(.34) saturate(.82) contrast(1.16) brightness(.76) hue-rotate(-6deg)` + multiply gradients |
| **L1b** | `−150px` | The scan: the same frame, monochrome and flat, held behind the curtain | Same photo, `clip-path: inset(0 calc(100% − var(--wipe)) 0 0)`, `grayscale(.92) contrast(1.28) brightness(.72)`, silver-blue haze, vertical pleats and a tangerine edge |
| **L2** | `−90px` | Atmosphere: film grain, four registration crosshairs flanking the curtain, a safelight bloom, a sprocket strip along the top | CSS gradients + inline SVG `feTurbulence`; the crosshairs are pure CSS |
| **L3** | `+40px` | `ATELIER / KIRO ·74`: 1970s soft-serif extruded with a tangerine offset copy and a cobalt misregistration behind it | Fraunces at `opsz 26, SOFT 100, WONK 1`, two absolutely positioned ghost spans (decorative, `aria-hidden`) |
| **L4** | `+145px` | A 1976 Canon AE-1 with its 50 mm lens, background removed with `rembg`, floating with pointer tilt and scroll parallax | `assets/img/camera.webp` (1600 × 1355 RGBA, 205 KB), `rotateX/rotateY` driven by `--px/--py` |

Pointer parallax writes `--px` / `--py` on the stage; scroll writes `--sy`. Every plane reads the same variables at its own multiplier, so the layers separate in depth. All of it is disabled under `prefers-reduced-motion`.

### The curtain

- `role="slider"`, `aria-valuemin="7"`, `aria-valuemax="93"`, `aria-valuenow`, `aria-valuetext`, `aria-orientation="horizontal"`.
- Pointer drag (setPointerCapture), arrow keys ±2, page keys ±12, Home/End, and a live `WIPE nn%` readout.
- On arrival the curtain settles from 50 % to 42 % over 1.1 s; under reduced motion it is placed at 42 % with no animation.
- The readout, hint and grip reflow on mobile so they never cover the wordmark.

---

## 2. Page inventory

### `index.html` — the lab
- **Curtain-wipe hero** with the 4-plane stage, plate labels (`01 · Scan`, `02 · Print`), live Kyoto clock, and a three-column editorial bar (statement / bay status + next intake / CTAs).
- **Numbers strip** — 1,140 rolls, 9 baths, 2,600 tape hours, 52 years. Counters animate once on scroll; the markup already carries the final figures if JS never runs.
- **§01 The lab ledger** — 11 services in three lettered groups (A develop · B print · C master), each row a native `<details>` that opens to a photo, a bench note and a fact table. Group labels: `Develop · bench A · tanks 1–4`, and so on.
- **Ticker** — C-41, E-6, 20 °C, 1/4″, 456, CCIR, 4000 dpi, selenium. Pauses on hover and when off-screen.
- **§02 Process** — the silver band: five numbered steps, an animated rule that draws across each step, a tall darkroom plate with a figure caption, and two chemistry/queue cards.
- **§03 Contact sheet** — a viewer plus twelve frames (`01A`–`12`) with sleeve numbers, stock, exposure and development. Click or arrow-key a frame; the viewer and all four meta cells follow.
- **§04 Instruments** — two SVG VU meters with needles that drift with the tape hiss when sound is on, a tank board with three jobs and progress bars, and a densitometer readout.
- **§05 The tape room** — Ampex ATR-100 copy, four spec rows, a floating Ampex 456 reel cut-out that breathes (9 s loop).
- Closing CTA and a four-column footer with an outlined wordmark.

### `stocks.html` — the stock room
- Page header with four stats and a sprocket-edged strip of four photographs.
- **Sticky filter bar**: All 12 / 35 mm 05 / 120 04 / Tape 03, a live `Showing NN of 12` readout (`aria-live`) and a sort select (shelf order, speed, price).
- **Twelve 3D flip cards** — front: photograph, stock code, state chip (in stock / low / order in), colour band, name, ISO and price. Back (`rotateY(180deg)`, `preserve-3d`): speed, latitude, a five-bar grain indicator, development time, push range and expiry. Open one and the others close; `Escape` closes and returns focus to the card.
- **§03 Delivery** (silver): counter rules table, cold-case and tape notes.
- **§04 The developer shelf**: six developers with dilution, 400 ISO time and character.
- **§05 Tape library**: four tapes with width, speed, level and price.
- **§06 Bench notes**: storage, X-ray, expired stock.

### `darkroom.html` — the exposure lab
- **The easel**: a paper-white border around a real print, with safelight tint, burn vignette, photographic grain, easel crosshairs and a printed ruler. The print is graded live with CSS filters.
- **The console** (silver panel): negative selector (three real photographs), exposure `−3…+3 EV` in quarter-stop steps, print grade `0–5`, developer select, four room-light swatches (safelight, tungsten, daylight, mercury), an edge-burn switch, `Copy recipe` and `Reset`.
- **Readouts**: exposure time, density, contrast in ISO-R units, paper; and a computed **characteristic curve** (log H vs density) with a grade-2 reference, a metered dot and a guide line.
- **Recipe block**: the bench card as plain text — the same block `Copy recipe` puts on the clipboard (with a `textarea` fallback).
- **Seven-step bracket** at the current grade; click a strip to set the exposure.
- **Stand timer**: start / stop / reset, tenths of a second, held-time state, plus the agitation schedule.
- Three chemistry cards (D-76, Rodinal, Ilford MG IV).

### `book-lab.html` — the booking sheet
- Page header, a **fourteen-day availability strip** generated from the real date (closed Sundays and Mondays, earliest date 48 hours ahead and never on a closed day).
- **Three bay cards** (develop / print / master) with rates and a `Select bay` button that opens the sheet with that bay already chosen.
- **Booking sheet** as a native `<dialog>`: bay radios, date, session, name, email, rolls/tapes, induction, notes. Footer shows a live estimate.
  - **Date validation**: required, parses, not before the earliest open day, not beyond 90 days, never a Sunday or Monday — each with its own message.
  - Name, email and quantity validated too; an error summary lists every failure with a link that focuses the field, and the first invalid field receives focus.
  - Success: reference `AK-YYMMDD-nnn`, summary (date, session, name, quantity, total, reply-by), a prepared `mailto:` draft and `Book another`.
- **Rates** (silver) and **prep list** + address + map link.
- **FAQ**: six questions, accordion with `aria-expanded`, first one open.

---

## 3. Design system

- **Colour roles**, not a mood board: espresso is the stage, silver is the manual, tangerine marks anything live or chosen, cobalt marks the cold side of a scale (pull, low stock, second channel).
- **Swiss furniture**: 12-column feel, numbered sections (`§01`), figure captions (`FIG. 07 — seven-step bracket`), crop marks, hairline rules, mono labels at 8–10 px with 0.16–0.2 em tracking.
- **Fonts**: Fraunces carries the 1970s soft-serif weight (`SOFT 100`, `WONK 1` at display sizes); Familjen Grotesk keeps body text warmer than Helvetica; IBM Plex Mono runs every number, code and scale.
- **Motion**: reveals on scroll, a rule that draws across each step, a curtain settle, a breathing reel, needles and counters. Everything respects `prefers-reduced-motion`; the grain animation stops and the meters hold still.
- **Sound**: an opt-in toggle in the nav and the drawer. Brown-noise tape hiss through a high-pass and a slowly wobbling low-pass, plus a shutter thump and a relay click on real interactions. Nothing plays before the user presses it, and the choice is remembered in `localStorage`.
- **Drawer**: full-screen menu below 900 px, with focus moved to the first link, `Escape` to close, scroll lock, and a compact variant for landscape phones (links shrink to 22 px so all four fit).

---

## 4. Five-minute remix

The layout is not film-specific: it is a **technical instrument** layout. Change the nouns, the accent hue and the photographs, and it serves any trade that sells precision, process or patience.

| Profession | Keep | Swap |
|---|---|---|
| **Recording studio** | VU meters, tape room, bay C, contact sheet → session log | "film" → "takes", rolls → tracks, darkroom navy → oxblood + brass, camera cut-out → a condenser microphone cut-out |
| **Coffee roastery** | Ledger of services, process steps, developer shelf → green-bean shelf | exposures → roast curves, darkroom console → roast-profile simulator (time/temp sliders), bays → cupping rooms |
| **Letterpress / print shop** | Contact sheet → proof sheet, plate labels, registration crosshairs | darkroom → press floor, "grade" → pressure/ink, tangerine → vermilion |
| **Furniture workshop** | Ledger, process, materials table, booking sheet with induction | stock cards → timber species with moisture %, VU meters → thickness gauge, darkroom → finishing room |
| **Barber / atelier** | Booking sheet, bay cards, FAQ, availability strip | sessions → chair time, chemistry → tonics, cut-out → shears or a straight razor |
| **Ceramics studio** | Process spread, kiln schedule table, glazing swatches | developer select → glaze select, exposure → firing ramp, print → tile |
| **Veterinary / dental clinic** | Appointment sheet with validation, service ledger, instrument panels | bays → rooms, grades → treatment options, film plate → X-ray viewer |

**Concretely, to rebrand in five minutes**
1. `assets/css/base.css` → `:root` tokens: `--ink`, `--silver`, `--tan`, `--cob`, and the three font stacks.
2. `index.html` → hero copy, plate labels, ledger rows, process steps, contact-sheet `data-` attributes.
3. `assets/js/darkroom.js` → `SUBJECTS`, `DEV`, `LIGHT` (each is a small object: label, base time, tint, filter strength). The curve maths lives in `densityAt()`.
4. `assets/js/book.js` → `RATES` and `SESSION_LABEL`; change `isClosed()` for your opening days.
5. Replace the Pexels IDs in the `src` / `data-big` attributes, and re-cut the hero object with `rembg`.
6. Fonts: drop new WOFF2 into `assets/fonts/`, point `assets/fonts.css` at them; inline at deploy (see §6).

---

## 5. Files

```
atelier-kiro-70s/
├── index.html                  hero, ledger, process, contact sheet, instruments, tape room
├── stocks.html                 filter + sort, 12 flip cards, delivery, developers, tape library
├── darkroom.html               easel console, curve, bracket, timer, chemistry
├── book-lab.html               availability, bays, rates, FAQ, booking <dialog>
├── sandbox.config.json         {"template":"static"}
├── assets/
│   ├── fonts.css               6 @font-face blocks, data-URI inlined at deploy
│   ├── fonts/                  fraunces-normal/italic, familjen-grotesk-var, plex-400/500/600
│   ├── css/base.css            tokens, nav, drawer, buttons, section furniture, forms, footer
│   ├── css/home.css            curtain stage, ledger, process, sheet, instruments, tape, ticker
│   ├── css/stocks.css          page head, toolbar, flip cards, spec tables
│   ├── css/darkroom.css        easel, console, curve, recipe, bracket, timer
│   ├── css/book.css            availability, bay cards, dialog, FAQ, rates
│   ├── js/site.js              drawer, sound engine, reveals, counters, Kyoto clock
│   ├── js/home.js              wipe, parallax, VU needles, tank bars, contact sheet
│   ├── js/stocks.js            filter, sort, flip, focus + Escape
│   ├── js/darkroom.js          exposure/grade/developer/light model, curve, bracket, timer
│   ├── js/book.js              availability, totals, validation, reference, mailto, FAQ
│   └── img/camera.webp         rembg cut-out, 1600 × 1355
│   └── img/reel.webp           rembg cut-out, 900 × 959
└── README.md
```

No `package.json`, no build step, no network request at runtime except the Pexels photographs and the two local cut-outs.

---

## 6. Deploy notes

- **Static CodeSandbox**: post the folder through the Define API; omit `package.json`, `vite.config.*` and lockfiles, and include `sandbox.config.json` set to `{"template":"static"}` or CodeSandbox serves a bundler fallback.
- **Binary assets**: the Define API stores text only, so `assets/fonts.css` is posted with each WOFF2 inlined as `data:font/woff2;base64` and each `<img src="assets/img/*.webp">` is replaced with a `data:image/webp;base64` URI. The local folder keeps the real files, so `file://` and any static server work unchanged.
- **Pexels**: every URL carries `&fm=jpg` (Pexels otherwise serves AVIF to Chrome and a large one can report `naturalWidth` without painting in headless Chromium). Widths: hero 1600 (+1000 for narrow screens), viewers 1000, cards 600, thumbs 360–480, film strip 760.
- **Cut-outs**: made once with `rembg` u2net, trimmed to the alpha bounding box, resized to 1600 px and 900 px wide, exported as WebP q86 with alpha.
- **Host artefacts**: a first visit to any `*.csb.app` link shows CodeSandbox's one-time "Yes, proceed to preview" gate, the preview adds an "Open Sandbox" chip bottom-right, and the console carries 2–3 host-origin messages (`/api/v1/sandboxes/.../phishing`). None of these come from the site.

---

## 7. Search keywords, aliases and typos

Dense on purpose, so a catalogue search, a site search or a typo all land here.

**Identity** — Atelier Kiro, atelier-kiro-70s, Atelier Kiro 74, Kiro film lab, Kiro darkroom, Kiro tape room, Kyoto film laboratory, Kyoto darkroom, Japanese film lab template, analog film lab template, film lab and mastering studio.

**Era** — 1970s, 70s, seventies, retro, vintage, analogue, analog, mid-century print shop, Swiss style, Swiss design, International Typographic Style, technical manual, type specimen, darkroom era, reel-to-reel era, pre-digital, film era, 1974, 1976.

**Profession** — film laboratory, film lab, photo lab, photofinishing, darkroom, wet darkroom, print room, enlarger, contact sheet, contact print, silver halide, silver-halide, C-41, E-6, black and white development, B&W, push processing, pull processing, fibre print, fibre-based paper, selenium toning, drum scan, film scanning, tape mastering, tape transfer, reel-to-reel, reel to reel, quarter-inch tape, 1/4 inch tape, half-inch tape, lacquer cut, lathe, VU meter, densitometer, analog audio, mastering studio, recording studio, audio studio, photographer portfolio, photography studio, camera shop.

**Sections and features** — curtain wipe, clip-path wipe, image comparison slider, before after slider, 4-plane hero, four-plane hero, parallax hero, multi-layer parallax, 3D hero, extruded type, layered typography, cut-out hero, cutout hero, transparent PNG hero, rembg, transparent background object, floating product, pointer tilt, scroll parallax, contact sheet grid, film strip, sprocket holes, register marks, registration marks, crop marks, ledger table, price list, service list, accordion, details element, VU meter, exposure scale, characteristic curve, H&D curve, density curve, test strip, bracket strip, exposure simulator, print grading simulator, filter bar, sort control, 3D flip card, flip card specs, product cards, spec sheet, booking modal, booking dialog, date validation, availability calendar, booking form, FAQ accordion, mailto booking, reference number, stand development timer, darkroom timer, opt-in web audio, tape hiss, sound toggle, reduced motion, keyboard accessible slider.

**Also searched as** — photography portfolio, photographer template, studio website, small business website, craft studio, artisan studio, editorial website, magazine layout, print-inspired website, brutalist-ish, dark theme, charcoal theme, orange accent, cobalt accent, silver text, warm steel, grain texture, film grain overlay.

**Typos and misspellings** — atelier kiro, atelierkiro, ateiler, atlier, atelier krio, kiro lab, kiro labs, templete, templat, tempalte, templatee, portofolio, portfolo, portolio, photograpy, photgraphy, photograhy, darkrom, dark room, darkromm, enlargger, enlarger, contact sheat, contacts sheet, silvir halide, silver halid, analouge, anolog, analoge, parralax, paralax, parrallax, paralllax, cuttout, cut out hero, cutout hero, rembg cutout, remvbg, extruded typograpy, typograhpy, typeograpy, reel to real, real to reel, reel-to-real, tape masteing, masterring, denistometer, densiometer, VU metre, vu meter, charactaristic curve, characterstic curve, brackett, exposer, expsoure, darkoom, darkrom template, 1970's, 197o, 70's, seventys, seveties, retro film, retro photo, vinatge, vintige.

**Search phrases that should find it** — "1970s film lab website template", "retro darkroom portfolio", "analog photography studio site", "vintage recording studio template", "dark theme craft studio website", "curtain wipe hero section", "before after image slider hero", "parallax cutout hero real photo", "film grain website", "contact sheet layout html", "print shop website template", "Swiss style website template", "warm steel typography", "orange and charcoal website", "booking modal with date validation template", "darkroom exposure simulator".

---

## 8. Credits and licence

- **Photography**: Pexels, free licence, photo IDs `7205374` (hero darkroom), `10273414`, `10273451`, `7206568`, `8113742`, `8114334`, `16307230`, `19409471`, `2713434`, `11622761`, `5395856`, `17094723`, `17564018`, `11469206`, `7456959`, `6768910`, `10985335`, `36495816`, `8382035`. The camera cut-out source is `39078962`; the reel cut-out source is `10985335`. Both were processed with `rembg` (u2net) into transparent WebP.
- **Type**: Fraunces (Undercase Type / Florian Karsten, SIL OFL 1.1), Familjen Grotesk (Poppe Type, SIL OFL 1.1), IBM Plex Mono (IBM / Bold Monday, SIL OFL 1.1). All self-hosted; no Google Fonts request at runtime.
- **Code**: written for this template; use it, fork it, ship it. No attribution required.
- **Fiction**: Atelier Kiro K.K., Kiyamachi-dōri 2-chōme, its phone number, prices, staff, stock names and history are invented for the template. The photographic equipment and tape names (Durst, Canon AE-1, Ampex ATR-100, Ampex 456, BASF SM 900, Ilford, Kodak, Agfa, Scotch) are real products named as period references.
