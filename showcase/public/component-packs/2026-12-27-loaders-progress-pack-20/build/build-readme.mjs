/* Generates README.md from index.json + the deploy cache + measured verification numbers.
   Run from the pack root:
   node --experimental-default-type=module build/build-readme.mjs
*/

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'index.json'), 'utf8'));
const cache = JSON.parse(fs.readFileSync('/workspace/.cache/csb-loaders-pack-20.json', 'utf8'));
const pad = (n) => String(n).padStart(2, '0');

const sizeKB = ((manifest.medianHtmlCssJsChars || 0) / 1024).toFixed(1);
const totalKB = Math.round(manifest.components.reduce((sum, c) => sum + c.snippets.html.length, 0) / 1024);
const familyName = (id) => (manifest.families.find((f) => f.id === id) || {}).name || '';

const localDeltas = {
  'bouncing-ball': 3.8291, 'spinner-arc': 0.7158, 'bouncing-dots': 0.6035, 'pulse-rings': 2.1655, 'indeterminate-bar': 1.0007,
  'skeleton-shimmer': 15.1609, 'orbit': 1.5232, 'equalizer-bars': 5.1572, 'square-morph': 5.2161, 'liquid-fill': 0.6634,
  'dot-grid-wave': 2.6502, 'infinity-trail': 1.3852, 'flipping-square': 4.1963, 'gradient-ring': 3.358, 'typing-dots': 0.2227,
  'spoke-spinner': 0.6025, 'percent-bar': 0.9431, 'chasing-squares': 2.6899, 'text-shimmer': 0.9118, 'battery-charge': 0.6563
};
const liveDeltas = {
  'bouncing-ball': 3.5769, 'spinner-arc': 0.7083, 'bouncing-dots': 0.7864, 'pulse-rings': 1.6027, 'indeterminate-bar': 1.3141,
  'skeleton-shimmer': 13.7144, 'orbit': 1.5274, 'equalizer-bars': 4.9373, 'square-morph': 4.2103, 'liquid-fill': 0.6858,
  'dot-grid-wave': 2.7629, 'infinity-trail': 1.3913, 'flipping-square': 4.3759, 'gradient-ring': 3.3533, 'typing-dots': 0.24,
  'spoke-spinner': 0.5988, 'percent-bar': 0.8154, 'chasing-squares': 3.4305, 'text-shimmer': 0.5225, 'battery-charge': 0.6563
};

function familyTable(group) {
  const rows = manifest.components
    .filter((c) => c.family === group.name)
    .map((c) => `| ${pad(c.order)} | **${c.name}** · \`${c.slug}\` | ${c.use} | ${c.description} | ${c.pairing} |`)
    .join('\n');
  return `### ${group.index} · ${group.name}\n\n${group.note}\n\n| # | Module | Best for | What it does | Real-world pairing |\n| --- | --- | --- | --- | --- |\n${rows}\n`;
}

const pairingRows = manifest.components
  .map((c) => `| ${pad(c.order)} | **${c.name}** → **${c.use}** | ${c.hint} · \`${(/role="[^"]+"/.exec(c.aria) || ['role="status"'])[0]}\` | ${c.pairing} |`)
  .join('\n');

const ariaRows = manifest.components
  .map((c) => `| \`${c.slug}\` | ${c.aria} | ${c.keyboard} |`)
  .join('\n');

const recipeRows = manifest.components
  .map((c) => `- **\`${c.slug}\`** — ${c.recipe}`)
  .join('\n');

const motionRows = manifest.components
  .map((c) => `| ${pad(c.order)} · ${c.name} | ${localDeltas[c.slug].toFixed(2)}% | ${liveDeltas[c.slug].toFixed(2)}% |`)
  .join('\n');

