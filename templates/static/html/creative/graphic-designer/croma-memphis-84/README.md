# Studio Croma 84 — 1980s Memphis Milano Postmodern Industrial & Graphic Design Studio

A four-page era website for a fictional postmodern design studio at **Via Tortona 84,
Milano**, founded 1984. Cobalt-ink ground, chalk ledger bands, electric coral, canary and
mint at the marks; twenty-one real Pexels photographs across the four pages, a four-plane
depth stage, a stepped diagonal staircase hero and a transparent, cut-out 1983 boombox
that floats in front of the type.

Static HTML, CSS and vanilla JavaScript. No framework, no build step, no dependencies, no
third-party request at runtime except the photographs.

- **Live:** https://ckhzf7.csb.app/
- **Editor:** https://codesandbox.io/s/ckhzf7
- **Folder:** `templates/croma-memphis-84/`
- **Era:** 1980s Memphis Milano — Italian postmodern industrial design, graphic systems,
  terrazzo and laminate, exhibition rooms built as objects
- **Hero architecture:** Stepped diagonal three-column staircase over a four-plane
  real-photo 3D stage, with a floating cut-out object crossing in front of the typography
- **Pages:** `index.html` · `objects.html` · `pattern-lab.html` · `commission.html`
- **Deployed payload:** 16 text files, 604 179 characters, `sandbox.config.json` = `{"template": "static"}`

---

## 1. What this template is

Studio Croma 84 is a studio that designs objects and the rooms around them. The site is
not a shop and not an agency brochure: it is a **catalogue with an argument**. A visitor
reads the exhibition ledger, turns twelve catalogue cards over for their specification
backs, generates a terrazzo or squiggle surface in the pattern lab, and opens a dated
commission sheet that validates the kickoff date against the studio's real rules.

It is built as a **1980s era** piece for a 2020s screen. The era shows up in the
typography (wide geometric display, unromantic grotesque text, monospaced catalogue
codes), the palette (cobalt ink and chalk with three loud accents), the objects
(terrazzo, bent laminate, unlacquered brass, glazed clay), and the layout grammar
(stepped blocks, hard offset shadows, dotted fields, squiggles, a circle behind a
photographed object). Nothing is a period pastiche: no VHS grain over the whole page, no
fake risograph misregistration, no clip-art palm trees.

**Primary profession:** postmodern industrial design studio — furniture, lighting and
ceramic editions plus graphic systems and exhibition design.

**Secondary professions it remixes into** (see §7): architecture practice, dental or
medical studio, record label, robotics lab, bakery, law practice, photography studio,
perfume house.

---

## 2. The four-plane hero

The hero is a **three-column staircase**, not a split. Three glass panels step down to the
right at 0 / 62 / 124 px, each with its own hard offset shadow in a different accent
(coral, canary, mint), so the reading path is diagonal. Behind and between them sit four
depth planes:

| Plane | Z depth | What it is | Motion |
| --- | --- | --- | --- |
| **L1** | `−180px` | Pexels photograph `21418849`: a facade of diagonal coloured glass panels, graded cobalt (brightness 1.12, saturation 1.08) under a three-stop wash | Scroll parallax `+0.10 × 120px`, `scale(1.06)` |
| **L2** | `−90px` | Hand-authored SVG geometric system: three squiggle paths (coral, canary, mint), a dotted terrazzo grid masked to the left field, a triangle, a bar, two circles, plus a warm rim glow and a mint corner glow | Scroll parallax `+0.05 × 120px` |
| **L3** | `+40px` | `CROMA · 84` display wordmark in Syne 800, outlined with `-webkit-text-stroke` (chalk 2px) with the `84` solid coral and the dot canary; the descriptor sits on a cobalt plate with a canary rule | Scroll parallax `−0.03 × 120px`, pointer drift `±8px` |
| **L4** | `+145px` | Real photograph of a 1983 portable stereo (`31323329`), background removed with `rembg` (`u2net`), trimmed to **1058 × 980**, shipped as a transparent WebP data URI (131 746 bytes), standing on a canary disc with a dotted halftone screen | Independent pointer tilt (`±14px`, `±1.6°`), scroll parallax `+0.16 × 120px`, contact shadow |

