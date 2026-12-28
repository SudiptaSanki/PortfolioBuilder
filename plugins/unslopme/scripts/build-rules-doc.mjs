#!/usr/bin/env node
/**
 * Generate docs/RULES.md from the live ruleset so the reference never drifts
 * from what the CLI and library actually enforce.
 *
 * Run: npm run build:rules-doc
 */

import { writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import * as core from '../packages/core/index.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(here, '..');

const DETECTION = {
  'purple-indigo-gradient':
    'CSS gradient declarations whose stops fall in the purple, indigo, violet, or fuchsia band, gradient utilities such as `from-indigo-500 to-purple-600`, and purple background utilities.',
  'pure-black-canvas':
    'Background declarations and background utilities that resolve to `#000000` or within 8 points of it. Text colours are ignored.',
  'warm-cream-canvas':
    'Background declarations and utilities in the `#FAF6EE` family or any warm near-white with hue 18 to 62 and lightness above 84. Cream used as ink is ignored.',
  'gradient-text-headline':
    '`background-clip: text` or `-webkit-background-clip: text` paired with a gradient, and `bg-clip-text` plus gradient utilities.',
  'washed-out-opacity':
    'Three or more background, border, or shadow declarations below 14% alpha, or the matching `/5` and `/10` utilities.',
  'split-hero':
    'A header or hero-classed section with a two-column grid or a 45 to 55% flex column, plus an `img`, `picture`, `video`, or `canvas` inside it.',
  'uniform-card-grid':
    'Three or more cards with the same class signature where the media element comes before the heading or paragraph, or a three-column grid rule tied to card selectors.',
  'pill-badge-eyebrow':
    'Two or more pill, badge, chip, tag, eyebrow, kicker, or overline elements before a heading, including the rounded-full plus small-text utility combination.',
  'bordered-container':
    'Three or more selectors or elements that combine a 1px solid border, a radius, and a fill.',
  'divider-overuse':
    'Three or more `<hr>` elements, `divide-x` or `divide-y` containers, or 1px top and bottom border rules.',
  'section-numbering':
    'Two or more headings or index labels that start with 01, 02, 03 and friends.',
  'ai-default-fonts':
    '`font-family` declarations, `--font-*` variables, Google Fonts links, and `next/font` imports that name one of the default families.',
  'italic-display':
    'Two or more `<em>` or `<i>` elements inside headings, or italic styles applied to display selectors.',
  'negative-kerning':
    '`letter-spacing` at or below -0.02em, negative pixel tracking, `tracking-tighter`, and arbitrary negative tracking utilities.',
  'mono-overuse':
    'Four or more monospace font declarations or `font-mono` utilities outside code, pre, kbd, and editor contexts.',
  'all-caps-tracked-label':
    'Two or more uppercase rules with letter spacing at 0.08em or more, and the uppercase plus tracking-widest utility pair.',
  glassmorphism:
    '`backdrop-filter: blur` declarations and `backdrop-blur` utilities, with or without a translucent fill.',
  'blob-cliche':
    'Percentage border-radius quartets such as `42% 58% 61% 39% / 45% 41% 59% 55%`, blob-named elements, and decorative blob SVGs.',
  'emoji-labels':
    'Emoji inside headings, buttons, links, or short labels. Decorative images and paragraphs are ignored.',
  'placeholder-copy':
    'Lorem ipsum, "your headline here", "insert ... here", and similar placeholder patterns in visible copy or metadata.',
};

const indicators = core.listIndicators();

const indicatorSections = indicators
  .map(
    (indicator, index) => `### ${indicator.id}

**${indicator.title}** · ${indicator.category} · ${indicator.severity} · weight ${indicator.weight}

${indicator.description}

${indicator.fix}

Detector: ${DETECTION[indicator.id] || 'Pattern match over stylesheets and markup.'}

Score impact: ${indicator.weight} points at a single hit, up to ${Math.round(indicator.weight * 1.5 * 10) / 10} points for repeated hits.
`,
  )
  .join('\n');

const heroRows = core
  .listHeroArchitectures()
  .map((hero) => `| \`${hero.id}\` | ${hero.name} | ${hero.tagline} | ${hero.blueprint.layout} |`)
  .join('\n');

const harmonyRows = core.HARMONIES.map((harmony) => `| \`${harmony.id}\` | ${harmony.name} | ${harmony.description} |`).join('\n');

const copyRows = core.COPY_RULES.map(
  (rule) => `| \`${rule.id}\` | ${rule.title} | ${rule.description.replace(/\n/g, ' ')} | ${rule.fix} |`,
).join('\n');

const securitySections = core
  .listSecurityPoints()
  .map(
    (point) => `### ${point.index}. ${point.id}

**${point.title}** · ${point.area} · ${point.severity} · weight ${point.weight}

${point.description}

Surface: ${point.surface.replace(/\.$/, '')}.

Exposure: ${point.exposure}

Fix: ${point.fix}
`,
  )
  .join('\n');

const securityRows = core
  .listSecurityPoints()
  .map((point) => `| ${point.index} | \`${point.id}\` | ${point.title} | ${point.severity} |`)
  .join('\n');

const craftSections = core
  .craftChecklist()
  .map((group) => `### ${group.area}\n\n${group.items.map((item) => `- ${item}`).join('\n')}`)
  .join('\n\n');

const craftRuleSections = core.CRAFT_RULES.map(
  (rule) => `### ${rule.id}

**${rule.title}** · ${rule.area} · ${rule.severity} · weight ${rule.weight}

${rule.description}

Fix: ${rule.fix}
`,
).join('\n');

const stackCounts = core.stackCounts();
const stackSections = core.STACK_CATEGORIES.map(
  (category) => `### ${category.name}

${category.blurb}

| id | Entry | Kind | Install | Licence |
| - | - | - | - | - |
${core.STACK_SKILLS.filter((entry) => entry.category === category.id)
  .map((entry) => `| \`${entry.id}\` | ${entry.name} | ${entry.kind} | ${entry.install ? `\`${entry.install}\`` : '—'} | ${entry.license.replace(/\|/g, '/')} |`)
  .join('\n')}
`,
).join('\n');

