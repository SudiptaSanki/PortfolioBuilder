# Unzipped — FWA Spatial, ASCII & Tactile UI · Component Pack #18

**24 brand-new standalone zero-dependency modules · 72 copy-ready snippets · 4 families of 6.**
Built **2026-12-25** from four December 2026 FWA / Awwwards references — **DISC™** (fanned jewel-case wave ↔ shelf), **2026.zip** (frosted zip folder, "Unzip it for me"), **Aino** (morphing ASCII field) and **Neutomni** (perforated tear-off ticket + retro file icons) — with every name, asset and line of copy replaced by original work.

| | |
| --- | --- |
| **Pack** | `2026-12-25-fwa-spatial-pack-18` (`fwa-spatial-pack-18`) |
| **Live preview** | **https://ndv68f.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/ndv68f |
| **Source** | `component-packs/2026-12-25-fwa-spatial-pack-18/` |
| **Modules** | 24 (`src/modules/*.js`, one JSON per module in `modules/`, full manifest `index.json`) |
| **Stacks per module** | HTML + CSS + Vanilla JS · Tailwind (v3 / v4) · React / JSX |
| **Dependencies** | 0 — no frameworks, no CDNs, no build step, fonts self-hosted as WOFF2 data URIs |
| **Preview palette** | Deep Slate `#0C0F14` · Ink `#EAF0F6` · Acid Amber `#F59E0B` · Cool Ice `#7DD3FC` |
| **Live screenshots** | `downloads/component-pack-fwa-18-live.png`, `downloads/component-pack-fwa-18-modules.png` (+ `-family01.png`, `-family03.png`) |
| **Theme** | FWA 2026 spatial archive · ASCII generative type · unzip/desktop metaphors · print tickets & tactile controls |

---

## The four families

| # | Family | Slugs |
| --- | --- | --- |
| 01 | **Spatial Archives & Media Cases** | `fan-stack-wave-switcher`, `spine-shelf-hover-pull`, `diffraction-disc-tilt`, `optical-arc-scrubber`, `jewel-lid-hinge-flip`, `tracklist-cue-row` |
| 02 | **Unzip & Desktop Metaphors** | `zip-pull-unpack-bar`, `frosted-folder-lid-hinge`, `unpacking-card-fan`, `retro-file-icon-badge`, `dot-grid-parallax-mesh`, `auto-tour-unzip-scrubber` |
| 03 | **ASCII & Generative Type** | `morphing-ascii-diamond`, `mono-parting-ripple`, `velocity-stretch-masthead`, `scramble-decode-caption`, `contour-line-svg-divider`, `tabular-index-row` |
| 04 | **Print Tickets & Tactile Controls** | `perforated-tear-ticket`, `stamp-seal-confirm`, `dual-theme-ripple-toggle`, `slide-up-colophon-sheet`, `corner-pin-magnetic-button`, `inline-copy-email-pill` |

Every module is a **live, playable interaction** — not a still image and not a hover wallpaper. Every one has a real state model, pointer/keyboard drag where it makes sense, hover feedback behind `@media (hover: hover)`, a visible `:active` press state, focus-visible rings, 44×44px touch targets, transitions ≤ 700 ms with ease-out / spring curves, a `prefers-reduced-motion` path and a complete `destroy()` cleanup.

---

## Quick start

### 1. Copy one snippet

Open the live preview, press **Code** on any card, pick a stack tab and press **Copy**. Each tab gives a complete drop-in:

```html
<!-- Fan stack wave switcher · Spatial Archives & Media Cases
     Drop-in: one wrapper, the scoped CSS, then the vanilla JS. -->
<div id="fx-fan-stack-wave-switcher" class="fx-fsw"> … </div>
<style> /* scoped .fx-fsw rules, ~4 KB */ </style>
<script>
  (() => {
    const root = document.getElementById('fx-fan-stack-wave-switcher');
    if (!root) return;
    const destroy = (function setup(root) { /* … */ })(root, {});
    window.fxDestroy = destroy;
  })();
</script>
```

- **Tailwind** tab: utilities carry layout, colour and type; the `<style>` block keeps only the keyframes, state hooks and rules utilities cannot express. Works with Tailwind v3 or v4.
- **React / JSX** tab: a zero-dependency functional component (`useEffect` + `useRef`) that runs the same `setup(root)` and returns its cleanup. JSX-safe markup (`className`, `htmlFor`, `viewBox`, self-closing `<br/>`).

