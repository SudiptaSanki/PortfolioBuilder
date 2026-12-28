# Scrolltide — Shaders & Tactile UI

Twenty-four standalone, zero-dependency modules in four families of six: **glass & elastic backdrops**, **ASCII, paper,
pixel & light backdrops**, **nav, tabs & CTA controls**, and **surface & signature controls**. Every module ships three
ways — **HTML + CSS + vanilla JS**, **Tailwind**, and **React / JSX** — generated from the same source the live preview
mounts. No build step, no `package.json`, no CDN, no copied code: every shader and control here is original, inspired
only by the concept vocabulary of Scrolltide's shader and component catalogue (glass bars, glass drops, block equalizer,
flat tide, incense plume, ASCII sonar, paper ridges, LED wall, cathedral beams, embers, pixel dissolve, dot ribbon;
sunlens, enamel drop, followspot, prism key, fare slide, shred, blot, dapple, vellum, sateen, cosign, origin).

```
Palette   Ground #08090C · Panel #11141B · Ink #F4F4F1 · Cyan #22D3EE · Cyan deep #0E7490
          Amber #F59E0B · Amber deep #B45309 · Slate #64748B · Alarm #F87171
Stacks    3 per module (72 drop-in snippets)   Dependencies 0
Type      Switzer 400/500/600/700 · Commit Mono 400/700 — self-hosted WOFF2 data URIs, no font CDN
Live      https://s2zfhs.csb.app/   ·   editor https://codesandbox.io/s/s2zfhs
Pack      Component Pack #16 · 2026-12-24 · 56 deployed files / 2.79 MB
```

The previewer is a crisp dark developer index (`#08090C` ground, `#F4F4F1` ink, electric cyan `#22D3EE` + warm amber
`#F59E0B` accents): a centred editorial hero over a **live Canvas 2D glass-bar caustics diorama** (eleven frosted
bars refracting drifting caustic bands and fine light threads in front of an amber disc, with a low tide ribbon and
pointer tilt), a sticky family filter bar, a two-column card grid with 420 px live stages, a search field, and a
glass copy-code drawer carrying all 24 × 3 stacks.

## Core mechanics

- **Canvas 2D shader loops** — every backdrop module sizes its canvas to `devicePixelRatio` (capped at 2), redraws
  from a single `draw(t)` function, and never allocates textures. Reduced motion draws one static frame
  (`prefers-reduced-motion: reduce`); an `IntersectionObserver` stops the rAF loop off-screen and restarts it on
  entry. Controls stay live in reduced-motion mode by redrawing the static frame on input.
- **Density-field smoke** (`smoke-incense-plume`) — a 72 × 96 `Float32Array` grid; density is emitted at the incense
  tip, advected through a morphing velocity field (`u = 17·sin(0.155y − 0.8t) + 9·sin(0.21x + 0.55t)`,
  `v = −54 + 12·cos(0.17x + 0.7t) − 9·sin(0.13y − 0.4t)`) with bilinear sampling, dissipated `0.9875` per step, and
  upscaled with smoothing + `lighter` compositing.
- **Depth-sorted dot ribbon** (`particles-dot-ribbon`) — 64 columns × 7 dots on a 3D sine curve; the cross-section
  rotates with `φ = 2π·twist·u + 1.25t`, points are perspective-scaled and sorted back-to-front each frame; far dots
  dim to teal, near dots brighten to ink, the spine stays amber.
- **Hash-threshold tile dissolve** (`pixel-dissolve-wipe`) — two pre-rendered plates; each of 28 × 16 tiles owns a
  threshold `fract(sin(12.9898i + 78.233j + 4.1414)·43758.5453)` biased left-to-right and top-to-bottom, so progress
  pops tiles from plate A to plate B with a short inset-scale settle.
- **Single-piece ASCII sonar** (`ascii-sonar-type`) — a monospace grid samples a ring field of up to seven pulses
  (`sin((d − 168·age)·0.15)·exp(−|d − front|·0.036)·exp(−0.72·age)`) and maps intensity to the ramp ` .:-=+*#%@`
  (slate → cyan → ink → amber at the crest); pointer travel leaves delayed ring drops.
