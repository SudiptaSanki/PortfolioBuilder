# Halcyon Lab — Amber-Gold & Obsidian Optical Lab (v2)

A **lean, visual-first redesign** of the early-December *Halcyon Lab* leftover (`templates/halcyon-lab/`, left untouched) — now a one-room **optical instruments atelier in Delft** that cuts brass microscopes, grinds prisms and tests bench optics. Built with **Vue 3.5 + Vite 5.4**, six real Pexels photographs (`&fm=jpg`, all HTTP 200), a **`rembg` brass microscope cutout** with its inner negative space verified transparent, an **index-first `01`–`06` hero directory over a 4-plane 3D parallax stage**, six visual-first optical plates opened in a clean native `<dialog>` inspector, and a two-line lab footer. Zero info bloat.

> **Tagline:** *Light, measured.* — Brass microscopes, ground prisms and bench optics, cut and coated in one Delft workshop.

| | |
|---|---|
| **Live preview** | **https://gqh6z4.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/gqh6z4 |
| **Stack** | Vue 3.5.13 · Vite 5.4.21 · @vitejs/plugin-vue 5.2.4 · plain CSS (4 files → one bundled stylesheet) · zero runtime dependencies beyond Vue |
| **Routes** | Single lean page: `#top` index-first hero directory → `#plates` six optical plates → 2-line footer. Plate inspection is a native `<dialog>` top-layer modal (no router, no page bloat) |
| **Source folder** | `templates/halcyon-lab-v2/` |
| **Old v1 folder** | `templates/halcyon-lab/` — **not edited** (file mtimes unchanged from 2026-12-08; older master zips never break) |
| **Build** | `npm install && npm run build` → `dist/` (3 text files: `index.html` + one CSS bundle + one JS bundle; every photo, the cutout and all fonts are inlined as data URIs — deployed as `{"template":"static"}` via the CodeSandbox Define API) |
| **Verification harness** | `halcyon-v2-verify/` — `verify.mjs` (267-check Playwright suite), `deploy.py`, `liveshot.mjs`, `stitch.py`, `serve.mjs`, `runv.sh` |
| **Final live check** | **267 / 267** checks across `1440×900`, `390×844`, `844×390`, and `prefers-reduced-motion` — **0 failed, 0 app errors, 0 px horizontal overflow, CLS = 0.000** |
| **Screenshots (from the live URL)** | `downloads/halcyon-lab-v2-live.png` (1440 × 3155, full live page) · `downloads/halcyon-lab-v2-plates.png` (1440 × 2151, live plates section) |
| **Archive** | No `.zip` created (per brief). `scheduled-actions/🎨-daily-design-research-and-parallel-builds/notes.md` not edited (per brief) |

---

## 1. What was built (and what was deliberately left out)

**On the page — exactly three bands:**

1. **Hero + index-first directory** — fixed-height full-bleed stage with a 4-plane depth stack (real photo → atmosphere → editorial copy → `rembg` brass microscope cutout) and, across its lower half, the **numerically indexed `01`–`06` directory** of all six optical plates. Hovering or focusing a row previews its plate photo on the stage; clicking (or Arrow keys) commits the selection; a mono readout line under the list tracks the active plate. Two CTAs sit bottom-right: `Open the plates ↓` (Electric Gold) and `Enquire` (ghost mailto).
2. **The Archive — six visual-first optical plates** — a staggered 12-column editorial grid of six full-bleed photo plates (varied aspect ratios `16/10 · 4/3 · 2/3 · 3/4 · 4/5 · 21/9`), each carrying only a plate-number pill, an inspect chip, a title and a one-line mono datum. Clicking any plate opens a **native `<dialog>` inspector**.
3. **Two-line lab footer** — address line + contact/credits line. Nothing else.

**Deliberately excluded (zero info bloat):** multi-page routes, effect playgrounds, canvas animation loops, season-swap toys, dense spec tables, filter bars, pricing walls, testimonials, audio players, WebGL/Three.js scenes, Google Fonts links, marquees and any section beyond hero + plates + footer. The only prose on the page is one 15-word hero lede, one short italic strap and one 1–2 line note inside the inspector.

**What the v2 identity is:** Halcyon Lab is an *optical lab* — not an interaction studio. The v1 site's interactive effects (Galaxy Reveal, Sky Tear, pixel pond…) were its own brief; the v2 brief asked for a lean, real-photo, visual-first portfolio on a new palette, so the whole content and visual system was rewritten around brass optics, prisms and laser benches.

---

## 2. Hero architecture — Index-first `01`–`06` directory over a 4-plane 3D parallax stage

> One of the eight sanctioned non-split hero architectures: **index-first directory**. It is **not** a left-text / right-image split — a full-bleed photo stage carries every layer, and the numbered index is the primary structure across the lower half.

### The four depth planes (desktop)

The stage is a single `position:absolute; inset:0` layer with `perspective: 1400px; perspective-origin: 50% 42%`. Each plane is its own transformed element; the directory (`.hero-directory`) sits above the stage in normal flow (`z-index: 6`) so its buttons stay crisp, hit-testable and pixel-aligned.