### 2. Or mount from the source module

```js
import { mount } from './src/modules/zip-pull-unpack-bar.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root   — the .fx-root element
// inst.meta   — { slug, name, group, blurb, hint }
// inst.destroy() — removes nodes, styles, listeners, timers and observers
```

```js
import { code } from './src/modules/zip-pull-unpack-bar.js';

code.htmlCssJs; // complete HTML + CSS + vanilla JS drop-in
code.tailwind;  // Tailwind build
code.react;     // React / JSX component
code.html; code.css; code.js; // raw parts
```

### 3. Or read the manifest

- `index.json` — 24 entries: `order, id, slug, name, group, summary, hint, module, source, stacks, code{html,css,js,htmlCssJs,tailwind,react}` + `groups[]` + `palette`.
- `modules/{slug}.json` — one standalone record per module: `{ pack, slug, name, group, summary, hint, source, dependencies: 0, stacks: { html_css_js, tailwind, react_jsx } }`.

### 4. Run the dev bench

```bash
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
# serve the pack folder with any static server, then:
#   /verify/dev.html?slug=<slug>&size=desk|phone|band
#   /verify/dev.html?list=<slug>,<slug>
#   /verify/dev.html            (all 24 on one bench)
```

---

## Design tokens (previewer)

| Token | Value | Use |
| --- | --- | --- |
| `--bg` | `#0C0F14` | Deep Slate ground |
| `--bg2` | `#10151D` | Section tint |
| `--panel` / `--raise` | `#141A23` / `#1B2330` | Cards, inputs, raised chips |
| `--text` / `--mute` / `--dim` | `#EAF0F6` / `#A7ADBC` / `#93A0B2` | Ink, secondary, tertiary (AA-checked) |
| `--amber` / `--amber-soft` / `--amber-deep` | `#F59E0B` / `#FDE68A` / `#B45309` | Acid Amber accent, active pills, primary CTA |
| `--ice` / `--ice-soft` / `--ice-deep` | `#7DD3FC` / `#E0F2FE` / `#0369A1` | Cool Ice secondary accent, readouts, links |
| `--mono` / `--sans` | `Commit Mono` / `Switzer` (self-hosted WOFF2 data URIs) | Micro labels / display & copy |

Each module is recoloured with its own small in-module palette drawn from the same Deep Slate / Amber / Ice family plus warm paper (`#F3E9D2`) for the print-ticket pieces (`perforated-tear-ticket`, `stamp-seal-confirm`, `dual-theme-ripple-toggle` Dawn mode). Module CSS never leaks: every rule is scoped under the module's root class (`fx-fsw`, `fx-zpu`, …).

---

## The 24 modules

### 01 · Spatial Archives & Media Cases

| # | Module | What it does (and what to play with) | State hooks |
| --- | --- | --- | --- |
| 01 | **Fan stack wave switcher** `fan-stack-wave-switcher` · `fx-fsw` | Five 3D jewel cases in a fanned wave; one quiet **Wave/Shelf** toggle folds them into a spine shelf. Click any case to bring it forward; pointer movement tilts the fan (`--tilt`); readout names the selection. | root `data-layout="wave\|shelf"`, `aria-pressed` on cases, `[data-view-toggle]`, `[data-case]`, `[data-read]` |
| 02 | **Spine shelf hover pull** `spine-shelf-hover-pull` · `fx-ssh` | Five archive spines on a shelf rail. Hover or keyboard-focus pulls a spine out with a spring; click locks one open and fills the detail card (title, code, format, year, note). | `.is-open`, `aria-pressed`, `[data-spine]`, `[data-title]`, `[data-format]`, `[data-year]` |
| 03 | **Diffraction disc tilt** `diffraction-disc-tilt` · `fx-ddt` | Clear CD jewel disc with a conic diffraction sheen that turns with pointer, ArrowLeft/Right (15° steps) or **Spin**; **Flip sheen** switches the rainbow direction; readout shows angle + press finish. | `role="slider"` `aria-valuenow`, `--ang`, `--sheen`, root `data-flip="on"`, `[data-flip-btn]`, `[data-spin]` |
| 04 | **Optical arc scrubber** `optical-arc-scrubber` · `fx-oas` | Curved optical timeline (quadratic Bézier arc, `pathLength=100`) that fills with light as you drag across it; six chapter ticks sit on the curve; arrow keys / Home / End step; large year + note update. | `role="slider"` `aria-valuenow`, `stroke-dasharray`, `[data-tick]`, `[data-year]`, `[data-label]`, `[data-knob]` |
| 05 | **Jewel case lid hinge flip** `jewel-lid-hinge-flip` · `fx-jlh` | Clear jewel case whose front lid swings open around its left hinge in 3D (`rotateY(-122deg)`), revealing tray, disc ring and liner-note card. Click the lid or the toggle. | root `data-open="on\|off"`, `aria-expanded`, `[data-lid]`, `[data-toggle]`, `[data-read]` |
| 06 | **Tracklist cue row** `tracklist-cue-row` · `fx-tcr` | Five-track list with simulated playback: click to cue (equalizer bars bounce, progress bar fills every 120 ms over 9 s), click again to pause, click another row to switch; switch stops cleanly in `destroy()`. | `.is-playing`, `aria-pressed`, `role="progressbar"` `aria-valuenow`, `[data-row]`, `[data-read]` |