- **Spring-driven controls** — `sunlens-nav` (k 170, damping 19), `enamel-drop-tabs` (k 210, damping 21),
  `fare-slide-confirm` (k 190, damping 15 with bounce clamp) and `prism-key-cta` (angle easing) all integrate in
  rAF with Δt clamped to 34–50 ms and stop their loop once settled.
- **SVG goo filter** (`blot-ink-toggle`) — an inline `feGaussianBlur stdDeviation 7` + `feColorMatrix` alpha row
  `0 0 0 22 −11` welds knob, tail and track droplets into one liquid body while the knob transitions on
  `cubic-bezier(.34,1.56,.64,1)`.
- **Strip-cloned shred** (`shred-undo-action`) — twelve strips are cloned from the paper's inner HTML at shred time
  (each shifted by `−i·stripWidth`), then fall with 18 ms stagger; Undo rebuilds and returns them in reverse with
  16 ms stagger under an inline transition, driven by a 5 s toast timer.
- **Pointer ink + wax seal** (`cosign-wax-seal`) — quadratic-curve strokes on a DPR canvas; the sample signature is
  time-based (148 points over 900 ms) so slow frames still finish on schedule; the seal stamps with a 0.5 s
  `scale(1.6)→scale(.9)→scale(1)` overshoot and a ring pulse.
- **Dot-matrix globe** (`origin-dot-globe`) — 520 Fibonacci-sphere points projected orthographically, depth-based
  radius/alpha, four city pins on masts with hit-testing (24 px radius) and a pulsing ring on the selected origin;
  drag spins with clamped angular velocity inertia.

## Family 01 — Glass & Elastic Backdrops

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 01 | Glass bars caustics | `glass-bars-caustics` | Seven frosted pill bars drift over a dark light pool; each bar refracts three sliding caustic bands and a warp of fine light threads. `Warm light` swaps the cyan light for amber; `Pause` freezes the drift. Pointer tilt (smoothed toward ±1) shears the row; readout reports `7 BARS · COOL/WARM · TILT ±°`. |
| 02 | Glass drops lens | `glass-drops-lens` | 26 rain beads on dark glass, each a lens: an inverted, magnified radial refraction with a flipped horizon arc, amber caustic crescent, rim specular and glint. Beads drift downward with wobble; the pointer swells nearby beads up to 1.34× (`1.00×` readout), `Place bead` adds one, clicking the glass adds one at the pointer, `Still / Drift` pauses motion. |
| 03 | Solid block equalizer | `solid-block-equalizer` | 24 solid isometric columns on a diagonal base line; three harmonic presets — `Wave`, `Pulse`, `Chord` — drive column heights. The tallest column lights amber with a halo and the readout reports its index; pointer X pans the camera ±22 px. |
| 04 | Solid flat tide | `solid-flat-tide` | Six flat solid ribbon strata with crisp crest lines roll under an amber disc sliced by dark bands. `Calm`, `Swell` and `Storm` set amplitude/tempo; pointer height raises the swell level (`Y 0–100%`) and moves the disc. Readout: preset · `AMP ×` · `Y %`. |
| 05 | Smoke incense plume | `smoke-incense-plume` | A 72 × 96 curl-advected smoke field rises from a glowing incense stick. Pointer steers the tip (±20% of the grid), `Gust` injects a decaying wind pulse, `Warm tint` swaps cool cyan-white smoke for amber. Readout: tone · steer · gust · density sum. |
| 06 | ASCII sonar type | `ascii-sonar-type` | A live monospace grid lit by concentric ASCII pulse waves. Pointer movement leaves ring pulses at 220 ms intervals and moves the amber crosshair origin; clicking the grid or `Send pulse` fires a stronger ring; an auto pulse fires every 1.9 s; `Pause` freezes the field. Readout: ring count · origin %. |

