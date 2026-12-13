# Linden Civic Observatory

A four-page site for a public environmental instrument network on a river basin:
a live isometric sensor map, a station matrix with expandable probes, a stacked
deck of seasonal dossiers, and a watershed simulator you can drive yourself.

Everything runs from the folder. No build step, no package manager, no server
code, no external images, no tracking.

| Page | What it holds |
| --- | --- |
| `index.html` | Full-bleed isometric basin map on Canvas 2D with eight clickable stations wired to a split telemetry console, four instrument families, a modular blueprint grid of six field bulletins, the network in figures, and an open-data note |
| `stations.html` | Twelve stations in an expandable matrix: region filters, a live feed you can start and pause, hourly sparklines, a 72-hour chart, sensor suites, calibration dates and stage gauges |
| `reports.html` | Six seasonal dossier plates in a sticky overlapping deck, each with its finding, figures and chart, plus a plate rail that follows the scroll |
| `lab.html` | Live microclimate and watershed model: canopy cover, rainfall, urban heat offset and a draggable wind vector drive runoff, peak discharge, station temperature and plume reach on Canvas 2D |

## Run it

Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8080
```

## Files

```
index.html · stations.html · reports.html · lab.html
sandbox.config.json          static template for CodeSandbox hosting
assets/fonts.css             Familjen Grotesk + Commit Mono, embedded as data URIs
assets/css/main.css          layout, type and responsive rules
assets/js/data.js            twelve stations, seeded demo series, river geometry
assets/js/map.js             isometric terrain, station markers, catchment ring
assets/js/hero.js            hero console: values, bars and 24-hour deltas
assets/js/stations.js        matrix rows, filters, accordion, live feed, copy
assets/js/reports.js         plate rail
assets/js/lab.js             watershed model, canvas renderer, compass dial
assets/js/site.js            header state, navigation drawer, reveals, helpers
```

## Type and colour

- **Familjen Grotesk** (SIL Open Font License) for display and text, variable 400–700.
- **Commit Mono** (SIL OFL 1.1) for readings, units, dates and plate references only.
- **Crisp civic telemetry**: glacier white `#F6F8FA` and cool fog `#E8EEF2` over 60 per
  cent of the surface, deep pine ink `#0D2B26` for structure and dark bands, signal
  amber `#D97706` for the one action that matters and for anything on watch, cobalt
  `#2563EB` for measured lines. No warm neutrals, no gradients behind content.

## Behaviour notes

- The map, the matrix and the lab are all drawn on Canvas 2D; no image files ship.
- Every station control is a real button, so the map and the matrix work with the
  keyboard; Escape closes the drawer and the open station row.
- The drawer locks body scroll, traps focus and is scrollable in landscape.
- `prefers-reduced-motion` stops the pulse loops and particle animation and renders
  a single static frame.
- The model is a teaching device: a simplified curve-number runoff coefficient and
  the rational method for peak flow. It is labelled as such on the page.

## About the data

Station names, geography and every reading are an invented demonstration set,
generated once at load from a fixed seed so the page looks the same on each visit.
Nothing here describes a real place or a real agency.
