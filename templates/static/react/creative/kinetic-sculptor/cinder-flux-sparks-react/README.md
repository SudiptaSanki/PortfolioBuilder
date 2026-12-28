# Cinder & Flux — Cursor-Melt Wordmark & Spark Shedding Studio Portfolio · Template #162

> **`cinder-flux-sparks-react`** — an original, fully interactive portfolio for **Cinder & Flux**, a Portland studio for architectural steel, cast bronze and kinetic light. The hero is a monumental two-line wordmark drawn on a zero-dependency Canvas 2D stage: move the pointer across the letters (or drag on touch) and a small 2D flow grid warps that patch of steel, tears it hot amber and sheds ballistic welding sparks that fall, drag, bounce along a floor line and die out. When the flow decays and the last spark dies, the render loop stops and the page idles at zero CPU. Below the hero: six photographic commissions with a native `<dialog>` specification sheet, a three-band hover-expanding process accordion, an interactive foundry ledger with live preview, and a validated inquiry form that issues a `CF-26-####` receipt with a `mailto:` draft and one-tap copy.

| | |
| --- | --- |
| **Live preview** | https://3pmzpt.csb.app/ |
| **CodeSandbox editor** | https://codesandbox.io/s/3pmzpt |
| **Template number** | #162 |
| **Stack** | React 18.3 · Vite 5.4 · lucide-react 0.468 · zero-dep Canvas 2D engine |
| **Source folder** | `templates/cinder-flux-sparks-react/` |
| **Verification suites** | `cinder-verify/verify.mjs` (4 profiles, local + live), `cinder-verify/live-shots.mjs`, `cinder-verify/deploy.py` |
| **Font build** | `cinder-work/build_fonts.py` → `src/fonts.css` (4 inlined WOFF2 faces incl. 2 variable fonts) |
| **Screenshots** | `downloads/cinder-flux-live.png`, `downloads/cinder-flux-work.png`, `downloads/cinder-flux-mobile.png` (+ sheet, process, index, inquiry, receipt, landscape, reduced, mobile extras) |

---

## 1. What you get, in one breath

- **Hero stage (`100svh`)** — Deep Forged Slate `#101418` with a forged grain overlay, a warm arc-light gradient rising from the floor and a cyan rim from the top right. The wordmark **CINDER / & FLUX** is rasterised from Big Shoulders Display 900 into offscreen buffers (steel, hot amber gradient, pre-blurred glow) and re-composed every frame tile by tile. A single quiet bottom bar carries the studio line, one CTA (`Commission work`) and one small interactive button (`Strike arc`). No HUD, no fake telemetry, no counters.
- **The signature effect** — a coarse 2D velocity field (`26 px` cells) that only pointer motion feeds. Tiles above the flow threshold shear and drip along the field in three slipping bands, glow hot amber and shed sparks from ~6,000 sample points taken from the actual letterforms. Sparks are ballistic: gravity, per-frame drag, a tail streak, and floor bounces that skitter horizontal embers. `Strike arc` (and a single intro strike on first load) runs a jagged cyan-white arc across the letters, injecting flow and throwing sparks as its head travels. Headless Chromium measures a **6.0% canvas pixel diff** on a pointer stroke and **7.4%** on a Strike arc burst at 1440×900.
- **Selected commissions** — six fictional pieces (`CF-01` … `CF-06`): *Vesper Arch* (weathering steel, 2024), *Still Palm* (cast bronze, 2025), *Eclipse Ring* (mirror stainless, 2023), *Gilded Orbit* (gilded bronze bowls, 2022), *Lantern Spire* (kinetic LED cage, 2026), *Nocturne Arches* (kinetic park grove, 2025). Each is a Pexels-licensed photograph, graded uniformly with CSS filters, in a staggered three-column editorial grid with per-card vertical shift and aspect ratio. Filters: `All 6`, `Bronze 2`, `Steel 2`, `Kinetic 2`. Hover lifts the plate, scales the photo 1.06, shifts the border amber and draws a gradient rule. Click opens a **native modal `<dialog>`** with the brief, material, weight, dimensions, edition, `Previous / Next` (also ← → keys), `Esc` and backdrop-click close, scroll lock and `overscroll-behavior: contain`.
- **Process** — three horizontal bands (*Cast*, *Weld*, *Finish*). On hover-capable pointers the pointed band expands (`grid-template-rows: 0fr → 1fr`, 560 ms ease-out) while the others collapse; on touch a tap toggles. Each band opens onto a photograph, a short first-person paragraph and three fact rows (Alloys / Methods / Largest pour, Processes / Capacity / Certification, Patina / Sealers / Turnaround). Keyboard focus opens the focused band.
- **Foundry index** — an eight-row ledger of studio editions (`CF-E01` … `CF-E08`) with `Available / Open call / Waitlist / Archive` status chips. Pointing at or tapping a row highlights it (amber bar, tinted row) and swaps the preview card (photo, title, edition detail, material and year). Below: four collaborators and the open-call note; `Ask about the open call` scrolls to Inquiry and pre-selects `Foundry edition`.
- **Start a commission** — validated inline form (name, email, project type, budget, timeline, brief with live `0 / 600` counter). Errors appear per field on blur and on submit; the first invalid field takes focus. A valid submit swaps the form for a receipt with a random `CF-26-####` code, the echoed answers, an `Open email draft` `mailto:` link (subject + body packed with the receipt code), a one-tap `Copy email` (`hello@cinderflux.example`, label flips to `Email copied` and back) and `Start another inquiry`.
- **Two-line footer** — studio address and email on line one, copyright and `Back to top` on line two.

