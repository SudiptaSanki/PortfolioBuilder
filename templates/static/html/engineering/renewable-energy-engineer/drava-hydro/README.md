# Drava Hydro

Live preview: **https://fj8p2q.csb.app/**
Editor: https://codesandbox.io/s/fj8p2q

A four-page template for a low-head hydro works: a centred floating monolith over a full-bleed Three.js Kaplan turbine, then a register of sixteen cutouts, a cavitation matrix with an ASCII hill chart and optical shaft sensors, and a three-step plant-fit request.

Static HTML, CSS and ES modules. No build step, no framework, no runtime dependency except Three.js r160, vendored in `assets/vendor/`.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Centred monolith (glass slab, 4 HUD readings, descent rail) over a full-bleed 3D Kaplan machine — five-blade runner, sixteen wicket gates, cutaway spiral casing, penstock, draft tube and water particles — with drag-to-orbit and a scroll dolly. A 200vh scroll-poured m³/s gauge reads throat flow, head, efficiency, shaft output and gate opening; toasts; Web Audio water rush and 50 Hz generator bed. |
| `runners.html` | Register of 16 background-less transparent SVG cutouts (blades, wicket gates, draft tubes, bearings), family chips, search, two fit sliders (Ø, head) that narrow the set, skeleton loading, empty state, pagination, breadcrumbs, and a part sheet that is a centred modal on desktop and a bottom sheet on phones. |
| `cavitation.html` | 10 × 12 cavitation and pressure matrix with hover readout, keyboard arrows and pinned cells, a layer switch between pressure and σ margin; an ASCII hill chart that writes itself on scroll and replays; dual optical shaft-runout sensors whose pupils follow the pointer and whose needles beat live; a measured tooltip, a method popover; a four-slide field-note carousel with arrows, dots, keyboard and swipe. |
| `intake.html` | Three-step plant-fit request — river, machine, contact — with a stepper, live indicative envelope rail (class, Ø, output, gate circle), validation on every step, four toggle switches, a review panel, a receipt with reference and copy, and a single-open terms accordion. |

## Structure

```
index.html · runners.html · cavitation.html · intake.html
sandbox.config.json                 {"template":"static"}
assets/fonts.css                    @font-face, woff2 embedded as data URIs
assets/fonts/*.woff2                Switzer 400/500/600/700, Commit Mono 400/700
assets/vendor/three.module.min.js   Three.js r160 (MIT)
assets/css/base.css                 tokens, type, header, drawer, buttons, chips,
                                    fields, switches, toasts, page head, footer
assets/css/index.css                stage, monolith, HUD, ledger, pour gauge, floor
assets/css/runners.css              toolbar, contact sheet, skeleton, pager, sheet
assets/css/cavitation.css           matrix, legend, ASCII plot, sensors, carousel
assets/css/intake.css               stepper, form, switches, review, rail, accordion
assets/js/site.js                   header, drawer, toasts, reveal, counters, audio
assets/js/hero3d.js                 Three.js scene: runner, gates, spiral, penstock,
                                    draft tube, tailwater, water particles
assets/js/index.js                  stage readouts, descent rail, pour gauge
assets/js/runners-data.js           16 records + parametric SVG cutout artists
assets/js/runners.js                filtering, sliders, skeleton, pager, sheet
assets/js/cavitation.js             matrix, ASCII hill chart, sensors, popover, notes
assets/js/intake.js                 stepper, validation, envelope, review, receipt
verify/verify.mjs                   4 pages × 3 viewports + every control
build-fonts.py                      re-inline the woff2 files into fonts.css
deploy.py                           deploy the folder to csb.app (static)
```

Open `index.html` directly, or serve the folder as static files
(`python3 -m http.server` from this directory is enough).

## Design

- **Palette** — Deep Midnight Teal `#05161A` ground, Ice Mist `#F0F6FA` for the
  process and FAQ bands, Electric Cyan `#06B6D4` for primary actions and data,
  Signal Amber `#F59E0B` for the warning layer, the cavitation edge and the
  secondary accent. No warm cream, no terracotta, no pure black.
- **Type** — Switzer (400–700) for headings and prose, Commit Mono for every
  label, figure and drawing annotation. Both self-hosted; the stylesheet embeds
  the woff2 files as data URIs so the deployed folder needs nothing else.
- **Hero** — no two-column text/visual. A single centred monolith floats on the
  full-bleed stage: hairline border, corner ticks, a mono top rail, HUD strip and
  a descent rail. It lifts and fades as the camera dives, and the machine shows
  through its glass.
- **Stage** — a 240vh scroll track with a sticky 100vh canvas. Dragging orbits;
  scrolling dollies from the full machine into the runner. A faint schematic
  dial (plan circles, Ø 1250, gate labels) sits under the panel.

## Interaction and accessibility

- Every control is wired: audio toggle, drawer (Escape, scrim, focus trap,
  scroll lock), chips, search, both sliders, skeleton and empty states,
  pagination, part sheet with focus trap and Escape, heat-map cells with arrow
  navigation and pinning, layer switch, ASCII replay, sensor calibration,
  popover, tooltip, carousel arrows/dots/keys/swipe, stepper, switches,
  validation with error messages and toasts, receipt copy, accordion.
- Web Audio is opt-in: the header toggle builds the graph on the first click —
  band-passed river noise with a slow swell, plus a 50/100/150 Hz generator bed.
  Nothing autoplays.
- `prefers-reduced-motion` stops the camera rotation, the particle flow, the
  needle beat, the ASCII typing and every transition and reveal.
- Drawer and sheet restore focus, trap Tab and close on Escape from anywhere.

## Verification

- Local headless Chromium (Puppeteer, SwiftShader): **49/49 page checks** —
  4 pages × 3 viewports at 1440×900, 390×844 and 844×390, 0 horizontal overflow,
  header/footer/current nav, content counts, clean console and requests — and
  **90/90 interaction checks** across every control.
- Live `csb.app`: desktop 18, phone 17, landscape 17 page checks pass, console
  clean apart from CodeSandbox's own preview-probe request; index 6/6 and
  runners 13/13 interaction checks pass live.
- Reproduce:
  ```
  LD_LIBRARY_PATH=/workspace/tools/atklibs/root/usr/lib/x86_64-linux-gnu:/workspace/tools/atklibs/extra \
  BASE=https://fj8p2q.csb.app PHASE=pages node verify/verify.mjs
  ```
  `PHASE=interact` for the control-by-control suite; `VPS=desktop|phone|landscape`
  and `PAGES=` / `PAGE=` narrow a run.

Screenshots: `downloads/drava-hydro-live.png`, `downloads/drava-hydro-runners.png`.
