# Loader Bench · Component Pack #20 · Loaders & Progress Indicators

**20 zero-dependency loaders and progress readouts · 60 copy-ready snippets · 4 families of 5 · 20 real-world pairings · live 0–100% scrubbers.**

A standalone, zero-dependency, multi-stack component pack of loading states for Muse's production website: every-day spinners and pulses, surface skeletons and fluid shapes, kinetic geometry and trails, plus precision readouts and determinate progress. Every module is scoped to one root class, ships as **HTML + CSS + JS**, **Tailwind** and **React / JSX**, respects `prefers-reduced-motion`, and is driven by a shared production bench with **Pause / Resume**, **Speed** (0.5× / 1× / 2×), **Size** (SM / MD / LG), a `/` quick search, family tabs, a 20-row Real-World Pairing Guide and a code drawer with **Best for**, **Pairing**, **ARIA**, **Keyboard** and **Recipe** notes.

| | |
| --- | --- |
| **Pack** | `2026-12-27-loaders-progress-pack-20/` (`loaders-progress-pack-20`, version `1.0.0`) |
| **Live preview** | **https://m6m4vh.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/m6m4vh |
| **Sandbox ID** | `m6m4vh` (deployed 2026-12-27, 48 files, ~1409 KB) |
| **Source** | `component-packs/2026-12-27-loaders-progress-pack-20/` (no `.zip`) |
| **Modules** | 20 (`src/modules/*.js`, one JSON record per module in `modules/`, full manifest `index.json`) |
| **Stacks per module** | HTML + CSS + Vanilla JS · Tailwind (v3 / v4) · React / JSX → 60 snippets |
| **Dependencies** | 0 — plain DOM APIs, no frameworks, no CDNs, no build step, fonts self-hosted as WOFF2 data URIs |
| **Audio** | None — zero `AudioContext`, no `<audio>`, no oscillators, no media calls in any of the 60 snippets |
| **Size** | Median **3.2 KB** per HTML + CSS + JS snippet, unminified · **70 KB** for all 20 |
| **Palette** | Base `#0F1216` · cards `#161B22` · hairline border `#262E3A` · accent Electric Cyan `#22D3EE` · secondary Mint Emerald `#34D399` · amber `#F59E0B` (Battery low state only) · text `#E6EDF3` / `#94A3B8` |
| **Live screenshots** | `downloads/component-pack-loaders-20-live.png` · `downloads/component-pack-loaders-20-grid.png` · `downloads/component-pack-loaders-20-drawer.png` · `downloads/component-pack-loaders-20-mobile.png` |

---

## The four families (5 modules each)

| # | Family | Bench tab | Slugs |
| --- | --- | --- | --- |
| 01 | **Core Spinners & Pulses** | Core | `bouncing-ball`, `spinner-arc`, `bouncing-dots`, `pulse-rings`, `indeterminate-bar` |
| 02 | **Surfaces, Shapes & Fluid** | Surfaces | `skeleton-shimmer`, `orbit`, `equalizer-bars`, `square-morph`, `liquid-fill` |
| 03 | **Grids, Trails & Kinetic Geometry** | Kinetic | `dot-grid-wave`, `infinity-trail`, `flipping-square`, `gradient-ring`, `typing-dots` |
| 04 | **Precision Readouts & Determinate Progress** | Progress | `spoke-spinner`, `percent-bar`, `chasing-squares`, `text-shimmer`, `battery-charge` |

### What is on the bench

- **Header bar** — brand, section links (Quick start · Pairing guide · Modules · Integration), pack meta and a scroll-progress hairline.
- **Bench hero** — headline, lede, four jump-to-family links, a facts strip (modules, dependencies, snippets, median size, bench controls, palette swatches) and a compact **4-step Quick Start** panel for HTML + CSS + JS, Tailwind and React / JSX.
- **Sticky bench controls** — family tabs (`All`, `Core`, `Surfaces`, `Kinetic`, `Progress`), the `/` quick search (searches name, slug, family, description, use case, pairing, hint, ARIA notes), a global **Pause / Resume** toggle, **Speed** (`0.5× / 1× / 2×`) and **Size** (`SM / MD / LG`) selectors, plus the `Showing 20 / 20` counter.
- **Live scrubbers inside determinate cards** — **Liquid Fill**, **Percent Bar** and **Battery Charge** carry a labelled `<input type="range">` so you can drag 0% → 100% and watch the visual, the readout and the ARIA value update together.
- **Real-World Pairing Guide** — a 20-row table (`Loader → Best use case → Timing / ARIA → Open code`); pressing any row opens that module's code drawer.
- **Module grid** — four family sections with five cards each; every card has a live stage, **Best for** line, a sentence-case *Try:* hint, **Reset**, **Copy code** and **Code** buttons.
- **Code drawer** — three tabs (`HTML + CSS + JS`, `Tailwind`, `React / JSX`), metadata rows for **Best for**, **Pairing**, **ARIA**, **Keyboard** and **Recipe**, and a real **Copy** button with `Copied` feedback.
- **Integration contract** — mount-from-source, copy-a-stack and the manifest shape.

---

## Quick start — drop any module into HTML, Tailwind or React

```html
<!-- 1 · HTML + CSS + JS: paste the wrapper, scoped <style>, and <script> -->
<div id="fx-percent-bar" class="fx-pbar"> … </div>
<style>/* scoped .fx-pbar rules — no globals, no resets */</style>
<script>
  (() => {
    const root = document.getElementById('fx-percent-bar');
    if (!root) return;
    const destroy = (function setup(root) { /* live state machine */ })(root, {});
    window.fxDestroy = destroy;   // call before removing the node
  })();
</script>
```

