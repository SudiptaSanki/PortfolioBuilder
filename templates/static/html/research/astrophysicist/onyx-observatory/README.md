# Onyx Observatory

A four-page template for a fictional sixteen-dish radio observatory in the high desert of New Mexico. Instrument-panel typography, a full-width four-column accordion hero, and a live three.js array you can steer by dragging.

## Pages

| Page | What it holds |
| --- | --- |
| `index.html` | Four-band horizontal accordion hero (expands on hover and tap), full-bleed three.js array of sixteen steerable dishes with shader-faded beam cones, live azimuth/elevation readouts, target chips, auto-track / sweep / park controls, Web Audio pulsar-sweep toggle, scroll-driven "pour" baseline-aperture gauge, metrics strip, tonight's queue on a Mist band. |
| `dishes.html` | Inventory of sixteen dishes drawn as background-less transparent SVG cutouts (four bowl variants, four elevations, four feed types), band + status chips, two range sliders, live count and empty state, modal on desktop / bottom sheet on mobile, receiver diagnostic with skeleton state, maintenance log with pagination, breadcrumbs. |
| `sky.html` | Canvas 21-cm hydrogen heat map across RA 0h–24h with hover coordinate readout, graticule and a column-density / velocity palette switch; ASCII-revealed pulsar dispersion plot; twin optical guide-scope "eyes that follow you"; popover and tooltips; scroll-snap capture carousel with dots, arrows, keyboard and drag. |
| `observe.html` | Three-step stepper with per-step validation, review summary and confirmation state; toggle switches; exclusive FAQ accordion; header drawer shared with every page. |

## Palette & type

- Space Indigo `#070B16` — ground
- Mist `#EEF2F7` — alternating band (maintenance log, FAQ)
- Electric Cyan `#06B6D4` — primary actions, data
- Laser Lime `#84CC16` — secondary highlights
- Switzer (400–700) for display and text, Commit Mono for labels, numbers and readouts. Both self-hosted in `assets/fonts/`, declared in `assets/fonts.css`.
- No warm-cream or terracotta anywhere. Sharp 2px radii, hairline rules, mono micro-labels, slab-of-glass panels.

## Files

```
index.html · dishes.html · sky.html · observe.html
sandbox.config.json            {"template":"static"}
assets/css/main.css            design system + every page section
assets/fonts.css               @font-face declarations
assets/fonts/*.woff2           Switzer + Commit Mono
assets/js/site.js              header, drawer, toasts, reveal, UTC clock, audio
assets/js/home.js              accordion + pour gauge + target chips
assets/js/array3d.js           three.js r160 scene (ES module)
assets/js/dishes.js            dish data, SVG cutouts, filters, sheet, log
assets/js/sky.js               heat map, ASCII plot, eyes, popover, carousel
assets/js/observe.js           stepper, validation, toggles, FAQ
assets/vendor/three.module.min.js   three.js r160 (MIT)
verify/verify.mjs              headless Chromium verification (pages + interactions)
```

## Run locally

Any static server from this folder, for example:

```sh
python3 -m http.server 8080
```

The three.js scene is an ES module and the fonts are relative, so `file://` will not do.

## Verification

```sh
LD_LIBRARY_PATH=/workspace/tools/atklibs/root/usr/lib/x86_64-linux-gnu:/workspace/tools/atklibs/extra \
node verify/verify.mjs
```

- 4 pages × 3 viewports (1440×900, 390×844, 844×390): zero horizontal overflow, clean console, no failed requests, key sections and 16 dish cards present, three.js reports `data-ready="1"`.
- Interaction pass: accordion switching, audio toggle, toasts, drag steering, target chips, auto/sweep/park, pour gauge, filters, sliders, empty state, dish sheet (open, actions, Escape), scan skeleton → result, pagination, heat-map hover and palette, ASCII reveal/replay, eye tracking, popover, tooltip, carousel, stepper validation and submit, toggles, FAQ, mobile drawer with scroll lock, landscape drawer and accordion.
- `prefers-reduced-motion` is respected: reveal, drifting camera, blinking eyes and the ASCII sweep all settle immediately.

## Deploy

`assets/fonts.css` uses relative font files; the CodeSandbox Define API stores text only, so the deployment build runs a script that inlines the woff2 files as `data:` URIs in `assets/fonts.css` before posting the whole folder with `sandbox.config.json` set to the static template. All JS and the three.js vendor file ship as plain text.

Fictional facility, real craft. Credits: Switzer (Indian Type Foundry, Fontshare free licence), Commit Mono (Eigil Nikolajsen, SIL OFL 1.1), three.js (MIT).