### 02 · Unzip & Desktop Metaphors

| # | Module | What it does (and what to play with) | State hooks |
| --- | --- | --- | --- |
| 07 | **Zip pull unpack bar** `zip-pull-unpack-bar` · `fx-zpu` | Frosted zip folder with a zipper pull you really drag (pointer drag, track click, Arrow keys, Home/End) plus an **Unzip for me** auto-run. Teeth part with the pull; past 70 % three files lift out of the folder. | `role="slider"` `aria-valuenow`, `--p`, `.is-open`, `[data-pull]`, `[data-track]`, `[data-auto]`, `[data-read]` |
| 08 | **Frosted folder lid hinge** `frosted-folder-lid-hinge` · `fx-ffl` | Frosted-glass folder with a tabbed lid that lifts on its back hinge (`rotateX(-118deg)`) to reveal three stacked sheets; pointer tilts the folder (`--tx`, `--ty`); lid button or toggle. | root `data-open="on\|off"`, `aria-expanded`, `[data-lid]`, `[data-toggle]`, `[data-folder]`, `[data-read]` |
| 09 | **Unpacking card fan** `unpacking-card-fan` · `fx-ucf` | Five archive cards stack in a folder pocket; **Unpack** fans them into a staggered arc, clicking a fanned card lifts it forward and names it; **Restack** folds them back. | root `data-fan="on\|off"`, `.is-picked`, `aria-pressed`, `[data-card]`, `[data-toggle]` |
| 10 | **Retro file icon badge** `retro-file-icon-badge` · `fx-rfi` | Tiny retro desktop (ARCHIVE.OS taskbar) with four pixel file icons. Single click selects + shows the NEW badge; double-click (or Enter) pops a window with kind, folder and an Open file button; Escape / Close dismisses and returns focus. | `.is-selected`, `.is-open`, `aria-pressed`, `aria-hidden`, `[data-icon]`, `[data-window]`, `[data-close]` |
| 11 | **Dot-grid parallax mesh** `dot-grid-parallax-mesh` · `fx-dgm` | Canvas dot grid (22 × 12, three depth tiers) that lifts, peaks or rolls around the pointer; **mode** cycles Plane → Peak → Tide; readout reports pointer grid coordinates; rAF pauses off-screen, reduced motion paints one frame. | root `data-mode`, `data-px`, `[data-mode-btn]`, `[data-read]`, `role="img"` canvas |
| 12 | **Auto-tour unzip scrubber** `auto-tour-unzip-scrubber` · `fx-tus` | "Unzip it for me": five milestone stops on a scrubber. **Play tour** advances on a 950 ms timer while the fill bar grows and the readout names the stop; click any stop or the track, or use the arrow keys, to scrub; Pause stops the timer. | `role="slider"` `aria-valuenow`, `--t`, `aria-pressed`, `[data-stop]`, `[data-play]`, `[data-note]` |

### 03 · ASCII & Generative Type

