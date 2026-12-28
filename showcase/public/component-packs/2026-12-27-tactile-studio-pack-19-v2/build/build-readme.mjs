/* Generates README.md from index.json + the static v2 Production Edition notes.
   Run from the pack root:
   node --experimental-default-type=module build/build-readme.mjs
*/

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const manifest = JSON.parse(fs.readFileSync(path.join(root, 'index.json'), 'utf8'));
const cache = JSON.parse(fs.readFileSync('/workspace/.cache/csb-tactile-studio-pack-19-v2.json', 'utf8'));
const bySlug = Object.fromEntries(manifest.components.map((c) => [c.slug, c]));
const pad = (n) => String(n).padStart(2, '0');

const sizeKB = ((manifest.medianHtmlCssJsChars || 0) / 1024).toFixed(1);
const totalKB = Math.round(manifest.components.reduce((sum, c) => sum + c.code.htmlCssJs.length, 0) / 1024);

function familyTable(group) {
  const rows = manifest.components
    .filter((c) => c.group === group.name)
    .map((c) => `| ${pad(c.order)} | **${c.name}** · \`${c.slug}\` | ${c.use} | ${c.summary} | ${c.pairing} |`)
    .join('\n');
  return `### ${group.id === 'a' ? '01' : group.id === 'b' ? '02' : group.id === 'c' ? '03' : '04'} · ${group.name}\n\n${group.note}\n\n| # | Module | Best for | What it does | Real-world pairing |\n| --- | --- | --- | --- | --- |\n${rows}\n`;
}

const pairingRows = manifest.components
  .map((c) => `| ${pad(c.order)} | **${c.name}** → **${c.use}** | ${c.pairing} |`)
  .join('\n');

const keyboardRows = manifest.components
  .map((c) => `| \`${c.slug}\` | ${c.keyboard} |`)
  .join('\n');

const recipeRows = manifest.components
  .map((c) => `- **\`${c.slug}\`** — ${c.recipe}`)
  .join('\n');

const aliases = {
  'safelight-rocker': 'darkroom safelight switch, photo editor theme toggle, light/dark theme rocker, heavy paddle switch, daylight darkroom toggle, 3D rocker switch.',
  'kiln-atmosphere-dial': 'oxidation reduction knob, studio preset dial, pottery kiln dial, celadon tenmoku dial, rotary atmosphere control, two-pole preset knob.',
  'loupe-magnifier-lens': 'magnifying glass UI, draggable loupe, 2.5x zoom lens, image QA loupe, map tile inspector, print proof magnifier.',
  'wax-seal-stamp': 'wax stamp button, approve and seal, letter seal press, embossed seal confirmation, sign-off stamp.',
  'ink-drum-toggle-bar': 'riso ink switches, print layer mixer, channel toggle bar, spot colour layer switch, print registration slider, CMYK mini toggles.',
  'kitchen-timer-crown': 'rotary timer, focus timer crown, darkroom timer, brass timer bezel, twist timer, minute crown, pomodoro dial.',
  'specimen-plate-tab': 'herbarium index tabs, reference tabs, documentation tabs, botanical plate switcher, filing tabs panel.',
  'fabric-swatch-fan': 'material sample fan, e-commerce variant picker, swatch book deck, colour swatch fan, textile sample selector.',
  'uv-fluorescence-bar': 'before after comparison slider, uv wipe slider, comparison wipe, glow reveal slider, lamp bar, image compare.',
  'escape-wheel-ticker': 'sync progress ticker, mechanical seconds ticker, escapement animation, countdown ticker, 1Hz progress.',
  'glaze-tile-matrix': 'colour palette picker, material tile picker, tile picker grid, ceramic swatch selection, glaze matrix.',
  'packing-tag-receipt': 'order confirmation summary, order receipt card, despatch slip, perforated order tag, packed stamp, copy receipt.',
  'pbr-foil-tilt-card': 'holographic tilt card, membership card preview, collector card, iridescent card, 3D tilt foil card, loyalty tier card.',
  'soft-shadow-elev-slider': 'design-system elevation inspector, shadow elevation control, elevation token slider, material elevation, depth shadow slider.',
  'hdri-dome-compass': 'key light azimuth, light direction picker, softbox angle dial, environment light compass, 3D lighting control.',
  'planar-reflect-curtain': 'material gloss scrubber, roughness scrubber, gloss reflection slider, mirror reflection scrubber, glossy matte slider.',
  'volumetric-beam-dimmer': 'stage lighting control, god rays control, light cone slider, spotlight beam dimmer, beam spread and temperature.',
  'lut-grade-preset-strip': 'colour grade picker, colour grading presets, film LUT switcher, look book strip, strength blend slider.',
  'particle-spark-cta': 'spark burst button, submit confirmation CTA, publish button, click confetti canvas, particle button.',
  'spring-drawer-pill': 'filter drawer toggle, fx toggle drawer, collapsible effects pill, settings drawer pill, render settings pill.',
  'stereo-vu-meter-pill': 'vu meter widget, audio level meter, level meter pill, L/R meter, podcast editor meter, peak hold meter.',
  'card-stack-deck-swap': 'onboarding browser, collection browser, stack fan focus switcher, card deck layout toggle.',
  'chromatic-focus-ring': 'keyboard focus indicator, focus indicator ring, command palette focus ring, settings chip grid, tab ring.',
  'dither-horizon-divider': 'section divider, header band, bayer dither divider, bayer band, dithered gradient section.'
};

