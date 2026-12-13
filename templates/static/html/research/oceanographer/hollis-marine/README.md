# Hollis Marine

A four-page site for an independent coastal hydrography studio in Rockland, Maine: tide models,
autonomous buoy arrays and bathymetric survey for ports, dredgers and marine insurers. Static HTML,
CSS and vanilla JavaScript with Canvas 2D and inline SVG. No build step, no dependencies, no
external requests.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Left-bleed tide and buoy panorama (full-height Canvas 2D bleeding off the left edge) with a right-aligned editorial stack; a hover-reveal practice ledger; an acoustic hydrophone tank with a live trace and contact log; a pour-scroll continental-shelf meter from 0 to 400 m; a buoy ping console with toasts and a tide chart. |
| `buoys.html` | Sixteen background-less cutout platforms drawn from scratch; hull-class chips, depth and battery range sliders, a 460 ms skeleton, paging, a spec sheet that becomes a bottom sheet on phones, an empty state and breadcrumbs. |
| `currents.html` | A 26 × 13 sea-surface current field with velocity/direction modes and drifting particles; a collapsible ASCII tide-harmonic waveform; a Fresnel-lens badge whose eyes follow the pointer; glossary tooltips and popovers; a six-vessel carousel. |
| `deploy.html` | Three-step coastal sensor deployment booking: station, payload switches and logger interval, validated charter form, a live summary with monthly totals, a generated reference, and a single-open FAQ accordion. |

## Stack and structure

```
index.html · buoys.html · currents.html · deploy.html
sandbox.config.json          {"template":"static"}
assets/css/main.css          tokens, nav, drawer, buttons, breadcrumbs, toasts, footer
assets/css/pages.css         page architecture: hero, ledger, tank, depth, fleet, heat, ASCII, lens, deploy
assets/css/fonts.css         Switzer + Commit Mono, embedded as data URIs (229 KB)
assets/fonts/*.woff2         the same files for inspection
assets/js/site.js            drawer, reveal, toast engine
assets/js/hero.js            left-bleed tide and buoy panorama
assets/js/ripple.js          acoustic tank and hydrophone trace
assets/js/depth.js           pour-scroll depth meter and zone chapters
assets/js/buoys.js           16 cutout platforms, filters, paging, spec sheet
assets/js/currents.js        heat map, ASCII harmonics, lens eyes, glossary, vessels
assets/js/deploy.js          stepper, switches, validation, summary, confirmation
```

Open `index.html` directly, or serve the folder as static files (`python3 -m http.server` is
enough). There is no fetch, no font CDN and no analytics; the type is embedded so the template
travels as plain text and deploys unchanged to a static host.

## Design

Deep abyssal navy (`#051320`) carries roughly sixty per cent of the page, with salt-mist bands
(`#F1F5F9`) taking the reading sections and a coral `#F43F5E` reserved for primary actions,
alerts and live marks. Bioluminescent cyan (`#22D3EE`) is the instrument colour: gauges, sonar
rings, links on dark ground. No warm cream, beige or terracotta anywhere. Switzer sets the
reading; Commit Mono sets every number, label and coordinate.

The architecture changes with each page on purpose: a left-bleed panorama with a right-aligned
editorial column on the home page, a hover-reveal ledger rather than a card grid, a dark acoustic
tank, a pinned depth transect, a transparent-cutout shelf on the fleet page, a colour field and
ASCII plot on currents, and a form-led booking page. Nothing repeats the two-column
left-text/right-image arrangement.

## Controls

Every control is wired. The drawer opens and closes with Escape, an outside click or a resize,
and traps focus. The hero canvas pings the nearest buoy on click and pauses its drift on request.
Ledger rows open on hover or click and close each other. The tank classifies a click, logs the
contact, filters the log and mutes the trace. The depth meter follows the scroll and swaps its
zones. The console acknowledges alerts and fires real toasts that cap at three. The fleet filters,
pages, shows skeletons and an empty state, and the spec sheet traps focus, closes on Escape and
returns focus to its card. The heat map reads on hover and with the arrow keys. The ASCII plot
recomputes when a constituent is switched off. The glossary has a tooltip and a popover. The
carousel has buttons, dots, arrow keys and a swipe. The stepper validates each step, updates the
summary live and produces a reference. Motion respects `prefers-reduced-motion`.

## Verified

Headless Chromium at 1440×900, 390×844 and 844×390: zero horizontal overflow on all four pages,
zero console errors, one `h1` per page, fonts loaded, and 118 scripted interaction checks across
the four pages. The live `csb.app` build was checked again at the same three viewports.
