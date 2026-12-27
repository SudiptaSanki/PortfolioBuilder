# Krantz Werk — 1920s Bauhaus Workshop (Licht · Gerät · Gefäß)

**Krantz Werk** is a four-page era site for a fictional Bauhaus / Weimar-era industrial
design workshop in Dessau, 1926: lighting, tubular-steel seating and glazed ceramic
vessels, drawn on the primary grid, numbered in a register, and built in editions of
forty. It is a static site — HTML, CSS and vanilla JS, no build step — carrying real
copyright-free photography in a four-plane parallax stage with a `rembg` cutout hero.

| | |
|---|---|
| **Live site** | https://gn4rdc.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/gn4rdc |
| **Source folder** | `templates/krantz-bauhaus/` |
| **Pages** | `index.html` · `objects.html` · `form-lab.html` · `commission.html` |
| **Stack** | static HTML + CSS + ES5-safe vanilla JS (`sandbox.config.json` → `{"template":"static"}`) |
| **Era** | Bauhaus / Weimar modernism, 1921–1926 (Dessau) |
| **Profession slot** | Design workshop / furniture & lighting atelier / ceramics studio / industrial design practice |
| **Hero architecture** | Oversized top-band display type over a full-width filmstrip, built as a 4-plane real-photo depth stage (not a split hero) |
| **Palette family** | Cool charcoal + paper, primary red / ultramarine / signal yellow (no warm cream, no gold) |

---

## 1. What the site is

Krantz Werk is the workshop, not the shop. Every page answers like a drawing sheet or a
ledger page: the workshop's three benches (metal, wood, clay), the register of numbered
editions, a form lab that redraws an elevation from a module and a proportion, and a
commission sheet that refuses dates the bench cannot hold.

All copy is original and in the workshop's own voice — English body text with German
trade labels (Werkstatt, Objekte, Formlabor, Auftrag, Auflage, Werkstoff, Glasur). No
real person, brand or Bauhaus document is quoted; "Hedda Krantz" and the Werkbuch are
inventions of the build.

### Pages at a glance

| Page | Role | Key interactive content |
|---|---|---|
| `index.html` | Workshop front page | 4-plane hero stage, raster toggle, live opening-hours line, register table with whole-row links, counters, primary-shape principles |
| `objects.html` | The register of objects | 12 editions, class + material filters, empty state, 3D flip spec backs, deep links (`#l4`, `#f1`, `#g6` …), `?f=keramik` preset |
| `form-lab.html` | Drawing sheet | class / proportion / module / glaze / material / quantity → redrawn SVG elevation, 4 checks, copyable Werkblatt |
| `commission.html` | Commission sheet | 5-step process, price table, 6-place edition meter, validated modal (lead time, Sundays, quantity, email), receipt with order number, single-open FAQ |

---

## 2. Hero architecture — the 4-plane depth stage

The hero is **oversized top-band display type over a full-width filmstrip**, and the
filmstrip is a four-plane stage. No left-text/right-image column exists anywhere on the
site.

| Plane | Element | Z | Source | Movement |
|---|---|---|---|---|
| **L1** | `.stage__photo` | −180 px | Pexels 31370387 — concrete colonnade, light shafts between piers | pointer parallax −14 px, scroll parallax −12 px — slowest |
| **L2** | `.stage__plane` | −90 px | CSS only: 12-column raster, two directional light shafts, a ring and a triangle (primary shapes) | pointer parallax −24 px, scroll parallax −22 px; the raster can be switched off with the **Raster** button |
| **L3** | `.stage__type` → `.stage__display` | +40 px | Display type `KRANTZ·26` (Jost 700, −0.045em, layered extrusion shadows, rotateY 7° / rotateX 3°) | pointer parallax +11 px, scroll parallax +12 px |
| **L4** | `.stage__cutout` | +145 px | **`rembg` cutout** of a tubular-steel armchair (Pexels 16870831), embedded as a WebP data URI in `assets/css/cutout.css` | pointer parallax +22 px with a ±1.4° tilt **and scroll parallax ±30 px** (rises against the photo as the stage crosses the viewport), drop shadow |

The stage also carries the workshop telemetry bar: `FIG. 1 — Sessel F-1`, `9 Hände`,
`3 Bänke`, `40 Auflage`, and the raster switch. Under the stage runs the newsreel ticker
(`WERKBERICHT`), duplicated in JS so the loop is seamless.