const stackPracticeList = core.STACK_PRACTICES.map((practice) => `- **${practice.title}.** ${practice.detail}`).join('\n');

const palette = core.getCuratedPalette('obsidian-teal');

const doc = `# UnslopMe rules reference

Version ${core.VERSION}. This file is generated from the live ruleset with \`npm run build:rules-doc\`, so every weight, fix, and starter below matches what the auditor enforces.

## Scoring

Every audit starts at 100 and subtracts a weighted penalty per finding. A single hit costs 60% of the indicator weight; each additional hit adds 18% up to a 150% cap. The score never falls below 0.

| Score | Grade | Meaning |
| - | - | - |
| 97 to 100 | A+ | Ship it |
| 93 to 96 | A | Strong, with small refinements |
| 85 to 92 | B | Passes the default threshold |
| 75 to 84 | C | Needs a design pass |
| 60 to 74 | D | Several defaults are driving the page |
| 0 to 59 | F | Rebuild the direction, not the details |

The default pass mark is 85. A project passes when its score is at or above the threshold. Set a different mark with \`--threshold\` or \`.unslopme.json\`.

## The 20 AI-slop indicators

${indicatorSections}
## Colour systems

Every palette is built as **60% dominant, 30% secondary, 10% accent**, with explicit ink, muted, surface, raised, on-accent, and border roles. The generator is deterministic: the same seed, harmony, and mode always produce the same colours.

### Harmonies

| id | Name | Use |
| - | - | - |
${harmonyRows}

### Curated palettes

| id | Name | Mode | 60-30-10 |
| - | - | - | - |
${core
  .curatedPalettes()
  .map((entry) => `| \`${entry.id}\` | ${entry.name} | ${entry.mode} | \`${entry.roles.dominant.hex}\` / \`${entry.roles.secondary.hex}\` / \`${entry.roles.accent.hex}\` |`)
  .join('\n')}

Example, generated from the **${palette.name}** preset:

