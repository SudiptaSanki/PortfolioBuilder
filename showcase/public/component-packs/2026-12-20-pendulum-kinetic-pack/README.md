# Swerve — Pendulum & Kinetic Wipe

Twenty-four standalone pendulum and kinetic-wipe components in four families of six: pendulum & physics tiles,
kinetic wipe & clip-path reveals, 3D glossy medallions & tactile tags, and hero & nav micro-interactions.
Every module ships three ways — **HTML + CSS + vanilla JS**, **Tailwind**, and **React / JSX** — generated
from the same source the live preview mounts. Zero dependencies, no build step, no `package.json`.

```
Palette   Base #09090B · Panel #18181B · Snow #F8FAFC · Acid Lime #C6FF3D · Obsidian #0F1400
          Vermilion #FF4D1C · Espresso #1C0A05 · Cobalt #1D4ED8 · Ice #F8FAFC · Sky #38BDF8
Stacks    3 per module (72 drop-in snippets)   Dependencies 0
Type      Switzer 400/500/600/700 · Commit Mono 400/700 — self-hosted WOFF2 data URIs, no font CDN
Live      https://5z9mxj.csb.app/   ·   editor https://codesandbox.io/s/5z9mxj
```

The previewer is a charcoal developer studio (`#09090B`): a centred editorial hero over a **live cord-wipe
diorama** (a medallion really swinging on a taut cord, clipping the stage diagonally between acid lime and
obsidian), a sticky family filter bar, a two-column card grid with 420 px live stages, a search field, and a
copy-code drawer carrying all 24 × 3 stacks.

## Core mechanics (extracted from SmartDuke's Pendulum Hero, rebuilt from scratch)

- **Grab-and-throw pendulum physics** — pointer drag captures the medallion, converts the pointer position to
  a cord angle `θ = atan2(dx, dy)`, samples release velocity (clamped ±6 rad/s) and integrates
  `disp'' = −7·disp − 1.1·disp'` with Δt clamped to 33 ms. The medallion settles back into an auto-sway
  `θ = sway · sin(2πt / period)` capped by stage geometry so it never leaves the card.
- **Cord-angle diagonal clip-path wipe** — the cord is the clip line. For direction `(sin θ, cos θ)` through
  anchor `K`, a Sutherland–Hodgman pass against the four stage corners keeps `side = sinθ·(y−Ky) − cosθ·(x−Kx) ≥ 0`
  (left of the cord) for the question / first-tone copy and the opposite half-space for the answer / second-tone
  copy and the colour-wipe layer. Output is emitted as `clip-path: polygon(…px …px)` and updated every frame.
- **Question → answer reveal** — one side of the cord carries the kinetic question, the other the bold answer.
  In the split-stage module the question cycles on each swing peak (velocity sign flip past 0.55 × sway).
- **Taut cord & grommet** — the cord ends at the rotating tile's top grommet (`center − dir · 0.56·tile`), so
  the attachment point tracks the tilt without a second transform chain.

## Family 01 — Pendulum & Physics Tiles

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 01 | Grab-and-throw swinging medallion | `grab-throw-swinging-medallion` | The flagship tile: a glossy dark medallion on a cord anchored off the top edge, swinging over a ghosted SWING wordmark. Drag and throw with real release velocity, gravity and damping; **← Kick / Kick →** inject ±3.3 rad/s, **Reset** zeroes throws. Angle readout, grip glow on hover, focus ring, arrow keys on the grab handle. |
| 02 | Diagonal cord-wipe split stage | `diagonal-cord-wipe-split-stage` | The full SmartDuke hero: acid lime + ink question on one side of the cord, obsidian + snow answer on the other, both clipped along the cord line every frame. Swinging back through each peak advances the question (4 copies, `Q 01 / 04`), or use **Next question →**; **← / →** nudge buttons and arrow keys. |
| 03 | Dual-pendulum Newton's cradle | `dual-pendulum-newtons-cradle` | Two glossy medallions (dark + lime) on a gantry rail. Equal-mass collision swaps angular velocity with restitution 0.96 — pull one aside or press **Lift left / Lift right** and momentum transfers across. **Auto** toggles the idle ticking; **Reset** parks both at rest. Hit counter and dual θ readouts. |
| 04 | Elastic tether badge | `elastic-tether-badge` | A glossy "ALL ACCESS · NO. 024" badge on an SVG bungee coil. Drag it anywhere in 2D — coil amplitude grows with tension, the serial numbers tick up, tension % and length read out. Release and both length (Hooke k = 34) and angle spring back with damped overshoot; **Pull** yanks it, **Snap** resets; arrow keys pull/stretch on keyboard. |
| 05 | Gravity-drop logo reveal | `gravity-drop-logo-reveal` | A logo tile free-falls from the top anchor (g = 2600 px/s²) on a paying-out cord while the SWERVE wordmark wipes in bottom-up (`clip-path: inset`). Lands with a specular flash, rebounds at restitution 0.34 and settles into damped pendulum sway. Auto-drops on mount, **Replay drop ↻** runs it again; grab to swing after landing. |
| 06 | Magnetic cord anchor | `magnetic-cord-anchor` | The anchor is a magnet plate riding a tick-marked top rail. Pointer movement slides it within ±28% of the stage and the shifting base forces the pendulum off-axis with real inertial torque (anchor acceleration / L). **Magnet · on/off** locks it to centre, **Centre** snaps it back with a spin, arrow keys move the magnet; drag the medallion directly too. |