| Plane | Transform & drift | Content | Source |
|---|---|---|---|
| **L1 — Photo** | `translateZ(-180px) translate3d(var(--mx) * -12px, var(--my) * -8px + var(--sy) * 0.45px, 0) scale(1.2)` · `inset: -4%` | Six stacked real photographs (one per directory row), crossfading at `opacity 0.9s ease`; the active plate is at opacity 1 | 6 graded Pexels JPEGs (data URIs) |
| **L2 — Atmosphere** | `translateZ(-90px) … var(--mx) * 8px, var(--my) * 6px + var(--sy) * 0.7px … scale(1.08)` | Amber radial glow (two pools), 72 px calibration grid masked to the right, concentric reticle SVG (r 86 / 168 / 252 + crosshair + corner ticks) | Pure CSS + inline SVG (no raster) |
| **L3 — Editorial copy** | `translate3d(var(--mx) * 4px, var(--my) * 3px + var(--sy) * 0.14px, 0)` — no Z scale, so the left edge stays exactly on `--pad-x` | Kicker (`Optical Instruments — Delft · Est. 2019`), `HALCYON` wordmark in Archivo 800 (`clamp(64px, 11.4vw, 168px)`) with an amber `LAB` tag, italic Bodoni accent `Light, measured.`, 15-word lede | Live DOM (real text for a11y) |
| **L4 — Cutout** | `translateZ(140px) translate3d(var(--mx) * 16px, var(--my) * 11px + var(--sy) * 0.95px, 0) rotateY(var(--mx) * 9deg) rotateX(var(--my) * -6deg)` | **`rembg` brass microscope** (`768 × 1040` WebP, transparent alpha) with amber halo + soft drop shadow and caption `FIG. 04 — BRASS MICROSCOPE` | `src/assets/microscope-cutout.webp` (Pexels 12236834) |
| Veil (`::after`) | Static, `z-index: 2` | Obsidian gradient (0.86 → 0.48 → 0.97) + amber radial tint at 80 % / 38 % — keeps frost copy legible over every plate photo | CSS |

**Layering rule.** `.hero-stage` is *not* `transform-style: preserve-3d`; each plane flattens into the stage's stacking context in DOM/z-index order (photos 1 → veil 2 → atmosphere 3 → copy 4 → cutout 5). That keeps hit-testing trivial (the stage is `pointer-events: none`) and avoids the top-layer compositor pitfalls noted in §12.

### Pointer + scroll motion

- **Pointer parallax** (`window` `pointermove`, mouse only): a rAF loop lerps normalised cursor `-1…1` into `--mx` / `--my` with time-based exponential easing `k = 1 − e^(−11·dt)` (converges in ~450 ms at any frame rate). `pointerleave` / `blur` returns to `0`.
- **Scroll parallax**: one rAF-throttled scroll listener writes a single unitless `--sy` (0 → 44) from hero progress `−rect.top / height`, and the four planes consume it at `0.45× / 0.7× / 0.14× / 0.95×`.
- **Reduced motion**: `useReducedMotion()` skips every listener on mount and the CSS pins `--mx: 0; --my: 0; --sy: 0 !important` and `transform: none !important` on all four planes — the composition is identical at rest, with zero motion.

### Index-first directory behaviour (`01`–`06`)

- Six real `<button class="dir-row">` rows inside `<ol aria-label="Optical plate index">`: `01 · Amber Objective · 50 MM · F/2.8 · PL. 01 ↗`, etc. Row grid: `44px | 1fr | auto | 54px | 20px`; 6 × ~41 px = 246 px tall at 1440.
- **Select vs preview**: each row carries `aria-pressed`. Hover or keyboard focus sets `preview` (L1 crossfades to that plate, row takes a faint gold tint + 0.55-opacity amber bar, readout follows via `aria-live="polite"`); leaving restores the committed plate. Clicking commits (`is-selected`: 10 % gold wash, amber 2 px bar, amber-bright title, arrow shifts). ArrowDown / ArrowUp roving: selects + focuses the next/prev row.
- **Readout line**: `Plate 01 — Amber Objective · 50 mm · f/2.8 · 7 elements` (datum span hidden ≤ 860 px so mobile never truncates).
- **Hover-delta** (measured): row background `rgba(0,0,0,0) → rgba(245,158,11,0.07)`, `padding-left 8px → 14px`, row title `rgb(248,250,252) → rgb(251,191,36)`, number → `rgb(245,158,11)`.

### Cutout geometry (desktop, at rest)

- Un-transformed box: `height clamp(290px, 48vh, 448px)` (432 px at 900), `aspect-ratio 768/1040` (319 px wide), `right clamp(24px, 6.6vw, 100px)` (95 px), `top clamp(76px, 12vh, 120px)` (108 px).
- After the `translateZ(140px)` perspective projection (×1.111 about the 50 %/42 % origin): measured box **x 1047–1424, y 78–559** — inside the viewport with 16 px margin at rest and ≤ 1431 px at the furthest cursor position; its bottom clears the directory top (605 px) by 46 px. With the modal open the planes flatten (see §12).

### Responsive hero

| Breakpoint | Behaviour |
|---|---|
| Desktop (> 860 px) | Full-height hero (`100svh`, max 980 px); 70 %-wide copy plane top-left; directory bottom grid `1fr / minmax(210px, 300px)` with CTAs right-aligned; cutout right, 432–448 px |
| Tablet / phone (≤ 860 px, incl. 390 × 844) | Copy plane 66 % wide, wordmark `clamp(46px, 14.4vw, 76px)`, kicker 8 px; cutout moves to the right of the lede (`top: 168px; right: 26px; height ≈ 186px`), clear of the H1, accent and lede (verified: word bottom 147.6 ≤ cutout top 147.3 + 2; lede right 174 < cutout left 230); directory becomes a single column of rows (`34px | 1fr | 18px`, tag/plate hidden), CTA row left-aligned; hero still fits one 844 px viewport (dir 507–726, actions end 824) |
| Landscape phone (844 × 390, `max-height: 520px`) | Copy top 64 px, wordmark ~44 px, lede hidden; cutout `top 76px; right 56px; height 140px` (clears the header pill); directory becomes a **2-column × 3-row grid** (25 px rows) beside right-aligned CTAs; hero exactly 390 px tall |

---

