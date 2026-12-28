# Cinematic 3D & Interactive Shaders

Twenty-four standalone components in four groups of six: four-plane depth and cutout stages, Voronoi
and shader transitions, physics and tactile controls, and editorial and telemetry micro-UI. Every
module ships three ways — **HTML + CSS + vanilla JS**, **Tailwind**, and **React / JSX** — generated
from the same source the live preview mounts. Zero dependencies, no build step, no `package.json`.

```
Palette   Projection black #0A090C · Ice #F5F0E6 · Tungsten amber #F4B860 · Projector cyan #6FE3F2 · Crimson #FB7185
Stacks    3 per module (72 drop-in snippets)   Dependencies 0
Type      Archivo · Michroma · Silkscreen · Commit Mono — self-hosted WOFF2 data URIs, no font CDN
Photos    24 Pexels photographs, requested as &fm=jpg (Chrome never receives AVIF)
Live      https://v57c66.csb.app/   ·   editor https://codesandbox.io/s/v57c66
```

## Group 01 — 4-Plane Depth & Cutout Stages

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 01 | Optical reticle stage | `optical-reticle-stage` | Four stacked Pexels plates (sky, Matterhorn, alpine lake, palm frond) on four Z depths. The pointer aims a camera reticle while each plane slides by its own depth; click or Enter locks focus (ring tightens, planes sharpen) and arrow keys nudge it 4 %. |
| 02 | Film-gate 2.39:1 frame | `film-gate-frame` | A 2.39:1 scope gate cut into a black matte over four real frames. Prev / Next, a click on the gate or ← / → pulls the next frame with a shutter blink; the counter, slate and dots follow. |
| 03 | Cutout parallax pedestal | `cutout-parallax-pedestal` | A portrait cut out onto an arch over a blurred copy of the same plate, standing on a three-tier pedestal. The pointer tilts the whole scene on three Z planes; LEVITATE lifts the cutout and tightens its shadow. |
| 04 | Dual-plate crossfade hero | `dual-plate-crossfade-hero` | Two full-bleed hero plates dissolved on one stage. Drag across the plate, use the range, the Plate A / Mix / Plate B keys or ← / →; the headline, kicker and copy swap exactly at the 50 % midpoint. |
| 05 | Isobar contour backdrop | `isobar-contour-backdrop` | A live scalar pressure field traced into isobars with marching squares behind an editorial card. Four peaks drift, the pointer adds a fifth, and Step re-traces the chart at 40 m, 20 m and 10 m intervals. |
| 06 | Anamorphic streak card | `anamorphic-streak-card` | A night harbour plate in a tilting card with a horizontal anamorphic blue streak + hot core and oval bokeh that ride the pointer. Click toggles the flare, Squeeze cycles 2.0× / 1.3×, arrows move the hot spot. |

## Group 02 — Voronoi & Shader Transitions

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 07 | Voronoi crack-seam compare | `voronoi-crack-seam-compare` | A compare whose seam is a real Voronoi diagram: 26 jittered sites clipped into cells by half-plane clipping. Graded plate on the left, colour plate on the right, and only the cell edges that separate them stroked as a glowing amber crack. Drag, arrows, Re-roll. |
| 08 | Halation film-grain overlay | `halation-film-grain-overlay` | A real canvas film pipeline: thresholded bright-pass blurred warm and screened back as halation, with 35 mm / 16 mm / clean animated grain, a wandering scratch and a pointer-driven light leak. |
| 09 | Chromatic split hover | `chromatic-split-hover` | One frame split into true red, green and blue channels (multiplied onto channel grounds, screened back together). Clean at rest; hover or focus tears the channels and the DISPERSE headline apart by pointer distance. Enter locks, arrows shift. |
| 10 | Volumetric light sweep | `volumetric-light-sweep` | Seven angled volumetric shafts screened over a canyon plate, tipped and pushed by the pointer. SWEEP runs a full 2.2 s pass across the frame while dust motes drift; Atmosphere toggles the weather. |
| 11 | Liquid mercury reveal | `liquid-mercury-reveal` | Five orbiting metaballs evaluated per pixel carve a chrome-rimmed liquid window through a turquoise sea to reveal a peacock-feather macro. The pointer drives the main blob, click surges it, Reveal all floods the plate. |
| 12 | Dithered halftone mask | `dithered-halftone-mask` | A full-colour plate under a real halftone print of itself — ordered Bayer 4×4, round dot or 45° line screen in tungsten ink. A soft circular mask rides the pointer to open the colour print underneath; Flood colour opens it fully. |

