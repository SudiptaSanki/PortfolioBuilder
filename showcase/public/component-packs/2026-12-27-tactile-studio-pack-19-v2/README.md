# Tactile Studio — Production Edition · Component Pack #19 · v2

**24 silent, zero-dependency UI modules · 72 copy-ready snippets · 4 families of 6 · 24 real-world pairings.**

A production-focused rebuild of Component Pack #19 (`2026-12-27-tactile-studio-pack-19`, live at https://6rnk7t.csb.app/, kept untouched). v2 strips the showcase hero dial, sound cues and decorative fluff; every module is silent (no audio APIs at all), purposeful (no dead or decorative buttons, no uppercase eyebrow spam, no mystery icons), and ships with practical integration notes: a **Best for** use case, **keyboard bindings**, and an **integration recipe** in the manifest, the drawer and this README.

| | |
| --- | --- |
| **Pack** | `2026-12-27-tactile-studio-pack-19-v2` (`tactile-studio-pack-19-v2`, version `2.0.0`) |
| **Live preview** | **https://hlgfft.csb.app/** |
| **CodeSandbox editor** | https://codesandbox.io/s/hlgfft |
| **Sandbox ID** | `hlgfft` (deployed 2026-12-27, 56 files, ~2.55 MB) |
| **Source** | `component-packs/2026-12-27-tactile-studio-pack-19-v2/` (72 files, no `.zip`) |
| **v1 (untouched)** | https://6rnk7t.csb.app/ · `component-packs/2026-12-27-tactile-studio-pack-19/` |
| **Modules** | 24 (`src/modules/*.js`, one JSON per module in `modules/`, full manifest `index.json`) |
| **Stacks per module** | HTML + CSS + Vanilla JS · Tailwind (v3 / v4) · React / JSX → 72 snippets |
| **Dependencies** | 0 — plain DOM APIs, no frameworks, no CDNs, no build step, fonts self-hosted as WOFF2 data URIs |
| **Audio** | None — zero `AudioContext`, `<audio>`, oscillators or sound effects anywhere in the 72 snippets |
| **Size** | Median **10.8 KB** per HTML + CSS + JS snippet, unminified · **259 KB** for all 24 |
| **Palette** | Base `#0F1318` · border `#252C36` · active Mint-Teal `#2DD4BF` · text `#E6EDF3` / `#94A3B8` |
| **Live screenshots** | `downloads/component-pack-studio-19-v2-live.png` · `downloads/component-pack-studio-19-v2-modules.png` (both 1440×900) |

---

## What changed from v1 → v2 (Production Edition)

1. **Production Integration Bench replaces the hero dial.** No pointer-turned brass dial, no scroll theatre. The top of the page is a scannable bench: headline, quick search (`/` to focus, searches name, slug, family, use case, pairing and keyboard notes), four jump-to-family links, and a **Quick start** panel with the exact four paste steps for HTML + CSS + JS, Tailwind and React / JSX, plus the zero-dependency size note, accessibility guarantees and keyboard model.
2. **Real-World Pairing Guide (24 rows).** Every module is mapped to where a real product uses it — Safelight rocker → *Photo editor theme toggle*, Kiln dial → *Studio preset control*, Loupe → *Image QA / map tile inspector*, Wax seal → *Approve & seal confirmation*, Ink drum bar → *Print layer / channel mixer*, Kitchen timer → *Focus / darkroom timer*, Specimen tab → *Reference / documentation tabs*, Fabric swatch fan → *E-commerce variant picker*, UV bar → *Before / after comparison wipe*, Escape wheel → *Sync / countdown ticker*, Glaze tile matrix → *Colour palette / material picker*, Packing tag receipt → *Order confirmation summary*, PBR foil card → *Collector / membership card preview*, Soft shadow slider → *Design-system elevation inspector*, HDRI dome compass → *3D lighting key-light control*, Planar reflect → *Material gloss / roughness scrubber*, Volumetric beam → *Stage / atmosphere lighting control*, LUT strip → *Photo / video colour-grade picker*, Particle spark CTA → *Submit / publish confirmation*, Spring drawer pill → *Filter / effects drawer toggle*, Stereo VU meter → *Audio level meter (no sound output)*, Card stack → *Onboarding / collection browser*, Chromatic focus ring → *Keyboard-first settings / command palette*, Dither horizon → *Section divider / header band*. Each row is a button that opens that module's code drawer.
3. **All 24 modules tightened.** Every module gained `use`, `pairing`, `keyboard` and `recipe` fields; readouts became `aria-live="polite"`; ARIA labels were rewritten as plain instructions; uppercase micro-labels were removed across all CSS and Tailwind builds (no `text-transform: uppercase` remains); the ambiguous `SAFE` paddle label became `Safelight`; the Kiln dial's cryptic `OX / RED / atmos` captions were removed in favour of its plain Oxidation / Reduction presets; Card stack's bare `‹ ›` arrows became labelled **Prev / Next** buttons; the Dither band is now keyboard-focusable (Enter / Space shifts palette); the Spring drawer pill closes on Escape and generates a unique drawer id per instance; Stereo VU's source button carries a changing accessible name; Packing tag's `PACKED` stamp reads `Packed`; the Fabric fan's copy now matches its five swatches.
4. **Palette locked to the brief.** Previewer and modules use developer slate `#0F1318`, borders `#252C36`, Mint-Teal `#2DD4BF` as the only active accent, and text `#E6EDF3` / `#94A3B8`. No brass/gold accents remain in the previewer.
5. **Card utility.** Each card shows its **Best for** use case, a sentence-case *Try:* hint, and three working buttons: **Reset** (remount the live demo), **Copy code** (copies the HTML + CSS + JS snippet to the clipboard with a toast), **Code** (opens the drawer with tabs, use case, keyboard bindings and recipe). The code drawer now carries the module's pairing, keyboard bindings and integration recipe above the code.
6. **Static first paint.** The pairing guide and the module-grid skeleton (exact group + card heights) are rendered at build time from the registry (`build/build-page.mjs`), keeping CLS at ~0.001 on load and < 0.02 at all three delivery viewports.

---

## The four families

