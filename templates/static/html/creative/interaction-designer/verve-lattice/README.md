# Verve Lattice

A four-page studio site for a fictional architecture and interface practice in Rotterdam. Static HTML, CSS and vanilla JavaScript. No build step, no dependencies, no network requests: fonts are embedded as base64 WOFF2 and every drawing is generated in the browser from SVG or Canvas.

## Pages

| Page | File | What it holds |
| --- | --- | --- |
| Studio | `index.html` | Sliding-puzzle plate grid hero, orbiting phase dial, hover-reveal architectural ledger |
| Systems | `projects.html` | Four system studies with random-grid SVG mask reveals, and a sticky overlapping plate deck |
| Wave Lab | `motion.html` | Interactive 16 × 10 isometric tile field with Gaussian wavefronts and live controls |
| Commission | `contact.html` | Studio specification and a validated enquiry form with an honest local confirmation |

## Palette

- Deep Forest Emerald `#08241B` — ground, header, footer
- Crisp Mint-Ice `#E3F2EC` — light sections and paper drawings
- Hyper Coral `#FF4D2E` — CTA band, active markers, error states (with `#B62C12` for text)
- Acid Chartreuse `#E8FF3B` — primary buttons, crest highlights, focus rings
- Pure White `#F7FCF9` — primary text on emerald

Every text/background pair used for buttons and body copy meets WCAG AA (4.5:1); the acid button reads at 14.9:1 and the coral CTA uses emerald type at 5.0:1.

## Type

`Switzer` (display and body) and `Commit Mono` (technical labels only), self-hosted in `assets/css/fonts.css` as base64 WOFF2. Both are open-licence releases (Switzer: ITF Free Font License via Fontshare; Commit Mono: OFL 1.1).

## Interaction notes

- **Puzzle grid** — tiles are absolutely placed with `--col` / `--row` custom properties and slide with a `translate(calc(...))` transition. Hovering (or tapping) a plate in the same row or column as the gap moves it. The pointer also sets `--near` per tile (rounding and shrinking) and brightens the blueprint grid through a radial mask. `Shuffle plates` performs legal moves.
- **Phase dial** — eight phase buttons are positioned from the same polar maths used to draw the SVG ring and arc; pause, 0.5× / 1× / 2× and phase selection are all live. `prefers-reduced-motion` stops the orbit and the timer still works.
- **Ledger** — six procedural architectural drawings stack in a sticky frame. Hover, focus or tap a row to swap the plate; the visible room is announced through a polite live region.
- **Mask reveal** — each system plate is an SVG group masked by 140 `crispEdges` rects. IntersectionObserver flips them on in a random staggered order, so the drawing arrives in scattered tiles rather than a wipe.
- **Wave field** — Canvas 2D isometric tiles; each ripple is a Gaussian ring with two trailing crests, summed per tile and damped with time. Amplitude, propagation speed and wavelength are live, with Reset and a keyboard-friendly `Drop a stone`. Ambient drops keep the bench alive when idle; reduced motion disables them.
- **Enquiry form** — inline validation on blur and submit, `aria-invalid`, `aria-describedby`, focus moved to the first problem, and a character counter. Submitting a valid brief shows a confirmation that states plainly that nothing was transmitted: the preview has no endpoint. Connect one in `assets/js/inquiry.js` (or replace the submit handler) to receive enquiries for real.

## Structure

```
index.html  projects.html  motion.html  contact.html
sandbox.config.json            # {"template":"static"} for CodeSandbox
assets/css/fonts.css           # base64 Switzer + Commit Mono
assets/css/main.css            # tokens, layout, components, responsive rules
assets/js/site.js              # drawer, reveals, seeded RNG, shared helpers
assets/js/hero-grid.js         # sliding-puzzle plates
assets/js/orbit.js             # phase dial
assets/js/ledger.js            # plates and row switching
assets/js/systems.js           # mask reveals, deck drawings, sticky stacking
assets/js/waves.js             # wave field and controls
assets/js/inquiry.js           # form validation and confirmation
```

## Verified

Headless Chromium at 1440 × 900, 390 × 844 and 844 × 390: zero console or page errors, zero horizontal overflow, drawer open/close/Escape/resize at both handheld sizes, all controls exercised (puzzle moves and shuffle, orbit pause/speed/phase, ledger hover and focus, mask reveal, deck sticky state, wave sliders/mode/drop/reset, form errors and success). The full check list lives outside the template in `vl-verify/verify.mjs`.
