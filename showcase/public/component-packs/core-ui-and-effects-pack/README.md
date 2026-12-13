# Core UI & Effects — 30 zero-dependency components

Vol. 10 of the component packs. Thirty standalone modules Muse can lift into the production
site: **20 core UI pieces** (10 overlays & navigation, 10 controls & feedback) and **10 website
effects** that answer a pointer. Every module ships **HTML + CSS + Vanilla JS**, **Tailwind**, and
**React / JSX** — all generated from the same source as the live preview, so what you copy is what
ran in front of you.

- **Live preview:** https://gf3ss3.csb.app/
- **CodeSandbox editor:** https://codesandbox.io/s/gf3ss3
- **Dependencies:** none. No CDN, no Google Fonts, no npm packages. Fonts are self-hosted in
  `styles/fonts.css` as WOFF2 data URIs; every effect is Canvas 2D, SVG or CSS.
- **Built:** 2026-12-08

## Layout

```
index.html            previewer shell (filter pills, search, copy-code drawer)
preview.css           previewer styling (charcoal + cyan / violet / rose)
preview.js            card grid, lazy mounting, filters, drawer
index.json            30 entries — metadata + 6 code strings each (~940 KB)
src/registry.js       single source of truth for the browser
src/_kit.js           mount / destroy / snippet builder shared by all modules
src/components/*.js   30 modules, one file each
styles/fonts.css      Switzer + Commit Mono, embedded
sandbox.config.json   {"template":"static"}
verify/               harnesses and generated snippet pages (not deployed)
```

## Module contract

```js
import { mount, code, meta } from './src/components/bottom-sheet.js';

const instance = mount(document.querySelector('.slot'), {});
// instance.root · instance.meta · instance.destroy()

code.htmlCssJs; // complete drop-in: wrapper + <style> + <script>
code.tailwind;  // utility markup + the state CSS utilities cannot express
code.react;     // functional component with the same setup()
code.html; code.css; code.js; // the three parts separately
```

`mount()` injects a scoped `<style>` and the component root, runs `setup(root)`, and returns a
`destroy()` that removes both and aborts every listener, timer, observer and animation frame.
The setup function is serialised into the snippets, so it only touches its argument and browser
globals — no imports, no module-scope data.

## The thirty modules

**Overlays & Navigation** — `bottom-sheet` (drag to dismiss, focus trap) · `drawer` (left/right,
Escape + scrim) · `modal-dialog` (scale-in, focus return) · `toast-notification` (queue, severities,
pause on hover) · `mega-menu` (three columns, arrow keys, featured slot) · `popover` (measures and
flips) · `tooltip` (delay-aware, directional caret) · `hamburger-menu` (bars to X, staggered links) ·
`accordion` (single/multi, measured height) · `stepper` (three steps, validation, review).

**Controls & Feedback** — `segmented-control` (sliding pill, arrows) · `toggle-switch` (spring
thumb, reduced motion) · `carousel` (snap deck, drag, dots, keys) · `range-slider` (dual thumbs,
bubbles, ticks) · `chips` (select, add, Backspace delete) · `breadcrumbs` (middle folds into a menu)
· `skeleton-screen` (shimmer, load toggle) · `pagination` (ellipsis window, jump) · `badges` (dot,
pulse, counter that clamps at 99+) · `empty-state` (SVG drawing, CTA, retry).

**10 Website Effects** — `galaxy-hover-reveal` · `sky-tear` · `heat-map` · `ascii-reveal` ·
`eyes-that-follow-you` · `video-ribbon` · `halftone-hover` · `swimming-pixel-animals` ·
`season-swap` · `zoom-into-the-screen`.

## Performance notes

- The previewer mounts at most **6 live cards** (4 under 760 px) and evicts the farthest one when
  the cap is reached; cards outside an 820 px margin are torn down.
- Canvas effects draw at roughly 35 fps (28 ms gate), cap device pixel ratio at 2, and read their
  size from a `ResizeObserver` rather than a resize listener.
- `prefers-reduced-motion` is honoured in the toast queue, toggle thumb, hamburger stagger,
  accordion, skeleton shimmer, badges pulse and season transitions.

## Verification

`verify/verify.mjs` (phased with `PHASE=static|main|mobile|landscape|snippets`) and
`verify/interactions.mjs` drive headless Chromium:

- manifest completeness — 30 entries, 3 groups of 10, six non-empty code strings each
- 30/30 mount with real boxes inside their stage; `destroy()` leaves no nodes or styles
- filter pills (10/10/10), search, count label, code drawer tabs, copy, Escape, mobile drawer
- a targeted interaction script for **every one of the 30 modules**
- 0 console/page/network errors; 0 horizontal overflow at 1280×800, 390×844 and 844×390
- all 30 standalone snippets mount and tear down in their own pages
- all 30 React snippets parse with esbuild

Run with:

```bash
LD_LIBRARY_PATH=/workspace/tools/atklibs/root/usr/lib/x86_64-linux-gnu:/workspace/tools/atklibs/extra \
  node verify/verify.mjs            # add PHASE=main|mobile|landscape|snippets|static per phase
LD_LIBRARY_PATH=... node verify/interactions.mjs
LD_LIBRARY_PATH=... node verify/live-shots.mjs   # live csb.app + the two delivery screenshots
```

The build was deployed with CodeSandbox's static Define API (no `package.json`; `sandbox.config.json`
pins `{"template":"static"}`). Sandboxes are create-only, so `gf3ss3` is the only ID to share.