## Family 02 — Kinetic Wipe & Clip-Path Reveals

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 07 | Cord-angle diagonal wipe headline | `cord-angle-diagonal-wipe-headline` | A giant three-line headline as two colour copies — "SWING THE LINE." ink-on-lime left of the cord, "CUT THE NOISE." snow-on-obsidian right of it. **−28° / 0° / +28°** presets lock the cord on a spring, **Auto** resumes the sway, or drag the medallion freely; the clip polygon follows every degree. |
| 08 | Question-to-answer sweep marquee | `question-answer-sweep-marquee` | Two rotated infinite marquee strips: "NEED A SITE? ✦ NEED A BRAND? ✦ …" on lime swaps for "WE GOT YOU. ✦" on obsidian. A diagonal blade (tilt 14° ± 8° from a swinging plumb needle) sweeps right-to-left via `clip-path` polygon in ~0.9 s. **Reveal answer → / ← Ask again**, **Pause / Play** (pauses the CSS marquee), auto-alternates every 3.4 s. |
| 09 | Curtain blade split card | `curtain-blade-split-card` | A before/after card ("NEED A REBRAND?" lime · "BRAND, DELIVERED." obsidian) split by a plumb-blade: a cord drops from a top pivot to a brass bob. Drag the bob sideways (or arrow keys) and the blade tilts from the pivot while both faces clip along its line. **Before / 50 · 50 / After** spring the bob to preset splits; live split % and tilt readouts. |
| 10 | Rotating beam spotlight wipe | `rotating-beam-spotlight-wipe` | A lamp at top-centre sweeps a ±21° wedge spotlight; everything inside the 9-point wedge polygon flips from the dark "WHO'S IN THE DARK?" face to the bright "STAY IN THE SPOTLIGHT." face. Move the pointer to aim (auto turns off), drag the lamp, **← / →** aim buttons, **Auto** resumes the sweep. |
| 11 | Elastic band accordion | `elastic-band-accordion` | A four-question FAQ cradled by a lime elastic band that spans the active item's base with spring sag (k = 60) and a medallion weight that swings from each jolt. Click or press Enter on a header, arrow keys move and open rows; open index and live band px readout. |
| 12 | Dual-tone inversion pill | `dual-tone-inversion-pill` | A CTA pill in two tones — lime/ink and obsidian/lime — inverted along the line of a tiny pendulum tick whose cord line is the clip. Hover tilts the tick, click swings it across on a spring to swap "Start a project" ↔ "Let's talk" and flip the tones behind a diagonal polygon. Three plan pills flip with a skewed sheen; tick angle and tone state readouts. |