\`\`\`css
${palette.css}
\`\`\`

Every curated palette clears WCAG AA on ink, muted ink, accent, on-accent, surface, and secondary pairs.

### Contrast

\`checkContrast(foreground, background, { level, large })\` returns the ratio plus \`aa\` and \`aaa\` flags. Normal text needs 4.5:1 for AA and 7:1 for AAA. Large text needs 3:1 and 4.5:1. \`ensureContrast\` walks lightness until a pair clears a target and reports whether it changed the colour.

## Hero architectures

The split hero (copy left, image right) is the default this set exists to replace. Each starter below is self-contained HTML and CSS with no dependencies, \`--u-*\` palette variables, and reduced-motion handling where it animates.

| id | Name | Idea | Layout |
| - | - | - | - |
${heroRows}

Get a starter with \`unslopme hero --pick <id>\` or \`heroStarter(id)\` from the library.

## Copy humanizer

The humanizer reads prose, flags the tells, and applies only the rewrites that cannot change meaning.

| id | Rule | Looks like | Fix |
| - | - | - | - |
${copyRows}

Safe rewrites cover inflated vocabulary, wordy phrases, and em-dash crutches. Triads, filler phrases, and the not-just construction get a line-level suggestion instead, because the right rewrite depends on the claim.

## Security and privacy

Ten checks that cost money when they are missing. Each one answers **fail**,
**pass** or **not applicable**: a static marketing page has no SMS endpoint to
throttle, and the report says so rather than showing a green tick. Run them on
their own with \`unslopme audit --security <path>\`, or as part of every audit.

| # | id | Check | Severity |
| - | - | - | - |
${securityRows}

${securitySections}
## Craft checklist

${craftSections}

## Craft rules

Twelve checks run as the craft pass: six for 3D, audio and motion, four for static UI
and library-driven motion, and two for interaction states and streaming layout. Run them on their own with
\`unslopme audit --no-design --no-copy --no-security <path>\`.

${craftRuleSections}
## The runtime gates

Three gates pair static rules with measurements in headless Chromium, because a screenshot cannot prove them: a control can look finished at rest and stay identical under the pointer, a streamed panel can look fine after it fills while the page jumped for the first second, and a hero can look calm while its CSSOM leaks :hover, ease-in, chained scroll and under-44px tap targets. \`npx unslopme-verify --dir <build>\` runs the runtime half.

${core.gatesMarkdown()}
## The non-slop stack

${core.STACK_SKILLS.length} curated entries across six shelves — ${core.STACK_CATEGORIES.map((category) => `${stackCounts[category.id]} ${category.id}`).join(' · ')}. Browse them with \`unslopme stack [category]\`, rank them against a brief with \`unslopme stack --need "..."\`, or call \`recommend_stack\` over MCP. Every entry records the licence it arrives under, because four of them change what a project may ship: React Bits, Animate UI and viberdy-dev/ui are MIT with a Commons Clause, Volt UI states MIT but ships no LICENSE file in its repository, and a closed-source Fontshare family may not be redistributed inside a template. Two gallery entries are CC0 or MIT lists whose linked projects keep their own terms.

${stackSections}
### Practices

${stackPracticeList}

## Configuration

\`.unslopme.json\` in the project root, or in any parent directory:

\`\`\`json
{
  "threshold": 85,
  "format": "terminal",
  "ignore": ["legacy"],
  "ignoreDirs": ["fixtures"],
  "copy": true,
  "craft": true,
  "design": true,
  "security": true
}
\`\`\`

Command line flags always win over the file. The walker also skips node_modules, dist, build, coverage, vendor, and test directories (test, tests, __tests__, spec) by default. Audit a single test fixture by passing its path directly.

## Report shape

\`\`\`json
{
  "tool": "unslopme",
  "version": "${core.VERSION}",
  "schemaVersion": 1,
  "target": "dist",
  "targetKind": "directory",
  "generatedAt": "2026-01-01T00:00:00.000Z",
  "score": 72,
  "grade": "C",
  "passed": false,
  "threshold": 85,
  "summary": {
    "files": 12,
    "analysedFiles": 14,
    "findings": 9,
    "bySeverity": { "critical": 0, "high": 2, "medium": 5, "low": 2, "info": 0 },
    "byCategory": { "color": 3, "layout": 2, "type": 2, "copy": 2 },
    "bySource": { "design": 6, "copy": 2, "craft": 1, "security": 1 }
  },
  "security": { "points": 10, "failed": 1, "passed": 4, "notApplicable": 5, "critical": 0, "failedIds": ["third-party-font-cdn"] },
  "findings": [
    {
      "id": "split-hero",
      "title": "Two-column split hero (copy left, image right)",
      "category": "layout",
      "severity": "high",
      "weight": 8,
      "message": "...",
      "fix": "...",
      "count": 1,
      "evidence": [{ "file": "index.html", "line": 12, "snippet": "<header class=\\"hero\\">" }]
    }
  ],
  "paletteSuggestion": { "reason": "...", "palette": { "roles": { "dominant": "#131b1a" } } },
  "heroSuggestion": { "splitHero": true, "recommended": { "id": "bento-mosaic" } }
}
\`\`\`

Every finding has a stable id, a category, a severity, a weight, the evidence lines, and one concrete fix.
`;

await mkdir(path.join(root, 'docs'), { recursive: true });
await writeFile(path.join(root, 'docs', 'RULES.md'), doc, 'utf8');
process.stdout.write(`docs/RULES.md written (${doc.length} bytes)\n`);
