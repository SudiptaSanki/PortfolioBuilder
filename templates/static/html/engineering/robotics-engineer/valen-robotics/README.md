# Valen Robotics

A four-page template for a European industrial robot builder: the V6-120, a
six-axis arm of 120 kg and 2,850 mm, made in Mölndal. Static HTML, CSS and
vanilla JavaScript. No build step, no framework, no photograph, no font fetched
from a CDN. Every drawing is hand-authored SVG on a transparent ground.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | A full-width hero of four stacked horizontal accordion bands (base turret, shoulder link, elbow actuator, wrist and gripper), each expanding in place over the full page width. Below it, a 340 vh scroll stage where a background-less cutout 6-axis arm separates into six assemblies, with a fixed torque / payload gauge, a live three-line readout, and toasts at two envelope thresholds. |
| `actuators.html` | Sixteen transparent cutouts of harmonic drives, parallel, three-jaw, vacuum, magnetic and soft grippers, and wrist gimbals. Family chips, three load windows (load floor, mass ceiling, wrist offset), a shimmer pass between filters, six per page, an empty state with a reset, and one specimen sheet that becomes a bottom sheet under 720 px. |
| `kinematics.html` | A 6 × 12 joint heat map in torque and thermal modes with a linked readout, a real two-link inverse-kinematics solve printed as an ASCII path and elbow locus, a stereo camera head whose pupils follow the pointer, a popover, tool tips and a four-envelope carousel. |
| `deploy.html` | A three-step specification with per-step validation (company, industry, floor area, site, mount, cycle, shifts, part envelope), a live draft summary, four role="switch" toggles, a payload slider, a confirmation with a reference code, and a five-item conditions accordion. |

## Palette and type

- Deep Slate `#0B1018` — ground, roughly 60% of the page.
- Cool Alabaster `#F1F5F9` — alternating band and the ink on it, roughly 30%.
- Electric Cyan `#06B6D4` — primary action, 8%.
- Signal Amber `#F59E0B` — secondary and caution, 2%.

Switzer (Indian Type Foundry, Fontshare free licence) and Commit Mono (Eigil
Nikolajsen, SIL OFL 1.1) are self-hosted. `assets/fonts.css` inlines both faces
as data URIs so the static build is self-contained; the `.woff2` files sit
alongside for local editing.

## Stack and structure

```
index.html · actuators.html · kinematics.html · deploy.html
sandbox.config.json                 {"template":"static"}
assets/css/main.css                 tokens, shell, band hero, explode, gauge, footer
assets/css/pages.css                catalogue, kinematics lab, deployment stepper
assets/fonts.css                    Switzer + Commit Mono, inlined as data URIs
assets/fonts/*.woff2                the same faces as files
assets/js/site.js                   header, drawer, reveals, toasts, servo/stepper bed
assets/js/index-page.js             accordion bands, scroll explode, gauge, toasts
assets/js/actuator-art.js           16 parametric SVG cutouts
assets/js/actuators.js              filters, skeleton, paging, sheet, empty state
assets/js/kinematics.js             heat map, IK solve, eyes, popover, carousel
assets/js/deploy.js                 stepper, validation, switches, accordion
```

Open `index.html` directly, or serve the folder as static files:
`python3 -m http.server` from this directory is enough. Nothing here is an ES
module, so the pages also work from `file://`.

## Interaction notes

- Bands respond to click, tap, `Enter`/`Space`; arrow keys move between band
  headers, `Home`/`End` jump to the ends.
- The explode stage is driven by scroll position, not a timer. Under
  `prefers-reduced-motion` the reveals and shimmer stop, but the scroll mapping
  and readouts stay live.
- The heat map cells are buttons: a roving tab stop, arrow keys across phases
  and joints, and an `aria-label` with both torque and temperature.
- The stereo head reports a point, not a face. It is a drawing and a readout;
  no camera or sensor is requested.
- The specification form is local. Sending it shows a confirmation and a
  reference, and posts nothing anywhere.

Rights: the brand, drawings and copy are original to this template. Typefaces
are used under their stated licences.