## Family 03 — 3D Glossy Medallions & Tactile Tags

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 13 | Specular bevel tile with grommet | `specular-bevel-tile-grommet` | A beveled 3D tile on a steel grommet and short cord. Pointer movement drives a clearcoat specular (CSS `--sx/--sy`) and rotates the tile ±16° on a damped spring. **Gloss / Satin / Chrome** swatches swap the material (conic chrome + dark emboss), click or Enter spins it 360° on the grommet. Tilt and spin readouts. |
| 14 | Dynamic shadow-offset tag | `dynamic-shadow-offset-tag` | A glossy lime "TAG 24" swings over a lit grid floor. The cast shadow tracks everything: offset = light direction × (22 + elevation·0.42) + swing, blur = 7 + elevation·0.11, opacity and scale fall with height, skew follows the swing. **Lift / Lower** changes cord length, **Light → / ←** throws the shadow across the stage, drag the tag or use arrows; elevation, offset and blur readouts. |
| 15 | Tilt-responsive keychain badge | `tilt-responsive-keychain-badge` | A split ring and dashed chain links carry a thick 3D badge. Pointer movement rotates it on both axes (±22° / ±24°) while the mark and gloss sit on separate `translateZ` planes (18–26 px) and the chain swings with spring lag. Click the badge or the three face dots to swap **Member / Studio / Founder** (lime, sky, vermilion). Tilt readout. |
| 16 | Flippable brass tag | `flippable-brass-tag` | A brushed-brass conic tag embossed "SWERVE · KEEP SWINGING · EST. 2026" hung on a gold cord that meets the hole exactly. Hover peeks at the reverse with a ±13° tilt; click or **Flip 180° ↻** spins it on a spring (k = 90) to the stamped back — "NO. 024", laurel and seal — with the cord swaying as it turns. **Wobble** kicks the swing; side, flip count and angle readouts. |
| 17 | Foil-edge medallion | `foil-edge-medallion` | A dark medallion rimmed with a holographic conic foil (plus blurred aura and color-dodge overlay). Drag sideways to spin it with inertia (×0.985 friction), pointer movement slides the hue (±80°); **Aurora / Sunset / Glacier** swatches swap the foil stops, **Spin ↻** and arrow keys spin it. Spin and hue readouts. |
| 18 | Interactive customise drawer | `interactive-customise-drawer` | A live configurator: the swinging medallion preview on the left, a compact control drawer on the right — **Mark** (Ring / A / B), **Tone** (Lime / Vermilion / Cobalt, re-skinning the preview card and medallion), **Cord** (Taut solid / Coil dashed), **Shadow** (on/off) — with a summary line that reads back the whole configuration and a **Reset** button. |

## Family 04 — Hero & Nav Micro-Interactions

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 19 | Industry preset switcher pill | `industry-preset-switcher-pill` | A glass tablist of four industry presets — **Fitness, Coffee, Software, Fashion** — with an elastic sliding indicator (transform + width on a spring). Selecting a tab re-skins the preview stage below: colour story, diagonal cord wipe, question/answer copy, medallion letter and swatch label. Full tablist semantics: ArrowLeft / ArrowRight / Home / End with roving tabindex. |
| 20 | Live swing-speed slider | `live-swing-speed-slider` | A real `<input type="range">` (0×–3×, step 0.05) drives the pendulum period `3.4 / speed` live — 0× freezes the medallion mid-air. Custom lime track fill, hover and focus rings on the range itself, native arrow keys, **− / +** step buttons (0.25×), speed, period, geometry-capped amplitude and angle readouts. |
| 21 | Upload-your-mark dropzone tile | `upload-your-mark-dropzone-tile` | A dashed dropzone that accepts an SVG/PNG/JPEG/WebP logo by drag-drop or the **Upload mark** file picker and embosses it (as a data URL — no server) onto the hanging medallion's face. Sample chips **Ring / A / Bolt** apply built-ins in one click, **Reset** returns to the ring, dragging a file lights the tile. Mark readout shows the filename. |
| 22 | Kinetic word-cycle headline | `kinetic-word-cycle-headline` | A display headline — "WE MAKE [MOTION] MOVE." — where the word rides an acid-lime slab and cycles through **MOTION → BRANDS → WEBSITES → PRODUCTS** every 2.4 s. Each new word wipes across the slab along the line of a small swinging cord with a counterweight. Click the slab, **Next word →**, **Pause / Play**; index and state readouts. |
| 23 | Scroll-triggered pendulum impulse | `scroll-triggered-pendulum-impulse` | A scrollable four-step brief panel beside a hanging medallion. Every scroll tick inside the panel converts to an angular impulse (`clamp(Δscroll × 0.045, ±2.2)`) so flicking the brief whips the pendulum while spring physics settles it; the progress bar tracks the scroll. **Send pulse** fires one directly, **Reset** zeroes scroll and counter. Panel is focusable for keyboard scrolling. |
| 24 | Tactile sound-tick toggle | `tactile-sound-tick-toggle` | A medallion swings along a 15-tooth ratchet arc; every centre-crossing lights the active tooth, flashes a ring and increments the tick counter (visuals always on). The **SOUND** switch (role `switch`, muted by default) lazily creates an `AudioContext` on the first click and adds a tiny triangle-wave tick (1320 → 520 Hz, 60 ms exponential decay, no audio assets). **Reset ticks** zeroes the count. |