## Family 02 — ASCII, Paper, Pixel & Light

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 07 | Paper contour ridges | `paper-contour-ridges` | Sixteen stacked paper sheets cut to a terraced topographic profile (step 12 px) with a soft drop-shadow falling on the sheet behind; every fifth sheet is tinted cyan or amber and every other sheet carries a `0100 M` elevation stamp. Pointer movement lifts a local bump under the cursor; `Terrace / Smooth` toggles quantisation; `Drift` slowly morphs the terrain. Readout: sheets · elevation · mode. |
| 08 | Pixel LED wall | `pixel-led-wall` | A matrix of rounded phosphor cells (41 × 26 at 16 px) swept by diagonal kinetic pulses, sharpened `pow(v, 2.3)` so dim slate cells turn cyan and the hottest pixels turn amber with additive halos. `Diagonal`, `Ripple`, `Scan` patterns, `Pause`, and a pointer beam boost within 5.5 cells. Readout: mode · grid · % lit. |
| 09 | Light cathedral beams | `light-cathedral-beams` | Six tapered volumetric skylight wedges from an off-screen source, drifting ±3.4°, dust motes advected inside each shaft, a floor light pool, pointed-arch outlines and a skylight bloom — all composited additively. Pointer movement bends the shafts; `Dusk light` swaps cool for amber; `Pause`. Readout: mood · beams · θ°. |
| 10 | Particles ember drift | `particles-ember-drift` | 86 embers (every fourth cool cyan) rising on a curling wind, drawn as pre-rendered additive sprites with per-ember buoyancy, flicker and lifespan. Pointer repels nearby sparks within 110 px; `Gust` adds a decaying wind pulse; `Burst` throws up to 36 fresh sparks (cap 170). Readout: active count · wind. |
| 11 | Pixel dissolve wipe | `pixel-dissolve-wipe` | A dark cyan `ORIGINAL` plate and an amber `REVEALED` plate swapped by a 28 × 16 grid-tile dissolve with per-tile hash thresholds and inset-scale settles. Hovering the stage wipes forward and leaving wipes back; clicking the stage or `Wipe` pins it; `Reset` clears pin and hover. Readout: progress % · 448 tiles. |
| 12 | Particles dot ribbon | `particles-dot-ribbon` | 64 columns × 7 depth-sorted dots braided along a 3D sine curve; far dots dim teal, near dots brighten ink, the spine is an amber thread and the nearest dots get a 1 px rim. `Twist − / +` changes the braid count in 0.5 steps between 1 and 4; pointer X tilts the twist phase (±90°). Readout: twist · 448 dots · phase. |

## Family 03 — Nav, Tabs & CTA Controls

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 13 | Sunlens nav | `sunlens-nav` | A glass nav pill (Overview · Work · Studio · Journal · Contact) with an 84 px circular magnifying lens that rides the track on a spring (k 170 / d 19). The lens clips a 1.45× scaled copy of the track so the label beneath is genuinely magnified; it rests on the active item, previews on hover and returns on leave. Click or dot-pick sets `aria-current`; ArrowLeft / ArrowRight / Home / End move the active item, all five dots are 44 px targets. |
| 14 | Enamel drop tabs | `enamel-drop-tabs` | Four enamel tabs (Glaze · Firing · Finish · Care) share one liquid indicator that springs between them, sets its own enamel colour per tab (cyan / amber / bone / slate), stretches vertically and drops a small bead with an elastic keyframe on each selection. Full tablist semantics (ArrowLeft / Right / Home / End, roving tabindex) and cross-faded panels. Readout: tab · index · drips. |
| 15 | Followspot rail | `followspot-rail` | A vertical chapter rail (Arrival · Grain · Current · Glaze · Dusk) beside a scrollable five-chapter essay. A lamp head swivels a blurred linear-gradient cone to the active chapter (`atan2(Δy, Δx)` in degrees, spring-smoothed), the cone leans up to ±7° with pointer height, and scrolling the panel (overscroll-behavior: contain) or clicking a chapter moves the light. ArrowUp / ArrowDown on chapters move and jump. Readout: chapter · cone angle · scroll %. |
| 16 | Prism key CTA | `prism-key-cta` | A restrained hero CTA: a conic spectral rim (`--ang`) behind a dark key face, a glint that tracks the cursor (`--mx/--my`), and a 2 px press sink. The rim idles at 22°/s and locks to the pointer angle on hover; clicking / Enter arms the key (`aria-pressed`, label swap, status line, ring pump). Readout: rim ° · armed count. |
| 17 | Fare slide confirm | `fare-slide-confirm` | A brass transit token (`role="slider"`, 62 px) on a slide-to-confirm track. Pointer drag uses pointer capture; ArrowRight / Up +12%, ArrowLeft / Down −12%, Home 0, End 100, Enter / Space evaluates. Released short of the 82% threshold it springs back (k 190 / d 15 with bounce clamp); past it the track locks at 100%, the token shows a check and the label reads `Fare confirmed · token punched`. `Reset token` restores. Readout: % · threshold · state. |
| 18 | Shred undo action | `shred-undo-action` | A memo card with a destructive `Delete draft` button. Deleting clones the paper into twelve strips with per-strip rotation/offset, drops them with 18 ms stagger through a glowing shredder slot, and shows an Undo toast with a 5 s countdown line. `Undo` reassembles the strips in reverse (16 ms stagger); when the timer expires the card is gone and `New draft` takes over. Reduced motion swaps states instantly. Readout: state · shreds. |