| # | Family | Slugs |
| --- | --- | --- |
| 01 | **Studio Instruments & Switches** | `safelight-rocker`, `kiln-atmosphere-dial`, `loupe-magnifier-lens`, `wax-seal-stamp`, `ink-drum-toggle-bar`, `kitchen-timer-crown` |
| 02 | **Analog Print, Fabric & Lab Controls** | `specimen-plate-tab`, `fabric-swatch-fan`, `uv-fluorescence-bar`, `escape-wheel-ticker`, `glaze-tile-matrix`, `packing-tag-receipt` |
| 03 | **7-FX Rendering Inspector Controls** | `pbr-foil-tilt-card`, `soft-shadow-elev-slider`, `hdri-dome-compass`, `planar-reflect-curtain`, `volumetric-beam-dimmer`, `lut-grade-preset-strip` |
| 04 | **Kinetic Feedback & Micro-Physics** | `particle-spark-cta`, `spring-drawer-pill`, `stereo-vu-meter-pill`, `card-stack-deck-swap`, `chromatic-focus-ring`, `dither-horizon-divider` |

---

## Quick start — drop any module into HTML, Tailwind or React

```html
<!-- 1 · HTML + CSS + JS: paste the wrapper, scoped <style>, and <script> -->
<div id="fx-safelight-rocker" class="fx-tslr"> … </div>
<style>/* scoped .fx-tslr rules — no globals, no resets */</style>
<script>
  (() => {
    const root = document.getElementById('fx-safelight-rocker');
    if (!root) return;
    const destroy = (function setup(root) { /* live state machine */ })(root, {});
    window.fxDestroy = destroy;   // call before removing the node
  })();
</script>
```

- **HTML + CSS + JS tab** — one wrapper div, one scoped `<style>` block, one IIFE. One instance per id; rename `fx-<slug>` for a second copy. Call `destroy()` before removing the node.
- **Tailwind tab** — Tailwind v3 / v4 utilities carry layout, colour and type; the short `<style>` block keeps only keyframes, state hooks and pseudo-elements the utilities cannot express. Base rule sizes the mount point.
- **React / JSX tab** — a zero-dependency functional component (`useEffect` + `useRef`) that runs the same `setup(root)` and returns its cleanup on unmount. JSX-safe markup (`className`, `viewBox`, `strokeWidth`, self-closing `<br/>`, no `style` attributes).

### Or mount from the source module

```js
import { mount } from './src/modules/safelight-rocker.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root   — the .fx-root element
// inst.meta   — { slug, name, group, use, pairing, blurb, hint, keyboard, recipe }
// inst.destroy() — removes nodes, styles, listeners, timers and observers
```

```js
import { code } from './src/modules/particle-spark-cta.js';

code.htmlCssJs; // complete HTML + CSS + vanilla JS drop-in
code.tailwind;  // Tailwind build
code.react;     // React / JSX component
code.html; code.css; code.js; // raw parts
```

### Or read the manifest

- `index.json` — `pack`, `title`, `version` (`2.0.0`), `built`, `count` (24), `stacks`, `dependencies` (0), `audio` (false), `palette`, `medianHtmlCssJsChars`, `groups[]`, `components[]`. Every component carries `order, id, slug, name, group, use, pairing, summary, hint, keyboard, recipe, module, source, stacks, code{html,css,js,htmlCssJs,tailwind,react}`.
- `modules/{slug}.json` — 24 standalone records: `pack`, `slug`, `name`, `group`, `use`, `pairing`, `summary`, `hint`, `keyboard`, `recipe`, `source`, `dependencies`, `stacks{html_css_js,tailwind,react_jsx}`.

### Dev bench

```text
# serve the pack folder with any static server, then:
#   /verify/dev.html?slug=<slug>&size=desk|phone|band
#   /verify/dev.html?list=<slug>,<slug>
#   /verify/dev.html            (all 24 on one bench)
```

### Rebuild steps

```bash
node --experimental-default-type=module build/build-index.mjs   # index.json + modules/*.json
node --experimental-default-type=module build/build-page.mjs    # index.html (static pairing guide + skeleton)
node --experimental-default-type=module build/build-readme.mjs  # this README
```

---

## Accessibility, keyboard & size guarantees

- **Zero dependencies** — plain DOM APIs; no build step; no fonts fetched at runtime (Switzer + Commit Mono are self-hosted WOFF2 data URIs).
- **Size** — median **10.8 KB** per HTML + CSS + JS snippet, unminified; **259 KB** for all 24 (minify with your own pipeline; no runtime dependency to tree-shake).
- **Roles & state** — `role="switch"` + `aria-checked`, `aria-pressed` toggles/presets, `role="slider"` + `aria-valuemin / max / now / valuetext`, `aria-expanded` + `aria-controls`, `role="tab"` + `aria-selected` + `aria-labelledby`, `role="radiogroup"` + `aria-checked`.
- **Live readouts** — every module's changing readout is `aria-live="polite"`.
- **Focus** — 2px `#2DD4BF` `:focus-visible` ring in the CSS of all 24 modules (verified by static check + hover/focus pixel delta).
- **Targets** — all interactive controls are at least 44 × 44 px.
- **Keyboard** — full Tab order, Arrow keys on every slider / dial / tile grid, Home / End bounds, Space / Enter activate, Shift for a longer step where noted (see table below).
- **Motion** — `prefers-reduced-motion` is honoured everywhere; rAF and canvas loops pause off-screen and draw one static frame under reduced motion.
- **Silence** — no `AudioContext`, no oscillators, no `new Audio()`, no `.play()`, no sound effects. The Stereo VU meter is a pure visual meter.

---

## Real-world pairing guide

