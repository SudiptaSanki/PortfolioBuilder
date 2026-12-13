# Solstice Arcade — 2026 Year-End Wrapped

A four-page year-end record for one player: a stepped staircase hero, an interactive isometric trophy
cabinet, 52 weeks of play telemetry and a numbered zine pre-order. Static HTML, CSS, vanilla JavaScript
and Canvas 2D. No build step, no dependencies, no trackers.

**Live:** https://69h46y.csb.app/ · **Editor:** https://codesandbox.io/s/69h46y

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Three-column stepped staircase hero with three canvas tiles (cartridge card, power-on arcade cabinet, monthly hour bars), a scrolling stats ticker, the interactive 18-slot trophy cabinet, the scroll-driven XP "pour" gauge with milestone toasts, three year observations, and the print CTA. |
| `trophies.html` | All 18 collectible achievements as background-less transparent cutout trophies. Quick chips, rarity and hours range sliders, a shimmering skeleton state, an empty state, pagination at six a page, breadcrumbs, and a trophy detail modal that becomes a bottom sheet under 720 px. |
| `telemetry.html` | A 52-week × 7-day play-activity heat map with keyboard navigation and tooltips, an ASCII-decode high-score board with replay, Sable the mascot whose eyes follow the pointer, an XP formula popover, and a draggable milestone carousel. |
| `mint.html` | Three-step print-order stepper: format and copies, finish switches (foil stamp, numbered sleeve) plus paper and dedication, then a validated delivery form with a live price rail. Five-question accordion and a confirmation state. |

## Structure

```
index.html · trophies.html · telemetry.html · mint.html
sandbox.config.json          {"template":"static"}
assets/css/main.css          design tokens, layout and every page style
assets/fonts.css             @font-face declarations (inlined as data URIs on deploy)
assets/fonts/*.woff2         Switzer 400/500/600/700, Commit Mono 400/700 (self-hosted)
assets/js/site.js            header, drawer, reveals, Web Audio chime, toast system
assets/js/iso.js             isometric canvas engine: cabinet, hero tiles, trophy primitives
assets/js/trophy-art.js      18 transparent SVG trophy cutouts
assets/js/data.js            trophies, milestones, leaderboard — edit content here
assets/js/hero.js            staircase hero tiles
assets/js/cabinet.js         cabinet hover, selection, filters, caption
assets/js/pour.js            scroll-linked XP gauge and milestone alerts
assets/js/trophies.js        filters, sliders, paging, skeleton, empty state, modal
assets/js/telemetry.js       heat map, ASCII board, mascot eyes, popover, carousel
assets/js/mint.js            stepper, toggles, live price, validation, accordion
```

Serve the folder as static files (`python3 -m http.server`) or open `index.html`.

## Design

- **Palette** — 60% deep cobalt `#070D1F` / `#0B1533`, 30% frost silver `#F1F5F9` bands, 10% electric
  magenta `#EC4899` for actions and acid lime `#A3E635` for confirmations and data. No warm cream, no
  terracotta, no pure black.
- **Hero** — a stepped diagonal staircase of three staggered columns, each dropped 92 px lower than the
  last on desktop and indented on mobile, so the composition reads as steps rather than a split.
- **Type** — Switzer for everything spoken, Commit Mono for labels, numbers and telemetry.
- **Motion** — canvas floats, shelf dust, scanlines and the pour surface. Everything pauses under
  `prefers-reduced-motion`, and the chiptune only ever plays after the visitor switches it on.

## Interactions that are wired

Header and drawer, chiptune toggle with a square-wave arpeggio, hero tile clicks (power the cabinet,
read the cartridge, see the peak month), cabinet hover / click / arrow-key pinning plus All/Earned/Locked
filters, pour milestones and toasts, trophy chips and sliders, skeleton delay, pagination, empty-state
reset, modal open/close/Escape/focus trap/share, heat-map keyboard traversal and tooltips, board replay,
mascot pointer tracking and wink, XP popover, carousel buttons / dots / drag / arrow keys, the full
three-step order flow with inline validation and a confirmation, and the FAQ accordion.

## Verification

Headless Chromium at 1440×900, 390×844 and 844×390 against the live `csb.app` build:

- 4 pages × 3 viewports: `0px` horizontal overflow, one `h1` per page, no application console errors
- every interaction above clicked through at desktop and mobile sizes
- CodeSandbox's preview gate, its phishing-check CORS warning and the "Open Sandbox" badge are host
  artifacts, not part of the site
