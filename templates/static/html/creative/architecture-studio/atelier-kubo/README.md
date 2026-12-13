# Kubo Architectural Bureau

A four-page portfolio for a fictional fourteen-person architectural bureau in Yokohama. Every project image is a drawing: plans, sections, elevations and axonometrics generated as inline SVG from each project's seed, so the site carries no photography and loads no outside assets.

## Pages

| Page | What it does |
| --- | --- |
| `index.html` | Canvas 2D opening trail (solid and outlined glyphs, horizontal-slice warp, curved ghost trail that unrolls with scroll), hover-expanded mega menu, and a three-mode project index: asymmetric grid, list, and an active gallery where hovering a plate gathers that project's drawings and drops the rest to wireframe outlines. |
| `archive.html` | Full active gallery with programme filters, a featured building whose plate stack opens into a strip along a curved path, and a clickable index table. |
| `practice.html` | Five-step working method: on desktop a bottom-anchored sticky stack of headers with a sticky detail rail; on phones and short screens the same content becomes a plain accordion. |
| `lab.html` | The glyph engine with its controls exposed: slice warp amount, wave frequency, outline trail count and wireframe dim opacity, drawn live in Canvas 2D. |

## Stack

Plain HTML, CSS and ES modules. No framework, no build step, no dependency. Switzer and Commit Mono are self-hosted as base64 WOFF2 inside `assets/css/fonts.css`, so the template travels as text and renders the same offline.

```
assets/css/fonts.css   type, embedded
assets/css/main.css    tokens and layout
assets/js/projects.js  project data + SVG plate generator
assets/js/trace.js     glyph cache and slice-warp renderer
assets/js/hero.js      opening trail
assets/js/gallery.js   active gallery (used by index and archive)
assets/js/index-page.js, archive.js, practice.js, lab.js
assets/js/site.js      mega menu, drawer, reveals
```

## Palette

Cool chalk grey `#E9ECEF` and paper mist `#F5F7F9` for 60% of the surface, deep slate `#161B22` for 30%, signal vermilion `#E63B2E` for the 10% that acts, and blueprint cobalt `#1E40AF` reserved for technical lines and links.

## Notes

- The canvas adapts its own quality: when frames get expensive it thins the warp slices and the outlined copies rather than dropping frames.
- `prefers-reduced-motion` turns the trail into a still drawing and removes the sticky behaviours.
- Open `index.html` over a local server (`python3 -m http.server`) because the pages use ES modules.