| # | Module → use | Where it earns its place |
| --- | --- | --- |
| 01 | **Safelight rocker switch** → **Photo editor theme toggle** | Flip a photo editor or darkroom app between a neutral working light and a red safelight darkroom theme. |
| 02 | **Kiln atmosphere dial** → **Studio preset control** | A two-pole studio preset control — warm ↔ cool, oxidation ↔ reduction — that steps a preview and numeric readout together. |
| 03 | **Loupe magnifier lens** → **Image QA / map tile inspector** | Inspect a design proof, map tile or photo at 2.5× without leaving the page — drag or arrow-key the loupe across the plate. |
| 04 | **Wax seal stamp** → **Approve & seal confirmation** | Make “Approve & seal” feel final on invoices, contracts and sign-off sheets — each press lands a wax seal and counts impressions. |
| 05 | **Ink drum toggle bar** → **Print layer / channel mixer** | Let users switch ink plates or image channels on and off, and nudge a registration offset — a riso-proof layer mixer. |
| 06 | **Kitchen timer crown** → **Focus / darkroom timer** | A minute-accurate countdown for pomodoro trays, darkroom sessions and lab benches, set by twisting the crown or stepping the keys. |
| 07 | **Specimen plate tab** → **Reference / documentation tabs** | Switch between specimen sheets, asset versions or product dossiers with a pressed tab stack that swaps the full plate and caption. |
| 08 | **Fabric swatch fan** → **E-commerce variant picker** | Fan out textile or material swatches on a product page; picking one lifts it forward and reports weave, weight and fibre. |
| 09 | **UV fluorescence bar** → **Before / after comparison wipe** | Compare daylight vs UV, original vs edited or draft vs final with a draggable divider that wipes between two layers. |
| 10 | **Escape wheel ticker** → **Sync / countdown ticker** | A 1 Hz progress indicator for uploads, renders and sync states, styled as a watchmaker’s escape wheel that steps one tooth per second. |
| 11 | **Glaze tile matrix** → **Colour palette / material picker** | A 4 × 3 matrix of glaze, finish or colour swatches with a sliding cursor and a live detail panel for name, formula and temperature. |
| 12 | **Packing tag receipt** → **Order confirmation summary** | A compact order confirmation summary — reference, line items, total, packed stamp and one-press clipboard copy for support or fulfilment. |
| 13 | **PBR foil tilt card** → **Collector / membership card preview** | Preview a holographic, gold or silver foil card that tilts toward the pointer — loyalty tiers, collector editions and membership cards. |
| 14 | **Soft shadow elevation slider** → **Design-system elevation inspector** | A live elevation-token inspector that shows the real four-layer shadow values at every height — for design systems, density scales and design hand-off. |
| 15 | **HDRI dome compass** → **3D lighting key-light control** | A top-down azimuth compass for a studio softbox or key light — the preview sphere relights as you drag it around the ring. |
| 16 | **Planar reflection curtain** → **Material gloss / roughness scrubber** | A matte ↔ gloss scrubber for material libraries, product renders and photo presets — reflection strength, blur and sheen respond together. |
| 17 | **Volumetric beam dimmer** → **Stage / atmosphere lighting control** | Control beam intensity, cone spread and colour temperature for stage, window-light or fog presets with a live preview scene. |
| 18 | **LUT grade preset strip** → **Photo / video colour-grade picker** | Pick a cinema look and blend its strength live over a sample frame — a LUT preset strip for photo editors, video tools and colour-preview panels. |
| 19 | **Particle spark call to action** → **Submit / publish confirmation** | A single primary CTA that confirms with a brief particle burst — publish, submit or send actions that deserve a visible finish (ring pulse under reduced motion). |
| 20 | **Spring drawer pill** → **Filter / effects drawer toggle** | A compact pill that expands a four-switch settings or filter drawer with a live preview tile and an on-count badge — header utility panels and mobile sheets. |
| 21 | **Stereo VU meter pill** → **Audio level meter (no sound output)** | A dual-channel VU meter pill for podcast editors, audio players and recording apps — purely visual, with three synthetic signal sources and peak hold. |
| 22 | **Card stack deck swap** → **Onboarding / collection browser** | Browse cards, templates or editions in Stack, Fan and Focus layouts — clicking a card in Fan or Stack drops straight into Focus on it. |
| 23 | **Chromatic focus ring** → **Keyboard-first settings / command palette** | A keyboard-first chip grid whose chromatic focus ring glides with real :focus-visible focus — settings panels, poster builders and command palettes. |
| 24 | **Dither horizon divider** → **Section divider / header band** | A low-contrast Bayer-dithered horizon band that separates content sections and follows the pointer — section transitions and hero footers. |

---

## Keyboard bindings (all 24)

| Module | Keyboard & state contracts |
| --- | --- |
| `safelight-rocker` | Tab to the switch; Space or Enter toggles. State is exposed via aria-checked and root[data-dark="on|off"]. |
| `kiln-atmosphere-dial` | Arrow keys step ±5; Home / End jump to 0 / 100; drag works anywhere on the dial face. aria-valuetext reports % oxidation. |
| `loupe-magnifier-lens` | Arrow keys pan 3.5% per press (Shift ×3); Centre lens resets to the midpoint. Root[data-x] and root[data-y] expose the normalised position. |
| `wax-seal-stamp` | Tab to the stamp; Space or Enter presses. Root[data-sealed="on|off"] and root[data-press="on|off"] expose both phases. |
| `ink-drum-toggle-bar` | Space / Enter toggles each ink switch; Arrow keys step Drift by 1 px; Home / End jump to 0 / 12 px. |
| `kitchen-timer-crown` | Arrow keys ±1 min (Shift ±5); Home / End 0 / 60; mouse wheel ±1; Start / Pause toggles the countdown. |
| `specimen-plate-tab` | Arrow keys move to next / previous tab; Home / End select first / last; selection follows focus (tablist pattern). |
| `fabric-swatch-fan` | Tab to Fan out and to each swatch; Space or Enter activates. Root[data-fan="on|off"] and root[data-sel] expose the state. |
| `uv-fluorescence-bar` | Arrow keys move the divider ±5%; Home / End jump to 0% / 100%; click or drag anywhere on the plate. |
| `escape-wheel-ticker` | Tab to the wheel and press Space / Enter to advance one tick; Start / Pause and Reset are native buttons; state is in root[data-ticks]. |
| `glaze-tile-matrix` | Arrow keys move left / right ±1 and up / down ±4 in the 4-column grid; Home / End jump to first / last; focus follows selection. |
| `packing-tag-receipt` | All three actions are native buttons: Tab then Space / Enter. Copy uses navigator.clipboard with a textarea fallback and confirms in the live readout. |
| `pbr-foil-tilt-card` | The card is a focusable button: Space or Enter cycles Holo → Gold → Silver. The Finish button does the same and states the current finish. |
| `soft-shadow-elev-slider` | Arrow keys step ±4; Home / End jump to 0 / 100; drag the slider or the scene; preset buttons set Seat (0), Lift (50) and Hover (100). |
| `hdri-dome-compass` | Arrow keys step ±5° (±45° with Snap 45° on); Home jumps to 0°; slider drag sets any angle; aria-valuetext announces degrees. |
| `planar-reflect-curtain` | Arrow keys step ±5; Home / End jump to 0 / 100; dragging across the scene sets gloss from pointer X; root[data-gloss] exposes 0–100. |
| `volumetric-beam-dimmer` | Arrow keys step Beam ±4% and Spread ±2°; Home / End jump to min / max; the temperature button is a toggle with aria-pressed. |
| `lut-grade-preset-strip` | Arrow keys move between looks (Home / End first / last); Strength: Arrow keys ±5%, Home / End 0 / 100%; root[data-lut] and root[data-strength] expose state. |
| `particle-spark-cta` | Native button: Tab then Space / Enter. Root[data-bursts] counts presses; the rAF loop stops when the last spark dies and pauses off-screen. |
| `spring-drawer-pill` | Enter / Space on the pill toggles the drawer; Escape closes it; Tab reaches each switch and Space / Enter flips it. aria-expanded and aria-controls are wired to the drawer id. |
| `stereo-vu-meter-pill` | Enter / Space on the meter toggles pause and resume; the source button cycles Tone → Beat → Noise; the loop pauses off-screen and under reduced motion renders a static frame. |
| `card-stack-deck-swap` | Native buttons throughout: Enter / Space sets a mode, focuses a card, or steps Prev / Next. Root exposes data-mode and data-active. |
| `chromatic-focus-ring` | Tab enters the grid; Arrow keys move (Down / Up ±3); Home / End first / last; Enter or Space selects the focused chip. |
| `dither-horizon-divider` | The band is focusable: Enter / Space shifts the palette; the Shift palette button does the same. Root exposes data-pal and data-tilt. |

