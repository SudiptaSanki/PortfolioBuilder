# Kuroda Atelier

A four-page portfolio for an architecture studio in Otaru, Hokkaido that builds in
laminated larch and board-formed concrete. Static HTML, CSS and vanilla JavaScript —
no build step, no dependencies.

The home page opens on a full-bleed **four-plane 3D parallax stage**: a real photograph
of a concrete facade (layer 1), oversized perspective typography (layer 2), a
transparent cutout of a timber brise-soleil drawn as SVG (layer 3, moving three times
faster than the typography so the word "ATELIER" passes behind it), and a telemetry HUD
(layer 4) that reads live scroll depth and cutout shift.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Top-band wordmark, the four-layer stage, studio statement with counting facts, six selected works in an asymmetric grid, material register (larch CLT / board-formed concrete), four-stage method, enquiry call. |
| `projects.html` | Index of eleven built works. Filters by material (All / Timber / Concrete / Hybrid) with live counts, a year sort toggle, and a detail sheet per project — structure, area, client, notes, prev/next, Escape to close, focus returned to the card. Deep links: `projects.html#hikari-library`. |
| `studio.html` | Studio story, seventeen-year timeline, four open accordions of technical specification, five named people, awards and press. |
| `contact.html` | Enquiry form with inline validation and a local success state (reference number, no backend), studio hours, access notes, and a diagrammatic site plan of Ironai 2-chome. |

## Stack and structure

```
index.html · projects.html · studio.html · contact.html
sandbox.config.json          {"template":"static"}
assets/css/main.css          design tokens, layout, all page styles
assets/css/fonts.css         @font-face declarations
assets/fonts/*.woff2         Familjen Grotesk (variable), Switzer (3), Commit Mono (2)
assets/js/site.js            header state, drawer, reveal, counters, stage parallax, accordion
assets/js/data.js            the eleven projects and two materials (edit content here)
assets/js/projects.js        filter, sort, project sheet, deep links
assets/js/contact.js         form validation and success state
assets/img/colonnade.svg     the foreground brise-soleil cutout (generated, transparent)
assets/img/credits.md        photography sources and licence
```

## Design system

- **Canvas** `#0B132B`, deep panel `#070D1E`, ice section `#F8FAFC`, mist `#E4EAF2`.
- **Cobalt** `#2563EB` primary action and accent type; **amber** `#F59E0B` for the one
  accent that must be found first (hero CTA, active filter, stage light line).
- No pure black and no warm cream: every neutral is blue-leaning, and photographs are
  graded cool (`saturate(.5–.6)`) so the larch reads as weathered timber, not terracotta.
- Type: **Familjen Grotesk** 700 for display (tracking −0.022em), **Switzer** for text,
  **Commit Mono** 10–11px only for specifications and coordinates.
- Motion: one `requestAnimationFrame` loop reads scroll and pointer, writes CSS custom
  properties; reveals use `IntersectionObserver`. `prefers-reduced-motion` removes every
  transform, reveal and counter animation.

## Interaction notes

- Mobile drawer: full-screen, focus moves to the first link, `Escape` closes and returns
  focus to the toggle, Tab is trapped, background scroll is locked, links close it before
  navigating. The nav collapses to the drawer at ≤1024px, in landscape too.
- Project sheet: `role="dialog" aria-modal="true"`, focus trapped, `Escape` / backdrop /
  close button, arrow keys page through projects, body scroll locked while open.
- Filters announce the result count through `aria-live`; the year sort flips `↑`/`↓` and
  its label.
- Enquiry form: no request is sent anywhere. Validation is inline, `aria-invalid` is set,
  the first error takes focus, and a valid submit swaps in a success panel with a
  `KA-YYMM-NNNN` reference.

## Run locally

```
python3 -m http.server 8000
# http://localhost:8000/templates/kuroda-atelier/index.html
```

Photography is loaded from the Pexels CDN at build-time-chosen sizes (`assets/img/credits.md`).
