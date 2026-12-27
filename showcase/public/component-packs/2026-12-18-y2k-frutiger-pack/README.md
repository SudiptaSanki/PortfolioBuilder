# Y2K & Frutiger Aero

Twenty-four standalone components in four groups of six: aqua and chrome controls, disc / audio / glass
frames, 3D photo and cutout stages on real photography, and navigation, modals and micro-UI. Every module
ships three ways — **HTML + CSS + vanilla JS**, **Tailwind**, and **React / JSX** — generated from the same
source the live preview mounts. Zero dependencies, no build step, no `package.json`.

```
Palette   Sky #CBE9F8 · Ink #05313F · Aqua #00AEEF · Chrome #D8E7EF (+ lime, bubblegum, holo)
Stacks    3 per module (72 drop-in snippets)   Dependencies 0
Type      Archivo · Michroma · Silkscreen · Commit Mono — self-hosted WOFF2 data URIs, no font CDN
Live      https://hxz53p.csb.app/   ·   editor https://codesandbox.io/s/hxz53p
```

## Group 01 — Aqua & Chrome Controls

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 01 | Glossy gel pill button | `gel-pill-button` | Three gel caps with a dome highlight, a wet rim and a press that squishes. The armed cap lights the LCD strip and drives a twelve-segment level; holding 500 ms charges the cap. |
| 02 | Brushed chrome toggle | `chrome-toggle` | A machined plate: anisotropic brushed metal, knurled bezel, chrome knob with a mechanical overshoot. Real `role="switch"`, and the bus readout follows the throw. |
| 03 | Winamp-style 12-band EQ | `winamp-eq-meter` | Twelve bands of segments, each running a decaying level around a preset curve with peak hold. Click a band to step its gain; ROCK, CLUB and FLAT recurve the deck. |
| 04 | Liquid mercury slider | `mercury-slider` | A chrome channel with a mercury bead for a thumb: the bead stretches with its velocity, trails a satellite drop and settles into a sphere. Drag, arrows, Home/End. |
| 05 | Y2K bevel tab bar | `bevel-tab-bar` | Folder tabs cut with a real bevel — lit left edge, shadowed right edge — and the selected tab joins the panel. Arrow keys walk the tab list. |
| 06 | Bubblegum aero progress bar | `aero-progress-bar` | A glass tube with bubblegum gel inside: bubbles rise through the fill and the readout steps idle, installing (with a live rate), paused and complete. Start, pause and reset all work. |

## Group 02 — CD-ROM, Audio & Glass Frames

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 07 | Spinning minidisc player | `minidisc-player` | Conic interference on the data side under a clear shell, a spindle that turns while the deck plays, four tracks, and a progress ring that is the real position in the track. |
| 08 | Translucent aero glass window | `aero-glass-window` | Drag it by the title bar, close it to a restore chip, minimise the body, maximise to the stage, and flip the scanline film. Glass is two blurred plates with a wet highlight. |
| 09 | CRT phosphor terminal | `crt-phosphor-terminal` | A green P1 tube behind curved glass with scanlines and a slow flicker — and a working shell: `help`, `about`, `ls`, `aero`, `date`, `whoami`, `clear`, with arrow-up history. |
| 10 | Holographic foil sticker | `holo-sticker-badge` | A die-cut seal: conic spectrum band, diffraction grating and specular that swing with the pointer. Click re-stamps it with a serial and a sparkle ring. |
| 11 | Metallic LCD readout | `lcd-readout-clock` | Brushed fascia and screws around a segmented LCD: ghost segments stay faintly visible, the colon blinks, and clock, date and a 60-second timer all run for real. |
| 12 | Walkman jog-wheel dial | `walkman-jog-wheel` | A ridged aluminium wheel that turns under the finger and clicks through detents — twelve degrees a step — with the value on the LCD and a green centre that resets it. |

