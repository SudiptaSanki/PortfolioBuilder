# Yuki Sato — Cobalt & Ice Spatial Design (v2) · 4-Plane Real-Photo 3D Portfolio (React 18 + Vite 5.4)

A lean, visual-first redesign of the early-December **Yuki Sato** template. A full-bleed, four-plane
real-photo 3D parallax stage (`#070B14` midnight slate + `#2563EB` electric cobalt + `#E2E8F0` ice silver +
`#38BDF8` cyan rim), a transparent `rembg` cut-out of a cobalt spiral staircase floating at the nearest
Z-depth, oversized Panchang display type, six editorial project plates, one native `<dialog>` inspection
sheet, and a two-line studio footer. No spec walls, no card clutter, no extra pages.

Every photograph is real, licence-free Pexels photography pinned with `&fm=jpg`; every name, project,
caption and line of copy is original. The old `templates/yuki-sato/` folder was **not touched**.

> **Tagline:** Pavilions, stairs and rooms in glass, steel and light.
> **Primary search phrase:** `Yuki Sato Cobalt Ice spatial design portfolio template`.

| | |
|---|---|
| **Live preview** | **https://36vhdl.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/36vhdl |
| **Sandbox ID** | `36vhdl` — create-only static sandbox, 4 files / 529,503 chars (fonts are WOFF2 data URIs in CSS, the cut-out is a WebP data URI in JS, photos are remote Pexels `&fm=jpg` URLs) |
| **Stack** | React 18.3.1 · React DOM 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7 · plain CSS (4 stylesheets → 1 bundled file) · zero runtime dependencies beyond React |
| **Source folder** | `templates/yuki-sato-v2/` |
| **Supersedes** | `templates/yuki-sato/` (old site left untouched, 2026-12-04) — this is a fresh folder, not an edit |
| **Pages** | Single lean page — 4-plane hero stage → Selected work (6 plates) → 2-line footer · native `<dialog>` project inspection |
| **Build** | `npm install && npm run build` → `dist/` (3 files: `index.html` + `assets/index-*.js` + `assets/style-*.css`) |
| **Verification harness** | `yukisato-verify/` — `verify.mjs` (Playwright matrix), `runvp.sh`, `deploy.py`, `serve.mjs`, `look.mjs` / `shot1.mjs` |
| **Verification** | **162/162 live checks passing** — desktop 41/41 · mobile 41/41 · landscape 41/41 · reduced-motion 39/39; 0 px overflow, 0 app errors, CLS 0.00034–0.00151 |
| **Screenshots** | `downloads/yuki-sato-v2-live.png` (1440×900, live hero with pointer depth) · `downloads/yuki-sato-v2-plates.png` (1440×1000, live Selected work plates with plate 01 in hover tilt) |
| **Archive** | No `.zip` produced for this build (per brief) |

---

## 1 · What was built

**Yuki Sato** is a fictional spatial designer working between Tokyo and Sapporo (studio since 2017) on
pavilions, stair towers, museum interiors, houses and facades. Version 2 strips the persona down to one
continuous visual sequence:

| # | Layer | What the visitor sees / does |
|---|---|---|
| 1 | **Fixed minimal header** | Snow-mark + `YUKI SATO ®` wordmark (returns to top), live `TOKYO HH:MM JST` clock, `WORK` anchor, `EMAIL` mailto. Turns frosted midnight once the page leaves the hero. |
| 2 | **Hero · 4-plane 3D stage** | Full-viewport stage with four depth planes: L1 real glass-facade photo, L2 cobalt blueprint grid + orbit rings + vertical legend, L3 oversized `YUKI / SATO` Panchang type + one-line lede, L4 transparent cobalt spiral-stair cut-out. Pointer movement tilts the stage and slides each plane at its own depth; scroll pushes the planes apart; a quiet ambient drift keeps the stage alive when nobody is pointing. |
| 3 | **Selected work** | An asymmetric 12-column editorial grid of **six** project plates — Kiri Pavilion, Cobalt Stair, Glacier Gallery, Blue Hour House, Cobalt Lattice, Shiro Stairwell. Hover tilts the plate in 3D, lifts its cool photo grade to full colour and fills the arrow badge cobalt. |
| 4 | **Native `<dialog>` sheet** | Clicking a plate opens a real `<dialog>` via `showModal()`: large Pexels photograph, caption, title, one-line brief + one-line note, 2×2 meta grid (Program / Place / Year / Area), three thumbnails that swap the main photograph, and Prev/Next neighbours. Closes with ✕, Escape, backdrop click, `←` `→` stepping and wraps around. |
| 5 | **Two-line studio footer** | `© 2026 Yuki Sato — Spatial Design, Tokyo · Sapporo` / `studio@yukisato.jp · Instagram · Behance`. Exactly two lines of copy. |

There is **no** about wall, no stats strip, no calculator, no FAQ, no 12-card grid and no extra pages —
per Muse's lean, visual-first standard for this redesign wave.

---

## 2 · Design system

### 2.1 Palette — Cobalt & Ice 60-30-10 (zero warm cream / terracotta)

