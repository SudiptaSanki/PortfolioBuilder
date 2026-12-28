# Solenne Atelier — Cyan & Deep Navy Glasswork Studio (v2) · Stepped 3-Column Staircase Hero + 4-Plane Real-Photo 3D Portfolio (React 18 + Vite 5.4)

A lean, visual-first redesign of the early-December **Solenne Atelier** template. A full-bleed,
four-plane real-photo 3D stage built around a **stepped three-column diagonal staircase** — three
tall glassmaking photographs descending left to right like treads (`#040B14` Deep Abyssal Navy +
`#06B6D4` Electric Cyan + `#E0F2FE` Ice Mist + `#94A3B8` Slate Pearl) — with a transparent `rembg`
cut-out of a blown-glass sculpture floating at the nearest Z-depth, oversized Michroma display type,
**six** crisp visual-first glasswork plates, one native `<dialog>` inspection sheet, and a two-line
studio footer. No spec walls, no card clutter, no extra pages.

Every photograph is real, licence-free Pexels photography pinned with `&fm=jpg`; every name, piece,
caption and line of copy is original. The old `templates/solenne-atelier/` folder was **not touched**.

> **Tagline:** Vessels, crystal and architectural glass, blown by hand in cyan light.
> **Primary search phrase:** `Solenne Atelier Cyan Deep Navy glasswork studio portfolio template v2`.

| | |
|---|---|
| **Live preview** | **https://cwjlrw.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/cwjlrw |
| **Sandbox ID** | `cwjlrw` — create-only static sandbox, 4 files / 454,142 chars (fonts are WOFF2 data URIs in CSS, the cut-out is a WebP data URI in JS, photos are remote Pexels `&fm=jpg` URLs) |
| **Stack** | React 18.3.1 · React DOM 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7 · plain CSS (4 stylesheets → 1 bundled file) · zero runtime dependencies beyond React |
| **Source folder** | `templates/solenne-atelier-v2/` |
| **Supersedes** | `templates/solenne-atelier/` (old site left untouched, 2026-11-30) — this is a fresh folder, not an edit |
| **Pages** | Single lean page — stepped staircase hero → Six pieces (6 plates) → 2-line footer · native `<dialog>` piece inspection |
| **Build** | `npm install && npm run build` → `dist/` (3 files: `index.html` + `assets/index-CF4HgInl.js` + `assets/style-stnv-YN1.css`) |
| **Verification harness** | `solenne-v2-verify/` — `verify.mjs` (Playwright matrix), `runvp.sh`, `deploy.py`, `serve.mjs`, `liveshot.mjs`, `delta.mjs`, `shot1.mjs` |
| **Verification** | **Live** `https://cwjlrw.csb.app/`: desktop 39/39 · mobile 39/39 · landscape 39/39 · reduced-motion 37/37 — 0 failures, 0 app console errors, 0px overflow, Zero-CLS (max 0.0016) on all four viewports |
| **Screenshots** | `downloads/solenne-atelier-v2-live.png` (live 1440×900 hero, pointer engaged) · `downloads/solenne-atelier-v2-plates.png` (live Six pieces plates, plate 01 in hover tilt) |
| **Archive** | No `.zip` produced for this build (per brief) |

---

## 1 · What was built

**Solenne Atelier** is a fictional glasswork studio working between Biot and Marseille (est. 2014) on
hand-blown vessels, cut crystal, cast sculpture and architectural glass. Version 2 strips the persona
down to one continuous visual sequence:

| # | Layer | What the visitor sees / does |
|---|---|---|
| 1 | **Fixed minimal header** | Prism-droplet mark + `SOLENNE ATELIER ®` wordmark (returns to top), live `BIOT HH:MM CET` clock (Europe/Paris, updates every 20 s), `WORK` anchor and `EMAIL` mailto. Gains a solid navy plate once the page leaves the hero. |
| 2 | **Hero · stepped 3-column staircase (4 planes)** | Full-viewport stage. **L1** real furnace-gather photograph at full bleed; **L2** three tall photo columns — `01 · Gather 1180 °C`, `02 · Shape Biot bench`, `03 · Flame Torch work` — stepped downward left → right like a staircase, each with a cyan top tread line and ghost numeral; **L3** oversized `SOLENNE` / `ATELIER` Michroma display type + one-line lede; **L4** transparent `rembg` cut-out of a blue blown-glass sculpture at the nearest depth. Pointer movement tilts the stage and slides each plane at its own depth; a quiet ambient drift keeps the stage alive on touch. |
| 3 | **Six pieces** | An asymmetric 12-column editorial grid of **six** glasswork plates — Tide Decanter, Prism No. 4, Frozen Tide, Sillage Set, Nuit Service, Lumen Wall. Hover tilts the plate frame in 3D, lifts the cool grade to full colour, scales the photograph and fills the arrow badge cyan. |
| 4 | **Native `<dialog>` inspection sheet** | Clicking a plate opens a real `<dialog>` via `showModal()`: large Pexels photograph, caption counter, title, one-line brief + one-line note, 2×2 meta grid (Technique / Edition / Year / Size), three thumbnails that swap the main photograph, and Prev/Next neighbours. Closes with ✕, Escape, backdrop click, `←` `→` stepping and wraps around. |
| 5 | **Two-line studio footer** | `© 2026 Solenne Atelier — Glasswork Studio, Biot · Marseille` / `bonjour@solenne-atelier.fr · Instagram · Behance`. Exactly two lines of copy. |

