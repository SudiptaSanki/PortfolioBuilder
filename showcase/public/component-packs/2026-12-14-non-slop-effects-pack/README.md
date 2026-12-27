# Non-Slop Effects & Lighting

Twenty standalone components built on real photography: ten website effects and ten cinematic
lighting presets. Every module ships three ways — **HTML + CSS + vanilla JS**, **Tailwind**, and
**React / JSX** — generated from the same source the live preview mounts. Zero dependencies, no
build step, no package.json.

```
Palette   Deep Indigo #0A0E1A · Ice #F1F5F9 · Electric Violet #8B5CF6 · Cyan #06B6D4
Stacks    3 per module (60 drop-in snippets)  Dependencies 0
Live      https://3t5862.csb.app/   ·   editor https://codesandbox.io/s/3t5862
```

## Group 01 — Non-Slop Website Effects

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 01 | Liquid cursor reveal | `liquid-cursor-reveal` | Five blurred SVG discs trail the pointer through a gooey filter, cutting a full-colour copy out of a cooled portrait. Arrows nudge, released pointer drifts. |
| 02 | Particle assembly | `particle-assembly` | A photograph sampled into ~4,600 canvas points, each carrying the colour it sampled; they scatter under the pointer and spring back. |
| 03 | Agentic build stage | `agentic-build-stage` | Design-tool artboard: eight selection handles, dimension pills, alignment guides and an agent cursor that drags a real product frame and snaps it to centre. |
| 04 | 3D page flythrough | `3d-page-flythrough` | Four editorial plates on a Z track; wheel, drag or arrows fly the camera between them and each plate passes behind the viewer. |
| 05 | Object click momentum | `object-click-momentum` | Three photographic objects thrown around a bounded field: real velocity, wall rebounds, spin, then a spring home. |
| 06 | Hyperspace tunnel | `hyperspace-tunnel` | Eighteen photo cards spiralling out of a vanishing point with a speed dial that also stretches the warp streaks. |
| 07 | 3D product flip | `3d-product-flip` | Preserve-3d card with a lens photograph on the front and a spec sheet on the back, a specular sweep crossing both faces on the turn. |
| 08 | Grain dissolve reveal | `grain-dissolve-reveal` | Two photographs on one canvas with a per-pixel noise threshold, so the top frame dissolves in film grain. |
| 09 | Colour flood transition | `colour-flood-transition` | A second photograph floods in through an expanding clip-path circle, both headlines swapping to the type colour that survives. |
| 10 | Brushstroke transition | `brushstroke-transition` | Six stroked paths paint a photograph in over a title plate, each running its own dash offset. |

## Group 02 — Cinematic Lighting & Cutout Presets

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 11 | Rembrandt lighting plate | `rembrandt-lighting-plate` | A 45° key with the far-eye triangle called out and a live angle slider that moves the key and the falloff together. |
| 12 | Chiaroscuro contrast card | `chiaroscuro-contrast-card` | Two-tone portrait with deep shadow falloff and an editorial caption that slides against the light. |
| 13 | Rim light cutout hero | `rim-light-cutout-hero` | Subject lifted off its own background by an alpha falloff, a backlit halo behind the silhouette and a hard rim on one shoulder; Enter swaps the gel. |
| 14 | Volumetric god rays | `volumetric-god-rays` | Six angled shafts through a forest frame with fourteen drifting dust motes; the pointer tips the shafts. |
| 15 | Venetian blinds shadow | `venetian-blinds-shadow` | Hard slatted shadow raked across a portrait with the whole shutter sliding on the pointer. |
| 16 | Golden hour grade | `golden-hour-grade` | Warm directional flare, long-shadow plane and plate parallax over a real golden-hour frame; the flare follows the pointer. |
| 17 | Blue hour ambient | `blue-hour-ambient` | Twilight grade with one warm practical glow that breathes behind the type. |
| 18 | Neon split lighting | `neon-split-lighting` | Cyan and magenta gels on one subject with the split on a movable seam; clicking swaps the gels. |
| 19 | Dappled canopy light | `dappled-canopy-light` | A leaf-shadow gobo of nine drifting organic blobs with warm gaps between them, sliding as a whole. |
| 20 | Screen glow portrait | `screen-glow-portrait` | A face lit only by a floating UI panel: the cyan cast comes from the panel, flickers with its content, and rides the pointer. |

## Files

```
index.html            previewer (search, group filters, code drawer)
preview.css           previewer theme — deep indigo, ice type, violet accent
preview.js            mounts cards as they approach the viewport, opens the drawer
index.json            manifest: 20 components, 2 groups, all six code strings each
modules/{slug}.json   one record per component (html_css_js / tailwind / react_jsx)
src/_kit.js           mount() + code-string builder used by every module
src/registry.js       the pack's single source of truth in the browser
src/modules/{slug}.js one module: meta, html, css, twHtml, twCss, setup(root)
styles/fonts.css      Switzer + Commit Mono, inlined
verify/               Chromium passes: verify, snippets, tailwind, images, deploy
sandbox.config.json   {"template":"static"}
```

## Using a module

```js
import { mount } from './src/modules/liquid-cursor-reveal.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root · inst.meta · inst.destroy()
```

Or copy a whole stack out of the drawer in the previewer:

```js
import { code } from './src/modules/liquid-cursor-reveal.js';

code.htmlCssJs; // wrapper + scoped CSS + script, one paste
code.tailwind;  // utilities for layout/colour/type + state CSS + the same setup
code.react;     // functional component, cleanup returned from useEffect
```

Every `setup(root)` returns a cleanup function; `mount()` calls it on `destroy()` along with the
node and style removal. Every module honours `prefers-reduced-motion`, keeps its CSS scoped to its
own root class, and takes keyboard input on its focusable stage.

## Verification

| Pass | Command | Result |
|------|---------|--------|
| Previewer, 3 viewports | `node verify/verify.mjs` | 54 passed, 0 failed |
| Snippet mount + destroy, React parse | `node verify/snippets.mjs` | 41 passed, 0 failed |
| Tailwind stack mounts with the CDN | `node verify/tailwind.mjs` | 20 passed, 0 failed |
| Every photograph loads | `node verify/images.mjs` | 35 checked, 0 failed |
| Deployed sandbox | `node verify/live.mjs https://3t5862.csb.app/` | 9 passed, 0 failed |

Chromium is driven at 1440×900, 390×844 and 844×390: 0px horizontal overflow at each, all 20 modules
mounted in batches of five (two rounds per group), all 20 × 3 code strings non-empty in the drawer,
clipboard copy and Escape-close exercised, remount under `prefers-reduced-motion`, and no console or
page errors. The verify harness serves photographs from a local mirror so a run does not depend on
the network; the modules themselves point at `images.unsplash.com` with `&fm=jpg`.

Every photograph is Unsplash, verified to return HTTP 200 with a decoded `naturalWidth`. No
generated geometry is used as an image anywhere in the pack. The two delivery screenshots
(`downloads/component-pack-non-slop-live.png`, `downloads/component-pack-non-slop-modules.png`) are
taken from this build served locally so CodeSandbox's own floating preview control stays out of the
frame; the deployed URL is checked separately by `verify/live.mjs`.