| Role | Token | Hex / value | Share | Use |
|---|---|---|---|---|
| Ground | `--slate` | `#070B14` | 60 % | Page, hero base, footer, dialog ground |
| Elevated ground | `--slate-2` / `--slate-3` | `#0B1120` / `#111A2E` | — | Plate media base, dialog meta cells, meta list cells |
| Primary accent | `--cobalt` / `--cobalt-deep` | `#2563EB` / `#1D4ED8` | 30 % | Plate hover arrow badge, dialog step hover, selection, CTA hover, radial glows, washed photo tint |
| Ink / type | `--ice` | `#E2E8F0` | 10 % | Display type, headings, body emphasis, hairlines (`rgba(226,232,240,.10–.20)`) |
| Rim accent | `--cyan` | `#38BDF8` | 10 % (rim only) | Active dots, focus rings, underline sweeps, orbit ring, caption progress, footer link hover, dialog close hover |

No warm cream, bone, espresso, sand or terracotta value exists anywhere in the CSS, cut-out grade or copy.
Photographs are real frames; each plate carries a subtle cool wash at rest (`saturate(.8) brightness(.9)`
plus a cobalt gradient) which lifts to full colour on hover or focus.

### 2.2 Typography — self-hosted WOFF2, zero CDN

`src/fonts.css` (184,606 bytes before build) inlines **7 faces / 7 `@font-face` rules** as base64 WOFF2
data URIs (latin subsets, `font-display: block` so no fallback-font reflow adds layout shift). There is no Google Fonts `<link>`, no `@import`, no preconnect and no
third-party font request — verified in Playwright by intercepting every request.

| Family | Weights | Raw WOFF2 bytes | Licence | Role |
|---|---|---|---|---|
| **Panchang** | 700 · 800 | 20,416 · 18,684 B | Indian Type Foundry — ITF Free Font License (Fontshare) | `YUKI SATO` hero display, `SELECTED WORK` heading, plate names, dialog title |
| **Switzer** | 400 · 500 · 600 | 16,728 · 19,564 · 19,640 B | Indian Type Foundry — ITF Free Font License (Fontshare) | Hero lede, bar values, plate titles fallback, dialog brief/note/meta, footer |
| **Commit Mono** | 400 · 700 | 21,284 · 21,024 B | SIL OFL 1.1 (Eigil Nikolajsen) | Kickers, clock, counters, plate numbers, metadata, buttons, footer lines |

Glyph coverage was checked with `fontTools`: Panchang and Switzer lack `→` and `↗`, so every arrow in
the interface is an inline SVG (never a glyph in those faces). `→`, `·`, `—`, `°`, `×`, `©`, curly quotes
exist in Commit Mono or Switzer as used.

Type highlights:

- Hero title: Panchang 800, `clamp(76px, 18.4vw, 276px)`, line-height `0.82`, tracking `-0.015em`.
  `YUKI` is solid ice; `SATO` is an ice `-webkit-text-stroke` outline offset right by `11.5vw`.
- Hero kicker: Commit Mono 700, `clamp(9.5px, 2.1vw, 11.5px)`, tracking `0.24em`, cyan diamond bullet.
- Hero lede: Switzer 400, `clamp(15px, 1.3vw, 20px)`, max-width 48ch (one line on desktop).
- Work heading: Panchang 700, `clamp(28px, 4.2vw, 62px)`.
- Plate name: Panchang 700, `clamp(16px, 1.5vw, 24px)`; plate meta: Commit Mono 400, ~10.5px, `0.13em`.
- Dialog title: Panchang 800, `clamp(27px, 2.8vw, 42px)`; dialog brief: Switzer 500 15–17px.
- Footer: Commit Mono 400, `clamp(9.5px, 0.78vw, 11px)`, `0.14em`, uppercase.

### 2.3 Spacing, radii, motion tokens

```
--pad-x: clamp(18px, 3.4vw, 56px);          /* page gutter, shared by header, stage bar, work, footer */
--ease:  cubic-bezier(0.22, 0.78, 0.2, 1);  /* plates, arrows, underlines */
--ease-io: cubic-bezier(0.76, 0, 0.24, 1);
plate radius 4px · dialog panel radius 18px (12px short landscape, 0 on phones) · pills for cue + steps.
```

### 2.4 Hero depth variables (computed every frame)

```
--amp1: clamp(18px, 3.2vw, 46px)   --amp2: clamp(26px, 5.4vw, 78px)
--amp3: clamp(22px, 4.4vw, 64px)   --amp4: clamp(20px, 5vw, 76px)
--cut-left: 74.2% (72% ≤1100px · 76% ≤720px · 76% short landscape)
```

---

## 3 · Architecture & file tree