## Files

```
index.html              previewer (search, four family filters, code drawer, live cord-wipe hero)
styles.css              previewer theme — charcoal #09090B studio, acid-lime / sky / vermilion accents
app.js                  mounts cards as they approach the viewport, runs the hero diorama, opens the drawer
index.json              manifest: 24 components, 4 families, every code string
modules/{slug}.json     one record per component (html_css_js / tailwind / react_jsx)
src/_kit.js             mount() + code-string builder used by every module
src/registry.js         the pack's single source of truth in the browser
src/modules/{slug}.js   one module: meta, html, css, twHtml, twCss, setup(root)
styles/fonts.css        Switzer 400/500/600/700 + Commit Mono 400/700 — WOFF2 data URIs
build/build-index.mjs   rebuilds index.json + modules/*.json from the registry
verify/                 Chromium passes: verify, interact, hover-delta, snippets, tailwind,
                        live-full, live-shots, deploy, local-shots, desk-shots, dev.html, launch.mjs
sandbox.config.json     {"template":"static"}
```

## Using a module

```js
import { mount } from './src/modules/grab-throw-swinging-medallion.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root · inst.meta · inst.destroy()
```

Or copy a whole stack out of the drawer in the previewer:

```js
import { code } from './src/modules/grab-throw-swinging-medallion.js';

code.htmlCssJs; // wrapper + scoped CSS + script, one paste
code.tailwind;  // utilities for layout / colour / type + state CSS + the same setup
code.react;     // functional component, cleanup returned from useEffect
```

Every `setup(root)` is fully self-contained (no closure over module scope — data lives inside the function so
the serialised snippets run without the module around them) and returns a cleanup function; `mount()` calls it
on `destroy()` along with node and style removal. Every module honours `prefers-reduced-motion` (static rest
pose, springs disabled, drag/click/keyboard still functional), keeps its CSS scoped to its own root class, and
uses only CSS, inline SVG and — for the one sound module, opt-in — Web Audio. No external photography, icon
fonts or CDN requests.

## Design & type

- **Charcoal studio base**: `#09090B` root, `#18181B` panel, `#0C0D11` card gradient, `#F8FAFC` snow type,
  acid lime `#C6FF3D` primary accent, sky `#38BDF8` secondary, vermilion `#FF4D1C` reaction accent. Every
  module also carries its own two-tone colour story — Lime ↔ Obsidian, Vermilion ↔ Espresso, Cobalt ↔ Ice,
  plus the Coffee / Fashion presets in the switcher.
- **Motion vocabulary**: real pendulum integration (k = 7, damping 1.1), spring overshoot
  (`cubic-bezier(.2,1.5,.4,1)` and rAF springs), diagonal `clip-path: polygon()` wipes computed from the cord
  line, radial speculars driven by CSS custom properties, `translateZ` parallax layers, conic-gradient foil and
  brass, `stroke-dasharray` chain links, SVG arc ratchet.
- **Type**: **Switzer** (UI + display) and **Commit Mono** (labels, telemetry, code), embedded in
  `styles/fonts.css` as latin WOFF2 data URIs under the SIL Open Font License 1.1 — the page makes no font
  request to Google or anyone else.

## Search aliases & common typos

The manifest, module names, hints and this README are written so a search for any of the following finds the
right module even when words are misspelled, split or run together:

- **Grab-and-throw swinging medallion**: grab and throw, swinging medallion, pendulum tile, drag throw
  medallion, hanging tag physics, grab-throw-swinging-medallion, "swinging medallon", "drag and thorw",
  "pendulam tile", "grab throw tag".
- **Diagonal cord-wipe split stage**: cord wipe, split stage, diagonal wipe hero, question answer pendulum,
  clip-path cord, diagonal-cord-wipe-split-stage, "cord wip", "split stare", "diagnal wipe", "pendulum hero".
