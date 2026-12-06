# Motion / 10 — portfolio motion effects

Ten standalone motion effects for portfolio sites, each one a self-contained ES module with its own markup, scoped CSS and a `mount(container, options)` entry point. Zero dependencies, no build step, no framework.

Preview shell: `index.html` — charcoal ground, Switzer + Commit Mono embedded as WOFF2 data URIs. Every card is a live stage; **Code** opens the full snippet.

## The effects

| # | Effect | File | What it does |
|---|--------|------|--------------|
| 01 | Glass shatter | `src/effects/glass-shatter.js` | Impact-point fracture into shared-edge shards with spring scatter and reassembly (Canvas 2D). |
| 02 | Silk page | `src/effects/silk-page.js` | Weighted cloth mesh that gathers and ripples as you drag it off an editorial page (Canvas 2D shading). |
| 03 | Flashlight mode | `src/effects/flashlight-mode.js` | Radial CSS mask revealing a high-contrast spec sheet: dimensions, callouts, live coordinates. |
| 04 | Pour scroll | `src/effects/pour-scroll.js` | Viscous liquid rises through a pinned section with scroll; submerged type inverts. |
| 05 | Pond ripple | `src/effects/pond-ripple.js` | Height-field water simulation with true refraction sampling and specular crests (Canvas 2D). |
| 06 | Photo trail | `src/effects/photo-trail.js` | Cursor-spawned prints from six procedural inline-SVG artworks, velocity tilt and decay. |
| 07 | Sunset scroll | `src/effects/sunset-scroll.js` | Five atmospheric stops driven by scroll, interpolated in OKLCH, with WCAG ink re-picked per frame. |
| 08 | Follow text | `src/effects/follow-text.js` | Magnetic display type on per-letter springs, plus a type ribbon that trails the pointer. |
| 09 | Book flip | `src/effects/book-flip.js` | 3D spine turn with front/back faces; drag the leaf, tap, or use the arrows. |
| 10 | Liquid glass | `src/effects/liquid-glass.js` | Frosted lens with chromatic rim, pointer specular, tilt and a refraction ripple on tap. |

## Use one effect

```js
import { mount } from './src/effects/glass-shatter.js';

const fx = mount(document.querySelector('#hero'), {});
// fx.reset() — back to the first frame
// fx.destroy() — removes listeners, observers and markup
```

Or copy the full snippet from the **Code** panel and paste it into any page: markup, `<style>` and `<script>` in one block, scoped under a single `.fx-*` prefix.

### Scroll effects

`pour-scroll` and `sunset-scroll` mount a scrollable panel by default so the preview is self-driven. To drive them from the page instead, replace the inner scroller with `window` in your implementation — the progress calculation is the only part that changes (`window.scrollY / (document.body.scrollHeight - innerHeight)`).

## Structure

```
index.html                  preview shell
styles/fonts.css            Switzer + Commit Mono, WOFF2 data URIs
styles/shell.css            shell design system
src/main.js                 card grid, filters, drawer, snippet builder, clipboard
src/effects/*.js            one module per effect
sandbox.config.json         {"template":"static"}
```

## Notes

- All ten effects pause their animation loops when off-screen (`IntersectionObserver`) and honour `prefers-reduced-motion`.
- Canvas effects cap device pixel ratio at 2.
- Copy uses the Clipboard API with an `execCommand` fallback.
- Snippets are generated from the running module (`create.toString()`), so what you copy is exactly what ran in the card.
- This pack is independent of `effects-shelf/` and does not import from it.