```
templates/yuki-sato-v2/
├── README.md                       ← this file (deep analytic, typo-tolerant)
├── index.html                      ← title/meta/OG/theme-color #070B14, inline SVG favicon, #root (1,296 B built)
├── package.json · package-lock.json
├── vite.config.js                  ← base './', react plugin, cssCodeSplit:false, assetsInlineLimit:0
├── sandbox.config.json             ← {"template":"static"}
├── dist/                           ← vite build (3 files)
│   ├── index.html
│   └── assets/
│       ├── index-*.js              ← React + app + 374×1480 cut-out WebP data URI (~317 kB)
│       └── style-*.css             ← 4 CSS files + 7 inlined fonts (~211 kB)
└── src/
    ├── main.jsx                    ← StrictMode root; imports fonts.css + 4 stylesheets (14 lines)
    ├── fonts.css                   ← Panchang / Switzer / Commit Mono WOFF2 data URIs (12 lines, 184,606 B)
    ├── App.jsx                     ← state: active project index; open / close / step callbacks; focus return (50 lines)
    ├── hooks/
    │   └── useReducedMotion.js     ← live matchMedia('(prefers-reduced-motion: reduce)') listener (25 lines)
    ├── data/
    │   ├── projects.js             ← photo(id,w) &fm=jpg helper; STUDIO; HERO; PROJECTS[6] × 3 photos (135 lines)
    │   └── cutout.js               ← HERO_CUTOUT data:image/webp;base64,… (155,976 chars)
    ├── components/
    │   ├── SiteHeader.jsx          ← fixed header, live Tokyo clock, solid-on-scroll (51 lines)
    │   ├── HeroStage.jsx           ← 4-plane stage + rAF pointer/ambient/scroll loop (172 lines)
    │   ├── WorkGrid.jsx            ← 6 Plate buttons + per-plate 3D hover tilt (92 lines)
    │   ├── ProjectDialog.jsx       ← native <dialog>, thumbnails, prev/next, keys, backdrop (154 lines)
    │   └── StudioFooter.jsx        ← exactly two footer lines + 3 links (17 lines)
    └── styles/
        ├── base.css                ← tokens, reset, header, footer, global reduced-motion (333 lines)
        ├── hero.css                ← stage, L1–L4 planes, orbit, title, cut-out, bar, responsive (586 lines)
        ├── work.css                ← editorial grid, plate media/caption/hover, responsive (394 lines)
        └── dialog.css              ← native dialog panel, thumbnails, steps, responsive (497 lines)
```

Total source: **2,521 lines** across 16 files (excluding README and fonts/cutout data payloads).

Bundled build (`dist/`): `index.html` 1,296 B · `assets/style-HYquUSim.css` 211,359 B (gzip 144 kB) ·
`assets/index-B-wATHae.js` 316,883 B (gzip 170.16 kB). Deploy payload 529,503 chars (4 files); **no image binaries** ship in `dist/`
— photographs are remote Pexels URLs and the cut-out/fonts are data URIs, which is what allows the
text-only CodeSandbox Define API to host the whole site.

---

## 4 · Hero — the 4-plane 3D parallax stage

### 4.1 Plane map

| Plane | Z role | Content | Test id | Depth transform (all driven by `--px`, `--py`, `--sy`) |
|---|---|---|---|---|
| **L1** | far | Full-bleed Pexels **#8811551** (curved glass office building against cyan sky), `w=2000`, `fetchpriority="high"`, inset `-10%`, `brightness(.82)` | `plane-l1` | `translate3d(px·−amp1, py·−0.6·amp1 + sy·36px, 0)` |
| **L2** | mid | Cobalt blueprint grid (128px + 32px lines, radial mask), orbit rings + crosshair, vertical legend `GLASS — STEEL — LIGHT — ICE` | `plane-l2` | `translate3d(px·−amp2, py·−0.6·amp2 + sy·80px, 0)` |
| **L3** | front | Kicker, `YUKI` / `SATO` outline display title, one-line lede | `plane-l3` | `translate3d(px·0.8·amp3, py·0.45·amp3 + sy·110px, 0)` |
| **L4** | nearest | Transparent rembg cut-out of Pexels **#2225322** cobalt spiral stair (374×1480 WebP), cyan radial glow + mask fade | `plane-l4` | `translate3d(−50% + px·1.35·amp4, py·0.75·amp4 − sy·130px, 0) rotateY(px·14deg) rotateX(py·−9deg)` |

Between L1 and L2 sits `.stage__veil` (z-index 2): a three-layer gradient — radial cyan/cobalt bloom centred
on the cut-out, a left-to-right midnight slate scrim for title legibility, and a bottom midnight ramp that
meets the stage bar. The stage uses `perspective: 1500px` (1100px on phones) so L4's rotateX/rotateY has
true foreshortening.

**Why this counts as "4-plane" and not a split hero:** every plane is absolutely positioned across the
entire viewport; type, photo, grid and cut-out overlap each other; there is no left text / right image
column anywhere.

### 4.2 Pointer, ambient drift and scroll — `HeroStage.jsx`

- A single `requestAnimationFrame` loop keeps three targets: `tx/ty` (pointer, −0.5…+0.5 of the stage box),
  `cx/cy` (eased current values with a 0.11 lerp factor), and `sy` (`scrollY / innerHeight`, clamped 0…1).
- `pointermove` on the stage sets `tx/ty` and `data-idle="0"`; `pointerleave` returns to ambient mode.
- **Ambient drift:** while idle, targets follow `sin(t/5600)·0.16` and `cos(t/6400)·0.10`, so the stage
  breathes on touch screens and in screenshots without any pointer.
- Each frame writes `--px`, `--py`, `--sy` onto `.stage` (and `dataset.px/py/idle` for verification).
- An `IntersectionObserver` (threshold 0.04) stops style writes once the hero is off-screen, so scrolling
  the work grid costs nothing.
- `prefers-reduced-motion: reduce`: the loop is never started; `--px/--py/--sy` are pinned to `0`,
  `data-reduced="1"`, and CSS animations (orbit spin, glow pulse) are disabled in both CSS and JS.

### 4.3 The `rembg` cut-out — transparency audit

- **Source:** Pexels **#2225322** (cobalt-blue steel spiral staircase bolted to a ribbed blue metal
  facade), downloaded at `w=2600`, cut locally with `rembg` **`isnet-general-use`**.