---

## 2. Interaction map

| Control | Where | What happens | Measured proof |
| --- | --- | --- | --- |
| Pointer move across hero | hero stage | Feeds the flow grid; tiles above threshold shear, glow and shed sparks; loop wakes and later sleeps | `spawnedDelta 199–210`, `6.0%` pixel diff, hot-pixel count `5,984` at 1440×900 |
| Pointer down on empty hero | hero stage | Radial impulse + 46-spark burst from the nearest letterform samples + expanding amber ring | `burstAt()` in `sparkEngine.js` |
| `Strike arc` button | hero bottom bar | Jagged arc travels the wordmark (620 ms sim), injects flow, throws sparks; cyan on 30% of sparks | `arcs` +1, `spawnedDelta 97`, `7.4%` diff, `arcActive` during flight |
| `Commission work` CTA | hero bottom bar | Anchor to `#inquiry` | `href="#inquiry"` |
| Filter buttons | commissions header | Refilters the grid with CSS grid auto-flow; `aria-pressed` state | Steel 2 / Kinetic 2 / Bronze 2 / All 6 |
| Commission plate | commissions grid | Opens native `<dialog>` sheet, focus moves to close, scroll locked | `:modal` true, `1 of 6` → `2 of 6` → wrap |
| Sheet `Previous` `Next` ← → `Esc` backdrop ✕ | dialog | Step through the filtered list, close and unlock | all 5 paths asserted |
| Process band (hover / focus / tap) | process section | Expands that band, collapses the others | heights `419 / 122 / 122 → open band > others + 120` |
| Ledger row (hover / focus / tap) | foundry index | Highlights the row and swaps the preview card | `data-preview CF-E01 → CF-E04`, `aria-pressed`, gradient bg |
| `Ask about the open call` | index header | Smooth-scrolls to Inquiry and pre-selects `Foundry edition` | `#f-type` value asserted |
| Inquiry form | inquiry section | Inline validation → `CF-26-####` receipt → `mailto:` → copy → reset | 25 assertions incl. clipboard contents |
| Mobile menu toggle | header ≤ 880 px | Opens four-link panel; link jump, outside click and `Esc` close it | 4 × 50 px links, jump to Process asserted |
| Nav links + scrollspy | header ≥ 880 px | Smooth scroll with `scroll-padding-top`; active pill follows the section in view | `data-nav="process"` active when in view |

