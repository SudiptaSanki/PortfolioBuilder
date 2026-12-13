# Halcyon Lab

A four-page interaction studio site and effects playground. Four people in Rotterdam, eight case studies, ten hand-built effects. No frameworks, no images, no external requests — every plate, clip, portrait and map is drawn on canvas at runtime.

- **Live:** https://924y72.csb.app/
- **Editor:** https://codesandbox.io/s/924y72
- **Source:** `templates/halcyon-lab/`

## The pages

| Page | What it does |
| --- | --- |
| `index.html` | Hero with the Galaxy Hover Reveal and the Eyes That Follow You badge; recent work ledger; Sky Tear band; Video Ribbon; the ten-effect index; the Zoom Into The Screen portal; the pixel pond footer. |
| `archive.html` | Eight case studies as Halftone Hover plates, a sticky dossier inspector with the ASCII Reveal view, and a page-wide Heat Map toggle. |
| `lab.html` | Six bays of live controls: Season Swap, Galaxy Hover Reveal, Sky Tear, ASCII Reveal, Heat Map, Swimming Pixel Animals. Every bay resets. |
| `about.html` | How the studio works, the Eyes That Follow You portrait card, the Zoom Into The Screen preview modal, and a validating inquiry form. |

## The ten effects

1. **Galaxy Hover Reveal** — pointer-masked starfield (home, lab)
2. **Eyes That Follow You** — pupils track the cursor, with a blink loop (home, about)
3. **Sky Tear** — two clipped canvases pulled apart along a 16-point jagged seam (home, lab)
4. **Video Ribbon** — two counter-scrolling runs of canvas clips (home)
5. **Swimming Pixel Animals** — hand-plotted sprites, feeding and ripples (home, lab)
6. **Zoom Into The Screen** — scroll-driven monitor portal, click-through (home, about)
7. **Halftone Hover** — dot plates sampled from each project's artwork, swelling around the pointer (archive)
8. **ASCII Reveal** — artwork resampled onto a ten-step luminance ramp (archive, lab)
9. **Heat Map** — pointer samples colour-mapped teal → lime → rose on a fixed overlay (archive, lab)
10. **Season Swap** — four climates and four accent tokens from one canvas (lab)

## Things worth knowing

- **Everything is generated.** No JPG/PNG, no video, no icon library. Case-study artwork is a seeded procedural painter in `assets/js/art.js`; the pond sprites are plotted rectangle by rectangle.
- **Fonts are self-hosted** — Switzer (400/500/600/700) and Commit Mono (400/700) live in `assets/fonts/` and are embedded as `data:` URIs at deploy time so `csb.app` never makes a third-party request.
- **Heavy work is lazy.** The ribbon builds on approach, the pond and particle fields only animate while visible, and the tear/zoom canvases paint once. Hallway canvases are paused with `IntersectionObserver`.
- **Reduced motion is a real path**, not a blanket kill: animations stop, the ribbon holds its first frames, the portal becomes a still screen with a visible “Enter the lab” button, and content never relies on a transition to become visible.
- **Controls are real controls.** The tear seam is a `role="slider"` with arrow-key support and pointer capture; drawers trap focus and close on Escape; the heat toggle is `aria-pressed`; the form validates on blur and submit, not on every keystroke.

## Design system

- Canvas `#0D1117` · surface `#151B23` · ink `#EEF2F6` · muted `#94A3B8`
- Electric teal `#14B8A6` for actions; signal rose `#F43F5E` for alerts and the second sky; acid lime `#A3E635` reserved for telemetry and small confirmations.
- Type: Switzer for everything that speaks, Commit Mono for measurements only.
- No warm-cream or terracotta, no stock gradients, no decorative pill badges.

## Run it locally

It is a static folder. Any server works:

```bash
cd templates/halcyon-lab
python3 -m http.server 8000
# then open http://localhost:8000/
```

`package.json` is deliberately absent so CodeSandbox keeps the static template (`sandbox.config.json` is `{"template":"static"}`).

## Verification

Local headless Chromium, three viewports (`1440×900`, `390×844`, `844×390`), four pages:

- 88 page-level checks on mobile and landscape: console/page errors, horizontal overflow, titles, hamburger/drawer open, Escape close, focus, scroll lock, close reachability.
- 47 interaction checks on desktop: galaxy tracking, eye movement, tear drag + keyboard, ribbon build/pause/resume, zoom scaling and click-through, pond feeding, plate selection + next dossier, ASCII toggle, heat on/count/reset/off, every lab slider and reset, season swap, form validation and mail draft, modal open/close/focus return.
- 10 reduced-motion checks.
- 44 live checks against the deployed `csb.app` build across all four pages and three viewports.

All passing on the delivered build. Screenshots: `downloads/halcyon-lab-live.png`, `downloads/halcyon-lab-effects.png`.

## Structure

```
halcyon-lab/
  index.html  archive.html  lab.html  about.html
  sandbox.config.json
  assets/
    fonts.css  fonts/*.woff2
    css/main.css
    js/
      site.js      header, drawer, reveal, clock
      art.js       seeded case-study + sky painters
      galaxy.js  eyes.js  skytear.js  ribbon.js  zoom.js
      halftone.js  ascii.js  heatmap.js  seasons.js  pond.js
      index.js  archive.js  lab.js  about.js
```

The `.md` file and `assets/fonts/*.woff2` are skipped by the deploy script; the fonts are inlined instead.
