/**
 * Rule sheets written by `unslopme init`.
 *
 * The content is generated from the core ruleset so the editor instructions
 * never drift from what the CLI audits.
 */

const TARGETS = ['cursor', 'claude', 'windsurf', 'vscode'];

export const INIT_TARGETS = TARGETS;

function indicatorTable(core) {
  const rows = core.listIndicators().map((indicator, index) => {
    const fix = indicator.fix.split('. ')[0].replace(/\|/g, '/').replace(/\.+$/, '');
    return `| ${index + 1} | \`${indicator.id}\` | ${indicator.title.replace(/\|/g, '/')} | ${fix}. |`;
  });
  return ['| # | id | Looks like | Fix |', '| - | - | - | - |', ...rows].join('\n');
}

/** Build the shared markdown sheet. */
export function buildRuleSheet(core) {
  const version = core.VERSION;
  const heroes = core.listHeroArchitectures().map((hero, index) => `${index + 1}. **${hero.name}**: ${hero.tagline}`);
  const harmonies = core.HARMONIES.map((harmony) => `- **${harmony.name}**: ${harmony.description}`);
  const copyRules = core.COPY_RULES.filter((rule) => !rule.headline).map((rule) => `- **${rule.title}**: ${rule.fix}`);
  const craft = core.craftChecklist();
  const stack = core.STACK_CATEGORIES.map(
    (category) =>
      `**${category.name}**: ${core
        .listSkillLibraries({ category: category.id })
        .slice(0, 6)
        .map((entry) => entry.name)
        .join(', ')}`,
  );

  return `# UnslopMe rules

Generated from the UnslopMe ruleset v${version}. Apply these before writing, and audit before shipping.

## Non-negotiables

- Never open a page with a two-column split hero: copy on the left, image or render on the right.
- Never use a purple or indigo gradient as the brand, the CTA fill, or a hero wash.
- Never use pure \`#000000\` or the warm-cream family (\`#FAF6EE\`, \`#F7F3EC\`, \`#FBF7F0\`) as the canvas.
- Every palette is a documented 60-30-10 system with distinct button colours and WCAG AA text contrast.
- Never repeat a hero architecture, card shape, or palette across two projects.
- Write real copy. No lorem ipsum, no placeholder headlines, no inflated vocabulary.
- Any 3D character is a scanned human, wool doll, sculpted model, or photograph. No primitive geometry mascots.
- Every animation respects \`prefers-reduced-motion\`, and audio is opt-in with a visible toggle.

## The 20 AI-slop indicators

${indicatorTable(core)}

## Colour system

Build the palette as **60% dominant / 30% secondary / 10% accent**, with separate ink, muted, surface, raised, and on-accent roles. Choose one harmony and document it:

${harmonies.join('\n')}

Generate a compliant palette with \`unslopme palette --harmony triadic --mode dark --seed "#14B8A6"\`.

## Hero architectures

Never use the split hero. Choose one of these eight:

${heroes.join('\n')}

Get a starter with \`unslopme hero --pick <id>\`.

## Copy

Write the claim, then one concrete fact. Cut the setup.

${copyRules.join('\n')}

Run \`unslopme copy <file>\` before a copy review.

## Craft checklist

${craft
  .map(
    (group) => `**${group.area}**\n${group.items.map((item) => `- ${item}`).join('\n')}`,
  )
  .join('\n\n')}

## Stack

Before inventing motion, a component, a face or a mockup, take the curated one.
One motion engine per page, and its own reduced-motion hook is the guard.

${stack.join('\n')}

\`unslopme stack [motion|ui|fonts|mockups|visuals|reference]\` prints every entry with its install command, URL and licence; \`--need "..."\` ranks the shelf against the brief.

- React Bits and Animate UI are MIT with a Commons Clause: use them inside a product, do not resell the components themselves.
- Fontshare is free for commercial use, but a closed-source family may not be redistributed: self-host the WOFF2, do not bundle the font files inside a template.

## Commands

\`\`\`bash
unslopme audit .                 # score the project, fail below the threshold
unslopme audit . --json          # machine-readable report
unslopme copy src/copy.md --fix  # flag AI-sounding prose and print a clean rewrite
unslopme palette --harmony triadic --mode dark
unslopme hero --pick bento-mosaic
\`\`\`

Threshold: a project passes at 85 or higher. Fix every critical and high finding before shipping.
`;
}

const FRONTMATTER = {
  cursor: (sheetVersion) => `---
description: UnslopMe anti-slop design rules (v${sheetVersion})
globs:
  - "**/*.{html,css,scss,js,mjs,jsx,tsx,vue,svelte,astro,md,mdx}"
alwaysApply: true
---

`,
  claude: (sheetVersion) => `---
name: unslopme
description: Audit and fix AI design slop in interfaces. Use when building, reviewing, or restyling a page, hero, palette, component, 3D scene, or UI copy. UnslopMe v${sheetVersion}.
---

`,
  windsurf: () => `---
trigger: always_on
---

`,
  vscode: () => '',
};

/**
 * Files `init` writes for a target.
 * @param {string} target
 * @param {object} core
 * @returns {Array<{path: string, content: string, label: string}>}
 */
export function filesForTarget(target, core) {
  const version = core.VERSION;
  const sheet = buildRuleSheet(core);
  const withHeader = (name) => `${FRONTMATTER[name](version)}${sheet}`;
  switch (target) {
    case 'cursor':
      return [{ path: '.cursor/rules/unslopme.mdc', content: withHeader('cursor'), label: 'Cursor rules' }];
    case 'claude':
      return [{ path: '.claude/skills/unslopme/SKILL.md', content: withHeader('claude'), label: 'Claude skill' }];
    case 'windsurf':
      return [{ path: '.windsurf/rules/unslopme.md', content: withHeader('windsurf'), label: 'Windsurf rules' }];
    case 'vscode':
      return [{ path: '.github/copilot-instructions.md', content: withHeader('vscode'), label: 'VS Code Copilot instructions' }];
    case 'all':
      return TARGETS.flatMap((name) => filesForTarget(name, core));
    default:
      return [];
  }
}

export function isValidTarget(target) {
  return target === 'all' || TARGETS.includes(target);
}