- **Clean-up pipeline** (`yukisato-work/cut.py` + alpha post-pass):
  1. `remove()` → RGBA; crop to the stair bounding box.
  2. Alpha de-haze: levels **90 → 170**, smoothstep, then `GaussianBlur(0.8)` to keep anti-aliased edges.
     This is what removes the soft blue halo inside the stair openings instead of leaving semi-transparent mist.
  3. **Ice grade baked into pixels:** `brightness(1.26) · saturation(0.92) · contrast(1.07)` applied with
     Pillow to the RGB channels only (alpha untouched), so **no CSS `filter` or `mask` sits on the hero
     image** — it paints identically in every browser and on the very first frame.
  4. Trim to `374 × 1480`; export **WebP q86** (113 kB → 156 kB base64) and embed in `src/data/cutout.js`
     with `decoding="sync"` + `loading="eager"` in `HeroStage.jsx`.
- **Inner negative-space check** (`yukisato-work/cut-stats.json`): measured with `scipy.ndimage.label` on
  the alpha mask — **23 enclosed transparent regions** (not connected to the image border), total
  **91,970 px**; **4 large openings > 10,000 px** (31,731 / 31,460 / 13,506 / 10,949 px), each centre
  sampled at **alpha = 0**; overall 51.8 % of pixels are fully transparent, 39.7 % opaque. Visual proof was
  inspected on a cyan `#38BDF8` and midnight `#070B14` backing (`yukisato-work/cut/final-cyan.jpg`,
  `final-dark.jpg`).
- **Placement:** L4 right-of-centre (`--cut-left: 74.2%`), 88 % of the stage height, bottom-aligned; on
  phones it moves **behind** L3 (`z-index: 3`) so every letter of YUKI / SATO and the lede stays legible
  while the stair still shows through the outline `SATO` glyphs.
- **Grade & first paint:** the ice grade (brightness 1.26 · saturation 0.92 · contrast 1.07) is baked into
  the WebP, so the cobalt steel reads ice-silver on the midnight stage with no runtime filter; the cut-out
  ends behind the stage bar and needs no fade mask. `decoding="sync"` guarantees it is decoded before the
  first paint (see §9.4).

### 4.4 Orbit, legend and stage bar

- `.stage__orbit` is centred on the cut-out: ring A is a 1px ice circle with cyan top/bottom arcs;
  ring B is an inset dashed ring with two cyan nodes that rotates slowly (`orbitSpin 64s linear infinite`);
  crosshair lines pass through the centre. The glow behind the cut-out pulses gently (`glowPulse 7.5s`).
- `.stage__bar` sits above L4 on a hairline: `PORTFOLIO — 06 projects · 2022—2025`,
  `COORDINATES — 35.6762° N — 139.6503° E`, `STUDIO — Tokyo / Sapporo · est. 2017`, and a
  `SELECTED WORK ↓` pill that anchors to `#work`. Below 1100px the two middle cells drop out; below 720px
  the bar keeps Portfolio + cue only.

---

## 5 · Selected work — six visual-first plates

### 5.1 Editorial grid rhythm

Desktop (12 columns, column gap `clamp(18px, 2.4vw, 40px)`, row gap `clamp(52px, 6.4vw, 108px)`):

| Plate | Project | Span | Media ratio | Top offset |
|---|---|---|---|---|
| 01 | Kiri Pavilion | cols 1–7 | 4:3 (wide) | 0 |
| 02 | Cobalt Stair | cols 8–12 | 3:4 (tall) | `clamp(44px, 6.4vw, 104px)` |
| 03 | Glacier Gallery | cols 1–5 | 3:4 (tall) | 0 |
| 04 | Blue Hour House | cols 6–12 | 4:3 (wide) | `clamp(20px, 3.4vw, 52px)` |
| 05 | Cobalt Lattice | cols 1–7 | 4:3 (wide) | 0 |
| 06 | Shiro Stairwell | cols 8–12 | 3:4 (tall) | `clamp(44px, 6.4vw, 104px)` |

So each row pairs one wide landscape plate with one tall portrait plate, offset like a contact sheet —
no uniform 3×2 card grid. Tablet (≤1020px) reflows to a 6-column rhythm (4+2 / 2+4 / 4+2 spans); phone
(≤680px) becomes a single column of full-width plates (wide 4:3, tall 4:5).

### 5.2 Plate anatomy

Each plate is a real `<button type="button" aria-haspopup="dialog">` (not a div) containing:

- `.plate__media` — overflow-hidden frame with `aspect-ratio`, 4px radius, hairline `::after` border that
  turns cyan on hover.
  - `.plate__img` — Pexels cover at `w=960`, `loading="lazy"`, `decoding="async"`, per-plate
    `object-position` framing; at rest `scale(1.012) saturate(.8) contrast(1.05) brightness(.9)`, on
    hover/focus `scale(1.065) saturate(1.03) brightness(1)` over 1.1s.
  - `.plate__wash` — cobalt → transparent 120° gradient + bottom midnight ramp; opacity 0.9 → 0.28 on hover.
  - `.plate__no` — top-left Commit Mono number chip (`01`…`06`) on a `rgba(7,11,20,.72)` plate.
  - `.plate__arrow` — top-right 34–42px circular badge with an inline ↗ SVG; turns `#2563EB` with cyan
    border and scales 1.08 on hover.
- `.plate__cap` — below the image: Panchang name (left) and `Program · Place · Year` mono meta (right),
  hairline underline that sweeps cyan from the left on hover.