## Group 03 — Physics & Tactile Controls

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 13 | Magnetic brass dial | `magnetic-brass-dial` | A knurled brass exposure dial with 25 detents from −3.0 to +3.0 EV. Drag to spin against a magnetic pull toward each detent, release and a damped spring settles with overshoot. Arrow keys step, Home / End jump, Zero returns to 0.00. |
| 14 | Solder-bead toggle | `solder-bead-toggle` | A PCB switch: two brass pads bridged by a molten solder bead that rolls on a spring, stretches with its velocity and wets the far pad. Real `role="switch"`; the copper trace lights and the voltmeter reads CLOSED or OPEN. |
| 15 | Spring-loaded tab rail | `spring-loaded-tab-rail` | A four-tab rail whose indicator is a spring (overshoots and settles). Real tablist semantics: arrows walk, Home / End jump, and the panel swaps its title, copy, three stats and share bars. |
| 16 | 3D flip protocol card | `3d-flip-protocol-card` | A call-sheet card that turns over on Y: production-desk photo under glass on the front, a four-step shooting protocol with status lamps and meter on the back. Click, Enter or Space flips; `aria-pressed` reports the face. |
| 17 | Split-flap departure row | `split-flap-departure-row` | A three-row Solari board where every character is a real split-flap (top leaf falls, bottom leaf drops) staggered across 36 cells. Next cycles the schedule; Auto boards every 5 s. |
| 18 | Chladni frequency slider | `chladni-frequency-slider` | A square plate showing the standing-wave solution `cos(nπx)cos(mπy) − cos(mπx)cos(nπy)` with sand on the nodal lines. One frequency slider walks 25 modes from 20 to 2000 Hz; presets jump, Sweep loops the range. |

## Group 04 — Editorial & Telemetry Micro-UI

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 19 | Live SMPTE timecode pill | `live-smpte-timecode-pill` | A running SMPTE 12M pill: real elapsed time in frames at 24 / 25 / 30 fps, blinking rec lamp, lit per-frame strip, Run / Pause, Reset and FPS keys. Click the pill or press Space to pause. |
| 20 | Expandable ledger row | `expandable-ledger-row` | A four-row production ledger with one row open at a time. Each row is a real `aria-expanded` button whose detail panel unfolds on a `0fr → 1fr` grid track with line items and a share bar; arrows walk the rows. |
| 21 | Zero-CLS streaming card | `zero-cls-streaming-card` | A feed card with every box reserved before the first token arrives: fixed 16:9 photo frame, fixed title height, fixed four-line body. Copy streams word by word with a measured CLS badge. Restream replays the tokens. |
| 22 | Keyboard-accessible dialog shell | `keyboard-accessible-dialog-shell` | A scoped modal with the full keyboard contract: trigger opens, focus moves inside, Tab / Shift+Tab wrap, Escape or backdrop closes and focus returns to the trigger, which reports Keep or Discard. |
| 23 | Opt-In Web Audio switch | `opt-in-web-audio-switch` | Sound opt-in that creates no AudioContext until toggled on. On a real gesture it builds a quiet 220 / 330 / 440 Hz chord with a live analyser meter; off fades the gain and closes the context. Real `role="switch"`. |
| 24 | Density-aware filter bar | `density-aware-filter-bar` | A tag rail that measures its own width: chips that fit stay inline, the rest fold into a `+N` overflow popover that re-measures on every resize. Selecting a chip filters the eight-item reel live. |

## Files

```
index.html              previewer (search, four group filters, code drawer)
preview.css             previewer theme — projection-room black, tungsten amber, projector cyan
preview.js              mounts cards as they approach the viewport, opens the drawer
index.json              manifest: 24 components, 4 groups, every code string
modules/{slug}.json     one record per component (html_css_js / tailwind / react_jsx)
src/_kit.js             mount() + code-string builder used by every module
src/registry.js         the pack's single source of truth in the browser
src/modules/{slug}.js   one module: meta, html, css, twHtml, twCss, setup(root)
styles/fonts.css        Archivo, Michroma, Silkscreen, Commit Mono — WOFF2 data URIs
build/build-index.mjs   rebuilds index.json + modules/*.json from the registry
verify/                 Chromium passes: verify, interact, hover-delta, snippets, tailwind,
                        images, shots, live-full, live-shots, deploy
sandbox.config.json     {"template":"static"}
```

## Using a module

```js
import { mount } from './src/modules/optical-reticle-stage.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root · inst.meta · inst.destroy()
```

Or copy a whole stack out of the drawer in the previewer:

```js
import { code } from './src/modules/optical-reticle-stage.js';

code.htmlCssJs; // wrapper + scoped CSS + script, one paste
code.tailwind;  // utilities for layout/colour/type + state CSS + the same setup
code.react;     // functional component, cleanup returned from useEffect
```

Every `setup(root)` returns a cleanup function; `mount()` calls it on `destroy()` along with the node
and style removal. Every module honours `prefers-reduced-motion`, keeps its CSS scoped to its own root
class, and keeps its data inside `setup` so the serialised snippets run without the module around them.

