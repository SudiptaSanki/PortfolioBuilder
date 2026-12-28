# Tallow & Stone — Indigo & Coral Architectural Hearth Studio (v2) · 4-Plane Real-Photo 3D Portfolio (React 18 + Vite 5.4)

A lean, visual-first redesign of the early-December **Tallow & Stone** leftover. A full-bleed, four-plane
real-photo 3D parallax stage (`#060714` Deep Indigo + `#F43F5E` Signal Coral + `#F8FAFC` Crisp Chalk +
`#94A3B8` Cool Slate), a transparent `rembg` cut-out of a chalk-white ring vessel floating at the nearest
Z-depth with a coral ember glowing through its open centre, oversized Fraunces display type, a bottom
editorial bar, six visual-first hearth / object plates, one native `<dialog>` inspection sheet, and a
two-line studio footer. No spec walls, no card clutter, no extra pages.

Every photograph is real, licence-free Pexels photography pinned with `&fm=jpg`; every name, work,
caption and line of copy is original. No warm cream, bone or terracotta value exists anywhere in the
palette, the cut-out grade or the copy. *(The folder named in the brief as `templates/tallow-stone/` is
not present in this workspace snapshot — nothing was edited; the redesign is a completely fresh folder.)*

> **Tagline:** Hearths, fire vessels and lime-plaster rooms in stone and light.
> **Primary search phrase:** `Tallow and Stone Indigo Coral architectural hearth studio portfolio template`.

| | |
|---|---|
| **Live preview** | **https://wf467g.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/wf467g |
| **Sandbox ID** | `wf467g` — create-only static sandbox, 4 files / 508,351 chars (fonts are WOFF2 data URIs in CSS, the cut-out is a WebP data URI in JS, photos are remote Pexels `&fm=jpg` URLs) |
| **Stack** | React 18.3.1 · React DOM 18.3.1 · Vite 5.4.21 · @vitejs/plugin-react 4.7 · plain CSS (4 stylesheets → 1 bundled file) · zero runtime dependencies beyond React |
| **Source folder** | `templates/tallow-stone-v2/` |
| **Supersedes** | the early-December `templates/tallow-stone/` leftover (folder not present in this snapshot; nothing touched) — this is a brand-new folder, not an edit |
| **Pages** | Single lean page — 4-plane hero stage + bottom editorial bar → Selected hearths (6 plates) → 2-line footer · native `<dialog>` work inspection |
| **Build** | `npm install && npm run build` → `dist/` (3 files: `index.html` + `assets/index-*.js` + `assets/style-*.css`) |
| **Verification harness** | `tallow-verify/` — `verify.mjs` (Playwright matrix), `runvp.sh`, `deploy.py`, `serve.mjs`, `shot.mjs` + `shotv.sh`, `liveshot.mjs`, `geom.mjs`, `clsprobe2.mjs` |
| **Verification** | **170 / 170 live checks passing** — desktop 43/43 · mobile 43/43 · landscape 43/43 · reduced-motion 41/41; 0 px overflow, 0 app errors, CLS 0.00000 on every viewport; geometry probe 17/17 viewports |
| **Screenshots** | `downloads/tallow-stone-v2-live.png` (1440×900, live hero with pointer depth) · `downloads/tallow-stone-v2-plates.png` (1440×1000, live Selected hearths with plate 01 in hover tilt) |
| **Archive** | No `.zip` produced for this build (per brief) |

---

## 1 · What was built

**Tallow & Stone** is a fictional architectural hearth studio in Lisbon (est. 2016) making sculpted stone
hearths, linear fireplaces, fire vessels, heated stone walks and cast-brass fire tools. Version 2 strips
the persona to one continuous visual sequence:

| # | Layer | What the visitor sees / does |
|---|---|---|
| 1 | **Fixed minimal header** | Ring-ember mark + `TALLOW & STONE ®` wordmark (returns to top), live `LISBON HH:MM WET` clock, `WORK` anchor, `EMAIL` mailto. Turns frosted indigo once the page leaves the hero. |
| 2 | **Hero · 4-plane 3D stage + bottom editorial bar** | Full-viewport stage with four depth planes: L1 real brutalist concrete-pier photo, L2 coral drafting grid + ember orbit rings aligned to the vessel's hole + vertical legend, L3 oversized Fraunces `TALLOW / & STONE` type + one-line lede, L4 transparent chalk ring-vessel cut-out with a coral ember glow visible through the hole. Pointer movement tilts the stage and slides each plane at its own depth; scroll pushes the planes apart; a quiet ambient drift keeps the stage alive when nobody is pointing. A bottom editorial bar (hairline + 3 cells + `SELECTED WORK ↓` pill) closes the whole composition. |
| 3 | **Selected hearths** | An asymmetric 12-column zig-zag editorial grid of **six** works — Brasa Hall, Coral Niche, Lintel House, Tallowed Vessel, Ash Colonnade, Signal Mantel. Hover tilts the plate in 3D, lifts its cool photo grade to full colour, fills the arrow badge coral and sweeps the caption underline. |
| 4 | **Native `<dialog>` sheet** | Clicking a plate opens a real `<dialog>` via `showModal()`: large Pexels photograph, caption, title, one-line brief + one-line note, 2×2 meta grid (Program / Place / Year / Area), three thumbnails that swap the main photograph, and Prev/Next neighbours. Closes with ✕, Escape, backdrop click, `←` `→` stepping and wraps around. |
| 5 | **Two-line studio footer** | `© 2026 Tallow & Stone — Architectural Hearth Studio, Lisbon` / `studio@tallowandstone.pt · Instagram · Behance`. Exactly two lines of copy. |

There is **no** about wall, no stats strip, no calculator, no FAQ, no 12-card grid and no extra pages —
per the lean, visual-first standard for this redesign wave.

---

## 2 · Design system

### 2.1 Palette — Deep Indigo & Signal Coral 60-30-10 (zero warm cream / bone / terracotta)

