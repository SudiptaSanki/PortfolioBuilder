# Mersi Spatial

A four-page portfolio for an architecture and spatial systems studio. The layout is built to avoid the usual portfolio shape: no left-text/right-image hero, no card grid with a picture above a caption.

- **Type:** architecture / spatial systems studio portfolio
- **Stack:** static HTML, one CSS file, ES modules, hand-authored inline SVG drawings. No framework, no build step, no package.json.
- **Fonts:** Inter Tight and DM Mono, embedded as WOFF2 data URIs in `assets/fonts/fonts.css`. No external requests.
- **Drawings:** generated at runtime by `assets/js/drawings.js` (plans, sections, axonometrics), so every line stays crisp and the site ships no images.

## Pages

| File | What it does |
| --- | --- |
| `index.html` | Split-screen dual slider with `clip-path` wipes, a scroll-pinned horizontal track of five plates, and a hover-reveal ledger index |
| `projects.html` | Filterable split-row register; each row expands into an inline plate with section drawing and specification, with deep links (`#ms-01`) into the spec drawer |
| `motion-lab.html` | Clip-path scrub bench, velocity-skew bench, a scaled pinned-track engine, and a live WCAG contrast audit with a pair picker |
| `contact.html` | Commission intake with blur validation, `aria-describedby` errors, a 600-character counter, a `MS-26-####` receipt and reset |

## Signature interactions

**Hero (split clip).** Two full-bleed panes show the same commission as plan and section. Slides are stacked and the incoming one is revealed with `clip-path: inset(X% 0 0 0)` on the left pane and `inset(0 0 X% 0)` on the right, so the two wipes stop at the same number and the horizon stays level. Controlled by prev/next, a four-dot index, arrow keys while the hero is on screen, and a horizontal swipe.

**Index of plates (pinned track).** A tall section holds a sticky viewport. Vertical scroll maps to `translate3d(-Xpx, 0, 0)` on the track, with a velocity skew capped at 3.2° and a progress rail. Below 768 px the pinning is dropped in favour of a native scroll-snap rail with a live indicator and no horizontal page overflow.

**Ledger.** A typographic table of six commissions. Hovering a row floats a 300 px massing plate beside the pointer, then fades out. The row name is a real button, so keyboard focus raises the same preview and Enter opens the full spec drawer.

**Spec drawer.** Shared across `index.html` and `projects.html`. Escape, backdrop and the close button all dismiss it; focus is trapped and returned to the trigger; the hash is kept in sync through `pushState` and `popstate`, so `projects.html#ms-04` opens Signal Yard directly.

## Palette

60 percent deep electric cobalt and ice cyan, 30 percent mid-cobalt slate, 10 percent acid lime and signal coral.

```
--cobalt   #0b2259   --ice      #d8f1fc   --lime    #c8ff29
--cobalt-2 #132f75   --ice-2    #edf8fe   --coral   #ff5a36
--slate    #1c408c   --slate-2  #bfe3f7   --coral-2 #d93e1c
```

Contrast is audited on `motion-lab.html` from the live CSS variables. Cobalt on lime is 12.82:1, white on coral 2 is 4.51:1, cobalt on coral is 4.88:1. Ice on coral 2 (3.85:1) and white on coral (3.10:1) are labelled large-text only.

## Accessibility

- Skip link, one `h1` per page, `aria-current` on navigation.
- Menu and spec drawers are `role="dialog"` with `aria-modal`, focus trap, Escape to close and focus return.
- Accordion rows use `aria-expanded` and `aria-controls`.
- Form errors are wired with `aria-invalid` and `aria-describedby`; the summary alert links to each field.
- `prefers-reduced-motion` disables the wipes, the reveal transitions and the skew decay, and stops autoplay behaviour.

## Run it locally

Any static server works. ES modules do not load from `file://`.

```bash
python3 -m http.server 8080
# http://localhost:8080
```

## Deploy

The folder is a static site: `sandbox.config.json` is `{"template": "static"}` and there is no `package.json`, so CodeSandbox serves the files as-is. Upload everything except `README.md`; the fonts are already inside the CSS.

## Verified

Headless Chromium at 1440x900, 390x844 and 844x390: zero console, page or network errors, zero horizontal overflow on all four pages. Sliders, dots, keyboard, swipe, pinned track, mobile rail, ledger preview, filters, accordion, drawer (Escape, backdrop, deep link), menu drawer, bench controls and the full form cycle (invalid, valid, receipt, download, reset) were driven and checked.