### 5.3 Hover tilt (interactive Hover-Delta)

`WorkGrid.jsx` adds `onPointerMove` / `onPointerLeave` per plate (mouse pointers only, disabled when
reduced motion is on): the pointer position inside the button sets `--rx` (−3…+3deg) and `--ry`
(−3.5…+3.5deg) on `.plate__frame`, which applies
`perspective(1000px) rotateX(var(--rx)) rotateY(var(--ry)) translate3d(0,-8px,0)` (transition 0.16s while
hovering, 0.55s on release). `dataset.rx/ry` expose the values for verification. The pointer-driven
**hero** Hover-Delta (all four planes) is measured separately in §9.

---

## 6 · Native `<dialog>` inspection

### 6.1 Anatomy

```
<dialog class="lb" data-testid="dialog" aria-labelledby="dialog-title">
  .lb__panel
   ├─ header  · 01 / 06            PAVILION · KANAZAWA · 2025            [✕]
   ├─ body    ├─ figure  · main photo (Pexels w=1200, object-fit cover, aspect 3:2)
   │          │            caption: 01 / 03  WATER CHANNEL THROUGH THE GLASSHOUSE
   │          └─ aside   · title (Panchang 800) · brief · note
   │                        meta 2×2: Program / Place / Year / Area
   │                        3 thumbnail buttons (w=320) — active has cyan ring
   └─ footer  · ← PREV 06 Shiro Stairwell   YUKI SATO — SPATIAL DESIGN   02 Cobalt Stair NEXT →
```

### 6.2 Behaviour (all implemented in `ProjectDialog.jsx` / `App.jsx`)

- Opens with native `dlg.showModal()` → top layer, inert background, `:modal` state, built-in focus trap.
- Backdrop: `::backdrop` radial midnight dim (no blur filter — see §9.4 for why); clicking the backdrop
  (`e.target === dialog`) closes.
- Close: ✕ button (`dialog-close`), Escape (native cancel → `close` event), backdrop click.
- Step: Prev/Next buttons wrap around 6→1 and 1→6; `ArrowRight` / `ArrowLeft` step while focus is inside
  the dialog. Changing project resets the photograph to index 0.
- Thumbnails: three buttons (`aria-pressed`, `.is-active`) swap the main photograph and the caption line.
- Scroll lock: `document.documentElement.classList.add('no-scroll')` (`overflow: hidden`) while open,
  removed on close and on unmount.
- Focus: `showModal()` moves focus inside the dialog; on close, App focuses the originating plate button
  (`plate-N`) after state settles.
- Reduced motion: no dialog entrance animation anywhere (also no-scroll works the same).

### 6.3 Responsive dialog

| Viewport | Layout |
|---|---|
| ≥ 901px | Centred panel `min(1240px, 100vw − 48px)`, max-height `100svh − 48px`; 1.42fr photo column + 1fr details column; thumbnails pinned to the bottom of the side column. |
| 621–900px | Single column stacked photo → details, body scrolls inside the panel (`overflow-y: auto`), max-height `100svh − 28px`. |
| ≤ 620px | Full-screen sheet `100vw × 100dvh`, radius 0, photo limited to `34svh`, body scrolls, Prev/Next keep truncating names; thumbnails remain. |
| ≤ 520px height, landscape | Compact two-column sheet (`calc(100svh − 16px)` tall): full-height photo left, scrollable details right, note hidden, meta in one 4-column row, thumbnails kept, 30px close button. |

---

## 7 · Content model — 6 projects, 18 photographs

All six projects, their copy and their photographs are original pairings; photo IDs are real Pexels
assets verified HTTP 200 `image/*` and loaded in Chromium.

| # | Project | Program | Place | Year | Area | One-line brief | Pexels IDs (cover · alt 1 · alt 2) |
|---|---|---|---|---|---|---|---|
| 01 | **Kiri Pavilion** | Pavilion | Kanazawa | 2025 | 220 m² | A glasshouse pavilion floating above a still channel of water. | 20668764 · 3137054 · 12318371 |
| 02 | **Cobalt Stair** | Stair tower | Osaka | 2024 | 18 m rise | A spiral stair bolted to a ribbed cobalt silo — one continuous line to the roof. | 2225322 · 33558680 · 31486503 |
| 03 | **Glacier Gallery** | Museum interior | Sapporo | 2024 | 1,400 m² | A white gallery folded around light — ribbed vaults, one skylight, nothing else. | 3765332 · 18891781 · 9408169 |
| 04 | **Blue Hour House** | Residence | Karuizawa | 2023 | 160 m² | A white house for long winters, cut into three squares under the mountain sky. | 33460628 · 1115804 · 27953061 |
| 05 | **Cobalt Lattice** | Tower facade | Tokyo | 2023 | 12,000 m² | A cobalt curtain wall that turns the whole sky into the building's colour. | 5978087 · 10976078 · 714306 |
| 06 | **Shiro Stairwell** | Atrium stair | Kyoto | 2022 | 95 m² | One white curve from lobby to daylit roof, drawn with a single handrail. | 34482407 · 15465915 · 4906420 |

Hero background: Pexels **#8811551** (`w=2000`). Hero cut-out source: Pexels **#2225322** (`w=2600`).
Unique Pexels IDs in the build: **19**.

Photo URL helper (`src/data/projects.js`):

```js
export const photo = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;
```