- **Dual-pendulum Newton's cradle**: newton's cradle, dual pendulum, momentum transfer, two pendulum tiles,
  collision pendulum, dual-pendulum-newtons-cradle, "newtons cradel", "dual pendulam", "momentum swop".
- **Elastic tether badge**: elastic tether, bungee badge, spring cord badge, stretchy tag, hooke's law cord,
  elastic-tether-badge, "elastic tether badg", "bunge cord", "stretchi badge".
- **Gravity-drop logo reveal**: gravity drop, falling logo, logo reveal drop, drop wordmark, gravity-drop-logo-reveal,
  "gravity drop logo reveel", "falling loggo", "drop reveal".
- **Magnetic cord anchor**: magnetic anchor, sliding anchor, magnetic pendulum, moving pivot, magnetic-cord-anchor,
  "magnetick cord", "anchhor slide", "magnetic pendulam".
- **Cord-angle diagonal wipe headline**: wipe headline, cord angle headline, diagonal text wipe, split headline,
  two-tone headline, cord-angle-diagonal-wipe-headline, "cord angel wipe", "headling wipe", "diagnal headline".
- **Question-to-answer sweep marquee**: sweep marquee, question answer marquee, reveal marquee, blade sweep,
  ticker wipe, question-answer-sweep-marquee, "marque sweeep", "queston answer", "reveel marquee".
- **Curtain blade split card**: curtain blade, split card, before after slider, plumb blade, bob split card,
  curtain-blade-split-card, "curtan blade", "split carde", "befor after slider".
- **Rotating beam spotlight wipe**: beam spotlight, spotlight wipe, rotating beam, searchlight reveal,
  wedge clip-path, rotating-beam-spotlight-wipe, "spotlite wipe", "rotatng beam", "beam spotlite".
- **Elastic band accordion**: elastic accordion, band accordion, FAQ spring accordion, rubber band accordion,
  elastic-band-accordion, "elastic acccordion", "acordion band", "springy accordian".
- **Dual-tone inversion pill**: inversion pill, dual tone pill, flip pill button, diagonal invert button,
  butterfly pill, dual-tone-inversion-pill, "invertion pill", "dual tone buton", "pill invert".
- **Specular bevel tile with grommet**: specular tile, bevel tile, glossy tile, grommet tag, 3D tile, gloss satin
  chrome, specular-bevel-tile-grommet, "specular bevel tiel", "glossy gromit", "bevel medallion".
- **Dynamic shadow-offset tag**: shadow offset, dynamic shadow, cast shadow tag, floating shadow, lift tag,
  dynamic-shadow-offset-tag, "shadow ofset", "dynmic shadow", "cast shadow tagg".
- **Tilt-responsive keychain badge**: keychain badge, tilt badge, 3D keychain, chain badge, tilt responsive tag,
  tilt-responsive-keychain-badge, "keychain badg", "tilt responsve", "3d keychane".
- **Flippable brass tag**: brass tag, flip tag, flippable tag, gold tag, metal tag flip, brass medallion,
  flippable-brass-tag, "flipable brass", "brss tag", "gold tagg flip".
- **Foil-edge medallion**: foil medallion, holographic medallion, holo rim, foil edge, aurora sunset glacier,
  foil-edge-medallion, "foil medalion", "holo edge", "holografik medallion".
- **Interactive customise drawer**: customise drawer, customizer panel, configurator, medallion builder,
  live preview controls, interactive-customise-drawer, "customise drawr", "customizer pannel", "configurater".
- **Industry preset switcher pill**: industry presets, preset switcher, glass tabs, industry tab bar,
  fitness coffee software fashion, industry-preset-switcher-pill, "preset swicher", "industry pill", "glass tabbs".
- **Live swing-speed slider**: swing speed, speed slider, pendulum slider, range speed control, tempo slider,
  live-swing-speed-slider, "swing sped", "slider speed pendulam", "range sliddr".
- **Upload-your-mark dropzone tile**: upload mark, dropzone tile, logo drop, file drop medallion, emboss logo,
  upload-your-mark-dropzone-tile, "dropzone tiel", "upload loggo", "drag drop mark".
