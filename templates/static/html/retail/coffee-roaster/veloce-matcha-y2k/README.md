# Veloce Cyber-Matcha & Roastery — Y2K / Frutiger Aero matcha, cold-brew & cyber-café template

**A four-page specialty matcha bar in the 2001–2006 "Frutiger Aero meets Y2K chrome" era: one granite mill, an eighteen-hour cold line, twelve pours — over real copyright-free photography, a four-plane 3D depth stage, a `rembg` cut-out of a glass of iced matcha, and a working extraction bench.**

| | |
|---|---|
| **Live** | https://h2lpk2.csb.app/ |
| **Editor** | https://codesandbox.io/s/h2lpk2 |
| **Source** | `templates/veloce-matcha-y2k/` |
| **Pages** | `index.html` · `menu.html` · `brew-lab.html` · `reserve.html` |
| **Stack** | Hand-written HTML, CSS and vanilla ES modules. No framework, no build step, no dependency, no external font or script request. `sandbox.config.json` = `{"template":"static"}`. |
| **Type** | Self-hosted WOFF2 as data URIs — Michroma (display), Hanken Grotesk (body, variable 400–700), Space Mono (ledger, readouts). 4 faces, 116 kB, zero Google CDN calls. |
| **Photography** | 8 Pexels photographs, free licence, served from `images.pexels.com` and pinned with `&fm=jpg` so Chrome gets a JPEG, never an AVIF. |
| **Cut-out** | `assets/img/matcha-glass.webp` — a stemmed glass of iced matcha (Pexels 32599369), background removed locally with `rembg` (u2net) and the **inner space of the bowl opened to transparency**; 371 × 900, 81 kB. |
| **Theme** | Y2K · Frutiger Aero · chrome bevel · gel bubbles · cyber-café · matcha bar · roastery |
| **Identity** | Veloce Cyber-Matcha & Roastery, Level 3, Shibuya Sky deck, Tokyo — a fictional bar "est. 2002". |

---

## 1. What this is

| | |
|---|---|
| Brand | **Veloce** — cyber-matcha & roastery |
| Founded in the fiction | 2002, third floor of the Shibuya Sky deck |
| Base | 2-11 Udagawacho, Shibuya, Tokyo · 35°39′N 139°42′E |
| Trade | Stone-milled matcha, an 18-hour cold line, twelve pours, three estates, two tins |
| The line | 12 board items: 3 whisked · 4 iced · 3 cold brew · 2 tins |
| Hero architecture | **Centred floating glass monolith** over a **4-plane real-photo 3D stage** — no two-column split |
| Signature effects | Chrome-bevel display type, gel bubbles + caustic rings on canvas, holographic foil flip cards, a Y2K OS window, a `<dialog>` seat booking |
| Palette | Deep Aero Emerald `#062019` (60 %) · Frost Glass `#F0FDF9` (30 %) · Electric Matcha `#22C55E` + Aero Aqua `#06B6D4` (10 %) |

### The four pages

| File | What it holds |
|---|---|
| `index.html` | **4-plane 3D stage** with the cut-out in front of a centred glass monolith, ticker band, method statement + 4 stats, **daily pour ledger** (5 rows, expandable notes), **sourcing notes** for 3 estates, parallax tea-terrace band, 4-stage cold line, the room (2 plates + visit block), closing band |
| `menu.html` | Page head over a photo, **sticky filter rail** (5 families + free-text search + live count), **12 holographic foil flip cards** with recipe / estate / mill dial / caffeine on the back, empty state with reset, "how to read a card", flight band |
| `brew-lab.html` | A **VELOCE OS 2.0** window around a working **extraction bench**: water temp, mill dial, leaf weight, water, ice load, **4 café lighting presets**, live canvas glass, six computed readouts, a balance score with a written verdict, formula disclosure |
| `reserve.html` | Three seat blocks (mill bench / chrome counter / conservatory table), **`<dialog>` booking** with real date rules (Tue–Sun, 2 days ahead, 90 days out, Monday closed), inline errors, a generated docket, six-question FAQ, desk block |