There is **no** about wall, no stats strip, no calculator, no FAQ, no 12-card grid and no extra pages —
the lean, visual-first standard for this redesign wave. No element from the old `templates/solenne-atelier/`
was modified, imported or copied.

---

## 2 · Design system

### 2.1 Palette — Cyan & Deep Navy 60-30-10 (zero warm cream / bone / terracotta)

| Role | Token | Hex / value | Share | Use |
|---|---|---|---|---|
| Ground | `--navy` | `#040B14` | 60 % | Page, hero base, footer, dialog ground |
| Elevated ground | `--navy-2` / `--navy-3` | `#071320` / `#0B1B2C` | — | Plate media base, stair columns, dialog panels, meta cells |
| Deep cyan | `--cyan-deep` | `#0891B2` | — | Pressed / deep states, scrollbar accent |
| Primary accent | `--cyan` | `#06B6D4` | 10 % | Stair tread lines, kickers, indices, focus rings, hover badge, glow, selection, arrows |
| Ink | `--ice` | `#E0F2FE` | 10 % | Display type, headings, body emphasis, hairlines (`rgba(224,242,254,.08–.20)`) |
| Secondary ink | `--pearl` | `#94A3B8` | — | Bar labels, vertical side note, quiet microcopy |

No warm cream, bone, espresso, sand or terracotta value exists anywhere in the CSS, the cut-out grade
or the copy (`grep -rniE "cream|bone|terracotta|espresso|alabaster" src` → 0 hits). Photographs are real
frames; the hero columns carry a cool grade (`saturate(.66) brightness(.66)`) and a navy + cyan shade at
rest, and each plate carries a subtle cool wash (`saturate(.72) brightness(.82)`) that lifts toward full
colour on hover or focus.

### 2.2 Typography — self-hosted WOFF2, zero CDN

`src/fonts.css` (96,449 bytes before build) inlines **3 faces / 3 `@font-face` rules** as base64 WOFF2
data URIs (latin subsets, `font-display: block` so no fallback flash and near-zero CLS). There is no
Google Fonts `<link>`, no `@import`, no preconnect and no third-party font request — verified in
Playwright by intercepting every request (`fontRequests: 0` on the live app).

| Family | Weights | Raw WOFF2 bytes | Licence | Role |
|---|---|---|---|---|
| **Michroma** | 400 | 17,908 B | Vernon Adams — SIL OFL 1.1 | `SOLENNE` / `ATELIER` hero display, `Six pieces.` heading, plate names, dialog title, wordmark, stair numerals |
| **Space Grotesk** | 300–700 (variable) | 22,288 B | Florian Karsten — SIL OFL 1.1 | Hero lede, bar values, dialog brief/note/meta, footer |
| **JetBrains Mono** | 400–700 (variable) | 31,432 B | JetBrains — SIL OFL 1.1 | Kickers, clock, plate indices, stair labels, meta lines, buttons, microcopy |

Glyph coverage was checked with `fontTools`: all three faces are latin subsets and none carries `→` or
`↗`, so every arrow in the interface is an inline SVG, never a glyph in those faces. `·`, `—`, `°`,
`×`, `©` and the curly quotes used in copy are present.

### 2.3 Spacing, radii, motion

- `--pad-x: clamp(18px, 3.4vw, 56px)` page gutter; content max-width 1560 px in the work section.
- Plate/dialog radii stay tight (3–4 px cards, 16 px sheet); buttons and badges are pills (999 px).
- `--ease: cubic-bezier(0.22, 0.78, 0.2, 1)` for lifts and slides; `--ease-io: cubic-bezier(0.76, 0, 0.24, 1)` reserved.
- Hero depth amplitudes: L1 −14 px, L2 +22 px, L3 +40 px, L4 +58 px per unit of `--px` (pointer −0.5…+0.5),
  with vertical factors −9 / +13 / +20 / +28 px and a scroll term (`--sy` 0…1) that adds parallax travel.

---

## 3 · Hero architecture — stepped 3-column diagonal staircase on 4 depth planes

The hero is deliberately **not** a two-column left-text / right-image split. It is a full-bleed
diagonal staircase of three real photographs spanning the entire viewport width, with the display
type and the glass sculpture layered over it in front:

```
L1  z=1   inset -4%   Pexels #29893062 — glowing gather at the furnace, full-bleed
L2  z=3   inset 0     .stair → three equal columns (flex 1) stepping down 0 / 4.2vh / 8.4vh
L3  z=5   inset 0     SOLENNE (solid Ice Mist) / ATELIER (outline) + kicker + lede
L4  z=7   inset 0     rembg cut-out of Pexels #4258560 (760→680 px wide) bottom-right
bar z=9   bottom 0    Portfolio · Material · Studio · "Selected work →"
```

