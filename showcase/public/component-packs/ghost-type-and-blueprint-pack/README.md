# Ghost Type & Blueprint — 24 multi-stack components

A standalone, zero-dependency component pack. Ghost trails, sliced glyphs, architectural index cards, torn paper, lenses and micro-controls — each one a single ES module that mounts into any container, tears itself down cleanly, and ships three complete drop-in snippets.

No framework, no build step, no package.json. Drop the folder on any static host.

**Live:** https://mmtpjd.csb.app/  
**Editor:** https://codesandbox.io/s/mmtpjd  
**Live screenshot:** `downloads/component-pack-ghost-blueprint-live.png`

## What is inside

```
index.html                  live previewer (charcoal #0E0E0E / #141414)
preview.css                 previewer shell — bone #EDEBE6, cyan #7FD8E8, amber #E3A65C
preview.js                  builds 24 cards from the registry, mounts lazily
index.json                  machine-readable manifest: 24 entries, meta + all three snippets
sandbox.config.json         {"template":"static"} for CodeSandbox
src/registry.js             the 24 modules in display order, plus the four groups
src/_kit.js                 mount / destroy plumbing and snippet generation
src/components/*.js         one file per component (24 files)
styles/fonts.css            Switzer + Commit Mono, self-hosted as WOFF2 data URIs
verify/verify.mjs           headless-Chromium verification
verify/snippets/*.html      generated standalone pages, one per component
build/build-index.mjs       regenerates index.json from src/registry.js
```

## The contract

Every module in `src/components/{slug}.js` exports the same four things:

```js
import { mount, code, meta, component } from './src/components/ghost-trail-hero.js';

const instance = mount(document.querySelector('.slot'), {});
// instance.root   — the mounted element
// instance.meta   — { slug, name, group, blurb, hint }
// instance.destroy() — aborts listeners, cancels RAF/timers, removes style + root

code.htmlCssJs;  // complete drop-in: markup + scoped CSS + vanilla JS
code.tailwind;   // Tailwind markup + the state/keyframe CSS utilities cannot express
code.reactJsx;   // functional React component, same setup in a useEffect
```

`index.json` carries the same `code` strings for every entry, keyed by
`htmlCssJs`, `tailwind` and `reactJsx`.

## The 24

**01 — Ghost Type & Kinetic Text**

| # | Slug | What it does |
|---|------|--------------|
| 01 | `ghost-trail-hero` | Five copies of one word trailing the pointer at different depths |
| 02 | `slice-ripple-glyph` | Seven horizontal bands sheared by pointer height, struck on press |
| 03 | `echo-hover-headline` | Misregistered print echoes on contact plus a one-degree tilt |
| 04 | `negative-stagger-menu` | Bone-white wipes, 45ms apart, with the column leaning to the pointer |
| 05 | `split-line-clip-reveal` | Lines unmasks upward from their own baselines, hairline rule drawing |
| 06 | `kinetic-outline-ticker` | Two counter-flowing rungs; pointer x sets the tempo |

**02 — Architectural Index & Layout**

| # | Slug | What it does |
|---|------|--------------|
| 07 | `wireframe-active-gallery` | Six elevations; the active plate draws itself, the rest drop to dotted lines |
| 08 | `bottom-stack-accordion` | Panels on the frame floor opening upward with 0fr → 1fr growth |
| 09 | `thumbnail-flow-strip` | Seven plates on a sine path, strip sliding against the pointer |
| 10 | `grid-list-canvas-switcher` | Eight records, two canvases, FLIP-animated between them |
| 11 | `blueprint-outline-card` | Dimension lines, corner ticks, set-out geometry behind a switch |
| 12 | `scattered-fragment-cluster` | Loose plates springing into a 4-column cluster, magnetic on contact |

**03 — Surface Warp & Paper Physics**

| # | Slug | What it does |
|---|------|--------------|
| 13 | `cursor-crease-plane` | A blueprint plane folded along a live crease, deepening on press |
| 14 | `torn-edge-divider` | 24-segment hand-torn paper edge that lifts and roughens |
| 15 | `lens-bulge-frame` | Magnifying lens over a blueprint type field, pins on click |
| 16 | `magnetic-pull-tile` | 24 tiles on springs leaning into the pointer |
| 17 | `elastic-scroll-skew` | Scroll frame whose contents shear with velocity |
| 18 | `chromatic-outline-frame` | Three colour channels separating and snapping back into register |

**04 — Interactive Controls & Micro-UI**

| # | Slug | What it does |
|---|------|--------------|
| 19 | `corner-frame-expander` | Four brackets travelling out to frame the field, locking on press |
| 20 | `arc-waypoint-badge` | Courier badge walking a marker along a one-way arc |
| 21 | `wireframe-dim-toggle` | A switch that dims a solid to its construction wireframe |
| 22 | `stack-counter-pill` | Quantity pill from two odometer columns |
| 23 | `hover-state-timeline-btn` | 900ms arm timeline, press while armed to commit |
| 24 | `scroll-trace-progress` | Hand-drawn trace that draws itself with the scroll |

## Verification

```bash
LD_LIBRARY_PATH=/workspace/tools/atklibs/root/usr/lib/x86_64-linux-gnu \
node verify/verify.mjs
```

The script checks, in headless Chromium at 1440×900 and 390×844:

- `index.json` has 24 entries, 4 groups, no duplicate slugs, three non-empty stacks each
- all 24 React JSX snippets parse with esbuild
- all 24 mount with non-zero boxes inside their card stage, render content, and `destroy()` empties the slot with no leftover style tags
- all three stack tabs open, select and close on all 24 cards; copy buttons respond
- a targeted interaction for every one of the 24 components (26 pointer/render/state assertions)
- zero console, page and network errors; zero horizontal overflow at both widths
- all 24 generated standalone HTML+CSS+JS snippets mount and tear down

Result on the delivered build: **93 passed · 0 failed**.

Live re-check against `https://mmtpjd.csb.app/` (boots with 24, all 24 mount, all stack tabs work, no overflow at 1440 and 390, zero app errors): **8 passed · 0 failed**.

## Regenerate the manifest

```bash
node --experimental-default-type=module build/build-index.mjs
```