The three staircase panels sit between L3 and L4 in the stack, so the giant outline type
passes **behind** the panels and the cut-out object floats **in front of** them. That is
the whole trick of the hero: the object is drawn on its own layer above the content, not
inside the perspective world, so it can cross the panel edges without being clipped or
hidden.

Pointer tilt is limited to fine pointers (`(hover: hover) and (pointer: fine)`). Parallax,
tilt and the float are all disabled under `prefers-reduced-motion: reduce`, and the stage
flattens to a static composition.

Responsive behaviour:

- **≤ 900 px:** the stage becomes a 46 svh (40 svh under 600 px) photo band at the top; the
  wordmark drops to the bottom of that band at 9.9 vw; the cut-out moves to the top right at
  38 vw on its disc, half-cropped by the edge; the staircase stacks with 16 px steps.
- **Short landscape (≤ 560 px tall, ≥ 700 px wide):** the wordmark returns to the top left at
  4.8 vw, the cut-out sits top right at 13 vw clear of every panel, the panels keep three
  columns with 14 px and 28 px steps, and the lede, specs, list and footnote are dropped so
  the first screen still fits inside 390 px.
- **Desktop:** the steps are bottom-anchored; the hero is `min(100svh, 1000px)`.

---

## 3. Pages and what each one does

### `index.html` — Studio

- **Four-plane hero** as above, plus a hero bar with a live exhibition line, the plate
  caption (`Plate 04 · R-84 portable stereo · 1983 reissue`) and the Milano coordinates.
- **Ticker:** a canary marquee of the studio's material vocabulary (Terrazzo ◆ Squiggle ◆
  Laminate ◆ Coral 84 ◆ Canary 12 ◆ Mint 03 ◆ Cobalt Ink ◆ No beige), CSS-animated and
  paused under reduced motion.
- **Facts strip:** founded 1984, twelve objects, four materials, 28-day lead time.
- **Exhibition ledger:** six ruled lines (Camera con Cavo, Terrazzo Vulcano, The Beige
  Refusal, Squiggle Standard, Objects with Volume, First Room 1984). Status chips
  (All 6 / On view 1 / Touring 1 / Archive 4) with a live-region count, one-open-at-a-time
  accordion rows, and a six-cell room sheet per line (dates, floor, lighting, wall, catalogue,
  attendant or visitors).
- **Method:** three real photographs in an asymmetric plate grid plus a four-step protocol
  with day counts (draw 2 weeks, model 3 weeks, cut 8 weeks, sign 3 days).
- **Catalogue picks:** three objects linking into the catalogue.
- **Commission band:** full-bleed photograph, cobalt-to-coral wash, two buttons.

### `objects.html` — Catalogue

- **Twelve objects**, four per type: four seating and storage pieces, four lamps, four
  vessels. Codes run `CR-84/01` … `CR-84/12`, years 1984–1990.
- **Filter chips** (All 12 / Furniture 4 / Lighting 4 / Ceramic 4) with live counts and an
  empty state, plus an **order select** that re-orders the actual DOM nodes by catalogue
  number, year (newest first) or type.
- **3D flip cards:** every card is a `perspective: 1400px` box with `preserve-3d`; the front
  is a photograph with a printed grade, a code, a type pill, the name and material line; the
  back is a specification plate with six rows (dimensions, materials, finish, edition, lead
  time, price), a two-sentence note, a finish-sample line and an *Ask about this object* link
  that deep-links into the commission sheet with the code pre-filled.
- **Accessibility:** the flip is a real button with `aria-pressed`; the hidden face is
  `aria-hidden="true"` and its control leaves the tab order; `Escape` closes the open card and
  returns focus to its front button; only one card is open at a time.
- **Materials band:** the studio's four-material rule (terrazzo, laminate, brass, glazed clay).
- **Commission band** and footer.

### `pattern-lab.html` — Pattern lab

A seeded generator that runs entirely in the page. One shape list feeds both the canvas on
screen and the SVG you download, so the export is exactly what you saw.

- **Four systems:** Terrazzo (jittered cut polygons plus fine chips), Squiggle (quadratic
  smoothed sine rows), Grid (blocks, circles and triangles on a ruled cell field) and Dots
  (a modulated halftone).
- **Four harmonies:** Croma (cobalt ground), Chalk (chalk ground), Vulcano (coral ground),
  Menta (mint ground). Each is one ground and three chips, per the studio's own rule.