## Family 04 — Surface & Signature Controls

| # | Module | Slug | What it does |
|---|--------|------|--------------|
| 19 | Blot ink toggle | `blot-ink-toggle` | A gooey SVG-filtered switch (`role="switch"`, aria-checked) whose knob is a blob of ink: an inline `feGaussianBlur 7` + alpha matrix `22 / −11` welds a 44 px knob, a 26 px trailing droplet and the 44 px drop into one shape. Off is slate ink on a dark track; On floods the track cyan, shows the drop and adds a bounce (`.62 s cubic-bezier(.34,1.56,.64,1)`); the neck tail animates over 560 ms. Readout: state · flips. |
| 20 | Dapple halftone card | `dapple-halftone-card` | A risograph print card (`Harvest Club`) whose dark cover washes into a two-colour halftone print: an amber field under two misregistered screens (7 px cyan dots + 10 px bone dots, multiply) plus a multiply title, revealed by a 150 px radial mask that follows the pointer. Click / tap pins the wash (`aria-pressed`), hover previews it; `Swap inks` flips the cyan and amber plates. Readout: wash · pin · pointer %. |
| 21 | Vellum fan deck | `vellum-fan-deck` | Four frosted vellum specimen cards (Salt · Amber · Frost · Ink) stacked in a pile; hover on hover-capable pointers or `Fan out` spreads them into an arc (−15° / −5° / +5.5° / +15°, offsets ±124 / ±42 px), and the picked card lifts forward. Clicking a card or ← / → picks and cycles, Escape collapses. Readout: fan · pick · index. |
| 22 | Sateen shimmer loader | `sateen-shimmer-loader` | A skeleton card (avatar, three lines, media block) with a narrow skewed silk sheen (46% wide, −14° skew, blur 3 px, 2.2 s linear loop). `Load content` cross-fades the bones into a real profile card with a short lift; `Reset` brings the bones back; `Shimmer` toggles the sheen independently. Reduced motion shows a still sheen band. Readout: state · shimmer. |
| 23 | Cosign wax seal | `cosign-wax-seal` | A memo card with a canvas signature strip: pointer drawing lays smooth quadratic ink strokes (DPR-aware, pointer capture); `Use sample` signs a 148-point cursive path over 900 ms; the seal button stamps an embossed bronze wax medallion (star crest, dotted inner ring, −9° rotation) with a 0.5 s press and ring pulse. `Clear` wipes ink and lifts the seal. Readout: ink points · sealed. |
| 24 | Origin dot globe | `origin-dot-globe` | A 520-dot Fibonacci-sphere globe, orthographically projected and slowly rotating; four city pins (LIS Lisbon, TYO Tokyo, NYC New York, CPT Cape Town) stand on masts with labels, the selected pin pulses. Drag spins with inertia (clamped ±3.2 rad/s), a sub-6 px click hit-tests pins within 24 px, and the LIS / TYO / NYC / CPT pills select directly. Readout: rotation ° · origin · 4 pins. |

## Files