## 3. Palette — Electric Amber-Gold & Obsidian Slate (never cream / bone / terracotta)

| Token | Hex | Share | Role |
|---|---|---|---|
| `--obsidian` | `#07090D` | ~60 % | Page ground, hero ground, plates section base |
| `--obsidian-2` | `#0A0E15` | — | Dialog surface, plate placeholder |
| `--obsidian-3` | `#101722` | — | Reserved deep surface (hover wells) |
| `--amber` | `#F59E0B` | ~8 % | **Electric Gold** — primary CTA, active row bar, numerals, rules, focus ring, italic accents, icon stroke |
| `--amber-bright` | `#FBBF24` | — | Hover fill, selected title, plate index pill |
| `--amber-deep` | `#D97706` | — | Reserved pressed state |
| `--ink` | `#150E02` | — | Text on gold (CTA labels, chips) |
| `--frost` | `#F8FAFC` | ~28 % | **Crisp Frost** — wordmark gradient, headings, titles, body emphasis |
| `--pewter` | `#94A3B8` | ~4 % | **Cool Pewter** — secondary copy, kickers, mono metadata, hairlines |
| Footer | `#05070A` | — | Near-obsidian footer ground with `rgba(148,163,184,0.15)` top hairline |

- **60-30-10**: obsidian ground 60 %, frost/pewter type + photography 30 %, electric gold 10 % (only where an instrument would put signal: active row, CTA, numerals, rules, focus).
- Hairlines are `rgba(148,163,184,0.22)` and `rgba(148,163,184,0.14)`; gold glows are `rgba(245,158,11,0.1–0.42)`.
- **No warm cream, bone, espresso or terracotta anywhere.** The photography is graded *toward* obsidian/amber in Python (§9), not tinted with a cream cast.
- Verified computed values: body/hero `rgb(7, 9, 13)`, CTA `rgb(245, 158, 11)` with `rgb(21, 14, 2)` ink, sub copy `rgb(148, 163, 184)`, footer `rgb(5, 7, 10)`, selected row `rgba(245, 158, 11, 0.1)`.

---

## 4. Typography — self-hosted WOFF2, zero Google Fonts CDN

All faces are inlined as base64 WOFF2 data URIs in `src/assets/fonts.css` (245.1 kB CSS / 182.4 kB raw WOFF2, built by `halcyon-v2-work/build_fonts.py`). No `fonts.googleapis.com`, `fonts.gstatic.com`, Fontshare or Typekit request exists at runtime; 7/7 faces report `loaded` in Chromium.

| Face | Weights / style | Licence | Used for |
|---|---|---|---|
| **Archivo** (variable) | `100 900` normal | SIL OFL 1.1 (Omnibus-Type) | `HALCYON` wordmark (800), section H2 (700), directory titles (600), plate titles (600), dialog title (600) |
| **Bodoni Moda** (variable italic) | `400 900` italic | SIL OFL 1.1 (Owen Earl / indestructible type*) | `Light,` accent, `optical bench.` H2 accent, dialog strap |
| **Switzer** | `400 / 600 / 700` | Fontshare ITF Free Font Licence (Indian Type Foundry) | Body copy, nav, buttons, plate meta labels, dialog facts |
| **Commit Mono** | `400 / 700` | SIL OFL 1.1 (Eigil Nikolajsen) | Kickers, directory index numerals, `PL. 0x`, readout, plate sub-line, footer |

- Wordmark treatment: `HALCYON` uses an Archivo 800 gradient clip (`#fff → #F8FAFC → #B8C2CF`) with an amber `LAB` tag set at `0.2em` with `0.24em` tracking, baseline-padded to sit on the cap line.
- Fonts are held behind the `html.fonts-ready` gate in `index.html` (`#app { opacity: 0 }` until `document.fonts.ready` + two rAFs, with a 2.6 s safety timeout), so the first paint uses real metrics and CLS stays 0.000.

---

## 5. The Archive — six visual-first optical plates + `<dialog>` inspector

### The grid (desktop 1440 ≥ 981 px)

`grid-template-columns: repeat(12, minmax(0,1fr))`, column gap 20 px, row gap 36 px, `align-items: start`:

| Plate | Slot | Aspect | Margin-top | Desktop box (1440) |
|---|---|---|---|---|
| 01 Amber Objective | cols 1–7 | 16 / 10 | 0 | 766 × 484 |
| 02 Prism Study | cols 8–12 | 4 / 3 | 74 px | 540 × 405 |
| 03 Microscope No. 4 | cols 1–4 | 2 / 3 | 8 px | 440 × 660 |
| 04 The Bench | cols 5–8 | 3 / 4 | 84 px | 440 × 586 |
| 05 Lens Element | cols 9–12 | 4 / 5 | 34 px | 440 × 550 |
| 06 Laser Table | cols 2–11 | 21 / 9 | 8 px | 1,110 × 476 |

- **Reveal**: each `.plate-cell.reveal` fades/rises 22 px with a 80 + 70·i ms stagger via `IntersectionObserver` + a rAF scroll sweep, so anchor jumps and End-key scrolls never leave a plate hidden. Reduced motion shows every plate immediately (opacity 1, transform none).
- **Hover-Delta (measured)**: `transform none → translateY(-6px)`; `border-color rgba(148,163,184,0.22) → rgba(245,158,11,0.72)`; `box-shadow` gains `0 22px 50px rgba(0,0,0,.55)` + 42 px gold halo; image `scale(1) → 1.05`; Inspect chip `opacity 0 → 1` (always visible ≤ 560 px); title underline `scaleX(0) → scaleX(1)`; arrow shifts `+2px, -2px`.
- **Keyboard**: each plate is a `<button>` with `aria-label="Inspect plate 01: Amber Objective, 2026 — Black-anodised prime"` and a 2 px Electric Gold `:focus-visible` outline (4 px offset).
- **Responsive**: ≤ 980 px → 2 columns (lead plate 01 and panorama 06 span both columns; 02/03 and 04/05 pair; all offsets reset). ≤ 560 px → one column, 22 px gaps, 350 px-wide plates.

