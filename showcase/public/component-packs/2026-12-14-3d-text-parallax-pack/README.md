# Depth & Type — 24 zero-dependency components

Vol. 12 of the component packs. Twenty-four standalone modules in four groups — **Extruded Type**,
**Kinetic Type**, **Photo Depth** and **Cutout Heroes** — built for 3D typography and multi-layer
photographic depth: preserve-3d plates, pointer tilts, shadow stacks, a type cylinder, an isometric
block extrusion, parallax photo stacks, a diorama card, a fog sandwich, a focus plane, an editorial
cover and a product on a lit plinth. Every module ships **HTML + CSS + Vanilla JS**, **Tailwind**, and
**React / JSX**, generated from the same source the live preview runs.

- **Live preview:** https://sgppvx.csb.app/
- **CodeSandbox editor:** https://codesandbox.io/s/sgppvx
- **Dependencies:** none. No packages, no fonts to fetch; the preview's own type is self-hosted in
  `styles/fonts.css` as WOFF2 data URIs. Photography is real Unsplash imagery, loaded by URL.
- **Built:** 2026-12-14
- **Palette:** Obsidian Slate `#0D1117`, Ice `#F1F5F9`, Electric Cyan `#06B6D4`, with Indigo `#6366F1`
  and ice-cyan `#A5F3FC` as support tones. Each group carries its own accent.

## Layout

```
index.html               previewer shell (filter pills, search, copy-code drawer)
preview.css              previewer styling (slate / ice / cyan)
preview.js               card grid, lazy mounting with a visible-first sweep, drawer, copy
index.json               24 entries — metadata + 6 code strings each
modules/*.json           24 standalone modules, each with the three complete stacks
src/registry.js          single source of truth for the browser
src/_kit.js              mount / destroy / snippet builder shared by all modules
src/modules/*.js         24 authored modules, one file each
styles/fonts.css         Switzer + Commit Mono, embedded
sandbox.config.json      {"template":"static"}
build/build-index.mjs    writes index.json and modules/*.json from the registry
verify/                  harnesses (not deployed)
```

## Module contract

```js
import { mount, code, meta } from './src/modules/extruded-headline-plate.js';

const instance = mount(document.querySelector('.slot'), {});
// instance.root · instance.meta · instance.destroy()

code.htmlCssJs; // complete drop-in: wrapper + <style> + <script>
code.tailwind;  // utility markup + the state CSS utilities cannot express
code.react;     // functional component with the same setup()
```

Each `modules/{slug}.json` holds that module on its own:

```json
{ "slug": "extruded-headline-plate", "group": "Extruded Type",
  "stacks": { "html_css_js": "…", "tailwind": "…", "react_jsx": "…" } }
```

`mount()` injects a scoped `<style>` and the component root, runs `setup(root)`, and returns a
`destroy()` that removes both and aborts every listener, timer, observer and animation frame. The
setup function is serialised into the snippets, so it only touches its argument and browser globals —
no imports, no module-scope data. Data-driven modules therefore carry their own data literal inside
`setup`.

## The twenty-four modules

**01 Extruded Type** — `extruded-headline-plate` (ten Z-stacked copies on a preserve-3d plate, lit
face, drag/arrow orbit) · `mouse-tilt-display-type` (pointer-driven perspective wordmark, per-letter Z,
cursor specular, masked reflection) · `z-depth-shadow-stack` (twelve offset copies in a cyan-to-indigo
ramp on a 0–12 dial) · `cylinder-text-marquee` (48 + 26 glyphs on two counter-rotating Y-axis rings,
drag momentum, hover brake) · `split-depth-wordmark` (one wordmark twice, behind and in front of a
portrait arch) · `bevel-metal-glass-type` (bevelled edge, gradient fill, travelling specular, GLASS /
METAL switch).

**02 Kinetic Type** — `scroll-extruded-headline` (page scroll becomes extrusion, with a depth ruler) ·
`variable-weight-wave` (eight glyphs on one phase: weight, lift and Y-rotation, amplitude dial) ·
`isometric-block-lettering` (hard-faceted extrusion along a draggable 30° axis, 4–16 layers) ·
`duotone-offset-type` (photograph poured into the letterforms over seven cyan/indigo runs) ·
`flip-card-type-ticker` (five split-flap cells, two-faced cards, auto tick and arrows) ·
`reduced-motion-depth-heading` (depth that survives `prefers-reduced-motion`, with a live toggle).