**Staircase geometry** (`hero.css`)

| Viewport | Column height | Step 01→02→03 | Measured step deltas | Top tread line |
|---|---|---|---|---|
| 1440×900 | `56vh` = 504 px | `0 / 4.2vh / 8.4vh` | 37.8 px · 37.8 px | 2 px Electric Cyan |
| 390×844  | `45vh` = 380 px | `0 / 3.4vh / 6.8vh` | 28.7 px · 28.7 px | 2 px Electric Cyan |
| 844×390  | `62vh` = 242 px | `0 / 12px / 24px`  | 12.0 px · 12.0 px | 2 px Electric Cyan |

Each column (`[data-testid="stair-col-0..2"]`) holds a Pexels photograph with `object-fit: cover`, a
navy/cyan shade gradient, a bottom-right mono label (`01 · GATHER / 1180 °C`, `02 · SHAPE / BIOT BENCH`,
`03 · FLAME / TORCH WORK`) and a large bottom-left Michroma numeral. The columns intersect the display
type and the cut-out at three separate depths, so the composition reads as a physical stair rather than
a row of cards.

**Cut-out pipeline & transparency audit**

- Source: Pexels **#4258560** — *Abstract Glass Sculpture*, a blue/teal blown-glass sculpture with ten
  pointed fins on a pale studio background (Antonio Friedemann, Pexels licence).
- Mask: `rembg` **isnet-general-use** (`U2NET_HOME=/workspace/.rembg/models`), 929×1291 PNG after bbox
  trim; shipped as **680×946 WebP q82 with alpha**, 126,174 bytes, inlined as a data URI
  (`src/data/cutout.js`, 168,638 bytes) so the static CodeSandbox deploy stays text-only.
- **Inner negative space check** (`solenne-v2-verify/cut-audit.json`, reproducible via
  `solenne-v2-work/cut_audit.py`): 41.04 % of the frame is fully transparent; **2,837 px (0.441 %)** are
  *enclosed* transparent holes unreachable from the image border (the narrow gaps between the glass
  fins) — i.e. the negative space inside the silhouette is genuine alpha, not painted-over pale
  background. 56.56 % is opaque. Composited over `#040B14` and over `#FF00C8` magenta at 1:1, no matte
  fringe or grey pocket remains inside the gaps.
- Placement: bottom-right over the third tread and the `ATELIER` outline (`clamp(180px, 25vw, 372px)`
  wide, bottom `clamp(66px, 8.4vh, 92px)`); a soft radial cyan glow sits behind it. Its orange/yellow
  inner ribbon is the one warm note in the palette, kept because it is the real glass.

**Motion**

- Pointer over the stage writes smoothed `--px` / `--py` (−0.5…+0.5) and `--sy` (scroll 0…1) on the
  stage; every plane consumes them in its own `translate3d(...)` so the four planes parallax at
  different amplitudes (**Hover-Delta**, see §8).
- Idle drift: when the pointer is absent (touch devices, or after `pointerleave`), a slow sin/cos drift
  (±0.15 / ±0.09) keeps the scene alive.
- The rAF loop compares each new value with the last written value and skips the style write when the
  change is below 0.001, so the stage settles cleanly once the pointer stops and stays cheap; an
  `IntersectionObserver` pauses updates while the hero is scrolled out of view.
- `prefers-reduced-motion: reduce`: the loop never starts, `--px/--py/--sy` are pinned to `0`, all plane
  transforms are `none`, plate tilt is disabled (hover only lifts/zooms via CSS, transitions cut to
  0.001 ms globally), and `scroll-behavior` is `auto`.

---

## 4 · Selected work — six visual-first glasswork plates

Grid: 12 columns, editorial spacing, explicit per-plate placement and margins so the six plates form
an asymmetric rhythm (not a uniform card grid):

| Plate | Title | Programme | Place | Year | Size · Edition | Desktop placement | Cover photo |
|---|---|---|---|---|---|---|---|
| 01 | **Tide Decanter** | Hand-blown vessel | Biot | 2025 | 34 cm · Series of 12 | cols 1–5, 4:5 tall | Pexels #2956956 |
| 02 | **Prism No. 4** | Cut crystal | Marseille | 2024 | 22 cm · Edition of 8 | cols 7–12, 1:1, offset +4.5vw | Pexels #4258556 |
| 03 | **Frozen Tide** | Cast sculpture | Marseille | 2024 | 61 cm · Unique | cols 1–4, 3:4 | Pexels #31197303 |
| 04 | **Sillage Set** | Glassware series | Lyon | 2023 | 5 vessels · Edition of 20 | cols 5–8, 3:4, offset +3.8vw | Pexels #8903328 |
| 05 | **Nuit Service** | Hand-cut stemware | Paris | 2023 | 6 pieces · Edition of 24 | cols 9–12, 4:3, offset +10.5vw | Pexels #8425182 |
| 06 | **Lumen Wall** | Architectural glass | Lille | 2022 | 36 m² · Commission | cols 3–10, 21:9 panorama | Pexels #20856379 |