---

## 2. The four-plane stage (Z-depth map)

One `perspective: 1250px` frame fills the first viewport. Every plane moves at its own rate on
scroll and counter-moves slightly with the pointer; the cut-out also takes a tilt. Nothing
below the stage is allowed to become a second hero.

| Plane | Z | Contents | Motion |
|---|---|---|---|
| **L1 · photograph** | −180 px | Pexels **18859074** — a Tokyo café counter seen through its window at night, warm lamps inside, cold street light on the glass. Graded to emerald (`saturate .86 contrast 1.04 brightness .78 hue-rotate −6deg`) under a four-layer wash. | depth −0.16: rises slowest |
| **L2 · Aero field** | −90 px | Canvas: 46 **gel bubbles** drawn from one sprite, five **caustic rings** leaving a drifting point source, a refracted grid sheared by the same drift; on top a CSS **scanline grid** and three pulsing **caustic ring ellipses**. | depth −0.08, ~32 fps cap, paused when the stage leaves the viewport |
| **L3 · chrome type** | +40 px | `VELOCE · 01` in Michroma with a six-stop silver-green **chrome bevel gradient** (`background-clip: text`), plus two vertical mono rails (coordinates, mill spec). | depth +0.04 |
| **monolith** | +70 px | The **centred floating glass card**: kicker, `Milling now` tag, h1, lede, two CTAs, four readouts. Frost glass: `backdrop-filter: blur(20px) saturate(1.4)`, 1 px light border, inset top highlight, grain overlay. | static — it is the anchor |
| **L4 · cut-out** | +145 px | `assets/img/matcha-glass.webp` — a real glass of iced matcha with its background and **the empty part of the bowl** removed, floating in front of the card's right edge. | depth +0.13, pointer tilt ±9/±7 px, 1.1°, 7.5 s float |

**Bottom editorial rail** (part of the stage, not a card): deck coordinates, seat line, scroll cue,
reserve link. On phones the rail drops to two items and the cut-out shrinks to 108 px.

### How the cut-out was made

`veloce-work/cutout2.py` — `rembg` (u2net, `post_process_mask`) for the silhouette, then a custom
pass: the **inner space** of the glass above the liquid line is found (per-column drink surface →
median-filtered line → everything above it), low-saturation glass there is lifted to 6–55 % alpha
while high-gradient pixels (rim ellipse, wall, condensation) keep their light, a 10 % haze keeps it
reading as glass, the drink itself is forced to 94 %. Result: **no white inner fill**, a transparent
bowl, a visible rim. Then a 0.6 px feather, a 1 px de-fringe, crop, WebP q90.

---

## 3. Palette and type

60 / 30 / 10. No pure black, no warm cream, no second dark ground colour.

| Role | Colour | Used for |
|---|---|---|
| 60 % | `#062019` Deep Aero Emerald (+ `#07261E`, `#0A2E24`, `#0E3A2E`, `#124636` elevations) | page ground, cards, panels |
| 30 % | `#F0FDF9` Frost Glass (+ `#D6F3E8`, `#A2CBB9`, `#74A08F`, `#50796B`) | display type, body, glass plates |
| 10 % | `#22C55E` Electric Matcha | primary buttons, current states, the drink |
| accent | `#06B6D4` Aero Aqua | rings, links, focus, slider fill, probes |
| warning | `#E4863B` | sold-out state in the ledger (one place, deliberately) |

**Type.** *Michroma* carries the Y2K techno display voice — wide, geometric, made for the chrome
bevel and the OS title bar. *Hanken Grotesk* is the Frutiger Aero humanist body: friendly,
compact, nothing like the default grotesque. *Space Mono* handles the ledger, dial numbers, TDS
readouts and coordinates; every figure is `tabular-nums`.

**Motion budget.** Reveal-on-scroll (0.8 s), stage parallax (rAF, pointer-eased), canvas field
(32 fps cap, pauses off-screen), foil aim (pointer), card flip (0.78 s), dialog open (native).
`prefers-reduced-motion` turns off the marquee, rings, float, canvas loop and reveals.