`&fm=jpg` is pinned on every URL because Pexels serves AVIF to Chrome by default and large AVIF files can
fail to paint in headless Chromium. Widths: hero background `w=2000` · plate covers `w=960` · dialog main
`w=1200` · dialog thumbnails `w=320`.

---

## 8 · Responsive behaviour

| Breakpoint | Hero | Work grid | Dialog |
|---|---|---|---|
| **1440 × 900** | Full 4-plane stage; title 265px; cut-out 88% height at 74.2% left; 3 bar cells + pill | 12-col asymmetric 7/5 · 5/7 · 7/5 | 1240px centred panel, two columns |
| **1024 × 768** | Same stage; title 188px; cut-out ~80% height | 6-col rhythm (4+2 / 2+4 / 4+2) | single column stacked |
| **844 × 390** (landscape) | Stage `100svh`; compact title `min(13.5vw, 30vh)`; cut-out 94%; bar shows Portfolio + coords + studio + pill without labels | 6-col rhythm, plates beneath | compact 2-col sheet, full-height photo, thumbs kept |
| **390 × 844** (phone) | Stage `100svh` min 600px; cut-out 58% height at 76% left **behind** L3 type; title 86px; lede wraps 2 lines; bar keeps Portfolio + cue | single column full-width plates | full-screen sheet `100dvh` |
| **Reduced motion** | No loop, `--px/--py/--sy = 0`; orbit + glow animations off | no tilt; hover colour changes only | dialog opens with no animation |

---

## 9 · Verification

### 9.1 Static asset checks

- **Pexels URLs:** 55/55 URL variants used by the build (19 unique photo IDs across widths) returned
  **HTTP 200 `image/*`** in a sequential HEAD audit (`yukisato-work/pexels-check.json`).
- **Chromium image load:** every image on the page (`naturalWidth > 0`) checked in Playwright — hero
  background 2000px, cut-out 374×1480 data URI, six 960px covers, dialog main 1200px and three 320px
  thumbnails. A 1440×900 full-viewport screenshot taken fresh (no injected styles) confirms the cut-out
  paints in the initial frame.
- **Fonts:** `document.fonts.check()` true for Panchang 700/800, Switzer 400/500/600, Commit Mono 400/700;
  zero requests to Google Fonts / Fontshare / CDNs from the app.
- **Cut-out alpha:** 23 enclosed transparent regions, 4 large openings > 10,000 px with centre alpha 0
  (`yukisato-work/cut-stats.json`).
- **Palette audit:** no warm cream / bone / espresso / terracotta hex in source; body background =
  `rgb(7, 11, 20)`.

### 9.2 Playwright matrix — `yukisato-verify/verify.mjs`

Run per viewport: `VP=desktop|mobile|landscape|reduced ./runvp.sh <vp>` (live: prefix `URL=https://<id>.csb.app/`).

Each run checks: 0px horizontal overflow, 4-plane stage presence, title text/font/size/bounds, cut-out
loaded, background loaded, self-hosted fonts, palette, header entries + live clock, no font CDN requests,
Hover-Delta (hero planes + plate tilt), 6 plates with Pexels covers, 6/6 covers loaded, native dialog
modal open, count/title, image loaded, rect inside viewport, scroll lock, focus inside, neighbour labels,
thumbnail swap, Next, `→`, `←`, Prev wrap, Escape close + focus restore, backdrop close (or Escape on
full-screen sheet), ✕ close, two-line footer, brand back-to-top, reduced-motion flags and disabled
animations, Zero-CLS, zero application console/page errors.

### 9.3 Latest results — live `https://36vhdl.csb.app/`

| Viewport | Mode | Checks | Failed | CLS | App console / page errors |
|---|---|---|---|---|---|
| 1440 × 900 | normal | **41 / 41** | 0 | 0.00034 | 0 |
| 390 × 844 | normal | **41 / 41** | 0 | 0.00101 | 0 |
| 844 × 390 | normal (landscape) | **41 / 41** | 0 | 0.00151 | 0 |
| 1440 × 900 | `prefers-reduced-motion: reduce` | **39 / 39** | 0 | 0.00034 | 0 |
| **Total** | | **162 / 162** | **0** | **≤ 0.00151** | **0** |

JSON proofs: `yukisato-verify/verify-live-{desktop,mobile,landscape,reduced}.json`. The same four suites
also pass against the local `dist/` served at `http://127.0.0.1:4402/` (same counts, same CLS).

- **Overflow:** `document.documentElement.scrollWidth − clientWidth = 0` on every viewport, before and
  after opening the dialog.
- **Hover-Delta (hero):** moving the pointer from 14 % / 24 % to 86 % / 76 % of the stage changes `px/py`
  by more than 0.6 and moves all four planes at distinct speeds; L4 translates and rotates on all three
  axes (`matrix3d` delta > 0.08) — the cut-out travels furthest on desktop (≈ 74 px) and still tilts on
  phone and landscape.
- **Hover-Delta (plate):** hovering plate 01 at 78 % / 32 % sets `--rx ≈ 1.4°`, `--ry ≈ 2.8°`, lifts the
  frame 8 px, turns the arrow badge `rgb(37, 99, 235)`, zooms the image (`matrix(1.0…`) and lifts the cool
  photo grade.