- **Kinetic word-cycle headline**: word cycle, kinetic headline, rotating word, cycle headline, word swap,
  kinetic-word-cycle-headline, "word cycel", "kinitic headline", "cycling words".
- **Scroll-triggered pendulum impulse**: scroll impulse, scroll pendulum, scroll whip, scroll trigger pendulum,
  scroll-triggered-pendulum-impulse, "scrolltrigered pendulum", "scroll impuls", "scroll whip pendulam".
- **Tactile sound-tick toggle**: sound tick, tick toggle, ratchet sound, tactile toggle, web audio click,
  sound switch, tactile-sound-tick-toggle, "sound tick toggel", "ratchet soundd", "web audio tikk".
- **Family aliases**: "pendulum", "physics", "grab throw", "newton" → Family 01; "wipe", "clip-path", "reveal",
  "marquee", "spotlight", "accordion", "inversion" → Family 02; "medallion", "glossy", "3D tile", "tag",
  "brass", "foil", "keychain", "customise" → Family 03; "hero", "nav", "slider", "dropzone", "headline",
  "scroll", "sound" → Family 04.
- **Whole-pack aliases**: pendulum pack, kinetic wipe pack, SmartDuke pendulum hero, cord wipe components,
  pendulum medallion UI, kinetic clip-path pack, 24 pendulum components.

## What was verified

Local, headless Chromium (1440 × 900, 390 × 844 and 844 × 390):

- `verify/verify.mjs` — **64/64**: manifest 24 modules / 4 families of 6, `modules/` has 24 files, static
  sandbox config, no `package.json`, `styles.css` + `app.js` at root, previewer boots with 24 cards and 4
  groups, every module mounted with a real box and style sheet, family pills filter 6 each, All restores 24,
  search narrows to `grab-throw-swinging-medallion`, 24 × 3 drawer stacks, clipboard copy, Escape close,
  reduced-motion remount, zero console/page errors, and 0 px horizontal overflow at all three viewports.
- `verify/interact.mjs` — **126/126**: every module's own controls driven with state assertions — throw +
  drag + reset, question cycle + clip polygon change, cradle lift/collision hit/auto/reset, tether pull +
  drag + snap, gravity drop + replay, magnet pointer slide + lock + arrow keys, wipe-headline presets + auto,
  marquee sweep + pause + resume, curtain-blade presets + arrows + bob drag, beam auto/aim/left/auto, accordion
  open + ArrowDown focus, inversion pill click + plan pills, specular tilt + Chrome swap + spin, shadow
  lift/light/reset, keychain tilt + face cycle, brass flip + flip back + hover peek, foil swatch + spin + drag,
  customise mark/tone/cord/shadow/reset, preset tabs + arrow + Home, speed slider arrows/±/0×/2×, dropzone
  sample + drag-drop upload + reset, word cycle click/pause/auto/next, scroll impulse + pulse + reset, and
  sound switch on/off + tick counter + reset.
- `verify/hover-delta.mjs` — **24/24**: each module captured at rest, under the pointer and with keyboard
  focus; every module shows a visible pixel delta for hover and focus (threshold ≥ 0.08%).
- `verify/snippets.mjs` — **49/49**: every HTML/CSS/JS snippet mounted in an empty page, checked and
  destroyed (25 checks) and every React snippet parsed with Babel's JSX preset (24 checks).
- `verify/tailwind.mjs` — **24/24**: each Tailwind snippet mounted on the Play CDN with utilities applied
  and a real root box.
- `verify/deploy.mjs` — CodeSandbox Define API upload, 56 files, 3.7 MB (3,784 KB).

Live on `csb.app` (`verify/live-full.mjs https://5z9mxj.csb.app/`):

- **20/20 at 1440 × 900** — no horizontal overflow, 24 cards, all five filters, every module mounted in
  family batches with real boxes, 24 × 3 drawer stacks, clipboard copy, Escape close, zero app errors.
- **9/9 at 390 × 844** and **9/9 at 844 × 390** — no horizontal overflow, every family mounts on a small
  screen, 24 × 3 stacks in the drawer, drawer fits the viewport, search narrows to one, zero app errors.
- Delivery screenshots: `downloads/component-pack-pendulum-live.png` (hero + live cord-wipe diorama) and
  `downloads/component-pack-pendulum-modules.png` (Family 01 cards). No zip archive was created for this pack.