- **HTML + CSS + JS tab** — one wrapper div, one scoped `<style>` block, one IIFE. One instance per id; rename `fx-<slug>` for a second copy. Call `destroy()` before removing the node.
- **Tailwind tab** — Tailwind v3 / v4 utilities carry layout and colour; the short `<style>` block keeps keyframes, gradients, state hooks and pseudo-elements the utilities cannot express. The base rule sizes the mount point.
- **React / JSX tab** — a zero-dependency functional component (`useEffect` + `useRef`) that runs the same `setup(root)` and returns its cleanup on unmount. JSX-safe markup (`className`, `viewBox`, `preserveAspectRatio`, self-closing `<input />`, no `style` attributes).

### Or mount from the source module

```js
import { mount } from './src/modules/bouncing-ball.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root   — the .fx-root element
// inst.meta   — { slug, name, family, use, pairing, blurb, hint, keyboard, recipe, aria }
// inst.destroy() — removes nodes, styles and listeners
```

```js
import { code } from './src/modules/percent-bar.js';

code.htmlCssJs; // complete HTML + CSS + vanilla JS drop-in
code.tailwind;  // Tailwind build
code.react;     // React / JSX component
code.html; code.css; code.js; // raw parts
```

### Drive any module from the shared bench custom properties

```css
:root {
  --fx-dur: 1;    /* animation clock multiplier: 0.5 for 2× speed, 2 for 0.5× speed */
  --fx-scale: 1;  /* figure scale: 0.8 (SM), 1 (MD), 1.18 (LG) */
}
```

Every module's animations are written as `calc(<base>s * var(--fx-dur, 1))` and every figure is centred with `translate(-50%, -50%) scale(var(--fx-scale, 1))`, so a host page can pause, speed up or resize all instances from the root without touching a module. Pausing is one CSS rule: `html[data-fx-paused="true"] .fx-root *, html[data-fx-paused="true"] .fx-root *::before { animation-play-state: paused !important; }`.

### Or read the manifest

- `index.json` — `pack`, `title`, `version` (`1.0.0`), `built`, `count` (20), `families[]` (and `groups[]` alias), `stacks`, `dependencies` (0), `audio` (false), `palette`, `medianHtmlCssJsChars`, `components[]`. Every component carries `order, id, slug, name, family, familyId, familyShort, description, use, pairing, aria, summary, hint, keyboard, recipe, sizeBytes, snippetBytes{html,tailwind,react}, module, source, stacks, snippets{html,tailwind,react}, code{html,css,js,htmlCssJs,tailwind,react}`.
- `modules/{slug}.json` — 20 standalone records: `pack`, `slug`, `name`, `family`, `description`, `use`, `pairing`, `aria`, `sizeBytes`, `snippetBytes`, `hint`, `keyboard`, `recipe`, `source`, `dependencies`, `snippets{html,tailwind,react}`, `stacks{html_css_js,tailwind,react_jsx}`.

### Dev bench & rebuild steps

```text
# serve the pack folder with any static server, then:
#   /verify/dev.html?slug=<slug>&size=desk|phone|band
#   /verify/dev.html?list=<slug>,<slug>
#   /verify/dev.html            (all 20 on one bench)
```

```bash
node --experimental-default-type=module build/build-index.mjs   # index.json + modules/*.json
node --experimental-default-type=module build/build-page.mjs    # index.html (static pairing guide + skeleton)
node --experimental-default-type=module build/build-readme.mjs  # this README
```

---

## Accessibility, ARIA & motion guarantees

- **Roles** — every indeterminate loader exposes `role="status"` + `aria-label` on its figure; the three determinate modules expose `role="progressbar"` with `aria-valuemin="0"`, `aria-valuemax="100"`, live `aria-valuenow` and `aria-valuetext` ("64 percent", "100 percent, fully charged").
- **Live readouts** — Percent Bar, Liquid Fill, Battery Charge and the card toast are `aria-live="polite"`; decorative shapes are `aria-hidden="true"`.
- **Sliders** — the three scrubbers are real `<input type="range" min="0" max="100" step="1">` controls inside a wrapping `<label>`, with `aria-label`, Arrow-key stepping, Home / End bounds and a 2px `#22D3EE` `:focus-visible` ring.
- **Reduced motion** — every module has its own `@media (prefers-reduced-motion: reduce)` block: animations resolve to `none` and each loader holds a readable static pose (the ball parks on the floor, the spinner arc freezes at 152/339, the comet sits at the path start, the percent bar drops its sheen, the shimmer headline becomes flat text). Measured 0% pixel delta over 380 ms on all sampled stages with reduced motion emulated (local and live).
- **Motion** — animations run on GPU-composited `transform` / `opacity`, plus `stroke-dashoffset` (Spinner Arc), `stroke-dasharray`, `offset-distance` (Infinity Trail), `filter: brightness` (Flipping Square) and `background-position` on a 12px fill (Percent Bar).
- **Size** — median **3.2 KB** per HTML + CSS + JS snippet, unminified; **70 KB** for all 20.
- **Zero external runtime requests** — fonts are self-hosted WOFF2 data URIs (`styles/fonts.css`); scripts are local ES modules; no CDN, no image fetches.

---

## Real-world pairing guide (20 rows)