| # | Module | What it does (and what to play with) | State hooks |
| --- | --- | --- | --- |
| 13 | **Morphing ASCII diamond field** `morphing-ascii-diamond` · `fx-mad` | Live 46 × 15 monospace field rendered from deterministic math that morphs between **Diamond**, **Ring** and **Wave** silhouettes. **Next shape** cycles; pointer shifts the morph mix (`data-mix`); amber tone for Wave; reduced motion renders one frame. | root `data-shape`, `data-mix`, `[data-shape-btn]`, `[data-field]`, `[data-pre]` |
| 14 | **Mono parting ripple** `mono-parting-ripple` · `fx-mpr` | 432 monospace glyphs that physically part around the pointer (each span translates along the pointer vector, `is-hot` tint). **Pull mode** reverses the force so glyphs lean in; leaving the field settles everything; readout counts moved glyphs. | root `data-moved`, field `data-mode="part\|pull"`, `[data-mode-btn]`, `[data-read]` |
| 15 | **Velocity stretch masthead** `velocity-stretch-masthead` · `fx-vsm` | Display masthead whose letters stretch tall, compress wide, skew and bounce with pointer velocity, then spring back. **Next word** cycles MOMENTUM → FIELDWORK → UNZIPPED and fires a burst. | root `data-vel`, `.is-hot`, `[data-word]`, `[data-mast]`, `[data-rule]` |
| 16 | **Scramble decode caption** `scramble-decode-caption` · `fx-sdc` | Caption link that scrambles through glyphs on hover, focus or click and resolves letter by letter into the real sentence (~28 ms steps). A completed decode lets the next press cycle three captions; readout confirms `Decoded · …`. | `.is-decoding`, `.is-decoded`, root `data-decoded`, `[data-link]`, `[data-text]`, `[data-read]` |
| 17 | **Contour line SVG divider** `contour-line-svg-divider` · `fx-cld` | Topographic SVG divider of seven live contour paths that roll slowly when idle and swell under the pointer (Gaussian bump + Gaussian falloff); **Depth** cycles Low → Mid → High amplitude; reduced motion paints one frame. | root `data-swell`, `[data-depth]`, `[data-line]`, `[data-stage]`, `[data-read]` |
| 18 | **Tabular index row** `tabular-index-row` · `fx-tir` | Tabular archive index with strict `tabular-nums`: each row opens its inline note via `grid-template-rows: 0fr → 1fr`; **Sort by year** reorders rows ascending → descending → index order with an enter animation. | `.is-open`, `aria-expanded`, `aria-pressed`, `[data-head]`, `[data-sort]`, `[data-list]`, `[data-read]` |

### 04 · Print Tickets & Tactile Controls

| # | Module | What it does (and what to play with) | State hooks |
| --- | --- | --- | --- |
| 19 | **Perforated tear ticket** `perforated-tear-ticket` · `fx-ptt` | Print ticket with a dashed perforation and a stub you tear by dragging down the perforation (or Arrow keys). Past 60 % the tear completes on release and the stub tilts away; **Tear stub** does it in one press; **Reset** folds it back. | root `data-tear-pct`, ticket `data-torn="on\|off"`, `role="slider"` `aria-valuenow`, `[data-perf]`, `[data-tear]`, `[data-reset]` |
| 20 | **Stamp seal confirm** `stamp-seal-confirm` · `fx-ssc` | Confirm button that drops a circular double-ring rubber stamp onto the receipt (`rotate(-24deg) scale(1.9)` → `rotate(-13deg) scale(1)` with a spring, ink-drip dot), readout switches to `Sealed by hand · order 4417`; press again to lift the seal. | root `data-sealed="on\|off"`, `aria-pressed`, `[data-confirm]`, `[data-seal]`, `[data-read]` |
| 21 | **Dual theme ripple toggle** `dual-theme-ripple-toggle` · `fx-dtr` | `role="switch"` that swaps the whole card Dusk ↔ Dawn with a circular ripple expanding from the switch (origin measured from the click, `--rs` reach). Headline, body copy, readout and switch thumb all change. | `role="switch"` `aria-checked`, `.is-light`, `.is-rippling`, `--rs`, root `data-theme`, `[data-switch]`, `[data-ripple]` |
| 22 | **Slide-up colophon sheet** `slide-up-colophon-sheet` · `fx-suc` | Bottom sheet dialog: **Colophon** slides the sheet up, moves focus to Close (`aria-modal`, `role="dialog"`), Escape / scrim / Close dismiss it, focus returns to the trigger, and the sheet carries `overscroll-behavior: contain` on both panel and scroller. | root `data-open="on\|off"`, `.is-open`, `aria-hidden`, `aria-expanded`, `[data-open-btn]`, `[data-sheet]`, `[data-close]` |
| 23 | **Corner-pin magnetic button** `corner-pin-magnetic-button` · `fx-cpm` | Corner button that leans toward the pointer inside a 170 px reach (`--mx/--my/--rot` up to 26 px + 4°), with a pin dot tracking at 70 %. Click pins it (cyan state, magnet released); click again releases. | root `data-pull`, `.is-pinned`, `aria-pressed`, `--mx`, `--my`, `--rot`, `[data-btn]`, `[data-pin]`, `[data-label]` |
| 24 | **Inline copy email pill** `inline-copy-email-pill` · `fx-ice` | Pill with an email address, **Copy** (Clipboard API → `execCommand` fallback → auto-select fallback) that morphs to a check + `Copied` for 1.8 s, and a real `mailto:` **Write** link beside it. | root `data-copied="true\|false\|idle"`, `.is-copied`, `[data-copy]`, `[data-copylabel]`, `[data-write]`, `[data-read]` |