- **Zero-CLS:** `PerformanceObserver('layout-shift')` runs from document start across load, scroll-through
  and dialog open / step / close — total CLS 0.00034 (desktop, reduced), 0.00101 (mobile), 0.00151
  (landscape); all far below the 0.01 "good" threshold. Switching `font-display` from `swap` to `block`
  removed the only font-swap shift (a 2-line → 1-line lede reflow that nudged the hero title).
- **Network:** the served bundle contains zero `googleapis` / `gstatic` / fontshare / jsDelivr / unpkg
  strings. On live `csb.app`, CodeSandbox's own preview chrome injects an Inter UI stylesheet from Google
  Fonts (`fonts.googleapis.com/css2?family=Inter`, 3 host-origin requests); the harness filters exactly
  that host noise in LIVE mode — the app itself makes zero font-CDN requests.
- **Dialog flow:** native `showModal()`, `:modal` true, scroll locked, focus inside; thumbnails swap main
  photo + caption; Next → Cobalt Stair, `→` Glacier Gallery, `←` back, `←` Kiri, `←` wraps to Shiro
  Stairwell 06 / 06; Escape closes and returns focus to the last-viewed plate; backdrop click closes on
  desktop/tablet, ✕ closes, Escape closes the full-screen phone sheet; all three close paths restore
  focus and unlock scroll.

### 9.4 Notes from the build

- **Physical media quirks:** this 4 GB container occasionally runs out of PIDs/threads when parallel
  agents are active (`pthread_create: Resource temporarily unavailable`); `runvp.sh` retries on that.
- **Renderer crash fix:** an earlier version animated the native `<dialog>` (`@keyframes` opacity +
  translate on `[open]`, `::backdrop` fade and an image zoom) with a large blurred `box-shadow` and a
  `backdrop-filter` on `::backdrop`. In headless Chromium's software compositor that crashed the renderer
  immediately when the dialog opened. The dialog now opens with **no CSS animation** and a flat radial
  backdrop dim — reliable everywhere, and crisp.
- **Compositing cost:** `will-change`, large `filter: blur()` layers, `backdrop-filter` chips and
  `mix-blend-mode` overlays were removed from the scroll path; the stage loop already stops via
  `IntersectionObserver` once the hero leaves the viewport.
- **Cut-out first-paint fix:** with `decoding="async"` the headless software compositor sometimes skipped
  the hero cut-out layer on the first frame (present in DOM with `naturalWidth = 374`, but not painted
  until an unrelated style recalc). Baking the ice grade into the WebP, removing the CSS `mask-image`, and
  switching to `decoding="sync"` + `loading="eager"` made the cut-out paint in a fresh full-viewport
  screenshot every time — see `downloads/yuki-sato-v2-live.png`.
- **Smooth-scroll test crash:** `scroll-behavior: smooth` plus programmatic `scrollTo` crashed headless
  Chromium during screenshots; verification scripts set `document.documentElement.style.scrollBehavior =
  'auto'` before scrolling (the site keeps smooth anchor scrolling for real visitors).

---

## 10 · Run, build, deploy, remix

```bash
# 1 · local dev
cd templates/yuki-sato-v2
npm install
npm run dev            # http://localhost:5173

# 2 · production build → dist/ (3 text files)
npm run build

# 3 · local verification (uses Playwright Chromium)
cd /workspace/yukisato-verify
./runvp.sh desktop     # 1440×900
./runvp.sh mobile      # 390×844
./runvp.sh landscape   # 844×390
./runvp.sh reduced     # 1440×900 + prefers-reduced-motion

# 4 · deploy static dist to CodeSandbox Define API (text-only sandbox)
python3 /workspace/yukisato-verify/deploy.py

# 5 · live verification + screenshots
URL=https://<sandbox_id>.csb.app/ VP=desktop ./runvp.sh desktop
URL=https://<sandbox_id>.csb.app/ node liveshot.mjs   # writes downloads/yuki-sato-v2-live.png + -plates.png
```

**Remix guide — swap the designer without touching layout:**

1. Palette: edit the 12 variables at the top of `src/styles/base.css` (`--slate`, `--cobalt`, `--ice`,
   `--cyan` plus their alpha variants). All gradients, glows and washes derive from them.
2. Type: replace the 7 WOFF2 files in `yukisato-work/fonts/` and re-run `build_fonts.py` (or edit the
   `@font-face` names in `src/fonts.css`), then update `--font-display` / `--font-body` / `--font-mono`.
3. Copy: `src/data/projects.js` holds the studio block, hero photo, six projects and their photo IDs —
   every visible string except UI micro-labels lives there.
4. Cut-out: drop a new transparent PNG/WebP into `yukisato-work/cut/`, run the same `rembg`
   `isnet-general-use` + alpha-levels pipeline, and regenerate `src/data/cutout.js` (data URI).
5. Other professions: the stage + plates structure works for architecture, interiors, industrial design,
   lighting, landscape, fashion editorial or photography — change project programs/places and the photo
   sets; keep six plates and one line of copy per project to preserve the lean rhythm.

---

## 11 · Keyword & typo-alias block (for site search)

Use this block to match free-text queries in the master template search, including misspellings.