---

## Integration recipes (all 24)

- **`safelight-rocker`** — Swap the two readout strings and the wash colours in setup(); root[data-dark="on"] is the hook for your own dark/light tokens. The switch fires a native click, so framework handlers work unchanged.
- **`kiln-atmosphere-dial`** — Read the live value from root[data-atmos] (ox | mid | red) or the dial aria-valuenow, then map it to your own preset list. Presets are plain buttons with aria-pressed.
- **`loupe-magnifier-lens`** — Swap the inline SVG for any <img> or canvas: duplicate it inside [data-lensinner] and the scale(2.5) magnifier works on your content. Root exposes data-x / data-y (0–1).
- **`wax-seal-stamp`** — Replace the TS monogram and letter copy in the markup; listen for root[data-sealed] changes or hook your own click handler on [data-stamp].
- **`ink-drum-toggle-bar`** — Root exposes data-pink, data-blue and data-yellow (on | off); the slider sets aria-valuenow. Swap the --c values to recolour each ink pass without touching setup().
- **`kitchen-timer-crown`** — The crown exposes the set length through aria-valuetext (“N minutes”). Mirror [data-time] or watch root[data-run="on"] and root[data-done="on"] to wire a real timer.
- **`specimen-plate-tab`** — TABS at the top of setup() drives tabs, readout and caption. Replace the tab buttons and the four <g> plates in the markup; the panel aria-labelledby follows the active tab.
- **`fabric-swatch-fan`** — SWATCHES in setup() holds name, weave and weight; replace each .fx-tsfa__sw--N weave background with a real product image and keep the same button markup.
- **`uv-fluorescence-bar`** — The [data-uv] layer is clipped with inset(0 0 0 P%); swap its contents for your “after” image and the same wipe works. Root[data-uv] mirrors the percentage.
- **`escape-wheel-ticker`** — Drive ticks from your own job progress or call the wheel click(); the 60-second scale wraps with ticks % 60. Root[data-run] and root[data-ticks] are the hooks.
- **`glaze-tile-matrix`** — GLAZES in setup() holds the 12 entries; add a .gN background in CSS for each. Root[data-sel] carries the active index and the cursor re-measures with ResizeObserver.
- **`packing-tag-receipt`** — ORDERS in setup() holds the sample data — replace it with your order object and call paint(). The clipboard text is built in slipText(), so add or remove fields there.
- **`pbr-foil-tilt-card`** — Each finish is a [data-finish] rule on the root. Point --mx / --my / --hue at your pointer or an animation loop, and swap the emblem for your card artwork.
- **`soft-shadow-elev-slider`** — Read [data-disc].style.boxShadow after moving the slider to lift exact elevation tokens into your CSS. Root[data-v] exposes the current step.
- **`hdri-dome-compass`** — Read root[data-ang] (0–359) and feed it to your Three.js directional light: x = sin(rad), z = -cos(rad). Snap 45° quantises every pointer, key and slider update.
- **`planar-reflect-curtain`** — The reflection, sheen and pool all read one data-gloss value (0–100). Map it to your PBR roughness = 1 − gloss/100 and reuse the same markup.
- **`volumetric-beam-dimmer`** — Both sliders expose aria-valuenow; the root sets data-temp (tung | day) and --beam RGB. Read those to drive your own renderer or CSS variables.
- **`lut-grade-preset-strip`** — LUTS in setup() holds sat / con / sep / hue / bri plus a tint gradient. Point [data-sample] at an <img> to grade your own footage with the same filter string.
- **`particle-spark-cta`** — Replace the button label and add your own click handler — the burst listens to the same click. COLORS in setup() controls the spark palette; reduced motion swaps the burst for a ring pulse.
- **`spring-drawer-pill`** — state = { bloom, grade, grain, vignette } in setup() is the single source of truth — map each key to your own filter pipeline and read root[data-open] for the panel state.
- **`stereo-vu-meter-pill`** — Feed your own data by replacing target() in setup() with an AnalyserNode read — the meter only needs l / r values between 0 and 1. Root exposes data-l, data-r and data-run.
- **`card-stack-deck-swap`** — Each layout is a [data-mode] CSS rule setting --tx / --ty / --rot / --sc per card. Add a fourth card by copying a card button and its --N rules; the arrows and count update automatically.
- **`chromatic-focus-ring`** — CHIPS at the top of setup() is the label list. The ring is placed from offsetLeft / offsetTop on focusin, so any chip count or layout works — keep the [data-chip] buttons and aria-pressed.
- **`dither-horizon-divider`** — PALS in setup() holds the sky / ground RGB pairs. Size the band with the stage element; the canvas re-measures through ResizeObserver and pauses off-screen.