- **Four lighting presets:** Studio, Rim, Dusk and Raw — each a linear value gradient drawn
  over the field, so the light is part of the pattern rather than a screenshot filter. The
  same gradient is written into the SVG.
- **Controls:** density (8–100) and scale (14–110) ranges with live outputs; a re-roll that
  changes the seed; `Download SVG` (Blob + `download`), `Copy CSS` (a single `.croma-pattern`
  rule whose `background-image` is the same SVG as a data URI) and `Copy palette`.
- **Three saved recipes** (the exhibition floor, the Tokyo squiggle wall, the coral laminate
  table) rendered as live thumbnails; clicking one loads its system, harmony, density, scale,
  seed and light back into every control and scrolls to the stage.
- **Three rules** band explaining the studio's constraints on a surface.

### `commission.html` — Commission

- **Six commissions a season**, kickoff dates, drawing time and the 28-day object lead time.
- **Four-stage process** (sheet, drawing, batch, crate) with day counts, and a slots card
  showing the two open kickoff dates.
- **Dated commission sheet in a native `<dialog>`:** name, email, commission type (object /
  room / graphic system), catalogue reference, kickoff date, budget band and a brief with a
  600-character counter.
  - **Date validation** against the studio's real rules: required, at least 21 days out, no
    Saturday, no Sunday, no Monday (clean-down day), no August, no further than twelve months;
    `min`/`max` set from the visitor's own clock so the picker cannot offer a wrong day.
  - Inline errors per field, an error summary with `role="alert"` and focus moved to it, live
    re-validation once a field has failed, and a composed sheet with a `CR-84-XXXX` reference,
    a summary table and a copy button.
  - **Honest by design:** nothing leaves the page. The sheet is composed in the browser and the
    note says so, with a mail address to paste it into.
- **Catalogue deep link:** `commission.html?object=CR-84%2F08` opens the sheet with the code
  filled and the object named.
- **FAQ accordion:** six questions, one open at a time, `aria-expanded` on each button.
- **Visit band:** address, hours and the August closure over a real photograph.

---

## 4. Palette, type and tokens

60-30-10 with three accents, all in `assets/css/main.css`:

| Role | Token | Value | Share |
| --- | --- | --- | --- |
| Ground | `--ink` | `#0D102B` cobalt ink | 60 % |
| Ground lift | `--ink-2` / `--ink-3` / `--ink-4` | `#111634` / `#171D41` / `#212A55` | within the 60 % |
| Paper | `--chalk` | `#F8FAFC` chalk studio | 30 % |
| Paper shade | `--chalk-2` / `--chalk-3` | `#E8EEF6` / `#CFD9E7` | within the 30 % |
| Accent 1 | `--coral` | `#FB7185` electric coral | 10 % |
| Accent 2 | `--canary` | `#FACC15` canary | in the 10 % |
| Accent 3 | `--mint` | `#2DD4BF` mint | in the 10 % |
| Hairline (dark) | `--line` | `rgba(248,250,252,.15)` | — |
| Hairline (light) | `--line-dark` | `rgba(13,16,43,.14)` | — |

Contrast: chalk on cobalt ink ≈ 16:1; coral on ink ≈ 6.7:1; canary on ink ≈ 11.8:1; ink on
canary and ink on mint both at or above 9.7:1. Coral buttons carry ink text, never chalk.

Type is self-hosted, latin subset, embedded as data URIs in `assets/css/fonts.css` — no
Google CDN request:

| Family | Weights | Use | Licence |
| --- | --- | --- | --- |
| **Syne** (Bonjour Monde / Lucas Le Bihan) | 700, 800 | display, headlines, object names | SIL OFL 1.1 |
| **Chivo** (Omnibus-Type) | 400, 700 | body, ledes, notes | SIL OFL 1.1 |
| **DM Mono** (Colophon Foundry for Google) | 400 | codes, labels, specifications, numbers | SIL OFL 1.1 |

Scale: `.h-xl` `clamp(38px, 5.2vw, 76px)`; `.h-lg` `clamp(28px, 3.4vw, 50px)`; the page-top
heading is capped at `clamp(31px, 4.1vw, 57px)` so a three-line title still breathes. The
hero title runs at `clamp(32px, 3.15vw, 50px)` inside a panel, and the hero wordmark at
`clamp(44px, 10.2vw, 160px)`.

---

## 5. Component inventory