Responsive rhythm: ≤1024 px → a 2-column stair echo (plates 02 and 04 pushed down 18 %, 05 and 06 span
both columns); ≤600 px → a single column (tall plates 4:5, wide plates 4:3, Lumen Wall 16:9).

Each plate is a single `<button>` containing only phrasing content (`<span>` wrappers):

- media → `<img>` (lazy, `decoding="async"`, explicit dimensions) + cool wash + index chip + cyan arrow badge;
- caption → cyan hairline (grows 34 → 74 px on hover), Michroma uppercase title, mono meta line;
- hover / focus → frame lifts 8 px with a pointer-driven 3D tilt (`rotateX ±7°`, `rotateY ±9°` from
  dataset `rx`/`ry`), border turns cyan, shadow glows, photo scales 1.055 and returns to full colour;
  tilt resets on `pointerleave` / `blur`; disabled under reduced motion and for touch pointers.
- `:focus-visible` shows a 2 px cyan outline around the whole plate; `aria-haspopup="dialog"` and a
  descriptive `aria-label` open the inspection sheet.

---

## 5 · Native `<dialog>` inspection sheet

`ProjectDialog.jsx` renders one native `<dialog class="sheet">`; `showModal()` gives focus trapping and
Escape-to-close for free (no animation on the open frame — a flat radial backdrop dim keeps it reliable
in software compositors).

- **Header**: `01 / 06` counter, crumb (`Hand-blown vessel · Biot · 2025`), round ✕ close.
- **Figure**: large Pexels photograph at w=1300 (`&fm=jpg`), caption `01 / 03 · <photo caption>`.
- **Side**: Michroma title, one-line brief, one-line making note, 2×2 meta grid
  (Technique / Edition / Year / Size), three 4:3 thumbnails (`aria-pressed`, active cyan ring, swaps the
  main image and resets nothing else).
- **Footer**: Prev / Next chrome buttons naming the neighbouring piece, with a `SOLENNE ATELIER — GLASSWORK`
  centre label; wrap-around at both ends.
- **Keys**: `←` / `→` step pieces, `Escape` closes natively, `Tab` stays inside the dialog. Backdrop click
  closes on desktop/tablet. On close, page scroll unlocks and focus returns to the plate last viewed
  (`[data-testid="plate-N"]`).
- **Responsive**: ≤900 px stacks photograph over details and scrolls inside the sheet; ≤620 px becomes a
  full-screen sheet (`100vw × 100dvh`); short landscape (≤520 px high) switches to a compact two-column
  sheet with the making note and caption hidden and the meta grid on one row.

Photo sets per piece (all Pexels, all `&fm=jpg`):

| # | Photo 1 (cover) | Photo 2 | Photo 3 |
|---|---|---|---|
| 01 Tide Decanter | #2956956 | #6715989 | #10556861 |
| 02 Prism No. 4 | #4258556 | #41089790 | #4258560 (cut-out source) |
| 03 Frozen Tide | #31197303 | #40133375 | #40118619 |
| 04 Sillage Set | #8903328 | #8287246 | #6387840 |
| 05 Nuit Service | #8425182 | #41304300 | #30539346 |
| 06 Lumen Wall | #20856379 | #68724 | #29893060 |

Hero photographs: background #29893062; stair columns #38037227, #36428390, #7519897.

---

## 6 · File map

```
templates/solenne-atelier-v2/
├─ index.html                  meta, theme-color #040B14, inline SVG favicon (prism mark)
├─ package.json                React 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7
├─ vite.config.js              base './', single CSS bundle, es2019 target
├─ sandbox.config.json         {"template":"static"}
├─ README.md                   this file
└─ src/
   ├─ main.jsx                 fonts.css + 4 stylesheets + App
   ├─ App.jsx                  reduced-motion hook, active plate index, dialog open/step/close, skip link
   ├─ fonts.css                3 self-hosted @font-face data URIs (Michroma, Space Grotesk, JetBrains Mono)
   ├─ hooks/useReducedMotion.js live matchMedia listener
   ├─ data/projects.js         STUDIO, HERO, PROJECTS (6 pieces × 3 photos) + photo() URL builder
   ├─ data/cutout.js           HERO_CUTOUT WebP data URI + 680×946 dimensions
   ├─ components/
   │  ├─ SiteHeader.jsx        brand, Europe/Paris clock, WORK / EMAIL, solid-on-scroll
   │  ├─ HeroStage.jsx         L1–L4 planes, rAF parallax with settle + IntersectionObserver
   │  ├─ WorkGrid.jsx          Six pieces heading + 6 Plate buttons with pointer tilt
   │  ├─ ProjectDialog.jsx     native <dialog> sheet, thumbs, arrows, prev/next, scroll lock
   │  └─ StudioFooter.jsx      exactly two lines
   └─ styles/
      ├─ base.css              tokens, reset, header, footer, reduced-motion kill-switch
      ├─ hero.css              staircase, planes, cut-out, bar, phone + short-landscape rules
      ├─ work.css              six-plate editorial grid, hover/focus states, tablet/phone grid
      └─ dialog.css            native dialog sheet, tablet / phone / landscape layouts
```