**Pointer parallax** is set through CSS custom properties (`--mx`, `--my`) and **scroll
parallax** through `--sy` (stage position against the viewport centre, −1 … 1), both
written by `site.js` inside a `requestAnimationFrame`. Transform strings compose them, so
one element carries both motions; reduced-motion users get the composed still stage.

---

## 3. Palette — exact values

| Token | Hex | Role | Share |
|---|---|---|---|
| `--ink` | `#0F1115` | ground, 60% | body, sections, header |
| `--ink-2` / `--ink-3` | `#14171C` / `#1A1E24` | elevation, card backs | surfaces |
| `--paper` | `#F4F5F7` | type, 30% | text, buttons, chips |
| `--red` | `#DC2626` | Bauhaus red — primary accent, 10% | CTAs, active states, key numbers |
| `--blue` | `#1D4ED8` | ultramarine — second accent | class marks, L2 triangle, tags |
| `--yellow` | `#EAB308` | signal yellow — third accent | focus rings, check marks, labels |
| `--line` | `rgba(244,245,247,.14)` | hairline rules | grid |
| `--dim` | `rgba(244,245,247,.60)` | secondary text | body |

Rules in force: no warm cream, no gold, no pure black, and no second warm neutral. Colour
sits in *planes* (circle, square, triangle, cards), never in hairlines beyond the neutral
rule colour.

---

## 4. Typography

Self-hosted WOFF2 as base64 data URIs in `assets/css/fonts.css` (122 KB, no Google Fonts
CDN at runtime):

| Face | Weights | Use | Why |
|---|---|---|---|
| **Jost** (variable 400–700) | display | masthead, h1–h3, numbers | a Futura-family geometric sans — the 1927 letterform the era actually used |
| **Archivo** (variable 400–600) | text | body, lede, UI copy | neutral grotesk, no AI-slop tells |
| **IBM Plex Mono** | 400/500 | labels, tables, telemetry, Werkblatt | register/ledger voice |

Type scale: `--fs-h2 clamp(1.875rem … 3.75rem)`, band lines up to `min(14.2vw, 212px)`,
labels `.625rem` mono at `.24em` tracking. All caps display type is tracked −0.025em to
−0.045em so it locks like printed poster type.

---

## 5. Component inventory

**Global (`main.css`)**
`hdr` (`brand`, `brand__mark`, `nav`, `hdr__meta`, `hdr__cta`, `burger`) · `drawer`
(`drawer__head`, `drawer__nav`, `drawer__foot`) · `btn` (`--red`, `--ghost`, `--sm`,
`--block`) · `ticker` · `sect` + `sect__head` + `label` (`--blue`, `--yellow`) · `h2`,
`h3`, `lede` · `figure` (`--tall`, `--wide`, `--square`, `figcaption`) · `mark-list` ·
`wstat` (3-cell stat band) · `ledger` table + `tag` (red/blue/yellow) · `prin` (3 principle
cards with circle/square/triangle) · `klass` (3 class cards) · `bandquote` · `cta` · `ftr`
· `ruler` (measuring-tape hairline) · reveal transitions.

**Page components (`pages.css`)**
`pagehead` (+ `pagehead__deco` outline numeral, `crumb`, `pagehead__facts`) ·
`filters` + `chip` (`--red`, `--reset`) · `grid-objs` + `obj` (`obj__flip`, `obj__face`,
`obj__front`, `obj__back`, `obj__no`, `obj__flipcue`, `obj__cap`, `obj__spec`,
`obj__backfoot`, `obj__edit`) · `cat-empty` · `cat-note` · `bench2` + `elev`
(`elev__frame`, `elev__bar`, `elev__legend`) + `ctrls`/`ctrl` + `seg` + `prop` + `swatches`
+ `stepper` · `werkblatt` + `blatt` + `dotted leaders` + `pruef` · `steps` (5-step
process) · `comm__grid` + `card-aside` + `meter` · `faq` (`faq__q`, `faq__a` grid-row
accordion) · `modal` + `sheet` + `form` + `field` (+ `field__err`, `field__hint`) +
`receipt` + `stamp`.

---

## 6. The form lab, in numbers

State → drawing. Everything recomputes from three numbers and two choices.

