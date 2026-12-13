# Kestrel Rail

A four-page winter alpine night-line template: an index-first live departure board, an interactive
elevation and track map, a sixteen-segment route directory, station telemetry and a three-step
sleeper booking. Static HTML, CSS and ES modules — no framework, no build step, no CDN.

- Live: **https://xhdq9d.csb.app/**
- Editor: https://codesandbox.io/s/xhdq9d
- Source: `templates/kestrel-rail/`
- Deploy: CodeSandbox static (`sandbox.config.json` → `{"template":"static"}`)

## The idea

The hero is not a headline beside a photograph. It is the thing a railway actually shows first: a
**live departure board**. Six services from Veyra Nord are listed as a full-width index — split-flap
minutes, platform, status, and a small traction profile per route. Hovering or focusing a row lights
up its destination on the **alpine elevation profile** below, and hovering a station pin filters the
board back. The board and the map are two views of one index, so the fold stays information-first.

The rest of the page continues the index logic: a three-service line-up, a scroll-driven climb
(400 m → 2,100 m) poured as meltwater, a four-row cabin index, a telemetry ticker and a closing
timetable.

## Palette & type

| Role | Colour |
| --- | --- |
| 60% structure | Deep Slate `#0F172A`, deep `#070C16`, raised `#162034` |
| 30% surface | Crisp Snow `#F1F5F9` alternating bands, hairlines `#CBD5E1` |
| 10% signal | Signal Emerald `#10B981` (primary CTA, on-time, fill), Amber `#F59E0B` (delays, warnings) |
| Data accents | Ice `#7DD3FC` (snow line), steel `#64748B` |

No warm cream, no terracotta. The two page surfaces alternate slate → snow so the page reads in bands
rather than cards.

- **Switzer** (Indian Type Foundry, Fontshare free licence) for display and text.
- **Commit Mono** (Eigil Nikolajsen, SIL OFL 1.1) for all data, labels, times and controls.

Both are self-hosted in `assets/fonts/` and inlined as `data:` URIs at deploy time so the sandbox has
no external requests.

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Live split-flap departure board, interactive alpine profile, Season Swap (Winter Blizzard / Clear Starlight), Pour Scroll climb, platform-alert toasts, line-up, cabin index, numbers and closing CTA. |
| `routes.html` | The 16 alpine segments and sleeper routes as a filterable directory: type chips, duration and arrival-elevation range sliders, halftone hover plates, skeleton loading, empty state, pagination, detail modal / bottom sheet, breadcrumbs, deep links (`#KX-12`, `?type=sleeper`). |
| `telemetry.html` | 13 × 24 snow-depth and wind-field heat map with hover readout and sweep, ASCII-revealed locomotive traction curve, a headlamp conductor badge whose eyes track the pointer, popover and metric tooltips, dining-car carousel. |
| `cabins.html` | Three-step reservation (cabin → extras → passenger) with live summary, toggle switches, validated form, hold confirmation and an FAQ accordion. |

## Components in use

| Component | Where |
| --- | --- |
| Split-flap board | `index.html` hero — digits flip from scrambled to departure time |
| Interactive elevation map | Hero — SVG profile, station pins, snow line, tunnel hatches, moving train |
| Season swap | Header and drawer — atmosphere, statuses, snow line, weather line, alert count |
| Pour scroll | `index.html` §02 — sticky 265vh scene, fill height and altitude counter |
| Toast | Platform alerts, season change, sweep, validation, booking hold |
| Drawer / hamburger | Mobile menu on all pages (Escape, focus return, scroll lock) |
| Breadcrumbs | Routes, telemetry, cabins |
| Chips | Routes type filter with counts |
| Range sliders | Duration (0.5–12 h) and arrival elevation (400–2,100 m) |
| Halftone hover | Route rows — dotted plate sweeps in from the right |
| Modal / bottom sheet | Route detail (sheet on ≤720 px), focus trap, hash deep link |
| Pagination | 6 per page, 3 pages, scroll-back to directory |
| Skeleton | Filter changes, reload button, 312-cell shimmer |
| Empty state | Impossible filter pair, with reset |
| Heat map | Telemetry — 312 cells, snow/wind scales, peak marker, hover tooltip, table summary for AT |
| ASCII reveal | Telemetry — traction envelope drawn in block characters on scroll, replay button |
| Eyes that follow | Conductor badge — pupils track the pointer, blink, reduced-motion fallback |
| Popover | “Reading the field” sensor note |
| Tooltip | Shift / climbs / snow-line metrics, heat cell readings |
| Carousel | Dining car — arrows, dots, drag, keyboard, 5 dishes |
| Stepper | Cabins — 3 steps, progress bar, back/next |
| Toggle switches | Panorama Lounge, Breakfast Car, dining sitting |
| Accordion | Cabins FAQ, single-open |
| Validated form | Cabins step 3 — inline errors, focus management, hold reference |

## Data

`assets/data/line.js` is the single source: 13 stations (name, elevation, km, note), 16 routes
(stops, duration, fare, gradient, tunnels), the six board services and their per-season statuses,
four cabins and the dining menu. Nothing is duplicated in markup.

## Structure

```
kestrel-rail/
  index.html  routes.html  telemetry.html  cabins.html
  sandbox.config.json
  assets/
    fonts/        Switzer + Commit Mono (woff2)
    fonts.css
    css/          base.css, index.css, routes.css, telemetry.css, cabins.css
    js/           site.js, board.js, terrain.js, climb.js, routes.js, telemetry.js, cabins.js
    data/line.js
  verify/         local server, audit, deploy and live-check scripts (not deployed)
```

## Verification

- Headless Chromium (chrome-headless-shell) at `1440×900`, `390×844` and `844×390`: **0 px**
  horizontal overflow on all four pages, clean console.
- Full interaction audit (`verify/audit.mjs`): 60 checks across season swap, board ↔ map linking,
  drawer/Escape, chips, sliders, skeleton, empty state, pagination, sheet focus return, deep links,
  heat tooltip, field switch, popover, sweep, ASCII reveal, eye tracking, tooltips, carousel
  (arrows, dots, keyboard), stepper validation, hold flow and accordion — all passing.
- Live re-check on `csb.app`: fonts loaded (Switzer + Commit Mono), 312 heat cells, 6 board rows,
  4 cabin options, no console errors, no overflow.
- Deliverable captures: `downloads/kestrel-rail-live.png`, `downloads/kestrel-rail-routes.png`.

Kestrel Rail is a fictional line, built as a template. No booking is real; no card is charged.