---

## 4. Component inventory

**Shared (`base.css`, `site.js`)**
- Fixed gel header that condenses on scroll; pill nav with `aria-current`.
- Slide-in drawer with focus trap, Escape, resize-close, body lock.
- **Opt-in Web Audio**: ice clink (two filtered noise strikes + resonant sines) and a café room
  (brown-noise bed + pentatonic bell every 8–13 s). Nothing is built until the first press; level 0.2.
- Reveal-on-scroll, generic `[data-tilt]` pointer tilt, skip link, visible focus rings.

**Home (`home.css`, `home.js`)**
- 4-plane stage + monolith + cut-out (above).
- Aero canvas (sprite-cached bubbles, caustic rings, refracted grid).
- Marquee ticker with two duplicated runs.
- Stat grid with chrome numerals.
- **Pour ledger**: 5 rows, `aria-expanded` buttons, height-animated notes, sold-out strike-through,
  per-row spec list; a click plays the ice clink when sound is on.
- 3 estate cards + parallax photo band.
- 4-stage cold-line cards with a chrome index.
- Room section with two staggered plates.

**Menu (`menu.css`, `menu.js`)**
- Sticky filter rail: 5 family chips with live counts, debounced search over `data-key` + visible
  text, "n of 12" counter, empty state with a reset that restores focus to the field.
- **Holographic foil flip cards**: `preserve-3d`, `backface-visibility`, 0.78 s cubic-bezier flip on
  click and keyboard, `aria-expanded` + a label that reads "flip back for the recipe" once open; a
  conic-gradient foil layer whose origin follows the pointer (`--mx/--my`), plus a family glyph
  (glass / chawan / tin) at 13–16 % opacity.
- Flight band with parallax photo and a 4-cell fact grid.

**Brew lab (`lab.css`, `lab.js`)**
- Y2K **OS window**: title bar with three dots, live pill, live cup string, and an accent that
  re-tints the whole window when the lighting preset changes.
- Five custom range sliders (chrome thumb, filled track via `--p`), four presets, four light presets.
- **Model** (documented on the page): `k = 0.9 × (0.10 + 0.028·max(0, T−40)) × (1.55 − 0.075·dial)`;
  contact time branches by temperature (hot whisk / iced / 18 h cold line);
  `EY = 52 + 36(1 − e^(−k·t/60))`; `TDS = EY·dose ÷ (water + dose)`; bitterness and sweetness from
  yield, heat, ice and dose; a balance score that drives a written verdict.
- Canvas glass: bowl path, liquid level from water volume, colour from solids, ice cubes from the ice
  slider, bubbles, stem and foot, specular streaks, a light shaft and floor bloom per preset.
- Six readouts with bars, a verdict card, "reading the bench" note, formula disclosure with `<code>`.

**Reserve (`reserve.css`, `reserve.js`)**
- Three seat cards (one accented as the hero seat) + three booking rules.
- **`<dialog>`** with `showModal`, backdrop click to close, body lock, focus to the date field.
- Real rules: min = today + 2 days, max = + 90 days, Mondays rejected with a written reason,
  seat capacity enforced per block, name ≥ 2 chars, email pattern, per-field `<p role="alert">`.
- Live summary (seat / when / total, `toLocaleString`), and a **generated docket**
  (`VLC-YYMMDD-NNNN`) with a done panel, "book another" reset and close.
- FAQ as six `<details>` with a rotating marker; desk block with phone, mail, lift directions.
- `#book` deep-links straight into the dialog.

---

## 5. Remix in five minutes — six other professions

The page is content-first: swap the copy blocks, keep the mechanics. Each row below lists the
minimum edits for a credible rebuild.

