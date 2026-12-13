# Winter & Festival — 30 zero-dependency components

**Live:** https://5tssz3.csb.app/ · **Editor:** https://codesandbox.io/s/5tssz3

Thirty standalone interface pieces for the cold end of the year — snow and frost atmosphere, advent and Christmas rituals, New Year countdown and celebration, festival light, and the seasonal commerce micro-UI that most packs skip. Every piece mounts with one call, tears itself down without residue, and ships complete in three stacks: **HTML + CSS + vanilla JS**, **Tailwind**, and **React / JSX**.

## What is in the pack

| | |
| --- | --- |
| Components | 30, in five groups of six |
| Drop-in stacks | 3 per component — 90 complete snippets |
| Dependencies | none (React only for the JSX build) |
| Manifest | `index.json` — 30 entries with meta and all three code strings |
| Previewer | `index.html` + `preview.css` + `preview.js` (charcoal `#0E0E0E` / `#141414`, no build step) |
| Verification | `verify/verify.mjs` — 112 checks in headless Chromium |

## Groups

| # | Group | Pieces |
| --- | --- | --- |
| 01 | Snow, Frost & Winter Atmosphere | `snowfall-depth-parallax`, `frost-pane-wipe-reveal`, `icicle-shimmer-header`, `aurora-borealis-ribbon`, `breath-condensation-blur`, `wind-drift-flake-cursor` |
| 02 | Christmas & Advent Interactions | `advent-door-calendar-tile`, `gift-ribbon-pull-unwrap`, `bauble-pendulum-sway`, `pine-garland-marquee`, `fireplace-ember-hearth`, `wax-seal-greeting-card` |
| 03 | New Year Countdown & Celebration | `midnight-flip-countdown`, `firework-burst-launcher`, `champagne-fizz-button`, `confetti-cannon-trigger`, `ball-drop-progress-rail`, `year-rollover-odometer` |
| 04 | Festival Lanterns & Cultural Lights | `floating-paper-lanterns`, `festive-string-lights-bar`, `sparkler-trail-pointer`, `starlight-constellation-card`, `golden-glitter-foil-badge`, `festival-ticket-stub-tear` |
| 05 | Seasonal Commerce & RSVP Micro-UI | `wishlist-gift-progress`, `holiday-shipping-cutoff-bar`, `party-rsvp-seat-picker`, `secret-santa-shuffle-card`, `winter-playlist-vinyl-pill`, `greeting-stamp-composer` |

## The contract

Every module exports `mount`, `code`, and `meta`:

```js
import { mount, code } from './src/components/frost-pane-wipe-reveal.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root  — the component root
// inst.meta  — { slug, name, group, blurb, hint }
// inst.destroy() — removes nodes, style tag, listeners, timers and frames

code.htmlCssJs; // complete drop-in: markup, scoped CSS, vanilla JS
code.tailwind;  // Tailwind markup + the state CSS utilities cannot express
code.reactJsx;  // functional component, useEffect returns the same cleanup
```

`mount()` is idempotent per container in the previewer, and `destroy()` leaves the container with zero children and zero `<style data-wf-style>` tags.

## Structure

```
2026-12-07-winter-festival-celebration-pack/
├── index.html                 previewer shell
├── preview.css                charcoal shell styles
├── preview.js                 builds the 30 cards, tabs, copy, lazy mount
├── index.json                 the manifest (meta + 3 stacks per component)
├── sandbox.config.json        {"template":"static"}
├── styles/fonts.css           Switzer + Commit Mono (self-hosted, data URIs)
├── src/
│   ├── _kit.js                mount/destroy + snippet builder (one shared contract)
│   ├── registry.js            the 30 modules in group order
│   └── components/*.js        one file per component
├── build/build-index.mjs      rebuilds index.json from the registry
└── verify/
    ├── verify.mjs             headless Chromium checks (desktop + mobile + snippets + JSX)
    ├── deploy.mjs             CodeSandbox Define API upload
    └── live.mjs               re-checks the deployed URL and saves the delivery shots
```

## Verify

```bash
node build/build-index.mjs
node verify/verify.mjs
```

`verify.mjs` checks the manifest (30 entries, five groups of six, three non-empty stacks), parses all 30 React snippets with esbuild, mounts and destroys all 30 in headless Chromium at 1440×900 and 390×844, exercises the three stack tabs and the copy button on every card, runs a targeted interaction on each of the 30, mounts all 30 standalone HTML+CSS+JS snippets from generated pages, and asserts zero horizontal overflow, zero console/page errors and zero network errors. Current result: **112 passed · 0 failed**.

## Notes

- Components are self-contained: inline SVG, Canvas 2D and CSS only. No images, no fonts fetched at runtime, no external API.
- `setup(root)` is serialised into the vanilla and React snippets, so it only touches its arguments and browser globals.
- The Tailwind build needs Tailwind v3 or v4; the small `<style>` block in each snippet carries keyframes, gradients, clip paths and `[data-*]` state hooks that utilities cannot express.
- Each snippet is written for one instance per page; change the wrapper id for multiples.