```
index.html              previewer (search, four family filters, code drawer, live caustics hero)
styles.css              previewer theme — #08090C ground, #F4F4F1 ink, cyan #22D3EE + amber #F59E0B accents
app.js                  mounts cards near the viewport (max 5 live desktop / 3 phone), runs the hero diorama, drawer
index.json              manifest: 24 components, 4 families, every code string
modules/{slug}.json     one record per component (html_css_js / tailwind / react_jsx)
src/_kit.js             mount() + code-string builder used by every module
src/registry.js         the pack's single source of truth in the browser
src/modules/{slug}.js   one module: meta, html, css, twHtml, twCss, setup(root)
styles/fonts.css        Switzer 400/500/600/700 + Commit Mono 400/700 — WOFF2 data URIs
build/build-index.mjs   rebuilds index.json + modules/*.json from the registry
verify/                 Chromium passes: verify, interact, hover-delta, snippets, tailwind,
                        live-full, live-shots, deploy, local-shots, dev.html, launch.mjs
sandbox.config.json     {"template":"static"}
```

## Using a module

```js
import { mount } from './src/modules/glass-bars-caustics.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root · inst.meta · inst.destroy()
```

Or copy a whole stack out of the drawer in the previewer:

```js
import { code } from './src/modules/glass-bars-caustics.js';

code.htmlCssJs; // wrapper + scoped CSS + script, one paste
code.tailwind;  // utilities for layout / colour / type + state CSS + the same setup
code.react;     // functional component, cleanup returned from useEffect
```

Every `setup(root)` is fully self-contained (no closure over module scope — all data and helpers live inside the
function so the serialised snippets run without the module around them) and returns a cleanup function; `mount()`
calls it on `destroy()` along with node and style removal. Every module honours `prefers-reduced-motion` (static rest
pose, no springs or loops, controls still functional), keeps its CSS scoped to its own root class, wraps hover-only
styles in `@media (hover: hover)`, sets `-webkit-tap-highlight-color: transparent`, uses `overscroll-behavior: contain`
on the scrollable rail panel, never starts an animation from `scale(0)` or `ease-in`, keeps controls at ≥ 44 px, and
uses `font-variant-numeric: tabular-nums` on every counter readout. No external photography, icon fonts or CDN
requests.

## Design & type

- **Dark studio palette**: `#08090C` ground, `#11141B` panel, `#F4F4F1` ink, electric cyan `#22D3EE` primary accent,
  warm amber `#F59E0B` secondary, slate `#64748B`, alarm `#F87171` used only for the destructive shred button. Each
  module owns a tight two-tone story (cyan ↔ amber, ink ↔ amber, brass ↔ slate) on the same ground.
- **Motion vocabulary**: Canvas 2D density fields, depth-sorted point clouds, additive sprite compositing, terraced
  contour steps, rAF springs with clamped Δt, `clip-path` / mask reveals, SVG goo filters, conic rims, CSS keyframe
  drips and stamp presses, and time-based signature sampling.
- **Craft rules applied** (`ui-skills-craft-rules.md`): concentric radii on nested drawers/tabs, shadows for
  elevation with borders for structure, hover only on hover-capable pointers, `overscroll-behavior: contain` on the
  drawer and rail panels, instant `:focus-visible` rings, `text-wrap: balance` on headings and `pretty` on copy,
  `tabular-nums` on all counters, ≥ 44 px touch targets, no `ease-in` openings, no `scale(0)` starts.
- **Type**: **Switzer** (UI + display) and **Commit Mono** (labels, telemetry, code), embedded in
  `styles/fonts.css` as latin WOFF2 data URIs under the SIL Open Font License 1.1 — the page makes no font request
  to Google or anyone else.

## Search aliases & common typos

The manifest, module names, hints and this README are written so a search for any of the following finds the right
module even when words are misspelled, split or run together:

- **Glass bars caustics**: glass bars, caustics, frosted bars, glass bar shader, light threads, glass-bars-caustics,
  "glass bar causics", "frosterd glass", "caustic bars", "glass pill bars".
- **Glass drops lens**: glass drops, raindrop lens, water drops, refraction beads, beads on glass, glass-drops-lens,
  "glass drop lense", "rain drop lens", "refracton beads", "lens drops".
- **Solid block equalizer**: block equalizer, isometric blocks, 3D equalizer, solid bars, column equalizer,
  solid-block-equalizer, "equilizer blocks", "isometric equaliser", "voxel equalizer".