---

## The 24 modules in detail

### 01 · Studio Instruments & Switches

Switches, dials and presses for theme toggles and studio presets: a two-state safelight rocker, an oxidation ↔ reduction dial, a 2.5× drag loupe, a seal-stamp confirmation, a three-ink layer toggle bar with a drift slider and a crown timer.

| # | Module | Best for | What it does | Real-world pairing |
| --- | --- | --- | --- | --- |
| 01 | **Safelight rocker switch** · `safelight-rocker` | Photo editor theme toggle | A heavy darkroom rocker that snaps the whole stage between paper-white daylight and a red safelight wash. The test strip tints, the lamp warms and the readout names the wavelength. | Flip a photo editor or darkroom app between a neutral working light and a red safelight darkroom theme. |
| 02 | **Kiln atmosphere dial** · `kiln-atmosphere-dial` | Studio preset control | A rotary kiln control that travels from oxidation to reduction. Drag around the face, step with the arrow keys or press the two presets — the needle, glaze chip, chamber glow and temperature readout move together. | A two-pole studio preset control — warm ↔ cool, oxidation ↔ reduction — that steps a preview and numeric readout together. |
| 03 | **Loupe magnifier lens** · `loupe-magnifier-lens` | Image QA / map tile inspector | A 2.5× circular loupe that slides across a pressed-leaf plate and reveals a truly magnified copy of the engraving beneath it. Move the pointer, drag, step with arrow keys or press Centre lens — the readout tracks the glass in plate coordinates. | Inspect a design proof, map tile or photo at 2.5× without leaving the page — drag or arrow-key the loupe across the plate. |
| 04 | **Wax seal stamp** · `wax-seal-stamp` | Approve & seal confirmation | A brass hand stamp that drops onto a letter and lifts again, leaving an embossed oxblood wax seal. Each press replays the impression, warms the die and counts each sealing. | Make “Approve & seal” feel final on invoices, contracts and sign-off sheets — each press lands a wax seal and counts impressions. |
| 05 | **Ink drum toggle bar** · `ink-drum-toggle-bar` | Print layer / channel mixer | A risograph drum proof built from three multiply-blended ink passes — Pink, Blue and Yellow — each on its own switch, plus a drift slider that registers the drums off-centre. Toggle an ink and the paper reprints live; drag Drift to misalign every pass. | Let users switch ink plates or image channels on and off, and nudge a registration offset — a riso-proof layer mixer. |
| 06 | **Kitchen timer crown** · `kitchen-timer-crown` | Focus / darkroom timer | A brushed-brass kitchen timer with a knurled crown you twist by hand. Drag around the crown, scroll the wheel or step with arrow keys to set zero to sixty minutes; Start counts the ring down in real seconds and the bezel turns as the minutes move. | A minute-accurate countdown for pomodoro trays, darkroom sessions and lab benches, set by twisting the crown or stepping the keys. |

---

### 02 · Analog Print, Fabric & Lab Controls

Reference tabs, variant swatches and comparison tools: a specimen plate tab stack, a cloth swatch fan, a daylight ↔ UV comparison wipe, a 1 Hz escape-wheel ticker, a 4 × 3 colour tile picker and an order-slip receipt with copy and packed state.

| # | Module | Best for | What it does | Real-world pairing |
| --- | --- | --- | --- | --- |
| 07 | **Specimen plate tab** · `specimen-plate-tab` | Reference / documentation tabs | A herbarium sheet index with four pressed tab dividers. Choosing a tab presses it into the stack and swaps the specimen plate — fern, oak, moth or umbel — while the sheet number, binomial and pressing date ink in on the caption. | Switch between specimen sheets, asset versions or product dossiers with a pressed tab stack that swaps the full plate and caption. |
| 08 | **Fabric swatch fan** · `fabric-swatch-fan` | E-commerce variant picker | Five cloth swatches pinned on one brass rivet that fan out like a sample deck. Press Fan out to spread them around the pivot; choosing a swatch lifts it forward and reports its weave, weight and fibre in the readout. | Fan out textile or material swatches on a product page; picking one lifts it forward and reports weave, weight and fibre. |
| 09 | **UV fluorescence bar** · `uv-fluorescence-bar` | Before / after comparison wipe | An entomology card printed in two exposures: daylight ink on the left and a 365 nm UV glow layer on the right. Drag the lamp bar, click the plate or press arrow keys to slide the reveal — everything past the bar fluoresces mint, gold and violet. | Compare daylight vs UV, original vs edited or draft vs final with a draggable divider that wipes between two layers. |
| 10 | **Escape wheel ticker** · `escape-wheel-ticker` | Sync / countdown ticker | A watchmaker’s escape wheel that advances one tooth every second. Start it and the wheel snaps 24° per tick with a spring, the pallet fork rocks in time and the 60-second scale fills in real seconds; tap the wheel to step a tick by hand. | A 1 Hz progress indicator for uploads, renders and sync states, styled as a watchmaker’s escape wheel that steps one tooth per second. |
| 11 | **Glaze tile matrix** · `glaze-tile-matrix` | Colour palette / material picker | A 4 × 3 tray of fired ceramic test tiles with a brass cursor that slides between them. Click a tile or walk with the arrow keys — the cursor eases across, the large swatch re-glazes and the name, oxide formula and cone temperature update. | A 4 × 3 matrix of glaze, finish or colour swatches with a sliding cursor and a live detail panel for name, formula and temperature. |
| 12 | **Packing tag receipt** · `packing-tag-receipt` | Order confirmation summary | A perforated despatch slip on a brass clip with a live reference number. New ref prints the next order, Mark packed stamps the slip, and Copy slip writes the whole receipt to the clipboard with a textarea fallback. | A compact order confirmation summary — reference, line items, total, packed stamp and one-press clipboard copy for support or fulfilment. |

