# Kaze Sound Lab

A four-page template for a spatial audio lab and modular synth hardware studio. Static HTML, CSS and ES modules, no build step, no dependencies, no external requests. Fonts are embedded as data URIs in `assets/fonts.css`.

Live: https://h7czv3.csb.app/ (editor https://codesandbox.io/s/h7czv3)

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Full-screen split curtain hero with a draggable seam, a live Web Audio oscillator and scope, studio tape ribbon, rack elevation with a zoom-into-screen module portal, patch presets and a save-to-browser action. |
| `modules.html` | 34-module catalogue with breadcrumbs, type chips, cutoff and high-pass range sliders, loading skeletons, an empty state, pagination (9 per page), and a patch-sheet dialog that becomes a bottom sheet under 780px. |
| `acoustics.html` | Resonance heat map with a pointer probe and three rooms, an ASCII spectrum analyser with a scroll reveal, a pair of monitors whose cones track the pointer, and frequency notes with both a tooltip and a click popover. |
| `studio.html` | Three-step booking stepper (bay, room, details) with live estimate, 48/96 kHz switch, a listening-room carousel, an accordion, and a validated request form with a confirmation reference. |

## Design system

- Palette: charcoal `#111216`, cool silver band `#E5E7EB`, ink `#F9FAFB`, neon cyan `#06B6D4`, acid yellow `#EAB308`. No warm cream, no terracotta.
- Type: Switzer (400/500/600/700) and Commit Mono (400/700), both self-hosted. The only network requests are the page's own files.
- Shared parts in `assets/css/base.css`: header and drawer, vertical section index, buttons, chips, fields, toasts, footer, faceplate and knob parts.
- Page styles: `home.css`, `modules.css`, `acoustics.css`, `studio.css`.
- Shared JS in `assets/js/site.js`: drawer, section rail, scroll reveal, toasts, dialogs, canvas fitting, `AudioLab` (lazy AudioContext, gain ramps, analyser).

## Behaviour notes

- Audio is off on every load. The oscillator only starts after the sound button is pressed. `AudioLab` keeps a single context, ramps the gain, and suspends it when muted.
- Canvas elements are DPR-aware and redraw on resize. The tape ribbon and the ASCII spectrum respect `prefers-reduced-motion`.
- Stored locally only: `kaze.patches.v1` (saved oscillator patches) and `kaze.rack.v1` (modules added from a patch sheet). Nothing is sent anywhere.
- The booking form validates name, email and date, then shows a reference in the form. It is a front-end template, so the request is not transmitted.
- Every dialog closes with Escape or a backdrop click and returns focus. The mobile drawer locks page scroll and restores focus to the menu button.

## Run

Any static server from the project root:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Verification

`tools/jstest/kaze-verify.mjs` serves the folder and walks all four pages at 1440×900, 390×844 and 844×390 in headless Chromium. It checks horizontal overflow at the top and throughout the page, every local link, the drawer, the seam drag and keyboard, the oscillator, the tape pause, the rack portal, presets and local storage, chips/sliders/skeletons/pagination/empty state, the patch-sheet dialog, the heat probe, the ASCII freeze, monitor tracking, popover/tooltip bounds, the three-step booking including validation and confirmation, the carousel and the accordion.

Latest run: 327 checks, all passing.