---

## Craft rules baked into every module

Applied on purpose (the same rules UnslopMe v1.4.0 now enforces):

- **Real interaction, not a still** — 24/24 modules have a state model, a pointer or keyboard path, and a state assertion in `verify/interact.mjs`.
- **Hover only on hover-capable pointers** — every `:hover` block sits inside `@media (hover: hover)`.
- **Tactile press feedback** — every button/control has a visible `:active` state and/or JS press response; no dead-static controls.
- **Timing** — ease-out / spring curves only (`cubic-bezier(0.2, 1.4, 0.4, 1)` and friends); no `ease-in`; no `scale(0)` opens; state transitions ≤ 700 ms, delays ≤ 250 ms.
- **Touch targets** — every interactive control ≥ 44×44 px (`min-height: 44px`, icon buttons 44×44, tick/stop hit circles 44 px); `-webkit-tap-highlight-color: transparent` + `touch-action: manipulation`.
- **Focus visible** — `:focus-visible` ring (amber `#F59E0B`, 2 px, offset) on every control; dialogs move focus in and restore it.
- **Scroll containment** — `overscroll-behavior: contain` on dialog sheets and the previewer drawer.
- **Radical restraint** — no fake telemetry clocks, coordinates, `01/02/03` spam or pill walls in the previewer hero: one wordmark, one headline, one sentence, four plain family links, one scroll cue. (The micro readouts inside demo modules report *real state*: angle, %, selected title, glyphs moved.)
- **Reduced motion** — every animation, transition and canvas/rAF loop has a `prefers-reduced-motion: reduce` path; canvas modules draw one static frame.
- **Cleanup** — every `setup(root)` returns a cleanup that removes listeners, timers, rAF, observers and pointer capture; `destroy()` removes DOM + `<style>`.
- **Tabular numerals** — all counters, angles, years, prices and progress values use `font-variant-numeric: tabular-nums`.
- **Zero CLS** — previewer hero reveals after `document.fonts.ready` (`.fonts-ready`), cards reserve a fixed skeleton height, module roots fill a fixed 420 px (desktop) / 392 px (mobile) stage.

---

## Zero overlap with Packs #1–#17 and Effects Shelf

Checked against every existing `component-packs/*/index.json` (17 packs, 445 modules) and `effects-shelf/src/families/*`:

- **No slug or module name repeats** any earlier pack. The 24 slugs above appear only in Pack 18.
- **No interaction repeats**: earlier packs include `pouch-zipper-collapse` (a grid-row accordion with decorative teeth), `ascii-torus-field` / `ascii-sonar-type` / `ascii-plasma-field` (canvas shaders), `festival-ticket-stub-tear` (a static stub tear), `magnetic-pull-tile`, `magnetic-brass-dial`, `spring-detent-slider`, `holographic-foil-card`, `vinyl-turntable-dial`, etc. Pack 18's six spatial pieces, six unzip/desktop pieces, six ASCII type pieces and six print/tactile pieces are all new mechanics (dragged zipper pull, hinged jewel lid, diffraction disc with conic sheen, curved optical timeline, pointer-parted monospace glyphs, velocity-stretched masthead letters, scramble-decode caption, contour divider, perforated tear-along ticket, rubber-stamp seal, ripple theme switch, colophon bottom sheet, corner-pin magnet, copy-email pill).
- **Palette is fresh**: Deep Slate `#0C0F14` + Acid Amber `#F59E0B` + Cool Ice `#7DD3FC` — distinct from Pack 17's `#08090C` / violet `#A78BFA` / lime `#A3E635`, Pack 16's copper/indigo, and every earlier index palette.
- **Files never touched**: `effects-shelf/`, Packs #1–#17 and `notes.md` were read only for collision checks and left unchanged.

