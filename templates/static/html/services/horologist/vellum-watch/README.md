# Vellum Watch

An independent mechanical watchmaking and chronometer studio in Le Sentier, Vallée de Joux. Four static pages, a full-bleed blueprint stage, and a right-edge chapter rail that carries the chapter numbers across every page.

Built as a self-contained static template: no framework, no build step, no external CDNs, and no network requests. Switzer and Commit Mono are subset and embedded as data URIs in `assets/css/fonts.css`, so the folder travels as plain text and also deploys to a static sandbox unchanged.

## Pages

| File | What it holds |
| --- | --- |
| `index.html` | Full-bleed interactive chronometer stage (Canvas 2D escapement with a sweeping second hand), a bottom editorial dock with headline, CTAs and live telemetry, the studio ledger band, a scroll-linked bridge magnifier, a scroll-linked power-reserve pour, three caliber rows, and a bench-visit CTA. |
| `calibers.html` | Ten movements with type chips, case-size and power-reserve range sliders, halftone dial plates on hover, a spec sheet that is a modal on desktop and a bottom sheet on mobile, pagination, skeleton loading, and an empty state. |
| `bench.html` | A timing-machine trace ribbon, a 16×16 Super-LumiNova charge/decay heat map, the 10× watchmaker loupe with a badge whose eyes follow the pointer, tooltips and an escapement popover, bench rules, and a dial carousel. |
| `commission.html` | A three-step case/dial/strap stepper with a live summary and estimate, exhibition-caseback and COSC switches, a servicing accordion, and a validated concierge form with a reference number on success. |

## Design system

- **Canvas** `#0B132B` Deep Chronometer Navy; alternating light band `#EEF2F6` Cool Titanium.
- **Ink** `#F8FAFC` on navy, `#0B132B` on titanium.
- **Primary** `#E11D48` Signal Crimson; **secondary** `#38BDF8` Electric Sky; derived navy steps `#070D1E`, `#101B38`, `#1C2A4A` stay crisp instead of translucent.
- **Type** Switzer 400–700 for text and display, Commit Mono for measurements, prices and captions. Display tracking is −0.03em, not crushed; headlines do not end in periods.
- **Layout** a 1,120 px content measure that clears the 96 px chapter rail on desktop; the rail compresses to numbers, then to 44 px tick targets on phones. Alternating navy and titanium bands set the page rhythm.
- **Motion** entrances start at `translateY(16px)`, buttons press to `0.97`, transitions stay under 300 ms with custom easing, hover effects sit behind `(hover: hover) and (pointer: fine)`, and `prefers-reduced-motion` stops the canvas, marquees, reveals and sticky transforms.

## Interactions worth knowing

- **Chronometer stage**: the escapement is drawn live on a DPR-aware canvas; pointer movement shifts the assembly. `Rate test` runs an accelerated sweep, then prints a rate result in a toast; `Pause` freezes the frame. The dock height is measured into `--dock-h` so the canvas always fills the space above it.
- **Bridge magnifier**: the section is 260 vh tall; scroll progress sets `--z`, scaling the technical drawing from 1:1 towards 3:1 while three callouts arrive in sequence.
- **Power reserve**: scroll progress fills the 72-hour gauge with a crimson surface line and lights the 24 / 48 / 66-hour notes as the level passes them.
- **Caliber library**: filtering runs through a 420 ms skeleton state; sliders filter live; the empty state suggests which bound to relax; the spec sheet traps focus, closes on Escape and backdrop, and becomes a bottom sheet at 640 px.
- **Bench**: the ribbon loops seamlessly and pauses on hover or with its button; the heat map has 256 focusable cells with a roving tabindex; the loupe tracks a fine pointer and resets when it leaves; tooltips warm after the first open; the popover closes on outside click.
- **Commission**: choices are radio groups with arrow-key support; the summary recalculates the estimate on every choice and toggle; validation runs on blur, then on input once a field has failed; the submit button disables while "sending" and the form is replaced by a confirmation with a reference.

