# Bramwell Clockworks

A four-page site for a fictional Clerkenwell watch atelier: sixteen movements drawn as
background-less cutouts, a tourbillon that separates as you scroll, and a timing room
built from a six-position heat map.

Static HTML, CSS and vanilla JavaScript with inline SVG. No build step, no dependencies.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Stepped diagonal three-column staircase hero with live escapement telemetry, a background-less cutout tourbillon that scroll-explodes, a power-reserve gauge that fills as you scroll, Web Audio 28,800 vph escapement toggle, toasts. |
| `calibres.html` | Sixteen transparent SVG movement cutouts with family chips, two range filters, pagination, skeleton loading, empty state, saved list, bench-sheet modal that becomes a bottom sheet under 760 px, breadcrumbs. |
| `timing.html` | Six-position chronometer heat map (rate, amplitude, beat error), ASCII gear-train reveal, watchmaker's twin loupes that follow the pointer, popover, term tooltips, certificate carousel. |
| `commission.html` | Three-step commission sheet with stepper, toggle switches that reprice live, dial chips, accordion and a fully validated form with a success sheet. |

## Stack and structure

```
index.html · calibres.html · timing.html · commission.html
sandbox.config.json              {"template":"static"}
assets/css/main.css              design tokens, layout, every page
assets/fonts.css                 @font-face, WOFF2 inlined as data URIs
assets/fonts/*.woff2             Switzer (4 weights), Commit Mono (2 weights)
assets/js/site.js                header, drawer, toasts, clipboard, saved list, Web Audio escapement
assets/js/cutouts.js             procedural transparent movement cutouts
assets/js/index.js               telemetry, scroll explode, power reserve, barrel ticks
assets/js/calibres.js            sixteen movements, filters, paging, modal
assets/js/timing.js              heat map, ASCII reveal, loupes, popover, tooltips, carousel
assets/js/commission.js          stepper, switches, estimate, validation, accordion
```

Open `index.html` directly, or serve the folder as static files:
`python3 -m http.server` from this directory is enough.

## Design

Palette: 60% deep charcoal `#0F141B` with cool silver `#E8ECEF` alternating bands,
30% silver ink and hairline rules, 10% cobalt `#2563EB` for primary actions and
signal orange `#EA580C` for beats, warnings and accents. No warm cream, no terracotta.

Type is Switzer for text and Commit Mono for every measurement, label and price.
The visual language is a precision instrument: tick rules, corner marks, tabular
numerals, and parts drawn as line art rather than illustration.

## Notes

- Movement cutouts are generated at load from a seeded anatomy (plate, perlage, barrel,
  going train, escapement, balance, cock, bridges, jewels, stem), so all sixteen are
  distinct and every SVG is transparent.
- The tourbillon separates with scroll, on a sticky stage; the five parts move and scale
  independently, and labels fade in at 52% separation. Under `prefers-reduced-motion`
  the parts are shown separated with every label visible and no scroll-linked motion.
- The escapement toggle synthesises eight beats a second (28,800 vph) with a filtered
  noise tick and a low thump, alternating accent — no audio files.
- All controls are keyboard reachable: drawer with Escape and focus return, modal with
  focus trap, carousel with arrow keys, switches as `role="switch"`.
- Fonts: Switzer (Indian Type Foundry, Fontshare free licence) and Commit Mono
  (Eigil Nikolajsen, SIL Open Font Licence 1.1).