```
templates/croma-memphis-84/
├─ index.html            hero, ticker, facts, ledger, method, picks, commission band
├─ objects.html          page top, filter bar, 12 flip cards, materials, commission band
├─ pattern-lab.html      page top, control panel, generator stage, recipes, rules
├─ commission.html       page top, stages, slots, FAQ, visit band, <dialog> sheet
├─ sandbox.config.json   {"template": "static"}
├─ README.md             this file
└─ assets/
   ├─ css/
   │  ├─ fonts.css       Syne / Chivo / DM Mono, latin WOFF2 as data URIs
   │  ├─ main.css        tokens, reset, shell, header, drawer, buttons, chips, footer, toasts,
   │  │                  reveal, page-top, commission band (.cta)
   │  ├─ home.css        four-plane stage, staircase, ticker, facts, ledger, method, picks
   │  ├─ objects.css     filter bar, sort select, 3D flip card (front/back), materials
   │  ├─ lab.css         control panel, ranges, harmony swatches, stage, recipes, rules
   │  └─ commission.css  stages, slots, FAQ accordion, visit band, dialog, form, summary
   ├─ js/
   │  ├─ site.js         header state, drawer (focus, Escape, scrim, scroll lock, resize),
   │  │                  reveal observer, toasts, clipboard, two-operator FM pluck
   │  ├─ home.js         ledger filter + accordion, plane parallax, pointer tilt
   │  ├─ objects.js      type filter, DOM re-order, accessible 3D flip
   │  ├─ lab.js          seeded generator, canvas + SVG renderers, export, recipes
   │  └─ commission.js   dialog, date rules, validation, sheet composition, FAQ, deep link
   └─ img/
      └─ hero-cutout.webp   1058 × 980 transparent cut-out of the R-84 portable stereo
```

Shared surface: 66 px fixed header with a stepped-bar brand mark, mono-numbered nav, an
opt-in **FM pluck** toggle (two sine operators, non-integer ratio, plucked envelope, no
samples) and a hamburger drawer under 1080 px. Footer carries the address, the index, the
visit hours and an outlined `CROMA 84` wordmark.

**The FM pluck** is off until clicked, plays a four-note chord when switched on, and then
plucks on filters, flips, harmony changes, re-rolls, exports, sheet composition and drawer
moves. It is a `<button aria-pressed>` with a visible label, not an autoplaying sound.

---

## 6. Build and deploy notes

- **Static:** every page is a plain HTML document; CSS and JS are plain files loaded with
  `<link>` and `<script>`. No bundler, no imports, no polyfills.
- **Deploy:** `POST {"files": {path: {content}}}` to
  `https://codesandbox.io/api/v1/sandboxes/define?json=1` with `sandbox.config.json` set to
  `{"template": "static"}`. Do **not** upload `package.json` or CodeSandbox serves `text/html`
  for CSS. Sandbox IDs are create-only without an account, so each deploy yields a new ID and
  the final one is the only one to share.
- **Binary handling:** the Define API stores text only. The cut-out WebP is replaced with a
  `data:image/webp;base64,…` URI inside `home.css` at deploy time; the fonts are already data
  URIs in `fonts.css`; every photograph is a remote Pexels URL, each pinned with `&fm=jpg`
  because Pexels serves AVIF to Chrome and AVIF images can report a width yet never paint in
  headless Chromium.
- **Payload:** 16 files, 604 179 characters — `fonts.css` (202 KB) and `home.css` (201 KB,
  mostly the inlined cut-out) dominate.
- **Photographs:** 21 unique Pexels photos, 24 `<img>` elements across the four pages, every
  one verified HTTP 200 and `complete && naturalWidth > 0` in Chromium.
- **No trackers, no analytics, no cookies, no third-party JS.** The only outbound requests are
  to `images.pexels.com`.

---

## 7. Five-minute remix guide — six professions

Change three things and the template becomes another trade: the **palette tokens**, the
**display face**, and the **catalogue nouns** (object → what that trade sells). Everything
else — staircase, planes, ledger, flip cards, generator, dated sheet — is trade-agnostic.

### 7.1 Architecture practice