| Role | Token | Hex / value | Share | Use |
|---|---|---|---|---|
| Ground | `--indigo` | `#060714` | 60 % | Page, hero base, footer, dialog ground |
| Elevated ground | `--indigo-2` / `3` / `4` | `#0A0C22` / `#111533` / `#1A1F45` | — | Plate media base, dialog meta cells, panel gradient |
| Primary accent | `--coral` / `--coral-deep` | `#F43F5E` / `#E11D48` | 30 % | `&` glyph, ember glow through the ring hole, arrow hover badge, caption underline sweep, dialog count/active thumb/focus ring, CTA hover, radial washes |
| Ink / type | `--chalk` | `#F8FAFC` | 10 % | Display type, headings, body emphasis, hairlines (`rgba(248,250,252,.10–.22)`) |
| Secondary / labels | `--slate` | `#94A3B8` | 10 % | Mono labels, meta, footer lines, quiet captions |
| Ember core stops | `#FFE4E6` → `#FDA4AF` → `#F43F5E` → `#E11D48` | — | glow only | Hot centre of the cut-out glow (seen through the ring hole as a live ember) |

An automated audit of every hex value in `src/styles/*.css` returned **0 warm-family colours**
(`tallow-work/dist-audit.json`): the only values are `#04050F #060714 #0A0C22 #0A0D26 #0E1129 #111533
#1A1F45 #22284F #94A3B8 #E11D48 #F43F5E #F8FAFC #FDA4AF #FFE4E6` — indigo, coral and cool neutrals.
Photographs are real frames; each plate carries a subtle cool/coral wash at rest (`saturate(.78)
contrast(1.06) brightness(.9)` plus an indigo scrim and a coral corner bloom) which lifts to full colour
on hover or focus.

### 2.2 Typography — self-hosted WOFF2, zero CDN

`src/fonts.css` (170,792 bytes before build) inlines **4 faces / 4 `@font-face` rules** as base64 WOFF2
data URIs (latin subsets, `font-display: block`). There is no Google Fonts `<link>`, no `@import`, no
preconnect and no third-party font request — verified in Playwright by intercepting every request, and
the built bundle contains zero `googleapis` / `gstatic` / `fontshare` strings.

| Family | Weights | Raw WOFF2 bytes | Licence | Role |
|---|---|---|---|---|
| **Fraunces** (variable, axes `opsz 9–144`, `wght 100–900`) | 100–900 | 67,380 B | SIL OFL 1.1 (Undercase Type / Phaedra Charles) | `TALLOW & STONE` hero display, `SELECTED HEARTHS` heading, brand wordmark, plate names, dialog title |
| **Instrument Sans** (variable, `wght 400–700`) | 400–700 | 30,092 B | SIL OFL 1.1 (Rodrigo Fuenzalida) | Hero lede, bar values, plate titles, dialog brief/note/meta, footer |
| **DM Mono** (static) | 400 · 500 | 14,820 · 14,988 B | SIL OFL 1.1 (Colophon Foundry) | Kickers, clock, counters, plate numbers, metadata, buttons, footer lines |

Glyph coverage was checked with `fontTools`: none of the faces carry `→` or `↗`, so every arrow in the
interface is an inline SVG (never a glyph). `© · — × ° é ’` exist in the faces as used.

Type highlights:

- Hero title: Fraunces 900 (optical size auto → 144), `clamp(64px, 13.6vw, 196px)` desktop, line-height
  `0.8`, tracking `-0.03em`. `TALLOW` is solid chalk; the second row is a coral `&` followed by `STONE`
  in a chalk `-webkit-text-stroke` outline (`clamp(1.2px, .14vw, 2.4px)`), indented `2.6vw`.
- Hero kicker: DM Mono 500, `clamp(9.5px, 2.1vw, 11.5px)`, tracking `0.24em`, coral diamond bullet.
- Hero lede: Instrument Sans 400, `clamp(15px, 1.3vw, 20px)`, max-width 52ch.
- Work heading: Fraunces 800, `clamp(28px, 4vw, 58px)`, coral round dot.
- Plate name: Fraunces 800, `clamp(17px, 1.55vw, 25px)`; plate meta: DM Mono 400 ~10.5px, `0.13em`.
- Dialog title: Fraunces 800, `clamp(28px, 2.9vw, 44px)`; dialog brief: Instrument Sans 500 15–17px.
- Footer: DM Mono 400, `clamp(9.5px, 0.78vw, 11px)`, `0.14em`, uppercase.

### 2.3 Spacing, radii, motion tokens

```
--pad-x: clamp(18px, 3.4vw, 56px);          /* page gutter, shared by header, stage bar, work, footer */
--ease:  cubic-bezier(0.22, 0.78, 0.2, 1);  /* plates, arrows, underlines */
--ease-io: cubic-bezier(0.76, 0, 0.24, 1);
plate radius 6px · dialog panel radius 18px (12px short landscape, 0 on phones) · pills for cue + steps.
```

### 2.4 Hero depth variables (computed every frame or per breakpoint)

```
--amp1: clamp(18px, 3vw, 42px)     --amp2: clamp(24px, 5vw, 70px)
--amp3: clamp(20px, 4.2vw, 58px)   --amp4: clamp(18px, 4.6vw, 68px)
--cut-left: 78.5% (79% ≤1100px · 68% ≤860px · 80% short landscape)
--cut-h: clamp(280px, 46vh, 500px) · --cut-w: calc(--cut-h × 0.9479) · --cut-bottom: clamp(72px, 10vh, 108px)
--orbit-d: clamp(250px, 30vw, 450px) · --hole-y: 0.581 (hole centre inside the cut image)
narrow (≤860px): --cut-h / --cut-bottom are written by JS (--l4-h-narrow / --l4-bottom-narrow)
so the vessel floats just above the type block on any phone height.
```

---

## 3 · Architecture & file tree