| # | Loader → use | Timing / ARIA | Where it earns its place |
| --- | --- | --- | --- |
| 01 | **Bouncing ball** → **Pull-to-refresh & sync status** | watch the squash frame on landing · `role="status"` | Sits under a pull-to-refresh gesture or inside a "Syncing…" card while the next page of items loads. |
| 02 | **Spinner arc** → **Inline button & panel loading spinner** | dash length breathes every 1.5s · `role="status"` | The default spinner for a form submit button, a panel refresh or a route transition where space is tight. |
| 03 | **Bouncing dots** → **Chat reply & small inline wait** | staggered wave across three dots · `role="status"` | Anywhere a short inline wait needs to feel alive — message threads, autosave chips, upload rows. |
| 04 | **Pulse rings** → **Live status & location ping** | rings leave the core every 0.8s · `role="status"` | Marks a live connection, an active stream or a "searching nearby" state where the centre should feel like a source. |
| 05 | **Indeterminate bar** → **Top-of-page route & data loading bar** | lead bar chased by a soft tail · `role="status"` | A slick top loading bar under the header while the next route, table page or dashboard chunk resolves. |
| 06 | **Skeleton shimmer** → **Content card placeholder while data loads** | diagonal sheen sweeps the card every 1.9s · `role="status"` | Card feeds, article lists and profile headers: hold the layout with real proportions while the first request returns. |
| 07 | **Orbit** → **AI & background-task thinking state** | two orbits, opposite directions · `role="status"` | An assistant or background job that is "thinking": a dashboard tile, an AI panel header or an upload monitor. |
| 08 | **Equalizer bars** → **Processing & rendering activity indicator** | staggered heights, five bars · `role="status"` | Video timeline rendering, 3D baking, AI generation steps, or any job where "working through it" should read as an ongoing process. |
| 09 | **Square morph** → **Saving & syncing state tile** | holds at square, diamond, circle · `role="status"` | A compact tile or toast icon for saving, syncing or generating — where a single confident shape beats a row of dots. |
| 10 | **Liquid fill gauge** → **Storage & capacity meter with live scrubber** | drag the fill-level slider 0–100% · `role="progressbar"` | Storage quota, tank level, battery-like tanks or a campaign goal — drag the scrubber to see every level from empty to full in motion. |
| 11 | **Dot grid wave** → **Workspace & multi-step bootstrap loader** | diagonal wave corner to corner · `role="status"` | Booting a workspace, scanning a grid of items or preparing several panels at once — the wave reads as many things starting together. |
| 12 | **Infinity trail** → **Long-running sync & continuous-transfer loader** | comet + eight-dot tail on a figure-eight · `role="status"` | A sync, backup or upload that genuinely loops — continuous transfer, polling or streaming where a finite bar would be dishonest. |
| 13 | **Flipping square** → **Upload & file-processing tile** | holds on each face as it tumbles · `role="status"` | A file or media tile while it uploads or processes — the flip gives one object a clear beginning and end per step. |
| 14 | **Gradient ring** → **Dashboard & analytics loading card** | conic gradient with a glowing tip cap · `role="status"` | Card-level or chart-level loading on dashboards and analytics views where the spinner is the accent colour of the product. |
| 15 | **Typing dots** → **Chat & messaging reply indicator** | dots rise in 0.16s steps · `role="status"` | The "someone is typing" bubble under a message thread, or an assistant response that is still composing. |
| 16 | **Spoke spinner** → **Compact inline spinner for lists & rows** | twelve spokes, one bright step chasing · `role="status"` | Tight list rows, table cells and inline chips where a 120px radial spinner reads instantly at a glance. |
| 17 | **Percent bar** → **File upload & export progress with live value** | drag the scrubber 0–100% — 100% completes it · `role="progressbar"` | Uploads, exports and multi-step tasks with a known total — drag the scrubber from 0% to 100% to preview every state including complete. |
| 18 | **Chasing squares** → **Media transcoding & queue activity** | clockwise lap around eight cells · `role="status"` | A queue or transcoder working through several items — one square per corner cell reads as a set of tasks in sequence. |
| 19 | **Text shimmer** → **Inline loading headline & status label** | sheen sweeps across the headline · `role="status"` | Empty states, dashboard shells and onboarding screens where the first headline should read as loading instead of flashing a blank page. |
| 20 | **Battery charge** → **Device battery & charging widget with live scrubber** | drag the charge slider — amber under 25%, mint from 70% · `role="progressbar"` | A device, robot or vehicle charge widget: drag the charge-level slider from 0% to 100% and watch the segments rise through amber, cyan and mint. |

---

## ARIA & keyboard contract (all 20)