## Photography & type

Twenty-four Pexels photographs, free for commercial use under the Pexels licence, all requested with
`&fm=jpg` so Chrome receives JPEG rather than AVIF:

| Pexels id | Subject | Used in |
|-----------|---------|---------|
| 23234956 | Cumulus over blue sky | 01 |
| 417173 | The Matterhorn above cloud | 01, 02, 07 |
| 28525399 | Swiss alpine lake, summer | 01 |
| 12785137 | Palm fronds against blue sky | 01 |
| 11117071 | Hong Kong harbour at dusk | 02, 04, 06 |
| 3225517 | River canyon in autumn | 02, 07, 10 |
| 1687845 | Tents on a meadow at sunrise | 02 |
| 2613260 | Woman in a wide-brim hat and orange sweater | 03 |
| 417074 | Maroon lake reflections | 04 |
| 733872 | Portrait, red hair | 08 |
| 1130626 | Smiling woman with glasses | 09 |
| 8278194 | Turquoise sea surface | 11 |
| 674010 | Peacock feather macro | 11 |
| 1105766 | Aerial city blocks, black and white | 12 |
| 1779487 | Monitor with magenta glow on a production desk | 16 |
| 3769021 | Woman working at a laptop | 21 |

(Hero previewer plates reuse 417173 and 2613260.)

Type is self-hosted: **Archivo** (UI), **Michroma** (card display), **Silkscreen** (HUD/labels) and
**Commit Mono** (code, readouts), embedded as WOFF2 data URIs — the page makes no font request to
Google or anyone else.

## Search aliases & common typos

The manifest and this README are written so a search for any of the following finds the right module
even when the words are misspelled or run together:

- **Reticle / camera HUD**: optical reticle, optical reticule, reticle stage, camera crosshair, focus
  lock, viewfinder overlay, optical-reticle, `optical-reticle-stage`, "opticle reticle", "reticle
  veilfinder".
- **Film gate / letterbox**: film gate, 2.39:1, scope ratio, anamorphic gate, letterbox frame,
  cinemascope frame, shutter blink, film-gate-frame, "film gate 239", "letterbox frame 239".
- **Cutout pedestal**: cutout parallax, cutout pedestal, portrait cutout, arch cutout, 3-tier pedestal,
  levitate card, `cutout-parallax-pedestal`, "cut out parallax", "pedistal".
- **Dual plate hero**: dual plate, crossfade hero, dissolve hero, before after hero, plate A/B, mix
  slider, dual-plate-crossfade-hero, "duel plate hero", "crossfade herro".
- **Isobar contours**: isobar, contour lines, marching squares, pressure map, topographic backdrop,
  isobar-contour-backdrop, "isobar contor", "contour backdrop", "marhcing squares".
- **Anamorphic streak**: anamorphic flare, lens streak, horizontal flare, blue streak card, tilt card,
  anamorphic-streak-card, "anamorfic flare", "lens streek".
- **Voronoi compare**: voronoi, crack seam, jagged compare, cell compare, voronoi-crack-seam-compare,
  "voronoy", "voronoi crack comparer".
- **Halation / grain**: halation, film grain, 35mm grain, 16mm grain, film scratch, light leak,
  halation-film-grain-overlay, "halaition", "film grein overlay".
- **Chromatic split**: chromatic aberration, rgb split, channel split, glitch hover, split hover,
  chromatic-split-hover, "chromatic abberation", "rgb split hover".
- **Volumetric sweep**: volumetric light, god rays, light shafts, beam sweep, dust motes,
  volumetric-light-sweep, "volumetric lightsweep", "god rays sweep".
- **Mercury reveal**: liquid mercury, metaball reveal, gooey reveal, chrome rim, liquid-mercury-reveal,
  "liquid murcury", "metaball reviel".
- **Halftone mask**: halftone, dither, bayer 4x4, ordered dither, round dot screen, line screen,
  dithered-halftone-mask, "half tone", "bayer 4 x 4 dithering".
- **Magnetic dial**: brass dial, magnetic dial, rotary knob, exposure dial, detent dial, spring dial,
  magnetic-brass-dial, "magentic dial", "brass knobb".
- **Solder toggle**: solder bead, solder switch, molten toggle, pcb toggle, circuit switch,
  solder-bead-toggle, "solder bead toggel", "sodder switch".
- **Spring tab rail**: spring tabs, tab rail, sliding indicator, jitter tab bar, spring-loaded-tab-rail,
  "springy tabs", "tab rail spring".
- **Flip protocol card**: flip card, 3d flip card, protocol card, call sheet card, flip-spec card
  equivalent, 3d-flip-protocol-card, "flip protocal card", "3d flip card".