## Group 03 — 3D Photo & Cutout Stages

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 13 | 4-plane aero parallax stage | `aero-parallax-stage` | Four real photographs on four depths — cumulus, an alpine lake, the turquoise sea and a palm canopy feathered into the corner. The pointer shifts every plane; the depth key doubles the travel. |
| 14 | Pointer-tilt chrome frame | `chrome-tilt-frame` | A photograph in a machined chrome frame. The plate leans with the pointer, the specular sweeps the bevel opposite the tilt, and the caption plate is its own chrome. |
| 15 | Wet-glass droplet card | `wet-glass-droplets` | A city frame under condensation: mist and droplets painted on canvas, the pointer wipes a clear path, MIST re-fogs, CLEAR wipes all, and the pane beads back on its own. |
| 16 | Y2K fish-eye lens card | `fisheye-lens-card` | A reef frame with a fish-eye element that follows the pointer — a second copy of the photograph scaled inside a clipped circle with spherical shading and a chromatic rim. The focal range changes the magnification and the readout. |
| 17 | Floating sticker collage | `floating-sticker-collage` | A beach frame with five die-cut stickers you can drag. Dragging lifts one to the front, the pile keeps its z-order, and RESET rebuilds the collage. |
| 18 | Split-screen scanline wipe | `scanline-wipe-compare` | Two aerial frames on one pane with a CRT scanline band for a seam and a chrome grip that moves it. Arrows nudge the split; GRADE pushes the cassette look onto the shallow half. |

## Group 04 — Navigation, Modals & Micro-UI

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 19 | Floating dock rail | `floating-dock-rail` | A chrome dock that magnifies by distance from the pointer, so neighbours lean in with the icon under it. Launching an app marks it running and writes the status line; desktop shortcuts and a bin are included. |
| 20 | Pop-up system alert | `system-alert-dialog` | A 2001 interruption: blue title bar, exclamation tile, two buttons and a real focus trap. OK acknowledges and leaves the time on the trigger, Cancel dismisses, Escape cancels, Tab cycles inside. |
| 21 | Pixel-grid marquee | `pixel-marquee-ticker` | A dot-matrix strip: the copy runs behind a real LED grid mask, lit segments glow and the rest stay off. Four speeds, pause, and three phosphor colours. |
| 22 | Iridescent filter rail | `iridescent-filter-rail` | Five pills carrying a conic foil that sweeps with the pointer. Each is a real toggle; the list narrows to anything carrying a selected tag and the rail counts what it hides. |
| 23 | 3D flip spec card | `flip-spec-card` | A disc case that turns over: photograph under glass on the front, aqua chrome and a five-row spec sheet on the back. Click or Enter turns it; `aria-pressed` says which side is up. |
| 24 | Y2K guestbook ping form | `guestbook-ping-form` | Name and note with a live counter, a real check before anything posts, and a ledger that takes the ping with a date stamp and clears for the next visitor. |

## Files

```
index.html              previewer (search, four group filters, code drawer)
preview.css             previewer theme — sky ground, chrome bezel, aqua glass plates
preview.js              mounts cards as they approach the viewport, opens the drawer
index.json              manifest: 24 components, 4 groups, every code string
modules/{slug}.json     one record per component (html_css_js / tailwind / react_jsx)
src/_kit.js             mount() + code-string builder used by every module
src/registry.js         the pack's single source of truth in the browser
src/modules/{slug}.js   one module: meta, html, css, twHtml, twCss, setup(root)
styles/fonts.css        Archivo, Michroma, Silkscreen, Commit Mono — WOFF2 data URIs
build/fonts.mjs         rebuilds styles/fonts.css from the font sources
build/build-index.mjs   rebuilds index.json + modules/*.json from the registry
verify/                 Chromium passes: verify, interact, snippets, tailwind, images, live, deploy
sandbox.config.json     {"template":"static"}
```

## Using a module

```js
import { mount } from './src/modules/gel-pill-button.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root · inst.meta · inst.destroy()
```