---

## Verification (2026-12-25)

All checks were run with the workspace Node 20 and headless Chromium (Puppeteer headless-shell with desktop hover media emulation), locally and against the live `csb.app` deployment.

| Pass | Command | Result |
| --- | --- | --- |
| Static manifest + boot + mounts + filters + search + 24×3 drawer + copy + reduced-motion + 3 viewports (overflow, CLS) | `node verify/verify.mjs` | **67 / 67 pass** |
| Per-module interactions (clicks, keys, drags, hovers, timers, focus, Escape) | `node verify/interact.mjs` | **118 / 118 pass** |
| Hover-Delta pixel diff (rest vs hover vs Tab-focus, PIL diff ≥ 0.08 %) | `node verify/hover-delta.mjs` | **24 / 24 pass** |
| Standalone snippet mount + destroy + React JSX parse (Babel) | `node verify/snippets.mjs` | **49 / 49 pass** (24 mount/destroy + 1 babel + 24 React parse) |
| Tailwind stack mount with Tailwind 3.4.16 | `node verify/tailwind.mjs` | **24 / 24 pass** |
| Live deployment: boot, 0 errors, 0px overflow, CLS < 0.02, 24×3 stacks, copy, search, filters at 1440×900 / 390×844 / 844×390 | `node verify/live-full.mjs https://ndv68f.csb.app/` | **38 / 38 pass** |
| UnslopMe v1.4.0 verify harness on the previewer (contrast, touch targets, hover media, ease-in, dialog overscroll, transition timing, active feedback, hover-delta, zero-CLS, canvas motion) | `unslopme-verify --dir . --entry index.html --viewports 1440x900,390x844` | **0 errors · 0 warnings · 44 passes (46 checks, 2 skips)** |

Live state after the final pass: 24 cards, 4 groups, 0 console/page errors, `document.scrollWidth === 1440` on desktop, drawer `Escape` closes, copy writes to clipboard, reduced-motion remount OK.

### Screenshots (live, host chrome scrubbed)

- `downloads/component-pack-fwa-18-live.png` — 1440×836 live hero (ASCII diamond field, dot grid, centred masthead)
- `downloads/component-pack-fwa-18-modules.png` — stacked live grids of Family 01 (Spatial Archives & Media Cases) and Family 03 (ASCII & Generative Type), 1440×1762
- `downloads/component-pack-fwa-18-family01.png`, `downloads/component-pack-fwa-18-family03.png` — individual clips

---

## Files

```
2026-12-25-fwa-spatial-pack-18/
├── index.html                 previewer (centred ASCII hero, filters, 24-card grid, API notes, drawer)
├── styles.css                 Deep Slate / Acid Amber / Cool Ice previewer theme
├── app.js                     card builder, lazy mount lifecycle, filters, search, code drawer, ASCII hero canvas
├── index.json                 24-module manifest (code for all 3 stacks inline)
├── sandbox.config.json        {"template":"static"}
├── styles/fonts.css           self-hosted Switzer + Commit Mono (WOFF2 data URIs)
├── src/
│   ├── _kit.js                shared mount / define / code builder (htmlToJsx, template guards)
│   ├── registry.js            imports + groups
│   └── modules/*.js           24 modules (meta, html, css, twHtml, twCss, setup, component)
├── modules/{slug}.json        24 standalone module records
├── build/build-index.mjs      manifest builder (node --experimental-default-type=module build/build-index.mjs)
├── verify/                    verify.mjs · interact.mjs · hover-delta.mjs · snippets.mjs · tailwind.mjs
│                              live-full.mjs · live-shots.mjs · local-shots.mjs · deploy.mjs · dev.html · launch.mjs
└── README.md                  this file
```

---

## Search keywords, aliases & common misspellings