Source totals: 13 JS/JSX/CSS files, 2,488 lines (excluding `fonts.css`, `cutout.js`, `README.md`).
Build output `dist/`: `index.html` 1,418 B · `assets/style-stnv-YN1.css` 121,556 B · `assets/index-CF4HgInl.js` 331,193 B.

---

## 7 · Photography — 22 unique real Pexels photographs

Every URL follows `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w={w}&fm=jpg`.
All **28** URL/width pairs used by the app (22 unique IDs) were requested and returned HTTP 200 with an
`image/*` content type (`solenne-v2-verify/pexels-check.json`: 28 ok / 0 bad). In Playwright on the
live site, all 10 on-page images and the 4 dialog images checked reported `complete && naturalWidth > 0`.

| ID | Used as | Width(s) | Photographer (Pexels) |
|---|---|---|---|
| 29893062 | Hero L1 furnace gather | 2200 | Magda Ehlers |
| 38037227 | Stair 01 · Gather | 760 | mekrem |
| 36428390 | Stair 02 · Shape | 760 | Alina Komarevska |
| 7519897 | Stair 03 · Flame | 760 | cottonbro studio |
| 2956956 | Cover 01 Tide Decanter | 1100, 1300, 360 | Anna Urlapova |
| 6715989 | 01 photo 2 | 1300, 360 | Pavel Danilyuk |
| 10556861 | 01 photo 3 | 1300, 360 | Arturo A |
| 4258556 | Cover 02 Prism No. 4 | 1100, 1300, 360 | Antonio Friedemann |
| 41089790 | 02 photo 2 | 1300, 360 | Onur Kaya |
| 4258560 | 02 photo 3 · **rembg cut-out source** | 1300, 360 | Antonio Friedemann |
| 31197303 | Cover 03 Frozen Tide | 1100, 1300, 360 | james Pervis |
| 40133375 | 03 photo 2 | 1300, 360 | Marie Gaebel |
| 40118619 | 03 photo 3 | 1300, 360 | Marie Gaebel |
| 8903328 | Cover 04 Sillage Set | 1100, 1300, 360 | RDNE Stock project |
| 8287246 | 04 photo 2 | 1300, 360 | Ron Lach |
| 6387840 | 04 photo 3 | 1300, 360 | Jill Burrow |
| 8425182 | Cover 05 Nuit Service | 1100, 1300, 360 | Ron Lach |
| 41304300 | 05 photo 2 | 1300, 360 | Valentin Ivantsov |
| 30539346 | 05 photo 3 | 1300, 360 | Letícia Alvares |
| 20856379 | Cover 06 Lumen Wall | 1100, 1300, 360 | Robert Clark |
| 68724 | 06 photo 2 | 1300, 360 | Noah Wilke |
| 29893060 | 06 photo 3 | 1300, 360 | Magda Ehlers |

Pexels licence: free for commercial use, no attribution required; credits listed as good practice.
Pexels can serve AVIF to Chrome and large AVIF frames can report `naturalWidth` yet fail to paint in
headless Chromium — every URL here is pinned with `&fm=jpg`.

---

## 8 · Verification — live Playwright matrix

Harness: `/workspace/solenne-v2-verify/` (`runvp.sh <vp>` → `run.sh verify.mjs`, `URL` env points at the
live sandbox; `deploy.py`; `liveshot.mjs`; `delta.mjs`).

### 8.1 Matrix — all runs against **https://cwjlrw.csb.app/**

| Run | Viewport | Checks passed | Failed | CLS | App console errors | Host noise filtered | Pexels images loaded | App font requests |
|---|---|---|---|---|---|---|---|---|
| `desktop` | 1440×900 | **39 / 39** | 0 | 0.00112 (1 entry) | 0 | 3 (csb.app phishing/400) | 10 / 10 | 0 |
| `mobile` | 390×844 | **39 / 39** | 0 | 0.00112 (1 entry) | 0 | 3 | 10 / 10 | 0 |
| `landscape` | 844×390 | **39 / 39** | 0 | 0.00157 (1 entry) | 0 | 3 | 10 / 10 | 0 |
| `reduced` | 1440×900 + `prefers-reduced-motion: reduce` | **37 / 37** | 0 | 0.00112 (1 entry) | 0 | 3 | 10 / 10 | 0 |

Machine-readable results: `solenne-v2-verify/verify-{desktop,mobile,landscape,reduced}.json`.
Local `dist/` runs (127.0.0.1:4403) gave the same pass counts with 0 host noise.

### 8.2 What the harness checks

- **Layout**: 0 px horizontal overflow at the hero, the work section and the page bottom on every viewport;
  the stage fills the viewport (`stageTop === 0`, height ≤ viewport); the title bounding box stays inside
  the viewport; the six plates render with real boxes.
- **Hero**: L1–L4 planes present; stage title reads `SOLENNE ATELIER` in Michroma at ≥167 px (desktop),
  49 px (mobile), 62 px (landscape); cut-out loaded as 680×946; full-bleed Pexels background ≥2000 px;
  three stair columns present and stepping downward diagonally (measured deltas 37.8 / 28.7 / 12 px with
  left edges strictly increasing).
