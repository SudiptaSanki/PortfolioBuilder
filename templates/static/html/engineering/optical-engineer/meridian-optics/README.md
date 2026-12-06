# Meridian Optics

A four-page portfolio template for a lighting and lens studio. Cool palette, high contrast, no build step: plain HTML, one CSS system, one script per page, fonts embedded as data URIs so the folder can be dropped on any static host or into CodeSandbox.

## Pages

| File | Role | Interactive work |
| --- | --- | --- |
| `index.html` | Work / showcase | Flashlight hero that reveals optical drawings under the pointer (toggle, `F`), cursor-lagging typographic ribbon, procedural plate archive that stamps drawing plates as the pointer crosses the field |
| `journal.html` | Editorial monograph | 3D page-turn book with five spreads (drag, arrow keys, buttons, click zones), liquid cyan pour rail that fills with scroll |
| `lab.html` | Effects and optics lab | Pond ripple canvas (damped wave field), draggable refractive liquid-glass lens with size control, click-to-fracture glass specimen with 30+ falling shards and recast |
| `about.html` | Studio and contact | Scroll-driven atmosphere from ice mist to twilight indigo/violet, studio ledger, process, validated enquiry form |

## Palette

| Token | Value | Use |
| --- | --- | --- |
| Cobalt navy | `#091738` | Hero, lab, footer, text on light |
| Ice mist | `#E8F3FA` | Page field |
| Crisp white | `#F8FBFF` | Paper, cards, reversed text |
| Electric lime | `#C8FF29` | Primary action, live markers |
| Sky cyan | `#38BDF8` | Signal, diagrams, liquid |

No warm cream, beige, gold or terracotta anywhere. Contrast: navy on mist and white is above 15:1, lime buttons carry navy text (14:1), cyan is used on navy (9:1) and as an accent, never as text on light.

## Type

- **Switzer** (variable, 100–900) for display and text, from Fontshare, SIL Open Font License.
- **Commit Mono** (variable, 400–700) for coordinates, plate codes and figures, from the Commit Mono project, SIL Open Font License.
- Both are subset and embedded as base64 WOFF2 in `assets/fonts/fonts.css`, so nothing is fetched at runtime. No Geist, Space Grotesk, Instrument Serif or Inter.

## Layout

```
meridian-optics/
  index.html  journal.html  lab.html  about.html
  sandbox.config.json          static template hint for CodeSandbox
  assets/
    css/base.css               tokens, type, header, drawer, footer
    css/pages.css              page compositions and effects
    fonts/fonts.css            embedded Switzer + Commit Mono
    js/site.js                 header state, mobile drawer, reveals
    js/work.js                 flashlight, ribbon, plates, trail
    js/journal.js              book engine, pour rail
    js/lab.js                  pond, lens, shatter
    js/about.js                scroll atmosphere, form validation
```

## Live

- Preview: https://7qxng2.csb.app/
- Editor: https://codesandbox.io/s/7qxng2

## Run

Any static server works:

```
python3 -m http.server 8000
```

Then open `http://localhost:8000/`.

## Notes

- The enquiry form validates on the client and reports that the demo has no inbox wired; point it at a form endpoint before using it for real.
- All drawings and plates are generated inline (SVG and canvas), so there are no image assets to lose.
- Motion respects `prefers-reduced-motion`.
- Drawings, project names and studio details are fictional, written for the template.
