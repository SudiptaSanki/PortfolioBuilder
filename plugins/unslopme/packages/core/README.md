# @unslopme/core

The UnslopMe ruleset and audit engine: 20 AI-slop indicators, colour systems,
hero architectures, the copy humanizer, craft checks, and the 10-point security
and privacy audit. Zero dependencies, Node 18 or newer, ESM.

## Install

```bash
npm install @unslopme/core
```

Inside this repository the package is used directly:

```js
import * as core from '../packages/core/index.js';
```

## Audit a project

```js
import { auditProject } from '@unslopme/core';

const report = await auditProject('./dist', {
  threshold: 85,   // pass mark
  copy: true,      // run the copy humanizer over visible text
  craft: true,     // run the 3D, audio, and motion checks
});
```

Accepted targets:

- a directory path
- a file path (`html`, `css`, `js`, `jsx`, `tsx`, `vue`, `svelte`, `astro`, `md`)
- an HTML string
- `{ html, css, js, jsx, files: [{ path, content }], label }` for in-memory audits

The report contains `score`, `grade`, `passed`, `findings`, `paletteSuggestion`, `heroSuggestion`, `summary`, `security`, and `stats`. See the root `docs/RULES.md` for the full shape.

## Audit security and privacy

```js
import { auditSecurity, SECURITY_POINTS, runSecurityChecks } from '@unslopme/core';

const report = await auditSecurity('./apps/web', { threshold: 80 });
report.summary;     // { points: 10, failed: 1, passed: 4, notApplicable: 5, failedIds: [...] }
report.points;      // one row per check: status 'fail' | 'pass' | 'n/a', evidence, exposure, fix
report.findings;    // one finding per failure, weighted like every other finding

for (const point of SECURITY_POINTS) console.log(point.index, point.id, point.severity);
```

The ten points are `missing-privacy-policy`, `frontend-api-key-leak`,
`third-party-font-cdn`, `sms-missing-consent`, `supabase-open-rls`,
`coppa-age-gate`, `unthrottled-auth-sms`, `missing-spend-cap-hint`,
`biometric-consent` and `chatbot-policy-disclaimer`. A point reports **n/a** when
its surface is absent, so a static page is not scolded for having no SMS
endpoint.

`auditProject` runs the same ten points by default and returns a `security`
summary; pass `security: false` to skip them, or `only: ['frontend-api-key-leak']`
to run a subset.

Render the report with `formatSecurityTerminal(report, { color })` or
`formatSecurityMarkdown(report)`.

## Audit copy

```js
import { auditCopy, humanizeCopy, scanCopy, checkHeadline } from '@unslopme/core';

const audit = auditCopy('We leverage robust solutions in order to empower teams.', { rewrite: true });
audit.score;      // numeric score, default pass mark 80
audit.findings;   // forced triads, em dashes, inflated words, filler, wordy phrases
audit.rewritten;  // safe rewrite with the meaning preserved

const { text, changes } = humanizeCopy(text);
const issues = checkHeadline('Design that matters.');
```

## Colours

```js
import { generatePalette, curatedPalettes, checkContrast, ensureContrast } from '@unslopme/core';

const palette = generatePalette({ harmony: 'split-complementary', seed: '#14B8A6', mode: 'dark' });
palette.roles.dominant.hex;  // 60% canvas
palette.roles.secondary.hex; // 30% supporting surface
palette.roles.accent.hex;    // 10% action
palette.contrast;            // WCAG pairs with aa and aaa flags
palette.css;                 // :root { --u-canvas: ... }

checkContrast('#e8eef6', '#0d1117');            // { ratio: 16.21, aa: true, aaa: true }
ensureContrast('#7dd3c0', '#ffffff', 4.5);      // { hex, ratio, adjusted }
```

Seven harmonies: `monochromatic`, `analogous`, `complementary`, `split-complementary`, `triadic`, `tetradic`, `brutalist`. Eight curated palettes are available through `curatedPalettes()` and `getCuratedPalette(id)`.

## Heroes

```js
import { HERO_ARCHITECTURES, heroStarter, suggestHero, detectHeroArchitecture } from '@unslopme/core';

const starter = heroStarter('bento-mosaic');      // { id, name, html, css, blueprint }
const pick = suggestHero({ seed: 'project-name' });
const detected = detectHeroArchitecture({ html, css });
```

`HERO_ARCHITECTURES` exposes eight non-split layouts with blueprints and starters: full-bleed stage, top-band filmstrip, bento mosaic, floating monolith, editorial panorama, diagonal staircase, index directory, and accordion bands.

## The non-slop stack

`recommendStack()` ranks a curated registry of motion engines, component and
section libraries, typefaces, mockup tools, visual sources and reference
galleries against a brief. `listSkillLibraries()` filters it; `stackHintsFor()`
turns audit findings into the tool that answers them.

```js
import { recommendStack, listSkillLibraries, stackHintsFor, STACK_SKILLS } from '@unslopme/core';

const plan = recommendStack({ category: 'ui', need: 'pricing section for a fintech', framework: 'react' });
for (const group of plan.picks) {
  for (const item of group.items) console.log(item.name, item.url, item.license, item.why);
}

const motion = listSkillLibraries({ category: 'motion', query: 'scroll' });
const fixes = stackHintsFor([{ id: 'static-hero-no-depth' }]);   // → Shots, with the reason
```

Every entry records `install`, `url`, `repo`, `license` and a `caveat` where the
licence or readiness changes what a project may ship. The registry is
dependency-free so the standalone MCP package can mirror it.

## Rules and scoring

```js
import {
  SLOP_INDICATORS, runSlopIndicators, listIndicators,
  CRAFT_RULES, runCraftChecks, craftChecklist,
  scoreFindings, createFinding, gradeFor,
} from '@unslopme/core';

SLOP_INDICATORS.length; // 20
listIndicators();       // metadata without detector functions
scoreFindings(findings, { threshold: 85 });
```

A finding is `{ id, title, category, severity, weight, message, fix, count, evidence }`. The score starts at 100 and subtracts a weighted penalty per finding, capped so a single indicator cannot dominate.

## Formatters

```js
import { formatMarkdown, formatTerminal, formatPlain } from '@unslopme/core';

formatMarkdown(report);                    // pull request or CI summary
formatTerminal(report, { color: true });   // ANSI terminal report
formatPlain(report);                       // no colour
```

## Source helpers

```js
import { loadProject, resolveTarget, parseStylesheet, tokenizeMarkup } from '@unslopme/core';

const ctx = await loadProject('./dist');
ctx.declarations;  // CSS declarations with selectors and lines
ctx.elements;      // parsed markup elements
ctx.classCounts;   // utility class frequency
```

## Module map

| File | Contents |
| - | - |
| `auditor.js` | `auditProject`, `auditContext`, `auditSource`, `inferPalette` |
| `rules/slop-indicators.js` | The 20 design indicators |
| `rules/color-systems.js` | Harmonies, palette generator, WCAG |
| `rules/hero-architectures.js` | Eight hero architectures, detection, starters |
| `rules/copy-humanizer.js` | Prose detectors and safe rewrites |
| `rules/craft-3d-audio.js` | 3D, WebGL, audio, motion, and canvas checks |
| `format/markdown.js` | Markdown report |
| `format/terminal.js` | Terminal report and score bar |
| `lib/` | Source loading, CSS and markup readers, colour maths, text helpers |

## License

MIT.