---

### 03 · 7-FX Rendering Inspector Controls

Inspector controls for rendering and design tokens: a CSS 3D foil tilt card, a four-layer elevation slider with real shadow values, a key-light azimuth compass, a gloss / roughness scrubber, a beam dimmer with spread and temperature, and a four-look LUT strip with strength.

| # | Module | Best for | What it does | Real-world pairing |
| --- | --- | --- | --- | --- |
| 13 | **PBR foil tilt card** · `pbr-foil-tilt-card` | Collector / membership card preview | A holographic foil card in CSS 3D that tilts toward the pointer, drags a specular glare across the lacquer and slides its conic diffraction through the hue range. Cycle three finishes — Holo, Gold and Silver — with the finish button or by pressing the card. | Preview a holographic, gold or silver foil card that tilts toward the pointer — loyalty tiers, collector editions and membership cards. |
| 14 | **Soft shadow elevation slider** · `soft-shadow-elev-slider` | Design-system elevation inspector | A brass medallion that rises off a slate floor as you drag the elevation slider. Four soft shadow layers compute live — offset and blur spread with height, the contact shadow tightens as it lands — and the ledger lists the real pixel values for each layer. | A live elevation-token inspector that shows the real four-layer shadow values at every height — for design systems, density scales and design hand-off. |
| 15 | **HDRI dome compass** · `hdri-dome-compass` | 3D lighting key-light control | A top-down studio dome with a brass softbox you orbit around a compass ring. A chrome sphere at the centre relights in real time — specular highlight, warm rim, floor shadow and softbox glow all follow the light; Snap 45° quantises the orbit. | A top-down azimuth compass for a studio softbox or key light — the preview sphere relights as you drag it around the ring. |
| 16 | **Planar reflection curtain** · `planar-reflect-curtain` | Material gloss / roughness scrubber | A bottle on a slate floor with a planar mirror beneath it. One gloss scrubber travels from matte to polished — the reflection fades up out of blur, an anisotropic sheen sweeps the glass, the floor pool brightens and a soft curtain of light rides the handle across the scene. | A matte ↔ gloss scrubber for material libraries, product renders and photo presets — reflection strength, blur and sheen respond together. |
| 17 | **Volumetric beam dimmer** · `volumetric-beam-dimmer` | Stage / atmosphere lighting control | A dark room with a window slit and a diagonal shaft of dusty light. Drive it live — Beam sets shaft opacity and floor pool, Spread opens or narrows the cone, and the colour button flips the source between tungsten 3200 K and daylight 5600 K while dust drifts inside the cone. | Control beam intensity, cone spread and colour temperature for stage, window-light or fog presets with a live preview scene. |
| 18 | **LUT grade preset strip** · `lut-grade-preset-strip` | Photo / video colour-grade picker | A filmstrip of four cinema looks — Neutral, Teal & Amber, Nordic Mist and Dusk Rose — above a live ridge-road sample frame. Choosing a preset slides the brass playhead and the strength slider blends the grade live: filter curve and tint overlay both follow. | Pick a cinema look and blend its strength live over a sample frame — a LUT preset strip for photo editors, video tools and colour-preview panels. |

---

### 04 · Kinetic Feedback & Micro-Physics

Feedback and micro-physics for real actions: a CTA with a canvas spark burst, a collapsible settings drawer pill, a silent dual-channel VU meter, a Stack / Fan / Focus card deck, a keyboard focus ring grid and a Bayer dither section divider.

| # | Module | Best for | What it does | Real-world pairing |
| --- | --- | --- | --- | --- |
| 19 | **Particle spark call to action** · `particle-spark-cta` | Submit / publish confirmation | A brass call-to-action button that throws a real canvas spark burst from its centre on every press. Twenty-eight particles fly out with drag, gravity and fading trails in brass, mint and paper-white — the loop stops the moment the last spark dies. | A single primary CTA that confirms with a brief particle burst — publish, submit or send actions that deserve a visible finish (ring pulse under reduced motion). |
| 20 | **Spring drawer pill** · `spring-drawer-pill` | Filter / effects drawer toggle | A compact pill that springs open a four-row effects drawer — Bloom, Grade, Grain and Vignette — on a real grid-template-rows 0fr → 1fr spring with an opacity fade. Every switch drives a live render tile: glow, tint, grain layer and vignette appear and the badge counts what is on. | A compact pill that expands a four-switch settings or filter drawer with a live preview tile and an on-count badge — header utility panels and mobile sheets. |
| 21 | **Stereo VU meter pill** · `stereo-vu-meter-pill` | Audio level meter (no sound output) | A dual-channel level meter in a pill: two rows of sixteen segments driven by a live signal engine with three sources — Tone, Beat and Noise — and a slow peak hold. Press the meter to pause or resume, cycle the source with the button; levels read out in real decibels. | A dual-channel VU meter pill for podcast editors, audio players and recording apps — purely visual, with three synthetic signal sources and peak hold. |
| 22 | **Card stack deck swap** · `card-stack-deck-swap` | Onboarding / collection browser | Three print-proof cards that rearrange between three real layouts — Stack, Fan and Focus. Mode buttons set the layout, clicking any card in Fan or Stack drops into Focus on that card, the Prev / Next buttons step between cards, and every move eases on a spring with transforms only. | Browse cards, templates or editions in Stack, Fan and Focus layouts — clicking a card in Fan or Stack drops straight into Focus on it. |
| 23 | **Chromatic focus ring** · `chromatic-focus-ring` | Keyboard-first settings / command palette | A five-chip settings grid whose focus indicator is one chromatic ring — a conic-gradient edge with offset teal and pink ghost rings — that glides between chips as real keyboard focus moves. Tab in, arrow around the grid and press Enter to select; the ring only shows for focus-visible. | A keyboard-first chip grid whose chromatic focus ring glides with real :focus-visible focus — settings panels, poster builders and command palettes. |
| 24 | **Dither horizon divider** · `dither-horizon-divider` | Section divider / header band | A section-transition band drawn on canvas with an ordered 4 × 4 Bayer dither between two palettes. The horizon drifts and tilts toward your pointer, the dither edge ripples with a slow noise term, and pressing the band or the Shift palette button cycles three palette pairs. | A low-contrast Bayer-dithered horizon band that separates content sections and follows the pointer — section transitions and hero footers. |


