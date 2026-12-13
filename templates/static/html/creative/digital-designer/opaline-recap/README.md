# Opaline Recap

A four-page year-end report template: a 2026 wrapped cover, a quarterly story deck, a day-by-day
stats page, and a card builder that exports a PNG. Static HTML, CSS and vanilla JavaScript. No build
step, no dependencies, no external requests.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Sticky split-pane cover. Galaxy hover-reveal year badge, a zoom-into-the-screen chapter portal, a five-card milestone carousel, count-up totals and a share toast. |
| `chapters.html` | Q1 to Q4 season swap with canvas weather art per quarter, a six-clip canvas reel with a player, halftone milestone plates that open deep-dive notes in a modal or bottom sheet, and a "what we got wrong" page. |
| `stats.html` | 365-cell heat map with keyboard navigation, category chips, a dual-handle range slider (hours or project touches), a quarterly/monthly bar chart with a 2025 comparison, skeleton refresh and an empty state. The left rail keeps a running total. |
| `share.html` | Four-step card builder (format, stats, note, send) with a live preview, three toggle switches, an accordion of methodology notes, a validated postcard form and a PNG export at 1080×1920, 1080×1080 or 1920×1080. |

## Stack and structure

```
index.html · chapters.html · stats.html · share.html
sandbox.config.json              {"template":"static"}
assets/css/fonts.css             @font-face declarations, fonts embedded as data URIs
assets/css/base.css              tokens, shell, rail, drawer, sheet, toast
assets/css/index.css             cover page
assets/css/chapters.css          seasons, reel, plates, notes
assets/css/stats.css             heat map, filters, chart, skeleton, empty state
assets/css/share.css             stepper, builder, preview, accordion, form
assets/js/site.js                drawer, sheet controller, toast, scroll spy, counters
assets/js/year-data.js           the 2026 ledger: the only place the numbers are made
assets/js/home.js                galaxy reveal, screen zoom, carousel
assets/js/chapters.js            season swap and art, reel, plates, notes
assets/js/stats.js               heat map, filters, chart, refresh, summary copy
assets/js/share.js               builder, validation, canvas export
```

Open `index.html` directly, or serve the folder with `python3 -m http.server`. Every path is relative.

## Layout

Desktop is a split-pane story deck: the narrative rail is `position: sticky` at `100dvh` and the card
stage scrolls beside it. The rail carries the page title, a pull quote, a section list that follows the
scroll, a reading progress bar and previous/next page links. Below 1024px wide, or 560px tall, the rail
becomes a stacked header and a sticky progress stepper takes over section navigation.

The two-column card grids collapse at the same breakpoint, the sheets rise from the bottom of the
screen instead of appearing as centred dialogs, and the builder's step rail turns into a horizontal
chip row.

## Design

60% deep pine (`#061A14`) canvas, 30% forest glass (`#0C2920`) surfaces with crisp white (`#F8FAFC`)
and cool mist (`#94A3B8`) text, 10% acid lime (`#BEF264`) for actions and electric violet (`#A855F7`)
for secondary actions and the labs data series. No warm cream, no terracotta, no pure black.

Type is Switzer for display and text and Commit Mono for figures, labels and instrument readouts. Both
are embedded in `fonts.css` as base64 WOFF2, so the folder renders the same without a network.

The numbers are one ledger. `year-data.js` generates a deterministic 2026 from a fixed seed, scales it
to the 12,480 hours the cover quotes, and exposes quarter and month totals. The chapters page and the
stats page both read from it, so the season tabs, the quarter facts and the heat map cannot drift apart.

Every image is drawn: the cover stars on canvas, the four season panels on canvas, the reel frames on
canvas, the halftone plates with a CSS dot mask, and the exported card on canvas. Nothing is a
photograph or a stock illustration.

## Interaction and accessibility

- Drawer and sheets trap Tab, close on Escape and on scrim click, lock body scroll and restore focus.
- Closed sheets are `visibility: hidden`; closed drawer items use `display: none`, so hidden controls
  are not in the tab order.
- Season tabs implement the tab pattern: arrow keys, Home and End move between quarters and activate
  them; inactive panels are `inert` and `aria-hidden`.
- The heat map is a grid of 365 buttons with one roving tab stop; arrow keys move by day or week,
  Home and End jump to January and December, and the readout follows the selection.
- Chips use `aria-pressed`, the segmented control uses `aria-pressed` and a moving thumb, switches use
  `role="switch"` with `aria-checked`, and the last remaining stat cannot be switched off.
- The range slider is two native inputs with thumb-only pointer handling, labels and a live output.
- The form validates name, email and optional recipient, marks fields with `aria-invalid`, links each
  error through `aria-describedby`, moves focus to the first bad field and announces the result.
- `prefers-reduced-motion` stops the counters, canvas loops and pointer effects; every reveal fails open
  after 2.6 seconds.
- Every control has a visible focus ring, and hit areas are at least 34–46px tall.

## Components and effects

Twenty interface components, all working, none decorative-only:

| | | | |
| --- | --- | --- | --- |
| Breadcrumbs | Hamburger drawer | Progress stepper (mobile) | Galaxy hover reveal |
| Zoom into the screen | Carousel | Toast | Season swap |
| Video ribbon | Halftone plates | Modal / bottom sheet | Heat map |
| Segmented control | Range slider (hours or projects) | Chips | Skeleton screen |
| Empty state | Builder stepper | Toggle switch | Accordion |

Ten signature effects: the pointer-lit star field and clipped year fill, the screen zoom transition,
four procedural season canvases, the canvas reel with transport controls, the halftone pointer mask,
the sheet rise and fade, the quantile heat scale, the skeleton shimmer, the growing bar chart, and the
full-resolution PNG poster render.

## Content

Opaline is a fictional six-person design studio in Lisbon. Names, clients, numbers and notes are demo
content written for the template. To reuse it, replace the copy in the four HTML files and the ledger
in `assets/js/year-data.js`; the cover totals, chapter figures and stats page follow automatically.

## Fonts

Switzer by Indian Type Foundry (Fontshare, free licence).
Commit Mono by Eigil Nikolajsen (SIL Open Font Licence 1.1). Both are embedded with `@font-face`.
