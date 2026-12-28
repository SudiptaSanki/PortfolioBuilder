# Scrolltide — Liquid, Print & Kinetic UI

Twenty-four standalone, zero-dependency modules in four families of six: **liquid, optics & kinetic shaders**, **paper,
pixel & depth surfaces**, **tactile cards & media controls**, and **inputs, toggles & micro-flows**. Every module ships
three ways — **HTML + CSS + vanilla JS**, **Tailwind**, and **React / JSX** — generated from the same source the live
preview mounts. No build step, no `package.json`, no CDN, no copied code: every shader and control here is original,
written for this pack (Component Pack #17) and sharing no module, slug or implementation with Pack #16 or any earlier
pack.

```
Palette   Ground #08090C · Panel #11141B · Ink #F4F4F1 · Violet #A78BFA · Violet deep #6D28D9
          Lime #A3E635 · Lime deep #4D7C0F · Slate #64748B · Alarm #F87171
Stacks    3 per module (72 drop-in snippets)   Dependencies 0
Type      Switzer 400/500/600/700 · Commit Mono 400/700 — self-hosted WOFF2 data URIs, no font CDN
Live      https://9zqtnf.csb.app/   ·   editor https://codesandbox.io/s/9zqtnf
Pack      Component Pack #17 · 2026-12-24 · 56 deployed files / 2.94 MB
```

The previewer is a crisp dark developer index (`#08090C` ground, `#F4F4F1` ink, electric violet `#A78BFA` + signal lime
`#A3E635` accents): a **full-bleed live Canvas 2D nebula ribbon shader** runs behind a left-aligned masthead and a glass
**pack ledger** (four family rows plus a live `MOUNTED` tally and drift readout), followed by a sticky family filter
bar, a two-column card grid with 420 px live stages and a glass copy-code drawer carrying all 24 × 3 stacks. The static
card-grid skeleton in `index.html` reserves the exact grid height before the ES-module graph resolves, so the boot is
zero-shift (CLS 0.0004 desktop / 0.00003 landscape).

## Core mechanics

- **Canvas 2D shader loops** — every backdrop module sizes its canvas to `devicePixelRatio` (capped at 2), redraws from
  a single `draw(t)` function, and never allocates textures. Reduced motion draws one static frame
  (`prefers-reduced-motion: reduce`); an `IntersectionObserver` stops the rAF loop off-screen and restarts it on entry.
  Controls stay live in reduced-motion mode by redrawing the static frame on input.
- **Inverse-square metaball field** (`lava-lamp-metaballs`) — a low-resolution scalar grid (≈96 cells on the short
  side) sums six to nine orbs as `r² / d²`, thresholds at 1.0, maps halo → mid → hot cores with a bright inner rim and
  upscales with bilinear smoothing plus additive specular cores. The pointer pulls the nearest orbs; `Add orb` grows the
  lamp to nine before cycling back to six; the readout reports the field fill percentage.
- **Isometric voxel terrain** (`voxel-valley-iso`) — a 20 × 20 lattice of voxel columns sorted back-to-front by
  `gx + gy`. Heights come from three harmonic presets (`Valley`, `Ripple`, `Dune`); low ground is deep violet, ridges
  rise to electric violet and crests turn signal lime with a lit ridge stroke. Pointer X lifts a gaussian ridge that
  follows the cursor.
- **Multi-stop slat gradient** (`golden-hour-blinds`) — the stucco wall is baked once per resize (1,500 plaster speckles
  and 46 trowel arcs), then four stacked shadow/light gradients — one stop pair per slat — are rotated to the sun angle
  and swept by a phase that follows pointer X. Dust motes are tested against the lit phase of the same coordinate
  transform, so they only glint inside a light band.
- **Z-buffered ASCII torus** (`ascii-torus-field`) — 6,728 surface samples (116 × 58 around a R 1.0 / r 0.46 torus) are
  rotated on two axes, projected with perspective into a character grid (~100 × 31 cells at card size) and written
  through a depth + luminance buffer; glyphs come from ` .:-=+*#%@` (or ` .·oO0@`) and colours grade from violet shadow
  to pale ink to lime highlight. Text is drawn with integer font sizes and centred cells, so it stays crisp.
- **Gravity mesh** (`constellation-mesh-drift`) — 64–120 nodes with pairwise link tests each frame; pointer proximity
  accelerates nodes toward the cursor, draws lime links from the cursor and a click throws an expanding pulse ring that
  pushes nodes as it passes.
- **Ridge-split origami** (`paper-rosette-fold`) — 38 kite petals across four counter-rotating rings; each petal is
  cast as a blurred shadow, then drawn as two triangles split along its ridge (lit half / shaded half), with the petal
  nearest the pointer lifted off the sheet.
- **Quantised mosaic** (`pixel-mosaic-wave`) — every tile evaluates one sine phase offset by diagonal index and distance
  from the pointer and snaps to one of five flat ink tones; no gradients, no blur. `Sweep` adds a decaying phase kick.
- **Recursive quadtree** (`quad-split-grid`) — cells subdivide while their centre falls within 1.35 × their own size of
  the attractor point, down to the chosen depth (3–6); leaf fills and line weights deepen with depth and the leaf under
  the point ignites in lime. Pointer steers, click or `Pin point` locks, otherwise the point drifts on a Lissajous path.
- **Tail-projected streaks** (`star-rush-tunnel`) — 330 stars on a 3D cylinder; each streak spans from `z + tail` to `z`
  (`tail` 0.052 cruise / 0.16 warp) so streaks lengthen as stars approach. Six hexagonal aperture rings rush outward
  and the vanishing point follows the pointer.
- **Depth-sorted double helix** (`bead-helix-strand`) — 26 rungs × 2 beads sorted by `sin(angle)` each frame; depth
  drives radius, alpha, halo size and specular pin. Rungs are hairlines graded violet → lime; pointer tilts the phase.
- **Spring block matrix** (`porcelain-block-swell`) — 49 CSS-shaded blocks; a single rAF loop integrates `accel =
  (target − k)·170 − v·21` per block toward a gaussian proximity target plus ripple and impulse fields, writing only a
  `--k` custom property that drives transform and glaze opacity. Loops stop once every block has settled.
- **Sloshing water tank** (`ebb-water-tank-card`) — the surface angle is a spring (`k 150, d 9.5`) that overshoots when
  the pointer moves, while the crest rides two travelling sines whose amplitude feeds back from angular velocity.
  Bubbles, additive light shafts and a lime meniscus sit inside the clipped water body.
- **Simulated transport** (`swell-wave-player`) — 56 rounded bars per track generated from a seeded envelope; the
  played side ignites lime, bars near the playhead breathe while playing, and pointer capture on the canvas scrubs
  (click, drag, or Arrow / Home / End keys). Nothing autoplays; Prev / Next reload each track's own waveform and length.
- **3D drum detents** (`brew-drum-carousel`) — five cards on a cylinder (`rotateY i·72° translateZ R`); pointer drag
  sets angle directly, release snaps to the nearest 72° with a spring (`k 190, d 17`) and a one-shot scale pulse at the
  detent. Arrow keys work when the card has focus; the front card takes `aria-current`.
- **Perspective flap fold** (`horizon-fold-card`) — two hinged flaps (`rotateX ∓106°` around the horizon line) over a
  hidden spec sheet; mouse/pen `pointerenter` sets `.is-hover` (hover preview), click pins `.is-open`, Escape folds.
- **Specimen deck** (`clutch-specimen-deck`) — five cards in 3D stack positions; clicking/swiping the top card swings it
  out on `rotateY(−104°)` and re-files it at the back, dragging under 46 px snaps it home.
- **Cross-fading ink** (`palimpsest-rewrite-note`) — draft and final layers share one grid cell; switching toggles
  `.is-on` and each line rises with a 60 ms stagger (`transition-delay` per paragraph). `Mark edits` highlights the
  three changed spans.
- **Procedural moon glyphs** (`ephemeris-moon-calendar`) — phase fraction `f = (days / 29.530588853) % 1` from the
  2000-01-06 18:14 UTC new moon; each day renders an SVG disc plus a terminator arc whose `rx = |cos(2πf)|·R` and sweep
  flag flip at the quarters. Arrow keys step ±1 day or ±7 days across month boundaries.
- **Radiogroup picker** (`sample-board-picker`) — five CSS-textured swatches (steel grain, linen crosshatch, split
  slate, oak stripes, translucent glass) with roving tabindex, arrow keys, a raised lime ring and check pip.
- **Zipper accordion** (`pouch-zipper-collapse`) — each section opens on `grid-template-rows: 0fr → 1fr` while two
  staggered tooth rows part 4 px and the slider pull travels `left: calc(100% − 22px)`; one compartment open at a time.
- **Dye-bleed tabs** (`mordant-dye-tabs`) — one indicator pill reads `--mdt-a/--mdt-b/--mdt-ink` from the selected tab,
  glides on a soft landing curve, and triggers a blurred `.fx-mdt__bloom` keyframe that wicks outward and fades.
- **Chalk sweep** (`duster-chalk-clear`) — a 560 ms rAF front clips the textarea behind `inset(0 0 0 var(--sweep))`,
  empties it at the midpoint and throws ~160 additive chalk motes off the eraser with a bright band.
- **Safe-triangle submenu** (`leeway-safe-submenu`) — the last point inside the trigger and the two near corners of the
  submenu form a triangle; pointer moves inside it (or inside either panel) cancel the 300 ms close timer, and a dashed
  lime ghost polygon draws that leeway live. Click pins for touch; Enter/ArrowDown/Escape work from the keyboard.

## Family 01 — Liquid, Optics & Kinetic Shaders

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 01 | Nebula band flow | `nebula-band-flow` | Five aurora ribbons drift across 90 twinkling stars. Each band is a sine-warped gradient sheet (`topY` from three summed sines) with a bright crest thread and 6 sparkle flecks. Pointer X skews the stack; `Lime aurora` swaps violet for signal lime; `Pause`. Readout: `5 BANDS · VIOLET · DRIFT ±°`. |
| 02 | Lava lamp metaballs | `lava-lamp-metaballs` | Six to nine orbs on analytic Lissajous paths summed as `r²/d²` on a low-res field and thresholded at 1.0, upscaled smooth, with wet specular cores and a glass gloss arc. The pointer pulls orbs within range. `Add orb` adds one (nine max, then resets to six), `Lime heat` swaps palette, `Pause`. Readout: `N ORBS · VIOLET · FILL %`. |
| 03 | Voxel valley iso | `voxel-valley-iso` | 400 isometric voxel columns sorted back-to-front, heights from `Valley / Ripple / Dune` harmonics; columns shaded by height with dark left face, lighter right face and a lime crest stroke. Pointer X lifts a gaussian ridge; `Mode` cycles presets; `Pause`. Readout: `400 VOXELS · MODE · PEAK n`. |
| 04 | Golden hour blinds | `golden-hour-blinds` | Warm diagonal Venetian-blind slats sliding across a baked stucco wall (speckle + trowel arcs + window-frame shadow). One multi-stop shadow gradient and one additive light gradient per frame, soft penumbra, dust motes glinting only inside lit bands. Pointer shifts phase and leans the angle; `Angle` cycles 32° / 18° / 44°; `Dusk light` swaps golden for rose. Readout: `N SLATS · ANGLE · GOLDEN`. |
| 05 | ASCII torus field | `ascii-torus-field` | A rotating donut rasterised into monospace glyphs: 6,728 torus samples, two-axis rotation, perspective projection, z-buffer plus luminance buffer, directional light + tight specular, ramp ` .:-=+*#%@` or ` .·oO0@`, colours violet → pale → lime. Pointer tilts; `Reverse spin`, `Glyph ramp`, `Pause`. Readout: `COLS × ROWS GRID · ANGLE ° · N GLYPHS`. |
| 06 | Constellation mesh drift | `constellation-mesh-drift` | 64 drifting nodes wired by pairwise hairlines under a reach of 110 / 150 / 195 px; pointer gravity bends nearby nodes and joins the mesh in lime; a click sends an expanding pulse ring that pushes nodes outward. `Reach` cycles, `Add node` grows to 120 then reseeds, `Pause`. Readout: `N NODES · N LINKS · REACH px`. |

## Family 02 — Paper, Pixel & Depth Surfaces

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 07 | Paper rosette fold | `paper-rosette-fold` | A 38-petal origami rosette in four counter-rotating rings (12 / 12 / 8 / 6); every kite petal casts a blurred shadow and splits along its ridge into a lit half and a shaded half; the petal nearest the pointer lifts off the sheet. `Turn 15°` steps the fold on a spring, `Fold tone` flips the lit side, `Pause`. Readout: `38 PETALS · TURN ° · LIT LEFT`. |
| 08 | Pixel mosaic wave | `pixel-mosaic-wave` | A crisp grid of mosaic tiles (≈20 × 12 at card size) flipping between five flat ink tones in a diagonal sine ripple offset by distance from the pointer; a few checker tiles invert for pixel texture, the hottest tiles get a white top highlight. `Sweep` fires a decaying phase kick, `Lime mosaic` swaps palette, `Pause`. Readout: `N TILES · VIOLET · SWEEPS n`. |
| 09 | Quad split grid | `quad-split-grid` | A recursive quadtree from one full-bleed cell: cells split while their centre lies within 1.35 × their size of the attractor, down to depth 3–6. Leaf fills and line weights deepen with depth, the leaf under the point ignites lime, a crosshair marks the point. Pointer steers; click or `Pin point` locks; `Depth` cycles; `Pause`. Readout: `N CELLS · DEPTH d (USED u) · DRIFT`. |
| 10 | Star rush tunnel | `star-rush-tunnel` | 330 depth-projected stars streaking down a hexagonal tunnel; each streak spans `z + tail` → `z` so Warp stretches and heats them lime while Cruise keeps them short violet. Six aperture rings rush outward; pointer steers the vanishing point. `Warp speed`, `Rings off`, `Pause`. Readout: `330 STARS · CRUISE · Z n`. |
| 11 | Bead helix strand | `bead-helix-strand` | A double helix of 52 luminous beads (26 rungs, one violet + one lime each) rotating around a vertical axis; depth drives radius, alpha, halo and specular pin, rungs are gradient hairlines, all beads depth-sorted each frame. Pointer tilts the axis; `Reverse spin`, `Rungs off`, `Pause`. Readout: `52 BEADS · TWIST 6.0 · SPIN ±`. |
| 12 | Porcelain block swell | `porcelain-block-swell` | A 49-block architectural ceramic matrix (13 × 4 with three cut-outs); one rAF loop springs each block (`k 170, d 21`) toward a gaussian proximity target plus ripple/impulse fields, driving `--k` for lift, scale and glaze. `Ripple` fires a diagonal wave, `Cobalt glaze` swaps porcelain for cobalt, `Settle` returns to rest; tapping a block pops it. Readout: `49 BLOCKS · SWELL % · PORCELAIN`. |

## Family 03 — Tactile Cards & Media Controls

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 13 | Ebb water tank card | `ebb-water-tank-card` | A reservoir card with a glass tank of sloshing water. Pointer X tilts the surface on a spring (`k 150, d 9.5`) that lags and overshoots; the crest rides two travelling sines with a lime meniscus, light shafts, bubbles and a 20–80 tick ladder. `Top up +12%` raises the level (wraps to 36% past 90%), `Slosh` kicks the spring. Readout: `LEVEL % · TILT ±°`. |
| 14 | Swell wave player | `swell-wave-player` | A minimal track player with a live waveform scrubber: 56 rounded bars generated from a seeded envelope per track; played bars ignite lime, the bar under the playhead gets a halo, unplayed bars breathe while the simulated transport runs. Nothing autoplays. `Play / Pause`, `Prev`, `Next`, click-or-drag scrubbing, Arrow / Home / End keys on the slider. Readout: `TRACK n / 3 · PAUSED`. |
| 15 | Brew drum carousel | `brew-drum-carousel` | Five brew-method cards on a 3D cylinder (Pour Over, Cold Drip, French Press, Moka Pot, Siphon) at 72° steps. Drag the drum with pointer capture, or press `Prev` / `Next`; release snaps to the nearest detent on a spring (`k 190, d 17`) with a one-shot scale pulse. The front card brightens and takes `aria-current`. Readout: `NAME · n / 5 · SNAP °`. |
| 16 | Horizon fold card | `horizon-fold-card` | A field-lantern card split along a horizon line: a dusk landscape flap on top, the title flap below, a five-row spec sheet hidden beneath. Mouse/pen hover or tap folds both flaps on `rotateX(∓106°)` in 1,100 px perspective; click pins it, `Unfold card` toggles, Escape folds back. Readout: `FOLDED / UNFOLDED · 5 SPEC ROWS`. |
| 17 | Clutch specimen deck | `clutch-specimen-deck` | Five archive specimen cards (Birch leaf, Cowrie shell, Quartz point, Moth wing, River stone) each with its own inline SVG drawing, stacked in 3D perspective. Click the top card, press `Flip top` or swipe it > 46 px and it swings out on `rotateY(−104°)` and re-files at the back while the rest fan forward; `Shuffle` reorders the tail, Space / ArrowRight / ArrowLeft work on the deck. Readout: `NAME · 1 / 5 · FLIPS n`. |
| 18 | Palimpsest rewrite note | `palimpsest-rewrite-note` | An editorial note card with two stacked ink layers: the marked-up draft (dust-rose strikethroughs, lime insertions) and the clean final. `Draft / Final` cross-fades the layers while incoming lines rise with a 60 ms stagger; `Mark edits` underlines the three changed spans. Readout: `DRAFT / FINAL · 3 EDITS · n WORDS`. |

## Family 04 — Inputs, Toggles & Micro-Flows

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 19 | Ephemeris moon calendar | `ephemeris-moon-calendar` | A compact month calendar whose day cells each carry a procedural moon-phase SVG (disc + terminator arc whose `rx` and sweep flip at the quarters) computed from the synodic month since 2000-01-06 18:14 UTC. Month arrows rebuild the grid; clicking a day selects it; Arrow keys step a day or a week across month edges; today is marked in lime. Readout: `DEC 24 · FULL MOON · 100%`. |
| 20 | Sample board picker | `sample-board-picker` | Five tactile material swatches — Brushed Steel, Linen, Slate, Oak, Glass — built from pure CSS textures inside a `radiogroup` with roving tabindex and Arrow / Home / End keys. The selected swatch lifts on a lime ring with a check pip and updates the sample card (code, name, finish, note). Readout: `SELECTED · LINEN · S-02`. |
| 21 | Pouch zipper collapse | `pouch-zipper-collapse` | A pack-list accordion of three compartments, each with a tactile zipper track (two staggered tooth rows + slider pull). Opening a section animates `grid-template-rows: 0fr → 1fr`, parts the teeth ±4 px, slides the pull across and lifts the item list in; only one compartment stays unzipped. Headers carry `aria-expanded` / `aria-controls`. Readout: `OPEN 0n · NAME`. |
| 22 | Mordant dye tabs | `mordant-dye-tabs` | A linen-textured tab bar of four natural dyes (Indigo, Madder, Weld, Logwood) with one indicator pill that carries each dye's colour and glides on a soft landing curve; every selection fires a blurred bloom that wicks outward and fades. Full tablist semantics (roving tabindex, Arrow / Home / End), panels carry matching swatch chips. Readout: `MADDER · 02 / 04 · BLEEDS n`. |
| 23 | Duster chalk clear | `duster-chalk-clear` | A chalkboard note field with a live textarea. `Clear field` runs a 560 ms sweep: the text clips behind the moving front, empties at the midpoint, and ~160 additive chalk motes plus a bright band fly off the eraser. `Rewrite` restores the sample line; typing keeps the character count live. Readout: `CHARS n · SWEEPS n`. |
| 24 | Leeway safe submenu | `leeway-safe-submenu` | A compact nav (Studio, Archive, Contact) with two hover submenus that stay open while the pointer travels diagonally toward them: the last trigger point plus the two near submenu corners form a safe triangle guarded by a 300 ms grace, drawn live as a dashed lime ghost polygon. Click pins for touch; Enter / ArrowDown opens from the keyboard and focuses the first item; Escape closes. Readout: `OPEN · STUDIO · TRIANGLE HELD n`. |

## Files

```
index.html              previewer (static grid skeleton, search, family filters, code drawer, full-bleed nebula hero)
styles.css              previewer theme — #08090C ground, #F4F4F1 ink, violet #A78BFA + lime #A3E635 accents
app.js                  mounts cards near the viewport (max 5 live desktop / 3 phone), runs the hero nebula, drawer
index.json              manifest: 24 components, 4 families, every code string
modules/{slug}.json     one record per component (html_css_js / tailwind / react_jsx)
src/_kit.js             mount() + code-string builder used by every module
src/registry.js         the pack's single source of truth in the browser
src/modules/{slug}.js   one module: meta, html, css, twHtml, twCss, setup(root)
styles/fonts.css        Switzer 400/500/600/700 + Commit Mono 400/700 — WOFF2 data URIs
build/build-index.mjs   rebuilds index.json + modules/*.json from the registry
verify/                 Chromium passes: verify, interact, hover-delta, snippets, tailwind,
                        live-full, live-shots, local-shots, deploy, dev.html, launch.mjs
sandbox.config.json     {"template":"static"}
```

## Using a module

```js
import { mount } from './src/modules/nebula-band-flow.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root · inst.meta · inst.destroy()
```

Or copy a whole stack out of the drawer in the previewer:

```js
import { code } from './src/modules/nebula-band-flow.js';

code.htmlCssJs; // wrapper + scoped CSS + script, one paste
code.tailwind;  // utilities for layout / colour / type + state CSS + the same setup
code.react;     // functional component, cleanup returned from useEffect
```

Every `setup(root)` is fully self-contained (no closure over module scope — all data and helpers live inside the
function so the serialised snippets run without the module around them) and returns a cleanup function; `mount()`
calls it on `destroy()` along with node and style removal. Every module honours `prefers-reduced-motion` (static rest
pose, no springs or loops, controls still functional), keeps its CSS scoped to its own root class, wraps hover-only
styles in `@media (hover: hover)`, sets `-webkit-tap-highlight-color: transparent`, uses `overscroll-behavior: contain`
on the scrollable drawer, never starts an animation from `scale(0)` or `ease-in`, keeps controls at ≥ 44 px, and uses
`font-variant-numeric: tabular-nums` on every counter readout. No external photography, icon fonts or CDN requests.

## Design & type

- **Dark studio palette**: `#08090C` ground, `#11141B` panel, `#F4F4F1` ink, electric violet `#A78BFA` primary accent,
  signal lime `#A3E635` secondary, slate `#64748B`, alarm `#F87171` used only for the draft strikethroughs. Each module
  owns a tight two-tone story (violet ↔ lime, porcelain ↔ cobalt, indigo ↔ madder ↔ weld ↔ logwood, chalk ↔ slate,
  violet ↔ rose on the dusk blinds) on the same ground.
- **Motion vocabulary**: Canvas 2D scalar fields, depth-sorted point clouds, additive streak compositing, multi-stop
  gradient slats, quantised sine tiles, recursive quadtree, rAF springs with clamped Δt, perspective flap folds, 3D
  drum detents, SVG terminator arcs, CSS grid-row reveals, staggered cross-fades, and a real safe-triangle pointer
  geometry check.
- **Craft rules applied** (`ui-skills-craft-rules.md`): concentric radii on nested cards/drawers, shadows for elevation
  with borders for structure, hover only on hover-capable pointers (or mouse/pen `pointerType`), `overscroll-behavior:
  contain` on the drawer, instant `:focus-visible` rings, `text-wrap: balance` on headings and `pretty` on copy,
  `tabular-nums` on all counters, ≥ 44 px touch targets, no `ease-in` openings, no `scale(0)` starts, and fixed
  card-foot / group-head heights plus a static grid skeleton for zero layout shift.
- **Type**: **Switzer** (UI + display) and **Commit Mono** (labels, telemetry, code), embedded in `styles/fonts.css` as
  latin WOFF2 data URIs under the SIL Open Font License 1.1 — the page makes no font request to Google or anyone else.
  Fonts use `font-display: block` so text appears once and never reflows mid-load.

## Search aliases & common typos

The manifest, module names, hints and this README are written so a search for any of the following finds the right
module even when words are misspelled, split or run together:

- **Nebula band flow**: nebula bands, aurora ribbons, band flow, ribbon shader, aurora shader, nebula-band-flow,
  "nebula band", "aurora ribons", "nebular bands", "flowing aurora", "ribbon bands".
- **Lava lamp metaballs**: lava lamp, metaballs, metaball field, molten blobs, merging orbs, lava-lamp-metaballs, "lava
  lamp metabals", "meta balls", "molten metaball", "glowing blobs".
- **Voxel valley iso**: voxel valley, isometric voxels, iso terrain, voxel waves, iso valley, voxel-valley-iso, "isometrik
  voxels", "voxel valey", "iso voxel terrain", "voxel hills".
- **Golden hour blinds**: golden hour, venetian blinds, blind slats, sunlight slats, wall shadows, golden-hour-blinds,
  "golden hour blindes", "blind slat shadow", "sunlit blinds", "venetian shader".
- **ASCII torus field**: ascii torus, ascii donut, donut ascii, character torus, ascii 3d, ascii-torus-field, "ascii
  donut shader", "asci torus", "torus glyphs", "text donut".
- **Constellation mesh drift**: constellation mesh, node mesh, particle network, star mesh, gravity mesh,
  constellation-mesh-drift, "constelation mesh", "node edge starfield", "mesh drift", "connected dots".
- **Paper rosette fold**: paper rosette, origami rosette, folded petals, paper flower, rosette fold, paper-rosette-fold,
  "paper rosace", "oragami rosette", "folded paper petals", "rosette petals".
- **Pixel mosaic wave**: pixel mosaic, mosaic wave, tile wave, pixel tiles, mosaic ripple, pixel-mosaic-wave, "pixle
  mosaic", "mossaic tiles", "tile flip wave", "pixel grid wave".
- **Quad split grid**: quad split, quadtree grid, recursive grid, subdividing grid, split grid, quad-split-grid, "quad
  tree grid", "quadtree", "recursive split grid", "sub division grid".
- **Star rush tunnel**: star rush, star tunnel, warp tunnel, star streaks, hyperspace tunnel, star-rush-tunnel, "star
  tunnell", "warp speed stars", "star streak tunnel", "hyperspace stars".
- **Bead helix strand**: bead helix, double helix, dna beads, helix strand, bead strand, bead-helix-strand, "beed helix",
  "dna helix beads", "double helix shader", "helix beads".
- **Porcelain block swell**: porcelain blocks, ceramic blocks, block swell, tile matrix, blocks hover, porcelain-block-swell,
  "porcelan blocks", "ceramic block grid", "swelling blocks", "block matrix".
- **Ebb water tank card**: water tank card, sloshing water, water level card, reservoir card, ebb tank, ebb-water-tank-card,
  "water tank slosh", "sloshing card", "tank card", "reservoir water card".
- **Swell wave player**: wave player, audio player card, waveform scrubber, track player, wave scrub, swell-wave-player,
  "audio wave player", "waveform player", "music player card", "scrubber wave".
- **Brew drum carousel**: brew drum, drum carousel, rotating card switch, 3d carousel, snap detent, brew-drum-carousel,
  "drum carosel", "3d card drum", "carousel detent", "rotating cards".
- **Horizon fold card**: horizon fold, fold card, split card, flap card, unfolding card, horizon-fold-card, "horison
  fold", "fold out card", "spec sheet card", "perspective flap".
- **Clutch specimen deck**: specimen deck, card deck, flipping deck, clutch deck, stack flip, clutch-specimen-deck,
  "specimin deck", "flip card deck", "card stack flip", "specimen cards".
- **Palimpsest rewrite note**: rewrite note, draft vs final, cross-fade note, tracked changes, palimpsest note,
  palimpsest-rewrite-note, "draft final card", "editors note card", "rewrite ink", "track changes note".
- **Ephemeris moon calendar**: moon calendar, moon phases, lunar calendar, phase glyphs, moon picker, ephemeris-moon-calendar,
  "moon calender", "lunar calander", "moon phase picker", "ephemeris calendar".
- **Sample board picker**: sample board, material picker, swatches, swatch picker, finish picker, sample-board-picker,
  "swatch picker", "material swatch", "sample board", "fabric picker".
- **Pouch zipper collapse**: zipper accordion, zipper collapse, accordion zipper, zip reveal, pouch accordion,
  pouch-zipper-collapse, "ziper accordion", "zip accordian", "accordion zip", "collapsible zipper".
- **Mordant dye tabs**: dye tabs, mordant tabs, linen tabs, ink bleed tabs, dye indicator, mordant-dye-tabs, "dye tab",
  "linen tab bar", "bleed tabs", "dye bleeds".
- **Duster chalk clear**: chalk clear, duster clear, chalk sweep, clear field, erase sweep, duster-chalk-clear, "chalk
  erase", "dust sweep clear", "clear text sweep", "chalkboard clear".
- **Leeway safe submenu**: safe triangle, submenu hover, safe submenu, mega menu, hover menu, leeway-safe-submenu, "safe
  triangel menu", "submenu hover safe", "mega menu hover", "diagonal menu".
- **Family aliases**: "shader", "canvas", "aurora", "metaball", "voxel", "blinds", "ascii", "torus", "constellation",
  "mesh" → Family 01; "rosette", "origami", "mosaic", "pixel", "quadtree", "grid", "tunnel", "warp", "helix", "beads",
  "porcelain", "ceramic" → Family 02; "card", "water", "tank", "player", "audio", "wave", "drum", "carousel", "fold",
  "deck", "note", "draft" → Family 03; "moon", "calendar", "sample", "swatch", "zipper", "accordion", "dye", "tabs",
  "chalk", "clear", "submenu", "menu" → Family 04.
- **Whole-pack aliases**: scrolltide pack 17, scrolltide kinetic, scrolltide liquid print kinetic, liquid print kinetic ui,
  pack 17, component pack 17, liquid shaders pack, print and kinetic pack, 24 kinetic components, "scroll tide kinetic",
  "pack sevnteen", "liquid print and cinetic".
- **Neighbouring packs**: Pack 16 is `component-packs/2026-12-24-scrolltide-shaders-pack/` (cyan/amber, glass bars
  caustics, sunlens nav, enamel drop tabs, wax seal, dot globe). Nothing in this pack reuses a module, slug, name or
  implementation from it or from packs #1–#15.

## What was verified

Local, headless Chromium (1440 × 900, 390 × 844 and 844 × 390):

- `verify/verify.mjs` — **67/67**: manifest 24 modules / 4 families of 6, `modules/` has 24 files, static sandbox
  config, no `package.json`, `styles.css` + `app.js` at root, previewer boots with 24 cards and 4 groups, every module
  mounted with a real box and style sheet, family pills filter 6 each, All restores 24, search narrows to
  `nebula-band-flow`, 24 × 3 drawer stacks, clipboard copy, Escape close, reduced-motion remount, zero console/page
  errors, CLS < 0.02 (measured 0.0004 desktop, 0.00003 landscape) and 0 px horizontal overflow at all three viewports.
- `verify/interact.mjs` — **128/128**: every module's own controls driven with state assertions — nebula tone/tilt/pause,
  lava add/tone/pause, voxel mode/pointer/pause, blinds angle/tone/pause, ascii spin/ramp/pause, constellation reach/add/
  click/pause, rosette turn/tone/pause, mosaic sweep/palette/pause, quad depth/pointer/pin/pause, tunnel warp/rings/pause,
  helix reverse/rungs/pause, porcelain pointer swell/ripple/cobalt/settle, water-tank tilt/top-up/slosh, player play/next/
  pause/scrub/prev, brew-drum next/prev/drag-detent, horizon-fold unfold/Escape/hover, specimen-deck flip/click/shuffle,
  rewrite-note final/mark/draft, moon-calendar select/next-month/prev-month/arrow-key, sample-board pick/arrow-key,
  zipper open/close toggle, dye-tabs click/ArrowRight/bleed, chalk clear/rewrite/typing, and safe-submenu hover/diagonal-
  travel/grace-close/pick/keyboard-open/Escape.
- `verify/hover-delta.mjs` — **24/24**: each module captured at rest, under the pointer and with keyboard focus;
  every module shows a visible pixel delta for hover or focus (threshold ≥ 0.08%).
- `verify/snippets.mjs` — **49/49**: every HTML/CSS/JS snippet mounted in an empty page, checked and destroyed (24 + 1
  checks) and every React snippet parsed with Babel's JSX preset (24 checks).
- `verify/tailwind.mjs` — **24/24**: each Tailwind snippet mounted on the local Play CDN copy with utilities applied and
  a real root box.
- `verify/deploy.mjs` — CodeSandbox Define API upload, **56 files, 2,938 KB** → `https://9zqtnf.csb.app/`
  (editor `https://codesandbox.io/s/9zqtnf`).

Live on `csb.app` (`verify/live-full.mjs https://9zqtnf.csb.app/`):

- **20/20 at 1440 × 900** — no horizontal overflow, 24 cards, 4 groups, all five filters, every module mounted in
  family batches with real boxes, 24 × 3 drawer stacks, clipboard copy, Escape close, zero app errors.
- **9/9 at 390 × 844** and **9/9 at 844 × 390** — no horizontal overflow, every family mounts on a small screen,
  24 × 3 stacks in the drawer, drawer fits the viewport, search narrows to one, zero app errors.
- Delivery screenshots: `downloads/component-pack-scrolltide-17-live.png` (hero: masthead + pack ledger over the live
  nebula shader) and `downloads/component-pack-scrolltide-17-modules.png` (Family 01 nebula + metaballs stacked over
  Family 03 water tank + wave player), with single-family clips `component-pack-scrolltide-17-family01.png` and
  `component-pack-scrolltide-17-family03.png`. No zip archive was created for this pack.