```
templates/tallow-stone-v2/
├── README.md                       ← this file (deep analytic, typo-tolerant)
├── index.html                      ← title/meta/OG/theme-color #060714, inline SVG favicon, #root (19 lines)
├── package.json                    ← name, scripts, React 18.3.1 + Vite 5.4.21 (20 lines)
├── vite.config.js                  ← base './', react plugin, cssCodeSplit:false, assetsInlineLimit:0 (19 lines)
├── sandbox.config.json             ← {"template":"static"}
├── dist/                           ← vite build (3 files, 508 KB text — no image binaries)
│   ├── index.html                  ← 1,355 B
│   └── assets/
│       ├── index-CKCIUztT.js       ← React + app + 1,165×1,229 cut-out WebP data URI (308,552 B)
│       └── style-D5jBubDp.css      ← 4 CSS files + 4 inlined WOFF2 faces (198,477 B)
└── src/
    ├── main.jsx                    ← pre-loads the 6 font face specs from document.fonts, then mounts (42 lines)
    ├── fonts.css                   ← Fraunces / Instrument Sans / DM Mono WOFF2 data URIs (4 rules, 170,792 B)
    ├── App.jsx                     ← state: active work index; open / close / step callbacks; focus return (50 lines)
    ├── hooks/
    │   └── useReducedMotion.js     ← live matchMedia('(prefers-reduced-motion: reduce)') listener (25 lines)
    ├── data/
    │   ├── projects.js             ← photo(id,w) &fm=jpg helper; STUDIO; HERO; PROJECTS[6] × 3 photos (139 lines)
    │   └── cutout.js               ← HERO_CUTOUT data:image/webp;base64,… (145,917 chars)
    ├── components/
    │   ├── SiteHeader.jsx          ← fixed header, live Lisbon clock, solid-on-scroll (53 lines)
    │   ├── HeroStage.jsx           ← 4-plane stage + rAF pointer/ambient/scroll loop + narrow anchor measure (212 lines)
    │   ├── WorkGrid.jsx            ← 6 Plate buttons + per-plate 3D hover tilt (92 lines)
    │   ├── ProjectDialog.jsx       ← native <dialog>, thumbnails, prev/next, keys, backdrop (153 lines)
    │   └── StudioFooter.jsx        ← exactly two footer lines + 3 links (17 lines)
    └── styles/
        ├── base.css                ← tokens, reset, header, footer, global reduced-motion (339 lines)
        ├── hero.css                ← stage, L1–L4 planes, orbit, title, cut-out glow, bar, responsive (579 lines)
        ├── work.css                ← zig-zag editorial grid, plate media/caption/hover, responsive (402 lines)
        └── dialog.css              ← native dialog panel, thumbnails, steps, responsive (497 lines)
```

Total source: **2,673 lines** across 19 files (excluding README and the fonts/cutout data payloads).

Bundled build (`dist/`): `index.html` 1,355 B · `assets/style-D5jBubDp.css` 198,477 B (gzip 135.44 kB) ·
`assets/index-CKCIUztT.js` 308,552 B (gzip 162.69 kB). Deploy payload 508,351 chars (4 files); **no image
binaries** ship in `dist/` — photographs are remote Pexels URLs and the cut-out/fonts are data URIs,
which is what allows the text-only CodeSandbox Define API to host the whole site.

---

## 4 · Hero — the 4-plane 3D parallax stage

### 4.1 Plane map

| Plane | Z role | Content | Test id | Depth transform (all driven by `--px`, `--py`, `--sy`) |
|---|---|---|---|---|
| **L1** | far | Full-bleed Pexels **#10180162** (grayscale brutalist concrete piers with diagonal shadow), `w=2000`, `fetchpriority="high"`, inset `-10%`, `saturate(.68) contrast(1.08) brightness(.86)` | `plane-l1` | `translate3d(px·−amp1, py·−0.6·amp1 + sy·36px, 0)` |
| **L2** | mid | Coral drafting grid (128px + 32px lines, radial mask), ember orbit rings + crosshair centred on the vessel's hole, vertical legend `STONE — LIME — FIRE — BRASS` | `plane-l2` | `translate3d(px·−amp2, py·−0.6·amp2 + sy·80px, 0)` |
| **L3** | front | Kicker, `TALLOW` / `& STONE` Fraunces display title, one-line lede | `plane-l3` | `translate3d(px·0.8·amp3, py·0.45·amp3 + sy·110px, 0)` |
| **L4** | nearest | Transparent rembg cut-out of Pexels **#4203100** white ceramic ring vessel (1,165×1,229 WebP) + coral ember glow centred on the hole | `plane-l4` | `translate3d(−50% + px·1.35·amp4, py·0.75·amp4 − sy·130px, 0) rotateY(px·14deg) rotateX(py·−9deg)` |

Between L1 and L2 sits `.stage__veil` (z-index 2): a four-layer gradient — a coral bloom centred on the
vessel, a left-to-right indigo scrim for title legibility, a bottom indigo ramp that meets the editorial
bar, and a flat indigo tint that cools the grayscale photograph into the palette. The stage uses
`perspective: 1500px` (1100px on phones) so L4's rotateX/rotateY has true foreshortening.

**Why this counts as "4-plane" and not a split hero:** every plane is absolutely positioned across the
entire viewport; type, photo, grid and cut-out overlap each other; there is no left text / right image
column anywhere. The **bottom editorial bar** (hairline, three data cells `HEARTHS · WORKSHOP · MATTER`
and the `SELECTED WORK ↓` pill) anchors the stage like a contact-sheet caption.

### 4.2 Pointer, ambient drift and scroll — `HeroStage.jsx`

- A single `requestAnimationFrame` loop keeps three targets: `tx/ty` (pointer, −0.5…+0.5 of the stage box),
  `cx/cy` (eased current values with a 0.11 lerp factor), and `sy` (`scrollY / innerHeight`, clamped 0…1).
- `pointermove` on the stage sets `tx/ty` and `data-idle="0"`; `pointerleave` returns to ambient mode.
- **Ambient drift:** while idle, targets follow `sin(t/5600)·0.16` and `cos(t/6400)·0.10`, so the stage
  breathes on touch screens and in screenshots without any pointer.
