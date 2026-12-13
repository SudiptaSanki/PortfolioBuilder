# Kinetic & Tactile — 30 multi-stack components

A standalone, zero-dependency component pack. Rails that lean, curtains that drop, plates that lift under the pointer, gauges you can drag and rings that only finish under a real press — each one a single ES module that mounts into any container, tears itself down cleanly, and ships three complete drop-in snippets.

No framework, no build step, no package.json. Drop the folder on any static host.

**Live:** https://7p79p7.csb.app/  
**Editor:** https://codesandbox.io/s/7p79p7  
**Live screenshot:** `downloads/component-pack-kinetic-tactile-live.png`  
**Controls screenshot:** `downloads/component-pack-kinetic-tactile-controls.png`

## What is inside

```
index.html                  live previewer (charcoal #0E0E0E / #141414)
preview.css                 previewer shell — bone #ECEAE3, ember #FF6A3D, mint #A9E8C4
preview.js                  builds 30 cards from the registry, mounts lazily
index.json                  machine-readable manifest: 30 entries, meta + all three snippets
sandbox.config.json         {"template":"static"} for CodeSandbox
src/registry.js             the 30 modules in display order, plus the five groups
src/_kit.js                 mount / destroy plumbing and snippet generation
src/components/*.js         one file per component (30 files)
styles/fonts.css            Switzer + Commit Mono, self-hosted as WOFF2 data URIs
verify/verify.mjs           headless-Chromium verification (local)
verify/live.mjs             live re-check against csb.app + delivery screenshots
verify/snippets/*.html      generated standalone pages, one per component
build/build-index.mjs       regenerates index.json from src/registry.js
```

## The contract

Every module in `src/components/{slug}.js` exports the same four things:

```js
import { mount, code, meta } from './src/components/hold-to-confirm-ring.js';

const instance = mount(document.querySelector('.slot'), {});
// instance.root      — the mounted element
// instance.meta      — { slug, name, group, blurb, hint }
// instance.destroy() — aborts listeners, cancels RAF/timers, removes style + root

code.htmlCssJs;  // complete drop-in: markup + scoped CSS + vanilla JS
code.tailwind;   // Tailwind markup + the state/keyframe CSS utilities cannot express
code.reactJsx;   // functional React component, same setup inside a useEffect
```

`index.json` carries the same `code` strings for every entry, keyed by `htmlCssJs`, `tailwind` and `reactJsx`.

## The 30

**01 — Kinetic Navigation & Drawers**

| # | Slug | What it does |
|---|------|--------------|
| 01 | `magnetic-pill-nav` | Ring indicator leaves its seat and tracks the pointer, stretching as it travels |
| 02 | `split-curtain-drawer` | Seven slats drop 38ms apart over a rising menu; Escape folds it shut |
| 03 | `radial-command-wheel` | Six commands fan out on their own angles; the picked one logs in the HUD |
| 04 | `breadcrumb-morph-trail` | Crumbs morph between full pills and index dots, hairline sliding under the step |
| 05 | `keyboard-chord-palette` | Ctrl/⌘ K opens a palette that filters, walks with arrows and runs on Enter |
| 06 | `dock-magnifier-bar` | Seven icons scale on a gaussian curve around the pointer and settle back |

**02 — 3D Tilt & Depth Cards**

| # | Slug | What it does |
|---|------|--------------|
| 07 | `specular-foil-card` | Card pitches toward the pointer with a specular highlight pinned under it |
| 08 | `parallax-depth-layers` | Four planes move by different amounts; the front chip travels three times as far |
| 09 | `flip-ledger-card` | Statement turns over on press: ledger front, breakdown back, leaning meanwhile |
| 10 | `isometric-stack-deck` | Four plates on an isometric desk; next drops the top plate under the stack |
| 11 | `perspective-loupe-card` | 58px loupe at 2.2×, offset and scaled so the pixel under the cursor never moves |
| 12 | `hologram-edge-frame` | Conic edge light swings to face the pointer while a scanline keeps its own time |

**03 — Scroll & Progress Mechanics**

| # | Slug | What it does |
|---|------|--------------|
| 13 | `chapter-spine-scrubber` | Scrolling fills the chapter rail and lights every tick it has passed |
| 14 | `velocity-skew-marquee` | Three belts, two directions; pointer velocity adds drive and shears the type |
| 15 | `pinned-step-timeline` | Four steps on a pinned rail while the panel swaps copy in place |
| 16 | `reading-arc-ring` | Ring draws itself from stroke-dashoffset as the column is read |
| 17 | `sticky-header-compress` | Header pins and folds after 40px, opens again on the way up |
| 18 | `horizon-parallax-strip` | Sky, sun, clouds and three ridges drifting at six different rates |

**04 — Data & Telemetry Micro-UI**

| # | Slug | What it does |
|---|------|--------------|
| 19 | `sparkline-hover-probe` | Crosshair snaps to the nearest of 24 samples, dot and tooltip follow |
| 20 | `matrix-status-grid` | 96 nodes on a 16×6 matrix; hover reports, click pins into the detail strip |
| 21 | `live-delta-ticker` | Counter steps every 900ms with signed delta and a 24-slot bar history; pause freezes both |
| 22 | `segmented-meter-bar` | Ten segments, tap or drag, head segment lit, band label changes |
| 23 | `radial-gauge-dial` | 260° gauge you drag; arc and needle come from the same maths |
| 24 | `diff-split-compare` | Two versions of one function split by a draggable handle, line numbers kept |

**05 — Tactile & Interactive Controls**

| # | Slug | What it does |
|---|------|--------------|
| 25 | `hold-to-confirm-ring` | Ring fills over 1.2s of real press; release early and it drains |
| 26 | `spring-detent-slider` | Five detents; release anywhere and it springs to the nearest seat with overshoot |
| 27 | `multi-state-pill-toggle` | Three publish states under one travelling pill, each with its own accent |
| 28 | `tag-token-composer` | Enter or comma commits a chip; Backspace on an empty field takes one back |
| 29 | `toast-stack-queue` | Four toasts visible with 3.4s life bars; the fifth retires the oldest |
| 30 | `drag-reorder-list` | Dragged row follows the pointer, a slot shows the drop, the rest FLIP aside |

## Verification

```bash
LD_LIBRARY_PATH=/workspace/tools/atklibs/root/usr/lib/x86_64-linux-gnu \
node verify/verify.mjs
```

The script checks, in headless Chromium at 1440×900 and 390×844:

- `index.json` has 30 entries, 5 groups of six, no duplicate slugs, three non-empty stacks each
- all 30 React JSX snippets parse with esbuild
- all 30 mount with non-zero boxes inside their card stage, render content, and `destroy()` empties the slot with no leftover style tags
- all three stack tabs open, select and close on all 30 cards; copy buttons respond
- a targeted interaction for every one of the 30 components
- zero console, page and network errors; zero horizontal overflow at both widths
- all 30 generated standalone HTML+CSS+JS snippets mount and tear down

Result on the delivered build: **112 passed · 0 failed**.

Live re-check against `https://7p79p7.csb.app/` (boots with 30, manifest served, all three stack tabs carry their snippet, controls group mounts, hold-to-confirm reaches CONFIRMED, no overflow at 1440 or 390, zero app errors): **8 passed · 0 failed**.

## Regenerate the manifest

```bash
node --experimental-default-type=module build/build-index.mjs
```