```
H = module × heightFactor            heightFactor: Leuchte 7 · Gefäß 4 · Tisch 3
W = H × proportionWidth              ratios:            1:1 → 1.000
                                                       1:√2 → 0.7071
                                                       1:φ  → 0.6180
                                                       3:4  → 0.7500
price = round(basePrice × materialFactor × quantity)
basePrice: Leuchte 48 · Gefäß 14 · Tisch 64
materialFactor: Stahlrohr 1.00 · Messing 1.35 · Steingut 0.90 · Opalglas 1.20
```

The elevation is a generated SVG (`#elev`, 480×420 viewBox) with a 12-column raster, a
dashed construction rectangle, the object geometry (shade trapezoid + stem + base / thrown
vessel profile / table slab + legs), dimension lines in red with `H … cm` / `B … cm`
labels, a module tick scale, and sheet marks (`BLATT 12`, glaze circle, proportion square).
The object body is filled with the chosen glaze hex; the material changes the spec text
and the price, and the **Glasur × Werkstoff** check turns red when a stoneware glaze is
asked to sit on steel, brass or opal glass.

The **Werkblatt** prints nine rows (Objekt, Zeichnung, Modul, Verhältnis, Maß, Werkstoff,
Glasur, Stückzahl, Preis), four checks, and copies to the clipboard (with a
`document.execCommand` fallback and an honest failure message).

## 7. The commission sheet, in rules

- Lead time **56 days minimum** — the date input's `min` is set from today, and any earlier
  date is refused with the earliest valid date named.
- **Sundays refused** (Ruhetag — the kiln and the hands rest).
- **540 days maximum** horizon.
- Quantity **1–12**, integer, per commission.
- Class → object dependency (4 objects per class, each with material and price).
- Object + quantity price the receipt (`RM unit × quantity`), plus the RM 12 drawing fee row.
- Each accepted commission takes one of **6 edition places**, kept in
  `localStorage['krantz.1927.slots']`, and the aside meter follows.
- Order number: `KW-26-XXXX` derived from places used; receipt stamped **ANGENOMMEN**.

## 8. Register of objects (the data behind `objects.html`)

| Id | No. | Objekt | Klasse | Werkstoff | Reg. | Jahr | Maße | Auflage | Preis |
|---|---|---|---|---|---|---|---|---|---|
| `l4` | L-4 | Stehleuchte | Leuchten | Stahlrohr, Opalglas | 041 | 1926 | H 168 · Ø 34 | 40 | RM 48 |
| `l7` | L-7 | Tischleuchte | Leuchten | Messing, Glas | 029 | 1924 | H 42 · Ø 22 | 24 | RM 36 |
| `l2` | L-2 | Wandleuchte | Leuchten | Stahlrohr, Glas | 033 | 1925 | H 58 · Ø 26 | 40 | RM 42 |
| `l9` | L-9 | Konsolenleuchte | Leuchten | Stahlblech, Opalglas | 047 | 1926 | H 62 · Ø 30 | 40 | RM 44 |
| `f1` | F-1 | Armstuhl | Möbel | Stahlrohr, Rindsleder | 038 | 1925 | H 72 · B 68 · T 74 | 40 | RM 96 |
| `f3` | F-3 | Freischwinger | Möbel | Stahlrohr, Gurtband | 039 | 1925 | H 84 · B 52 · T 62 | 40 | RM 84 |
| `f5` | F-5 | Klubsessel | Möbel | Stahlrohr, Wolle | 042 | 1926 | H 70 · B 66 · T 70 | 40 | RM 112 |
| `f6` | F-6 | Rohrsessel | Möbel | Stahlrohr, Leder | 043 | 1926 | H 72 · B 68 · T 74 | 40 | RM 104 |
| `g2` | G-2 | Vase, bauchig | Keramik | Steingut, Mattglasur | 040 | 1926 | H 26 · Ø 16 | 40 | RM 14 |
| `g4` | G-4 | Becher, drei | Keramik | Steingut, Zinnglasur | 045 | 1926 | H 9 · Ø 7 | 40 | RM 18 |
| `g6` | G-6 | Kanne | Keramik | Steingut, Salzglasur | 044 | 1926 | H 22 · Ø 14 | 40 | RM 12 |
| `g9` | G-9 | Flachschale | Keramik | Steingut, Zinnglasur | 046 | 1926 | H 6 · Ø 28 | 40 | RM 18 |

Filter axes: `data-family` = leuchte · moebel · keramik; `data-material` = stahl (4) · ton
(4) · leder (2) · messing (1) · wolle (1). Filters combine with AND; an impossible
combination shows the empty sheet and a reset.