**Primary keywords**
`Yuki Sato` · `Yuki Sato v2` · `Yuki Sato portfolio` · `Cobalt & Ice` · `Cobalt and Ice` · `Cobalt Ice Spatial Design` ·
`spatial design portfolio` · `spatial designer portfolio template` · `architect portfolio template` · `architecture portfolio` ·
`interior architecture portfolio` · `industrial design portfolio` · `minimal dark portfolio` · `dark cool portfolio template` ·
`cobalt blue portfolio` · `midnight slate portfolio` · `electric cobalt` · `ice silver` · `cyan rim` ·
`real photo portfolio template` · `4-plane 3D parallax` · `four plane parallax hero` · `cursor-driven depth` ·
`hover tilt portfolio` · `rembg cutout hero` · `transparent cutout centrepiece` · `spiral staircase hero` ·
`cobalt spiral staircase` · `glass building photo hero` · `oversized display typography` · `Panchang display` ·
`Switzer` · `Commit Mono` · `React 18 Vite 5.4 portfolio` · `Vite React portfolio template` · `single page portfolio` ·
`lean visual-first portfolio` · `native dialog project sheet` · `visual-first project plates` · `six project plates` ·
`glass steel pavilion` · `museum interior` · `white staircase` · `blue hour house` · `Pexels real photography` ·
`self-hosted WOFF2 fonts` · `zero Google Fonts` · `CodeSandbox static deploy` · `creative director portfolio` ·
`Tokyo spatial designer` · `Sapporo designer` · `Japanese designer portfolio` · `2026 portfolio template` ·
`minimal editorial portfolio` · `architecture project gallery` · `design studio one page` · `cinematic dark UI`

**Common typo / alias variants**
`yuki sato` · `yuki satoo` · `yuki sattō` · `yuki satta` · `yuki sato v1` · `yuki sato v2` · `yuki sato 2` · `yuki-sato` · `yukisato` ·
`yuki santo` · `yuki soto` · `yuki satô` · `yuuki sato` · `yuki studio` ·
`coblat` · `cobolt` · `cobalt and ice` · `cobalt n ice` · `kobalt` · `cobalt ice` · `cobalt & ice spatial` ·
`spatual design` · `spatail design` · `spacial design` · `spatial desgin` · `spatialdesign` ·
`portfollio` · `portfolo` · `portfolia` · `portpholio` · `portofolio` · `protfolio` · `portfólio` ·
`architecure` · `archtecture` · `architectur` · `arcitecture` · `architectual` · `architecutre` ·
`paralax` · `parralax` · `paralllax` · `parallex` · `parrallax` · `4 plane` · `4plane` · `four-plane` ·
`interative` · `intractive` · `interective` · `hover efect` · `hover tilt card` ·
`cutout hero` · `cut out centerpiece` · `rem bg` · `remgb` · `transparant cutout` · `transparent background hero` ·
`minimal portfolo` · `minmal portfolio` · `dark portoflio` · `dark mode portfolio template` ·
`react18` · `react js portfoloo` · `vite5` · `vite 5.4` · `tailwind free portfolio` · `css only portfolio` ·
`real photo template` · `real photography website` · `pexels portfolio template` · `unsplash style template` ·
`panchan` · `panchag` · `switser` · `switzer font` · `commitmono` ·
`visiual first` · `visual first portfolio` · `lean portfolio template` · `one pager designer portfolio` ·
`glasshouse pavilion` · `spiral stair template` · `museum gallery template` · `white house blue sky` · `cobalt lattice` ·
`kiri pavilion` · `cobalt stair` · `glacier gallery` · `blue hour house` · `shiro stairwell` ·
`cobalt ice yuki` · `yuki sato cobalt` · `template yuki sato v2` · `templates/yuki-sato-v2`

---

## 12 · Credits & licences

- **Photography:** 19 real, free-licence Pexels photographs (IDs listed in §7 and in `src/data/projects.js`) —
  Pexels licence, free for commercial use, no attribution required; credits listed here as good practice.
  Photographers include Erik Mclean (#8811551), Juan García (#20668764), Adrien Olichon (#3137054),
  aboodi vesakaran (#12318371), Alexey K. (#33558680), Jan van der Wolf (#33460628, #10976078, #34482407),
  and the other Pexels contributors behind #2225322, #31486503, #3765332, #18891781, #9408169, #1115804,
  #27953061, #5978087, #714306, #15465915, #4906420.
- **Cut-out:** derived from Pexels #2225322 with `rembg` (`isnet-general-use`), post-processed alpha
  levels + feather, WebP q86.
- **Fonts:** Panchang & Switzer — Indian Type Foundry, ITF Free Font License (via Fontshare);
  Commit Mono — Eigil Nikolajsen, SIL OFL 1.1.
- **Framework:** React 18.3.1 (MIT), Vite 5.4.21 (MIT), @vitejs/plugin-react 4.7 (MIT).
- **Code, copy, project names, captions, interface microcopy:** original, authored for this template.
- **Reference discipline:** layout, motion and interaction were designed from scratch for Yuki Sato v2;
  no names, copy, images or assets from any third-party studio site are copied.

---

## 13 · Change log

| Date | Version | Note |
|---|---|---|
| 2026-12-04 | v1 | Original `templates/yuki-sato/` — bone / espresso / terracotta creative-direction site with a Three.js head scan (left untouched). |
| 2026-12-20 | **v2.0** | Complete fresh redesign in `templates/yuki-sato-v2/` (React 18 + Vite 5.4): Cobalt & Ice palette, 4-plane real-photo 3D parallax hero, rembg cobalt spiral-stair cut-out with verified transparent inner voids, six editorial project plates, native `<dialog>` inspection, two-line footer, deep analytic README. Deployed live at https://36vhdl.csb.app/. |