const aliases = {
  'bouncing-ball': 'bouncing ball loader, gravity ball spinner, squash and stretch ball, ball with shadow, loading ball, drop bounce spinner, bouncing sphere.',
  'spinner-arc': 'arc spinner, svg spinner, material spinner, circular loading arc, stroke-dasharray spinner, partial ring spinner, breathing arc spinner.',
  'bouncing-dots': 'three dots loader, bouncing dots spinner, dot wave, ellipsis loader, typing wave dots, three bouncing dots, dot hop loader.',
  'pulse-rings': 'ripple loader, radar ping, pulse rings, sonar loader, expanding rings, live status pulse, concentric rings loader.',
  'indeterminate-bar': 'indeterminate progress bar, top loading bar, dual bar sweep, sliding highlight bar, route loading bar, unknown progress bar, marquee progress.',
  'skeleton-shimmer': 'skeleton loader, content placeholder, shimmer placeholder, card skeleton, ghost card loader, facebook style skeleton, content placeholder with avatar.',
  'orbit': 'orbit spinner, orbiting dots loader, planet loader, dual orbit loader, satellite spinner, atomic loader, galaxy thinking indicator.',
  'equalizer-bars': 'equalizer loader, five bars loader, bar visualizer loader, rhythm bars, processing bars, pulsing bars, graphic equaliser loader.',
  'square-morph': 'morphing square loader, square to circle spinner, shape morph loader, diamond circle loader, geometric morph spinner, squaremorph.',
  'liquid-fill': 'liquid fill gauge, liquid level indicator, wave fill loader, water tank gauge, storage capacity meter, liquid progress circle, fill level slider.',
  'dot-grid-wave': 'dot grid loader, 4x4 dot matrix, dot wave spinner, matrix pulse loader, diagonal dot wave, grid of dots loader, dots ripple grid.',
  'infinity-trail': 'infinity loader, infinity loop spinner, comet trail loader, figure eight loader, path trail loader, orbit comet, motion path spinner.',
  'flipping-square': 'flip square loader, 3d tumbling square, flipping tile loader, cube flip spinner, rotateX rotateY square, flipping card loader.',
  'gradient-ring': 'gradient spinner, conic gradient ring, glowing ring loader, gradient circle progress, conic loader, glowing tip ring.',
  'typing-dots': 'typing indicator, chat typing dots, message bubble loader, typing bubble, three dot chat loader, composing indicator.',
  'spoke-spinner': 'spoke spinner, radial spinner, classic spinner, 12 spoke loader, clock spinner, ios style spinner, rotating spokes.',
  'percent-bar': 'percent bar, determinate progress bar, percentage progress, upload progress bar, progress bar with percent, progress slider, complete progress bar.',
  'chasing-squares': 'chasing squares loader, square chase spinner, perimeter chase loader, 3x3 squares loader, hopping squares, corner chase spinner.',
  'text-shimmer': 'text shimmer, shimmer text loader, loading text sheen, headline shimmer, skeleton text loader, loading workspace text, gradient text loader.',
  'battery-charge': 'battery loader, battery charge indicator, battery level widget, charging battery icon, segmented battery, battery percent slider, low battery amber.'
};

const aliasRows = manifest.components
  .map((c) => `- *${c.slug}* — ${aliases[c.slug]}`)
  .join('\n');

const due = cache.at.slice(0, 10);

