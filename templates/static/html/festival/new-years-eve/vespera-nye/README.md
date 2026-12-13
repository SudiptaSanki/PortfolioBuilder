# Vespera NYE

A four-page New Year's Eve template for a fictional rooftop bar on Level 34 — built around a bottom-docked pill navigation instead of a top navbar, a live Three.js rooftop, and a working pyro console.

## Pages

| File | What it is |
| --- | --- |
| `index.html` | Full-bleed rooftop stage: Three.js skyline, working stage screen, 3D champagne-coupe tower, interactive click-to-launch fireworks, live countdown, zoom-into-the-screen portal, sticky stacked chapters, horizontal midnight timeline, photographic plate, screen console teaser, practical details. |
| `fireworks.html` | Pyrotechnics & light lab: segmented firing pattern, shell calibre chips, altitude / gold-cyan-magenta mix / wind-drift ranges, live sky preview, heat-map overlay, galaxy hover-reveal star map, shell specs. |
| `rsvp.html` | Four-step pass flow (arrival → room → guests → confirm) with a live pass card, room carousel, form validation, menu modal / bottom sheet, FAQ accordion and confirmation toast. |
| `lounge.html` | Programme: kinetic diagonal video ribbon, halftone artist plates, a disco-ball mascot whose eyes follow the pointer, and a filterable drink & track list with skeleton and empty states. |

## Stack and structure

- Plain HTML, CSS and ES modules. No build step, no framework, no external CDN.
- `assets/vendor/three.module.min.js` — Three.js r169, vendored.
- `assets/css/fonts.css` — Switzer and Commit Mono, self-hosted and base64-embedded (Switzer: ITF Free Font License; Commit Mono: SIL OFL 1.1).
- `assets/css/photos.css` — five generated photographs embedded as WebP data URIs, so the template travels as plain text.
- `assets/js/hero3d.js` — the rooftop scene; `site.js` holds nav, drawer, toast, reveal and countdown; each page has one behaviour module.
- `sandbox.config.json` — `{"template":"static"}`.

## Palette

| Token | Value | Role |
| --- | --- | --- |
| canvas | `#090B1A` | midnight indigo |
| surface | `#131730` | twilight velvet |
| ink | `#F8FAFC` / `#94A3B8` | starlight / silver slate |
| primary CTA | `#EC4899` | neon magenta |
| secondary | `#FACC15` | champagne gold |
| telemetry | `#38BDF8` | ice cyan |

## Behaviour notes

- The countdown targets `2027-01-01T00:00:00` in the visitor's own timezone; on the night, roll the date forward for the next edition.
- Sound is off until asked for, and only plays after a tap (Web Audio).
- `prefers-reduced-motion` swaps the rooftop for a still frame and stops marquees and reveals.
- The bottom pill is the only navigation on desktop and mobile; the hamburger opens a sheet with links, RSVP and copy-link.

## Run locally

```sh
python3 -m http.server 8080
# open http://localhost:8080/
```

Deployed as a static CodeSandbox (`{"template":"static"}`) — the Define API stores text only, which is why fonts and photographs are inlined.