---

## 3. Architecture

```
src/
  main.jsx                  entry: fonts.css + 6 stylesheets + App
  App.jsx                   filter state, open-call preset, reveal IntersectionObserver
  fonts.css                 generated by cinder-work/build_fonts.py (4 data-URI WOFF2 faces)
  lib/sparkEngine.js        the zero-dependency Canvas 2D simulation (≈ 900 lines)
  data/commissions.js       6 commissions + categories
  data/process.js           3 process bands
  data/ledger.js            8 editions + 4 collaborators
  components/
    Header.jsx              fixed header, scrollspy, mobile menu, BrandMark SVG
    HeroStage.jsx           canvas mount, Strike arc, floorInset measurement
    Commissions.jsx         filters, staggered grid, native <dialog> sheet
    Process.jsx             3-band hover/focus/tap accordion
    FoundryIndex.jsx        ledger rows + sticky preview + collaborators
    Inquiry.jsx             validation, receipt, mailto, copy, reset
    Footer.jsx              2-line footer
  styles/
    base.css                tokens, reset, header, buttons, chips, status, footer
    hero.css                hero stage, grain, hint, bottom bar, landscape bar
    commissions.css         filters, staggered grid, dialog sheet
    process.css             bands + accordion grid-rows transition
    index.css               ledger, preview card, collaborators
    inquiry.css             form fields, select chevron, receipt
```

### 3.1 The spark engine (`src/lib/sparkEngine.js`)

Everything runs in device pixels on one transparent `<canvas>` layered over the hero background. `createSparkStage(canvas, { root, floorInset })` returns `{ stats, getStats(), strikeArc(), wake(), destroy() }` and is also exposed as `window.__cinder` for the test harness.

1. **Wordmark layout** — `layoutWordmark()` measures `CINDER` and `& FLUX` in Big Shoulders Display 900. Two lines (left-aligned first line, right-aligned second line: a diagonal lockup) unless the viewport is short landscape (`W/H > 1.9` or `H < 560`) which switches to one centred line. Font size is `min(widthFit, heightFit)`; tile positions are computed from `measureText`.
2. **Offscreen buffers** — `wm` (steel `#EDF1F5`), `wmHot` (vertical gradient `#FFE1B4 → #FFAE58 → #FF7A2F → #DB4418`), `wmGlow` (`wmHot` blurred 14 px). The alpha channel of `wm` is sampled on a grid (`5–6 px`) into `sampleX/sampleY` — ~2,700 points at 1440×900, ~6,000 at DPR 2 — the spawn pool for sparks.
3. **Flow grid** — `26 px` cells, two `Float32Array`s. Pointer deltas (clamped ±64 px) are added with a Gaussian falloff (`radius 104 px`, `sigma 0.52 r`) and multiplied by `FLOW_GAIN 0.058`. Every frame the grid decays by `0.9^(dt·60)`, so a fast drag leaves a short-lived wake and slow hover does nothing.
4. **Melt tiles** — `22 px` tiles across the wordmark bounding box. `speed = |flow|`, `heat = clamp((speed − 1.6) / (1.6 · 1.7), 0, 1)`. Cold tiles copy the crisp slice from `wm`. Hot tiles: additive halo from `wmGlow` (alpha `0.62·heat + 0.14`), then the hot slice drawn as **three horizontal bands that slip further along the flow as they go down** (plus deterministic per-tile jitter from `sin(now·0.031 + seed)`), then a second additive drip copy below at `heat > 0.55`. The original tile is left empty, so the letterform genuinely tears away.
5. **Shedding** — each frame up to `120 + peak·22` (capped 560) letterform samples are tested against the flow; samples above the threshold spawn sparks with probability `0.42 + 0.46·heat`, kicked along the flow with side scatter and upward lift. Live sparks are capped (no shedding past 720 live, pool 1,200, ring-buffer reuse).
6. **Sparks** — plain pooled objects: gravity `1650 px/s²`, drag `0.985^(dt·60)`, floor bounce at `floorY` (`vy · −0.4`, `vx · 0.62`, max 2 bounces, 50% chance to spawn a tiny horizontal skitter ember), tail `0.026 s`, drawn with additive `lighter` as halo streak + hot core streak + white head. Three kinds: ember, hot, cyan.
7. **Arcs** — `strikeArc()` builds a 17-point jagged polyline across the wordmark plus two branches. Arcs advance on **simulation time** (`arc.t += dt`, `dur 0.62 s`) so they render the same at any frame rate. Each frame the head injects flow along the tangent and throws 12–20 sparks; the line is drawn three passes (wide cyan haze, mid cyan, thin white core) with a flicker term.
8. **Sleep** — `busy()` is true while sparks, arcs, bursts, flow `> 0.1` or a pointer event within 140 ms exist. When false for 420 ms, one crisp static frame is painted, the rAF loop stops and `canvas.dataset.awake` flips to `0`. The next pointer event calls `wake()`.
9. **Reduced motion** — `matchMedia('(prefers-reduced-motion: reduce)')` at start and on change: static wordmark only, no intro, no listeners acting, `strikeArc()` is a no-op, the button is `disabled`, the hint is hidden. `frames` stays 0.