---

## 9. Photography & the cutout

All photography is licence-free Pexels, served from `images.pexels.com` with `&fm=jpg`
pinned so Chrome cannot receive AVIF and leave a blank plane. Every URL is HTTP 200 and
renders with `naturalWidth > 0` in headless Chromium at all three viewports.

| Use | Pexels id | Notes |
|---|---|---|
| Hero L1 | 31370387 | concrete colonnade, directional light |
| Hero L4 cutout | 16870831 | tubular armchair, background removed |
| Werkstatt figure | 37078917 | workshop interior, pottery racks |
| Class: Leuchten | 4151425 | red enamelled lamp |
| Class: Möbel | 8987435 | tubular chair, window light |
| Class: Keramik | 17209708 | copper-glazed stoneware rows |
| Quote band | 17702527 | triangular staircase, red handrail |
| Objects L-4 / L-7 / L-2 / L-9 | 4151425 · 4915562 · 39002195 · 11344035 | lamps |
| Objects F-1 / F-3 / F-5 / F-6 | 8987435 · 18641848 · 8987434 · 16870831 | chairs |
| Objects G-2 / G-4 / G-6 / G-9 | 5598268 · 5040767 · 17209708 · 7119222 | vessels |
| Form lab bench detail | 10894125 | gravers in a row |

**Cutout recipe** (reproducible): `rembg` with the `isnet-general-use` model on the full
1800×2700 source, `post_process_mask=False`, a 1.6 px Gaussian on the alpha, keep only the
largest connected alpha component (this drops the poster behind the chair), trim to the
alpha bounds, export WebP q88 → 1,107×1,130 px, 124 KB, embedded in `cutout.css` as a data
URI so the static CodeSandbox deploy stays text-only.

---

## 10. Verification (2026-12-15)

- **Local suite** `krantz-verify/verify.mjs`: **305 checks passed, 0 failed** — 4 pages ×
  3 viewports (1440×900, 390×844, 844×390): 0 px horizontal overflow, 0 app console
  errors, every image loaded, fonts loaded, every control exercised (raster, counters,
  register row, drawer with Escape + focus return + link navigation, filters, empty state,
  reset, flip + Escape, deep links, query preset, lab class/proportion/module/glaze/
  material/quantity/copy/reset, modal open/close, five validation rules, receipt, places
  persistence, FAQ single-open, `#auftrag` deep link).
- **Live `csb.app` suite** (same URLs a visitor gets, three separate runs per viewport):
  layout sweep **24/24 per viewport (72 total)** and control smoke **32 per viewport (96
total)** — consoles clean apart from CodeSandbox's own `…/phishing` host request.
- Reduced motion: stage stays composed (no transform), no page errors.
- Evidence screenshots: `downloads/krantz-bauhaus-live.png` (hero stage, 1440×1000) and
  `downloads/krantz-bauhaus-objects.png` (register with a flipped spec back).

Known host behaviour (not app errors): first visits to `*.csb.app` show CodeSandbox's
"proceed to preview" interstitial, and the preview calls
`https://codesandbox.io/api/v1/sandboxes/{id}/phishing`, which is CORS-blocked from the
sandbox origin. The bottom-right "Open Sandbox" badge is injected by the host.

---

## 11. Five-minute remix: six other professions

Change the brand strings, the register data and the two `README`-level promises; the
architecture holds.

1. **Architecture bureau (1926 → today).** `Objekte` becomes `Projekte`; the register table
   lists buildings with year, footprint and status; the form lab's class switch reads
   *House / Studio / Pavilion*, and the "Verhältnis" presets become site-plan modules.
   Keep the RUB grid and the outline numerals.
2. **Ceramics studio.** Drop the lighting class, keep Gefäß + Gerät; swap the glaze
   swatches for your real glaze recipes and the `Glasur × Werkstoff` check for a
   `Glasur × Brandtemperatur` check; point the commission sheet's lead time at your kiln
   schedule.
3. **Lighting brand.** Keep all four planes, replace the chair cutout with a pendant or
   table lamp cutout (`rembg` the same way); the L-4 spec sheet becomes a photometric sheet
   (lumen, beam angle, CRI).
4. **Furniture maker.** Keep the flip spec cards; add a `Holzart` filter axis; the
   `steps` timeline becomes *Anfrage → Aufmaß → Werkstattzeichnung → Fertigung →
   Lieferung*.