---

## Craft rules baked into every module

- **Scoped CSS** — every rule is prefixed with the module's root class (`.fx-tslr`, `.fx-tskd`, …); no global selectors, no resets, no `!important` on shared elements.
- **State on the root** — each module reflects its state in `data-*` attributes on the root (`data-dark`, `data-atmos`, `data-selected`, `data-open`, `data-gloss`, `data-run`…) so host apps can style or observe it without touching internals.
- **Real interactions** — pointer drags, wheel, keyboard, timers, canvas bursts, clipboard with a textarea fallback, ResizeObserver / IntersectionObserver, and a complete `destroy()` cleanup.
- **Hover behind `@media (hover: hover)`** — no sticky hover on touch; a visible `:active` press state everywhere; spring eases ≤ 700 ms.
- **No slop** — no uppercase eyebrow transforms, no sound, no dead buttons, no unlabelled icon-only controls, no mystery CJK-style badge clutter; copy is plain and explains what each control does.
- **Reduced motion** — transitions become instant, canvas/rAF loops draw a single static frame, pulses and keyframe animations are disabled.

---

## Zero overlap & untouched artifacts

- **Packs #1–#18 and `effects-shelf/`** were not modified (Effects Shelf stays frozen at 7,357 components).
- **Pack #19 v1** (`component-packs/2026-12-27-tactile-studio-pack-19/`, https://6rnk7t.csb.app/) was not modified; v2 is a new folder that reuses the same 24 slugs with refined implementations, copy, palette and previewer.
- **No `.zip`** was created.
- The first intermediate sandbox from this rebuild (`n394n4`) is stale; the link above (`hlgfft`) is the final build.

---

## Verification (2026-12-27)

| Pass | Command | Result |
| --- | --- | --- |
| Static manifest + zero-slop contract (audio APIs, uppercase transforms, `:focus-visible`, `aria-live`, required pairings) + boot + benchmark elements (headline, search, 4 family jumps, Quick Start) + 24 static pairing rows + 24 mounts in 4 groups + filters + search by name and use case + empty/reset + pairing row opens drawer with use/keyboard/recipe + card Copy code + 24×3 drawer stacks + copy + reduced-motion + overflow/CLS at 1440×900, 390×844, 844×390 | `node verify/verify.mjs` | **95 / 95 passed** |
| Per-module interactions (clicks, keys, drags, wheel, timers, focus, clipboard, canvas paint + clear) | `node verify/interact.mjs` | **130 / 130 passed** |
| Hover-delta pixel diff (rest vs hover vs Tab focus, ≥0.08%) | `node verify/hover-delta.mjs` | **24 / 24 passed** |
| Standalone snippet mount + destroy + React JSX parse (Babel) | `node verify/snippets.mjs` | **49 / 49 passed** |
| Tailwind snippet mount (Tailwind 3.4.16) | `node verify/tailwind.mjs` | **24 / 24 passed** |
| Live `csb.app` deployment (1440/390/844: overflow 0px, 24×3 stacks, copy, search, filters, pairing → drawer, 0 app errors; CLS verified locally at all three viewports < 0.02) | `node verify/live-full.mjs https://hlgfft.csb.app/` | **44 / 44 passed** |

- **CLS** — 0.0011 on desktop load (static skeleton + build-time pairing guide); < 0.02 at 1440×900, 390×844 and 844×390.
- **Overflow** — 0 px horizontal overflow at 1440×900, 390×844 and 844×390 (local and live).
- **Console / page errors** — 0 on local and live passes, all three viewports.

### Screenshots (live, host chrome hidden)

- `downloads/component-pack-studio-19-v2-live.png` — 1440×900 live Production Integration Bench: headline, quick search, family jumps, facts strip and the Quick start panel (HTML + CSS + JS / Tailwind / React steps, size, accessibility and keyboard notes).
- `downloads/component-pack-studio-19-v2-modules.png` — 1440×900 live composite: the complete 24-row Real-World Pairing Guide (top, 1440×400) over the live first-row module cards (bottom, 1440×500: live stages, module names and Best-for lines), separated by a 2px rule.

---

## Files

```
2026-12-27-tactile-studio-pack-19-v2/
├── index.html                 production bench previewer (built from build/page.template.html)
├── styles.css                 #0F1318 / #252C36 / #2DD4BF / #E6EDF3 / #94A3B8 previewer theme
├── app.js                     card builder, lazy mount lifecycle, filters, search, pairing guide wiring, code drawer (use/keyboard/recipe), quick copy
├── index.json                 24-module manifest (meta + code for all 3 stacks inline, palette, median size)
├── sandbox.config.json        {"template":"static"}
├── styles/fonts.css           self-hosted Switzer + Commit Mono (WOFF2 data URIs)
├── src/
│   ├── _kit.js                shared mount / define / code builder (htmlToJsx, template guards)
│   ├── registry.js            imports + groups
│   └── modules/*.js           24 modules (meta with use/pairing/keyboard/recipe, html, css, twHtml, twCss, setup)
├── modules/{slug}.json        24 standalone module records (with use, pairing, keyboard, recipe)
├── build/
│   ├── build-index.mjs        manifest + module records builder
│   ├── page.template.html     previewer template
│   ├── build-page.mjs         renders index.html (jumps, 24 pairing rows, skeleton, size note)
│   └── build-readme.mjs       renders this README
├── verify/                    verify.mjs · interact.mjs · hover-delta.mjs · snippets.mjs · tailwind.mjs
│                              live-full.mjs · live-shots.mjs · local-shots.mjs · deploy.mjs · dev.html · launch.mjs
└── README.md                  this file
```

---

## Search keywords, aliases & common misspellings