## Structure

```
vellum-watch/
  index.html
  calibers.html
  bench.html
  commission.html
  sandbox.config.json
  assets/
    css/fonts.css     embedded Switzer + Commit Mono (6 faces)
    css/main.css      tokens, layout, components, responsive, reduced motion
    js/data.js        ten calibers, dial/plate SVG generators
    js/site.js        header, drawer, chapter rail, reveals, toast queue
    js/index.js       escapement canvas, rate test, bridge zoom, power reserve
    js/calibers.js    filters, skeleton, pagination, spec sheet
    js/bench.js       ribbon, lume map, loupe, notes, carousel
    js/commission.js  stepper, summary, toggles, accordion, form
    fonts/            the same woff2 files, kept for local inspection
```

## Run it

Open `index.html` directly, or serve the folder:

```bash
python3 -m http.server 8080 --directory templates/vellum-watch
```

## Deploy

The folder is a static sandbox with no `package.json`. To publish through CodeSandbox's Define API:

```bash
curl -X POST 'https://codesandbox.io/api/v1/sandboxes/define?json=1' \
  -H 'Content-Type: application/json' \
  -d "{\"files\": $(python3 - <<'PY'
import json, pathlib
root = pathlib.Path('templates/vellum-watch')
files = {}
for p in root.rglob('*'):
    if p.is_file() and p.suffix in {'.html', '.css', '.js', '.json'}:
        files[str(p.relative_to(root))] = {'content': p.read_text()}
print(json.dumps(files))
PY
)}"
```

Keep `sandbox.config.json` at `{"template": "static"}` so CodeSandbox serves the files directly instead of treating the folder as a bundler project. The response carries a `sandbox_id`, and the preview is served at `https://{sandbox_id}.csb.app/`. Fonts are embedded, so nothing else has to be uploaded.


## Verification

`vellum-verify/verify.mjs` drives headless Chromium through the local build at `1440×900`, `390×844` and `844×390`: console and page errors, horizontal overflow, one `h1` per page, internal links, and then a click-through of every control — rate test and toast, pause, chapter rail jumps, bridge zoom and pour progress, chips, both sliders, pagination, empty state, reset, halftone hover, spec sheet open/close with focus return, mobile bottom sheet, ribbon pause, heat map and decay mode, loupe tracking, tooltips and popover, carousel, stepper and totals, switches, accordion, form validation and submission, mobile drawer with Escape and focus return, and reduced motion.

- Local run: **142 / 142 checks pass** (60 static + 14 index + 21 calibers + 19 bench + 23 commission + 5 misc).
- Live run: **51 / 51 checks pass** against the deployed sandbox at the same three viewports, with a rate test, rail navigation, spec sheet, heat map, ribbon, carousel, stepper, validation and drawer exercised on the live host. The only console noise on `csb.app` is its own preview wrapper requesting `/api/v1/sandboxes/{id}/phishing` and returning 400.

## Accessibility and motion

- Skip link, landmark elements, one `h1` per page, visible `:focus-visible` rings.
- The rail and drawer expose `aria-current`/`aria-expanded`, Escape to close, focus return, and 44 px targets; rail buttons carry explicit chapter labels when the visible text is hidden on phones.
- Chips are `aria-pressed`; choices are `role="radio"` with arrow keys; switches are `role="switch"`; sliders have labels and live outputs; the heat map has a roving tabindex and per-cell labels; the spec sheet is a labelled `aria-modal` dialog with focus trapping and scroll lock.
- Forms validate on blur and again once a field is invalid; errors are announced and tied with `aria-describedby`; sending disables the button.
- `prefers-reduced-motion` freezes the canvas at a drawn frame, disables the ribbon and reveals, pins the bridge at a readable scale with all callouts visible, and removes smooth scrolling.

## Notes

Vellum is a fictional studio written for this template: the calibers, prices, bench readings and address are illustrative. All dials and movement drawings are generated SVG or Canvas, and every image in the layout is drawn in code.