5. **Art school / workshop programme.** `Objekte` → `Kurse`, `Auflage` → `Plätze`, the
   commission modal → enrolment form with the same date logic (term start, no Sundays).
6. **Museum shop or archive.** `Register` → `Katalog`, prices → accession numbers, the
   Werkblatt → a printable object label; keep the ticker as a "Neuzugänge" band.

Steps: (a) replace `KRANTZ WERK`, `Krantz` and the address strings; (b) edit the register
rows in `objects.html` plus `CATALOG` in `commission.js`; (c) change the glaze/material
tables at the top of `lab.js`; (d) swap the two display fonts in `fonts.css` if the era
changes; (e) re-run `krantz-verify/verify.mjs` and redeploy.

---

## 12. Files

```
templates/krantz-bauhaus/
├─ index.html            hero stage, ticker, werkstatt, register, prinzipien, klassen, quote, CTA
├─ objects.html          12 edition cards with flip spec backs + filters
├─ form-lab.html         elevation sheet + controls + Werkblatt
├─ commission.html       5-step process, prices, places, modal form, FAQ
├─ sandbox.config.json   {"template":"static"}
├─ README.md             this file
└─ assets/
   ├─ css/fonts.css      self-hosted Jost / Archivo / IBM Plex Mono (base64 WOFF2)
   ├─ css/cutout.css     L4 armchair cutout (base64 WebP, rembg)
   ├─ css/main.css       tokens, base, header, drawer, hero stage, section furniture
   ├─ css/pages.css      page heads, catalogue, form lab, commission, modal
   └─ js/               site.js · home.js · objects.js · lab.js · commission.js
```

---

## 13. Search keywords, aliases and typo map

**Primary keywords**
bauhaus, bauhaus template, bauhaus website template, weimar, weimar era, 1920s, 1920s
design, 20s, twenties, dessau, modernist, modernism, geometric, primary colours, primary
colors, industrial design, design workshop, workshop, atelier, studio, lighting design,
lamp, lighting brand, furniture, furniture maker, chair, tubular steel, tubular steel
chair, ceramics, ceramic studio, pottery, stoneware, vessel, vase, glaze, product design,
product catalogue, design catalogue, art school, craft, craft workshop, grid, raster,
swiss-influenced poster, poster typography, era site, period site, portfolio, agency,
landing page, four page site, dark theme, parallax, 3d parallax, multi-layer parallax,
cutout, transparent cutout, rembg, real photography, pexels, light shafts, charcoal,
ultramarine, signal yellow, bauhaus red.

**Misspellings and typo aliases** (kept dense on purpose — search should still find it)
bauhause, bauhausss, bahaus, bahaaus, bauhau, bauhuas, bauhus, bawhaus, buhaus, bauhaus-
template, bauhastemplate, weimarer, weimarr, weimare, viemar, veimar, dessaw, desau,
dessauu, 1920's, 1920s template, 1920 style, 20's, twentys, twenties design, nineteeen
twenties, modernisim, modernsim, modernistc, geometrical, geomatric, primary color,
primery colours, primary-colours, industrialdesign, industial design, designworkshop,
workshhop, wokshop, atelierr, studioo, lightingdesign, ligthing, lightening design, lamp
template, furntiure, furnitur, furnitue, furnature, chairr, tube steel, tubular-steal,
ceramik, ceremic, ceramics studio, potery, potterry, stonewear, stone ware glaze, glase,
vessle, vaas, produkt design, productdesign, catalog, catalouge, catergory, art shool,
crafts worksop, gridbased, gridd system, swiss poster, poster-type, erasite, period-piece,
portfolioo, portofolio, portfolo, agancy, landin page, landingpage, 4 page website, dark
theme site, parralax, paralax, parrallax, 3d-parallax, multilayer parallax, multi layer
depth, cut-out, cutout hero, transparent png hero, rem bg, real photo site, pexels photos,
lightshafts, charcoal theme, ultra marine, signalyellow, bauhaus red.

**Use-case phrases a user might type**
"bauhaus style website for a design studio", "1920s german workshop site", "weimar era
portfolio", "dark bauhaus landing page with real photos", "furniture catalogue with flip
cards", "ceramics studio site with glaze picker", "design workshop site with commission
form", "geometry poster hero with cutout object", "template for an industrial design
agency", "20s modernist template with parallax".