**03 Photo Depth** — `parallax-photo-stack` (plate, framed print, ridge cutout and floating 3D type on
scroll + pointer) · `cursor-tilt-diorama` (photo, frame, title and badge at four Z heights under a
cursor glare) · `subject-over-headline` (full-width headline with the subject framed in an arch in
front of it, two scroll speeds) · `fog-grain-sandwich` (drifting fog bands, tiled grain and a
near-field ridge, fog dial) · `scroll-zoom-portal` (frame scales with scroll while the picture inside
counter-scales) · `depth-parade-gallery` (five prints on a perspective track, drag / wheel / arrows,
snap).

**04 Cutout Heroes** — `perspective-photo-deck` (four prints stacked in perspective with a floating
circular badge) · `isometric-photo-stack` (three plates on one isometric plane, EXPLODE lifts them) ·
`depth-of-field-scroll` (blurred plate under a sharp masked plate; scroll racks focus, pointer aims
it) · `layered-editorial-cover` (masthead, cover lines, issue block and sticker; click turns the cover
in 3D) · `product-cutout-stage` (a white-background product multiplied onto an ice plinth, drag to
turn) · `split-flap-caption` (a caption board that turns letter by letter against a parallax photo).

## Performance notes

- The previewer keeps at most **five live cards** (three under 760 px) and sweeps on every scroll
  frame, so whatever is in the viewport is mounted first and only off-screen cards give up their slot.
- Every module returns a cleanup that aborts its listeners and cancels its `requestAnimationFrame`
  loop; Replay exercises that path on every card.
- Photography is requested at the size it is drawn (460–1000 px wide) and lazy-loaded, so a phone never
  decodes a 1400 px frame for a 300 px card.
- `prefers-reduced-motion` is honoured in every module; the reduced-motion module demonstrates the
  static-transform approach and reads the live media query.

## Verification

Run with the container's headless Chromium (the harnesses use `SHELL_BIN` when set):

```bash
node verify/verify.mjs        # manifest, boot, per-group mounts, filters, drawer 24×3, copy, 3 viewports
node verify/interactions.mjs  # a targeted interaction for every one of the 24 modules
node verify/snippets.mjs      # all 24 vanilla snippets mount + destroy; all 24 React snippets parse
node verify/tailwind.mjs      # all 24 Tailwind snippets mount with the Play CDN applied
node verify/images.mjs        # every photo URL loads in Chromium with naturalWidth > 0
node verify/live.mjs          # deployed build: gate, boot, served JSON, group mounts, copy, screenshots
node verify/live-shots.mjs    # the two delivery screenshots
```

Results at delivery:

- **58 / 58** layout checks — 24 cards and four groups, every module mounted with a real box and a
  scoped style, all photography decoded, group pills 6 each, search narrowing to one, drawer with
  three full stacks for all 24, clipboard copy, Escape, reduced-motion remount, 0 horizontal overflow
  and 0 console errors at **1440×900**, **390×844** and **844×390**.
- **25 / 25** interaction checks — every module driven and observed.
- **49 / 49** snippet checks — 24 standalone HTML/CSS/JS snippets mounted and destroyed in blank pages
  with no console errors, and 24 React snippets parsed with Babel's JSX preset.
- **24 / 24** Tailwind checks — every Tailwind wrapper carries its module's base rule and mounts with
  the Play CDN applied.
- **30 / 30** photo checks — every Unsplash URL the pack uses loaded in Chromium with a real
  `naturalWidth`.
- **8 / 8** live checks on `https://sgppvx.csb.app/` — gate, boot with 24 cards and four groups, all
  four groups mounting with real boxes, `index.json` and a module JSON served with all three stacks,
  clipboard copy, no pack-owned console errors, and no horizontal overflow at 1440 and 390 px.

Delivery screenshots: `downloads/component-pack-3d-text-parallax-live.png` (hero) and
`downloads/component-pack-3d-text-parallax-modules.png` (group 01 with the first row of live previews).

The build was deployed with CodeSandbox's static Define API (no `package.json`;
`sandbox.config.json` pins `{"template":"static"}`). Sandboxes are create-only, so `sgppvx` is the
only ID to share. `effects-shelf/` was not touched.