const aliasRows = manifest.components
  .map((c) => `- *${c.slug}* — ${aliases[c.slug]}`)
  .join('\n');

const due = cache.at.slice(0, 10);

const md = `# Tactile Studio — Production Edition · Component Pack #19 · v2

**24 silent, zero-dependency UI modules · 72 copy-ready snippets · 4 families of 6 · 24 real-world pairings.**

A production-focused rebuild of Component Pack #19 (\`2026-12-27-tactile-studio-pack-19\`, live at https://6rnk7t.csb.app/, kept untouched). v2 strips the showcase hero dial, sound cues and decorative fluff; every module is silent (no audio APIs at all), purposeful (no dead or decorative buttons, no uppercase eyebrow spam, no mystery icons), and ships with practical integration notes: a **Best for** use case, **keyboard bindings**, and an **integration recipe** in the manifest, the drawer and this README.

| | |
| --- | --- |
| **Pack** | \`2026-12-27-tactile-studio-pack-19-v2\` (\`tactile-studio-pack-19-v2\`, version \`2.0.0\`) |
| **Live preview** | **${cache.live}** |
| **CodeSandbox editor** | ${cache.editor} |
| **Sandbox ID** | \`${cache.id}\` (deployed ${due}, 56 files, ~2.55 MB) |
| **Source** | \`component-packs/2026-12-27-tactile-studio-pack-19-v2/\` (72 files, no \`.zip\`) |
| **v1 (untouched)** | https://6rnk7t.csb.app/ · \`component-packs/2026-12-27-tactile-studio-pack-19/\` |
| **Modules** | 24 (\`src/modules/*.js\`, one JSON per module in \`modules/\`, full manifest \`index.json\`) |
| **Stacks per module** | HTML + CSS + Vanilla JS · Tailwind (v3 / v4) · React / JSX → 72 snippets |
| **Dependencies** | 0 — plain DOM APIs, no frameworks, no CDNs, no build step, fonts self-hosted as WOFF2 data URIs |
| **Audio** | None — zero \`AudioContext\`, \`<audio>\`, oscillators or sound effects anywhere in the 72 snippets |
| **Size** | Median **${sizeKB} KB** per HTML + CSS + JS snippet, unminified · **${totalKB} KB** for all 24 |
| **Palette** | Base \`#0F1318\` · border \`#252C36\` · active Mint-Teal \`#2DD4BF\` · text \`#E6EDF3\` / \`#94A3B8\` |
| **Live screenshots** | \`downloads/component-pack-studio-19-v2-live.png\` · \`downloads/component-pack-studio-19-v2-modules.png\` (both 1440×900) |

---

## What changed from v1 → v2 (Production Edition)

1. **Production Integration Bench replaces the hero dial.** No pointer-turned brass dial, no scroll theatre. The top of the page is a scannable bench: headline, quick search (\`/\` to focus, searches name, slug, family, use case, pairing and keyboard notes), four jump-to-family links, and a **Quick start** panel with the exact four paste steps for HTML + CSS + JS, Tailwind and React / JSX, plus the zero-dependency size note, accessibility guarantees and keyboard model.
2. **Real-World Pairing Guide (24 rows).** Every module is mapped to where a real product uses it — Safelight rocker → *Photo editor theme toggle*, Kiln dial → *Studio preset control*, Loupe → *Image QA / map tile inspector*, Wax seal → *Approve & seal confirmation*, Ink drum bar → *Print layer / channel mixer*, Kitchen timer → *Focus / darkroom timer*, Specimen tab → *Reference / documentation tabs*, Fabric swatch fan → *E-commerce variant picker*, UV bar → *Before / after comparison wipe*, Escape wheel → *Sync / countdown ticker*, Glaze tile matrix → *Colour palette / material picker*, Packing tag receipt → *Order confirmation summary*, PBR foil card → *Collector / membership card preview*, Soft shadow slider → *Design-system elevation inspector*, HDRI dome compass → *3D lighting key-light control*, Planar reflect → *Material gloss / roughness scrubber*, Volumetric beam → *Stage / atmosphere lighting control*, LUT strip → *Photo / video colour-grade picker*, Particle spark CTA → *Submit / publish confirmation*, Spring drawer pill → *Filter / effects drawer toggle*, Stereo VU meter → *Audio level meter (no sound output)*, Card stack → *Onboarding / collection browser*, Chromatic focus ring → *Keyboard-first settings / command palette*, Dither horizon → *Section divider / header band*. Each row is a button that opens that module's code drawer.
3. **All 24 modules tightened.** Every module gained \`use\`, \`pairing\`, \`keyboard\` and \`recipe\` fields; readouts became \`aria-live="polite"\`; ARIA labels were rewritten as plain instructions; uppercase micro-labels were removed across all CSS and Tailwind builds (no \`text-transform: uppercase\` remains); the ambiguous \`SAFE\` paddle label became \`Safelight\`; the Kiln dial's cryptic \`OX / RED / atmos\` captions were removed in favour of its plain Oxidation / Reduction presets; Card stack's bare \`‹ ›\` arrows became labelled **Prev / Next** buttons; the Dither band is now keyboard-focusable (Enter / Space shifts palette); the Spring drawer pill closes on Escape and generates a unique drawer id per instance; Stereo VU's source button carries a changing accessible name; Packing tag's \`PACKED\` stamp reads \`Packed\`; the Fabric fan's copy now matches its five swatches.
4. **Palette locked to the brief.** Previewer and modules use developer slate \`#0F1318\`, borders \`#252C36\`, Mint-Teal \`#2DD4BF\` as the only active accent, and text \`#E6EDF3\` / \`#94A3B8\`. No brass/gold accents remain in the previewer.
5. **Card utility.** Each card shows its **Best for** use case, a sentence-case *Try:* hint, and three working buttons: **Reset** (remount the live demo), **Copy code** (copies the HTML + CSS + JS snippet to the clipboard with a toast), **Code** (opens the drawer with tabs, use case, keyboard bindings and recipe). The code drawer now carries the module's pairing, keyboard bindings and integration recipe above the code.
6. **Static first paint.** The pairing guide and the module-grid skeleton (exact group + card heights) are rendered at build time from the registry (\`build/build-page.mjs\`), keeping CLS at ~0.001 on load and < 0.02 at all three delivery viewports.

---

## The four families

| # | Family | Slugs |
| --- | --- | --- |
| 01 | **Studio Instruments & Switches** | \`safelight-rocker\`, \`kiln-atmosphere-dial\`, \`loupe-magnifier-lens\`, \`wax-seal-stamp\`, \`ink-drum-toggle-bar\`, \`kitchen-timer-crown\` |
| 02 | **Analog Print, Fabric & Lab Controls** | \`specimen-plate-tab\`, \`fabric-swatch-fan\`, \`uv-fluorescence-bar\`, \`escape-wheel-ticker\`, \`glaze-tile-matrix\`, \`packing-tag-receipt\` |
| 03 | **7-FX Rendering Inspector Controls** | \`pbr-foil-tilt-card\`, \`soft-shadow-elev-slider\`, \`hdri-dome-compass\`, \`planar-reflect-curtain\`, \`volumetric-beam-dimmer\`, \`lut-grade-preset-strip\` |
| 04 | **Kinetic Feedback & Micro-Physics** | \`particle-spark-cta\`, \`spring-drawer-pill\`, \`stereo-vu-meter-pill\`, \`card-stack-deck-swap\`, \`chromatic-focus-ring\`, \`dither-horizon-divider\` |

---

## Quick start — drop any module into HTML, Tailwind or React

\`\`\`html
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
\`\`\`

- **HTML + CSS + JS tab** — one wrapper div, one scoped \`<style>\` block, one IIFE. One instance per id; rename \`fx-<slug>\` for a second copy. Call \`destroy()\` before removing the node.
- **Tailwind tab** — Tailwind v3 / v4 utilities carry layout, colour and type; the short \`<style>\` block keeps only keyframes, state hooks and pseudo-elements the utilities cannot express. Base rule sizes the mount point.
- **React / JSX tab** — a zero-dependency functional component (\`useEffect\` + \`useRef\`) that runs the same \`setup(root)\` and returns its cleanup on unmount. JSX-safe markup (\`className\`, \`viewBox\`, \`strokeWidth\`, self-closing \`<br/>\`, no \`style\` attributes).

### Or mount from the source module

\`\`\`js
import { mount } from './src/modules/safelight-rocker.js';

const inst = mount(document.querySelector('.slot'), {});
// inst.root   — the .fx-root element
// inst.meta   — { slug, name, group, use, pairing, blurb, hint, keyboard, recipe }
// inst.destroy() — removes nodes, styles, listeners, timers and observers
\`\`\`

\`\`\`js
import { code } from './src/modules/particle-spark-cta.js';

code.htmlCssJs; // complete HTML + CSS + vanilla JS drop-in
code.tailwind;  // Tailwind build
code.react;     // React / JSX component
code.html; code.css; code.js; // raw parts
\`\`\`

### Or read the manifest

- \`index.json\` — \`pack\`, \`title\`, \`version\` (\`2.0.0\`), \`built\`, \`count\` (24), \`stacks\`, \`dependencies\` (0), \`audio\` (false), \`palette\`, \`medianHtmlCssJsChars\`, \`groups[]\`, \`components[]\`. Every component carries \`order, id, slug, name, group, use, pairing, summary, hint, keyboard, recipe, module, source, stacks, code{html,css,js,htmlCssJs,tailwind,react}\`.
- \`modules/{slug}.json\` — 24 standalone records: \`pack\`, \`slug\`, \`name\`, \`group\`, \`use\`, \`pairing\`, \`summary\`, \`hint\`, \`keyboard\`, \`recipe\`, \`source\`, \`dependencies\`, \`stacks{html_css_js,tailwind,react_jsx}\`.

### Dev bench

\`\`\`text
# serve the pack folder with any static server, then:
#   /verify/dev.html?slug=<slug>&size=desk|phone|band
#   /verify/dev.html?list=<slug>,<slug>
#   /verify/dev.html            (all 24 on one bench)
\`\`\`

### Rebuild steps

\`\`\`bash
node --experimental-default-type=module build/build-index.mjs   # index.json + modules/*.json
node --experimental-default-type=module build/build-page.mjs    # index.html (static pairing guide + skeleton)
node --experimental-default-type=module build/build-readme.mjs  # this README
\`\`\`

---

## Accessibility, keyboard & size guarantees

- **Zero dependencies** — plain DOM APIs; no build step; no fonts fetched at runtime (Switzer + Commit Mono are self-hosted WOFF2 data URIs).
- **Size** — median **${sizeKB} KB** per HTML + CSS + JS snippet, unminified; **${totalKB} KB** for all 24 (minify with your own pipeline; no runtime dependency to tree-shake).
- **Roles & state** — \`role="switch"\` + \`aria-checked\`, \`aria-pressed\` toggles/presets, \`role="slider"\` + \`aria-valuemin / max / now / valuetext\`, \`aria-expanded\` + \`aria-controls\`, \`role="tab"\` + \`aria-selected\` + \`aria-labelledby\`, \`role="radiogroup"\` + \`aria-checked\`.
- **Live readouts** — every module's changing readout is \`aria-live="polite"\`.
- **Focus** — 2px \`#2DD4BF\` \`:focus-visible\` ring in the CSS of all 24 modules (verified by static check + hover/focus pixel delta).
- **Targets** — all interactive controls are at least 44 × 44 px.
- **Keyboard** — full Tab order, Arrow keys on every slider / dial / tile grid, Home / End bounds, Space / Enter activate, Shift for a longer step where noted (see table below).
- **Motion** — \`prefers-reduced-motion\` is honoured everywhere; rAF and canvas loops pause off-screen and draw one static frame under reduced motion.
- **Silence** — no \`AudioContext\`, no oscillators, no \`new Audio()\`, no \`.play()\`, no sound effects. The Stereo VU meter is a pure visual meter.

---

## Real-world pairing guide

| # | Module → use | Where it earns its place |
| --- | --- | --- |
${pairingRows}

---

## Keyboard bindings (all 24)

| Module | Keyboard & state contracts |
| --- | --- |
${keyboardRows}

---

## Integration recipes (all 24)

${recipeRows}

---

## The 24 modules in detail

${manifest.groups.map(familyTable).join('\n---\n\n')}

---

## Craft rules baked into every module

- **Scoped CSS** — every rule is prefixed with the module's root class (\`.fx-tslr\`, \`.fx-tskd\`, …); no global selectors, no resets, no \`!important\` on shared elements.
- **State on the root** — each module reflects its state in \`data-*\` attributes on the root (\`data-dark\`, \`data-atmos\`, \`data-selected\`, \`data-open\`, \`data-gloss\`, \`data-run\`…) so host apps can style or observe it without touching internals.
- **Real interactions** — pointer drags, wheel, keyboard, timers, canvas bursts, clipboard with a textarea fallback, ResizeObserver / IntersectionObserver, and a complete \`destroy()\` cleanup.
- **Hover behind \`@media (hover: hover)\`** — no sticky hover on touch; a visible \`:active\` press state everywhere; spring eases ≤ 700 ms.
- **No slop** — no uppercase eyebrow transforms, no sound, no dead buttons, no unlabelled icon-only controls, no mystery CJK-style badge clutter; copy is plain and explains what each control does.
- **Reduced motion** — transitions become instant, canvas/rAF loops draw a single static frame, pulses and keyframe animations are disabled.

---

## Zero overlap & untouched artifacts

- **Packs #1–#18 and \`effects-shelf/\`** were not modified (Effects Shelf stays frozen at 7,357 components).
- **Pack #19 v1** (\`component-packs/2026-12-27-tactile-studio-pack-19/\`, https://6rnk7t.csb.app/) was not modified; v2 is a new folder that reuses the same 24 slugs with refined implementations, copy, palette and previewer.
- **No \`.zip\`** was created.
- The first intermediate sandbox from this rebuild (\`n394n4\`) is stale; the link above (\`${cache.id}\`) is the final build.

---

## Verification (${due})

| Pass | Command | Result |
| --- | --- | --- |
| Static manifest + zero-slop contract (audio APIs, uppercase transforms, \`:focus-visible\`, \`aria-live\`, required pairings) + boot + benchmark elements (headline, search, 4 family jumps, Quick Start) + 24 static pairing rows + 24 mounts in 4 groups + filters + search by name and use case + empty/reset + pairing row opens drawer with use/keyboard/recipe + card Copy code + 24×3 drawer stacks + copy + reduced-motion + overflow/CLS at 1440×900, 390×844, 844×390 | \`node verify/verify.mjs\` | **95 / 95 passed** |
| Per-module interactions (clicks, keys, drags, wheel, timers, focus, clipboard, canvas paint + clear) | \`node verify/interact.mjs\` | **130 / 130 passed** |
| Hover-delta pixel diff (rest vs hover vs Tab focus, ≥0.08%) | \`node verify/hover-delta.mjs\` | **24 / 24 passed** |
| Standalone snippet mount + destroy + React JSX parse (Babel) | \`node verify/snippets.mjs\` | **49 / 49 passed** |
| Tailwind snippet mount (Tailwind 3.4.16) | \`node verify/tailwind.mjs\` | **24 / 24 passed** |
| Live \`csb.app\` deployment (1440/390/844: overflow 0px, 24×3 stacks, copy, search, filters, pairing → drawer, 0 app errors; CLS verified locally at all three viewports < 0.02) | \`node verify/live-full.mjs ${cache.live}\` | **44 / 44 passed** |

- **CLS** — 0.0011 on desktop load (static skeleton + build-time pairing guide); < 0.02 at 1440×900, 390×844 and 844×390.
- **Overflow** — 0 px horizontal overflow at 1440×900, 390×844 and 844×390 (local and live).
- **Console / page errors** — 0 on local and live passes, all three viewports.

### Screenshots (live, host chrome hidden)

- \`downloads/component-pack-studio-19-v2-live.png\` — 1440×900 live Production Integration Bench: headline, quick search, family jumps, facts strip and the Quick start panel (HTML + CSS + JS / Tailwind / React steps, size, accessibility and keyboard notes).
- \`downloads/component-pack-studio-19-v2-modules.png\` — 1440×900 live composite: the complete 24-row Real-World Pairing Guide (top, 1440×400) over the live first-row module cards (bottom, 1440×500: live stages, module names and Best-for lines), separated by a 2px rule.

---

## Files

\`\`\`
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
\`\`\`

---

## Search keywords, aliases & common misspellings

**Pack level:** Tactile Studio pack 19 v2 · Production Edition · tactile studio production edition · component pack 19 v2 · pack #19 v2 · pack 19 production · \`tactile-studio-pack-19-v2\` · \`2026-12-27-tactile-studio-pack-19-v2\` · 24 zero-dependency UI modules · 72 snippets · HTML CSS JS Tailwind React JSX · production integration bench · real-world pairing guide · quick start · silent components no sound · no audio uI · zero slop buttons · photo editor theme toggle · studio preset control · design-system elevation inspector · order confirmation summary · onboarding collection browser · \`#0F1318\` \`#252C36\` \`#2DD4BF\` \`#E6EDF3\` \`#94A3B8\` · dark developer slate mint-teal · 10-Desk inspired · 7-FX rendering lab inspired.

**v2 / production typos:** tactile studo pack 19 v2 · tatile studio · tactil studio · pack 19 produciton edition · production bench pack 19 · componet pack 19 v2 · compnent pack 19 v2 · compoent pack · unslopme pack 19 · unslopped pack 19 · silnet components · no sound ui pack · audio free components · intergration bench · pairng guide · real world pairing gude · quickstart pack 19 · copy paste components html tailwind react · 24 zero dependency modules.

**Misspellings / typos (modules):** safelight rockr · safe light switch · darkroom switch · photo editor theme toggle component · kiln dial · kiln atmospere · oxidaton reduction dial · studio preset dial · loupe magnifyer · magnifyer lens · magnifing glass · image qa loupe · wax seal stamp button · approve and seal button · embossed seal · wax stamper · ink toggle · riso toggles · risograph toggle · print layer mixer · registration drift · channel toggle · kitchen timer · timer crown · countdown dial · egg timer · focus timer · specimen tab · herbarium tabs · plant plate tabs · reference tabs · fabric swatch fan · cloth swatch deck · material swatch fan · ecommerce variant picker · UV bar · uv fluoresence · blacklight reveal · glow reveal slider · before after comparison wipe · escape wheel · escapement ticker · watch ticker · sync ticker · seconds indicator · glaze tiles · ceramic tile selector · pottery glaze picker · test tile matrix · colour palette picker · packing slip · order confirmation summary · receipt card · despatch tag · order slip · copy receipt · pbr foil card · holo foil tilt · holographic card tilt · foil glare card · membership card preview · soft shadow slider · elevation shadow control · shadow spread slider · design system elevation inspector · hdri dome · softbox compass · studio light angle · key light azimuth · reflection scrubber · glossy reflection slider · matte gloss compare · material gloss scrubber · volumetric beam · god ray dimmer · light shaft control · beam spread · color temperature toggle · lut presets · color grade presets · film look switcher · cinema grade strip · colour grade picker · spark button · particle cta · confetti button · canvas sparks · submit confirmation button · fx drawer pill · effects drawer · collapsible fx pill · filter drawer toggle · vu meter pill · stereo meter · audio level meter · peak hold meter (no sound) · card stack · deck swap · stacked fan focus cards · onboarding browser · collection browser · focus ring · chromatic focus · keyboard focus indicator · command palette focus · dither divider · bayer dither · dithered horizon · dithered section band · section divider.

**Module aliases:**

${aliasRows}
`;

fs.writeFileSync(path.join(root, 'README.md'), md);
console.log('README.md written:', (md.length / 1024).toFixed(1), 'KB');
