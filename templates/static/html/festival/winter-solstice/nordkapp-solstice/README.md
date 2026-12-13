# Nordkapp Solstice & New Year Festival

A four-page festival template for the polar night at 71° north. Deep polar night holds the stage, frost ice carries the daylight pages, aurora mint marks the one thing to press, and solstice spark keeps the countdown warm. The artwork is hand-drawn Canvas 2D: aurora curtains, depth-sorted snowfall, a cliff silhouette, the sea, paper lanterns and fireworks.

Nordkapp Solstice, its programme, prices, addresses and staff are invented. Replace them before use. The geography is real: Honningsvåg, Magerøya, the North Cape plateau, Kirkeporten, Gjesvær and Skarsvåg are places on the map.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Full-viewport Canvas 2D aurora and parallax snowfall, a live New Year midnight flip-countdown, the hover-reveal programme ledger with twelve entries, the practical section with the blue-hour band, and the festival pass |
| `advent.html` | A 24-door advent calendar on a frost-ice wall. Each door swings open in 3D to a card with a schedule and a micro-note; today's door is marked, and every door can be opened from the keyboard |
| `lanterns.html` | Floating paper lanterns and harbour fireworks. Write one line, release it on a lantern, click the sky for a burst. Wishes stay in the browser's local storage and can be released again |
| `lab.html` | Winter atmosphere and firework choreography lab: snow density, wind drift, aurora intensity and burst cadence on sliders, four presets, pause, burst-now and reset |

Open `index.html` directly, or serve the folder:

```
python3 -m http.server 8000
```

There is no build step, no framework, no package file and no network request at runtime. The typefaces are embedded as WOFF2 data URIs, so the pages run from a file or a static host.

## The colour system

Tokens sit at the top of `assets/css/main.css`. The split is 60 / 30 / 10.

```
--night       #0B1221   deep polar night, 60% of the surface
--navy        #121C33   raised dark surfaces: pass, dock, rail
--ice         #EBF4FA   frost ice, the daylight pages and light bands
--ice-dim     #C6D5E5   secondary text on dark
--ice-mute    #93A6BC   captions and metadata on dark
--ink         #0B1221   text on ice
--mint        #2EF2B2   aurora mint, the one primary button and active state
--spark       #F59E0B   solstice spark, the countdown rule and lantern glow
```

Mint is used for actions and live states only. Spark is a glow and a countdown colour, never a body text colour on the ice pages. No warm cream, no terracotta, no gradient mesh backgrounds; the only gradients are the sky, the sea and the aurora itself.

## Type

Switzer (display and text, Fontshare free licence) and Commit Mono (times, coordinates, figures, SIL OFL 1.1), embedded in `assets/fonts/fonts.css`. Display tracking stays at -0.012 to -0.018 em rather than crushed. Mono is kept for numbers and metadata, not for every label.

## Interaction notes

- The hero countdown targets midnight at North Cape (UTC+1), not the visitor's local midnight. It rolls to the next New Year once midnight has passed, and the line under it names the festival's opening day and the days left.
- The programme ledger opens on hover or focus and pins on click; on phones a tap opens it without the hover state closing it again. Escape closes the open row.
- Advent doors are buttons with `aria-expanded`; Enter or Space opens one, Escape closes all. "Open today's door" scrolls to the current date on the festival's clock (Europe/Oslo, so it can differ from your local date around midnight), or door one outside December. "Open every door" and "Close every door" swap as the count changes.
- Lantern wishes are stored under `nordkapp-solstice-wishes-v1` in `localStorage`, capped at 60. Nothing is sent anywhere. "Saved wishes" re-releases the last five.
- The lab sliders are native range inputs; the readout uses real values from the scene (the actual flake count, the chosen cadence and the burst tally). Pause stops the animation; a burst while paused steps the particles so the still frame shows the result.
- Every page shares a header drawer below 980 px: it traps Tab, closes on Escape, the scrim, a link or a resize, and scrolls inside itself on short screens.
- Reduced motion stops the canvases animating, turns off the countdown flip, and renders the scenes once so nothing is lost.

## Checking it

Verified in headless Chromium at 1440 × 900, 390 × 844 and 844 × 390: 172 checks covering console and network errors, horizontal overflow, the drawer, countdown, programme rows, all 24 doors, the wish form, the lantern canvas, all four lab sliders, presets, pause, burst and reset. Every check passed.