| Module | Accessible roles & notes | Keyboard / bench behaviour |
| --- | --- | --- |
| `bouncing-ball` | role="status" + aria-label="Loading" on the figure; inner shapes are aria-hidden="true"; reduced motion parks the ball on the floor. | No focusable controls — decorative status. Exposes role="status" with aria-label "Loading"; pauses with the bench Pause control. |
| `spinner-arc` | role="status" + aria-label="Loading" on the figure; the SVG is aria-hidden="true"; reduced motion freezes a readable quarter-arc. | No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control. |
| `bouncing-dots` | role="status" + aria-label="Loading" on the figure; the dots are aria-hidden="true"; reduced motion lifts the middle dot into a static pose. | No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control. |
| `pulse-rings` | role="status" + aria-label="Loading" on the figure; rings and core are aria-hidden="true"; reduced motion shows three frozen faint rings. | No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control. |
| `indeterminate-bar` | role="status" + aria-label="Loading" on the figure; the track is aria-hidden="true"; reduced motion parks both bars as a static two-tone fill. | No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control. |
| `skeleton-shimmer` | role="status" + aria-label="Loading content" on the figure; the skeleton blocks are aria-hidden="true"; reduced motion removes both sheen and breathe. | No focusable controls — decorative status. role="status" with aria-label "Loading content"; pauses with the bench Pause control. |
| `orbit` | role="status" + aria-label="Loading" on the figure; orbit paths and satellites are aria-hidden="true"; reduced motion stops both orbits at their start angles. | No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control. |
| `equalizer-bars` | role="status" + aria-label="Processing" on the figure; bars are aria-hidden="true"; reduced motion leaves five fixed, staggered bars. | No focusable controls — decorative status. role="status" with aria-label "Processing"; pauses with the bench Pause control. |
| `square-morph` | role="status" + aria-label="Syncing" on the figure; the shape is aria-hidden="true"; reduced motion rests on the square. | No focusable controls — decorative status. role="status" with aria-label "Syncing"; pauses with the bench Pause control. |
| `liquid-fill` | role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow + aria-valuetext "42 percent" on the vessel, aria-live="polite" percent readout, labelled range slider. | Tab to the slider; Arrow keys step 1%, Home / End jump to 0% and 100%. The vessel exposes role="progressbar" and aria-valuenow; the visible readout is aria-live="polite". |
| `dot-grid-wave` | role="status" + aria-label="Loading" on the figure; the grid is aria-hidden="true"; reduced motion shows a calm, evenly lit matrix. | No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control. |
| `infinity-trail` | role="status" + aria-label="Syncing" on the figure; the track and trail are aria-hidden="true"; reduced motion leaves one glowing dot at the start of the path. | No focusable controls — decorative status. role="status" with aria-label "Syncing"; pauses with the bench Pause control. |
| `flipping-square` | role="status" + aria-label="Processing" on the figure; the scene is aria-hidden="true"; reduced motion rests the tile flat on its front. | No focusable controls — decorative status. role="status" with aria-label "Processing"; pauses with the bench Pause control. |
| `gradient-ring` | role="status" + aria-label="Loading" on the figure; the ring is aria-hidden="true"; reduced motion freezes the gradient ring mid-sweep. | No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control. |
| `typing-dots` | role="status" + aria-label="Typing" on the figure; the bubble is aria-hidden="true"; reduced motion holds the brightest dot lit. | No focusable controls — decorative status. role="status" with aria-label "Typing"; pauses with the bench Pause control. |
| `spoke-spinner` | role="status" + aria-label="Loading" on the figure; the spokes are aria-hidden="true"; reduced motion lights the top two spokes in a fixed fade. | No focusable controls — decorative status. role="status" with aria-label "Loading"; pauses with the bench Pause control. |
| `percent-bar` | role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow + aria-valuetext on the track, aria-live="polite" percentage readout, labelled range slider; root[data-complete="on|off"]. | Tab to the slider; Arrow keys step 1%, Home / End jump to 0% and 100%. The track exposes role="progressbar" with aria-valuenow / aria-valuetext; the readout is aria-live="polite". |
| `chasing-squares` | role="status" + aria-label="Processing" on the figure; the grid is aria-hidden="true"; reduced motion keeps all eight squares evenly dim with the track cell visible. | No focusable controls — decorative status. role="status" with aria-label "Processing"; pauses with the bench Pause control. |
| `text-shimmer` | role="status" + aria-label="Loading workspace" on the figure; reduced motion removes the sheen and renders the headline in flat #C6D3E1. | No focusable controls — decorative status. role="status" with aria-label "Loading workspace"; pauses with the bench Pause control. |
| `battery-charge` | role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow + aria-valuetext on the shell, aria-live="polite" percent readout, labelled range slider; root[data-level="low|mid|full"] and root[data-full="on|off"]. | Tab to the slider; Arrow keys step 1%, Home / End jump to 0% and 100%. The shell exposes role="progressbar" with aria-valuenow / aria-valuetext; the percent readout is aria-live="polite". |

---

## Integration recipes (all 20)

- **`bouncing-ball`** — Retune weight via the 1.05s duration and the translateY(-148px) apex in the keyframes; recolour the ball through its radial-gradient stops.
- **`spinner-arc`** — Change the stroke width (8) and radius (54) together on both circles; the dash keyframes scale with the 339-unit circumference.
- **`bouncing-dots`** — Change dot size on .fx-bdots i (18px) and the hop apex translateY(-26px) in fx-bdots-hop; delays live on nth-child(2) and nth-child(3).
- **`pulse-rings`** — Change the cycle on the ring animation-duration (2.4s) and the delays follow in thirds; ring colours sit on nth-child(2) and nth-child(3).
- **`indeterminate-bar`** — The lead is a 46% bar travelling -100% to 117.4% of its own width (fully out at both ends); the 32% tail runs a slower 1.8s weave from -100% to 212.5% — keep those ratios if you resize either bar.
- **`skeleton-shimmer`** — Swap the block widths and heights on the .fx-skels__line modifiers to mirror your real card; the sheen layer is the card ::after gradient.
- **`orbit`** — Change ellipse width and height on .fx-orbit__p2 (196 × 78) and its start angle in fx-orbit-spin2 to retune the tilt.
- **`equalizer-bars`** — Bars are flex children of equal width (22px); tune each bar’s speed and offset through the nth-child duration and delay pair in the CSS.
- **`square-morph`** — All three states live in fx-sqmorph keyframes: border-radius (12px → 50%), rotation (0 → 180deg) and scale (1 → .94 → .82). The gradient is centre-symmetric so the loop is seamless.
- **`liquid-fill`** — Set the level from your own data with root.style.setProperty("--level", v + "%") and call the same paint logic; the wave speed lives on fx-liquid-wave (2.4s) and fx-liquid-wave-b (3.2s).
- **`dot-grid-wave`** — Each dot’s delay is set per nth-child group in 0.095s diagonal steps; change the grid to 3 × 3 by removing the last row and column of markup and selectors.
- **`infinity-trail`** — The path is the single d value shared by the track SVG and the CSS offset-path; reshape the d once in both places and the comet follows. Trail spacing is the -0.06s delay step.
- **`flipping-square`** — The stage sets perspective: 700px; the four holds and turns live in fx-flipsq-tumble keyframes — adjust the 18/32/46/60/74/88% stops to change dwell time.
- **`gradient-ring`** — Ring thickness is the 10px difference in the radial-gradient mask; the gradient stops and the tip dot (left: 52.6px, top: 1px) are authored for the 156px spin box.
- **`typing-dots`** — Dot rise is translateY(-9px) inside fx-typing-hop; stagger delays live on nth-child(2) and nth-child(3); the bubble shell and tail are pure CSS.
- **`spoke-spinner`** — Rotation comes from --r (0–11) times 30deg in rotate(calc(var(--r) * 30deg)); the stagger is one twelfth of the 1.05s duration per spoke.
- **`percent-bar`** — Drive it from your own job: set the range input value and dispatch "input", or call root.style.setProperty("--p", v + "%") plus the ARIA updates; the complete state is root[data-complete="on"].
- **`chasing-squares`** — Delay per square is one eighth of the 1.6s lap, set per nth-child; grid-area values on the first eight children map DOM order to clockwise positions.
- **`text-shimmer`** — Replace the headline text and tune the gradient stops (background-size 240%) plus the 2.1s sweep; the subline is plain secondary text you can swap per screen.
- **`battery-charge`** — Drive it from your own sensor: set the range input value and dispatch "input", or set root[data-level="low|mid|full"] and root[data-full="on|off"] yourself; the five segments toggle .is-on and .is-next.