### 3.2 React layer

- **No global state library.** `App` owns the commission `filter` and the open-call preset (`presetType` + `presetTick`), and runs one `IntersectionObserver` over `.reveal` elements (re-observed when the filter changes). Reveal animates `opacity` + `translateY` only.
- **Dialog** is a real `<dialog>` element: `showModal()` on open, `d.close()` + state sync on `onClose` (Esc), backdrop click closes when `e.target === dialog`, `ArrowLeft/ArrowRight` step, `html.sheet-open { overflow: hidden }` locks scroll, and the unlock path always clears the class even when the browser closed the dialog first.
- **Process accordion** remembers how a band was opened (`hover` / `click` / `focus`) so the first click on a hover-opened band keeps it open instead of collapsing it.
- **Form** keeps `values`, `errors`, `touched`, `attempted`; validation is a pure `validate(values)` function; errors render under fields with `aria-invalid` + `aria-describedby`; the receipt is the only stateful "sent" view.

---

## 4. Design system

### Palette (cool forge — no pure black, no warm cream)

| Token | Value | Role |
| --- | --- | --- |
| `--bg` | `#101418` | Deep Forged Slate ground (60%) |
| `--bg-deep` / `--bg-soft` | `#0B0E12` / `#141A20` | footer, gradients |
| `--surface` / `--surface-2` | `#1B2229` / `#232C35` | Brushed Graphite cards, sheets, bands |
| `--text` / `--text-soft` | `#EDF1F5` / `#CDD7E1` | Crisp Steel White |
| `--muted` / `--muted-2` | `#94A2B1` / `#74828F` | secondary copy, mono labels |
| `--spark` / `--spark-soft` / `--spark-bright` | `#FF7A2F` / `#FFA45C` / `#FFB780` | Molten Copper-Amber accent (~10%) |
| `--arc` / `--arc-soft` | `#6ED3FF` / `#A9E6FF` | Cool Weld Cyan secondary arc accent (kinetic, focus rings, open call) |
| `--rule` / `--rule-strong` | `rgba(237,241,245,.12)` / `.22` | hairline structure |

Buttons: solid amber with ink `#1B0D04` text and an inset top highlight; ghost buttons with a steel hairline that turns cyan on hover. Category chips: Bronze amber, Kinetic cyan, Steel steel-white.

### Typography (self-hosted, 0 runtime font requests)

| Face | Weights | Use |
| --- | --- | --- |
| **Big Shoulders Display** (variable, 35 KB) | 800 / 900 | wordmark canvas, every section heading, card titles, ledger preview, receipt code frame, brand |
| **Instrument Sans** (variable, 30 KB) | 400–700 | body copy, buttons, form fields |
| **Commit Mono** (400 / 700) | 400 / 700 | codes (`CF-01`), chips, status, ledger codes, spec labels, `CF-26-####` receipt, counters |

