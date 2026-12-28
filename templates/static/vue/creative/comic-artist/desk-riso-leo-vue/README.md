# Leo Vance — Comic & Risograph Artist's Studio Desk · Template #174

**Desk #10 of 10 (the finale) — 10-Desk Interactive 3D Series.**
An interactive top-down 3D studio desk for **Leo Vance**, an independent comic illustrator and
risograph printmaker in Portland. Built with **Vue 3.5 + Vite 5.4 + Three.js r170 + lucide-vue-next**.
100% original, fictional person, palette, props, copy and artwork — no real studio, brand or artist is referenced.

| | |
|---|---|
| **Live (CodeSandbox static deploy)** | https://6sdhxf.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/6sdhxf |
| **Sandbox id** | `6sdhxf` (previous test deploy: `zphsd8` / https://zphsd8.csb.app/) |
| **Source folder** | `templates/desk-riso-leo-vue/` |
| **Built with** | Vue 3.5.13 · Vite 5.4.21 · Three.js r170 · lucide-vue-next 0.468 |
| **Built on** | 2026-12-27 |
| **Screenshots** | `downloads/desk-riso-live.png` · `downloads/desk-riso-prints.png` · `downloads/desk-riso-sheet.png` · `downloads/desk-riso-mobile.png` |

> CodeSandbox shows a one-time preview notice on first open ("You are opening a CodeSandbox preview…") —
> press **Yes, proceed to preview**.

---

## 1. Who is on the desk

- **Name:** Leo Vance · **Handle:** `@leovancepress` · **Email:** `press@leovance.example`
- **Role:** Comic illustrator & risograph printmaker
- **Studio:** Vance Press — Studio 214, SE Division St, Portland, OR · open Tue–Fri 11:00–18:00 (side door)
- **Press:** a rebuilt two-drum stencil duplicator, "Vance Press RP-2" (A3 max sheet, 428,116 pulls)
- **Inks:** Fluorescent Pink `F-13` `#FF48B0` · Federal Blue `B-07` `#0078BF` · Sunflower `Y-02` `#FFE800` · Kelly Green `K-04` `#00A95C` (spot)
- **Order references:** `LV-26-####` (4 digits, derived from the slip contents)
- **Availability:** taking commission briefs and print-shop runs for spring 2027; wholesale boxes leave Thursdays
- **Thesis:** misregistration is a house style — every print allows 0.5–2 mm of drift between drums

Everything in the copy is placeholder fiction for this template.

---

## 2. Colour system & typography

**Palette** (zero warm cream ground, zero pure black):

| Token | Hex | Use |
|---|---|---|
| Studio Cutting Slate | `#21252C` | desk, page ground, press panel, dark chrome |
| Riso Fluorescent Pink | `#FF48B0` | drum 1, highlights, CTAs, blacklight glow |
| Riso Federal Blue | `#0078BF` | line work, zine spread ink, paper-docket ink |
| Riso Sunflower | `#FFE800` | drum 3, chips, quote highlight, lamp glow |
| Riso Kelly Green | `#00A95C` | spot ink `K-04`, accents |
| Uncoated Paper | `#F1F3F2` | lightbox print stock, dossier, price sheet, zine spread |

**Self-hosted fonts** (WOFF2 inlined as data URIs in the single CSS bundle — zero external requests):

- **Bricolage Grotesque** 200–800 — display titles, numbers (`--font-display`)
- **Instrument Sans** 400–700 — body & UI (`--font-sans`)
- **Commit Mono** 400/700 — printed-docket labels, meta, numerals (`--font-mono`)

---

## 3. The five interactive 3D props

Rendered in one WebGL canvas (161 draw calls · 19,308 triangles · 36 procedural textures, no model files,
no image files, no network requests). Camera & props are driven by critically damped springs.

1. **Risograph Registration Lightbox & Layered Print Stack (centre).**
   The lightbox holds a stack of 6 procedural comic plates. Six paper **tabs** along its north edge each carry a
   mini-print. **Hover** a tab (mouse) to preview that plate without flipping; **click** a tab (or **wheel** over
   the lightbox, or press **← / →**) to flip the print stack to that plate. A soft **proofing scanner sheen** glides
   slowly across the print (the ambient life of the scene; frozen under reduced motion).
   **Click the print** to open the native `<dialog>` **Edition Dossier** — painted proof canvas (three ink layers
   composited live), ink-layer breakdown, paper stock gsm, run size, binding, edition, story note, studio quote and
   **Prev / Next** (also ← / → keys; Esc / backdrop / × closes; focus is returned to the page).
2. **Ink Drum Switch / Blacklight Toggle (top-left, labelled "Blacklight").**
   Click (or press **I**, or the **Ink** pill) to flip the studio between **Studio Daylight** and **Fluorescent
   Neon Proofing Mode**: real lights + emissive inks + tinted glass + additive neon print + violet/magenta vignette.
3. **Squeegee, Brushed Ink Roller & Dip Pens (top-right).**
   Click the tool cluster (squeegee, pink brayer, pen jar, F-13 ink bottle, or the pad between them) to fly the
   camera to the press and open the **Press Specs, Papers & Process** accordion panel — six sections: *The press,
   Inks, Papers, Process, Registration & drift, The studio* (single-open accordion, `aria-expanded`, inert bodies).
4. **Stapled Zine Rack (bottom-left).**
   Click the zine rack: the camera swings in, the rack slides to centre and the front cover hinges open over the
   page block, revealing a paper **spread overlay** pinned exactly over the open pages with three tabs —
   **Zines (6 issues), Exhibitions (6 shows), Stockists (6 shops)** — and an **Edition price list** button.
5. **Stamped Print-Shop Order Slip (bottom-right).**
   Click the slip (or rubber stamp / pink ink pad) to open **Commissions & Print Shop** (paper docket): tabs for
   **Commissions / Wholesale / Print shop**, **Copy email**, **Edition price list**, and a validated form
   (name, email, topic, optional budget, message). Valid submit stamps an `LV-26-####` receipt with a
   `mailto:` draft (subject `Print-shop slip LV-26-#### — <topic>`, body = the full note), **Copy slip** and
   **Write another**. Invalid submit shows four inline errors with `aria-invalid`.

### Ink dock (floats under the lightbox on the desk view)

- **Pink / Blue / Yellow** drum buttons (`aria-pressed`) toggle each ink layer on the print independently — the
  plate is re-composited (multiply over paper in daylight, additive neon in blacklight) with a toast
  ("Pink drum off — 2 inks on this pass").
- **Drift** slider (`0`–`10`, step 0.5 → `0.0–3.5 mm`) moves the three drums off-register; the readout shows the
  millimetre drift and the pink / blue / yellow layers separate diagonally.

### Whisper chrome

- Top-right pills: **Prints · Press · Zines · Order · Ink** (Ink pill carries the three-ink dot + `aria-pressed`,
  `data-light`). On narrow phones the row docks to the bottom; on short landscape the hint is dropped and the dock
  sits bottom-centre.
- Top-left **Back to studio** pill in sub-views; bottom-centre **hint pill** (coarse-pointer wording on touch);
  transient **toast** above the hint. Zero HUD bloat, zero uppercase eyebrows, zero fake telemetry.
- Pointer drag pans the desk (spring-limited); a 9 px movement threshold keeps clicks reliable on slow GPUs.

---

## 4. The six plates

| # | Title | Paper | Run | Edition |
|---|---|---|---|---|
| 01 | **Night Bus, Line 4** | Uncoated white 160 gsm · A5 landscape 210×148 mm | 120 copies · 2nd print · 2026 | 3 inks · 4 passes (yellow run twice) |
| 02 | **The Lighthouse Radio** | Uncoated white 160 gsm · A5 landscape | 100 copies · 1st print | 3 inks · 3 passes (pink last) |
| 03 | **Cat on the Fire Escape** | Uncoated white 160 gsm · A5 landscape | 140 copies · 1st print | 3 inks · 3 passes |
| 04 | **Six-Forty Coffee** | Uncoated white 160 gsm · A5 landscape | 150 copies · 1st print | 3 inks · 3 passes |
| 05 | **Crows on the Overpass** | Uncoated white 160 gsm · A5 landscape | 90 copies · 2nd print | 3 inks · 3 passes |
| 06 | **Harbor Ferry, 6:15** | Uncoated white 160 gsm · A5 landscape | 110 copies · 2nd print · 2026 | 3 inks · blue drum swapped in last |

Each plate is drawn by a **procedural riso painter** (`src/lib/plates.js`, 50 KB): separate yellow / pink / blue
ink-drum layers on 1000×723 design grids, halftone dot screens, destination-out cut-outs (windows, stripes,
portholes, lane dashes), paper speckle, ink voids and grain, then composited — **multiply over paper** in
daylight (`mode: 'day'`) or **additive with bloom on dark** in blacklight (`mode: 'neon'`). Layers are cached per
`kind` at 820×593; the lightbox textures are 1100×796; the dossier canvas is 760×550.

Real web fonts cannot be hot-loaded into a 2D canvas on every paint, so plate lettering is drawn with canvas
primitives (block "OPEN" letters, "4" scrawl) rather than font glyphs.

---

## 5. Content data (`src/data/riso.js`)

- **PERSON** — name, handle, email, studio, availability, bio, ref prefix `LV-26-`.
- **DRUMS** — pink / blue / yellow keys, short + long labels, hex, drum code (`F-13`, `B-07`, `Y-02`).
- **PLATES** (6) — id, kind, n, title, year, paper, gsm, size, run, binding, edition, colours, layer descriptions
  (`layers.{pink,blue,yellow}`), story, studio quote.
- **PRESS** (6 accordion sections × 4–5 facts, 26 facts in total), **ZINES** (6 issues with price), **EXHIBITIONS** (6 shows),
  **STOCKISTS** (6 shops), **TOPICS** (4 slip subjects: Commission, Wholesale / stockist, Print order, Workshop evening), **COMMISSIONS** (4), **WHOLESALE** (4), **PRINTSHOP** (4),
  **PRICES** (11 rows + 4 notes), **ORDER_META**.

---

## 6. Architecture

```
templates/desk-riso-leo-vue/
├─ index.html                  title, description, og tags, theme-color #21252C, inline SVG favicon
├─ package.json · vite.config.js (base './', assetsInlineLimit 16 MB) · sandbox.config.json
└─ src/
   ├─ main.js                  imports 7 style sheets (fonts first) and mounts App
   ├─ App.vue                  <DeskApp> or <FallbackPortfolio> on the 'fail' event (WebGL missing / init error)
   ├─ data/riso.js             all copy and numbers
   ├─ lib/
   │  ├─ util.js               canvas helpers, seeded rng, rrect, halftone dot helpers, glow sprites, fontsReady, copyText
   │  ├─ layout.js             LAYOUT: landscape + portrait prop frames, plate stack, tabs, drums, rack, order slip, docks
   │  ├─ plates.js             6 plates × 3 ink-layer painters, composite(), LAYER_CACHE, layerOffset, INK colours
   │  ├─ textures.js           desk, cutting mat, lightbox top/side, tab mini-prints, drum labels, switch, knobs,
   │  │                        squeegee handle, ink bottle, stamp rubber, order slip, zine cover/inside/pages,
   │  │                        swatch strip/card, sticky note, glow spill, halo, sweep sheen — all procedural
   │  ├─ scene.js              Three.js scene: plateGeo() rounded extrusions, hit pads, lights + 2048 shadows,
   │  │                        lightbox + print stack + scanner sheen, 3 drums, ink switch, press tools, zine rack
   │  │                        (hinged cover), order slip + stamp + ink pad, ambient props
   │  └─ stage.js              DeskStage: springs, camera poses (desk/press/zines/order), light mode, plate flip,
   │                           hover/pick/click, wheel + keys, overlay & dock placement, paint loop, debug()
   ├─ components/
   │  ├─ DeskApp.vue           state, handlers, window.__desk test bridge, canvas host, zine-host, dialogs
   │  ├─ Chrome.vue            pills, back pill, hint pill, toast
   │  ├─ InkDock.vue           drum toggles + drift slider
   │  ├─ DossierDialog.vue     Edition Dossier <dialog> with live proof canvas + prev/next
   │  ├─ PriceListDialog.vue   printable Edition Price List <dialog> (window.print + @media print)
   │  ├─ PressPanel.vue        Press Specs, Papers & Process accordion
   │  ├─ ZineSpread.vue        Zines / Exhibitions / Stockists spread overlay
   │  ├─ OrderPanel.vue        Commissions / Wholesale / Print shop + validated LV-26-#### slip + receipt
   │  └─ FallbackPortfolio.vue WebGL-off page: 6 plates painted in Canvas 2D, all content, price dialog
   └─ styles/
      ├─ fonts.css             inlined @font-face data URIs (Bricolage Grotesque, Instrument Sans, Commit Mono)
      ├─ tokens.css            palette, type, radii, shadows, easings
      ├─ app.css               reset, stage, neon vignette, zine-host, sr-only, reduced-motion block
      ├─ chrome.css            pills, back/hint/toast, ink dock, transitions, short-landscape & narrow-phone rules
      ├─ panels.css            press panel, order docket, forms, receipt, zine spread, responsive bottom sheets
      ├─ dialogs.css           dossier + price dialogs, @media print (only the price sheet prints)
      └─ fallback.css          WebGL-off page
```

**Build & test hooks**

- `window.__desk` — `get()` (debug snapshot: view, light, lightT, plateIndex, layers, misreg, hover, overlayReady,
  zineT, coverT, flip, settled, frames, calls, tris, textures, buildMs, paintCount, ctxLost/ctxRestored),
  `print()`, `tab(i)`, `drum(i)`, `inkSwitch()`, `press()`, `zines()`, `order()`, `printBox()`, `openDossier(i)`,
  `closeDossier()`, `openPrice()`, `go(view)`, `back()`, `toggleLight()`, `setPlate(i)`, `stepPlate(d)`,
  `toggleLayer(i)`, `setLayer(k,on)`, `setMisreg(v)`, and `stage` (the DeskStage instance).
- Data attributes: `data-ready` on `.desk-app`; `data-shortcut`, `data-light-toggle`, `data-light`, `data-back`,
  `data-hint`, `data-toast`, `data-ink-dock`, `data-drum-toggle`, `data-misreg`, `data-misreg-out`,
  `data-dossier-dialog`, `#sheet-title`, `data-sheet-close`, `data-sheet-prev`, `data-sheet-next`,
  `data-price-dialog`, `data-price-print`, `data-price-close`, `data-panel="press|order"`, `data-panel-close`,
  `data-acc`, `#acc-body-<key>`, `data-tab`, `data-panel-body`, `data-open-price`, `data-ctab`, `data-cpane`,
  `data-order-form`, `#f-name/#f-email/#f-topic/#f-budget/#f-message`, `data-err`, `data-submit`, `data-receipt`,
  `data-receipt-id`, `data-mailto`, `data-copy-email`, `data-copy-slip`, `data-write-another`, `data-fallback`,
  `data-fb-copy`, `data-fb-price`, `[data-spread]`, `.zine-host`.

**Local dev / build** (Node 20):

```sh
export PATH="/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH"
cd templates/desk-riso-leo-vue
npx vite build          # → dist/ (index.html + 1 CSS + 1 JS, all text, no binaries)
npx vite preview --port 4700
```

---

## 7. Craft, accessibility & motion rules

- **All `:hover` rules live inside `@media (hover: hover)`** (21 hover rules, 0 outside).
- **No `ease-in`**, no `scale(0)` opens; every button has `:active` press feedback (`scale(0.95–0.96)`; 17 active
  scale rules) and `-webkit-tap-highlight-color: transparent`.
- **≥ 44 × 44 px targets** on every chrome pill (5), ink-dock drum button (3) and the drift slider (also 44 px),
  back pill, close buttons, tabs, accordion buttons, form fields and submit; short-landscape keeps 44 px pills.
- **`overscroll-behavior: contain`** on dialogs, sheet/price scroll areas, panels, panel scroll, receipt and the
  spread body; `html`/`body` also contain. `viewport-fit=cover` + `env(safe-area-inset-*)` for phones.
- **Keyboard**: Tab reaches every control with `:focus-visible` outlines; on the desk ←/→ step plates, **I** toggles
  blacklight, **Esc** closes dialogs (native `<dialog>` cancel) and leaves sub-views; inside the dossier ←/→ step
  plates; the drift slider responds to arrows/Page/Home/End. Accordion buttons expose `aria-expanded` and
  `aria-controls`; closed bodies are `inert`.
- **Reduced motion** (`prefers-reduced-motion: reduce`): every spring snaps (`snapAll()`), the scanner sheen is
  hidden, ambient drift is 0 → two idle frames are **pixel-identical (changedFrac 0.00000)**; dialogs/tabs appear
  without transitions.
- **WebGL-off fallback**: if a WebGL context cannot be created (or the renderer throws), `App.vue` swaps to
  `FallbackPortfolio` — a riso-printed reading page with the same identity, all 6 plates painted in Canvas 2D,
  all press / zines / exhibitions / stockists / commissions / price content, working Copy email and Edition Price
  List dialog. No 3D, no blank screen.
- **Context loss**: `webglcontextlost` is preventDefault-ed, the draw call is skipped while lost, materials are
  flagged for re-upload on `webglcontextrestored` (never left blank).
- **CLS**: the ink dock and zine overlay are `visibility: hidden` until positioned once, so nothing jumps on load
  (measured clean-load CLS 0–0.0002).
- **Overflow**: `0px` horizontal overflow on all profiles and on both fallback breakpoints (390 & 1440).

---

## 8. Verification (run 2026-12-27)

Harness lives in `/workspace/desk-riso-verify/` (`verify.mjs`, `fallback.mjs`, `live-shots.mjs`, `deploy.py`,
`live-probe*.mjs`). Playwright Chromium, software GL, `CFG_FILTER=<profile> PHASES=A,B,CD ./run.sh verify.mjs`
(`URL=… TAG=live` against the live host, which also clears the CodeSandbox preview notice and ignores CodeSandbox
shell noise; host-origin page errors are ignored only when their stack is not in our bundle).

**Local dist (`http://127.0.0.1:4700/`) — 304 / 304 checks passed**

| Profile | Checks | print flip Δpx | drum toggle Δpx | drift slider Δpx | blacklight Δpx / meanAbs | ambient Δpx | CLS |
|---|---|---|---|---|---|---|---|
| desktop 1440×900 | 77 / 77 | 0.504 | 0.296 | 0.318 | 0.447 / 39.4 | 0.0144 | 0.0000 |
| mobile 390×844 (touch) | 75 / 75 | 0.486 | 0.096 | 0.348 | 0.369 / 35.8 | 0.0114 | 0.0000 |
| landscape 844×390 (touch) | 75 / 75 | 0.458 | 0.096 | 0.340 | 0.451 / 40.6 | 0.0097 | 0.0000 |
| reduced-motion 1440×900 | 77 / 77 | 0.429 | 0.065 | 0.312 | 0.446 / 39.4 | **0.0000 (static)** | 0.0000 |

**Live `https://6sdhxf.csb.app/` (byte-identical to `dist/`, md5 match) — 304 / 304 checks passed**

| Profile | Checks | print flip Δpx | drum toggle Δpx | drift slider Δpx | blacklight Δpx / meanAbs | ambient Δpx | CLS |
|---|---|---|---|---|---|---|---|
| desktop 1440×900 | 77 / 77 | 0.502 | 0.308 | 0.315 | 0.448 / 39.4 | 0.0075 | 0.0002 |
| mobile 390×844 (touch) | 75 / 75 | 0.483 | 0.210 | 0.352 | 0.369 / 35.6 | 0.0083 | 0.0000 |
| landscape 844×390 (touch) | 75 / 75 | 0.468 | 0.091 | 0.344 | 0.450 / 39.9 | 0.0092 | 0.0000 |
| reduced-motion 1440×900 | 77 / 77 | 0.429 | 0.065 | 0.312 | 0.446 / 39.3 | **0.0000 (static)** | 0.0002 |

Per-check coverage (every profile): title/meta/og/theme, 3 self-hosted fonts loaded, 0 external requests,
0 failed requests, 0 console/page errors (excluding CodeSandbox shell noise on live), hero pixel stats
(1,898–3,351 quantised colours, 14–16% bright paper), ambient subtle-motion window (0.02%–8%) or reduced static
frame, 6 tab targets + print in viewport, hover-preview (mouse), real click on tab → toast "Plate 02 — The
Lighthouse Radio", wheel over lightbox, ←/→ keys, plate flip pixel diff, pink drum toggle off/on + `aria-pressed`
+ toast, drift slider (End, ←, ← → 9 = "3.2 mm / 3.15 mm"), Ink pill + 3D switch blacklight toggle with
channel-bias check (day RGB 60/62/66 → neon 24/18/39: B>G, R>G, darker frame), Edition Dossier dialog (title,
three layer rows, 160 gsm, 110 copies, saddle-stitched, story quote, painted canvas ≥ 90 colour buckets / 25%
colour pixels, overscroll contain, 44 px close, Next wrap, → key, Prev, Esc), Press panel (copy, accordion single-open,
Inks hex facts, Registration & drift), zine spread (overlay inside viewport, 6 zines, 6 exhibitions, 6 stockists),
Edition Price List from both spread and order panel (11 rows, overscroll contain, 44 px Print, `window.print()`
called once and dialog stays open, Esc/× close), order slip (3 tabs, Copy email clipboard + toast, empty submit →
4 inline errors + `aria-invalid`, valid submit → `LV-26-####`, receipt summary, mailto subject/body decode, copy
slip, write another), chrome targets ≥ 44×44 (9 checked), five pills on one line, CSSOM audit (hover 21/0 out,
ease-in 0, scale(0) 0, active 0.9x 17, tap-highlight, overscroll 8, reduced block), keyboard focus ring, CLS < 0.02,
0 px overflow, WebGL context never lost unrecovered.

**WebGL-off fallback — local & live: `ok: true`** (`fallback-local.json`, `fallback-live.json`): h1 "Leo Vance",
6 plate cards, 6 canvases all painted in Canvas 2D, 4 sections, 26 press facts, 18 list items, 11 price rows,
Copy email → clipboard notice, Edition Price List dialog opens (title "Edition Price List — 2027"),
0 px overflow at 1440 and 390, 0 errors.

**Build size:** `index-DZjhlIn3.js` 751,012 B (gzip 211,555 B) · `style-DBNCssFp.css` 246,570 B (gzip 161,611 B) ·
`index.html` 1,828 B · `sandbox.config.json` 21 B — 4 text files, 999 KB, no binaries.

**Screenshots saved (live, badge hidden for the capture):** `downloads/desk-riso-live.png` (desk hero 1440×900),
`downloads/desk-riso-prints.png` (Edition Dossier proof for plate 01), `downloads/desk-riso-sheet.png`
(Edition Price List sheet), `downloads/desk-riso-mobile.png` (desk hero 390×844).

---

## 9. Search keywords, aliases & typo tolerance

Use these when searching the template library or the website search (typos included on purpose).

**Profession / subject:** risograph artist, riso printmaker, risograph printmaker, comic illustrator, comic
artist, indie comic artist, zine maker, zine artist, printmaker, screenprint-inspired riso, small press, print
studio, print shop, art studio desk, illustrator portfolio, comic portfolio, zine portfolio, artist studio,
graphic novelist, cartoonist, editorial illustrator, print shop order slip, commission desk, wholesale zine
bundle, edition price list, riso drum, ink drum, fluorescent pink ink, federal blue ink, sunflower yellow,
kelly green, misregistration, registration drift, halftone dots, duplicator, stencil duplicator, lightbox,
registration lightbox, blacklight proof, neon proof, glow in the dark art, print proof, edition dossier.

**Series / template:** template 174, template #174, #174, desk 10, desk #10, desk #10 of 10, 10-desk interactive
3D series, 10 desk series, interactive 3D desk, top-down desk, studio desk portfolio, vue 3 desk, vue desk
template, three.js desk, vue + three.js portfolio, vite vue template, 3D portfolio template, desk-riso-leo-vue,
Leo Vance, Vance Press, Lines & Lights, Night Bus Line 4, The Lighthouse Radio, Cat on the Fire Escape,
Six-Forty Coffee, Crows on the Overpass, Harbor Ferry 6:15.

**Typos & misspellings:** risograf, riso graph, risographi, rosograph, resograph, riso print maker, riso
printmaker, riso printing, rizo, rysograph, comic ilustrator, comic illustrater, comic illustrater desk, comics
illustrator, illistrator, ilustrator, illustrartor, zine makerr, zinemaker, printmaker desk, print maker,
portfolo, portofolio, portfoli, prtfolio, templete, templat, tempate, templete 174, desk 10 fianle, finale desk,
interativ, interactve, 3d deskk, three js desk, threejs r170, vue 3.5, vu3, vite 5.4, blacklite, black light
toggle, mis-registration, misregistration slider, overprint, misprint, riso ink, fluro pink, flourescent pink,
fluoroscent pink, fedral blue, sunflour yellow, kelly gren, uncoated paper stock, halfton, halftone, light box.

**What it is / is not:** original fictional persona and studio; no brand names copied; props are procedural canvas
textures — no photos, no external assets, no GLB/FBX; fonts embedded (no Google Fonts at runtime);
not a rebuilt page shell (the deliverable is one standalone template build); does not edit `effects-shelf/` or
`component-packs/`.

---

## 10. Changelog

- **2026-12-27 — v1.0.0 (final)** — Desk #10 of 10 finale built, deployed and verified (sandbox `6sdhxf`).
  Initial build: procedural riso painter for 6 plates × 3 ink drums, lightbox stack with tabs/hover/wheel/keys,
  ink dock (drums + drift slider), daylight/blacklight proofing, Edition Dossier dialog, Press accordion panel,
  zine rack with hinged cover + spread overlay (Zines / Exhibitions / Stockists), order slip panel with validated
  `LV-26-####` receipt + mailto + copy, printable Edition Price List dialog, WebGL-off fallback page, self-hosted
  fonts, 304/304 checks local & live across 4 profiles.
- Sandbox lineage: `zphsd8` (first deploy, before the WebGL context-loss render guard and dock-placement CLS fix)
  → **`6sdhxf`** (final, verified).

*Template #174 · desk-riso-leo-vue · Vue 3.5 · Vite 5.4 · Three.js r170 · lucide-vue-next. All names, studios,
prices, zines and artworks are original fiction created for this template.*
