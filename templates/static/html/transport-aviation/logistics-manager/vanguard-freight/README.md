# Vanguard Maritime Freight

A four-page maritime logistics and freight exchange template. Cool steel ground, deep slate structure, signal orange for action, cobalt for the shipping lanes.

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Full-viewport Canvas 2D corridor chart: eighteen ports, ten lanes, thirteen vessels moving on great-circle-style arcs, with live desk telemetry and a corridor status matrix. |
| `fleet.html` | Sortable manifest of thirteen vessels. Filter by Panamax, Feeder, Ro-Ro or LNG, search by name, IMO or port, sort any column, and open a row for an inline SVG hull profile and the ship's particulars. Hover previews the blueprint on pointer devices; click pins it. |
| `routes.html` | Route and berth estimator. Pick load and discharge ports, class and speed to get sea miles, sea days, fuel, CO₂, both berth waits and a proportional door-to-door strip. The port queue table covers all eighteen ports and sets the discharge port when tapped. |
| `lab.html` | Container load and draft simulator on one Canvas 2D console. TEU load, ballast trim, sea state and speed drive metacentric height, roll period, displacement, draft forward/mean/aft, under-keel clearance and a condition verdict, with a live heel animation. |

## Structure

```
vanguard-freight/
  index.html  fleet.html  routes.html  lab.html
  sandbox.config.json
  assets/
    css/main.css
    fonts/fonts.css        Apfel Grotezk 400/500/700/900 + IBM Plex Mono 400/500, woff2 data URIs
    js/data.js             ports, vessels, classes, corridors, routed sea-mile graph
    js/site.js             drawer, header state, desk clock
    js/lanes.js            hero corridor chart
    js/fleet.js            manifest, filters, sort, blueprints
    js/routes.js           estimator, queue table, open tonnage
    js/lab.js              stability and draft model
```

No build step, no dependencies, no network requests. Open `index.html` over any static server.

## Design notes

- Palette: Cool Steel `#ECEFF4` and Crisp Hull `#F8FAFC` carry the page; Deep Slate Hull `#1B2432` carries the hero, output panel and footer; Signal Orange `#FF4F1F` is reserved for the primary action, alerts and vessel marks; Electric Cobalt `#1D4ED8` draws lanes, links and data bars.
- Type: Apfel Grotezk for display and text, IBM Plex Mono for manifest figures, lane data and instrument readouts.
- Four distinct page architectures, no shared hero pattern: full-bleed canvas chart, expandable manifest ledger, two-panel estimator, and an instrument console with sliders beneath a canvas.
- Sea miles follow a routing graph of canal and cape waypoints (Suez, Panama, Malacca, the Cape, Dakar) so a lane is never measured straight across land. Short-sea and ocean links are hand-placed.
- All figures are sample data for the template. Port queues, rates, vessels and open dates are illustrative, not a live feed.
- The load lab is a teaching model, not a loading instrument; the page says so in the console notes.

## Local check

```
cd templates/vanguard-freight
python3 -m http.server 8080
```

Then open `http://127.0.0.1:8080/`.

## Deploy

Upload the folder with `sandbox.config.json` set to `{"template":"static"}` and no `package.json`, so CodeSandbox serves it as plain static files.