All four faces are inlined as WOFF2 data URIs in `src/fonts.css` (generated, do not hand-edit) with `font-display: block` so the canvas can `document.fonts.load('900 200px "Big Shoulders Display"')` before rasterising.

### Craft rules applied (`ui-skills-craft-rules.md` + `fwa-2026-spatial-archive-and-playful-ui.md`)

- Every `:hover` rule sits inside `@media (hover: hover)` — **23 hover rules inside, 0 outside** (CSSOM audit).
- `-webkit-tap-highlight-color: transparent` on `body`; crisp `:active` press scale (`0.96` buttons, `0.985` cards, `0.994` ledger rows, `0.94` icon buttons).
- No `ease-in` timing functions, no `scale(0)` entrances — dialog opens with `sheetIn` (260→320 ms ease-out, translateY 16 px + scale 0.985), backdrop fades, menu grows from top-right `transform-origin`.
- `overscroll-behavior: contain` on the scrolling `<dialog>` and its panel; dialog capped to `min(86svh, 880px)`.
- `aspect-ratio` on every image container (cards, media, preview) → **CLS 0.0006 desktop / 0.0000 mobile & landscape**.
- `text-wrap: balance` on headings, `text-wrap: pretty` on leads and paragraphs, `font-variant-numeric: tabular-nums` on counters, years, codes and receipt.
- Every interactive target ≥ 44 px tall (bar buttons 50, filters 44, ledger rows 58–62, band heads 104, icon buttons 44, form controls 50, submit 52).
- Reduced motion kills all transitions/animations and swaps to the static wordmark.

---

## 5. Accessibility & graceful degradation

- One `<h1>` (`.sr-only`) names the studio and its crafts; the canvas is `aria-hidden`.
- Semantic landmarks: `header`, `nav[aria-label]`, `main`, `section[aria-labelledby]`, `aside[aria-live=polite]` preview, `footer`.
- Native `<dialog>` gives a focus trap; focus is moved to the close button on open; the browser restores focus to the triggering card on close.
- Filters use `aria-pressed`; ledger rows use `aria-pressed`; accordion headers are `<button aria-expanded aria-controls>` with `role="region"` bodies.
- Form: `<label for>`, `aria-invalid`, `aria-describedby`, focus of the first invalid field on submit, `role="status" aria-live="polite"` receipt.
- Skip link `Skip to commissions`; `:focus-visible` 2 px cyan ring with 3 px offset.
- No JS? React app; no runtime network needed after load (fonts and images are data URIs).

---

## 6. Responsive behaviour

| Viewport | Layout notes |
| --- | --- |
| **1440×900 desktop** | Two-line staggered wordmark, hint pill under header, one-row bottom bar; 3-column staggered commissions grid with per-card `translateY` shift (0 / 72 / 24 / 0 / 48 / 72 px); ledger 1fr + 372 px sticky preview; form in two columns. |
| **390×844 mobile** | Header collapses to brand + 44 px menu toggle and a 4-link panel; wordmark fills 92% of width; bottom bar stacks (studio line, then CTA + Strike arc in a 1fr/auto row); single-column 4:5 cards with horizontal-scroll-safe filter row; preview card docks above the ledger as a compact sticky row; form single column; bar respects `env(safe-area-inset-bottom)`. |
| **844×390 landscape** | Single-line wordmark `CINDER & FLUX`; hero bar compresses to one 63 px row with the studio line clamped to 2 lines; hint pill tucks to 8 px top offset; dialog switches to an 0.8fr/1.2fr split at `max-height: 520px` in landscape. |
| **Reduced motion** | Static canvas wordmark, hint hidden, Strike arc disabled, all transitions off, reveals pre-shown. |

---

## 7. Performance & robustness notes