- **Typography & network**: `document.fonts.status === 'loaded'` for all 3 families; body background
  `rgb(4, 11, 20)`; header brand/WORK/EMAIL/clock (`BIOT HH:MM CET`); zero Google Fonts / font CDN
  requests from the app (the CodeSandbox preview shell's own Inter request is excluded on `*.csb.app`
  only and is 0 on local runs).
- **Hover-Delta (4-plane depth)**: pointer moved to 14 % / 24 % then 84 % / 76 %; stage `--px` moves from
  −0.348 to +0.348 (`--py` −0.250 → +0.251); each plane's computed transform changes independently
  (`solenne-v2-verify/hover-delta.json`):

  | Plane | Lateral travel (txΔ) | Vertical travel (tyΔ) |
  |---|---|---|
  | L1 furnace photograph | 9.74 px | 4.51 px |
  | L2 stepped 3-column staircase | 15.31 px | 6.51 px |
  | L3 Michroma display type | 27.84 px | 10.01 px |
  | L4 rembg glass cut-out | 40.37 px | 14.02 px |

- **Plate hover**: plate 01 receives non-zero `data-rx` / `data-ry` tilt, frame transform changes, the
  photo scale rises above 1.01, and tilt resets to `0` on pointer leave. Under reduced motion the tilt
  stays `0`.
- **Dialog**: opens from plate 01 (title Tide Decanter, `01 / 06`), main photo + 3 thumbs loaded; thumb 2
  swaps the main photo and caption to `02 / 03`; Next → `02 Prism No. 4` with photo reset; ArrowRight →
  `03 Frozen Tide`; ArrowLeft ×2 → back to `01`; Prev wraps to `06 Lumen Wall`; ✕ closes and unlocks
  scroll; backdrop click closes (desktop/tablet); full-screen sheet on phone; Escape closes, unlocks
  scroll and restores focus to `plate-0`; 0 px overflow after close.
- **Footer**: exactly two child lines, both visible, both within 8–120 characters.
- **Reduced motion**: `data-reduced="1"` on app and stage, `--px/--py` pinned to `0` after pointer
  movement, all four plane transforms `none`.
- **Zero-CLS**: `PerformanceObserver('layout-shift', buffered)` reports a single 0.0011–0.0016 entry per
  viewport (the initial post-CSS status change; threshold `< 0.02`). No image, font or plate shift —
  every image has explicit dimensions or an `aspect-ratio` box and fonts are inline data URIs.
- **Media**: every `img` complete with `naturalWidth > 0`; every Pexels URL carries `&fm=jpg`.

### 8.3 Additional audits

- **Cut-out inner transparency**: `solenne-v2-verify/cut-audit.json` — 2,837 enclosed transparent pixels
  (0.441 %), 41.04 % transparent overall, verified by flood-fill from the border and by dark/magenta
  composites (`solenne-v2-work/cut/4258560-isnet-general-use-dark.jpg`, `-mag.jpg`, `solenne-vessel-preview.jpg`).
- **Pexels URLs**: `solenne-v2-verify/pexels-check.json` — 28 / 28 requests HTTP 200 · `image/*` · 22
  unique IDs.
- **Delivery screenshots**: `downloads/solenne-atelier-v2-live.png` and
  `downloads/solenne-atelier-v2-plates.png`, captured by `liveshot.mjs` from the live sandbox URL at
  1440×900 (hero with pointer engaged; plates scrolled to Six pieces with plate 01 in hover tilt).
  `liveshot.mjs` freezes `requestAnimationFrame` for the still capture so the software raster completes
  every filtered layer before the screenshot.

### 8.4 Notes from the build

- **Headless raster quirk:** in this container's software-rendered headless Chromium, a rAF loop that
  re-writes CSS variables every frame prevented the filtered hero `<img>` layers from being flushed into
  screenshots (images reported loaded but captured dark). Fixes: (1) the stage only writes a style when a
  value actually changes by > 0.001 and snaps within 0.003, so it settles after pointer movement;
  (2) the cut-out's heavy `drop-shadow` filter was replaced by a radial glow; (3) screenshot scripts
  freeze rAF for the still. Real GPU browsers were never affected.
- **Container contention:** sibling builds saturated the pid/thread cgroup at times (`Cannot fork`,
  `pthread_create: Resource temporarily unavailable`); `runvp.sh` retries crash/launch failures up to
  5 times.
- **CodeSandbox host noise:** first visits to `*.csb.app` show the anti-phishing gate and emit 3
  host-origin console errors (`/phishing`, 400/403) plus an Inter webfont for the preview shell; all are
  filtered as host noise, app-origin errors are 0. The "Open Sandbox" overlay iframe is hidden in tests
  and screenshots.
- **Old sandbox:** the earlier deploy `5wksc9` (before the plate-caption contrast polish) remains live
  by CodeSandbox's create-only design and is superseded — share **`cwjlrw`** only.

---

## 9 · Deployment

