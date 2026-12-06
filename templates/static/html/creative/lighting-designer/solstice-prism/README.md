# Solstice Prism

A four-page template for a design-engineering studio and optical motion archive. Surfaces are cool glacier and slate; the one loud colour is an electric chartreuse reserved for the primary action. Everything visual is drawn in the browser with Canvas 2D and inline SVG. There are no photographs, no external image requests and no build step.

## Pages

| Page | What it holds |
| --- | --- |
| `index.html` | Optical glass hero, four-side marquee CTA, selected work with a slab/ledger switch, three working principles, studio facts |
| `archive.html` | Eight projects, filterable by discipline, slab or metadata view, slide-over case study drawer |
| `optics.html` | A live optical bench: bevel power, chromatic dispersion, fresnel rim and solar phase sliders with real readouts |
| `studio.html` | Practice notes, capabilities ledger, clients, inquiry form with blur validation and inline confirmation |

## The design system

**Surface and ink**

- Glacier Mist `#E6F2F4` and Deep Slate-Teal `#0F292E`
- Cool Ice `#D5E8EC` and Muted Marine `#183C43`
- Electric Chartreuse `#D2F800` with slate ink (`#0F292E`): 12.5:1
- Cobalt Iris `#2D4FE8` with paper ink (`#F5FAFB`): 5.9:1, used for links and the light field

**Solar phase.** The dial in the header (and the phase slider on the optics page) moves the page through three palettes:

| Phase | Surface | Body contrast |
| --- | --- | --- |
| Daylight Glacier | `#E6F2F4` | 13.3:1 |
| Dusk Cobalt | `#1B2F6E` | 11.3:1 |
| Deep Slate-Teal | `#0F292E` | 13.3:1 |

Secondary text stays above 4.5:1 in all three, the chartreuse action keeps its 12.5:1 pair, and the focus ring switches colour with the phase so it never disappears into the surface.

**Type.** Switzer (Fontshare, ITF Free Font License) for display and body, Commit Mono (OFL 1.1) for the few technical specs and bench readouts. Both are subset to Latin and embedded as data URIs in `assets/css/fonts.css`, so the template travels as plain text files and makes no font requests.

## Interactions

- **Hero lens.** The wave field is drawn straight onto the canvas. Inside a circular clip the same field is re-rendered at 1.5× around the lens centre, so the lens genuinely refracts and magnifies the contours; a screened offset pass produces the chromatic fringe, and a radial falloff gives the fresnel rim. Drag or move the pointer over the stage to move the glass; it holds where you leave it for a few seconds and then drifts again.
- **Four-side marquee CTA.** Four independent text strips, top, right, bottom and left, frame a chartreuse button that presses to 0.97. The whole assembly is one link. The marquees pause on hover and stop entirely under `prefers-reduced-motion`.
- **Slabs and ledger.** The archive has two layouts: asymmetric split slabs, or a whitespace-grouped metadata ledger with project, discipline, frame rate and delivery window. The choice is remembered for the session. Filters apply to both.
- **Glass loupe.** Hovering or dragging across a slab brings up a circular loupe: a magnified clone of that artwork, warped through an SVG `feDisplacementMap`, with a chromatic edge. It is pointer-first; touch users drag it too, and a drag longer than 12px does not open the case by accident.
- **Case drawer.** Opens from a slab or ledger row, shows the brief, the build, the result and credits. Escape, the backdrop and the close control all dismiss it; focus returns to the trigger.
- **Optical bench.** Four sliders drive a biconvex lens with five cool rays. Bevel changes the curvature and focal point, dispersion fans the rays and adds a fringe at the focal plane, fresnel rim changes the edge glow, solar phase changes the page. The readout computes WCAG ratios live from the current theme tokens.
- **Inquiry form.** Validates on blur and on submit, shows inline messages, and replaces the fields with an in-place confirmation. Nothing is sent anywhere; it is a front-end template.

## Files

```
solstice-prism/
  index.html
  archive.html
  optics.html
  studio.html
  sandbox.config.json        { "template": "static" }
  assets/
    css/fonts.css            embedded Switzer + Commit Mono
    css/main.css             tokens, phases, layout, components, responsive
    js/site.js               solar phase, header, mobile drawer, reveals
    js/lens.js               hero canvas
    js/work.js               procedural artwork, loupe, views, filters, drawer
    js/optics.js             optical bench
    js/studio.js             form validation and confirmation
```

Project copy and case-study text live in `assets/js/work.js` (`PROJECTS`), alongside the eight SVG art generators.

## Run it

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080 --directory solstice-prism
```

## Deploy

The folder is a static sandbox with no `package.json`. To publish it through CodeSandbox:

```bash
curl -X POST 'https://codesandbox.io/api/v1/sandboxes/define?json=1' \
  -H 'Content-Type: application/json' \
  -d "{\"files\": $(python3 - <<'PY'
import json, os, pathlib
root = pathlib.Path('solstice-prism')
files = {}
for path in root.rglob('*'):
    if path.is_file() and path.suffix in {'.html', '.css', '.js', '.json', '.md'}:
        files[str(path.relative_to(root))] = {'content': path.read_text()}
print(json.dumps(files))
PY
)}"
```

The response carries a `sandbox_id`; the site is served at `https://{sandbox_id}.csb.app/`. Keeping `sandbox.config.json` as `{"template":"static"}` is what stops CodeSandbox from treating the folder as a bundler project.

## Accessibility and motion

- Skip link, landmark elements, one `h1` per page, visible focus rings everywhere.
- The mobile drawer uses `aria-expanded`, `aria-controls`, Escape and backdrop close, focus trapping, and at least 44px targets at 390×844 and 844×390.
- The case drawer is a labelled modal dialog with focus return and scroll lock.
- Sliders have labels and live outputs; the bench readout is real, computed contrast.
- `prefers-reduced-motion` stops the marquees and reveals, and draws the canvases as a single static frame.
- No layout overflows horizontally at 1440×900, 390×844 or 844×390.

## Verification

`sp-verify/verify.mjs` in the workspace drives headless Chromium through every page at the three viewports: console, page and network errors; horizontal overflow; the phase dial and its contrast; both archive views and filters; the loupe; the drawer including Escape and backdrop; all four bench sliders and reset; form blur validation and confirmation; the mobile drawer in portrait and landscape; reduced motion; and a check for uppercase labels, periods in headings or crushed tracking. The local run passes 79/79 checks. The live CodeSandbox run passes 18/18, with all 96 HTML/CSS/JS responses served 200; the only console noise on `csb.app` comes from CodeSandbox's own preview wrapper calling its phishing endpoint.