- **Idle = zero work.** After the intro and any interaction the rAF loop stops; `getStats().awake` reads `false` and `frames` freezes.
- **Pooled sparks** (1,200 slots, no per-frame allocations), `Float32Array` flow grid (56 × 35 at 1440×900), **no per-frame `getImageData`** (the alpha mask is read once at build).
- **DPR capped at 2**; tiles are `22·dpr` device px so hot-tile work scales with the viewport, not the screen.
- **Resize dedupe**: `ResizeObserver` no-op callbacks are ignored, so a running intro arc is never wiped by the first observation.
- **Sim-time arcs**: arc progress and bursts use accumulated `dt`, so they look the same in a 144 Hz browser and in a 3 fps software renderer (headless).
- **Text-only dist**: `assetsInlineLimit: 100000000` inlines all 11 photographs plus the fonts, so `dist/` is 3 text files (`index.html`, one CSS, one JS) — 1.82 MB of text, 4 files with `sandbox.config.json`.

---

## 8. Verification

```sh
# local dist (4 profiles, sequential, merged report)
cd cinder-verify && ./verify-run.sh
# live csb.app
URL=https://3pmzpt.csb.app/ TAG=live CONFIGS="desktop mobile landscape reduced" ./verify-run.sh
# delivery screenshots
cd cinder-verify && ./run.sh live-shots.mjs
```

`cinder-verify/verify.mjs` runs 102–116 assertions per profile across: meta + palette tokens, 4 font faces loaded, zero external stylesheet/script URLs, 0 px overflow at load and after every interaction, load-time CLS, hero budget (exactly two controls, ≥ 44 px, zero HUD, aria-hidden canvas), wordmark fit/monumentality/floor, anti-slop copy audit (no `·`, `→`, `—`, `–`; zero uppercase eyebrows; no clocks/coordinates), canvas paint, intro arc + sleep, pointer-stroke pixel diff + spawned delta + hot-pixel count, Strike arc burst diff, hover/press deltas on CTA, ghost button and card, filter swap, `<dialog>` open/next/prev/arrow keys/Esc/backdrop/close + scroll lock + overscroll, accordion hover/click toggle, ledger hover preview + statuses + collaborators, open-call preset, form invalid/valid/bad-email/receipt/mailto/copy/clipboard/reset, mobile menu + jump + Esc, scrollspy + nav jump, CSSOM audit, 44 px targets, two-line footer, final overflow, zero console/page/request errors.

### Result matrix (same suite, local dist and live csb.app)

| Profile | Local (`verify-local.json`) | Live (`verify-live.json`) |
| --- | --- | --- |
| desktop 1440×900 | **116 / 116** | **116 / 116** |
| mobile 390×844 @2x touch | **109 / 109** | **109 / 109** |
| landscape 844×390 @2x touch | **109 / 109** | **109 / 109** |
| reduced-motion 1440×900 | **102 / 102** | **102 / 102** |
| **total** | **436 / 436** | **436 / 436** |

### Measured proofs

| Metric | Local | Live |
| --- | --- | --- |
| Console / page / request errors (all profiles) | 0 / 0 / 0 | 0 / 0 / 0 |
| Load-time CLS (desktop / mobile / landscape) | 0.0006 / 0.0000 / 0.0000 | 0.0006 / 0.0000 / 0.0000 |
| Intro strike: sparks spawned | 643 desktop, 1,218 mobile, 1,440 landscape | 583 / 1,219 / 1,435 |
| Pointer stroke: canvas pixel diff (first → second stroke) | 7.0% → 6.1% desktop, 20.5% → 18.9% mobile, 37.1% → 37.9% landscape | 6.9% → 6.0% desktop, 20.5% → 22.2% mobile, 38.0% landscape |
| Pointer stroke: hot amber pixels (second stroke) | 6,014 desktop / 105,502 mobile / 193,498 landscape | 5,984 / 142,156 / 191,430 |
| Pointer stroke: sparks spawned (two strokes) | +210 / +769 / +932 | +199 / +816 / +756 |
| Strike arc: canvas pixel diff | 7.1% / 14.9% / 24.5% | 7.4% / 15.7% / 26.3% |
| Strike arc: sparks spawned | +96 / +507 / +466 | +97 / +493 / +549 |
| Loop sleeps after intro and after interactions | passed all live profiles | passed all live profiles |
| Reduced motion: stroke diff, sparks, frames, button disabled | 0.0% / 0 / 0 / disabled | same |
| `:hover` rules inside `@media (hover: hover)` / outside | 23 / 0 | 23 / 0 |
| `ease-in` timings / `scale(0)` | 0 / 0 | 0 / 0 |
| Visible controls under 44 px (all profiles) | 0 | 0 |
| Dialog: `overscroll-behavior`, `:modal`, scroll lock, focus-in | `contain` / true / true / true | same |