### Native `<dialog>` inspector

- `<dialog class="plate-dialog">` opened with `showModal()`; `aria-labelledby` points at the title; `html.is-modal-open` sets `overflow: hidden`.
- Desktop shell: `min(1080px, 92vw)`, `max-height: 90svh`, grid `1.12fr / 0.88fr` — left full-bleed photo (`min-height: 460px`, `object-fit: cover`), right body with eyebrow `PLATE 01 / 06`, Archivo title (32–52 px), Bodoni italic strap (`Fifty millimetres, seven elements.`), one short note (113–132 chars), 2 × 2 fact grid (4 `<dt>/<dd>` pairs), and `← Prev · 01 / 06 · Next →`.
- **Lifecycle**: focus lands on the Close pill; Tab stays inside the modal (native top-layer trapping); Escape, backdrop click (`e.target === dialog`) and Close all close; scroll lock is removed; focus returns to the exact plate button (`trigger.focus({preventScroll:true})`). Prev/Next wrap `01→06→01`.
- **Responsive**: ≤ 860 px → single-column dialog (`min(94vw, 560px)`), 4/3 media, body padding 20 px, internal scroll. `max-height: 520px` (844 × 390 landscape) → two-column compact shell (`min(94vw, 780px)`, media column full height, body scrolls) with Close/Prev/Next all visible and hit-testable (verified by `elementFromPoint`).
- **Compositor guard**: while `html.is-modal-open`, the hero's four planes are pinned to `transform: none` behind the 86 % backdrop — invisible to the eye, and it keeps software-rendered Chromium stable through repeated dialog cycles.

---

## 6. Header, footer, accessibility

- **Header** (`.site-head`, absolute over the hero, `z-index: 20`): animated ring mark (concentric circles + reticle ticks, gold on obsidian, inverts to ink on gold on hover) + `HALCYON LAB / OPTICAL INSTRUMENTS` wordmark lockup; right: one anchor `PLATES` (underline grows on hover) + status pill `● BENCH OPEN — 2027` (mailto, gold pulsing dot; shortens to `● OPEN 2027` ≤ 600 px). No hamburger — there is only one in-page anchor, so nothing can be a dead menu item.
- **Footer** (`.site-footer`): exactly two `<p>` lines, each a single visual line on desktop and mobile —
  1. `● Halcyon Lab — Optical Instruments · Delft, Netherlands` (mobile: `● Halcyon Lab — Delft, NL`)
  2. `Studio enquiries studio@halcyonlab.nl · © 2026 · Plates 01–06` (mobile drops the tail)
- **Accessibility**: skip link to `#plates`; one `<h1>` (sr-only full title, visible `HALCYON LAB` wordmark `aria-hidden`), one `<h2>`; decorative L1 photos `aria-hidden` + `alt=""`; the cutout carries a 150-character descriptive alt; directory rows are real buttons with `aria-pressed` and a polite live readout; plates carry descriptive alts (100–130 chars); `<dialog>` is labelled; visible `:focus-visible` gold outlines on every control; `color-scheme: dark`; `::selection` gold.

---

## 7. Real photography manifest (Pexels, `&fm=jpg`, all verified HTTP 200)

Downloaded once from `https://images.pexels.com/photos/{id}/pexels-photo-{id}.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg` (`halcyon-v2-work/photos.py`), graded in Python (`halcyon-v2-work/build_assets.py`: −12 % saturation, amber highlights +0.03 R / +0.015 G / −0.02 B, obsidian shadow cool +0.012 B, contrast +3.5 %, ×0.985), resized and re-encoded as progressive JPEG, then inlined by Vite as data URIs.

| Plate | Title | Pexels ID | Source URL | Final | Size | HTTP |
|---|---|---|---|---|---|---|
| 01 | Amber Objective | 792223 | `…/photos/792223/pexels-photo-792223.jpeg?auto=compress&cs=tinysrgb&w=1600&fm=jpg` | 1400 × 934 | 105.6 kB | 200 `image/jpeg` |
| 02 | Prism Study | 3845162 | `…/photos/3845162/pexels-photo-3845162.jpeg?…&w=1600&fm=jpg` | 1300 × 975 | 60.3 kB | 200 `image/jpeg` |
| 03 | Microscope No. 4 | 38019357 | `…/photos/38019357/pexels-photo-38019357.jpeg?…&w=1600&fm=jpg` | 1000 × 1500 | 102.1 kB | 200 `image/jpeg` |
| 04 | The Bench | 39590146 | `…/photos/39590146/pexels-photo-39590146.jpeg?…&w=1600&fm=jpg` | 1000 × 1333 | 171.6 kB | 200 `image/jpeg` |
| 05 | Lens Element | 6661343 | `…/photos/6661343/pexels-photo-6661343.jpeg?…&w=1600&fm=jpg` | 1000 × 1335 | 60.0 kB | 200 `image/jpeg` |
| 06 | Laser Table | 29746584 | `…/photos/29746584/pexels-photo-29746584.jpeg?…&w=1600&fm=jpg` | 1300 × 865 | 72.0 kB | 200 `image/jpeg` |
| cutout | Brass microscope | 12236834 | `…/photos/12236834/pexels-photo-12236834.jpeg?…&w=1600&fm=jpg` | 768 × 1040 WebP | 119.3 kB | 200 `image/jpeg` |