Or copy a whole stack out of the drawer in the previewer:

```js
import { code } from './src/modules/gel-pill-button.js';

code.htmlCssJs; // wrapper + scoped CSS + script, one paste
code.tailwind;  // utilities for layout/colour/type + state CSS + the same setup
code.react;     // functional component, cleanup returned from useEffect
```

Every `setup(root)` returns a cleanup function; `mount()` calls it on `destroy()` along with the node and
style removal. Every module honours `prefers-reduced-motion`, keeps its CSS scoped to its own root class,
and keeps its data inside `setup` so the serialised snippets run without the module around them.

## Photography & type

Eight Pexels photographs, all free for commercial use under the Pexels licence, requested as `&fm=jpg` so
Chrome never receives AVIF:

| Pexels id | Subject | Used in |
|-----------|---------|---------|
| 23234956 | Cumulus over blue sky | 13 |
| 28525399 | Swiss alpine lake, summer | 13, 14 |
| 8278194 | Turquoise sea surface | 13, 18 |
| 12785137 | Palm fronds against sky | 13 |
| 11117071 | Hong Kong waterfront at dusk | 15 |
| 17100727 | Coral reef with tropical fish | 16, 23 |
| 386148 | Turquoise shoreline from above | 17, 18 |
| 2929290 | Rain on a window | reference for the canvas droplet pass |

Type is self-hosted: **Archivo** (UI), **Michroma** (chrome display), **Silkscreen** (pixel HUD) and
**Commit Mono** (code), all embedded as WOFF2 data URIs — the page makes no font request to Google or
anyone else.

## What was verified

Local, headless Chromium:

- `verify/verify.mjs` — **64/64**: 24 cards and 4 groups in the DOM, every module mounted with a real box
  and its style sheet, pills at 6 each, All at 24, search narrowing, 24 × 3 drawer stacks, copy, Escape,
  remount under `prefers-reduced-motion`, no console or page errors, and no horizontal overflow at
  1440 × 900, 390 × 844 and 844 × 390.
- `verify/interact.mjs` — **87/87**: every module's own controls driven — caps, switch, EQ presets and play,
  slider keys and drag, tabs by click and arrow, progress start/pause/reset, track select and skip, window
  maximise/minimise/close/restore, terminal commands and history, foil tilt and stamp, LCD modes and timer,
  jog wheel keys and drag, parallax and depth key, tilt and recentre, wipe and mist, focal range, sticker
  drag and reset, seam keys and grade, dock launch/magnify/shortcut, alert open/Escape/OK, marquee pause,
  speed and colour, filter tags and clear, flip both ways, guestbook validation and post.
- `verify/snippets.mjs` — **49/49**: every HTML/CSS/JS snippet mounted in an empty page, checked and
  destroyed; every React snippet parsed with Babel's JSX preset.
- `verify/tailwind.mjs` — **24/24**: each Tailwind snippet mounted on the Play CDN with utilities applied.
- `verify/images.mjs` — **10/10** photograph references decode with a real width in Chromium.

Live on `csb.app` (`verify/live-full.mjs`, `verify/live-interact.mjs`):

- **21/21 at 1440 × 900** — 24 cards, all five filters, every module mounted in group batches, 24 × 3
  drawer stacks, clipboard copy, Escape, and zero app errors.
- **9/9 at 390 × 844** and **9/9 at 844 × 390** — no horizontal overflow, every group mounts, 24 × 3 stacks,
  the drawer fits the viewport, search narrows.
- **10/10 live interactions** — gel cap, chrome switch, minidisc track, window maximise, alert OK, filter
  tag, flip card, guestbook post, Tailwind copy, no errors.

Delivery pictures: `downloads/component-pack-y2k-frutiger-live.png` and
`downloads/component-pack-y2k-frutiger-modules.png`.

CodeSandbox sandboxes are create-only: a redeploy issues a new id, so share only the newest link above.
