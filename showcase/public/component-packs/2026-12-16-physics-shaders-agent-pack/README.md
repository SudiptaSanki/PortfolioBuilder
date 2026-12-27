# Physics, Shaders & Agent UI

Twenty-four standalone components in four groups of six: shader-style canvas surfaces, ASCII and kinetic
physics, CSS-3D micro-craft controls, and agent and telemetry panels. Every module ships three ways —
**HTML + CSS + vanilla JS**, **Tailwind**, and **React / JSX** — generated from the same source the live
preview mounts. Zero dependencies, no build step, no `package.json`.

```
Palette   Carbon #09090B · Zinc #F4F4F5 · Cyan #22D3EE · Violet #A855F7
Stacks    3 per module (72 drop-in snippets)  Dependencies 0
Live      https://jtrpc7.csb.app/   ·   editor https://codesandbox.io/s/jtrpc7
```

## Group 01 — Canvas & Shader Surfaces

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 01 | Isobar contour CTA field | `isobar-contour-cta-field` | A scalar field from four gaussian peaks traced into isobars with marching squares every frame; the pointer is a fifth peak. The CTA steps the interval 40 → 20 → 10 m and re-traces at double the levels. |
| 02 | Burin copperplate hatch | `burin-copperplate-hatch` | An engraved plate computed per pixel: three burin passes at 0°, 45° and 90°, each biting only where the plate is dark. The pointer burnishes; the angle buttons re-cut the plate. |
| 03 | Voronoi crack seam compare | `voronoi-crack-seam-compare` | Both halves are computed: a 12 × 8 grid mesh against the Voronoi diagram of 34 jittered sites, built by clipping each cell against the perpendicular bisector of every other site. The seam is a jagged crack and a real slider. |
| 04 | Chladni wave slider | `chladni-wave-slider` | The standing-wave solution `cos(nπx)cos(mπy) − cos(mπx)cos(nπy)` per pixel, sand landing on the nodal lines. Two sliders retune the plate and the pattern morphs continuously. |
| 05 | Iridescent oil-slick plane | `iridescent-oil-slick-plane` | Thin-film interference: one thickness map drives a separate phase delay for red, green and blue, so the colour is a real reflectance. Bands, three film bands, pointer thinning. |
| 06 | Holographic foil card | `holographic-foil-card` | A foil laminate in CSS: conic spectral film, diffraction grating, specular lobe whose hue rotates with the tilt, content and guilloche ring on separate Z planes. Enter flips to the authentication side. |

## Group 02 — ASCII & Kinetic Physics

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 07 | ASCII plasma field | `ascii-plasma-field` | A four-term plasma quantised into a glyph ramp and a five-step colour ramp; the pointer injects a ripple, three ramps re-cut the surface. |
| 08 | ASCII terrain parallax | `ascii-terrain-parallax` | A perspective terrain in type: rows are depth slices, columns are world rays, height from two octaves of value noise, and distance thins the glyphs like aerial perspective. |
| 09 | ASCII solar eclipse corona | `ascii-solar-eclipse-corona` | A limb-darkened disc of glyphs, a punched-out moon and streamers sampled on the angle. Coverage is the real lens area of two intersecting circles. |
| 10 | Letterpress quoin lockup | `letterpress-quoin-lockup` | A forme held by two quoins: locking drives the wedges in, every letter squashes into the impression, the screw turns 220° and the travel reads out in millimetres. |
| 11 | Caustic coverflow pane | `caustic-coverflow-pane` | A coverflow on a glass rail with a drifting caustic network in screen blend; the active plate takes the brightest caustic. Drag, arrows or click. |
| 12 | Dialog emerge trigger | `dialog-emerge-trigger` | The dialog unfolds from the centre of the button that opened it, with the origin measured at open time, a real focus trap, Escape to close and an acknowledged state left on the trigger. |

## Group 03 — CSS-3D & Micro-Craft

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 13 | Solder-bead toggle | `solder-bead-toggle` | A switch whose knob is a solder bead: metal gradient, wet-iron highlight, meniscus fillet that forms only while it melts onto the far pad. Real `role="switch"` semantics. |
| 14 | Sundial time picker | `sundial-time-picker` | A horizontal sundial as a time picker: the shadow falls opposite the sun hour angle, 24 ticks built at mount, five-minute snap, Enter takes the clock. |
| 15 | Dovetail stepper | `dovetail-stepper` | A dovetail key slides along the rail and seats into the notch of the current step, placed from measured block centres so it survives a resize. |
| 16 | Gravity-well button | `gravity-well-button` | Every letter runs its own spring and gravity integrator: pressing spikes the well, the label collapses toward the centre and rebounds. Hold past 480 ms to charge. |
| 17 | Broken-grid tilt card | `broken-grid-tilt-card` | Four plates set deliberately off register on four Z planes; the card tilts and the plates slide into register while you are on it, then break apart again. |
| 18 | Prism-split display | `prism-split-display` | One line split into three channels and recombined in screen blend like a prism; the split follows the pointer, the prism turns with it, dispersion steps in degrees. |