| New profession | Brand line | Board becomes | Bench becomes | Booking becomes |
|---|---|---|---|---|
| **Specialty coffee roastery** | "Nordhaven Roastery" | 12 single origins + 2 subscription tins, flip card back = roast curve, altitude, process | extraction bench re-labels to espresso: pressure instead of ice, TDS target 8–12 % | public cupping seats, 3 sittings |
| **Perfume house / niche fragrance** | "Maison Vela" | 12 accords, back = top/heart/base notes, concentration | scent pyramid builder: sillage, longevity, projection | private smelling session, 2 seats |
| **Ceramics studio** | "Kiln 04" | 12 glazes, back = firing curve, clay body, cone | glaze lab: temperature, hold, oxidation → colour | wheel-throwing session, 4 wheels |
| **Recording studio** | "Studio Reverb" | 12 mic/preamp chains, back = impedance, pattern, gain | signal chain: input gain, distance, room → tone | mixing session, 3 rooms |
| **Boutique gym / recovery** | "Cold Room" | 12 protocols, back = duration, temp, contraindications | cold-exposure calculator: temp × minutes → load score | 6 recovery pods, 3 slots |
| **Pharmacy / supplement bar** | "Dose & Co." | 12 formulations, back = actives, dose, interactions | solubility lab: temperature, particle size → dissolution | consultation chair, 2 days ahead |

**Edit map**

1. **Brand** — `index.html` head (`<title>`, description, favicon), header brand block (same block
   repeated on all four pages), footer brand + address, `README` table above.
2. **Palette** — `base.css` `:root`: change `--bg*`, `--frost*`, `--matcha`, `--aqua`, then the two
   gradient stops inside `.chrome` and `.btn`. Everything else is a token.
3. **Type** — re-run the font embedder (`veloce-work/mkfonts2.py`): replace the three families,
   download `fonts.googleapis.com/css2?...` with a Chrome UA, dedupe the variable face, write
   `assets/fonts.css`. Update `--display`, `--sans`, `--mono`.
4. **Photography** — every image is a Pexels URL with `&w=` + `&fm=jpg`. Keep the widths
   (1600 hero/head, 1500 band, 900 plates) and the aspect attributes; lazy ones are
   `loading="eager" fetchpriority="low"` on purpose (see §7).
5. **Hero** — the monolith copy is five elements; the cut-out is one `<img>`; L1 is one `<img>`.
   To change the object, replace `assets/img/matcha-glass.webp` and keep the alt.
6. **Deploy** — `python3 veloce-verify/deploy.py` inlines the WebP as a data URI and POSTs the files
   map to the CodeSandbox Define API, returning a new `sandbox_id`.

---

## 6. Search & findability (typo-tolerant)

Keywords are deliberately dense and misspelled on purpose so a site search still lands here.

`veloce` · `veloce matcha` · `veloce cafe` · `veloce cyber` · `matcha` · `matcha bar` · `matcha
template` · `matcha website` · `matcha cafe` · `matcha latte` · `iced matcha` · `cold brew` ·
`cold-brew` · `coffee` · `coffee shop` · `cafe` · `café` · `cafeteria` · `cyber cafe` · `cybercafe` ·
`roastery` · `tea house` · `kissaten` · `Japan` · `Tokyo` · `Shibuya` · `Uji` · `Kagoshima` ·
`Nishio` · `Y2K` · `y2k website` · `y2k template` · `frutiger` · `frutiger aero` · `aero` ·
`aqua` · `chrome` · `chrome type` · `gel` · `bubbles` · `glossy` · `web 2.0` · `2000s` · `2004` ·
`3D` · `3d website` · `4 plane` · `four plane` · `parallax` · `parralax` · `paralax` · `depth
stage` · `cutout` · `cut-out` · `cut out image` · `transparent cutout` · `rembg` · `holographic` ·
`foil` · `flip card` · `3d card` · `flip` · `filterable` · `search filter` · `interactive` ·
`simulator` · `calculator` · `slider` · `canvas` · `booking` · `reservation` · `dialog` · `form
validation` · `FAQ` · `menu` · `drinks menu` · `price list` · `template` · `templete` · `tamplete` ·
`templte` · `portofolio` · `portfolio` · `portfolo` · `landing page` · `one page` · `multi page` ·
`html css` · `vanilla js` · `no framework` · `static site` · `csb.app` · `CodeSandbox`