const md = `# Loader Bench · Component Pack #20 · Loaders & Progress Indicators

**20 zero-dependency loaders and progress readouts · 60 copy-ready snippets · 4 families of 5 · 20 real-world pairings · live 0–100% scrubbers.**

A standalone, zero-dependency, multi-stack component pack of loading states for Muse's production website: every-day spinners and pulses, surface skeletons and fluid shapes, kinetic geometry and trails, plus precision readouts and determinate progress. Every module is scoped to one root class, ships as **HTML + CSS + JS**, **Tailwind** and **React / JSX**, respects \`prefers-reduced-motion\`, and is driven by a shared production bench with **Pause / Resume**, **Speed** (0.5× / 1× / 2×), **Size** (SM / MD / LG), a \`/\` quick search, family tabs, a 20-row Real-World Pairing Guide and a code drawer with **Best for**, **Pairing**, **ARIA**, **Keyboard** and **Recipe** notes.

| | |
| --- | --- |
| **Pack** | \`2026-12-27-loaders-progress-pack-20/\` (\`loaders-progress-pack-20\`, version \`1.0.0\`) |
| **Live preview** | **${cache.live}** |
| **CodeSandbox editor** | ${cache.editor} |
| **Sandbox ID** | \`${cache.id}\` (deployed ${due}, ${cache.files} files, ~${Math.round(cache.chars / 1024)} KB) |
| **Source** | \`component-packs/2026-12-27-loaders-progress-pack-20/\` (no \`.zip\`) |
| **Modules** | 20 (\`src/modules/*.js\`, one JSON record per module in \`modules/\`, full manifest \`index.json\`) |
| **Stacks per module** | HTML + CSS + Vanilla JS · Tailwind (v3 / v4) · React / JSX → 60 snippets |
| **Dependencies** | 0 — plain DOM APIs, no frameworks, no CDNs, no build step, fonts self-hosted as WOFF2 data URIs |
| **Audio** | None — zero \`AudioContext\`, no \`<audio>\`, no oscillators, no media calls in any of the 60 snippets |
| **Size** | Median **${sizeKB} KB** per HTML + CSS + JS snippet, unminified · **${totalKB} KB** for all 20 |
| **Palette** | Base \`#0F1216\` · cards \`#161B22\` · hairline border \`#262E3A\` · accent Electric Cyan \`#22D3EE\` · secondary Mint Emerald \`#34D399\` · amber \`#F59E0B\` (Battery low state only) · text \`#E6EDF3\` / \`#94A3B8\` |
| **Live screenshots** | \`downloads/component-pack-loaders-20-live.png\` · \`downloads/component-pack-loaders-20-grid.png\` · \`downloads/component-pack-loaders-20-drawer.png\` · \`downloads/component-pack-loaders-20-mobile.png\` |

---

## The four families (5 modules each)

| # | Family | Bench tab | Slugs |
| --- | --- | --- | --- |
| 01 | **Core Spinners & Pulses** | Core | \`bouncing-ball\`, \`spinner-arc\`, \`bouncing-dots\`, \`pulse-rings\`, \`indeterminate-bar\` |
| 02 | **Surfaces, Shapes & Fluid** | Surfaces | \`skeleton-shimmer\`, \`orbit\`, \`equalizer-bars\`, \`square-morph\`, \`liquid-fill\` |
| 03 | **Grids, Trails & Kinetic Geometry** | Kinetic | \`dot-grid-wave\`, \`infinity-trail\`, \`flipping-square\`, \`gradient-ring\`, \`typing-dots\` |
| 04 | **Precision Readouts & Determinate Progress** | Progress | \`spoke-spinner\`, \`percent-bar\`, \`chasing-squares\`, \`text-shimmer\`, \`battery-charge\` |

### What is on the bench

- **Header bar** — brand, section links (Quick start · Pairing guide · Modules · Integration), pack meta and a scroll-progress hairline.
- **Bench hero** — headline, lede, four jump-to-family links, a facts strip (modules, dependencies, snippets, median size, bench controls, palette swatches) and a compact **4-step Quick Start** panel for HTML + CSS + JS, Tailwind and React / JSX.
- **Sticky bench controls** — family tabs (\`All\`, \`Core\`, \`Surfaces\`, \`Kinetic\`, \`Progress\`), the \`/\` quick search (searches name, slug, family, description, use case, pairing, hint, ARIA notes), a global **Pause / Resume** toggle, **Speed** (\`0.5× / 1× / 2×\`) and **Size** (\`SM / MD / LG\`) selectors, plus the \`Showing 20 / 20\` counter.
- **Live scrubbers inside determinate cards** — **Liquid Fill**, **Percent Bar** and **Battery Charge** carry a labelled \`<input type="range">\` so you can drag 0% → 100% and watch the visual, the readout and the ARIA value update together.
- **Real-World Pairing Guide** — a 20-row table (\`Loader → Best use case → Timing / ARIA → Open code\`); pressing any row opens that module's code drawer.
- **Module grid** — four family sections with five cards each; every card has a live stage, **Best for** line, a sentence-case *Try:* hint, **Reset**, **Copy code** and **Code** buttons.
- **Code drawer** — three tabs (\`HTML + CSS + JS\`, \`Tailwind\`, \`React / JSX\`), metadata rows for **Best for**, **Pairing**, **ARIA**, **Keyboard** and **Recipe**, and a real **Copy** button with \`Copied\` feedback.
- **Integration contract** — mount-from-source, copy-a-stack and the manifest shape.

---

## Quick start — drop any module into HTML, Tailwind or React

\`\`\`html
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
\`\`\`

- **HTML + CSS + JS tab** — one wrapper div, one scoped \`<style>\` block, one IIFE. One instance per id; rename \`fx-<slug>\` for a second copy. Call \`destroy()\` before removing the node.
- **Tailwind tab** — Tailwind v3 / v4 utilities carry layout and colour; the short \`<style>\` block keeps keyframes, gradients, state hooks and pseudo-elements the utilities cannot express. The base rule sizes the mount point.
- **React / JSX tab** — a zero-dependency functional component (\`useEffect\` + \`useRef\`) that runs the same \`setup(root)\` and returns its cleanup on unmount. JSX-safe markup (\`className\`, \`viewBox\`, \`preserveAspectRatio\`, self-closing \`<input />\`, no \`style\` attributes).

### Or mount from the source module

\`\`\`js
import { mount } from './src/modules/bouncing-ball.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root   — the .fx-root element
// inst.meta   — { slug, name, family, use, pairing, blurb, hint, keyboard, recipe, aria }
// inst.destroy() — removes nodes, styles and listeners
\`\`\`

\`\`\`js
import { code } from './src/modules/percent-bar.js';

code.htmlCssJs; // complete HTML + CSS + vanilla JS drop-in
code.tailwind;  // Tailwind build
code.react;     // React / JSX component
code.html; code.css; code.js; // raw parts
\`\`\`

### Drive any module from the shared bench custom properties

\`\`\`css
:root {
  --fx-dur: 1;    /* animation clock multiplier: 0.5 for 2× speed, 2 for 0.5× speed */
  --fx-scale: 1;  /* figure scale: 0.8 (SM), 1 (MD), 1.18 (LG) */
}
\`\`\`

Every module's animations are written as \`calc(<base>s * var(--fx-dur, 1))\` and every figure is centred with \`translate(-50%, -50%) scale(var(--fx-scale, 1))\`, so a host page can pause, speed up or resize all instances from the root without touching a module. Pausing is one CSS rule: \`html[data-fx-paused="true"] .fx-root *, html[data-fx-paused="true"] .fx-root *::before { animation-play-state: paused !important; }\`.

### Or read the manifest

- \`index.json\` — \`pack\`, \`title\`, \`version\` (\`1.0.0\`), \`built\`, \`count\` (20), \`families[]\` (and \`groups[]\` alias), \`stacks\`, \`dependencies\` (0), \`audio\` (false), \`palette\`, \`medianHtmlCssJsChars\`, \`components[]\`. Every component carries \`order, id, slug, name, family, familyId, familyShort, description, use, pairing, aria, summary, hint, keyboard, recipe, sizeBytes, snippetBytes{html,tailwind,react}, module, source, stacks, snippets{html,tailwind,react}, code{html,css,js,htmlCssJs,tailwind,react}\`.
- \`modules/{slug}.json\` — 20 standalone records: \`pack\`, \`slug\`, \`name\`, \`family\`, \`description\`, \`use\`, \`pairing\`, \`aria\`, \`sizeBytes\`, \`snippetBytes\`, \`hint\`, \`keyboard\`, \`recipe\`, \`source\`, \`dependencies\`, \`snippets{html,tailwind,react}\`, \`stacks{html_css_js,tailwind,react_jsx}\`.

### Dev bench & rebuild steps

\`\`\`text
# serve the pack folder with any static server, then:
#   /verify/dev.html?slug=<slug>&size=desk|phone|band
#   /verify/dev.html?list=<slug>,<slug>
#   /verify/dev.html            (all 20 on one bench)
\`\`\`

\`\`\`bash
node --experimental-default-type=module build/build-index.mjs   # index.json + modules/*.json
node --experimental-default-type=module build/build-page.mjs    # index.html (static pairing guide + skeleton)
node --experimental-default-type=module build/build-readme.mjs  # this README
\`\`\`

---

## Accessibility, ARIA & motion guarantees

- **Roles** — every indeterminate loader exposes \`role="status"\` + \`aria-label\` on its figure; the three determinate modules expose \`role="progressbar"\` with \`aria-valuemin="0"\`, \`aria-valuemax="100"\`, live \`aria-valuenow\` and \`aria-valuetext\` ("64 percent", "100 percent, fully charged").
- **Live readouts** — Percent Bar, Liquid Fill, Battery Charge and the card toast are \`aria-live="polite"\`; decorative shapes are \`aria-hidden="true"\`.
- **Sliders** — the three scrubbers are real \`<input type="range" min="0" max="100" step="1">\` controls inside a wrapping \`<label>\`, with \`aria-label\`, Arrow-key stepping, Home / End bounds and a 2px \`#22D3EE\` \`:focus-visible\` ring.
- **Reduced motion** — every module has its own \`@media (prefers-reduced-motion: reduce)\` block: animations resolve to \`none\` and each loader holds a readable static pose (the ball parks on the floor, the spinner arc freezes at 152/339, the comet sits at the path start, the percent bar drops its sheen, the shimmer headline becomes flat text). Measured 0% pixel delta over 380 ms on all sampled stages with reduced motion emulated (local and live).
- **Motion** — animations run on GPU-composited \`transform\` / \`opacity\`, plus \`stroke-dashoffset\` (Spinner Arc), \`stroke-dasharray\`, \`offset-distance\` (Infinity Trail), \`filter: brightness\` (Flipping Square) and \`background-position\` on a 12px fill (Percent Bar).
- **Size** — median **${sizeKB} KB** per HTML + CSS + JS snippet, unminified; **${totalKB} KB** for all 20.
- **Zero external runtime requests** — fonts are self-hosted WOFF2 data URIs (\`styles/fonts.css\`); scripts are local ES modules; no CDN, no image fetches.

---

## Real-world pairing guide (20 rows)

| # | Loader → use | Timing / ARIA | Where it earns its place |
| --- | --- | --- | --- |
${pairingRows}

---

## ARIA & keyboard contract (all 20)

| Module | Accessible roles & notes | Keyboard / bench behaviour |
| --- | --- | --- |
${ariaRows}

---

## Integration recipes (all 20)

${recipeRows}

---

## The 20 modules in detail

${manifest.families.map(familyTable).join('\n---\n\n')}

---

## Verification (${due})

| Pass | Command | Result |
| --- | --- | --- |
| Static contract (manifest, 4 × 5 families, exact 20 required slugs, palette, zero audio APIs, zero uppercase transforms, roles + aria-labels, determinate progressbar + slider + focus ring, amber only on Battery, no pure black, no remote URLs, 20 module files, no \`.zip\`) + desktop 1440×900 (bench, 20 mounted boxes, 20 motion deltas, grid motion delta, Pause / Resume, Speed ×3, Size ×3, 3 scrubbers with readout + ARIA + pixels, Reset, family tabs, \`/\` search + Escape / Clear / empty / reset, 20-row pairing guide → drawer, 20 × 3 drawer stacks, Copy, card Copy code, reduced motion, zero audio calls, zero external / failed requests, CLS, overflow) + mobile 390×844 + landscape 844×390 | \`node verify/verify.mjs\` | **100 / 100 passed** |
| Standalone snippet mount + destroy (20) · standalone 0→100% slider check on the 3 determinate snippets · React JSX parse with Babel (20) · Babel available | \`node verify/snippets.mjs\` | **44 / 44 passed** |
| Tailwind snippet mount with Tailwind 3.4.16 Play CDN (cached locally) | \`node verify/tailwind.mjs\` | **20 / 20 passed** |
| Live \`csb.app\` sandbox at 1440×900, 390×844 and 844×390: overflow 0px, CLS, 20 cards + 20 mounted boxes + roles, 20 live motion deltas + grid delta, Pause / Resume, Speed, Size, 3 scrubbers, tabs, \`/\` search, pairing → drawer, 20 × 3 stacks, Copy, reduced motion, zero audio calls, 0 app errors | \`node verify/live-full.mjs ${cache.live}\` | **32 / 32 passed** |

- **Horizontal overflow** — 0 px at 1440×900, 390×844 and 844×390 (local and live); \`documentElement.scrollWidth === innerWidth\` at every viewport.
- **CLS** — local: 0.0007 (1440×900) · 0 (390×844) · 0 (844×390); live: 0.0063 (1440×900) · 0 (390×844) · 0 (844×390) — all < 0.02.
- **Console / page errors** — 0 local across all three viewports; 0 app errors live (CodeSandbox host noise excluded).
- **Network** — 0 external requests, 0 failed requests, 0 4xx/5xx on the local pass; fonts are inline data URIs.
- **Audio / media** — instrumented \`AudioContext\`, \`webkitAudioContext\`, \`OfflineAudioContext\`, \`Audio\` and \`HTMLMediaElement.prototype.play\` recorded **0 calls**; 0 \`<audio>\` / \`<video>\` elements in the DOM.
- **Pause** — \`data-fx-paused="true"\`, \`aria-pressed="true"\`, label \`Resume\`, computed \`animation-play-state: paused\`; frames 380 ms apart measured **0% pixel delta**; Resume restores motion (delta ≥ 0.05%).
- **Speed** — \`--fx-speed\` 2 → \`--fx-dur\` 0.5 → Bouncing Dots \`animation-duration\` 0.96s → **0.48s**; 0.5× → 1.92s; 1× → 0.96s (Spinner Arc 1.6s → 0.8s → 3.2s).
- **Size** — \`--fx-scale\` 1.18 → figure transform matrix **1.18**, Bouncing Ball figure 250 px → **295 px**; SM 0.8 → **200 px**.
- **Scrubbers (local + live)** — Liquid Fill 10% → 90% (live 12% → 88%): readout, \`aria-valuenow\` / \`aria-valuetext\` and liquid height update, pixel delta ≥ 2%. Percent Bar 25% → 100% (live 30% → 100%): fill ratio 0.25 → ≥ 0.99, state \`In progress\` → \`Complete\`, \`data-complete="on"\`, fill turns mint, pixel delta ≥ 2%. Battery Charge: 10% → \`data-level="low"\` \`--seg #F59E0B\` rgb(245,158,11); 45% → \`mid\` #22D3EE; 96%/100% → \`full\` #34D399, \`data-full="on"\`, \`fx-battery-glow\` running, 5 segments lit, "Fully charged"; pixel delta 10% → 100% ≥ 1%.
- **Search** — \`/\` focuses \`#search\`; \`amber\` → battery-charge only; \`battery-charge\` → one card; \`bouncing\` → bouncing-ball + bouncing-dots; \`typing\` → typing-dots; \`upload progress\` → percent-bar; \`no-such-loader-xyz\` → empty state \`Showing 00 / 20\` + Reset restores 20 cards / 20 mounted; Escape clears.

### Measured motion pixel deltas (frames ~380 ms apart, % of stage pixels changed, threshold > 8/255)

| Module | Local | Live |
| --- | --- | --- |
${motionRows}
| **Grid viewport (family A rows, 1440×900, max of three 340 ms steps)** | **0.70%** | **0.51%** |

Paused: 0% · Reduced motion (8 sampled stages local, 4 live): 0%.

### Screenshots (live, host chrome hidden)

- \`downloads/component-pack-loaders-20-live.png\` — 1440×900 live page at scroll 0: top bar, bench headline, jump links, facts strip, Quick start panel, the sticky bench controls (family tabs, \`/\` search, Pause, Speed, Size) and the start of the Real-world pairing guide.
- \`downloads/component-pack-loaders-20-grid.png\` — 1440×900 live composite of six module stages captured from the deployed page in a 2 × 3 grid: **Liquid Fill gauge**, **Dot Grid Wave**, **Infinity Trail**, **Percent Bar**, **Battery Charge** and **Skeleton Shimmer**.
- \`downloads/component-pack-loaders-20-drawer.png\` — 1440×900 live code drawer open on **Liquid fill gauge**: Best for, Pairing, ARIA, Keyboard, Recipe, three stack tabs and the scoped HTML + CSS + JS snippet with the Copy button.
- \`downloads/component-pack-loaders-20-mobile.png\` — 390×844 portrait live view at scroll 0: header, headline, jump links, facts strip and the Quick start panel.

---

## Files

\`\`\`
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
\`\`\`

---

## Zero overlap & untouched artifacts

- **Packs #1–#19 and \`effects-shelf/\`** were not modified (Effects Shelf stays frozen at 7,357 components; Pack 19 / Pack 19 v2 untouched).
- **No earlier pack's slugs or modules were reused** — Pack 20 is 20 new loader slugs with fresh source, styles and snippets.
- **No \`.zip\`** was created.
- Intermediate sandboxes from this build (\`vqvyy8\`, \`vqx7pf\`, \`3xst27\`) are superseded; the final link is **${cache.live}** (\`${cache.id}\`).

---

## Search keywords, aliases & common misspellings

**Pack level:** component pack 20 · pack #20 · loaders pack · loaders and progress pack · loader bench · loaders & progress indicators · \`loaders-progress-pack-20\` · \`2026-12-27-loaders-progress-pack-20\` · 20 loaders · 20 loading states · 20 zero-dependency loaders · 60 snippets · HTML CSS JS Tailwind React JSX · spinner pack · skeleton pack · progress bar pack · determinate progress · indeterminate loaders · pause resume speed size bench · live 0–100% scrubber · liquid fill slider · percent bar slider · battery charge slider · real-world pairing guide · code drawer · \`#0F1216\` \`#161B22\` \`#262E3A\` \`#22D3EE\` \`#34D399\` \`#F59E0B\` · electric cyan mint emerald amber low · dark developer bench · zero audio APIs · prefers-reduced-motion · role="status" · role="progressbar" · aria-valuenow · aria-live polite.

**Typos & misspellings (pack level):** loaders pack 20 · loadres pack · loder pack · loaders progres pack · progres indicators · compnent pack 20 · componet pack 20 · compoent pack 20 · pack 20 loader bench · loader bnch · spiner pack · loading spinners pack · progressbar pack · progress-indicators · progress pack 20 · 20 loaders zero dependancy · no dependancy loaders · html css js loader snippets · tailwind loader snippets · react loader snippets · jsx loader components · copy paste loaders · reduced-motion loaders.

**Typos & misspellings (modules):** bouncng ball · boucing ball · bouncing bal · bouncy ball loader · squash ball loader · spiner arc · spinor arc · spinner ark · arc spinre · loading arc svg · bouncng dots · bouncing dotes · 3 dot loader · three dot spinner · pulz rings · pulse ring · pluse rings · ripple loader · radar loader · sonar loader · indeterminate bar · interminate bar · indetermanate bar · top bar loader · loading bar top · marquee bar · skelton shimmer · skelaton shimmer · skelton loader · skeleton shimer · shimer placeholder · shimmer loading card · ghost card loader · orbitt loader · orbiting dots · planet orbit loader · equaliser bars · eqalizer bars · equlizer bars · equalizer loader · bar visualizer loader · bar vizualizer loader · square morf · sqare morph · morph square loader · square to circle · liquid fil · liqud fill · liquid gauge · liquid level loader · water level loader · wave fill gauge · liquid circular progress · dot grid wav · dott grid wave · dot matrix loader · dot wave loader · infinty trail · infinity loader · infnity trail · figure eight loader · comet loader · motion path loader · flipping sqare · fliping square · 3d square loader · tumbling square · tilt square loader · gradient rng · gradiant ring · conic spinner · glowing ring spinner · gradient circle loader · typing dots · typng dots · chat typing indicator · typing bubble loader · message dots loader · spoke spinner · spok spinner · 12 spoke loader · radial spinner · classic spinner · ios spinner · percent bar · persent bar · procent bar · progres bar · progresbar · progess bar · progress bar with percent · upload progress bar · progress slider · determinate bar · chasing sqares · chaseing squares · chasing blocks loader · hopping squares · perimeter chase loader · text shimer · text shimmer loader · loading text effect · headline shimmer · skeleton text loader · batery charge · battry charge · battery loader · charging battery loader · battery level indicator · battery percent loader · low battery amber.

**Module aliases:**

${aliasRows}
`;

fs.writeFileSync(path.join(root, 'README.md'), md);
console.log('README.md written:', (md.length / 1024).toFixed(1), 'KB');
