# Editorial & Canvas — 30 multi-stack components

Thirty standalone, zero-dependency components across five groups, each shipped three ways:
**HTML + CSS + Vanilla JS**, **Tailwind**, and **React / JSX**. The previewer is a plain
charcoal page — no framework, no build step, no network calls at runtime.

**Live:** https://wr2p5q.csb.app/
**Editor:** https://codesandbox.io/s/wr2p5q

Deployed with the CodeSandbox Define API (38 files, static template, no package.json).

## What is in the pack

| # | Group | Components |
|---|-------|------------|
| 01 | Editorial Typography & Masks | `split-line-clip-reveal`, `kinetic-variable-weight`, `ink-bleed-underline`, `stagger-word-swap`, `circular-text-stamp`, `cursor-spotlight-headline` |
| 02 | Layout, Grids & Accordions | `bento-expand-tile`, `sticky-plate-stack`, `horizontal-rail-track`, `masonry-filter-shuffle`, `split-pane-resizer`, `drawer-sheet-peek` |
| 03 | Shaders, Canvas & Ambient FX | `voronoi-ripple-backdrop`, `ascii-dither-portrait`, `crt-scanline-vignette`, `aurora-mesh-ribbon`, `particle-constellation-net`, `sine-contour-topo` |
| 04 | Forms, Inputs & Micro-Feedback | `otp-segment-input`, `floating-notch-field`, `currency-format-stepper`, `password-strength-meter`, `inline-edit-cell`, `file-dropzone-progress` |
| 05 | Media, Audio & Playback UI | `waveform-scrub-player`, `vinyl-turntable-dial`, `lightbox-zoom-pan`, `frame-by-frame-stepper`, `equalizer-bar-visualizer`, `pip-floating-preview` |

## The contract

Every module under `src/components/{slug}.js` exports:

```js
import { mount, code, meta } from './src/components/bento-expand-tile.js';

const instance = mount(document.querySelector('.slot'), {});
// instance.root    — the wrapper element
// instance.meta    — { slug, name, group, blurb, hint }
// instance.destroy() — removes nodes, styles, listeners, RAFs, timers, observers

code.htmlCssJs; // complete drop-in: markup, scoped CSS, vanilla JS
code.tailwind;  // Tailwind utilities + the state CSS utilities cannot express
code.reactJsx;  // a functional component with its own cleanup effect
```

`index.json` carries all thirty entries with their three snippets, so a tool can
load the manifest and copy any stack without importing the modules.

## Files

```
index.html            previewer shell (sticky bar, intro, groups, API notes)
preview.css           charcoal previewer styles
preview.js            builds cards, lazy-mounts, stack tabs, copy, replay
index.json            generated manifest — 30 entries × 3 stacks
sandbox.config.json   { "template": "static" } for CodeSandbox
styles/fonts.css      Switzer + Commit Mono, embedded as WOFF2 data URIs
src/_kit.js           mount/destroy + snippet builder shared by all modules
src/registry.js       the five groups and thirty modules
src/components/*.js   one module per component
build/build-index.mjs regenerates index.json from the registry
verify/verify.mjs     headless Chromium: 1440×900 + 390×844, all interactions
verify/deploy.mjs     CodeSandbox Define API upload
verify/live.mjs       re-verifies the deployed URL and saves screenshots
```

## Run it

```bash
# any static server, from the pack root
python3 -m http.server 8080

# rebuild the manifest
node --experimental-default-type=module build/build-index.mjs

# full local verification (headless Chromium)
LD_LIBRARY_PATH=/workspace/tools/atklibs/root/usr/lib/x86_64-linux-gnu \
  node verify/verify.mjs
```

## Design notes

- Charcoal `#0E0E0E` / `#141414`, paper `#F2EFE9`, vermilion `#FF5C39`, acid `#C8F065`.
- Every demo is self-contained: no images, no audio files, no external libraries.
  Canvas pieces draw procedurally; media pieces simulate playback locally.
- Each component sizes itself with container queries (`cqi`), so the same markup works
  in a 320px card and a full-width section.
- `prefers-reduced-motion` is respected by the animated pieces (trails, aurora,
  contours, equalizer, CRT roll).
- All interactive pieces expose keyboard paths (arrows, Enter, Escape) and ARIA
  state (`aria-pressed`, `aria-expanded`, `aria-valuenow`, `role="slider"`).