- 12 candidate Pexels URLs were fetched at `w=1600&fm=jpg` and logged in `halcyon-v2-work/photos/verify-hi.json` — **12/12 HTTP 200 `image/jpeg`**; the six plates above were selected for palette and subject fit (the remaining six: 39923388, 34695693, 3845161, 38716579, 12458073, 12236834 cutout source).
- Chromium audit: **13 / 13 `<img>` elements** loaded (`complete && naturalWidth > 0`) — 6 hero layer photos + 6 plate photos + 1 cutout — and all 13 are inline `data:` URIs (no runtime image host).
- Hero `object-position` values per plate: `50% 48%`, `56% 50%`, `50% 30%`, `50% 38%`, `50% 46%`, `50% 46%` (keeps the lens, prism apex, microscope head, instrument body and beam core centred in the 16:10 hero crop).

---

## 8. The `rembg` brass microscope cutout — provenance, alpha audit & inner negative space

- **Source**: Pexels **12236834** — an antique brass microscope photographed on a pale studio ground (1600 × 2400). Downloaded once, thumbnailed to 1100 × 1650.
- **Build** (`halcyon-v2-work/cut_final.py`): `rembg` with `isnet-general-use`, `post_process_mask=False`; alpha ramp tightened `(a − 30) / 225` + 0.7 px Gaussian feather to trim the white-ground halo; trimmed to bbox with 8 px pad → cut **956 × 1295**, resized to **768 × 1040**, WebP **q88, 119.3 kB** (`src/assets/microscope-cutout.webp`).
- **Alpha audit** (`halcyon-v2-work/photos/cuts/cutout-audit.json`):
  - corners `[0, 0, 0, 0]`; **49.7 % transparent** (`alpha < 16`), **42.9 % opaque** (`alpha > 200`);
  - **14 enclosed negative-space regions** (holes that do not touch the image border, each ≥ 0.01 % of the frame) were detected with `cv2.connectedComponentsWithStats` and every one of them is true transparency — e.g. the large arch gap between limb and column (7.42 % of the frame, centre 456,869): **mean alpha 0.3 / 255**, 98.7 % of pixels `< 8`; the vertical rail slots (1.39 %, 0.67 %, 0.64 %, 0.54 %, 0.43 %, 0.40 %, 0.40 %, 0.22 %, 0.13 %, 0.10 %): mean alpha 0.6–4.0; the two screw-eye holes (0.04 %, 0.03 %): mean alpha 2.3 / 4.4.
  - **In-browser check** (part of the 267-check suite): the loaded WebP is drawn to a canvas and tested at its corners plus the normalised centres of the five largest holes — all five samples return alpha `< 16`, proving the inner negative space is cleanly transparent on the shipped asset, not painted obsidian.
- **Hero presentation**: `filter: drop-shadow(0 28px 38px rgba(0,0,0,0.62))` on the image only, amber halo span behind, `aspect-ratio 768/1040`, pointer-driven `rotateY ±9° / rotateX ±6°` + `translateZ(140px)`.

---

## 9. Architecture & file tree

```
templates/halcyon-lab-v2/
  package.json  vite.config.js  sandbox.config.json  index.html  README.md
  dist/                              ← built + deployed (3 text files)
    index.html                       2,944 B
    assets/index-Cdz9OJsW.js         1,029,740 B (Vue runtime + app + 6 photos + cutout as data URIs)
    assets/style-B1jH0ldE.css        276,225 B (fonts.css 245.1 kB + 4 style files)
  src/
    main.js                          mounts Vue, imports fonts.css + 4 styles
    App.vue                          skip-link · HeroStage · PlateGrid · SiteFooter · dialog (v-model index)
    assets/
      fonts.css                      7 self-hosted WOFF2 faces as data URIs
      microscope-cutout.webp         768 × 1040 rembg brass microscope (119.3 kB)
      photos/                        plate-01 … plate-06 progressive JPEGs (571.6 kB total)
    components/
      HeroStage.vue                  header, 4-plane stage, directory, pointer + scroll parallax
      SiteHeader.vue                 ring mark, wordmark, PLATES anchor, status pill
      PlateGrid.vue                  12-col staggered grid + IntersectionObserver reveal sweep
      PlateDialog.vue                native <dialog>, focus/scroll-lock lifecycle, Prev/Next wrap
      SiteFooter.vue                 exactly two lines
    composables/useReducedMotion.js  live prefers-reduced-motion ref
    data/archive.js                  studio, cutout, heroCopy, plates[6] (titles, tags, notes, facts, alts)
    styles/
      base.css                       tokens, reset, type, header, footer, buttons, reduced-motion reset, modal flatten guard
      hero.css                       stage planes, directory, responsive + landscape compact
      plates.css                     plates head, 12-col grid, card hover/reveal, responsive
      dialog.css                     inspector + responsive dialogs
halcyon-v2-work/                     asset pipeline: photos.py · cut_test.py · cut_final.py · build_assets.py · build_fonts.py
halcyon-v2-verify/                   verify.mjs (267 checks) · deploy.py · liveshot.mjs · stitch.py · serve.mjs · runv.sh · live-meta.json
```

**Scripts:** `npm run dev` · `npm run build` · `npm run preview` (Node v20.18.1, Vite 5.4.21).
**Deployment:** `python3 halcyon-v2-verify/deploy.py` reads `dist/`, refuses any un-inlined binary, adds `sandbox.config.json` (`{"template":"static"}`), POSTs `{files:{…}}` to `https://codesandbox.io/api/v1/sandboxes/define?json=1`, and writes `deploy.json`. Final sandbox: **`gqh6z4`**, 4 text files / **1,308,930 chars** → https://gqh6z4.csb.app/.

---

## 10. Verification — 267 / 267 checks, 0 failures, on the live URL