---

## 9. Deploy

`cinder-verify/deploy.py` uploads `dist/` (index.html, one CSS, one JS, `sandbox.config.json = {"template":"static"}`) to `https://codesandbox.io/api/v1/sandboxes/define?json=1` — no account, create-only.

- **This build**: sandbox `3pmzpt` → live **https://3pmzpt.csb.app/** · editor https://codesandbox.io/s/3pmzpt · 4 files / 1,822,613 chars.
- csb.app shows a one-time "Yes, proceed to preview" gate and emits a few host-origin console messages against `/phishing`; the suite filters those host artifacts and counts only app errors. On live runs it also hides the host watermark/preview iframe so taps land on the app's own controls.
- To redeploy after edits: `npx vite build` in the template, `python3 cinder-verify/deploy.py` (writes `cinder-verify/deploy.json` with the new ID — share only the newest).

---

## 10. Originality & assets

- **Identity** — Cinder & Flux (`hello@cinderflux.example`, 214 Ember Row, Portland, Oregon, receipts `CF-26-####`) is fictional. All six commissions, specs, briefs, process copy, eight editions, collaborator names and the open-call date were written for this template. No names, copy, particles code or assets from the Codrops article or *The Spark* demo were reused; only the high-level interaction idea (text that melts under a cursor-driven fluid and sheds welding sparks) was re-implemented from scratch on Canvas 2D.
- **Photography** — 11 Pexels-licensed photos (Pexels License, free to use), resized to 760–900 px long side, JPEG q55–66, and inlined as data URIs: `9937883` (Vesper Arch), `6166455` (Still Palm), `30674048` (Eclipse Ring), `35878531` (Gilded Orbit), `35048139` (Lantern Spire), `34074701` (Nocturne Arches), `37816821` (Cast), `18761013` (Weld), `40095709` (Finish), `34450953` (Tide Table), `39677578` (Perforated Veil).
- **Fonts** — Big Shoulders Display (Smartsheet Inc., SIL OFL 1.1), Instrument Sans (Instrument, SIL OFL 1.1), Commit Mono (Commit Mono, SIL OFL 1.1).
- **Code** — React 18.3 (MIT), React DOM (MIT), lucide-react 0.468 (ISC), Vite 5.4 (MIT), `@vitejs/plugin-react` (MIT). The spark engine has zero dependencies.

---

## 11. Search index, aliases & typo-tolerance

**Primary keywords**: `cinder and flux`, `cinder & flux`, `steel studio portfolio`, `bronze foundry portfolio`, `cinematic steel typography`, `typography particles`, `cursor melt text`, `text melt on cursor`, `cursor fluid`, `fluid cursor`, `fluid wordmark`, `welding sparks`, `welding spark particle effect`, `spark shedding`, `ballistic sparks`, `canvas 2d particle sparks`, `zero dependency particle system`, `foundry`, `foundry studio`, `steel fabrication`, `metal fabrication studio`, `architecture steel portfolio`, `sculpture studio portfolio`, `kinetic sculpture`, `kinetic lighting studio`, `kinetic light installation`, `public art studio`, `industrial portfolio`, `forge portfolio`, `metal studio website`, `fabrication studio template`, `portfolio template react vite`, `template 162`, `client portfolio for a sculpture studio`.