---

## The 20 modules in detail

### 01 · Core Spinners & Pulses

The everyday loading vocabulary: a gravity-eased bouncing ball with squash and shadow, a breathing SVG spinner arc, three staggered bouncing dots, expanding pulse rings and a dual-phase indeterminate bar.

| # | Module | Best for | What it does | Real-world pairing |
| --- | --- | --- | --- | --- |
| 01 | **Bouncing ball** · `bouncing-ball` | Pull-to-refresh & sync status | A glossy sphere drops under eased gravity, squashes on impact with a matching floor shadow, then rebounds. Two synced keyframe tracks carry the weight. | Sits under a pull-to-refresh gesture or inside a "Syncing…" card while the next page of items loads. |
| 02 | **Spinner arc** · `spinner-arc` | Inline button & panel loading spinner | An SVG ring with a breathing partial arc: the dash length swells from a rounded dot to a wide sweep and snaps back while the whole ring rotates on a linear clock. | The default spinner for a form submit button, a panel refresh or a route transition where space is tight. |
| 03 | **Bouncing dots** · `bouncing-dots` | Chat reply & small inline wait | Three dots hop on a staggered 0.96s wave with a soft opacity dip on the rise and a small squash on landing. Each dot carries its own hue from cyan to mint. | Anywhere a short inline wait needs to feel alive — message threads, autosave chips, upload rows. |
| 04 | **Pulse rings** · `pulse-rings` | Live status & location ping | Three concentric rings ripple outward from a steady glowing core dot and fade to nothing, staggered a third of a cycle apart. A quiet radar ping for live state. | Marks a live connection, an active stream or a "searching nearby" state where the centre should feel like a source. |
| 05 | **Indeterminate bar** · `indeterminate-bar` | Top-of-page route & data loading bar | A hairline track with a bright sliding lead bar and a softer trailing tail that follows a beat behind. Dual-phase gradient motion for unknown-duration work. | A slick top loading bar under the header while the next route, table page or dashboard chunk resolves. |

---

### 02 · Surfaces, Shapes & Fluid

Loaders that hold a surface or shape: a content-card skeleton with diagonal sheen, two counter-rotating orbits, five pumping equalizer bars, a square that morphs into a circle, and a liquid-fill gauge with a live 0–100% scrubber.

| # | Module | Best for | What it does | Real-world pairing |
| --- | --- | --- | --- | --- |
| 06 | **Skeleton shimmer** · `skeleton-shimmer` | Content card placeholder while data loads | A content-card wireframe — avatar, heading, two copy lines and a media block — with a diagonal soft-light sheen sweeping across every surface on a 1.9s pass. | Card feeds, article lists and profile headers: hold the layout with real proportions while the first request returns. |
| 07 | **Orbit** · `orbit` | AI & background-task thinking state | A glowing nucleus with two satellites on different clocks — one on a wide circle, one on a tilted ellipse running the other way — so the silhouette keeps shifting. | An assistant or background job that is "thinking": a dashboard tile, an AI panel header or an upload monitor. |
| 08 | **Equalizer bars** · `equalizer-bars` | Processing & rendering activity indicator | Five bars rise and fall on staggered clocks between a fifth and full height above a hairline baseline. Pure CSS rhythm for a job in progress — no media hooks at all. | Video timeline rendering, 3D baking, AI generation steps, or any job where "working through it" should read as an ongoing process. |
| 09 | **Square morph** · `square-morph` | Saving & syncing state tile | A single cyan form holds as a square, turns into a diamond, swells into a circle and returns, with a scale dip and a 2.6s rotation-eased clock. | A compact tile or toast icon for saving, syncing or generating — where a single confident shape beats a row of dots. |
| 10 | **Liquid fill gauge** · `liquid-fill` | Storage & capacity meter with live scrubber | A round vessel filled with two drifting SVG waves. Drag the fill-level slider from 0% to 100% and the surface rises with the readout and ARIA value in step. | Storage quota, tank level, battery-like tanks or a campaign goal — drag the scrubber to see every level from empty to full in motion. |

---

### 03 · Grids, Trails & Kinetic Geometry

Geometry in motion: a 4 × 4 dot grid pulsing on a diagonal wave, a comet with a fading tail on a figure-eight track, a 3D tumbling tile, a conic gradient ring with a glowing tip, and a chat typing bubble.

| # | Module | Best for | What it does | Real-world pairing |
| --- | --- | --- | --- | --- |
| 11 | **Dot grid wave** · `dot-grid-wave` | Workspace & multi-step bootstrap loader | Sixteen dots in a 4 × 4 matrix swell and fade along a diagonal wave. Delay steps follow r + c so each pulse rolls corner to corner on a 1.7s clock. | Booting a workspace, scanning a grid of items or preparing several panels at once — the wave reads as many things starting together. |
| 12 | **Infinity trail** · `infinity-trail` | Long-running sync & continuous-transfer loader | A bright comet head runs a figure-eight SVG path with eight fading trail dots behind it on the same CSS offset-path. The track sits underneath as a hairline guide. | A sync, backup or upload that genuinely loops — continuous transfer, polling or streaming where a finite bar would be dishonest. |
| 13 | **Flipping square** · `flipping-square` | Upload & file-processing tile | A cyan tile tumbles across X and Y in perspective, holding briefly on each face while brightness drops on the shaded back and a floor shadow tightens beneath it. | A file or media tile while it uploads or processes — the flip gives one object a clear beginning and end per step. |
| 14 | **Gradient ring** · `gradient-ring` | Dashboard & analytics loading card | A masked conic-gradient ring with a bright, glowing leading tip. The arc fades in from transparent, peaks through cyan and mint, and closes with a soft cap on a 1.5s rotation. | Card-level or chart-level loading on dashboards and analytics views where the spinner is the accent colour of the product. |
| 15 | **Typing dots** · `typing-dots` | Chat & messaging reply indicator | A chat bubble with a soft tail holding three dots that lift and brighten in turn on a 1.2s clock. The familiar typing cue, drawn with crisp cyan and mint highlights. | The "someone is typing" bubble under a message thread, or an assistant response that is still composing. |