Harness: `halcyon-v2-verify/verify.mjs` (Playwright + headless Chromium 1148, software rendering), run against the local `dist/` (`http://127.0.0.1:4493/`) and the live **https://gqh6z4.csb.app/**.

| Section | Viewport | Motion | Checks passed | Failed |
|---|---|---|---|---|
| `desktop-hero` | 1440 × 900 | no-preference | **86 / 86** | 0 |
| `desktop-plates` | 1440 × 900 | no-preference | **29 / 29** | 0 |
| `desktop-dialog` | 1440 × 900 | no-preference | **76 / 76** | 0 |
| `mobile` | 390 × 844 | no-preference | **34 / 34** | 0 |
| `landscape` | 844 × 390 | no-preference | **25 / 25** | 0 |
| `reduced-motion` | 1440 × 900 | `reduce` | **17 / 17** | 0 |
| **Total (live)** | — | — | **267 / 267** | **0** |

Local `dist/` run: identical results (267 passed, 0 failed). Every section gates **0 px horizontal overflow**, **0 app console/page errors**, **0 failed app requests**, **CLS = 0.000** (`PerformanceObserver('layout-shift')` from an init script, covering load, full scroll, hover, directory previews, dialog cycles).

**What the suite asserts, section by section:**

- **desktop-hero (86):** palette computed values (obsidian body/hero, gold CTA + ink label, frost wordmark gradient, gold `LAB`, gold italic accent, pewter sub, footer `rgb(5,7,10)`, gold hairlines/tints); 7/7 self-hosted faces loaded + computed font wiring (Archivo/Bodoni/Switzer/Commit); zero app Google/CDN font or external `<link>/<script>` requests; 13/13 inline images loaded (6 hero + 6 plates + WebP cutout 768 × 1040, alt > 60 chars); single `h1`, `HALCYONLAB` wordmark ≥ 140 px, hero 900 px tall, copy ≤ 40 words, hero total ≤ 150 words; 6 numbered rows `01`–`06` in order, titles ordered, row 01 pressed, readout with datum, kicker, `Light, measured.`, 6 photo planes (1 active), 6 grid plates, native dialog, `#plates` anchor + `smooth`, footer exactly 2 single-line `<p>`; cutout corners + alpha field + 5 hole samples; cutout inside right margin and above the directory; **Hover-Delta** on brand ring, nav link, status pill, amber CTA, ghost CTA, directory row; **directory interactions** — hover preview without committing, leave restores, click commits + crossfade `0.9s` opacity 1, ArrowDown/ArrowUp roving; **parallax** — `--mx/--my` respond (`> 0.5 / < −0.5`, `> 0.35 / < −0.35`), cutout shifts ≥ 20 px with `matrix3d`, photo + atmosphere `matrix3d` planes change, copy drift changes, cutout stays inside viewport at extreme cursor, scroll writes `--sy > 8`.
- **desktop-plates (29):** heading text + ≥ 70 px + Bodoni italic gold accent, single `h2`, eyebrow/hint; 12-col grid, 6 plates, all reveals fired, titles + 01–06 pills ordered, 6 distinct aspect ratios, ≥ 5 distinct tops (staggered), cell 2 below cell 1, cell 4 below cell 3, cell 6 wide; no spec walls; 13/13 images; 6 descriptive alts; **Hover-Delta** on plate card (transform, border, shadow, CTA opacity/transform, image zoom, underline — ≥ 5 props), chip hidden → shown; 2 px gold focus ring; 2-line footer + mailto; CLS, overflow, errors, requests.
- **desktop-dialog (76):** for each of the 6 plates — `:modal` open + scroll lock, correct title/eyebrow/italic strap/4 facts, image loaded (`naturalWidth > 700`), fits 1440 × 900 with no X overflow, note 80–200 chars, focus on Close, Escape closes + restores focus to that plate button; Hover-Delta on Close, Prev, Next; Next walks 01→02→06, wraps 06→01, Prev wraps 01→06, counter `06 / 06`; Close button; backdrop click + lock cleared; Tab focus trap; CLS/overflow/errors.
- **mobile 390 × 844 (34):** overflow/errors/images/fonts/zero external; hero 800–900 px tall fits first viewport; kicker/title within viewport; H1 bottom above cutout, accent + lede clear the cutout, cutout inside viewport and above directory; 6 rows hittable, ≥ 36 px tap targets, 350 px column; ≤ 40 copy words; mobile readout hides datum; 2-line footer with `Delft, NL` short place; tap row 04 + row 02 switch selection/photo/readout; single-column 350 px plates; dialog opens & fits 390 × 844, Close/Prev/Next hittable, Next works, closes + unlocks; footer visible at bottom; CLS.
- **landscape 844 × 390 (25):** overflow/errors/13 images; hero 370–430 px (measured 390); 6 rows hittable; directory 2 columns × 3 rows; cutout clears header and stays inside viewport above the directory; copy + actions within viewport; subline/hint/tag hidden; row click works; 2-column plate grid with full-width lead; compact grid; dialog fits 844 × 390 with Close/Prev/Next hittable, Next works, Escape closes; CLS.
- **reduced-motion (17):** `scroll-behavior: auto`; pulse animation and row/photo/plate transitions ≤ 0.001 ms; all reveals opacity 1 + transform none without scrolling; `--mx/--my/--sy` pinned to 0; all four plane transforms `none`; 13/13 images; pointer move does not move the cutout and vars stay `0`; directory click still works; dialog opens with `animation-name: none`, Next works, Escape closes + unlocks; overflow, CLS, errors.

**Engineering notes earned during this verification:**

