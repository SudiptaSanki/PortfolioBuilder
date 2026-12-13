# Kuroda Robotics

A four-page site for a fictional subsea vehicle yard in Yokosuka: work-class ROVs rated to
6,000 metres, gliders, resident crawlers, and the surface console that flies them.
Static HTML, CSS and vanilla JavaScript. The hero is a full-bleed Three.js r160 scene with a
procedural ROV — no external models, no photographs, no build step.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Full-bleed 3D ROV in the water column with a bottom-docked telemetry bar, the yard story and numbers, a hover-reveal mission ledger with transparent cutouts, the **pour-scroll crush-depth gauge** (0 → 6,000 m), and a working dive console (hull-integrity toasts, event log, synthesised sonar audio). |
| `fleet.html` | Sixteen background-less ROV cutouts with thrusters and acoustic beacons, class chips plus max-depth and payload range sliders, a skeleton loading state, pagination, an empty state, breadcrumbs and a per-vehicle modal that becomes a bottom sheet on phones. |
| `telemetry.html` | A thermal-vent **heat map** on canvas with a live probe, the raw multibeam **ASCII waterfall** that reveals character-by-character, a twin-LED camera dome whose eyes follow the pointer (click to lock), popover and tooltips, and a draggable dive-log carousel. |
| `charter.html` | A three-step charter builder with a horizontal stepper, a live day-rate estimate, two toggle switches (7-function manipulator, USBL beacon), a dive-days slider, inline validated form, success state and an accordion of client questions. |

## Stack and structure

```
index.html · fleet.html · telemetry.html · charter.html
sandbox.config.json          {"template":"static"}
assets/fonts.css             @font-face declarations
assets/fonts/*.woff2         Switzer (4 weights), Commit Mono (2 weights)
assets/vendor/three.module.min.js   Three.js r160 (MIT)
assets/css/base.css          tokens, shell, header, drawer, footer, buttons, tooltip/popover
assets/css/home.css          hero + dock, yard band, ledger, pour gauge, console, CTA, toasts
assets/css/fleet.css         filter board, cards, skeleton, empty state, pager, unit sheet
assets/css/telemetry.css     heat map, ASCII stage, gaze dome, dive carousel
assets/css/charter.css       stepper, choices, switches, quote, form, success, accordion
assets/js/site.js            header, drawer + focus trap, reveal, tooltip, popover, anchors
assets/js/hero3d.js          the ROV: hull, six thrusters, manipulator, floodlights, marine snow
assets/js/rov-art.js         the 16 cutout drawings, built as inline SVG from six chassis families
assets/js/data.js            fleet, mission log, strata, dives, sites, add-ons, FAQ (edit content here)
assets/js/index.js           ledger hover, pour gauge, toasts, sonar synth, consent prompt
assets/js/fleet.js           chips, range sliders, skeleton, pagination, empty state, sheet
assets/js/telemetry.js       heat field, ASCII waterfall, gaze dome, carousel
assets/js/charter.js         stepper, validation, estimate, success, accordion
```

Open `index.html` directly, or serve the folder as static files (`python3 -m http.server`).
The ES modules load over `file://` in some browsers only, so a local server is the safe route.

## Design

60 % deep abyssal slate `#070E17` (panels `#0A1420`–`#112334`), 30 % ice `#F1F5F9` alternating
bands on the yard, console, waterfall, fleet and charter pages, 10 % safety cyan `#06B6D4` for
primary actions and live data, signal orange `#F97316` for secondary actions, warnings and
status. No warm cream, no beige, no terracotta.

Type is Switzer for display and text, Commit Mono for every readout, chip, tag and data label.
Nothing is a stock photograph: the vehicle in the hero is procedural geometry, and every ROV in
the ledger and fleet is a transparent SVG cutout drawn from paths.

The hero is one full-bleed scene with typography over it — there is no left-text/right-image
split anywhere in the layout. The dock is a real telemetry bar pinned to the bottom of the
viewport-sized section, and it keeps updating as you scroll the third of the hero that maps the
descent to 1,180 m.

## Interaction and accessibility

- Hero: drag to orbit (horizontal drags on touch, vertical drags still scroll), scroll dollies the
  camera and drives the dock readouts. Rendering pauses off-screen and on tab hide.
- Sonar audio is opt-in: a non-blocking consent card in the hero, two synced toggles, and a real
  Web Audio ping with two echoes and an analyser-driven waveform. Never autoplays.
- Hull alerts: three trigger buttons raise toasts (max 3 stacked, auto-dismiss, pause on hover or
  focus, Escape dismisses the newest) and append to the event log with an `aria-live` count.
- Pour gauge: scroll-driven 0–6,000 m column, active stratum follows the depth, clicking a layer
  scrolls to its midpoint. Readouts announce values as text, not colour alone.
- Ledger rows are links with the vehicle drawing on hover (pointer-follow card on fine pointers).
- Fleet: chips use `aria-pressed`, sliders are native ranges with live outputs, the sheet is a
  focus-trapped dialog that closes on Escape or scrim click, and the grid announces result counts.
- Telemetry: heat map is a focusable `role="img"` with arrow-key probing, ASCII reveals on scroll
  (and instantly with reduced motion), the dome follows pointer and locks with click/Escape, the
  carousel supports arrows, dots and drag, tooltips show on hover and focus.
- Charter: stepper validates each step, errors are inline and tied to fields with `aria-invalid`,
  submission jumps back to the first invalid step, and the estimate updates on every change.
- Drawer traps Tab, closes on Escape and on link click, and unlocks scroll. Reveals fail open
  after 2.8 s. `prefers-reduced-motion` stops the scene animation, the ASCII sweep and the reveals.

## Content

Kuroda Robotics K.K., its vehicles, sites, dive logs, prices and people are fictional demo
content written for this template. Replace them in `assets/js/data.js` and the page HTML.

## Fonts

Switzer by Indian Type Foundry (Fontshare, free licence).
Commit Mono by Eigil Nikolajsen (SIL Open Font Licence 1.1).
Both are self-hosted in `assets/fonts/`.