---

### 04 · Precision Readouts & Determinate Progress

Measured progress and precise spinners: a twelve-spoke radial spinner, a determinate percent bar with live scrubber, eight chasing squares, a shimmering loading headline, and a battery charge widget with amber, cyan and mint levels.

| # | Module | Best for | What it does | Real-world pairing |
| --- | --- | --- | --- | --- |
| 16 | **Spoke spinner** · `spoke-spinner` | Compact inline spinner for lists & rows | Twelve rounded spokes around a hub, each rotated 30° further and fading on a staggered 1.05s clock so one bright step chases clockwise. A crisp, dependable classic. | Tight list rows, table cells and inline chips where a 120px radial spinner reads instantly at a glance. |
| 17 | **Percent bar** · `percent-bar` | File upload & export progress with live value | A determinate progress bar with a live percentage readout, a soft sheen on the fill and a scrubber that drives every value from 0% to 100%. The complete state turns mint. | Uploads, exports and multi-step tasks with a known total — drag the scrubber from 0% to 100% to preview every state including complete. |
| 18 | **Chasing squares** · `chasing-squares` | Media transcoding & queue activity | Eight squares chase clockwise around a 3 × 3 perimeter track, alternating cyan and mint, each popping to full size and brightness for a beat before handing off to its neighbour. | A queue or transcoder working through several items — one square per corner cell reads as a set of tasks in sequence. |
| 19 | **Text shimmer** · `text-shimmer` | Inline loading headline & status label | A loading headline with a pale sheen sweeping across the letterforms through a clipped background gradient, with a quiet subline beneath. Pure text, no spinner. | Empty states, dashboard shells and onboarding screens where the first headline should read as loading instead of flashing a blank page. |
| 20 | **Battery charge** · `battery-charge` | Device battery & charging widget with live scrubber | A rounded battery shell with a terminal cap and five segments that fill as you drag the scrubber. Low charge glows amber, mid stays cyan, and full turns mint with a soft pulse. | A device, robot or vehicle charge widget: drag the charge-level slider from 0% to 100% and watch the segments rise through amber, cyan and mint. |


---

## Verification (2026-12-27)

| Pass | Command | Result |
| --- | --- | --- |
| Static contract (manifest, 4 × 5 families, exact 20 required slugs, palette, zero audio APIs, zero uppercase transforms, roles + aria-labels, determinate progressbar + slider + focus ring, amber only on Battery, no pure black, no remote URLs, 20 module files, no `.zip`) + desktop 1440×900 (bench, 20 mounted boxes, 20 motion deltas, grid motion delta, Pause / Resume, Speed ×3, Size ×3, 3 scrubbers with readout + ARIA + pixels, Reset, family tabs, `/` search + Escape / Clear / empty / reset, 20-row pairing guide → drawer, 20 × 3 drawer stacks, Copy, card Copy code, reduced motion, zero audio calls, zero external / failed requests, CLS, overflow) + mobile 390×844 + landscape 844×390 | `node verify/verify.mjs` | **100 / 100 passed** |
| Standalone snippet mount + destroy (20) · standalone 0→100% slider check on the 3 determinate snippets · React JSX parse with Babel (20) · Babel available | `node verify/snippets.mjs` | **44 / 44 passed** |
| Tailwind snippet mount with Tailwind 3.4.16 Play CDN (cached locally) | `node verify/tailwind.mjs` | **20 / 20 passed** |
| Live `csb.app` sandbox at 1440×900, 390×844 and 844×390: overflow 0px, CLS, 20 cards + 20 mounted boxes + roles, 20 live motion deltas + grid delta, Pause / Resume, Speed, Size, 3 scrubbers, tabs, `/` search, pairing → drawer, 20 × 3 stacks, Copy, reduced motion, zero audio calls, 0 app errors | `node verify/live-full.mjs https://m6m4vh.csb.app/` | **32 / 32 passed** |

- **Horizontal overflow** — 0 px at 1440×900, 390×844 and 844×390 (local and live); `documentElement.scrollWidth === innerWidth` at every viewport.
- **CLS** — local: 0.0007 (1440×900) · 0 (390×844) · 0 (844×390); live: 0.0063 (1440×900) · 0 (390×844) · 0 (844×390) — all < 0.02.
- **Console / page errors** — 0 local across all three viewports; 0 app errors live (CodeSandbox host noise excluded).
- **Network** — 0 external requests, 0 failed requests, 0 4xx/5xx on the local pass; fonts are inline data URIs.
- **Audio / media** — instrumented `AudioContext`, `webkitAudioContext`, `OfflineAudioContext`, `Audio` and `HTMLMediaElement.prototype.play` recorded **0 calls**; 0 `<audio>` / `<video>` elements in the DOM.
- **Pause** — `data-fx-paused="true"`, `aria-pressed="true"`, label `Resume`, computed `animation-play-state: paused`; frames 380 ms apart measured **0% pixel delta**; Resume restores motion (delta ≥ 0.05%).
- **Speed** — `--fx-speed` 2 → `--fx-dur` 0.5 → Bouncing Dots `animation-duration` 0.96s → **0.48s**; 0.5× → 1.92s; 1× → 0.96s (Spinner Arc 1.6s → 0.8s → 3.2s).
- **Size** — `--fx-scale` 1.18 → figure transform matrix **1.18**, Bouncing Ball figure 250 px → **295 px**; SM 0.8 → **200 px**.
- **Scrubbers (local + live)** — Liquid Fill 10% → 90% (live 12% → 88%): readout, `aria-valuenow` / `aria-valuetext` and liquid height update, pixel delta ≥ 2%. Percent Bar 25% → 100% (live 30% → 100%): fill ratio 0.25 → ≥ 0.99, state `In progress` → `Complete`, `data-complete="on"`, fill turns mint, pixel delta ≥ 2%. Battery Charge: 10% → `data-level="low"` `--seg #F59E0B` rgb(245,158,11); 45% → `mid` #22D3EE; 96%/100% → `full` #34D399, `data-full="on"`, `fx-battery-glow` running, 5 segments lit, "Fully charged"; pixel delta 10% → 100% ≥ 1%.
- **Search** — `/` focuses `#search`; `amber` → battery-charge only; `battery-charge` → one card; `bouncing` → bouncing-ball + bouncing-dots; `typing` → typing-dots; `upload progress` → percent-bar; `no-such-loader-xyz` → empty state `Showing 00 / 20` + Reset restores 20 cards / 20 mounted; Escape clears.