**Pack level:** Unzipped pack 18 · FWA Spatial ASCII Tactile UI · component pack 18 · pack #18 · `fwa-spatial-pack-18` · `2026-12-25-fwa-spatial-pack-18` · 24 zero-dependency UI modules · 72 snippets · HTML CSS JS Tailwind React JSX · spatial archive UI · unzip desktop metaphor UI · ASCII generative type · print ticket UI · tactile controls · DISC archive inspired · 2026.zip inspired · Aino ASCII inspired · Neutomni ticket inspired · Deep Slate Acid Amber Cool Ice · `#0C0F14` `#F59E0B` `#7DD3FC`.
**Misspellings / typos:** unslopped pack 18 · unslopme pack 18 · compnent pack 18 · componet pack · compoent pack 18 · fwa pack 18 · spatail archive · zip folder UI · unziping animation · ascci diamond · asci art field · morfing ascii · asci morph · diffracton disc · difraction disc · jewelcase · jewel case hover · ziper · zipper pull UI · perferated ticket · perforatd ticket · tear off ticket · scrambel decode · scramble text effect · magnectic button · magnetik button · corner pin button · colofon sheet · copy email pill · dotgrid parallax · velcity stretch text · velocity text effect · contor divider · contour line divider · tabular index row · dual theme toggle · ripple theme switch · stamp seal button · rubber stamp confirm.

**Module aliases:**
- *fan stack wave switcher* — jewel case fan, album stack wave/shelf toggle, CD cover fan carousel, jewel case hover stack, record case wave.
- *spine shelf hover pull* — spine shelf hover, record spine pull, bookshelf hover out, archive spine rack, vinyl shelf hover.
- *diffraction disc tilt* — holographic CD disc, diffraction rainbow disc, conic sheen disc, disc angle slider, jewel disc flip sheen.
- *optical arc scrubber* — curved timeline slider, arc timeline scrubber, bezier timeline, chapter tick arc, optical scrubber.
- *jewel lid hinge flip* — jewel case open, clamshell case lid 3D, CD case hinge open, liner notes case flip.
- *tracklist cue row* — tracklist player row, album cue list, equalizer row player, simulated track progress, playlist row cue.
- *zip pull unpack bar* — zipper drag unzip, zip folder slider, unpack files from zip, zipper pull slider, unzip for me bar.
- *frosted folder lid hinge* — glass folder lid, frosted folder open 3D, folder hinge lift, glassmorphic folder tab.
- *unpacking card fan* — card fan pack, stacked cards unpack, wallet card fan, photos fan out, folder pocket cards.
- *retro file icon badge* — retro desktop icons, file icon double click, 90s desktop file icons, selected file badge, archive OS window.
- *dot-grid parallax mesh* — dot grid canvas, dotted mesh pointer wave, dot matrix parallax, grid dots ripple, canvas dot field.
- *auto-tour unzip scrubber* — auto tour milestones, guided tour scrubber, "unzip it for me" tour, step timeline auto play.
- *morphing ASCII diamond* — ASCII diamond field, ASCII morphing art, text-mode diamond, generative ASCII canvas, pre ASCII animation.
- *mono parting ripple* — monospace ripple text, characters part around cursor, glyph repel effect, text push away pointer, mono letter ripple.
- *velocity stretch masthead* — velocity kinetic type, pointer velocity letters, stretchy headline, variable stretch masthead, kinetic typography pointer.
- *scramble decode caption* — scramble text hover, decode text link, hacker text decode, caption scramble link, character scramble label.
- *contour line SVG divider* — topographic SVG lines, contour divider, topo line section break, iso-line divider, SVG wave contour.
- *tabular index row* — sortable index table, tabular numbers row, expandable index rows, archive index list, year sort rows.
- *perforated tear ticket* — tear-off ticket, perforated ticket drag, ticket stub tear, print ticket tear line, event ticket tear.
- *stamp seal confirm* — rubber stamp button, seal confirm, order stamped, wax/rubber stamp animation, confirmed seal.
- *dual-theme ripple toggle* — theme ripple switch, day night ripple toggle, Dusk Dawn switch, view transition circle, light dark ripple.
- *slide-up colophon sheet* — bottom sheet colophon, slide up info sheet, dialog sheet with Escape, credits bottom sheet, modal sheet overscroll contain.
- *corner-pin magnetic button* — magnetic corner button, magnet pull CTA, pin button magnetic, magnetic hover button, sticky pin CTA.
- *inline copy email pill* — copy email button, clipboard email pill, mailto pill, copy to clipboard pill, email contact pill.
