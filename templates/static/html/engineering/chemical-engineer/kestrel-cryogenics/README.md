# Kestrel Cryogenics

Live preview: **https://r456t3.csb.app/**

A four-page template for a cryogenic engineering shop: a stepped diagonal
three-column staircase hero over a full-bleed Three.js model of an insulated LNG
vessel and its globe-valve manifold, then a unit register, a thermal file and a
three-step dispatch request.

Static HTML, CSS and ES modules. No build step, no framework, no runtime
dependency except Three.js r160, self-hosted in `assets/vendor/`.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Staircase hero (`01`/`02`/`03` staggered columns carrying "Cold, / held / to the degree"), full-bleed Three.js plant — insulated vessel V-211, manifold M-04, three globe valves, gauges, dewar, frost-vapour plume — with drag-to-orbit and a scroll-through dolly, stage HUD readouts, vent button, scroll-poured cool-down gauge (Kelvin and bar), toasts. |
| `valves.html` | Register of 16 transparent SVG cutouts (globe, angle globe, butterfly, bellows, dewar, instrument), type chips, two range sliders (bore, pressure), skeleton loading, empty state, pagination, breadcrumbs, and a unit sheet that is a side panel on desktop and a bottom sheet on mobile. |
| `thermal.html` | 8 × 12 boil-off / pressure heat map with hover readout and pinned cell, an ASCII liquefaction phase curve that draws on scroll (replayable), dual optical cryo-level sensors whose pupils track the pointer and can be calibrated, a method popover, a sapphire tooltip, and a four-slide field-note carousel. |
| `dispatch.html` | Three-step dispatch request — scope, site, contact — with a stepper, validation on every step, toggle switches for options, an indicative-price summary rail, a receipt with a reference, and a single-open terms accordion. |

## Structure

```
index.html · valves.html · thermal.html · dispatch.html
sandbox.config.json                 {"template":"static"}
assets/fonts.css                    @font-face, woff2 embedded as data URIs
assets/fonts/*.woff2                Switzer 400/500/600/700, Commit Mono 400/700
assets/vendor/three.module.min.js   Three.js r160 (MIT)
assets/css/main.css                 tokens, type, header, drawer, buttons, chips,
                                    forms, toasts, page head, footer, reveal
assets/css/index.css                staircase hero, stage HUD, pour gauge, systems
assets/css/valves.css               filter bar, cutout grid, skeleton, pager, sheet
assets/css/thermal.css              heat map, ASCII plot, sensors, carousel
assets/css/dispatch.css             stepper, form, switches, rail, receipt, accordion
assets/js/site.js                   header, drawer, toasts, reveal, counters, cryo audio
assets/js/hero3d.js                 Three.js scene: vessel shell with lagging texture,
                                    saddles, manifold, valves, gauges, dewar, vapour
assets/js/index.js                  stage readouts, vent, scroll-poured gauge
assets/js/valves-data.js            16 unit records + parametric SVG cutout artists
assets/js/valves.js                 filtering, skeleton, pagination, empty, unit sheet
assets/js/thermal.js                matrix, ASCII curve, sensors, carousel, popover
assets/js/dispatch.js               stepper, validation, summary, receipt, accordion
```

Open `index.html` directly, or serve the folder as static files
(`python3 -m http.server` from this directory is enough).

## Design

- **Palette** — Deep Slate Blue `#060E1B` ground, Frost White `#F4F7FA` for the
  alternating cool-down band and the carousel, Electric Cyan `#06B6D4` for primary
  actions and cold data, Neon Amber `#F59E0B` for warnings, warm-state data and the
  dispatch band. No warm cream, no pure black.
- **Type** — Switzer (800/700 display, 400 body) and Commit Mono for every label,
  figure and drawing annotation. Both self-hosted; the CSS embeds the woff2 files
  as data URIs so a deployed folder needs nothing else.
- **Hero** — no two-column text/visual hero. The headline is split across three
  columns that step down diagonally (`--i` offsets of 0 / 1 / 2 steps), each with
  its own rule, outlined index and support copy, so the staircase is the layout.
- **Stage** — the 3D section is a 260vh scroll track with a sticky 100vh canvas.
  Dragging orbits the camera; scrolling dollies it from the battery limit into the
  valve battery, and the HUD readouts and the step rail follow. Portrait phones get
  an automatic pull-back so the vessel is never cropped.

## Interaction and accessibility

- Every control is wired: chips, both range sliders, pagination, reset, skeleton
  and empty states, unit sheet (Escape, scrim, focus trap, bottom sheet under
  700px), heat cells, popover, tooltip, ASCII replay, sensor calibration, carousel
  arrows/dots/swipe/arrow keys, stepper, switches, validation with an error summary,
  receipt, copy reference, accordion.
- Web Audio is opt-in: the header toggle builds the graph on the first click and
  plays a filtered-noise vent, a valve clunk and a compressor bed. Nothing autoplays.
- `prefers-reduced-motion` stops the camera drift, the vapour animation, the ASCII
  sweep and all transitions.
- Drawer and sheet close on Escape from anywhere, trap Tab, lock body scroll and
  restore focus; the drawer's own links close it on navigation.

## Verification

Headless Chromium (SwiftShader) against the folder and against the live sandbox:

- 4 pages × 3 viewports (1440×900, 390×844, 844×390): document `scrollWidth −
  clientWidth` is **0** at the top and at the bottom of every page.
- 99 scripted checks on the local build: WebGL context and frame count, gauge
  pour, stage progress, vent and sound toggles, drawer open/Escape/navigate,
  16 units, chip filter, skeleton, page 3 of 4 cards, empty state and reset,
  unit sheet open/close/add, 96 heat cells and pinning, popover, ASCII reveal and
  replay, pupil tracking, calibration toast, carousel next/prev, step validation,
  option toggles, price updates, receipt reference, restart, accordion.
- 33 checks against the live `csb.app` build, including asset fonts/CSS/JS 200,
  font loading, and the same viewport overflow pass.

Screenshots: `downloads/kestrel-cryogenics-live.png`,
`downloads/kestrel-cryogenics-valves.png`.

## Notes

- The dispatch form validates and produces a receipt in the browser; nothing is
  sent anywhere and no order is placed.
- The plant model and the thermal data are illustrative, not for a P&ID — the stage
  says so on screen.