1. **Software-rendered Chromium crashed mid-run at 1440 × 900** while scrolling the hero with six full-bleed CSS-filtered photo layers + `will-change` + a `preserve-3d` drop-shadowed cutout. Fix: dropped the per-layer `will-change`, removed the CSS photo `filter` in favour of a baked grade + the single stage veil + `opacity: .86` on hero imgs, moved the cutout's shadow to a single `drop-shadow` on the `<img>`, removed `transform-style: preserve-3d` from the cutout, and added a modal flatten guard (`html.is-modal-open` pins all hero planes to `transform: none`). The full suite then ran crash-free locally and live.
2. **Live CodeSandbox shell artifacts**: the `*.csb.app` preview injects its own `fonts.googleapis.com/css2?family=Inter` + `fonts.gstatic.com/s/inter/…woff2` webfont, three `codesandbox.io` scripts (`sse-hooks`, `banner`, `watermark-button`) and pings `/api/v1/sandboxes/{id}/phishing` (which fails CORS in headless Chromium). The suite excludes exactly those host-namespace URLs on `LIVE` runs and adds a DOM check that the app itself carries **zero** external `<link>`/`<script>` tags — and the local run proves the app makes zero external requests of any kind.
3. **Mobile cutout clipping**: `translateZ(140px)` scales around the perspective origin, pushing a right-anchored cutout ~11 % further right. Mobile/landscape `right` offsets were tuned numerically (`right: 26px` / `right: 56px`; desktop `right: clamp(24px, 6.6vw, 100px)` with 16 px pointer drift) so the projected box stays inside the viewport at rest and at the furthest cursor position.
4. **Cutout halo**: `rembg`'s raw alpha against a white studio ground leaves a light fringe on obsidian; the `(a − 30)/225` ramp + 0.7 px feather removed it while keeping every inner hole at true zero alpha.

---

## 11. Cross-profession remix guide (keep the structure, swap the world)

The layout is deliberately profession-agnostic: **index-first `01`–`06` directory + 4-plane stage + cutout + 6 staggered plates + native dialog + 2-line footer**. To adapt it:

1. **Pick the profession & object** (e.g. *luthier workshop*, *botanical glasshouse*, *watchmaker's bench*, *acoustic instrument maker*, *map & globe studio*). Swap brand name, place, email and the tagline in `src/data/archive.js` (`studio`, `heroCopy`).
2. **Swap the 4 palette tokens** in `src/styles/base.css` (`--obsidian`, `--amber`, `--frost`, `--pewter`, plus `--amber-bright/deep`). Keep the 60/30/10 discipline and stay out of warm-cream / bone / terracotta families.
3. **Change the `rembg` hero cutout**: one object on a clean ground → `halcyon-v2-work/cut_final.py` (`isnet-general-use`, alpha ramp, bbox, hole audit via connected components) → transparent WebP + update `cutout` width/height/alt/tag. Keep the hole-alpha audit: the cutout must have genuinely transparent inner negative space.
4. **Replace the 6 plate photos** in `src/assets/photos/` + `src/data/archive.js` (Pexels `&fm=jpg` at `w=1600`, verify HTTP 200, grade in `build_assets.py`), then rewrite `plates[6]`: `title`, `tag`, `year`, `material`, `datum`, `strap`, `note`, `facts[4]`, `alt`, `ratio`, `pos`.
5. **Rewrite the five hero copy strings**: kicker line, `HALCYON` wordmark + `LAB` tag (change `.hero-word` letters and `.hero-word-tag`), italic accent (`Light,` / `measured.`), one-sentence lede, two CTA labels.
6. **Retune the directory columns** if titles are longer: `.dir-row { grid-template-columns: 44px minmax(0,1fr) auto 54px 20px }` (tag/plate hide ≤ 860 px; 2-col grid in landscape).
7. **Update `EXPECT`, `PLATE_TITLES`, `PLATE_IDS` and the readout / footer / copy assertions in `halcyon-v2-verify/verify.mjs`**, plus the palette/wordmark checks — then rebuild, deploy, run live.
8. **Keep**: the 4-plane transform maths, `--sy` single-var scroll parallax, exponential pointer lerp, modal flatten guard, `fonts-ready` gate, native `<dialog>` lifecycle, reveal sweep, zero-CLS aspect boxes and the 267-check harness.

---

## 12. Running it

```bash
cd templates/halcyon-lab-v2
npm install          # Vue 3.5 + Vite 5.4 + @vitejs/plugin-vue
npm run dev          # local dev server
npm run build        # → dist/ (index.html + assets/index-*.js + assets/style-*.css)

# Local verification (spins a static server on :4493 for dist/)
cd /workspace/halcyon-v2-verify && ./runv.sh verify.mjs all

# Deploy + live verification
python3 /workspace/halcyon-v2-verify/deploy.py
BASE=https://<new-id>.csb.app/ ./runv.sh verify.mjs all
```

- `dist/` has no `package.json`, no `vite.config.js` and no binary assets — CodeSandbox keeps it in the static template (`sandbox.config.json` = `{"template":"static"}`).
- Fonts and images are inlined as data URIs so the Define API (text files only) serves the whole site as 4 text files.
- Live screenshots are captured by `halcyon-v2-verify/liveshot.mjs` (4 viewport tiles + 3 plates tiles, host shell hidden) and assembled by `stitch.py` into `downloads/halcyon-lab-v2-live.png` and `downloads/halcyon-lab-v2-plates.png`.

---

## 13. What changed from v1 (`templates/halcyon-lab/`, untouched)

| | v1 `halcyon-lab/` (Dec 8) | v2 `halcyon-lab-v2/` (this build) |
|---|---|---|
| Identity | Interaction studio, Rotterdam ("screens that answer back") | Optical instruments atelier, Delft ("Light, measured.") |
| Stack | 4 static HTML pages + vanilla JS + canvas | Vue 3.5 + Vite 5.4 single lean page, 4 CSS files |
| Palette | `#0D1117` + teal `#14B8A6` + rose + lime | Obsidian Slate `#07090D` + Electric Gold `#F59E0B` + Crisp Frost `#F8FAFC` + Cool Pewter `#94A3B8` |
| Visuals | Zero images; everything canvas-drawn procedural art | 6 real Pexels photographs (`&fm=jpg`) + `rembg` brass microscope cutout, graded |
| Hero | Left-copy / right-canvas split with galaxy reveal + eyes | **Index-first `01`–`06` directory** over a 4-plane real-photo 3D parallax stage |
| Content | 10 effects, 8 case studies, 4 pages, lab playgound, pond, form | 6 optical plates, one-line notes, 4 facts each, no forms, no walls |
| Fonts | Switzer + Commit Mono | Archivo variable + Bodoni Moda italic + Switzer + Commit Mono (7 WOFF2 faces, all inlined) |
| Status | Left completely untouched (`templates/halcyon-lab/` mtimes 2026-12-08) | Fresh folder `templates/halcyon-lab-v2/` |

---

## 14. Search keywords & typo aliases (typo-tolerant index block)

**Identity:** Halcyon Lab, Halcyon Lab v2, Halcyon Optical Lab, Halcyon Lab — Amber-Gold & Obsidian Optical Lab, Amber Gold Optical Lab, Obsidian Gold, Obsidian Slate & Electric Gold, optical lab portfolio, optical instruments atelier, optical instruments studio, Delft optical lab, Dutch optical workshop, brass microscope studio, precision optics portfolio, lens maker portfolio, prism study, optical bench.

**Spelling / typo aliases:** Halcyon, HalcyonLab, Halcyon-Lab, Halcyc on, Halcyonn, Halycon, Halcyn, Halcyon Lab v 2, halcyon-lab-v2, halcyonlab-v2, halcyon_lab_v2, halcyon optical, halcyn optical, Halycon optical lab, Halcyon labs, Halcyon Lab 2, Halcyon v2 redesign, obsidian gold template, obsidian and gold portfolio, amber gold portfolio, amber-gold site, ambergold, electic gold, electricgold, obsidan slate, obsidian slat, obsidean slate, obsidian slate palette, crisp frost, cool pewter, #07090D, #F59E0B, #F8FAFC, #94A3B8.

**Hero / architecture:** index-first hero, index first directory, hero directory, 01–06 directory, numbered index hero, index directory, plate index, tabular index, data ledger, sortable ledger, four-plane stage, 4-plane parallax, four plane parallax, 3D parallax hero, multi-layer parallax, pointer tilt, cursor parallax, scroll parallax, perspective 1400px, translateZ planes, hover preview directory, aria-pressed directory, hero photo crossfade, cutout hero, transparent cutout, rembg cutout, rembg microscope, brass microscope cutout, optical lens cutout, negative space cutout, inner hole transparency, alpha audit, drop shadow cutout, floating cutout, reticle, calibration grid, registration marks, concentric rings, wordmark gradient, HALCYON wordmark, amber LAB tag.

**Components & interaction:** native dialog, dialog inspector, plate inspector, modal inspector, dialog focus trap, dialog scroll lock, Escape closes, backdrop click, Prev Next wrap, aria-live readout, keyboard ArrowDown ArrowUp, focus-visible, skip link, Hover-Delta, Zero-CLS, CLS 0.000, reveal on scroll, IntersectionObserver reveal, stagger reveal, 12-column grid, editorial staggered grid, varied aspect ratios, photo plate, picture plate, inspect chip, plate number pill, plate counter, 2-line footer, minimal footer, status pill, header ring mark, logo monogram, no hamburger.

**Stack & delivery:** Vue 3, Vue 3.5, Vue 3.5.13, Vite 5, Vite 5.4, Vite 5.4.21, @vitejs/plugin-vue, single page portfolio, one-page portfolio, static build, dist, inlined assets, data URIs, self-hosted fonts, WOFF2, Archivo, Archivo variable, Bodoni Moda, Bodoni italic, Switzer, Commit Mono, zero Google Fonts, no CDN, CodeSandbox, csb.app, Define API, sandbox.config.json, Playwright verification, Chromium, prefers-reduced-motion, reduced motion, 1440x900, 390x844, 844x390, Pexels photographs, fm=jpg, HTTP 200, progressive JPEG, rembg, isnet-general-use, cv2 connectedComponentsWithStats.

**Subjects & nouns:** brass microscope, antique microscope, optical bench, optical rail, prism, equilateral prism, N-BK7 crown glass, dispersion, spectrum, rainbow beams, camera lens, 50mm lens, prime lens, lens element, iris blades, f/1.4, aperture, bokeh, laser table, laser beams, 532 nm, 633 nm, HeNe, DPSS, coherent light, condenser, eyepiece, specimen, plate, datum, serial number, edition, lab log, archive.

**Related typo searches:** microscop, mikroskop, microsope, micrscope, microscope cutout, prism studdy, prism-study, prismstudy, amber objectiv, amber objective, lens elemnt, lens element, laser tabel, laser table, optial lab, optcal lab, optik lab, optical labe, optical portfolo, portfoloi, legder, direcotry, parralax, paralax, paralax hero, parralax stage, rembg cut-out, rembg-cutout, transparant cutout, cuttout, cut out, glass prism, brass instrment, brass instrument, obsidian theme, gold accent dark theme, amber accent dark theme, dark gold portfolio, dark amber portfolio, luminous gold on black, 2026 portfolio template, December 2026 template, v2 redesign, redesign leftover, halcyon-lab redesign.