- Each frame writes `--px`, `--py`, `--sy` onto `.stage` (and `dataset.px/py/idle` for verification).
- An `IntersectionObserver` (threshold 0.04) stops style writes once the hero is off-screen.
- `prefers-reduced-motion: reduce`: the loop is never started; `--px/--py/--sy` are pinned to `0`,
  `data-reduced="1"`, and CSS animations (orbit spin, glow pulse) are disabled in both CSS and JS.
- **Narrow-stage anchor (useLayoutEffect):** on screens ≤ 860px the vessel floats *above* the editorial
  text block. A `useLayoutEffect` measures the real top of the type block (the kicker's rect) and writes
  `--l4-bottom-narrow` / `--l4-h-narrow` before the first paint; a `ResizeObserver` + resize listener keep
  it anchored. Because the measurement runs before paint and the fonts are already parsed (see §4.4),
  no layout shift is recorded.

### 4.3 The `rembg` cut-out — transparency audit

- **Source:** Pexels **#4203100** (kaboompics — white ceramic ring vessel on a marble plinth, neutral
  background), downloaded at `w=2600` (2,600×3,900), cut locally with `rembg` **`isnet-general-use`**
  (`tallow-work/mkcut.py`).
- **Clean-up pipeline:**
  1. `remove()` → RGBA with `post_process_mask=True`.
  2. **Largest-component keep:** the opaque mask is labelled with `cv2.connectedComponentsWithStats`; only
     the biggest object survives (a dilated 5×5 keep-mask preserves the soft anti-aliased rim), which
     removes the small marble flecks rembg left at the lower-left.
  3. **Alpha de-haze:** levels **0.27 → 0.62**, smoothstep, then `GaussianBlur(0.6)` to keep edges clean.
  4. **Cool-chalk grade baked into pixels:** channel balance (R ×0.90, G ×0.955, B ×1.055), contrast
     `(v−0.5)×1.10+0.545`, saturation reduced to 62 %, deep shadows tinted indigo — applied to RGB only,
     alpha untouched. The warm cream cast of the original ceramic is gone; the vessel reads as crisp
     cool chalk `#F8FAFC` with no CSS `filter` or `mask` on the hero image.
  5. Crop to bounding box (4px pad) → **1,165 × 1,229**; export **WebP q88** (109,130 B → 145,917 chars
     base64) and embed in `src/data/cutout.js` with `decoding="sync"` + `loading="eager"` in `HeroStage.jsx`.
- **Inner negative-space check** (`tallow-work/photos/cut/ring-stats.json`): measured with
  `cv2.connectedComponentsWithStats` on the inverted alpha mask — **1 enclosed transparent region** (the
  ring hole), area **176,718 px**, bounding box `[343, 478, 478, 471]`, centre `(581, 714)` sampled at
  **alpha = 0**. Overall **38.57 %** of pixels are fully transparent, **60.63 %** opaque. The live
  Playwright harness re-samples the served WebP on a `<canvas>`: hole centre **α = 0**, vessel body
  **α > 200** (`hero: cut-out inner ring hole cleanly transparent`). Visual proof: the coral glow behind
  the cut-out is only visible *through* the hole — see `downloads/tallow-stone-v2-live.png`.
- **Placement:** L4 at `--cut-left: 78.5%`, height 46vh clamped 280–500px, bottom `clamp(72px, 10vh, 108px)`
  so the vessel's base sits just above the editorial-bar hairline. On ≤ 860px it moves above the type
  block (68 % across, JS-anchored); in short landscape at 80 % / 58vh.
- **Glow:** `.stage__cut-glow` is centred at `--hole-y: 0.581` (the exact hole centre) and spans 172 % of
  the cut-out width; its radial stops run `#FFE4E6 → #FDA4AF → #F43F5E → #E11D48 → transparent`, so the
  hole reads as a live ember disc while the same gradient becomes a soft coral halo around the vessel.

### 4.4 Orbit, legend and stage bar

- `.stage__orbit` is centred on the cut-out's hole: its bottom is
  `calc(--cut-bottom + --cut-h × (1 − --hole-y) − --orbit-d / 2)`. Ring A is a 1px chalk circle with coral
  top/bottom arcs; ring B is an inset dashed ring with two nodes that rotates slowly (`orbitSpin 64s`);
  crosshair lines pass through the centre. The glow behind the vessel pulses gently (`glowPulse 7.5s`).
- `.stage__bar` sits above L4 on a hairline: `HEARTHS — 06 works · 2021—2025`,
  `WORKSHOP — Lisbon · 38.7223° N — 9.1393° W`, `MATTER — Limestone · Lime · Cast brass`, and a
  `SELECTED WORK ↓` pill that anchors to `#work`. Below 1100px the two middle cells drop out; below 860px
  the bar keeps Hearths + cue only.
- **Fonts before first paint:** `src/main.jsx` awaits `document.fonts.load()` for all six face specs
  (`900/800 Fraunces`, `400/500 Instrument Sans`, `400/500 DM Mono`) plus `document.fonts.ready`, with a
  1,500 ms safety timeout, and only then mounts React — so the very first layout already uses the real
  faces (no fallback-metric reflow, CLS 0.00000 even on live hosting).

---

## 5 · Selected hearths — six visual-first plates

### 5.1 Editorial grid rhythm (zig-zag)

Desktop 12 columns, column gap `clamp(18px, 2.4vw, 40px)`, row gap `clamp(52px, 6.4vw, 108px)`:

| Plate | Work | Span | Media ratio | Top offset |
|---|---|---|---|---|
| 01 | Brasa Hall | cols 1–4 (tall) | 4:5 | 0 |
| 02 | Coral Niche | cols 5–12 (wide) | 16:10 | `clamp(48px, 6vw, 100px)` |
| 03 | Lintel House | cols 1–7 (wide) | 4:3 | 0 |
| 04 | Tallowed Vessel | cols 8–12 (tall) | 4:5 | `clamp(44px, 5.6vw, 92px)` |
| 05 | Ash Colonnade | cols 1–5 (tall) | 4:5 | 0 |
| 06 | Signal Mantel | cols 6–12 (wide) | 16:10 | `clamp(44px, 5.6vw, 92px)` |