### Measured motion pixel deltas (frames ~380 ms apart, % of stage pixels changed, threshold > 8/255)

| Module | Local | Live |
| --- | --- | --- |
| 01 · Bouncing ball | 3.83% | 3.58% |
| 02 · Spinner arc | 0.72% | 0.71% |
| 03 · Bouncing dots | 0.60% | 0.79% |
| 04 · Pulse rings | 2.17% | 1.60% |
| 05 · Indeterminate bar | 1.00% | 1.31% |
| 06 · Skeleton shimmer | 15.16% | 13.71% |
| 07 · Orbit | 1.52% | 1.53% |
| 08 · Equalizer bars | 5.16% | 4.94% |
| 09 · Square morph | 5.22% | 4.21% |
| 10 · Liquid fill gauge | 0.66% | 0.69% |
| 11 · Dot grid wave | 2.65% | 2.76% |
| 12 · Infinity trail | 1.39% | 1.39% |
| 13 · Flipping square | 4.20% | 4.38% |
| 14 · Gradient ring | 3.36% | 3.35% |
| 15 · Typing dots | 0.22% | 0.24% |
| 16 · Spoke spinner | 0.60% | 0.60% |
| 17 · Percent bar | 0.94% | 0.82% |
| 18 · Chasing squares | 2.69% | 3.43% |
| 19 · Text shimmer | 0.91% | 0.52% |
| 20 · Battery charge | 0.66% | 0.66% |
| **Grid viewport (family A rows, 1440×900, max of three 340 ms steps)** | **0.70%** | **0.51%** |

Paused: 0% · Reduced motion (8 sampled stages local, 4 live): 0%.

### Screenshots (live, host chrome hidden)

- `downloads/component-pack-loaders-20-live.png` — 1440×900 live page at scroll 0: top bar, bench headline, jump links, facts strip, Quick start panel, the sticky bench controls (family tabs, `/` search, Pause, Speed, Size) and the start of the Real-world pairing guide.
- `downloads/component-pack-loaders-20-grid.png` — 1440×900 live composite of six module stages captured from the deployed page in a 2 × 3 grid: **Liquid Fill gauge**, **Dot Grid Wave**, **Infinity Trail**, **Percent Bar**, **Battery Charge** and **Skeleton Shimmer**.
- `downloads/component-pack-loaders-20-drawer.png` — 1440×900 live code drawer open on **Liquid fill gauge**: Best for, Pairing, ARIA, Keyboard, Recipe, three stack tabs and the scoped HTML + CSS + JS snippet with the Copy button.
- `downloads/component-pack-loaders-20-mobile.png` — 390×844 portrait live view at scroll 0: header, headline, jump links, facts strip and the Quick start panel.

---

## Files

```
2026-12-27-loaders-progress-pack-20/
├── index.html                 production bench previewer (built from build/page.template.html)
├── styles.css                 #0F1216 / #161B22 / #262E3A / #22D3EE / #34D399 previewer theme
├── app.js                     card builder, auto-mounted loaders, filters, / search, Pause / Speed / Size, pairing guide wiring, code drawer, copy
├── index.json                 20-module manifest (meta + snippets{html,tailwind,react} + code for all 3 stacks inline, families, palette, median size)
├── sandbox.config.json        {"template":"static"}
├── styles/fonts.css           self-hosted Switzer + Commit Mono (WOFF2 data URIs)
├── src/
│   ├── _kit.js                shared mount / define / code builder (htmlToJsx, template guards)
│   ├── registry.js            imports + 4 families
│   └── modules/*.js           20 modules (meta with use/pairing/aria/keyboard/recipe, html, css, twHtml, twCss, setup)
├── modules/{slug}.json        20 standalone module records (description, use, pairing, aria, sizeBytes, snippets)
├── build/
│   ├── build-index.mjs        manifest + module records builder
│   ├── page.template.html     previewer template
│   ├── build-page.mjs         renders index.html (jumps, 20 pairing rows, skeleton, size note)
│   └── build-readme.mjs       renders this README
├── verify/                    verify.mjs · snippets.mjs · tailwind.mjs · live-full.mjs · live-shots.mjs · local-shots.mjs · deploy.mjs · dev.html · launch.mjs
└── README.md                  this file
```

---

## Zero overlap & untouched artifacts

- **Packs #1–#19 and `effects-shelf/`** were not modified (Effects Shelf stays frozen at 7,357 components; Pack 19 / Pack 19 v2 untouched).
- **No earlier pack's slugs or modules were reused** — Pack 20 is 20 new loader slugs with fresh source, styles and snippets.
- **No `.zip`** was created.
- Intermediate sandboxes from this build (`vqvyy8`, `vqx7pf`, `3xst27`) are superseded; the final link is **https://m6m4vh.csb.app/** (`m6m4vh`).

---

## Search keywords, aliases & common misspellings

