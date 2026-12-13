# Maris Polar

A four-page site for an ice-class oceanographic research vessel working the Fram Strait and
Kongsfjorden from Tromsø. Static HTML, CSS and vanilla JavaScript with Canvas 2D. No build step,
no dependencies, no external requests.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Bento mosaic opening: a live compass dock, a telemetry strip, the Sky Tear aurora curtain you peel off the camera, a pixel krill and cod tank with sonar ping, a scroll-driven depth gauge, cruise stats and bridge toast alerts. |
| `logs.html` | Dive log archive: sample-type chips, depth and latitude ranges, halftone core-sample plates, a dive log dialog that becomes a bottom sheet on phones, skeleton loading, pagination and an empty state. |
| `sonar.html` | Sonar room: an interactive sea-floor heat map with contours and droppable marks, an ice-draft layer, an ASCII hydrophone spectrogram, a bathysphere camera whose eyes follow the pointer, mooring buoys with notes, and a research-deck carousel. |
| `berths.html` | Berth and lab booking: three steps with validation, a wet lab / ice-core freezer switch, a live summary, a confirmation reference, and the polar safety FAQ accordion. |

## Stack and structure

```
index.html · logs.html · sonar.html · berths.html
sandbox.config.json          {"template":"static"}
assets/css/main.css          tokens, dock, strip, controls, footer, toasts
assets/css/pages.css         page layouts: bento, logs, sonar, berths
assets/fonts.css             @font-face declarations
assets/fonts/*.woff2         Switzer (4 weights), Commit Mono (2 weights)
assets/js/site.js            compass dock, telemetry clock, reveal, toasts
assets/js/hero.js            Sky Tear canvas: ice sheet, aurora curtains, drag to peel
assets/js/tank.js            pixel krill and cod, shared by the hero tile and the wet lab
assets/js/depth.js           scroll-driven sounding gauge and layer readout
assets/js/bridge.js          bridge alerts and situation reports
assets/js/logs.js            records, halftone plates, filters, dialog, paging
assets/js/sonar.js           bathymetry, spectrogram, camera feed, buoys, carousel
assets/js/berths.js          stepper, lab switch, validation, summary, accordion
```

Open `index.html` directly, or serve the folder as static files. `python3 -m http.server` in this
directory is enough. On CodeSandbox the fonts are inlined at deploy time because the static
sandbox API stores text files only.

## Design

Sixty per cent abyssal polar slate (`#07131D`) with an ice-sheet light band (`#F1F5F9`) taking
roughly thirty per cent of the page, and ten per cent glacier cyan (`#0EA5E9`) for actions, with
expedition signal orange (`#F97316`) reserved for alerts, live marks and depth cursors. No warm
cream, beige or terracotta anywhere. Type is Switzer for reading and Commit Mono for instruments.
The architecture is a top-left compass dock, a horizontal telemetry strip, and a bento mosaic
above the fold rather than a two-column hero.

## Controls

Every control is wired: the dock index opens and closes with Escape or an outside click; the Sky
Tear peels by drag or button; the tank filters species, fires pings and switches the lights; the
gauge follows the scroll; the bridge sends and dismisses toasts; the log filters, paging, dialog and
empty state work together; the sonar layers, contours, marks, spectrogram scrub, camera feed,
buoy notes and carousel all respond to pointer and keyboard; the booking steps validate before
advancing and produce a reference. Motion respects `prefers-reduced-motion`.

## Verified

Headless Chromium at 1440×900, 390×844 and 844×390: zero horizontal overflow (`scrollWidth ===
innerWidth` on all four pages), zero console errors, fonts loaded, and 67 scripted interaction
checks passing across the four pages.