- Static `dist/` uploaded to the CodeSandbox **Define API** (`https://codesandbox.io/api/v1/sandboxes/define?json=1`)
  with `sandbox.config.json = {"template":"static"}` and no `package.json` / `vite.config.js` (so the host
  serves it as plain static files).
- Payload: **4 files / 454,142 characters** — `index.html` (1,410), `assets/index-CF4HgInl.js` (331,154),
  `assets/style-stnv-YN1.css` (121,556), `sandbox.config.json` (22). Everything binary is inlined as a
  data URI (WOFF2 fonts in CSS, WebP cut-out in JS); photography streams from Pexels.
- Live: **https://cwjlrw.csb.app/** · editor: https://codesandbox.io/s/cwjlrw · deploy record:
  `solenne-v2-verify/deploy.json`.

---

## 10 · Run, build, deploy, remix

```bash
# 1 · local dev
cd templates/solenne-atelier-v2
npm install
npm run dev            # http://localhost:5173

# 2 · production build → dist/ (3 text files)
npm run build

# 3 · local verification (Playwright Chromium, serves dist/ on :4403)
cd /workspace/solenne-v2-verify
./runvp.sh desktop     # 1440×900
./runvp.sh mobile      # 390×844
./runvp.sh landscape   # 844×390
./runvp.sh reduced     # 1440×900 + prefers-reduced-motion

# 4 · deploy static dist to CodeSandbox Define API (text-only sandbox)
python3 /workspace/solenne-v2-verify/deploy.py

# 5 · live verification + screenshots
URL=https://<sandbox_id>.csb.app/ ./runvp.sh desktop
URL=https://<sandbox_id>.csb.app/ ./run.sh liveshot.mjs   # writes downloads/solenne-atelier-v2-*.png
```

**Remix guide — swap the studio without touching layout:**

1. **Palette:** edit the 12 variables at the top of `src/styles/base.css` (`--navy`, `--navy-2`,
   `--navy-3`, `--cyan`, `--cyan-deep`, `--ice`, `--pearl` + alpha variants). Gradients, glow, washes and
   dialog surfaces all derive from them. Avoid warm cream/bone/terracotta if you want to keep this look.
2. **Type:** replace the 3 WOFF2 files in `miro-work/fonts/` (or your own), re-run `solenne-v2-work/build_fonts.py`,
   and update `--font-display`, `--font-body`, `--font-mono`. Remember latin subsets lack `→`/`↗` — keep arrows as inline SVG.
3. **Copy:** `src/data/projects.js` holds the studio block, hero background, three stair columns, and
   six pieces with their photo IDs, alt text, captions and meta. Nearly every visible string lives there.
4. **Cut-out:** drop a new transparent PNG/WebP in `solenne-v2-work/cut/`, run `cut.py <pexels-id> isnet-general-use`
   (or `rembg`), trim and resize with `webp.py`, and regenerate `src/data/cutout.js` with `build_cutout.py`.
   Re-run `cut_audit.py` if the piece has inner voids so you know they are truly transparent.
5. **Different professions:** the staircase + plates + dialog structure suits any small atelier making
   tactile objects — ceramics, lighting, jewellery, furniture, instruments, fashion accessories. Change
   the six programmes/places and the photo sets; keep six plates and one line per piece to preserve the
   lean rhythm.
6. **Step geometry:** tweak `.stair__col--2/3` `translateY()` and `.stair__col` heights in `hero.css`;
   step deltas are re-measured automatically by `verify.mjs` (`stepDeltas` in the result JSON).

---

## 11 · Keyword & typo-alias block (for site search)

Use this block to match free-text queries in the master template search, including misspellings.

**Primary keywords**
`Solenne Atelier` · `Solenne Atelier v2` · `Solenne Atelier portfolio` · `Cyan & Deep Navy` ·
`Cyan and Deep Navy` · `Cyan Deep Navy Glasswork Studio` · `glasswork studio portfolio` ·
`glass studio portfolio template` · `glassblower portfolio template` · `blown glass portfolio` ·
`glass artist portfolio template` · `crystal sculpture portfolio` · `glassware studio website` ·
`glassblowing website template` · `hand-blown vessel studio` · `architectural glass studio` ·
`atelier glass portfolio` · `French glass studio` · `Biot glass studio` · `Marseille glass studio` ·
`Deep Abyssal Navy` · `#040B14` · `Electric Cyan` · `#06B6D4` · `Ice Mist` · `#E0F2FE` · `Slate Pearl` · `#94A3B8` ·
`stepped 3-column staircase hero` · `three column diagonal staircase` · `stepped columns hero` ·
`diagonal staircase layout` · `4-plane 3D parallax` · `four plane parallax hero` · `cursor-driven depth` ·
`hover tilt portfolio` · `rembg cutout hero` · `transparent glass sculpture cutout` · `blown-glass cutout` ·
`scroll parallax hero` · `oversized display typography` · `Michroma display` · `Space Grotesk` ·
`JetBrains Mono` · `React 18 Vite 5.4 portfolio` · `Vite React portfolio template` · `single page portfolio` ·
`lean visual-first portfolio` · `native dialog project sheet` · `visual-first project plates` ·
`six project plates` · `asymmetric editorial grid` · `glass vessel photography` · `crystal prism photography` ·
`glassblowing furnace photo` · `Pexels real photography` · `self-hosted WOFF2 fonts` · `zero Google Fonts` ·
`CodeSandbox static deploy` · `Tide Decanter` · `Prism No. 4` · `Frozen Tide` · `Sillage Set` · `Nuit Service` ·
`Lumen Wall` · `2026 portfolio template` · `minimal dark portfolio` · `cool dark portfolio template` ·
`cyan accent portfolio` · `navy glass studio` · `cinematic dark UI` · `gallery portfolio template`