- **Solid flat tide**: flat tide, ribbon strata, layered waves, flat sea, undulating bands, solid-flat-tide,
  "flat tyde", "ribon strata", "layered wavs", "solid waves".
- **Smoke incense plume**: incense smoke, plume shader, curl smoke, smoke field, rising smoke, smoke-incense-plume,
  "incence plume", "smokey plume", "curl noise smoke", "incense smok".
- **ASCII sonar type**: ascii sonar, sonar waves, ascii ripples, character grid, glyph ripple, ascii-sonar-type,
  "ascii sonr", "sonar typography", "ascii ripple type", "char grid sonar".
- **Paper contour ridges**: paper ridges, contour paper, topo sheets, terraced paper, topographic layers,
  paper-contour-ridges, "paper contor", "topografik paper", "teraced ridges", "cut paper hills".
- **Pixel LED wall**: LED wall, pixel matrix, phosphor grid, LED equalizer, pixel pulses, pixel-led-wall,
  "led wal", "pixel metrix", "phosphor wall", "led pixels".
- **Light cathedral beams**: cathedral light, god rays, skylight beams, volumetric beams, church light,
  light-cathedral-beams, "catherdral beams", "volumetrick light", "sky light shafts", "godreyes".
- **Particles ember drift**: embers, ember drift, rising sparks, glowing particles, fire sparks, particles-ember-drift,
  "embrs", "ember partikles", "drifting sparks", "glow embers".
- **Pixel dissolve wipe**: pixel dissolve, tile wipe, mosaic transition, grid dissolve, pixel wipe, pixel-dissolve-wipe,
  "pixle disolve", "tile disolve wipe", "mosaic wipe", "pixel transition".
- **Particles dot ribbon**: dot ribbon, dotted wave, particle ribbon, twisted ribbon, 3D dots, particles-dot-ribbon,
  "dotted ribon", "particle wave dots", "twsited ribbon", "dot wave".
- **Sunlens nav**: sunlens, magnifying nav, lens menu, magnifier navigation, glass lens nav, sunlens-nav, "sun lense nav",
  "magnifying glass menu", "lens indicator", "magnify nav".
- **Enamel drop tabs**: enamel tabs, drop tabs, dripping tab, liquid tabs, enamel indicator, enamel-drop-tabs,
  "enamal drop", "driping tabs", "glossy tabs", "elastic tab bar".
- **Followspot rail**: followspot, spotlight rail, chapter rail, theatre lamp, scroll spotlight, followspot-rail,
  "follow spot rail", "spotlite rail", "chapter spotlite", "lamp rail".
- **Prism key CTA**: prism key, spectral button, rainbow rim button, glint CTA, prism cta, prism-key-cta, "prism buton",
  "spectral rim cta", "iridescent button", "conic rim button".
- **Fare slide confirm**: slide to confirm, fare slider, brass token, transit token slider, confirm slider,
  fare-slide-confirm, "slide to confrim", "fare sliddr", "brass slide", "token confirm".
- **Shred undo action**: shred button, undo toast, delete with undo, paper shred, strip delete, shred-undo-action,
  "shredd undoo", "delete with undoo", "shredding button", "paper shreader".
- **Blot ink toggle**: blot toggle, ink switch, gooey toggle, liquid switch, ink blot switch, blot-ink-toggle,
  "goo switch", "blott toggel", "inky toggle", "gooy filter switch".
- **Dapple halftone card**: halftone card, risograph card, dapple wash, dot screen card, riso print, dapple-halftone-card,
  "halfton card", "riso card", "dalple card", "dot wash card".
- **Vellum fan deck**: vellum deck, fan deck, frosted cards, specimen cards, card fan, vellum-fan-deck, "fan cards",
  "velum fan", "fanned deck", "frosted card stack".
- **Sateen shimmer loader**: shimmer loader, skeleton loader, silk sheen, loading card skeleton, shimmer skeleton,
  sateen-shimmer-loader, "shimer loader", "skelaton loader", "silky loader", "skeletonl oader".
- **Cosign wax seal**: wax seal, signature pad, cosign, ink signature, stamp seal, sign and seal, cosign-wax-seal,
  "wax sael", "signature strip", "singature pad", "seal stamp".