**Reference / inspiration aliases**: `the spark`, `the spark codrops`, `codrops the spark`, `building the spark`, `building the spark codrops`, `codrops december 2026`, `ethan chiu`, `the spark ethan chiu`, `spark.ethanchiu.io`, `text-shed`, `text shed codrops`, `webgpu particles`, `tsl particles`, `webgpu compute particles`, `particles driven by the cursor`, `shed on flow`, `weld sparks codrops`, `the monolith particle system`. This template is an **original Canvas 2D interpretation of that interaction idea** — no WebGPU, no Three.js, no copied code, no reuse of the demo's identity, scenes or text.

**Common typos & misspellings (all should still find this template)**: `cinder and fluxx`, `cinder & fluxs`, `cinderflux`, `cinder flux portfolio`, `sinder and flux`, `cinder & flx`, `cinder and fluz`, `cinder flux templte`, `cinder-flux-sparks`, `spark fluid`, `spark shed`, `shedding sparks`, `weding sparks`, `weldng sparks`, `weld sparks effct`, `welder sparks particle`, `sparks from text`, `text shedd`, `text melt cursor`, `melt on hover text`, `fluid cursur`, `cursor flow field`, `fluid sim cursor`, `particule text`, `typography melt`, `molten text`, `molten typography`, `foundery portfolio`, `founry`, `bronze sculpure studio`, `steel sculpter`, `kinetik lighting`, `kinetic sculptur`, `architectural steal`, `sttel portfolio`, `fabrikation studio`, `metal smith portfolio`, `blacksmith portfolio`, `forge template`, `industrial typography hero`, `fliud melt`, `shed on flow effect`, `canvas spark simulaton`.

**Search phrases this README answers**: *"portfolio template where text melts under the cursor"*, *"canvas 2D welding sparks that fall and bounce"*, *"Codrops The Spark text-shed effect without WebGPU"*, *"React Vite portfolio for a steel and bronze foundry"*, *"hero wordmark that reacts to pointer with fluid field"*, *"kinetic sculpture studio website template"*, *"portfolio with native dialog spec sheets and CF-26 receipt form"*, *"template with sparks from a canvas wordmark that sleeps when idle"*.

---

## 12. FAQ / gotchas

- **Why Canvas 2D and not WebGPU?** The brief asked for a zero-dependency Canvas 2D rebuild that runs on any phone; the whole effect is ~900 lines in `src/lib/sparkEngine.js` with typed-array flow and pooled particles.
- **How do I tune the melt?** Constants at the top of `sparkEngine.js`: `MELT_THRESHOLD 1.6` (lower = melts sooner), `FLOW_GAIN 0.058` (higher = stronger wake), `FLOW_DECAY 0.9` (closer to 1 = longer wake), `tile = 22·dpr` (smaller = finer tear), `MAX_SPARKS 1200`. Spark look lives in `spawnSpark`, `shedFromWordmark`, `updateSparks` and `paintSparks`.
- **Why did the first intro arc vanish when I resized?** It doesn't anymore — `resize()` ignores no-op ResizeObserver callbacks and only rebuilds when the box or DPR actually changes (a real resize clears in-flight motion by design).
- **Why does the wordmark render on canvas instead of a DOM `<h1>`?** So every tile can be displaced, tinted and torn per frame; the `<h1>` is `.sr-only` for semantics and screen readers.
- **How does the form "send"?** It never posts anywhere. It validates, issues a `CF-26-####` receipt (kept only in memory), builds a `mailto:` draft to `hello@cinderflux.example` with the receipt in the subject, and offers one-tap copy of the address. Reloading clears the receipt.
- **Where do I edit content?** `src/data/commissions.js`, `src/data/process.js`, `src/data/ledger.js`, plus the short copy in `HeroStage.jsx`, `Inquiry.jsx`, `Footer.jsx`, `index.html`.
- **Does anything request the network at runtime?** No — fonts and all 11 photos are data URIs in the two build assets.
- **The browser reduced-motion setting is on and the arc button looks disabled — is that a bug?** No: the static wordmark is the reduced-motion contract, and the button is `disabled` on purpose.