| Where | Change |
| --- | --- |
| `main.css` tokens | `--ink:#111827` slate, `--chalk:#F4F1EC` warm paper, accents `--coral:#E2664F`, `--canary:#D9B26A`, `--mint:#7E9B8F` |
| `fonts.css` | Syne → **Archivo** 700/800 (wide grotesque), keep Chivo + DM Mono |
| Catalogue | `CR-84/xx` → `PRJ-01…12`: twelve built projects; flip backs become programme, area, year, client, status |
| Ledger | exhibitions → **built works register** (city, m², year, phase) |
| Lab | terrazzo generator → façade pattern / paving studies |
| Commission | "object / room / graphic system" → "house / interior / masterplan" |

### 7.2 Dental or medical studio

| Where | Change |
| --- | --- |
| Tokens | `--ink:#0B1F1C` deep teal, `--chalk:#F7FBFA`, accents `--coral:#F2738A`, `--canary:#F5C451`, `--mint:#38C1B0` |
| Type | Syne → **Fraunces** or **Instrument Serif** for warmth; Chivo body |
| Catalogue | twelve **treatments** or **clinicians**; flip backs become duration, anaesthetic, aftercare, price band |
| Ledger | exhibitions → **case log** (procedure, chair, date, outcome) |
| Lab | pattern generator → **smile-shade / material sampler** |
| Commission | "kickoff date" → appointment request, same 21-day rule reads as a consultation lead time |

### 7.3 Independent record label

| Where | Change |
| --- | --- |
| Tokens | `--ink:#120B23` aubergine, `--chalk:#F6F2FF`, accents `--coral:#FF4D8D`, `--canary:#FFD23F`, `--mint:#4DE1C1` |
| Type | Syne stays; swap Chivo for **Space Mono** body if you want more printed-sleeve feel |
| Catalogue | twelve **releases**: flip backs become catalogue number, format, pressing, runtime, price |
| Ledger | exhibitions → **release schedule** (artist, city, date, status) |
| Lab | generator → **sleeve pattern maker**; the CSS export is the artwork spec |
| Commission | "object / room / graphic system" → "single / EP / album art" |

### 7.4 Robotics or hardware lab

| Where | Change |
| --- | --- |
| Tokens | `--ink:#0A1420` graphite, `--chalk:#EDF2F6`, accents `--coral:#FF6B4A`, `--canary:#F2C744`, `--mint:#31D0AA` |
| Type | Syne → **Michroma** or **Chakra Petch** display, **IBM Plex Sans** body |
| Catalogue | twelve **platforms / modules**; flip backs become payload, runtime, interface, lead time |
| Ledger | exhibitions → **deployments** (site, unit count, date, status) |
| Lab | pattern generator → **panel / perforation study** with density and scale |
| Commission | "object / room" → "unit / fleet" |

### 7.5 Bakery or food studio

| Where | Change |
| --- | --- |
| Tokens | `--ink:#20160F` cocoa, `--chalk:#FFF8EE`, accents `--coral:#E4572E`, `--canary:#F2B41B`, `--mint:#7FA650` |
| Type | Syne → **Fraunces** 700/900 display; Chivo body |
| Catalogue | twelve **bakes**; flip backs become weight, flour, proving time, allergens, price |
| Ledger | exhibitions → **market stalls and pop-ups** (city, date, sold out) |
| Lab | pattern generator → **wrapper / packaging pattern** |
| Commission | "kickoff date" → collection date; keep the August closure rule, it reads true for a bakery |

### 7.6 Law practice

| Where | Change |
| --- | --- |
| Tokens | `--ink:#0E1A2B` navy, `--chalk:#F7F5F0` paper, accents `--coral:#B5462F` oxblood, `--canary:#B08A3E` brass, `--mint:#5C7A6B` sage |
| Type | Syne → **Libre Caslon Display** or **Spectral** display; Chivo body stays |
| Catalogue | twelve **matters / services**; flip backs become scope, forum, duration, fee basis |
| Ledger | exhibitions → **reported decisions** (court, year, citation, outcome) |
| Lab | generator → **letterhead / watermark pattern** |
| Commission | "object / room" → "advice / representation"; date rule becomes a conflict-check lead time |

**Fast swap recipe (any profession):** edit the six token values at the top of `main.css`,
replace the three `@font-face` blocks in `fonts.css`, then rewrite the noun in the
`<title>`, the hero h1, the twelve card names and the six ledger rows. The stage, the
staircase and every interaction keep working untouched.

---

## 8. Verification record

Run with headless Chromium (Playwright, `chromium_headless_shell` 1148) against the local
folder and then against the live `csb.app` URL.