So each row pairs one tall portrait plate with one wide landscape plate, alternating tall|wide, wide|tall,
tall|wide — a contact-sheet rhythm, never a uniform 3×2 card grid. Tablet (≤1020px) reflows to a 6-column
rhythm (2+4 / 4+2 / 2+4 spans); phone (≤680px) becomes a single column of full-width plates (wide 4:3,
tall 4:5).

### 5.2 Plate anatomy

Each plate is a real `<button type="button" aria-haspopup="dialog">` (not a div) containing:

- `.plate__media` — overflow-hidden frame with `aspect-ratio`, 6px radius, hairline `::after` border that
  turns coral on hover.
  - `.plate__img` — Pexels cover at `w=960`, `loading="lazy"`, `decoding="async"`, per-plate
    `object-position` framing; at rest `scale(1.012) saturate(.78) contrast(1.06) brightness(.9)`, on
    hover/focus `scale(1.065) saturate(1.02) contrast(1.04) brightness(1)` over 1.1s.
  - `.plate__wash` — coral corner bloom + indigo 120° scrim + bottom indigo ramp; opacity 0.92 → 0.24 on hover.
  - `.plate__no` — top-left DM Mono number chip (`01`…`06`) on a `rgba(6,7,20,.72)` plate.
  - `.plate__arrow` — top-right 34–42px circular badge with an inline ↗ SVG; turns `#F43F5E` with white
    icon and scales 1.08 on hover.
- `.plate__cap` — below the image: Fraunces name (left) and `Program · Place · Year` mono meta (right),
  hairline underline that sweeps coral from the left on hover.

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
   ├─ header  · 01 / 06            MONOLITHIC HEARTH · SINTRA · 2025            [✕]
   ├─ body    ├─ figure  · main photo (Pexels w=1200, object-fit cover, aspect 3:2)
   │          │            caption: 01 / 03  STONE FIREBOX UNDER LIME-WASHED SHELVES
   │          └─ aside   · title (Fraunces 800) · brief · note
   │                        meta 2×2: Program / Place / Year / Area
   │                        3 thumbnail buttons (w=320) — active has coral ring
   └─ footer  · ← PREV 06 Signal Mantel   TALLOW & STONE — HEARTH STUDIO   02 Coral Niche NEXT →
