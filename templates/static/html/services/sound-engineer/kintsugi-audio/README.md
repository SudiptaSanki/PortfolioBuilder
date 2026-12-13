# Kintsugi Audio

A four-page site for a fictional valve-amplifier workshop in Kyoto. The hero is a
numbered directory of amplifier builds rather than a picture beside a paragraph, and
the centrepiece is a background-less cutout amplifier that comes apart as you scroll.

Static HTML, CSS and vanilla JavaScript. No build step, no dependencies, no raster images.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Index-first directory hero (builds 01–06) with a live cutout preview on hover, a scroll-driven bias/gain bench gauge, and a 3.4-screen scroll-explode of the K-505 reference into six assemblies. |
| `amps.html` | Sixteen transparent SVG cutout amplifiers with filter chips, price and output range sliders, a skeleton pass on each filter change, an empty state, pagination, breadcrumbs and a detail sheet (bottom sheet under 820 px). |
| `acoustics.html` | Harmonic-distortion heat map (80 cells, bias × harmonic order) with tooltips and a selected readout, an ASCII oscilloscope that draws itself in characters, twin VU meters whose needles and optics follow the pointer, and a listening-room carousel. |
| `audition.html` | Three-step booking (room → build → window) with a validating form, toggle switches, a live summary, a reference code on success, and a four-item FAQ accordion. |

## Stack and structure

```
index.html · amps.html · acoustics.html · audition.html
sandbox.config.json            {"template":"static"}
assets/fonts.css               @font-face (self-hosted Switzer + Commit Mono)
assets/fonts/*.woff2           the font binaries
assets/css/main.css            tokens, layout, every component
assets/js/data.js              16 amplifier models, the index, the rooms
assets/js/site.js              header/drawer, reveal, toasts, filament audio engine
assets/js/amp-render.js        the cutout amplifier SVG renderer
assets/js/index.js             hover preview, scroll-explode, pour-scroll gauge
assets/js/amps.js              filters, skeleton, empty state, pagination, sheet
assets/js/acoustics.js         heat map, ASCII scope, VU eyes, carousel
assets/js/audition.js          stepper, switches, validation, summary, accordion
```

Open `index.html`, or serve the folder with `python3 -m http.server`.

## Design

- **Palette**: 60 % deep aubergine slate `#110C1A`; 30 % cool ice `#F4F5F8` and graphite
  metal; 10 % electric violet `#8B5CF6` for primary actions and filament amber `#F59E0B`
  for the seam, the meters and secondary emphasis. No warm cream, no beige, no terracotta.
- **Type**: Switzer for display and text, Commit Mono for numbers, labels and instrument
  readouts only. Both self-hosted under `assets/fonts/`.
- **Shape**: square corners, hairline rules, numbered tabular rows, instrument faces.
  The only decorative surface is the gold kintsugi seam drawn on each chassis.
- **Amplifiers**: every image is drawn inline in SVG by `amp-render.js` from tube count,
  tube type, transformer layout and finish. There is no backdrop and no photograph, so
  the same build can appear in the index, the catalogue, a sheet and a carousel at any size.

## Interaction and accessibility

- Index rows are links; hover, focus and touch all update the preview. On screens under
  900 px the preview sits above the table instead of floating.
- The explode is driven by one scroll value with eased transforms; parts carry numbered
  pins and a parts rail highlights in step. No WebGL.
- The audio toggle plays an A-major ninth (A2–B4) through a soft waveshaper and low-pass
  filter, with a slow filament tremolo. It only starts on a click and stops on tab hide.
- Heat-map cells are buttons with full `aria-label`s; tooltips appear on hover and focus.
- The carousel has buttons, dots, arrow keys and pointer swipe.
- Sheets trap Tab, close on Escape, restore focus and lock body scroll.
- Reveal animations fail open; every control has a visible focus ring; `prefers-reduced-motion`
  removes the transitions and draws the ASCII trace instantly.

## Content

Studio name, addresses, prices, measurements and the booking flow are fictional demo
content written for the template. Amplifier data lives in `assets/js/data.js`; copy lives
in the HTML.

## Fonts

Switzer by Indian Type Foundry (Fontshare, free licence).
Commit Mono by Eigil Nikolajsen (SIL Open Font Licence 1.1).