## Group 04 — Agent & Telemetry UI

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 19 | Agent task queue | `agent-task-queue` | A working queue: one task runs at a time, progress is integrated per frame, finishing promotes the next item, a failed task holds until retried. |
| 20 | Inference waterfall trace | `inference-waterfall-trace` | A waterfall placed from real offsets and durations — tokenise, prefill, four attention blocks, decode, sample. A playhead sweeps and clicking a span pins it. |
| 21 | Taint-flow guardrail bar | `taint-flow-guardrail-bar` | Public and tainted tokens travel one rail; two guardrails drop the tainted ones or let them through. Switch a gate off and the sink really takes the leak. |
| 22 | Context window meter | `context-window-meter` | Four segments against a hard 200k limit with the compaction threshold on the scale. Add a turn grows history; Compact drops it to 45 % and reflows every segment. |
| 23 | Workflow run timeline | `workflow-run-timeline` | A vertical run with a real fan-out: two parallel branches drawn off the spine, a retried step and a queued tail. Selecting a step writes its own detail. |
| 24 | Approval risk gate | `approval-risk-gate` | Three weighted factors score the action and the tier sets the ceiling. Approve is a hold that decays; above the ceiling the gate refuses and asks for a second approver. |

## Files

```
index.html            previewer (search, four group filters, code drawer)
preview.css           previewer theme — carbon, zinc type, cyan + violet accents
preview.js            mounts cards as they approach the viewport, opens the drawer
index.json            manifest: 24 components, 4 groups, all six code strings each
modules/{slug}.json   one record per component (html_css_js / tailwind / react_jsx)
src/_kit.js           mount() + code-string builder used by every module
src/registry.js       the pack's single source of truth in the browser
src/modules/{slug}.js one module: meta, html, css, twHtml, twCss, setup(root)
styles/fonts.css      Switzer + Commit Mono, inlined as WOFF2 data URIs
verify/               Chromium passes: verify, snippets, tailwind, images, live, deploy
sandbox.config.json   {"template":"static"}
```

## Using a module

```js
import { mount } from './src/modules/chladni-wave-slider.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root · inst.meta · inst.destroy()
```

Or copy a whole stack out of the drawer in the previewer:

```js
import { code } from './src/modules/chladni-wave-slider.js';

code.htmlCssJs; // wrapper + scoped CSS + script, one paste
code.tailwind;  // utilities for layout/colour/type + state CSS + the same setup
code.react;     // functional component, cleanup returned from useEffect
```

Every `setup(root)` returns a cleanup function; `mount()` calls it on `destroy()` along with the node and
style removal. Every module honours `prefers-reduced-motion`, keeps its CSS scoped to its own root class,
and keeps its data inside `setup` so the serialised snippets run without the module around them.

## What was verified

Local, headless Chromium (`verify/verify.mjs`, 64/64 passing): 24 cards and 4 groups in the DOM, every
module mounted with a real box and its style sheet present, group pills at 6 each and All at 24, search
narrowing to one, the drawer showing three non-empty stacks across 24 × 3, copy writing the clipboard,
Escape closing the drawer, remount under `prefers-reduced-motion`, no console or page errors, and no
horizontal overflow at 1440 × 900, 390 × 844 and 844 × 390.

Snippets (`verify/snippets.mjs`, 49/49): every HTML/CSS/JS snippet mounted in an empty page, checked and
destroyed, and every React snippet parsed with Babel's JSX preset. Tailwind (`verify/tailwind.mjs`, 24/24):
each Tailwind snippet mounted on the Play CDN. Images (`verify/images.mjs`): the five photographs in the
caustic coverflow all decode at their real width.

Live (`verify/live-full.mjs` against the deployed sandbox, 21/21 at 1440 × 900 and 9/9 at each small
viewport): the same interactions on `csb.app` — every module mounted in the grid, all five filters, all
24 × 3 drawer stacks, the copy button, Escape, search, drawer geometry, and zero app errors. The two
delivery pictures are `downloads/component-pack-physics-agent-live.png` and
`downloads/component-pack-physics-agent-modules.png`.

CodeSandbox sandboxes are create-only: a redeploy issues a new id, so share only the newest link above.