```

### 6.2 Behaviour (all implemented in `ProjectDialog.jsx` / `App.jsx`)

- Opens with native `dlg.showModal()` → top layer, inert background, `:modal` state, built-in focus trap.
- Backdrop: `::backdrop` radial indigo dim (no blur filter — see §9.4). Clicking the backdrop
  (`e.target === dialog`) closes.
- Close: ✕ button (`dialog-close`), Escape (native cancel → `close` event), backdrop click.
- Step: Prev/Next buttons wrap around 6→1 and 1→6; `ArrowRight` / `ArrowLeft` step while focus is inside
  the dialog. Changing work resets the photograph to index 0.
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

## 7 · Content model — 6 works, 18 photographs (+ 1 hero photo, 1 cut-out source)

All six works, their copy and their photographs are original pairings; photo IDs are real Pexels assets
verified HTTP 200 `image/*` and loaded in Chromium.

| # | Work | Program | Place | Year | Area | One-line brief | Pexels IDs (cover · alt 1 · alt 2) |
|---|---|---|---|---|---|---|---|
| 01 | **Brasa Hall** | Monolithic hearth | Sintra | 2025 | 62 m² | A fifteen-tonne limestone hearth cut to a single ember slot. | 28345539 · 5472333 · 33750916 |
| 02 | **Coral Niche** | Linear fireplace | Lisbon | 2025 | 4.2 m | A lime-plaster niche holding one long line of flame. | 13207063 · 29584556 · 8730747 |
| 03 | **Lintel House** | Hearth room | Alentejo | 2024 | 140 m² | A chalk-white room folded around a deep stone hearth and one long window. | 35982110 · 38251364 · 20773072 |
| 04 | **Tallowed Vessel** | Fire vessel | Porto | 2024 | 38 cm | A hand-thrown ring vessel that holds a single flame. | 10705509 · 14563977 · 28486148 |
| 05 | **Ash Colonnade** | Heated walk | Évora | 2023 | 24 m | A sun-cut stone walk that stores the day's heat for the evening. | 31711525 · 10180162 · 38237513 |
| 06 | **Signal Mantel** | Brass fire tools | Lisbon | 2023 | 3 pieces | Cast-brass fire tools and a candelabra for the mantel. | 6873894 · 38800613 · 5858233 |

Hero background: Pexels **#10180162** (`w=2000`, also the second photograph of Ash Colonnade).
Hero cut-out source: Pexels **#4203100** (`w=2600`).
Unique Pexels IDs in the build: **19** (18 photograph IDs + the cut-out source).

Photo URL helper (`src/data/projects.js`):

```js
export const photo = (id, w = 1200) =>
  `https://images.pexels.com/photos/${id}/pexels-photo-${id}.jpeg?auto=compress&cs=tinysrgb&w=${w}&fm=jpg`;
```

`&fm=jpg` is pinned on every URL because Pexels serves AVIF to Chrome by default and large AVIF files can
fail to paint in headless Chromium. Widths: hero background `w=2000` · plate covers `w=960` · dialog main
`w=1200` · dialog thumbnails `w=320` · cut-out source `w=2600`.

---

## 8 · Responsive behaviour

| Breakpoint | Hero | Work grid | Dialog |
|---|---|---|---|
| **1440 × 900** | Full 4-plane stage; title 196px; cut-out 414px tall at 78.5 % left; bar 3 cells + pill | 12-col zig-zag 4/8 · 7/5 · 5/7 | 1240px centred panel, two columns |
| **1024 × 768** | Same stage; title 129px; cut-out ~323px tall at 79 % | 6-col rhythm (2+4 / 4+2 / 2+4) | single column stacked |
| **861–1100px** | Medium stage, cut-out 42vh, title 12.6vw | 6-col rhythm, plates beneath | single column stacked |
| **≤ 860px** (e.g. 768×1024, 390×844) | Stage `100svh`; vessel floats **above** the type block (JS-anchored, `--l4-bottom-narrow`), cut-out 31vh max; title `clamp(56px, 20vw, 108px)`; bar keeps Hearths + cue | single column (≤680px) | full-screen sheet `100dvh` (≤620px) |
| **844 × 390** (landscape) | Stage `100svh`; title `min(11.4vw, 31vh)` → 96px; cut-out 58vh at 80 %; bar shows Hearths + cue | 6-col rhythm, plates beneath | compact 2-col sheet, full-height photo, thumbs kept |
| **Reduced motion** | No loop, `--px/--py/--sy = 0`; orbit + glow animations off | no tilt; hover colour changes only | dialog opens with no animation |

A geometry probe (`tallow-verify/geom.mjs`) measured title rows, kicker, lede, cut-out, bar cells and cue
across **17 viewports** (1920×1080 → 320×640, plus 844×390 / 667×375 / 568×320): **17/17 no overlap,
no clipping, no overflow**, 0 px horizontal scroll everywhere.

---

## 9 · Verification

### 9.1 Static asset checks

- **Pexels URLs:** **52/52** URL variants used by the build (18 photo IDs across `w=960 / 1200 / 320` +
  the hero `w=2000`) returned **HTTP 200 `image/jpeg`** in a sequential GET audit
  (`tallow-work/pexels-check.json`); the cut-out source **#4203100** at `w=2600` also returned 200
  (297 kB). Every image on the page (`naturalWidth > 0`) checked in Playwright — hero background 2000px,
  cut-out 1165×1229 data URI, six 960px covers, dialog main 1200px and three 320px thumbnails.
- **Fonts:** `document.fonts.check()` true for Fraunces 800/900, Instrument Sans 400/500, DM Mono 400/500;
  zero requests to Google Fonts / Fontshare / CDNs from the app; built bundle has 0 `googleapis` /
  `gstatic` / `fontshare` strings, 4 inlined `@font-face` data URIs.
- **Cut-out alpha:** 1 enclosed transparent region (ring hole) 176,718 px, centre α = 0, body α > 200
  (`tallow-work/photos/cut/ring-stats.json`, re-checked live on a canvas in Playwright).
- **Palette audit:** 14 hex values in `src/styles/*.css`, **0 warm-family**; body background =
  `rgb(6, 7, 20)`.

### 9.2 Playwright matrix — `tallow-verify/verify.mjs`

Run per viewport: `VP=desktop|mobile|landscape|reduced ./runvp.sh <vp>` (live: prefix `URL=https://<id>.csb.app/`).

Each run checks: 0px horizontal overflow, 4-plane stage presence, title text/font/size/bounds, cut-out
loaded at 1165×1229, cut-out inner-hole α = 0, background loaded, self-hosted fonts, palette, header
entries + live Lisbon clock, no font CDN requests, Hover-Delta (hero planes + plate tilt), 6 plates with
Pexels covers (none wider than the viewport), 6/6 covers loaded, native dialog modal open, count/title,
image loaded, rect inside viewport, scroll lock, focus inside, neighbour labels, thumbnail swap, Next,
`→`, `←`, Prev wrap, Escape close + focus restore, backdrop close (or Escape on full-screen sheet),
✕ close, two-line footer, brand back-to-top, reduced-motion flags and disabled animations, Zero-CLS,
zero application console/page errors.

### 9.3 Latest results — live `https://wf467g.csb.app/`

| Viewport | Mode | Checks | Failed | CLS | App console / page errors |
|---|---|---|---|---|---|
| 1440 × 900 | normal | **43 / 43** | 0 | 0.00000 | 0 |
| 390 × 844 | normal | **43 / 43** | 0 | 0.00000 | 0 |
| 844 × 390 | normal (landscape) | **43 / 43** | 0 | 0.00000 | 0 |
| 1440 × 900 | `prefers-reduced-motion: reduce` | **41 / 41** | 0 | 0.00000 | 0 |
| **Total** | | **170 / 170** | **0** | **0.00000** | **0** |

JSON proofs: `tallow-verify/verify-{desktop,mobile,landscape,reduced}-live.json`. The same four suites
also pass against the local `dist/` served at `http://127.0.0.1:4406/` (same counts, CLS 0.00000;
`verify-{desktop,mobile,landscape,reduced}.json`).

- **Overflow:** `document.documentElement.scrollWidth − clientWidth = 0` on every viewport, before and
  after opening the dialog.
- **Hover-Delta (hero):** moving the pointer from 14 % / 24 % to 86 % / 76 % of the stage changes `px/py`
  by more than 0.6 and moves all four planes at distinct speeds; L4 translates and rotates on all three
  axes (`matrix3d` delta > 0.08) — the cut-out travels furthest on desktop and still tilts on phone and
  landscape.
- **Hover-Delta (plate):** hovering plate 01 at 78 % / 32 % sets `--rx ≈ 1.4°`, `--ry ≈ 2.8°`, lifts the
  frame 8 px, turns the arrow badge `rgb(244, 63, 94)`, zooms the image (`matrix(1.0…`) and lifts the
  cool photo grade.
- **Zero-CLS:** `PerformanceObserver('layout-shift')` runs from document start across load, scroll-through
  and dialog open / step / close — total CLS **0.00000** (0 entries) on every viewport, local and live.
- **Network:** the served bundle contains zero `googleapis` / `gstatic` / fontshare / jsDelivr / unpkg
  strings. On live `csb.app`, CodeSandbox's own preview chrome injects an Inter UI stylesheet from Google
  Fonts (host-origin noise, 3 requests); the harness filters exactly that host noise in LIVE mode — the
  app itself makes zero font-CDN requests.
- **Dialog flow:** native `showModal()`, `:modal` true, scroll locked, focus inside; thumbnails swap main
  photo + caption (→ #5472333, `02 / 03`); Next → Coral Niche, `→` Lintel House, `←` back, `←` Brasa Hall,
  `←` wraps to Signal Mantel 06 / 06; Escape closes and returns focus to the last-viewed plate; backdrop
  click closes on desktop/tablet, ✕ closes, Escape closes the full-screen phone sheet; all three close
  paths restore focus and unlock scroll.

### 9.4 Notes from the build

- **CLS chase (mobile live):** the first live mobile run scored CLS 0.00973 with one shift entry. The
  source was the narrow-stage anchor: the CSS fallback (`39vh`) painted first, then `useEffect` wrote the
  measured `--l4-bottom-narrow` 18 px higher, and the font swap also re-wrapped the kicker. Two fixes:
  (1) `src/main.jsx` pre-loads the six font faces via `document.fonts.load()` before mounting React;
  (2) the anchor measure runs in `useLayoutEffect` (before paint) instead of `useEffect`. CLS is now
  **0.00000** on all four viewports, local and live.
- **Vessel/type collision tuning:** at first pass the 244 px title ran under the vessel and the phone
  vessel sat behind `TALLOW`. The desktop title was reduced to `clamp(64px, 13.6vw, 196px)` with the
  cut-out moved to 78.5 % / 46vh; on ≤ 860px the vessel now lives above the text block and is anchored
  by measurement. The 17-viewport geometry probe guards all of this.
- **Plate wash calibration:** the first coral wash (`rgba(225,29,72,.4)` over the whole frame) tinted
  every photograph pink. It was replaced with a cool indigo scrim plus a small coral corner bloom, and
  plate 02's cover framing was set to `object-position: 50% 82%` so the ribbon flame sits on the lower
  third of the 16:10 frame.
- **Physical media quirks:** this 4 GB container occasionally hits PID/thread limits while parallel
  agents run Chromium (`Cannot fork`, `pthread_create: Resource temporarily unavailable`); `runvp.sh` and
  `shotv.sh` retry on those signatures.
- **Dialog reliability:** the native `<dialog>` opens with **no CSS animation** and a flat radial backdrop
  dim (no blur filter, no large blurred shadow) — reliable in headless software compositing, and crisp.
- **Compositing cost:** `will-change`, large `filter: blur()` layers, `backdrop-filter` chips and
  `mix-blend-mode` overlays were kept off the scroll path; the stage loop already stops via
  `IntersectionObserver` once the hero leaves the viewport.
- **Smooth-scroll test crash:** verification scripts set
  `document.documentElement.style.scrollBehavior = 'auto'` before scrolling (the site keeps smooth anchor
  scrolling for real visitors).

---

## 10 · Run, build, deploy, remix

```bash
# 1 · local dev
cd templates/tallow-stone-v2
npm install
npm run dev            # http://localhost:5173

# 2 · production build → dist/ (3 text files)
npm run build

# 3 · local verification (uses Playwright Chromium)
cd /workspace/tallow-verify
./runvp.sh desktop     # 1440×900
./runvp.sh mobile      # 390×844
./runvp.sh landscape   # 844×390
./runvp.sh reduced     # 1440×900 + prefers-reduced-motion

# 4 · deploy static dist to CodeSandbox Define API (text-only sandbox)
python3 /workspace/tallow-verify/deploy.py

# 5 · live verification + screenshots
URL=https://<sandbox_id>.csb.app/ ./runvp.sh desktop
URL=https://<sandbox_id>.csb.app/ node liveshot.mjs   # writes downloads/tallow-stone-v2-live.png + -plates.png
```

**Remix guide — swap the studio without touching layout:**

1. Palette: edit the tokens at the top of `src/styles/base.css` (`--indigo*`, `--coral*`, `--chalk`,
   `--slate`). All gradients, glows, washes and hairlines derive from them.
2. Type: replace the WOFF2 files in `tallow-work/fonts/` and re-run `tallow-work/fetch_fonts.py` +
   `tallow-work/build_fonts.py` (or edit the `@font-face` names in `src/fonts.css`), then update
   `--font-display` / `--font-body` / `--font-mono` and the six `FACES` strings in `src/main.jsx`.
3. Copy: `src/data/projects.js` holds the studio block, hero photo, six works, their photo IDs, captions
   and metadata — every visible string except UI micro-labels lives there.
4. Cut-out: drop a new transparent PNG/WebP into `tallow-work/photos/cut/`, run the same rembg
   `isnet-general-use` + largest-component + cool-chalk grade pipeline (`tallow-work/mkcut.py`), and
   regenerate `src/data/cutout.js`. Update `--hole-y` (and `HERO.cutout.w/h`) if the new object's centre
   of interest is not at 58.1 % height.
5. Other professions: the stage + plates structure suits architecture, interiors, industrial design,
   lighting, landscape, ceramics, brasswork, hospitality or photography — change work programs/places
   and photo sets; keep six plates and one line of copy per work to preserve the lean rhythm.

---

## 11 · Keyword & typo-alias block (for site search)

Use this block to match free-text queries in the master template search, including misspellings.

**Primary keywords**
`Tallow & Stone` · `Tallow and Stone` · `Tallow & Stone v2` · `Tallow Stone portfolio` ·
`Indigo & Coral` · `Indigo and Coral` · `Deep Indigo & Signal Coral` · `Architectural Hearth Studio` ·
`architectural hearth studio portfolio` · `hearth studio` · `fireplace designer portfolio template` ·
`stone fireplace portfolio` · `sculpted hearth studio` · `lime plaster interior portfolio` ·
`stone and lime architecture` · `fire vessel` · `ring vessel` · `ceramics and brass objects` ·
`brutalist concrete hero` · `brutalist architecture portfolio` · `minimal dark portfolio` ·
`dark cool portfolio template` · `indigo portfolio template` · `coral accent portfolio` ·
`signal coral` · `deep indigo` · `crisp chalk` · `cool slate` · `real photo portfolio template` ·
`4-plane 3D parallax` · `four plane parallax hero` · `cursor-driven depth` · `hover tilt portfolio` ·
`rembg cutout hero` · `transparent cutout centrepiece` · `ring vase hero` · `vessel cutout hero` ·
`inner negative space transparent` · `oversized display typography` · `Fraunces display` ·
`Instrument Sans` · `DM Mono` · `React 18 Vite 5.4 portfolio` · `Vite React portfolio template` ·
`single page portfolio` · `lean visual-first portfolio` · `native dialog project sheet` ·
`bottom editorial bar hero` · `full-bleed stage hero` · `visual-first project plates` ·
`six project plates` · `zig-zag editorial grid` · `Pexels real photography` · `self-hosted WOFF2 fonts` ·
`zero Google Fonts` · `CodeSandbox static deploy` · `Lisbon design studio` · `Portuguese architecture` ·
`2026 portfolio template` · `minimal editorial portfolio` · `architecture project gallery` ·
`design studio one page` · `cinematic dark UI` · `hearths and fireplaces` · `stone masonry studio`

**Common typo / alias variants**
`tallow and stone` · `tallow & ston` · `tallow and ston` · `talo and stone` · `talo stone` ·
`tallowstone` · `tallow-stone` · `tallow-stone-v2` · `tallowstone v2` · `tallow & stone 2` ·
`tallow & stone v1` · `tallow n stone` · `tallow and stone design` · `tallow stoned` · `talow stone` ·
`talllow stone` · `tallow & stoe` · `tallow studio` · `tallow stone lisbon` ·
`indigo n coral` · `indigo coral palette` · `indigo & corral` · `indigo and corral` · `indego coral` ·
`indigo & koral` · `signal corral` · `signal coral hex` · `f43f5e` · `060714` ·
`architecural hearth studio` · `architectural harth studio` · `architectual hearth` · `hearth studioo` ·
`heath studio` · `harth and stone` · `hearth architecture studio` ·
`portfollio` · `portfolo` · `portfolia` · `portpholio` · `portofolio` · `protfolio` · `portfólio` ·
`paralax` · `parralax` · `paralllax` · `parallex` · `parrallax` · `4 plane` · `4plane` · `four-plane` ·
`interative` · `intractive` · `interective` · `hover efect` · `hover tilt card` ·
`cutout hero` · `cut out centerpiece` · `rem bg` · `remgb` · `transparant cutout` ·
`transparent background hero` · `negative space cutout` · `donut vase` · `ring vase cutout` ·
`minimal portfolo` · `minmal portfolio` · `dark portoflio` · `dark mode portfolio template` ·
`react18` · `react js portfoloo` · `vite5` · `vite 5.4` · `tailwind free portfolio` · `css only portfolio` ·
`real photo template` · `real photography website` · `pexels portfolio template` · `pexels photos` ·
`fraunces font` · `fraunses` · `instrument sans font` · `instrument sans serif` · `dm mono font` · `dmmo` ·
`visiual first` · `visual first portfolio` · `lean portfolio template` · `one pager designer portfolio` ·
`brasa hall` · `coral niche` · `lintel house` · `tallowed vessel` · `ash colonnade` · `signal mantel` ·
`tallow & stone indigo coral` · `template tallow stone v2` · `templates/tallow-stone-v2`

---

## 12 · Credits & licences

- **Photography:** 19 real, free-licence Pexels photographs (IDs listed in §7 and in `src/data/projects.js`) —
  Pexels licence, free for commercial use, no attribution required; credits listed here as good practice.
  Photographers include kaboompics (#4203100, hero cut-out source), Nikita Grishin (#10180162, hero
  background), Vale Bocchi (#28345539), Ryutaro Tsukata (#5472333), Andre Moura (#33750916), Aviz Media
  (#13207063), Shahril Sharif (#29584556), Chris F (#8730747), Juan Pablo Daniel (#35982110), Magda
  Ehlers (#38251364), C.L. Russell (#20773072), Lara (#10705509), Onur Kaya (#14563977, #28486148), Sami
  Raad (#31711525), Plato Terentev (#38237513), Pavel Danilyuk (#6873894), #artdjartem (#38800613) and
  cottonbro studio (#5858233).
- **Cut-out:** derived from Pexels #4203100 with `rembg` (`isnet-general-use`), largest-component keep,
  alpha levels + feather, cool-chalk grade, WebP q88.
- **Fonts:** Fraunces — Undercase Type / Phaedra Charles, SIL OFL 1.1; Instrument Sans — Rodrigo
  Fuenzalida, SIL OFL 1.1; DM Mono — Colophon Foundry, SIL OFL 1.1 (all via Google Fonts, self-hosted as
  WOFF2 data URIs).
- **Framework:** React 18.3.1 (MIT), Vite 5.4.21 (MIT), @vitejs/plugin-react 4.7 (MIT).
- **Code, copy, work names, captions, interface microcopy:** original, authored for this template.
- **Reference discipline:** layout, motion and interaction were designed from scratch for Tallow & Stone
  v2; no names, copy, images or assets from any third-party studio site are copied.

---

## 13 · Change log

| Date | Version | Note |
|---|---|---|
| 2026-12-04 | v1 | Early-December `templates/tallow-stone/` leftover (not present in this workspace snapshot). |
| 2026-12-20 | **v2.0** | Complete fresh redesign in `templates/tallow-stone-v2/` (React 18 + Vite 5.4): Deep Indigo & Signal Coral palette, full-bleed 4-plane real-photo 3D parallax hero with bottom editorial bar, `rembg` chalk ring-vessel cut-out with verified transparent inner ring hole (α = 0), six editorial hearth/object plates, native `<dialog>` inspection, two-line footer, deep analytic typo-tolerant README. Deployed live at https://wf467g.csb.app/ (170/170 live checks, CLS 0.00000). |