**Common typo / alias variants**
`solen atelier` · `solene atelier` · `solenne atalier` · `solenne atalier` · `solenne atelierr` ·
`solenne attelier` · `solenne ateiler` · `solenn atelier` · `solenne glass` · `solenne v1` · `solenne v2` ·
`solenne atelier 2` · `solenne-atelier` · `solenneatelier` · `solenne studio` · `solene glass` ·
`solenne atelier cyan` · `solenne atelier navy` · `solenne atelier glasswork` ·
`cyan and deep navy` · `cyan n navy` · `cayan glass` · `cyann glass` · `deep naby` · `navey blue` ·
`electirc cyan` · `electric cyan blue` · `ice misst` · `slate peal` · `slate pear` ·
`glaswork` · `glass work studio` · `glasswrok` · `glasblowing` · `glass blowing` · `glassblowers portfolio` ·
`blonw glass` · `blown galss` · `hand blown glas` · `crystal scupture` · `glass sculture` · `glassware portfolo` ·
`staircase hero` · `stair case hero` · `stepped colums` · `3 column hero` · `3-col stair` · `diagnal staircase` ·
`diagonal stair hero` · `paralax` · `parralax` · `paralllax` · `parallex` · `parrallax` · `4 plane` ·
`4plane` · `four-plane` · `four plane hero` · `3d parralax hero` ·
`interative` · `intractive` · `interective` · `hover efect` · `hover tilt card` · `tilt plate` ·
`cutout hero` · `cut out centerpiece` · `rem bg` · `remgb` · `transparant cutout` · `transparent background hero` ·
`portfollio` · `portfolo` · `portfolia` · `portpholio` · `portofolio` · `protfolio` · `portfólio` ·
`minimal portfolo` · `minmal portfolio` · `dark portoflio` · `dark mode portfolio template` ·
`react18` · `react js portfoloo` · `vite5` · `vite 5.4` · `tailwind free portfolio` · `css only portfolio` ·
`real photo template` · `real photography website` · `pexels portfolio template` · `unsplash style template` ·
`michorma` · `michroma font` · `spacegrotesk` · `space grotesk font` · `jetbrains mono` · `jetbrainsmono` ·
`visiual first` · `visual first portfolio` · `lean portfolio template` · `one pager designer portfolio` ·
`glassmaker template` · `glassblower one page` · `glass gallery one page` · `prism hero` · `glass vessel hero` ·
`tide decanter template` · `prism no 4` · `frozen tide sculpture` · `sillage set` · `nuit service` · `lumen wall` ·
`solenne cyan glass` · `template solenne atelier v2` · `templates/solenne-atelier-v2`

---

## 12 · Credits & licences

- **Photography:** 22 real, free-licence Pexels photographs (IDs and photographers in §7) — Pexels
  licence, free for commercial use, no attribution required; credited here as good practice.
- **Cut-out:** derived from Pexels #4258560 with `rembg` (`isnet-general-use`), trimmed, resized to
  680×946, WebP q82 with alpha. Transparency audit in §3 / §8.3.
- **Fonts (all SIL OFL 1.1, self-hosted as WOFF2 data URIs):** Michroma — Vernon Adams;
  Space Grotesk — Florian Karsten; JetBrains Mono — JetBrains.
- **Framework:** React 18.3.1 (MIT), Vite 5.4.21 (MIT), @vitejs/plugin-react 4.7 (MIT).
- **Code, copy, piece names, captions, interface microcopy:** original, authored for this template.
- **Reference discipline:** layout, motion and interaction were designed from scratch for Solenne
  Atelier v2; no names, copy, images or assets from any third-party studio site or from
  `templates/solenne-atelier/` were copied. `templates/solenne-atelier/` itself was not edited.

---

## 13 · Change log

| Date | Version | Note |
|---|---|---|
| 2026-11-30 | v1 | Original `templates/solenne-atelier/` — four-page warm alabaster architecture/interiors site with a spec drawer and a sun-section drawing (left untouched). |
| 2026-12-20 | **v2.0** | Complete fresh redesign in `templates/solenne-atelier-v2/` (React 18 + Vite 5.4): Cyan & Deep Navy palette, stepped 3-column diagonal staircase hero on 4 real-photo parallax planes, rembg blown-glass cut-out with verified transparent inner voids, six visual-first glasswork plates, native `<dialog>` inspection sheet, two-line footer, deep analytic typo-tolerant README. Deployed live at https://cwjlrw.csb.app/. |
