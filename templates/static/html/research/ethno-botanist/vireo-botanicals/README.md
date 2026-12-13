# Vireo Botanicals

A four-page site for a fictional hill-station glasshouse on the Palani hills: 212 rare
accessions tended under glass, and a needle-felt twin of each one kept in a drawer.
Static HTML, CSS and vanilla JavaScript. The hero is an asymmetric six-tile bento mosaic
with a live Three.js r160 felt terrarium — no models, no photographs, no build step.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Asymmetric six-tile **bento mosaic hero**: headline tile, tactile 3D greenhouse (drag to turn, click to mist), humidity gauge with needle and sparkline, accession counter, micro-flora badge and a room-tone tile. Then the **pour-scroll mist rite** (34% → 92% RH over three viewports of scroll, with falling droplets and a filling dome), four transparent specimen cutouts, the wool-bench story, and an adoption band. Working toasts and a Web Audio rain/leaf-chime toggle. |
| `specimens.html` | Sixteen **background-less SVG cutouts** with group chips, two range sliders (humidity, light), a skeleton loading state, pagination, an empty state, breadcrumbs, and a per-specimen sheet that is a centred modal on desktop and a bottom sheet on phones. |
| `climate.html` | A **288-cell canopy heat map** (12 benches × 24 hours) with a temperature / humidity metric switch and a live probe, the wet room's **spore dispersal as an ASCII field** that reveals on scroll and can be re-seeded, a felt **owl whose eyes follow the pointer** (click her), popover and tooltips, and a draggable/keyboard field-note carousel. |
| `adopt.html` | A three-step adoption: pick one of six open accessions, set a care plan (three switches plus a care-visit slider) with a live first-year total, then a validated form with inline errors, a written receipt and a success state. Five-question accordion below. |

## Stack and structure

```
index.html · specimens.html · climate.html · adopt.html
sandbox.config.json          {"template":"static"}
assets/fonts.css             @font-face declarations
assets/fonts/*.woff2         Switzer (4 weights), Commit Mono (2 weights)
assets/vendor/three.module.min.js   Three.js r160 (MIT)
assets/css/base.css          tokens, type, header, drawer, buttons, tiles, footer, toasts, tooltip, popover, chips, switches, ranges
assets/css/home.css          bento mosaic, pour scroll, accessions, wool bench, adoption band
assets/css/specimens.css     filter board, cutout cards, skeleton, empty state, pager, sheet/modal
assets/css/climate.css       heat map, ASCII stage, owl, carousel
assets/css/adopt.css         stepper, picks, plan, form, receipt, accordion
assets/js/site.js            header, drawer + focus trap, Web Audio engine, toasts, tooltip, popover, reveal, counters
assets/js/hero3d.js          the felt glasshouse: moss, cupped stitched leaves, mushrooms, ladybird, glass cloche, spores, mist
assets/js/art.js             the sixteen cutout drawings, hand-authored inline SVG
assets/js/data.js            specimens, benches, spotlights, FAQ, prices (edit content here)
assets/js/index.js           hero telemetry, mist wiring, pour scroll, droplets
assets/js/specimens.js       chips, ranges, skeleton, pagination, empty state, sheet
assets/js/climate.js         heat matrix, ASCII plume, gaze owl, carousel
assets/js/adopt.js           stepper, picks, plan total, validation, receipt, accordion
```

Open `index.html` directly, or serve the folder as static files (`python3 -m http.server`).
The ES modules load over `file://` in some browsers only, so a local server is the safe route.

## Design

60 % deep emerald `#062018` (panels `#08271D`–`#11402F`), 30 % crisp frost `#F2F7F5` on the
alternating bands, 10 % hyper coral `#FF4D2E` for primary actions and acid chartreuse
`#D9FF33` for live data and secondary marks. No warm cream, no beige, no terracotta.

Type is Switzer for display and text and Commit Mono for every readout, chip, accession
number and data label. Surfaces carry a fine procedural grain and a 1px dashed "stitch"
that follows the felt idea; the corners are deliberately uneven between large and small
tiles so the mosaic interlocks rather than aligning.

There is no left-text/right-visual hero anywhere. The home hero is six interlocking tiles:
copy top-left, the 3D cloche in the centre column, telemetry right, small craft tiles along
the bottom. On phones the mosaic becomes a single stack with the gauge and counter paired;
in short landscape the bare minimum of tiles is kept so nothing clips.

## Interaction and accessibility

Every control is wired: nav drawer with focus trap and Escape, audio toggle, mist button
and canvas click, gauge and countdown that respond to misting, filter chips, both range
sliders, reset, pagination, skeleton and empty states, modal open/close with backdrop,
Escape, focus trap and return focus, metric switch and 288 focusable heat cells, ASCII
re-seed, owl tracking and hoot, popovers, carousel arrows/dots/drag/arrow keys, stepper
forward/back, switches, slider total, field validation on blur and submit, receipt,
accordion, and the specimen deep link `#sheet-<id>`.

Skip link, visible chartreuse focus rings, `aria-pressed`/`aria-expanded`/`aria-current`,
polite live regions for the probe and toasts, reduced-motion support that freezes the 3D
drift, blinking owl, ASCII animation, reveals and skeleton shimmer, and a 0px horizontal
overflow budget at `1440×900`, `390×844` and `844×390`.

## Credits

Switzer (Indian Type Foundry, Fontshare free licence) and Commit Mono (Eigil Nikolajsen,
SIL OFL 1.1) are self-hosted. Three.js r160 is MIT. All drawings and the 3D scene are
original and procedural.
