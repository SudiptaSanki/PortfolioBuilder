# Festival & Kinetic Showtime — 24 zero-dependency components

Vol. 11 of the component packs. Twenty-four standalone modules in four groups — **Hero & Framing**,
**Scroll & Motion**, **Schedule & Rules** and **Interactive & Showtime** — lifted from the mechanics of
a five-day college festival site and rebuilt from scratch: original names, copy, SVG and Canvas art,
no images, no fonts to fetch, no packages. Every module ships **HTML + CSS + Vanilla JS**,
**Tailwind**, and **React / JSX**, generated from the same source the live preview runs.

- **Live preview:** https://lm8w7t.csb.app/
- **CodeSandbox editor:** https://codesandbox.io/s/lm8w7t
- **Dependencies:** none. Fonts are self-hosted in `styles/fonts.css` as WOFF2 data URIs.
- **Built:** 2026-12-11
- **Palette:** slate `#0D1117`, magenta `#EC4899`, lime `#C8FF00`, with violet `#8B6CFF`,
  cyan `#37E6D2` and amber `#FFB347` as group tones. Deep Plum `#27003E` is used inside the day grid
  and the ridge amber `#F6BC3E` inside the card deck, matching the references they generalise.

## Layout

```
index.html               previewer shell (filter pills, search, copy-code drawer)
preview.css              previewer styling (slate / magenta / lime)
preview.js               card grid, lazy mounting, filters, drawer, copy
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
import { mount, code, meta } from './src/modules/scroll-spin-card-deck.js';

const instance = mount(document.querySelector('.slot'), {});
// instance.root · instance.meta · instance.destroy()

code.htmlCssJs; // complete drop-in: wrapper + <style> + <script>
code.tailwind;  // utility markup + the state CSS utilities cannot express
code.react;     // functional component with the same setup()
```

Each `modules/{slug}.json` holds that module on its own:

```json
{ "slug": "scroll-spin-card-deck", "group": "Scroll & Motion",
  "stacks": { "html_css_js": "…", "tailwind": "…", "react_jsx": "…" } }
```

`mount()` injects a scoped `<style>` and the component root, runs `setup(root)`, and returns a
`destroy()` that removes both and aborts every listener, timer, observer and animation frame. The
setup function is serialised into the snippets, so it only touches its argument and browser globals —
no imports, no module-scope data. That is why data-driven modules carry their own data literal inside
`setup`.

## The twenty-four modules

**Hero & Framing** — `stained-glass-frame` (flat SVG panes, pointer light, parallax) ·
`crossing-curved-ribbons` (two cubic-Bézier ribbons across a 2050-unit artboard with animated
`<textPath startOffset>`) · `orbiting-sticker-badges` (two counter-rotating orbits, pause on hover) ·
`floating-pill-navbar` (condenses on scroll, sliding indicator, arrow keys) ·
`hard-shadow-pill-cta` (4px 5px solid offset, magnetic lean, stamp counter) ·
`splash-gate-curtain` (two-panel split, Escape re-closes).

**Scroll & Motion** — `scroll-spin-card-deck` (true `perspective(1200px)` ring, eight cards at
`rotateY + translateZ`, 23px radius, 5px `#F6BC3E` ridge, scrub/drag/arrow) ·
`scroll-word-highlight` (word-by-word scroll reveal, progress rail) ·
`horizontal-story-strip` (snap track, drag, wheel-to-x, arrows) ·
`procedural-marquee-gallery` (seeded poster art, two opposing rows, three speeds) ·
`parallax-sticker-scatter` (spring parallax by depth, click to lift) ·
`kinetic-ticker-band` (two counter-running skewed bands, drag to throw, pause).

**Schedule & Rules** — `day-selector-grid` (six 0-radius, 2px-outlined colour tiles 00–05 on
Deep Plum `#27003E`, live schedule panel) · `rules-index-cards` (four numbered colour cards with
4px 5px shadows, one open at a time) · `stage-timetable-tabs` (stage tabs, sliding underline, live
"now" row, detail strip) · `countdown-ticket-pill` (perforated ticket, generated barcode, live
day/hour/minute/second countdown) · `lineup-hover-ledger` (generated duotone posters, hover preview,
click to pin) · `venue-zone-chips` (chips isolate a zone on the site map).

**Interactive & Showtime** — `audio-stage-equalizer` (muted Web Audio oscillator → AnalyserNode →
32-band canvas, synthetic fallback) · `confetti-burst-trigger` (gravity, drag, spin, finite life) ·
`pass-modal-sheet` (3D-tilting pass, generated QR, focus trap) ·
`team-registration-stepper` (validated three steps, roster counter, entry code) ·
`sponsor-orbit-strip` (two elliptical lanes, upright marks, tier readout) ·
`back-to-top-orb` (scroll-progress ring, percentage, smooth return).

## Performance notes

- The previewer mounts at most **5 live cards** (3 under 760 px) and evicts the farthest when the cap
  is reached; cards outside a 700 px margin are torn down.
- Every module returns a cleanup that aborts its listeners and cancels its `requestAnimationFrame`
  loop; the previewer's Replay button exercises that path on every card.
- Canvas modules cap device pixel ratio at 2 and read their size from a `ResizeObserver`.
- `prefers-reduced-motion` is honoured in the glass, ribbons, orbits, deck, word reveal, marquee,
  ticker, gate, equalizer, confetti, pass sheet, sponsor lanes and back-to-top orb.

## Verification

Run with the local Chromium harness (`LD_LIBRARY_PATH` for the container's X libraries):

```bash
node verify/verify.mjs        # manifest, boot, 24 mounts, filters, drawer 24×3, copy, 3 viewports
node verify/interactions.mjs  # a targeted interaction for every one of the 24 modules
node verify/snippets.mjs      # all 24 vanilla snippets mount + clean up; all 24 React snippets parse
node verify/tailwind.mjs      # all 24 Tailwind snippets mount with the Play CDN applied
node verify/live.mjs          # deployed csb.app: gate, boot, served JSON, mounts, copy, screenshots
node verify/live-check.mjs    # lean deployed re-check: 1440 + 390 boot, mounts, module JSON, copy
```

Results at delivery:

- **53 / 53** layout checks — 24 cards and four groups, real boxes for all 24, group pills 6 each,
  search, drawer with three full stacks for all 24, clipboard copy, Escape, reduced-motion remount,
  0 horizontal overflow and 0 console errors at **1440×900**, **390×844** and **844×390**.
- **38 / 38** interaction checks — every module driven and observed.
- **49 / 49** snippet checks — 24 standalone HTML/CSS/JS snippets mounted and destroyed in blank pages
  with no console errors, and 24 React snippets parsed with Babel's JSX preset.
- **24 / 24** Tailwind checks — every Tailwind wrapper carries its module's base rule, so the mount
  point is sized, and the utilities resolve against the Play CDN.
- **7 / 7** live checks on `https://lm8w7t.csb.app/` — gate, boot with 24 cards and four groups,
  24 mounts with real boxes, `index.json` + `modules/countdown-ticket-pill.json` served with all three
  stacks, clipboard copy, and no horizontal overflow at 1440 and 390 px. A heavier live run (screenshots,
  drawer, 390 px) passed 9 / 9 on the preceding build of the same source.

Delivery screenshots: `downloads/component-pack-festival-showtime-live.png` and
`downloads/component-pack-festival-showtime-spin.png`.

The build was deployed with CodeSandbox's static Define API (no `package.json`;
`sandbox.config.json` pins `{"template":"static"}`). Sandboxes are create-only, so `lm8w7t` is the
only ID to share. `effects-shelf/` was not touched.