**Pack level:** Tactile Studio pack 19 v2 · Production Edition · tactile studio production edition · component pack 19 v2 · pack #19 v2 · pack 19 production · `tactile-studio-pack-19-v2` · `2026-12-27-tactile-studio-pack-19-v2` · 24 zero-dependency UI modules · 72 snippets · HTML CSS JS Tailwind React JSX · production integration bench · real-world pairing guide · quick start · silent components no sound · no audio uI · zero slop buttons · photo editor theme toggle · studio preset control · design-system elevation inspector · order confirmation summary · onboarding collection browser · `#0F1318` `#252C36` `#2DD4BF` `#E6EDF3` `#94A3B8` · dark developer slate mint-teal · 10-Desk inspired · 7-FX rendering lab inspired.

**v2 / production typos:** tactile studo pack 19 v2 · tatile studio · tactil studio · pack 19 produciton edition · production bench pack 19 · componet pack 19 v2 · compnent pack 19 v2 · compoent pack · unslopme pack 19 · unslopped pack 19 · silnet components · no sound ui pack · audio free components · intergration bench · pairng guide · real world pairing gude · quickstart pack 19 · copy paste components html tailwind react · 24 zero dependency modules.

**Misspellings / typos (modules):** safelight rockr · safe light switch · darkroom switch · photo editor theme toggle component · kiln dial · kiln atmospere · oxidaton reduction dial · studio preset dial · loupe magnifyer · magnifyer lens · magnifing glass · image qa loupe · wax seal stamp button · approve and seal button · embossed seal · wax stamper · ink toggle · riso toggles · risograph toggle · print layer mixer · registration drift · channel toggle · kitchen timer · timer crown · countdown dial · egg timer · focus timer · specimen tab · herbarium tabs · plant plate tabs · reference tabs · fabric swatch fan · cloth swatch deck · material swatch fan · ecommerce variant picker · UV bar · uv fluoresence · blacklight reveal · glow reveal slider · before after comparison wipe · escape wheel · escapement ticker · watch ticker · sync ticker · seconds indicator · glaze tiles · ceramic tile selector · pottery glaze picker · test tile matrix · colour palette picker · packing slip · order confirmation summary · receipt card · despatch tag · order slip · copy receipt · pbr foil card · holo foil tilt · holographic card tilt · foil glare card · membership card preview · soft shadow slider · elevation shadow control · shadow spread slider · design system elevation inspector · hdri dome · softbox compass · studio light angle · key light azimuth · reflection scrubber · glossy reflection slider · matte gloss compare · material gloss scrubber · volumetric beam · god ray dimmer · light shaft control · beam spread · color temperature toggle · lut presets · color grade presets · film look switcher · cinema grade strip · colour grade picker · spark button · particle cta · confetti button · canvas sparks · submit confirmation button · fx drawer pill · effects drawer · collapsible fx pill · filter drawer toggle · vu meter pill · stereo meter · audio level meter · peak hold meter (no sound) · card stack · deck swap · stacked fan focus cards · onboarding browser · collection browser · focus ring · chromatic focus · keyboard focus indicator · command palette focus · dither divider · bayer dither · dithered horizon · dithered section band · section divider.

**Module aliases:**

- *safelight-rocker* — darkroom safelight switch, photo editor theme toggle, light/dark theme rocker, heavy paddle switch, daylight darkroom toggle, 3D rocker switch.
- *kiln-atmosphere-dial* — oxidation reduction knob, studio preset dial, pottery kiln dial, celadon tenmoku dial, rotary atmosphere control, two-pole preset knob.
- *loupe-magnifier-lens* — magnifying glass UI, draggable loupe, 2.5x zoom lens, image QA loupe, map tile inspector, print proof magnifier.
- *wax-seal-stamp* — wax stamp button, approve and seal, letter seal press, embossed seal confirmation, sign-off stamp.
- *ink-drum-toggle-bar* — riso ink switches, print layer mixer, channel toggle bar, spot colour layer switch, print registration slider, CMYK mini toggles.
- *kitchen-timer-crown* — rotary timer, focus timer crown, darkroom timer, brass timer bezel, twist timer, minute crown, pomodoro dial.
- *specimen-plate-tab* — herbarium index tabs, reference tabs, documentation tabs, botanical plate switcher, filing tabs panel.
- *fabric-swatch-fan* — material sample fan, e-commerce variant picker, swatch book deck, colour swatch fan, textile sample selector.
- *uv-fluorescence-bar* — before after comparison slider, uv wipe slider, comparison wipe, glow reveal slider, lamp bar, image compare.
- *escape-wheel-ticker* — sync progress ticker, mechanical seconds ticker, escapement animation, countdown ticker, 1Hz progress.
- *glaze-tile-matrix* — colour palette picker, material tile picker, tile picker grid, ceramic swatch selection, glaze matrix.
- *packing-tag-receipt* — order confirmation summary, order receipt card, despatch slip, perforated order tag, packed stamp, copy receipt.
- *pbr-foil-tilt-card* — holographic tilt card, membership card preview, collector card, iridescent card, 3D tilt foil card, loyalty tier card.
- *soft-shadow-elev-slider* — design-system elevation inspector, shadow elevation control, elevation token slider, material elevation, depth shadow slider.
- *hdri-dome-compass* — key light azimuth, light direction picker, softbox angle dial, environment light compass, 3D lighting control.
- *planar-reflect-curtain* — material gloss scrubber, roughness scrubber, gloss reflection slider, mirror reflection scrubber, glossy matte slider.
- *volumetric-beam-dimmer* — stage lighting control, god rays control, light cone slider, spotlight beam dimmer, beam spread and temperature.
- *lut-grade-preset-strip* — colour grade picker, colour grading presets, film LUT switcher, look book strip, strength blend slider.
- *particle-spark-cta* — spark burst button, submit confirmation CTA, publish button, click confetti canvas, particle button.
- *spring-drawer-pill* — filter drawer toggle, fx toggle drawer, collapsible effects pill, settings drawer pill, render settings pill.
- *stereo-vu-meter-pill* — vu meter widget, audio level meter, level meter pill, L/R meter, podcast editor meter, peak hold meter.
- *card-stack-deck-swap* — onboarding browser, collection browser, stack fan focus switcher, card deck layout toggle.
- *chromatic-focus-ring* — keyboard focus indicator, focus indicator ring, command palette focus ring, settings chip grid, tab ring.
- *dither-horizon-divider* — section divider, header band, bayer dither divider, bayer band, dithered gradient section.
