# Norden Polar

Live preview: https://46fqml.csb.app/

A four-page polar charter and ice-pilotage site: a right-aligned Swiss editorial
layout with a full-height Three.js icebreaker bleeding off the left edge.

Static HTML, CSS and ES modules. No build step, no framework, no runtime
dependencies except Three.js r160, which is self-hosted in `assets/vendor/`.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Left-bleed Three.js hero (icebreaker in a channel through pack ice, shader aurora), bottom-docked telemetry, ice-file stat band, fleet preview, scroll-poured ice-thickness gauge, lane table, quote band. |
| `fleet.html` | Register of 16 transparent SVG cutouts (icebreakers, tankers, tugs, hovercraft, RIB, catamaran, crane barge, helicopter, drone, AUV, ROV, towed sonar, buoy, hull frame, ice-belt plate, station module) with category chips, length range slider, loading skeletons, empty state, pagination, breadcrumbs, modal / bottom sheet unit sheets. |
| `ice.html` | 14 × 8 sea-ice thickness heat map with pointer tooltip, pinned cell readout and explanation popover; ASCII bathymetry that reveals as you scroll (replayable sweep); bridge pod whose lenses, radar sweep, beam and bearing follow the pointer; four-slide field-guide carousel. |
| `charter.html` | Three-step charter request: vessel and window, route and support switches, contact and confirm. Live draft summary with indicative mobilisation, inline validation, error summary, receipt with reference. Charter terms accordion. |

## Structure

```
index.html · fleet.html · ice.html · charter.html
sandbox.config.json            {"template":"static"}
assets/fonts.css               @font-face, woff2 embedded as data URIs
assets/fonts/*.woff2           Switzer 400/500/600/700, Commit Mono 400/700
assets/vendor/three.module.min.js   Three.js r160 (MIT)
assets/css/main.css            tokens, type, header, drawer, buttons, controls,
                               toasts, footer, reveal
assets/css/index.css           hero, telemetry, stat band, gauge, lanes
assets/css/fleet.css           toolbar, register grid, skeleton, empty, pager, sheet
assets/css/ice.css             heat map, popover, ASCII plot, pod, carousel
assets/css/charter.css         stepper, form, switches, summary, receipt, accordion
assets/js/site.js              header, drawer, toasts, reveal, counters, hull audio
assets/js/hero3d.js            Three.js scene: hull loft, superstructure, pack ice,
                               ice sheet with a cut channel, aurora shader, snow
assets/js/cutouts.js           16 inline SVG craft + register data
assets/js/index.js             fleet preview, live telemetry, pour gauge + toasts
assets/js/fleet.js             filtering, skeleton, pagination, empty, unit sheet
assets/js/ice.js               heat map, ASCII bathymetry, pod tracking, carousel
assets/js/charter.js           stepper, validation, switches, summary, receipt
```

Open `index.html` directly, or serve the folder as static files
(`python3 -m http.server` from this directory is enough).

## Design

Palette: Arctic Midnight `#050D1A`, Glacial White `#F1F5F9` for the alternating
band and the carousel, Aurora Mint `#10B981` for primary actions and data, Signal
Coral `#F43F5E` for the hull, warnings and thick ice. No cream, no terracotta,
no warm neutral background.

Type: Switzer for display and text, Commit Mono for every label, coordinate and
instrument readout. Both are self-hosted.

The hero layout is deliberately flipped: the 3D canvas runs off the left edge and
the editorial column is right-aligned on top of its fade, with a five-cell
telemetry strip docked to the bottom. There is no left-text / right-image hero
anywhere in the site.

Every vessel in `fleet.html` is drawn inline as SVG with a transparent
background — no bitmaps, no stock photography, no icon font.

## Interaction and accessibility

- Hero renders once at `prefers-reduced-motion` and pauses when scrolled away.
  If WebGL is unavailable it falls back to a drawn silhouette and keeps the copy.
- Hull audio (creak bed + sonar ping) is generated with Web Audio and only starts
  on the header toggle; it is off by default and muted when the tab hides.
- The ice gauge is scroll-driven, announces each class once through a toast, and
  shows a class log that lights as you pass it.
- Fleet filters use `aria-pressed` chips and a native range input; pagination is
  labelled and disabled at the ends; the unit sheet traps Tab, closes on Escape
  and on backdrop click, and becomes a bottom sheet under 900 px.
- Heat-map cells are buttons with roving tabindex and arrow-key navigation; the
  tooltip follows pointer and focus; the readout updates on click.
- ASCII plot reveals characters on scroll and can be replayed; the section has a
  text label and hover depths.
- The charter stepper validates each step, focuses the first invalid field,
  keeps a live summary, and reports errors in an alert region.
- Drawer and modal trap focus, Escape closes both, and the drawer restores focus.
- All motion is disabled under `prefers-reduced-motion`.

## Content

Fictional operator, fictional fleet, plausible Arctic numbers: 1A Super hull
ratings, 1.6 m continuous breaking, 74–80°N lanes, ice classes Y/M/S/X keyed to
0.3 / 0.7 / 1.2 / 2.0 m. Coordinates are real places; vessels, people and prices
are invented for the template.

## Verification

Checked in headless Chromium at 1440 × 900, 390 × 844 and 844 × 390, locally and
on the deployed `csb.app` build: zero horizontal overflow on all four pages, one
`h1` per page, both fonts loading, no application console errors (the deployed
preview's own phishing-check beacon 400/CORS messages are host noise). An
interaction script covers 46 checks across filters, skeletons, empty state,
pagination, unit sheet, heat-map selection, ASCII replay, pod tracking, carousel,
stepper validation and the submitted receipt; a reduced-motion pass confirms the
hero renders static and the ASCII plot appears whole. Hull audio was toggled on
and off on the deployed build.