**Pack level:** component pack 20 · pack #20 · loaders pack · loaders and progress pack · loader bench · loaders & progress indicators · `loaders-progress-pack-20` · `2026-12-27-loaders-progress-pack-20` · 20 loaders · 20 loading states · 20 zero-dependency loaders · 60 snippets · HTML CSS JS Tailwind React JSX · spinner pack · skeleton pack · progress bar pack · determinate progress · indeterminate loaders · pause resume speed size bench · live 0–100% scrubber · liquid fill slider · percent bar slider · battery charge slider · real-world pairing guide · code drawer · `#0F1216` `#161B22` `#262E3A` `#22D3EE` `#34D399` `#F59E0B` · electric cyan mint emerald amber low · dark developer bench · zero audio APIs · prefers-reduced-motion · role="status" · role="progressbar" · aria-valuenow · aria-live polite.

**Typos & misspellings (pack level):** loaders pack 20 · loadres pack · loder pack · loaders progres pack · progres indicators · compnent pack 20 · componet pack 20 · compoent pack 20 · pack 20 loader bench · loader bnch · spiner pack · loading spinners pack · progressbar pack · progress-indicators · progress pack 20 · 20 loaders zero dependancy · no dependancy loaders · html css js loader snippets · tailwind loader snippets · react loader snippets · jsx loader components · copy paste loaders · reduced-motion loaders.

**Typos & misspellings (modules):** bouncng ball · boucing ball · bouncing bal · bouncy ball loader · squash ball loader · spiner arc · spinor arc · spinner ark · arc spinre · loading arc svg · bouncng dots · bouncing dotes · 3 dot loader · three dot spinner · pulz rings · pulse ring · pluse rings · ripple loader · radar loader · sonar loader · indeterminate bar · interminate bar · indetermanate bar · top bar loader · loading bar top · marquee bar · skelton shimmer · skelaton shimmer · skelton loader · skeleton shimer · shimer placeholder · shimmer loading card · ghost card loader · orbitt loader · orbiting dots · planet orbit loader · equaliser bars · eqalizer bars · equlizer bars · equalizer loader · bar visualizer loader · bar vizualizer loader · square morf · sqare morph · morph square loader · square to circle · liquid fil · liqud fill · liquid gauge · liquid level loader · water level loader · wave fill gauge · liquid circular progress · dot grid wav · dott grid wave · dot matrix loader · dot wave loader · infinty trail · infinity loader · infnity trail · figure eight loader · comet loader · motion path loader · flipping sqare · fliping square · 3d square loader · tumbling square · tilt square loader · gradient rng · gradiant ring · conic spinner · glowing ring spinner · gradient circle loader · typing dots · typng dots · chat typing indicator · typing bubble loader · message dots loader · spoke spinner · spok spinner · 12 spoke loader · radial spinner · classic spinner · ios spinner · percent bar · persent bar · procent bar · progres bar · progresbar · progess bar · progress bar with percent · upload progress bar · progress slider · determinate bar · chasing sqares · chaseing squares · chasing blocks loader · hopping squares · perimeter chase loader · text shimer · text shimmer loader · loading text effect · headline shimmer · skeleton text loader · batery charge · battry charge · battery loader · charging battery loader · battery level indicator · battery percent loader · low battery amber.

**Module aliases:**

- *bouncing-ball* — bouncing ball loader, gravity ball spinner, squash and stretch ball, ball with shadow, loading ball, drop bounce spinner, bouncing sphere.
- *spinner-arc* — arc spinner, svg spinner, material spinner, circular loading arc, stroke-dasharray spinner, partial ring spinner, breathing arc spinner.
- *bouncing-dots* — three dots loader, bouncing dots spinner, dot wave, ellipsis loader, typing wave dots, three bouncing dots, dot hop loader.
- *pulse-rings* — ripple loader, radar ping, pulse rings, sonar loader, expanding rings, live status pulse, concentric rings loader.
- *indeterminate-bar* — indeterminate progress bar, top loading bar, dual bar sweep, sliding highlight bar, route loading bar, unknown progress bar, marquee progress.
- *skeleton-shimmer* — skeleton loader, content placeholder, shimmer placeholder, card skeleton, ghost card loader, facebook style skeleton, content placeholder with avatar.
- *orbit* — orbit spinner, orbiting dots loader, planet loader, dual orbit loader, satellite spinner, atomic loader, galaxy thinking indicator.
- *equalizer-bars* — equalizer loader, five bars loader, bar visualizer loader, rhythm bars, processing bars, pulsing bars, graphic equaliser loader.
- *square-morph* — morphing square loader, square to circle spinner, shape morph loader, diamond circle loader, geometric morph spinner, squaremorph.
- *liquid-fill* — liquid fill gauge, liquid level indicator, wave fill loader, water tank gauge, storage capacity meter, liquid progress circle, fill level slider.
- *dot-grid-wave* — dot grid loader, 4x4 dot matrix, dot wave spinner, matrix pulse loader, diagonal dot wave, grid of dots loader, dots ripple grid.
- *infinity-trail* — infinity loader, infinity loop spinner, comet trail loader, figure eight loader, path trail loader, orbit comet, motion path spinner.
- *flipping-square* — flip square loader, 3d tumbling square, flipping tile loader, cube flip spinner, rotateX rotateY square, flipping card loader.
- *gradient-ring* — gradient spinner, conic gradient ring, glowing ring loader, gradient circle progress, conic loader, glowing tip ring.
- *typing-dots* — typing indicator, chat typing dots, message bubble loader, typing bubble, three dot chat loader, composing indicator.
- *spoke-spinner* — spoke spinner, radial spinner, classic spinner, 12 spoke loader, clock spinner, ios style spinner, rotating spokes.
- *percent-bar* — percent bar, determinate progress bar, percentage progress, upload progress bar, progress bar with percent, progress slider, complete progress bar.
- *chasing-squares* — chasing squares loader, square chase spinner, perimeter chase loader, 3x3 squares loader, hopping squares, corner chase spinner.
- *text-shimmer* — text shimmer, shimmer text loader, loading text sheen, headline shimmer, skeleton text loader, loading workspace text, gradient text loader.
- *battery-charge* — battery loader, battery charge indicator, battery level widget, charging battery icon, segmented battery, battery percent slider, low battery amber.