- **Split-flap board**: split flap, solari board, departure board, airport flip board, flap display,
  split-flap-departure-row, "splitflap", "solar board departure".
- **Chladni slider**: chladni, standing wave, cymatics, nodal lines, frequency slider, chladni plate,
  chladni-frequency-slider, "chladny", "chladni frequecy slider".
- **Timecode pill**: smpte, timecode, time code pill, frame counter, rec header, live-smpte-timecode-pill,
  "timecode pill", "smpte time code".
- **Ledger row**: expandable row, accordion row, ledger row, detail row, invoice row,
  expandable-ledger-row, "expendable ledger", "accordeon row".
- **Zero-CLS card**: cls, cumulative layout shift, streaming card, skeleton card, token stream,
  zero-cls-streaming-card, "zero cls card", "layout shift streaming".
- **Dialog shell**: modal dialog, focus trap, aria-modal, accessible dialog, dialog shell,
  keyboard-accessible-dialog-shell, "focus trapp dialog", "keybord dialog".
- **Web audio switch**: audio opt-in, web audio, mute toggle, sound switch, oscillator chord,
  opt-in-web-audio-switch, "web audio toggel", "optin sound switch".
- **Density filter bar**: filter bar, chips, overflow menu, responsive filter, density aware,
  density-aware-filter-bar, "filter chpis", "density awear filter".

Group aliases: "4-plane depth", "four plane depth", "cutout stages" → Group 01; "voronoi transitions",
"shader transitions", "shader effects" → Group 02; "physics controls", "tactile controls",
"kinetic controls" → Group 03; "telemetry ui", "micro ui", "editorial ui" → Group 04.

## What was verified

Local, headless Chromium (1440 × 900, 390 × 844 and 844 × 390):

- `verify/verify.mjs` — **64/64**: 24 cards and 4 groups in the DOM, every module mounted with a real
  box and its style sheet, every photograph decoded, pills at 6 each, All at 24, search harmony,
  24 × 3 drawer stacks, clipboard copy, Escape close, remount under `prefers-reduced-motion`, no
  console or page errors, and 0 px horizontal overflow at all three viewports.
- `verify/interact.mjs` — **95/95**: every module's own controls driven — reticle aim + lock, gate
  advance/prev, pedestal tilt + levitate, crossfade keys/range/arrow, contour step, flare/squeeze,
  Voronoi nudge/drag/re-roll, halation stock/toggle/leak, chromatic hover/click/arrow, sweep/fog,
  mercury flood/re-orbit/pointer, halftone pattern/flood/pointer, dial step/arrow/zero, solder toggle,
  tab rail click/arrow/prev, flip both ways, split-flap next/auto, chladni preset/arrow/sweep, timecode
  pause/reset/fps, ledger open/switch/arrow, zero-CLS stream + restream, dialog open/trap/Escape/keep,
  audio opt-in/off with context count, filter bar chip/resize-fold/overflow/popover.
- `verify/hover-delta.mjs` — **24/24**: each module is captured at rest, under the pointer and with
  keyboard focus; every module shows a visible pixel delta for hover and/or focus (lowest pass: filter
  bar 0.36 % hover, cutout pedestal 0.93 % hover / 1.47 % focus, voronoi 0.38 % hover).
- `verify/snippets.mjs` — **49/49**: every HTML/CSS/JS snippet mounted in an empty page, checked and
  destroyed; every React snippet parsed with Babel's JSX preset.
- `verify/tailwind.mjs` — **24/24**: each Tailwind snippet mounted on the Play CDN with utilities
  applied.
- `verify/images.mjs` — **25 checked, 0 failed**: every Pexels `&fm=jpg` URL (24 modules + hero)
  decodes with `naturalWidth > 0` in Chromium.

Live on `csb.app` (`verify/live-full.mjs https://v57c66.csb.app/`):

- **21/21 at 1440 × 900** — 24 cards, all five filters, every module mounted in group batches, 24 × 3
  drawer stacks, clipboard copy, Escape close, zero app errors.
- **9/9 at 390 × 844** and **9/9 at 844 × 390** — no horizontal overflow, every group mounts, 24 × 3
  stacks, the drawer fits the viewport, search narrows the grid.

Delivery pictures: `downloads/component-pack-cinematic-3d-live.png` and
`downloads/component-pack-cinematic-3d-modules.png`.

Harness note: Chromium's disk-data allocator writes scratch blocks to `TMPDIR`; in this container
`/tmp` is a 128 MB tmpfs, so `verify/launch.mjs` and `verify/one.mjs` point Chrome at
`/workspace/tmp/chrome-tmp` to keep long passes from failing with `FILE_ERROR_NO_SPACE`.

CodeSandbox sandboxes are create-only: a redeploy issues a new id, so share only the newest link above.