Typos covered: *templete, tamplete, templte, portofolio, portfolo, parralax, paralax, cuttout,
matchaa, frutigerarrow, y2kweb, cofee, coffe, cafe/menu, resturant, restaraunt*.

---

## 7. Verification record

Run against the live `csb.app` URL with headless Chromium (Playwright), three viewports, every
control exercised (`veloce-verify/layout-*.json`, `veloce-verify/interactions.json`).

| Viewport | Overflow (all 4 pages) | Images | Console / page errors |
|---|---|---|---|
| **1440 × 900** | 0 px | 5/5 (index: 1600, 371, 1500, 900, 900), 2/2 menu, 1/1 reserve | 0 |
| **390 × 844** | 0 px | same | 0 |
| **844 × 390** | 0 px | same | 0 |

**Controls tested (live, 390 px):** drawer opens with `aria-hidden=false`/`aria-expanded=true` and
closes on Escape; its 4 links resolve; sound toggle reaches `AudioContext running`, gain 0.2, and
back off; ledger row expands to 326 px and collapses; family filter → 3 cold-brew cards and the
label reads "3"; search `yuzu` → 3; `zzzz` → empty state visible; reset → 12; card flip →
`aria-expanded=true`, label "…flip back for the recipe", back face laid out at full 354 px width;
lab: temp 78→92 moves EY 82.4→83.6 %, cold preset sets `{temp 4, dial 6, 3 g, 180 ml, ice 45}` and
the cup string reads "4 °C · dial 6 · 1:60 · 18 h", midnight light applies, reset returns to
`{78, 3, 2, 0, neon}`; booking dialog opens, Monday rejected ("Mondays are mill service…"), a
too-near date rejected ("Bookings open two days ahead. The earliest seat is Sun, 20 Dec 2026."),
a valid submission produces `VLC-261222-2579` and closes.

**Env notes.** The hero photograph was reduced from `w=2400` to `w=1600` because a 2400 × 3600
decode plus the frosted monolith was enough to crash a GPU-less 4 GB headless container at
1440 × 900; the below-fold plates are `loading="eager" fetchpriority="low"` because a fast
scroll-lazy storm intermittently returned `net::ERR_INSUFFICIENT_RESOURCES` in the same container.
The page itself now passes at all three sizes with a paced scroll. CodeSandbox's own
`/api/v1/sandboxes/{id}/phishing` CORS/400 messages are host noise, not app errors.

**Screenshots** — `downloads/veloce-matcha-y2k-live.png` (1440 × 900, home) and
`downloads/veloce-matcha-y2k-menu.png` (1440 × 900, menu with card 04 flipped).

---

## 8. Files

```
templates/veloce-matcha-y2k/
├── index.html              4-plane stage, ledger, sourcing, cold line, room
├── menu.html               12 foil flip cards, filter rail, flight
├── brew-lab.html           VELOCE OS 2.0 extraction bench
├── reserve.html            seats, dialog booking, FAQ
├── sandbox.config.json     {"template":"static"}
├── assets/
│   ├── fonts.css           Michroma + Hanken Grotesk + Space Mono as WOFF2 data URIs
│   ├── css/base.css        tokens, reset, header, drawer, buttons, footer, reveal
│   ├── css/home.css        stage, monolith, ticker, ledger, estates, stages, room
│   ├── css/menu.css        head, filter rail, foil cards, flight, closer
│   ├── css/lab.css         OS window, sliders, presets, canvas, readouts, formula
│   ├── css/reserve.css     head, seats, rules, dialog, docket, desk, FAQ
│   ├── js/site.js          header, drawer, Web Audio, reveal, tilt
│   ├── js/home.js          stage parallax, aero canvas, ledger, band parallax
│   ├── js/menu.js          filters, search, flip, foil aim
│   ├── js/lab.js           model, readouts, presets, canvas glass
│   ├── js/reserve.js       date rules, validation, docket
│   └── img/matcha-glass.webp   371 × 900 transparent cut-out
└── README.md               this file
```

*Fictional studio template. All photography from Pexels under its free licence; all fonts under
SIL OFL 1.1. No real business, address, price or person is represented.*