| Check | 1440 × 900 | 390 × 844 | 844 × 390 |
| --- | --- | --- | --- |
| Horizontal overflow (all four pages) | **0 px** | **0 px** | **0 px** |
| Images loaded (`complete && naturalWidth > 0`) | 8 / 13 / 1 / 2 | after scroll, all | after scroll, all |
| Application console errors | **0** | **0** | **0** |
| Drawer opens, locks scroll, Escape/scrim/button close | pass (mobile) | pass | pass |
| Nav, footer and skip link reachable | pass | pass | pass |

Interaction assertions (local, 105 in total, all passing):

- **Home (with objects page):** 27 — sound toggle state and label, drawer open/focus/scroll-lock/
  Escape/scrim/close-button, drawer links on all four pages, four ledger filters with counts,
  row accordion opens to 193 px, one row open at a time, twelve cards, four type filters,
  flip + face exposure, one flip at a time, Escape, three sort orders.
- **Pattern lab:** 27 — four systems, four harmonies with `aria-pressed`, four lighting presets,
  density and scale outputs, re-roll, SVG download (file written), `Copy CSS` (clipboard read
  back and inspected), palette copy, three recipes applied, three preview canvases painted.
- **Commission:** 21 — dialog opens, empty submit blocked with three named errors, too-soon
  date rejected, Saturday rejected, August rejected, valid Tuesday accepted, `CR-84-XXXX`
  reference, summary naming the object, sheet copied, "write another" resets, dialog closes,
  six FAQ items open one at a time, `?object=` deep link opens and prefills.
- **Mobile shell:** 30 — drawer on all four pages, focus inside, scroll lock and release,
  scrim and close button, four links, no overflow at 390 px.

Live run on https://ckhzf7.csb.app/ (in parts, because a single headless Chromium session in
this 4 GB container is killed by memory when all twelve catalogue photographs load at 1440 px
in one page session):

- **Pattern lab live:** 19 / 19 — every system, harmony, light, density, scale, re-roll,
  SVG download (`croma-84-terrazzo-croma-4236.svg`), CSS copy, recipe apply.
- **Commission live:** 15 / 15 — dialog, empty block, August rejection, composition,
  reference, summary, copy, six FAQ rows.
- **Catalogue live:** 13 / 13 — 12 cards, four filters, flip + `aria-hidden` swap, six spec
  values, Escape, three sort orders, zero page errors.
- **Home live:** 9 / 9 before the container limit — title, ledger filters 1/1/4/6, row opens to
  193 px, sound toggle.
- **Viewports live:** 1440 × 900, 390 × 844 and 844 × 390 all report **0 px** horizontal
  overflow.
- **Console:** the only messages are CodeSandbox's own preview host — a `400` and a CORS
  failure on `/api/v1/sandboxes/ckhzf7/phishing`. No application error, no failed asset.

Screenshots captured from the live URL: `downloads/croma-memphis-84-live.png` (home,
1440 × 900) and `downloads/croma-memphis-84-objects.png` (catalogue, 1440 × 900).

---

## 9. Credits and licences

- **Photography:** Pexels, free to use under the Pexels licence, no attribution required.
  Twenty-one photographs: `21418849` `38573349` `37115520` (architecture), `6794933`
  `7602918` `16531702` `28663940` (furniture),
  `7184401` `7439756` `6926839` `4612402` (lighting), `15098595` `32877675` `5040767`
  `11840490` (ceramic), `37663437` `5428676` `6620960` `36765631` `7180971` (studio and
  process), `39429629` (terrazzo).
- **Cut-out subject:** Pexels `31323329`, background removed locally with `rembg` 2.0.92
  (`u2net`), alpha trimmed, faint halo zeroed below α 22, exported as WebP q88.
- **Type:** Syne, Chivo and DM Mono, all SIL Open Font Licence 1.1, embedded as WOFF2 data
  URIs (latin subset only).
- **Code:** original, no dependencies, no build tools. The pattern generator is a
  self-contained mulberry32 PRNG plus a primitive list, not a library.

---

## 10. Search keywords and typo aliases

Dense on purpose: this block exists so the studio's own site search finds this template
from a half-remembered query.

