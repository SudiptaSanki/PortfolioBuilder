# Tactile Studio & 7-FX Controls · Component Pack #19

**24 brand-new standalone zero-dependency modules · 72 copy-ready snippets · 4 families of 6.**
Built **2026-12-27** from our 10-Desk Interactive 3D series (#165–#174) and the 7-Effect Real-World Rendering Lab (#175–#176) — every instrument, control, readout and line of copy written fresh for this pack.

| | |
| --- | --- |
| **Pack** | `2026-12-27-tactile-studio-pack-19` (`tactile-studio-pack-19`) |
| **Live preview** | **https://6rnk7t.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/6rnk7t |
| **Source** | `component-packs/2026-12-27-tactile-studio-pack-19/` |
| **Modules** | 24 (`src/modules/*.js`, one JSON per module in `modules/`, full manifest `index.json`) |
| **Stacks per module** | HTML + CSS + Vanilla JS · Tailwind (v3 / v4) · React / JSX |
| **Dependencies** | 0 — no frameworks, no CDNs, no build step, fonts self-hosted as WOFF2 data URIs |
| **Preview palette** | Gunmetal Slate `#12151A` · Ink `#EDF2F4` · Mint-Teal `#2DD4BF` · Studio Brass `#F4A261` |
| **Live screenshots** | `downloads/component-pack-studio-19-live.png`, `downloads/component-pack-studio-19-modules.png` (+ `-family01.png`, `-family03.png`) |
| **Theme** | Tactile studio instruments · analog print, fabric & lab controls · 7-FX rendering inspector · kinetic feedback & micro-physics |

---

## The four families

| # | Family | Slugs |
| --- | --- | --- |
| 01 | **Studio Instruments & Switches** | `safelight-rocker`, `kiln-atmosphere-dial`, `loupe-magnifier-lens`, `wax-seal-stamp`, `ink-drum-toggle-bar`, `kitchen-timer-crown` |
| 02 | **Analog Print, Fabric & Lab Controls** | `specimen-plate-tab`, `fabric-swatch-fan`, `uv-fluorescence-bar`, `escape-wheel-ticker`, `glaze-tile-matrix`, `packing-tag-receipt` |
| 03 | **7-FX Rendering Inspector Controls** | `pbr-foil-tilt-card`, `soft-shadow-elev-slider`, `hdri-dome-compass`, `planar-reflect-curtain`, `volumetric-beam-dimmer`, `lut-grade-preset-strip` |
| 04 | **Kinetic Feedback & Micro-Physics** | `particle-spark-cta`, `spring-drawer-pill`, `stereo-vu-meter-pill`, `card-stack-deck-swap`, `chromatic-focus-ring`, `dither-horizon-divider` |

Every module is a **live, playable interaction** — not a still image and not a hover wallpaper. Every one carries a real state model, pointer/keyboard drag where it makes sense, hover feedback behind `@media (hover: hover)`, a visible `:active` press state, focus-visible rings, 44×44 px touch targets, transitions ≤ 700 ms with ease-out / spring curves, a `prefers-reduced-motion` path (canvas and rAF loops draw one static frame) and a complete `destroy()` cleanup.

---

## Quick start

### 1. Copy one snippet

Open the live preview, press **Code** on any card, pick a stack tab and press **Copy**. Each tab gives a complete drop-in:

```html
<!-- Safelight rocker switch · Studio Instruments & Switches
     Drop-in: one wrapper, the scoped CSS, then the vanilla JS. -->
<div id="fx-safelight-rocker" class="fx-tslr"> … </div>
<style> /* scoped .fx-tslr rules */ </style>
<script>
  (() => {
    const root = document.getElementById('fx-safelight-rocker');
    if (!root) return;
    const destroy = (function setup(root) { /* … */ })(root, {});
    window.fxDestroy = destroy;
  })();
</script>
```

- **Tailwind** tab: utilities carry layout, colour and type; the `<style>` block keeps the keyframes, state hooks and rules utilities cannot express. Tailwind v3 or v4.
- **React / JSX** tab: a zero-dependency functional component (`useEffect` + `useRef`) that runs the same `setup(root)` and returns its cleanup. JSX-safe markup (`className`, `viewBox`, `strokeWidth`, self-closing `<br/>`, no `style` attributes).

### 2. Or mount from the source module

```js
import { mount } from './src/modules/safelight-rocker.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root   — the .fx-root element
// inst.meta   — { slug, name, group, blurb, hint }
// inst.destroy() — removes nodes, styles, listeners, timers and observers
```

```js
import { code } from './src/modules/particle-spark-cta.js';

code.htmlCssJs; // complete HTML + CSS + vanilla JS drop-in
code.tailwind;  // Tailwind build
code.react;     // React / JSX component
code.html; code.css; code.js; // raw parts
```

### 3. Or read the manifest

- `index.json` — 24 entries: `order, id, slug, name, group, summary, hint, module, source, stacks, code{html,css,js,htmlCssJs,tailwind,react}` + `groups[]` + `palette`.
- `modules/{slug}.json` — one standalone record per module: `{ pack, slug, name, group, summary, hint, source, dependencies: 0, stacks: { html_css_js, tailwind, react_jsx } }`.

### 4. Run the dev bench

```bash
export PATH=/workspace/tools/node-v20.18.1-linux-x64/bin:$PATH
# serve the pack folder with any static server, then:
#   /verify/dev.html?slug=<slug>&size=desk|phone|band
#   /verify/dev.html?list=<slug>,<slug>
#   /verify/dev.html            (all 24 on one bench)
```

---

## Design tokens (previewer)

| Token | Value | Use |
| --- | --- | --- |
| `--bg` / `--bg2` | `#12151A` / `#171C22` | Gunmetal Slate ground, section tint |
| `--panel` / `--raise` | `#1A1F26` / `#242C35` | Cards, inputs, raised chips |
| `--text` / `--mute` / `--dim` | `#EDF2F4` / `#A9B4C0` / `#8B98A8` | Ink, secondary, tertiary |
| `--mint` / `--mint-soft` / `--mint-deep` | `#2DD4BF` / `#99F6EA` / `#0F766E` | Primary accent, active pills, focus rings |
| `--brass` / `--brass-soft` / `--brass-deep` | `#F4A261` / `#FBD3A8` / `#B4652E` | Studio brass accent, primary CTA, dial needles |
| `--mono` / `--sans` | `Commit Mono` / `Switzer` (self-hosted WOFF2 data URIs) | Micro labels / display & copy |

Each module is recoloured with its own small in-module palette drawn from the same Gunmetal Slate / Mint-Teal / Studio Brass family plus archival paper (`#E7E5DC`) for the print, specimen, UV and despatch pieces. Module CSS never leaks: every rule is scoped under the module's root class (`fx-tslr`, `fx-tskd`, …).

The previewer hero is a **split instrument bench**: left-aligned masthead, a brass studio dial on the right whose needle and three corner knobs turn with pointer X and scroll, fine blueprint rules, one headline, one sentence, four plain family links.

---

## The 24 modules

### 01 · Studio Instruments & Switches

| # | Module | What it does (and what to play with) | State hooks |
| --- | --- | --- | --- |
| 01 | **Safelight rocker switch** `safelight-rocker` · `fx-tslr` | A heavy darkroom rocker paddle on a 3D hinge (`rotateX(-26deg)` → `rotateX(24deg)` with a spring overshoot). Flipping it drops the stage from cool daylight into a 590 nm red safelight glow — test strip tints, lamp warms, sub-readout changes. | root `data-dark="on\|off"`, `role="switch"` `aria-checked`, `[data-rocker]`, `[data-read]`, `[data-sub]` |
| 02 | **Kiln atmosphere dial** `kiln-atmosphere-dial` · `fx-tskd` | Rotary dial travelling oxidation ↔ reduction (0–100). Drag around the face, arrow keys step 5, Home/End snap, or press **Oxidation / Reduction**. Needle rotates `-120° → +120°`, glaze chip crossfades celadon → tenmoku, chamber glow swaps brass → mint, temperature and glaze name update across five bands. | `role="slider"` `aria-valuenow`, `--ang`, root `data-atmos`, `[data-preset]`, `[data-read]`, `[data-state]`, `[data-deg]` |
| 03 | **Loupe magnifier lens** `loupe-magnifier-lens` · `fx-tsll` | A 2.5× circular loupe over a pressed-leaf plate. The lens is a real window onto a scaled duplicate of the engraving (transform mapped to plate coordinates), so venation, grid and micro labels all sharpen as it passes. Pointer, arrow keys (Shift ×3 steps) and **Centre lens**. | `[data-board]`, `[data-lens]`, `[data-lensinner]` `scale(2.5)`, root `data-x` / `data-y`, `[data-read]`, `[data-reset]` |
| 04 | **Wax seal stamp** `wax-seal-stamp` · `fx-tsws` | Loose-leaf letter and a brass hand stamp. Every press drops the die for 210 ms (`data-press="on"`), warms the wax pool, then springs the stamp back up while the oxblood wax seal crimps in (`is-fresh`), locking to the letter and counting impressions. | root `data-press`, `data-sealed`, `[data-stamp]`, `[data-seal]` `.is-fresh`, `[data-read]` |
| 05 | **Ink drum toggle bar** `ink-drum-toggle-bar` · `fx-tsid` | A risograph drum proof built from three multiply-blended ink passes — Pink, Blue, Yellow — each on a `role="switch"` chip, plus a Drift slider (0–12 px) that registers the passes off-centre. Layers move by `--d × --k` and each toggle jolts the sheet. | root `data-pink/blue/yellow`, `aria-checked`, `[data-slider]` `aria-valuenow`, `--d`, `[data-read]`, `[data-dval]` |
| 06 | **Kitchen timer crown** `kitchen-timer-crown` · `fx-tskt` | Brushed-brass timer with a knurled crown. Drag around the crown, roll the wheel, or arrow-step 0–60 minutes; the knurl turns 6° per minute, the ring depletes in `conic-gradient`, **Start** counts real seconds (200 ms ticks), **Pause** holds, **Reset** returns to 15:00, zero pulses amber. | `role="slider"` `aria-valuenow`, `--rot`, `--frac`, root `data-run`, `data-done`, `[data-go]`, `[data-reset]`, `[data-time]`, `[data-read]` |

### 02 · Analog Print, Fabric & Lab Controls

| # | Module | What it does (and what to play with) | State hooks |
| --- | --- | --- | --- |
| 07 | **Specimen plate tab** `specimen-plate-tab` · `fx-tsst` | Herbarium index with four pressed tab dividers (fern, oak, moth, umbel). Choosing a tab presses it into the stack and crossfades the SVG plate + binomial caption; arrow keys / Home / End walk the tablist with roving tabindex. | `role="tablist"` / `role="tab"` `aria-selected`, `role="tabpanel"` `data-active`, `[data-name]`, `[data-meta]`, `[data-read]` |
| 08 | **Fabric swatch fan** `fabric-swatch-fan` · `fx-tsfa` | Five cloth swatches (CSS-woven tweed, wool, silk, felt, corduroy) pinned on one brass rivet. **Fan out** rotates them around the pivot (−43° … +43°); choosing one lifts it forward (`scale 1.06`) and reports weave and gsm. | root `data-fan`, `data-sel`, `aria-pressed`, `[data-toggle]`, `[data-sw]` `.is-on`, `[data-read]` |
| 09 | **UV fluorescence bar** `uv-fluorescence-bar` · `fx-tsuv` | The same moth specimen printed in two exposures: daylight ink and a 365 nm UV layer (mint, gold, violet with drop-shadow glow). Drag the lamp bar, click the plate or arrow-step the wipe; the UV layer clips with `inset(0 0 0 p%)`. | `role="slider"` `aria-valuenow`, root `data-uv`, `[data-uv]` `clipPath`, `[data-bar]` `left`, `[data-read]` |
| 10 | **Escape wheel ticker** `escape-wheel-ticker` · `fx-tsew` | A watchmaker's escape wheel that snaps 24° per second on a spring (`cubic-bezier(.2,1.7,.35,1)`); the pallet fork rocks left/right, the 60-second scale fills on a linear transition. **Start/Pause**, **Reset**, or tap the wheel to step one tick. | root `data-run`, `data-ticks`, `[data-step]` `--turn`, `--rock`, `[data-go]`, `[data-reset]`, `[data-read]` |
| 11 | **Glaze tile matrix** `glaze-tile-matrix` · `fx-tsgt` | A 4 × 3 tray of fired test tiles with a brass cursor frame that eases between them. Click a tile or navigate the grid with arrow keys (roving tabindex): the cursor slides, the large swatch takes the glaze class, name / oxide formula / cone temperature update. | root `data-sel`, `aria-pressed`, `[data-tile]`, `[data-cursor]` transform, `[data-swatch]`, `[data-name]`, `[data-formula]`, `[data-temp]` |
| 12 | **Packing tag receipt** `packing-tag-receipt` · `fx-tspt` | Perforated despatch slip on a brass clip. **New ref** prints the next of four orders (new ref ID, rows, total); **Mark packed** thumps a rotated double-ring PACKED stamp; **Copy slip** writes the receipt with Clipboard API → textarea fallback, flips to `Copied` for 1.7 s. | root `data-packed`, `[data-ref]`, `[data-rows]`, `[data-total]`, `[data-pack]` `aria-pressed`, `[data-copy]` `.is-copied`, `[data-read]` |

### 03 · 7-FX Rendering Inspector Controls

| # | Module | What it does (and what to play with) | State hooks |
| --- | --- | --- | --- |
| 13 | **PBR foil tilt card** `pbr-foil-tilt-card` · `fx-tspf` | Holographic foil card in CSS 3D. Pointer movement sets `--rx` / `--ry` (±18° / ±24°), drags a radial glare (`--mx/--my`) and slides the conic diffraction hue; three finishes — **Holo, Gold, Silver** — swap the foil stack (pill button, card click, Enter/Space). Leaving resets the tilt. | root `data-finish`, `data-tilt`, scene `--rx/--ry/--mx/--my/--hue`, `[data-finish]`, `[data-card]`, `[data-read]` |
| 14 | **Soft shadow elevation slider** `soft-shadow-elev-slider` · `fx-tsse` | A brass medallion that rises off a slate floor as elevation 0 → 100. Four box-shadow layers are computed live (offsets and blur grow), the floor contact shadow tightens as it lands, and the ledger lists the real pixel values. Drag the slider, drag in the scene, or press **Seat / Lift / Hover**. | `role="slider"` `aria-valuenow`, root `data-v`, `[data-disc]` transform + boxShadow, `[data-contact]`, `[data-l1..l4]`, `[data-preset]`, `[data-read]` |
| 15 | **HDRI dome compass** `hdri-dome-compass` · `fx-tshd` | Top-down studio dome: drag the brass softbox around the compass ring (or click/drag the dial, arrow keys) and a chrome sphere relights live — highlight position `--lx/--ly`, warm rim, floor shadow and softbox glow all follow. **Snap 45°** quantises to eight stops. | `role="slider"` `aria-valuenow`, root `data-ang`, `[data-box]` transform, `[data-ball]` `--lx/--ly`, `[data-shadow]`, `[data-snap]`, `[data-read]` |
| 16 | **Planar reflection curtain** `planar-reflect-curtain` · `fx-tspr` | A bottle on a slate floor with a planar mirror beneath it. One gloss scrubber (0–100) drives reflection opacity, blur, bottle saturation/contrast, sheen and floor pool; a soft curtain of light rides the handle across the scene. Drag the slider, scrub the scene, Home/End. | `role="slider"` `aria-valuenow`, root `data-gloss` + `--g`, `[data-refl]` opacity/filter, `[data-sheen]`, `[data-read]` |
| 17 | **Volumetric beam dimmer** `volumetric-beam-dimmer` · `fx-tsvb` | A dark room, a glowing window slit and a diagonal shaft of dusty light. **Beam** slider sets opacity (`--i`) and floor pool; **Spread** (8–46°) sets the clip-path cone (`--hw`); the colour pill flips tungsten 3200 K ↔ daylight 5600 K; dust motes drift inside the beam. | `role="slider"` ×2, root `data-temp`, `--beam`, `[data-beam]` `--i/--hw`, `[data-val]`, `[data-read]` |
| 18 | **LUT grade preset strip** `lut-grade-preset-strip` · `fx-tslg` | A filmstrip of four cinema looks — Neutral, Teal & Amber, Nordic Mist, Dusk Rose — above a live ridge-road frame. Choosing a preset slides the brass playhead and sets a filter curve + tint layer; **Strength** blends every filter value live between identity and full. | `role="radiogroup"` / `role="radio"` `aria-checked`, root `data-lut`, `data-strength`, `[data-sample]` `filter`, `[data-tint]`, `[data-head]`, `[data-slider]`, `[data-read]` |

### 04 · Kinetic Feedback & Micro-Physics

| # | Module | What it does (and what to play with) | State hooks |
| --- | --- | --- | --- |
| 19 | **Particle spark call to action** `particle-spark-cta` · `fx-tssp` | Brass CTA button that throws a 28-particle canvas burst from its centre on every press — drag, gravity and fading streaks in brass, mint and paper-white. The rAF loop stops as soon as the last spark dies; reduced motion swaps in a ring pulse. | `[data-ignite]`, `[data-canvas]`, root `data-bursts`, `[data-read]`, `[data-ring]` `.is-pulse` |
| 20 | **Spring drawer pill** `spring-drawer-pill` · `fx-tsdr` | Compact pill that springs an FX drawer open on `grid-template-rows: 0fr → 1fr` (starts **closed**). Four `role="switch"` rows — Bloom, Grade, Grain, Vignette — drive a live render tile (orb glow, tint, grain overlay, vignette) and the badge counts what is on. | root `data-open`, `data-bloom/grade/grain/vignette`, `[data-trigger]` `aria-expanded`, `[data-fx]` `aria-checked`, `[data-badge]`, `[data-read]` |
| 21 | **Stereo VU meter pill** `stereo-vu-meter-pill` · `fx-tsvu` | Dual-channel meter: two rows of 16 segments driven by a live signal engine — **Tone, Beat, Noise** — with slow peak-hold dots. Press the meter (or Space) to pause/resume, cycle the source with the pill button; levels print in dB. rAF pauses off-screen; reduced motion renders a static frame. | root `data-run`, `data-mode`, `data-l`, `data-r`, `[data-toggle]` `aria-pressed`, `[data-source]`, `.is-lit`, `.is-peak`, `[data-read]` |
| 22 | **Card stack deck swap** `card-stack-deck-swap` · `fx-tsck` | Three print-proof cards that rearrange between **Stack**, **Fan** and **Focus** using transforms only. Clicking a card in Fan or Stack drops into Focus on that card; arrows step through cards; every move eases on the same spring. | root `data-mode`, `data-active`, `[data-mode]` `aria-pressed`, `[data-card]` `.is-on` `aria-pressed`, `[data-prev]`, `[data-next]`, `[data-read]` |
| 23 | **Chromatic focus ring** `chromatic-focus-ring` · `fx-tscf` | Five-chip settings grid whose focus indicator is one chromatic ring — conic-gradient edge + offset pink and blue ghost rings — that glides between chips for real `:focus-visible` focus. Tab in, arrow around the grid, Enter to select a chip (check mark + note) and blur to hide. | `[data-ring]` `.is-on` transform/size, root `data-focus`, `data-picked`, `[data-chip]` `aria-pressed` `.is-picked`, `[data-read]`, `[data-note]` |
| 24 | **Dither horizon divider** `dither-horizon-divider` · `fx-tsdh` | Canvas section-transition band using an ordered 4 × 4 Bayer dither between two palettes. The horizon drifts gently, tilts toward the pointer (smoothed), and ripples with a slow phase term; press the band or **Shift palette** to cycle Slate → Mint, Brass dusk, Deep teal → Ink. | `[data-canvas]`, root `data-pal`, `data-tilt`, `[data-pal]`, `[data-read]` |

---

## Craft rules baked into every module

- **Real interaction, not a still** — 24/24 modules carry a state model, a pointer or keyboard path, and a state assertion in `verify/interact.mjs` (**130 checks**).
- **Hover only on hover-capable pointers** — every `:hover` block sits inside `@media (hover: hover)`.
- **Tactile press feedback** — every button/control has a visible `:active` state and/or a JS press response; no dead-static controls.
- **Timing** — ease-out / spring curves only (`cubic-bezier(0.2, 1.45, 0.4, 1)` and friends); no `ease-in`; no `scale(0)` opens; state transitions ≤ 700 ms.
- **Touch targets** — every interactive control ≥ 44×44 px; `-webkit-tap-highlight-color: transparent` + `touch-action: manipulation`.
- **Focus visible** — `:focus-visible` ring (mint `#2DD4BF`, 2 px, offset) on every control; the chromatic ring only shows for `:focus-visible`.
- **Scroll containment** — `overscroll-behavior: contain` on the previewer drawer.
- **Radical restraint** — the previewer hero is one wordmark, one headline, one sentence, four plain family links, one dial; every micro-readout inside a module reports real state (angle, %, level in dB, selected name).
- **Reduced motion** — every animation, transition and canvas/rAF loop has a `prefers-reduced-motion: reduce` path; canvas modules paint one static frame.
- **Cleanup** — every `setup(root)` returns a cleanup that removes listeners, timers, rAF, observers and pointer capture; `destroy()` removes DOM + `<style>`.
- **Tabular numerals** — all counters, angles, temperatures, prices and dB values use `font-variant-numeric: tabular-nums`.
- **Zero CLS** — previewer hero reveals after `document.fonts.ready` (`.fonts-ready`), cards reserve a fixed skeleton height, module roots fill a fixed 420 px (desktop) / 392 px (mobile) stage.

---

## Zero overlap with Packs #1–#18 and Effects Shelf

Checked against every existing `component-packs/*/index.json` (18 packs, 445 modules) before naming:

- **No slug repeats** any earlier pack — the 24 slugs above appear only in Pack 19.
- **No interaction repeats**: earlier packs include `stamp-seal-confirm` (a rubber stamp on a receipt), `magnetic-brass-dial`, `radial-gauge-dial`, `vinyl-turntable-dial`, `cosign-wax-seal`, `wax-seal-greeting-card`, `fisheye-lens-card`, `perspective-loupe-card`, `holographic-foil-card`, `chrome-tilt-frame`, `light-cathedral-beams`, `rotating-beam-spotlight-wipe`, `winamp-eq-meter`, `segmented-meter-bar`, `sparkler-trail-pointer`, `line-fan-deck`-style swatch fans, `dual-theme-ripple-toggle`. Pack 19's 24 mechanics are new: a 3D darkroom rocker, an oxidation ↔ reduction rotary kiln dial, a true 2.5× coordinate-mapped optical loupe, a press-release wax crimp stamp, a three-ink riso toggle + drift registration, a knurled crown timer, a pressed herbarium tab index, a rivet-pinned cloth swatch fan, a daylight ↔ UV wipe, a 1 Hz escape-wheel escapement, a 4 × 3 glaze tile tray with a sliding brass cursor, a perforated slip with live ref + PACKED stamp + copy, a pointer-tilted conic foil card with three finishes, a four-layer computed soft-shadow elevation control, an orbiting HDRI softbox dome compass, a gloss scrubber driving a planar reflection, a beam dimmer with spread + colour temperature, a four-look LUT filmstrip with live strength, a canvas spark-burst CTA, a closed-by-default FX drawer pill with a live render tile, a three-source stereo VU pill with peak hold, a transforms-only Stack/Fan/Focus card deck, a chromatic ring that follows real `:focus-visible`, and a Bayer 4 × 4 dither horizon band.
- **Palette is fresh**: Gunmetal Slate `#12151A` + Mint-Teal `#2DD4BF` + Studio Brass `#F4A261` — distinct from Pack 18's `#0C0F14` + `#F59E0B` + `#7DD3FC`, Pack 17's `#08090C` + violet/lime, and every earlier index palette.
- **Files never touched**: `effects-shelf/` (frozen at 7,357), Packs #1–#18, and `scheduled-actions/.../notes.md` were read only for collision checks and left unchanged. No `.zip` was created.

---

## Verification (2026-12-27)

All checks were run with the workspace Node 20 and headless Chromium (Puppeteer headless-shell with desktop hover media emulation), locally and against the live `csb.app` deployment.

| Pass | Command | Result |
| --- | --- | --- |
| Static manifest + boot + mounts + filters + search + 24×3 drawer + copy + reduced-motion + 3 viewports (overflow, CLS) | `node verify/verify.mjs` | **67 / 67 pass** |
| Per-module interactions (clicks, keys, drags, wheel, timers, focus, clipboard, canvas paint & clear) | `node verify/interact.mjs` | **130 / 130 pass** |
| Hover-Delta pixel diff (rest vs hover vs Tab-focus, PIL diff ≥ 0.08 %) | `node verify/hover-delta.mjs` | **24 / 24 pass** |
| Standalone snippet mount + destroy + React JSX parse (Babel) | `node verify/snippets.mjs` | **49 / 49 pass** (24 mount/destroy + 1 babel + 24 React parse) |
| Tailwind stack mount with Tailwind 3.4.16 | `node verify/tailwind.mjs` | **24 / 24 pass** |
| Live deployment: boot, 0 errors, 0px overflow, 24×3 stacks, copy, search, filters at 1440×900 / 390×844 / 844×390 | `node verify/live-full.mjs https://6rnk7t.csb.app/` | **38 / 38 pass** |

Live state after the final pass: 24 cards, 4 groups, 0 console/page errors, `document.scrollWidth === 1440` on desktop, drawer `Escape` closes, copy writes to clipboard, reduced-motion remount OK, `0px` horizontal overflow at 1440×900, 390×844 and 844×390, CLS `< 0.02` at all three viewports.

### Screenshots (live, host chrome scrubbed)

- `downloads/component-pack-studio-19-live.png` — 1440×836 live hero (split instrument bench, brass studio dial, blueprint rules)
- `downloads/component-pack-studio-19-modules.png` — stacked live grids of Family 01 (Studio Instruments & Switches) and Family 03 (7-FX Rendering Inspector Controls), 1440×1762
- `downloads/component-pack-studio-19-family01.png`, `downloads/component-pack-studio-19-family03.png` — individual clips

---

## Files

```
2026-12-27-tactile-studio-pack-19/
├── index.html                 previewer (split instrument hero, filters, 24-card grid, API notes, drawer)
├── styles.css                 Gunmetal Slate / Mint-Teal / Studio Brass previewer theme
├── app.js                     card builder, lazy mount lifecycle, filters, search, code drawer, hero dial controller
├── index.json                 24-module manifest (code for all 3 stacks inline)
├── sandbox.config.json        {"template":"static"}
├── styles/fonts.css           self-hosted Switzer + Commit Mono (WOFF2 data URIs)
├── src/
│   ├── _kit.js                shared mount / define / code builder (htmlToJsx, template guards)
│   ├── registry.js            imports + groups
│   └── modules/*.js           24 modules (meta, html, css, twHtml, twCss, setup, component)
├── modules/{slug}.json        24 standalone module records
├── build/build-index.mjs      manifest builder (node --experimental-default-type=module build/build-index.mjs)
├── verify/                    verify.mjs · interact.mjs · hover-delta.mjs · snippets.mjs · tailwind.mjs
│                              live-full.mjs · live-shots.mjs · local-shots.mjs · deploy.mjs · dev.html · launch.mjs
└── README.md                  this file
```

---

## Search keywords, aliases & common misspellings

**Pack level:** Tactile Studio pack 19 · 7-FX Controls · component pack 19 · pack #19 · `tactile-studio-pack-19` · `2026-12-27-tactile-studio-pack-19` · 24 zero-dependency UI modules · 72 snippets · HTML CSS JS Tailwind React JSX · studio instruments UI · analog print UI · fabric swatch UI · lab control UI · 7-effect rendering inspector UI · kinetic feedback UI · micro-physics UI · 10-Desk inspired · 7-FX rendering lab inspired · Gunmetal Slate Mint-Teal Studio Brass · `#12151A` `#2DD4BF` `#F4A261`.

**Misspellings / typos:** tactile studo pack 19 · tatile studio · tactil studio · unslopped pack 19 · unslopme pack 19 · compnent pack 19 · componet pack · compoent pack 19 · safelight rockr · safe light switch · darkroom switch · kiln dial · kiln atmospere · oxidaton reduction dial · loupe magnifyer · magnifyer lens · magnifing glass · wax seal stamp button · embossed seal · wax stamper · ink toggle · riso toggles · risograph toggle · registration drift · kitchen timer · timer crown · countdown dial · egg timer · specimen tab · herbarium tabs · plant plate tabs · fabric swatch fan · cloth swatch deck · material swatch fan · UV bar · uv fluoresence · blacklight reveal · glow reveal slider · escape wheel · escapement ticker · watch ticker · seconds indicator · glaze tiles · ceramic tile selector · pottery glaze picker · test tile matrix · packing slip · receipt card · despatch tag · order slip · pbr foil card · holo foil tilt · holographic card tilt · foil glare card · soft shadow slider · elevation shadow control · shadow spread slider · hdri dome · softbox compass · studio light angle · reflection scrubber · glossy reflection slider · matte gloss compare · volumetric beam · god ray dimmer · light shaft control · beam spread · color temperature toggle · lut presets · color grade presets · film look switcher · cinema grade strip · spark button · particle cta · confetti button · canvas sparks · fx drawer pill · effects drawer · collapsible fx pill · vu meter pill · stereo meter · audio level meter · peak hold meter · card stack · deck swap · stacked fan focus cards · focus ring · chromatic focus · keyboard focus indicator · dither divider · bayer dither · dithered horizon · dithered section band.

**Module aliases:**
- *safelight-rocker* — darkroom safelight switch, photo lab red light toggle, rocker switch 3D, heavy paddle switch, daylight darkroom toggle.
- *kiln-atmosphere-dial* — oxidation reduction knob, pottery kiln dial, celadon tenmoku dial, glaze atmosphere slider, rotary atmosphere control.
- *loupe-magnifier-lens* — magnifying glass UI, draggable loupe, 2.5x zoom lens, notebook loupe, brass loupe overlay.
- *wax-seal-stamp* — wax stamp button, letter seal press, embossed seal confirmation, wax crimp stamp.
- *ink-drum-toggle-bar* — riso ink switches, CMYK mini toggles, spot colour layer switch, print registration slider.
- *kitchen-timer-crown* — rotary timer, brass timer bezel, twist timer, minute crown.
- *specimen-plate-tab* — herbarium index tabs, botanical plate switcher, filing tabs panel.
- *fabric-swatch-fan* — material sample fan, swatch book deck, colour swatch fan, textile samples.
- *uv-fluorescence-bar* — uv wipe slider, ultraviolet reveal, glow slider, before after lamp bar.
- *escape-wheel-ticker* — mechanical seconds ticker, escapement animation, clock tick progress.
- *glaze-tile-matrix* — tile picker grid, ceramic swatch selection, glaze matrix.
- *packing-tag-receipt* — order receipt card, despatch slip, perforated order tag, packed stamp.
- *pbr-foil-tilt-card* — holographic tilt card, iridescent card, 3D tilt foil, sheen card.
- *soft-shadow-elev-slider* — shadow elevation control, material elevation, depth shadow slider.
- *hdri-dome-compass* — light direction picker, softbox angle dial, environment light compass.
- *planar-reflect-curtain* — gloss reflection slider, mirror reflection scrubber, glossy matte slider.
- *volumetric-beam-dimmer* — god rays control, light cone slider, spotlight beam dimmer.
- *lut-grade-preset-strip* — colour grading presets, film LUT switcher, look book strip.
- *particle-spark-cta* — spark burst button, click confetti canvas, particle button.
- *spring-drawer-pill* — fx toggle drawer, collapsible effects pill, render settings pill.
- *stereo-vu-meter-pill* — vu meter widget, level meter pills, L/R meter.
- *card-stack-deck-swap* — stack fan focus switcher, card deck layout toggle.
- *chromatic-focus-ring* — focus indicator ring, keyboard ring cursor, tab ring.
- *dither-horizon-divider* — baer dither divider, bayer band, dithered gradient section.