- **Origin dot globe**: dot globe, origin globe, dot matrix globe, city pins, rotating dot sphere, origin-dot-globe,
  "dot glob", "dotty globe", "city pin globe", "dot sphere selector".
- **Family aliases**: "glass", "caustics", "smoke", "ascii", "equalizer", "tide", "raindrop" → Family 01;
  "paper", "topo", "led", "pixel", "beams", "light", "embers", "dissolve", "ribbon", "dot" → Family 02;
  "nav", "tabs", "rail", "cta", "button", "slide", "confirm", "delete", "shred", "undo" → Family 03;
  "toggle", "switch", "card", "deck", "loader", "skeleton", "seal", "signature", "globe" → Family 04.
- **Whole-pack aliases**: scrolltide pack, scrolltide shaders, scrolltide components, tactile UI pack, shader backdrop pack,
  canvas shader backdrops, glass shader components, cta.gallery style CTA, 24 shader components,
  "scroll tide pack", "shaders and tactile ui".

## What was verified

Local, headless Chromium (1440 × 900, 390 × 844 and 844 × 390):

- `verify/verify.mjs` — **67/67**: manifest 24 modules / 4 families of 6, `modules/` has 24 files, static sandbox
  config, no `package.json`, `styles.css` + `app.js` at root, previewer boots with 24 cards and 4 groups, every module
  mounted with a real box and style sheet, family pills filter 6 each, All restores 24, search narrows to
  `glass-bars-caustics`, 24 × 3 drawer stacks, clipboard copy, Escape close, reduced-motion remount, zero
  console/page errors, CLS < 0.02 and 0 px horizontal overflow at all three viewports.
- `verify/interact.mjs` — **115/115**: every module's own controls driven with state assertions — tone/pause/tilt on
  glass bars, add + canvas click + still on glass drops, Wave/Pulse/Chord on the equalizer, Calm/Storm/pointer swell
  on flat tide, warm + gust on the plume, pointer origin + pulse + pause on ASCII sonar, terrace/smooth + drift +
  pointer elevation on paper, three LED patterns + pause, dusk + pause on beams, burst + gust on embers, Wipe + Reset
  + hover wipe on dissolve, Twist ± + pointer phase on the ribbon, Sunlens click/dot/arrow keys, Enamel tab click /
  ArrowRight / End + drip counter, Followspot click + scroll sync, Prism rim steer + arm + holster, Fare arrow step
  + short-release snap-back + drag confirm + reset, Shred delete + undo + timer expiry + new draft, Blot switch +
  goo move, Dapple wash + pin + swap, Vellum fan + pick + next + Escape, Sateen load/reset/shimmer, Cosign sample +
  seal + pointer ink + clear, and globe pill select + drag spin.
- `verify/hover-delta.mjs` — **24/24**: each module captured at rest, under the pointer and with keyboard focus;
  every module shows a visible pixel delta for hover or focus (threshold ≥ 0.08%).
- `verify/snippets.mjs` — **49/49**: every HTML/CSS/JS snippet mounted in an empty page, checked and destroyed (25
  checks) and every React snippet parsed with Babel's JSX preset (24 checks).
- `verify/tailwind.mjs` — **24/24**: each Tailwind snippet mounted on the Play CDN with utilities applied and a real
  root box.
- `verify/deploy.mjs` — CodeSandbox Define API upload, **56 files, 2,785 KB** → `https://s2zfhs.csb.app/`
  (editor `https://codesandbox.io/s/s2zfhs`).

Live on `csb.app` (`verify/live-full.mjs https://s2zfhs.csb.app/`):

- **20/20 at 1440 × 900** — no horizontal overflow, 24 cards, 4 groups, all five filters, every module mounted in
  family batches with real boxes, 24 × 3 drawer stacks, clipboard copy, Escape close, zero app errors.
- **9/9 at 390 × 844** and **9/9 at 844 × 390** — no horizontal overflow, every family mounts on a small screen,
  24 × 3 stacks in the drawer, drawer fits the viewport, search narrows to one, zero app errors.
- Delivery screenshots: `downloads/component-pack-scrolltide-live.png` (hero + live caustics diorama) and
  `downloads/component-pack-scrolltide-modules.png` (Family 01 live cards). No zip archive was created for this pack.
