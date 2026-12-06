# Kinetic Grid & Orbit — six grid components

Six standalone grid systems for interfaces that should react when someone touches them. Each is a self-contained ES module — markup, scoped CSS and a `mount(container, options)` entry point — with no dependencies, no build step and no framework.

Preview shell: `index.html` — charcoal ground (`#0E0E0E` / `#141414` / `#F2F2F2`) with a mint accent (`#2EE59D`), Switzer + Commit Mono embedded as WOFF2 data URIs. Every card is a live stage; **Code** opens the full snippet.

## The six

| # | Effect | File | Interaction | What it does |
|---|--------|------|-------------|--------------|
| 01 | Sliding puzzle grid | `src/effects/sliding-puzzle-grid.js` | Click a tile, arrow keys | A 4 × 4 plate cut into fifteen tiles and one gap. Tiles move on registered `--col` / `--row` custom properties, so CSS grid placement itself is the animation; nearby tiles round off and lift under the pointer. Detects the solved state. |
| 02 | Gaussian wave matrix | `src/effects/gaussian-wave-matrix.js` | Move, click, `Enter` | 14 × 9 tiles over a damped membrane. Each pointer trail and click seeds a Gaussian radial wavefront; every frame the field is rebuilt from the live fronts, so waves cross, stack and decay. |
| 03 | SVG orbit dial | `src/effects/svg-orbit-dial.js` | Hover to hold, speed buttons, node click | Eight geometric milestone nodes orbit an SVG ring. Hovering holds the dial, 0.5× / 1× / 2× set the rate, and clicking a node opens that step in the inspector with prev/next. |
| 04 | Random-cell SVG mask | `src/effects/random-cell-mask.js` | Scroll into view, click, trigger button | A 12 × 8 grid of `shape-rendering="crispEdges"` mask cells in a freshly shuffled order snaps an architectural plate into view — and takes it away again. |
| 05 | Blueprint glow grid | `src/effects/blueprint-glow-grid.js` | Move, click, arrow keys | A 28 px survey grid at 1:50. Lines thicken and light up inside a radius around the pointer, the readout snaps to the nearest intersection, and clicks drop labelled survey pins. |
| 06 | Magnetic cell repulsion | `src/effects/magnetic-cell-repulsion.js` | Move, click | Ninety-six rounded cells, each on its own spring. The pointer parts and tilts them; a click sends an impulse through the field. |

## Use one effect

```js
import { mount } from './src/effects/sliding-puzzle-grid.js';

const fx = mount(document.querySelector('#hero'), {});
// fx.reset()   — back to the first frame
// fx.pause()   — stop animation (drawer, route change)
// fx.resume()  — continue
// fx.destroy() — removes listeners, observers and markup
```

Or copy the **full snippet** from the Code panel and paste it anywhere inside `<body>`: markup, `<style>` and `<script>` arrive together, scoped under a single `.fx-*` prefix.

Every module exports the same surface:

```js
export const meta   // { slug, name, blurb, hint, kind, render, tags, root, tall }
export const html   // markup string, root carries data-fx="<slug>"
export const css    // scoped styles string
export function create(root, options)  // → { reset, pause, resume, destroy, state? }
export function mount(container, options)
```

## Structure

```
index.html                    preview shell
styles/fonts.css              Switzer + Commit Mono, WOFF2 data URIs
styles/shell.css              shell design system
src/main.js                   card grid, filters, code drawer, snippet builder, clipboard
src/effects/*.js              one self-contained module per effect
sandbox.config.json           {"template":"static"}
```

## Notes

- Every animation loop pauses when its card leaves the viewport (`IntersectionObserver`) and when the code drawer opens.
- `prefers-reduced-motion: reduce` is honoured: idle motion stops, springs and waves soften, control-driven changes stay instant.
- State is exposed as `data-*` attributes on each root (`data-moves`, `data-solved`, `data-energy`, `data-angle`, `data-state`, `data-pins`, `data-parted`) so the effects are easy to drive from tests or from your own UI.
- Snippets are generated from the running module (`create.toString()`), so what you copy is exactly the code that ran in the card — and each of the six was loaded standalone to confirm it still works outside the shell.
- This pack is independent of `effects-shelf/` and imports nothing from it.