**Era and style:** 80s, 80's, 80s style, 1980s, 1980's, eighties, nineteen eighties, 1984,
milano, milan, milano 84, memphis, memphis milano, memphiss, memfis, memfiss, memphis group,
memphis design, memphis style, memphis milano 84, postmodern, post-modern, post modern,
postmodernism, postmodren, post modernisim, sottsass, ettore sottsass, carlton room divider,
boboli, terrazzo, terrazzo floor, terazzo, terrazzo tile, squiggle, squigles, squiggle pattern,
laminate, plastic laminate, cobalt, cobalt ink, chalk, coral, canary, mint, bold colour,
bold color, colourful website, colorful website, geometric pattern, geometric shapes,
graphic design studio, design studio, industrial design, product design, furniture design,
italian design, italian studio, exhibition design, art direction, editorial design.

**Objects and nouns:** furniture studio, seating, chair, chairs, sedia, table, tavolo,
shelving, shelving unit, bookcase, libreria, sideboard, lamp, lamps, lighting design, floor
lamp, table lamp, desk lamp, pendant, ceramic, ceramics, pottery, stoneware, porcelain, vase,
vases, vessel, bowl, edition, limited edition, catalogue, catalogue raisonné, reissue.

**Hero and motion:** 3d hero, 3d parallax, parallax, parralax, paralax, parallax hero,
multi layer parallax, layered hero, depth layers, four plane hero, cutout, cut-out, cut out,
cutout hero, transparent hero, transparent png, rembg, background removed, floating object,
floating hero object, stepped hero, staircase hero, diagonal hero, diagonal staircase, three
column hero, stacked panels, offset panels, stepped panels, no split hero, not two column.

**Components:** exhibition ledger, filtered ledger, filterable table, accordion table, flip
card, 3d flip card, card flip, spec card, specification card, product card, catalogue grid,
sort select, pattern generator, pattern lab, terrazzo generator, squiggle generator, generative
pattern, generative art, seeded random, seeded pattern, colour harmony,
color harmony, palette switcher, palette presets, lighting presets, svg export, css export,
copy css, download svg, commission form, booking form, date validation, date rules, form
validation, faq accordion, dialog modal, native dialog, web audio, fm synth, fm pluck, synth
pluck, sound toggle, self hosted fonts, woff2 data uri, no cdn.

**Delivery:** static website, static site, static template, html template, html css js,
vanilla javascript, no framework, no dependencies, portfolio, portfolio template, portofolio,
portfolo, portfolio website, studio website, agency website, business website, landing page,
landingpage, 4 page website, four page website, multi page static site, responsive, mobile
friendly, mobile menu, hamburger menu, dark theme, dark website, dark mode, template,
tempalte, templete, templat, themplate, web template, website templete, codesandbox,
csb.app, live preview, download source.

**Object names in this build (for exact match):** Studio Croma 84, Camera con Cavo, Terrazzo
Vulcano, The Beige Refusal, Squiggle Standard, Objects with Volume, First Room, Tavolo Lume,
Sedia Bianca, Sedia Verde, Libreria Gialla, Lampada Cromo, Lampada Tre, Lampada Notte,
Lampada Cupola, Vaso Terracotta, Serie Officina, Vaso Chalk, Vaso Bianco, R-84 portable stereo,
Via Tortona 84, Padiglione 84.

---

## 11. Known limits

- **The commission sheet sends nothing.** It composes and copies a text sheet with a local
  reference; wiring it to a real endpoint is a one-line change in `commission.js` at the point
  where the summary is built.
- **The pattern generator's SVG is not tileable.** `Copy CSS` therefore emits
  `background-repeat: no-repeat; background-size: cover` rather than a seamless repeat. A
  seamless version needs wrap-around stamping of every chip that crosses an edge.
- **Downloads inside an iframe** (for example a CodeSandbox embed rather than the live URL)
  may be blocked by the host's sandbox; the SVG download and the CSS copy both work on the
  live `csb.app` URL.
- **Pexels serves AVIF to Chrome.** Every URL is pinned with `&fm=jpg`; removing that suffix
  can produce images that report a width but never paint in headless browsers.
- **The catalogue photographs are representative product and interior shots**, not photographs
  of Studio Croma 84's own editions. Names, editions, prices and dimensions are invented for
  the template.
- **August is closed** everywhere in the copy and in the date rule — if you remix this for a
  trade that works through August, change `dateProblem()` in `commission.js` and the FAQ entry.
