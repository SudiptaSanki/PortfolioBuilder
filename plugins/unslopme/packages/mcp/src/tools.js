/**
 * The seven UnslopMe MCP tools.
 *
 * Each tool is a plain object: name, title, description, JSON Schema input,
 * annotations and an async handler returning `{ text, structured }`.
 * `callTool(name, args)` is the one entry point used by both the stdio server
 * and the HTTP API, so a bot and an IDE always get identical output.
 */

import fs from 'node:fs';
import path from 'node:path';
import { audit, auditSource, formatReport } from './audit.js';
import { generatePalette, HARMONIES, MOODS, MOOD_IDS, toCssVariables } from './palette.js';
import { HERO_ARCHITECTURES, HERO_IDS, pickHero, listHeroes } from './heroes.js';
import { humanize, formatCopyReport, COPY_RULES } from './humanizer.js';
import { getCraftChecklist, CHECKLIST_IDS } from './checklist.js';
import { generateVerifyConfig, verifyConfigMarkdown } from './verify-config.js';
import { auditSecuritySource, auditSecurityTarget, securityChecklist, SECURITY_CHECKS, formatSecurityReport } from './security.js';
import { STACK_CATEGORIES, STACK_SKILLS, listSkillLibraries, recommendStack, stackMarkdown } from './stack.js';
import { GATES, GATE_THRESHOLDS, gatesMarkdown, gateIds } from './gates.js';
import { SLOP_INDICATORS, STRUCTURAL_CHECKS, ALL_CHECKS } from './rules-data.js';

export const SERVER_VERSION = '1.4.0';

const readTarget = (target) => {
  const resolved = path.resolve(String(target));
  if (!fs.existsSync(resolved)) throw new Error(`Path not found: ${resolved}`);
  return resolved;
};

const fence = (lang, body) => `\`\`\`${lang}\n${body.trim()}\n\`\`\``;

const severityTable = (findings) =>
  findings
    .map((f) => `| ${f.severity} | ${f.title} | ×${f.count} | ${f.evidence[0] ? `${f.evidence[0].file ? `${f.evidence[0].file}:` : ''}${f.evidence[0].line ?? ''}` : ''} |`)
    .join('\n');

/* ------------------------------------------------------------------ audit */

const auditTool = {
  name: 'audit_unslop',
  title: 'Audit for AI design slop',
  description: `Scores HTML, CSS, JSX/TSX or a whole directory against ${SLOP_INDICATORS.length} AI-slop indicators and ${STRUCTURAL_CHECKS.length} structural checks (split hero, uniform card grid, default black and cream canvases, indigo gradients, AI font stacks, missing reduced-motion). Returns a 0-100 craft score, grade, tiered findings with line numbers, fixes, a palette suggestion and a hero suggestion.`,
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  inputSchema: {
    type: 'object',
    properties: {
      code: { type: 'string', description: 'Raw source to audit (HTML, CSS, JSX or TSX).' },
      path: { type: 'string', description: 'File or directory to audit instead of raw code.' },
      filename: { type: 'string', description: 'Optional label for raw code, e.g. "hero.tsx".' },
      suggest: { type: 'boolean', description: 'Include palette and hero suggestions (default true).', default: true }
    },
    anyOf: [{ required: ['code'] }, { required: ['path'] }]
  },
  async handler(args = {}) {
    let report;
    if (args.path) {
      report = audit(readTarget(args.path), { suggest: args.suggest !== false });
    } else if (typeof args.code === 'string') {
      report = auditSource(args.code, { filename: args.filename || 'input.html', suggest: args.suggest !== false });
    } else {
      throw new Error('Pass either `code` or `path`.');
    }
    if (!report.ok) return { text: report.error, structured: report, isError: true };

    const lines = [`# UnslopMe audit — ${report.score}/100 (${report.grade}) ${report.passed ? 'PASS' : 'FAIL'}`, ''];
    lines.push(formatReport(report), '');
    if (report.findings.length) {
      lines.push('| Severity | Finding | Count | First evidence |', '| --- | --- | --- | --- |', severityTable(report.findings), '');
    }
    if (report.paletteSuggestion) {
      const p = report.paletteSuggestion;
      lines.push(
        `Suggested palette — ${p.mood} / ${p.harmony}`,
        `- canvas \`${p.roles.dominant}\` · surface \`${p.roles.secondary}\` · accent \`${p.roles.accent}\` · ink \`${p.roles.ink}\``,
        `- accent on canvas ${p.contrast.accentOnCanvas}:1 · ink on canvas ${p.contrast.inkOnCanvas}:1`
      );
    }
    if (report.heroSuggestion) lines.push(`Suggested hero — ${report.heroSuggestion.name} (\`${report.heroSuggestion.id}\`)`);
    return { text: lines.join('\n'), structured: report };
  }
};

/* ------------------------------------------------------------------- copy */

const copyTool = {
  name: 'check_copy_humanizer',
  title: 'Humanize AI-sounding copy',
  description:
    'Scans UI copy, docs or marketing text for AI-sounding prose — staged openers, not-X-but-Y contrasts, forced triads, dash crutches, one-line closers, inflated verbs, stock AI nouns, sales filler, chatbot residue — and returns line-level rewrites plus a cleaned text.',
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  inputSchema: {
    type: 'object',
    properties: {
      text: { type: 'string', description: 'Copy to check.' },
      path: { type: 'string', description: 'Read the copy from a file instead.' },
      rewrite: { type: 'boolean', description: 'Include a cleaned text with confident rewrites applied (default true).', default: true }
    },
    anyOf: [{ required: ['text'] }, { required: ['path'] }]
  },
  async handler(args = {}) {
    let source = args.text;
    if (source === undefined && args.path) source = fs.readFileSync(readTarget(args.path), 'utf8');
    if (typeof source !== 'string') throw new Error('Pass either `text` or `path`.');

    const result = humanize(source, { rewrite: args.rewrite !== false });
    if (!result.ok) return { text: result.error, structured: result, isError: true };

    const lines = [`# Copy check — ${result.score}/100 (${result.grade}), ${result.words} words`, '', formatCopyReport(result)];
    if (result.summary.changed) {
      lines.push('', '## Cleaned text', '', fence('text', result.cleanText));
    }
    return { text: lines.join('\n'), structured: result };
  }
};

/* ---------------------------------------------------------------- palette */

const paletteTool = {
  name: 'suggest_palette',
  title: 'Generate an anti-cliché 60-30-10 palette',
  description:
    'Builds a full 60-30-10 palette with measured WCAG contrast from eight curated atmospheres and seven colour-wheel harmonies, refusing pure black, warm cream and the indigo/violet AI band. Returns roles, hex/oklch/hsl swatches, contrast ratios, CSS variables and a Tailwind config.',
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  inputSchema: {
    type: 'object',
    properties: {
      mood: { type: 'string', enum: MOOD_IDS, description: 'Curated atmosphere. Omit for a seeded choice.' },
      harmony: { type: 'string', enum: HARMONIES, description: 'Colour-wheel harmony (default split-complementary).' },
      seed: { type: 'string', description: 'Any string; makes the choice deterministic.' },
      mode: { type: 'string', enum: ['dark', 'light', 'auto'], description: 'Canvas mode; the mood decides unless set.' },
      hue: { type: 'number', description: 'Force a base hue 0-359 for the whole system.' },
      contrast: { type: 'string', enum: ['AA', 'AAA'], description: 'Contrast target (default AA).' },
      includeTailwind: { type: 'boolean', description: 'Include a Tailwind config snippet (default true).', default: true }
    }
  },
  async handler(args = {}) {
    const palette = generatePalette({
      mood: args.mood,
      harmony: args.harmony,
      seed: args.seed || 'unslopme',
      mode: args.mode && args.mode !== 'auto' ? args.mode : undefined,
      hue: Number.isFinite(args.hue) ? args.hue : undefined,
      contrast: args.contrast || 'AA'
    });

    const swatchRows = palette.swatches
      .map((s) => `| ${s.role} | \`${s.hex}\` | ${Math.round(s.share * 100)}% | ${s.usage} |`)
      .join('\n');
    const contrastRows = Object.entries(palette.contrast)
      .map(([k, v]) => `| ${k} | ${v} | ${v >= 4.5 ? 'AA' : v >= 3 ? 'AA large' : 'decorative'} |`)
      .join('\n');

    const lines = [
      `# ${palette.moodName} — ${palette.harmony}`,
      '',
      palette.note,
      '',
      '| Role | Hex | Share | Usage |',
      '| --- | --- | --- | --- |',
      swatchRows,
      '',
      `Hues: ${palette.harmonyHues.join('° / ')}° · base ${palette.baseHue}° (${palette.hueName}) · ${palette.mode} mode`,
      '',
      '| Pair | Ratio | Verdict |',
      '| --- | --- | --- |',
      contrastRows,
      '',
      fence('css', palette.cssVariables)
    ];
    if (args.includeTailwind !== false) lines.push('', fence('js', palette.tailwind));
    if (palette.warnings.length) lines.push('', 'Warnings:', ...palette.warnings.map((w) => `- ${w}`));

    return { text: lines.join('\n'), structured: palette };
  }
};

/* ------------------------------------------------------------------- hero */

const heroTool = {
  name: 'suggest_hero_architecture',
  title: 'Suggest a non-split hero architecture',
  description:
    'Returns one of eight hero architectures that are not the two-column text-left/image-right split, with the layout structure, working HTML, CSS and a Tailwind equivalent, plus motion, accessibility notes and the pitfalls that turn it back into a template.',
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  inputSchema: {
    type: 'object',
    properties: {
      id: { type: 'string', enum: HERO_IDS, description: 'Choose a specific architecture.' },
      index: { type: 'number', description: 'Choose by position, 0-7.' },
      seed: { type: 'string', description: 'Any string; makes the choice deterministic.' },
      includeCode: { type: 'boolean', description: 'Include HTML/CSS/Tailwind starters (default true).', default: true }
    }
  },
  async handler(args = {}) {
    const hero = pickHero({ id: args.id, index: Number.isInteger(args.index) ? args.index : undefined, seed: args.seed || 'unslopme' });
    const lines = [
      `# ${hero.name}`,
      '',
      hero.summary,
      '',
      `**Best for:** ${hero.bestFor}`,
      '',
      `**Why it avoids the split hero:** ${hero.why}`,
      '',
      '**Structure**',
      ...hero.structure.map((s) => `- ${s}`),
      '',
      `**Motion:** ${hero.motion}`,
      '',
      `**Accessibility:** ${hero.a11y}`,
      '',
      '**Pitfalls**',
      ...hero.pitfalls.map((p) => `- ${p}`)
    ];
    if (args.includeCode !== false) {
      lines.push('', '## HTML', '', fence('html', hero.html), '', '## CSS', '', fence('css', hero.css), '', '## Tailwind', '', fence('html', hero.tailwind));
    }
    const structured = args.includeCode === false ? { ...hero, html: undefined, css: undefined, tailwind: undefined } : hero;
    return { text: lines.join('\n'), structured };
  }
};

/* --------------------------------------------------------------- checklist */

const checklistTool = {
  name: 'get_craft_checklist',
  title: 'Get the craft checklist',
  description:
    'Returns the UnslopMe craft checklist for 2D layout and type, 3D scene discipline, Web Audio rules, motion and accessibility, and headless verification. Each item says what to check, how to verify it and the failure it prevents.',
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  inputSchema: {
    type: 'object',
    properties: {
      area: { type: 'string', enum: ['all', ...CHECKLIST_IDS], description: 'Which checklist (default all).' },
      format: { type: 'string', enum: ['markdown', 'json'], description: 'Output format (default markdown).' }
    }
  },
  async handler(args = {}) {
    const area = args.area || 'all';
    const format = args.format || 'markdown';
    const checklist = getCraftChecklist(area, format);
    const text = format === 'markdown' ? checklist.markdown : fence('json', JSON.stringify(checklist, null, 2));
    return { text, structured: checklist };
  }
};

/* ----------------------------------------------------------------- verify */

const verifyTool = {
  name: 'generate_verify_config',
  title: 'Generate a headless browser verification config',
  description:
    'Produces a ready-to-run verification setup for a URL or static directory: a JSON config, a standalone Playwright runner that checks three viewports for overflow, console errors, broken images, empty SVGs, heading structure and dead controls, the commands to run, and an optional GitHub Actions workflow.',
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  inputSchema: {
    type: 'object',
    properties: {
      url: { type: 'string', description: 'Target URL, e.g. http://localhost:3000.' },
      dir: { type: 'string', description: 'Static directory served locally instead of a URL.' },
      outDir: { type: 'string', description: 'Artefact directory for reports and screenshots (default .unslopme).' },
      ci: { type: 'boolean', description: 'Also emit a GitHub Actions workflow (default false).', default: false },
      viewports: {
        type: 'array',
        description: 'Viewport names or {name,width,height} objects (default desktop, mobile, landscape).',
        items: { type: ['string', 'object'] }
      },
      failOn: { type: 'string', enum: ['error', 'warning'], description: 'When the runner should exit non-zero (default error).' }
    }
  },
  async handler(args = {}) {
    if (!args.url && !args.dir) throw new Error('Pass either `url` or `dir`.');
    const result = generateVerifyConfig({
      url: args.url,
      dir: args.dir,
      outDir: args.outDir,
      ci: Boolean(args.ci),
      viewports: args.viewports,
      failOn: args.failOn || 'error'
    });
    const lines = [verifyConfigMarkdown(result), '', '## verify.config.json', '', fence('json', result.files['verify.config.json'])];
    return { text: lines.join('\n'), structured: result };
  }
};

/* --------------------------------------------------------------- security */

const securityTool = {
  name: 'audit_security',
  title: 'Audit the 10 security and privacy points',
  description: `Runs the 10-point security and privacy audit over HTML, JSX/TSX or a whole project: privacy policy where data is collected, provider keys in front-end code, third-party font CDN, SMS consent (TCPA), Supabase row-level security, children's data and age gates (COPPA), rate limits on OTP and SMS endpoints, spending caps in deploy configs, biometric consent (BIPA), and AI chat policy disclaimers. Each point returns fail, pass or not-applicable with evidence, the exposure if it ships, and the fix.`,
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  inputSchema: {
    type: 'object',
    properties: {
      code: { type: 'string', description: 'Raw source to audit (HTML, CSS, JSX or TSX).' },
      path: { type: 'string', description: 'File or directory to audit instead of raw code.' },
      filename: { type: 'string', description: 'Optional label for raw code, e.g. "signup.tsx".' },
      format: { type: 'string', enum: ['markdown', 'json'], description: 'Output format (default markdown).' }
    },
    anyOf: [{ required: ['code'] }, { required: ['path'] }]
  },
  async handler(args = {}) {
    let report;
    if (args.path) report = auditSecurityTarget(readTarget(args.path));
    else if (typeof args.code === 'string') report = auditSecuritySource(args.code, { filename: args.filename || 'input.html' });
    else throw new Error('Pass either `code` or `path`.');
    if (!report.ok) return { text: report.error, structured: report, isError: true };
    const text = args.format === 'json' ? fence('json', JSON.stringify(report, null, 2)) : formatSecurityReport(report);
    return { text: `# UnslopMe security audit — ${report.score}/100 (${report.grade}) ${report.passed ? 'PASS' : 'FAIL'}\n\n${text}`, structured: report };
  }
};

/* ------------------------------------------------------------------ stack */

const kindLabel = (kind) => String(kind || '').replace(/-/g, ' ');

const stackTool = {
  name: 'recommend_stack',
  title: 'Recommend the non-slop stack for a brief',
  description:
    `Ranks ${STACK_SKILLS.length} curated motion engines, component and section libraries, typefaces, mockup tools, visual sources and reference galleries against a brief. Each pick returns what it is for, the install command, where it lives, the licence it arrives under (including the Commons Clause on React Bits and Animate UI) and the caveat that changes how it may ship.`,
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  inputSchema: {
    type: 'object',
    properties: {
      category: {
        type: 'string',
        enum: [...STACK_CATEGORIES.map((entry) => entry.id), 'all'],
        description: 'Shelf to draw from (default all).'
      },
      need: { type: 'string', description: 'What the page needs, e.g. "product hero with depth" or "pricing section".' },
      framework: { type: 'string', description: 'Prefer entries that support react, next, vue, svelte, vanilla or python.' },
      limit: { type: 'number', description: 'Entries per shelf (default 3, maximum 8).' },
      format: { type: 'string', enum: ['markdown', 'json'], description: 'Output format (default markdown).' }
    }
  },
  async handler(args = {}) {
    const result = recommendStack({
      category: args.category || 'all',
      need: args.need || '',
      framework: args.framework || '',
      limit: Number.isFinite(args.limit) ? args.limit : 3
    });
    if (args.format === 'json') {
      return { text: fence('json', JSON.stringify(result, null, 2)), structured: result };
    }
    const lines = [
      `# Recommended stack${result.category !== 'all' ? ` — ${result.category}` : ''}`,
      '',
      result.note
    ];
    for (const group of result.picks) {
      lines.push('', `## ${group.name}`, '');
      for (const item of group.items) {
        lines.push(
          `**${item.name}** · ${kindLabel(item.kind)}${item.install ? ` · \`${item.install}\`` : ''}`,
          '',
          item.summary,
          '',
          `- Use when: ${item.useWhen}`,
          `- Why this one: ${item.why}`,
          `- Where: ${item.url}`,
          `- Licence: ${item.license}`,
          item.caveat ? `- Watch out: ${item.caveat}` : null,
          ''
        );
      }
    }
    lines.push('## Practices that make it a stack', '');
    for (const practice of result.practices) lines.push(`- **${practice.title}.** ${practice.detail}`);
    return { text: lines.filter((line) => line !== null).join('\n'), structured: result };
  }
};

/* ------------------------------------------------------------------ export */


/* ------------------------------------------------------------------ gates */

const gatesTool = {
  name: 'list_gates',
  title: 'The hover-delta and zero-CLS gates',
  description:
    'Returns the runtime gates: the Hover-Delta Gate (every button, link and card must change a visible computed property on hover or keyboard focus), the Zero-CLS Streaming & Reduced-Motion Gate (live containers reserve their space, cumulative layout shift stays under 0.1, and a canvas loop stops under reduced motion) and the v1.4.0 Radical Restraint & CSSOM Craft Gate (no fake HUD telemetry, hero stat strips, pill walls or ALL-CAPS eyebrows; :hover inside @media (hover: hover); no ease-in or scale(0); dialogs with overscroll-behavior: contain; 44px touch targets). Each gate lists its static rule ids, runtime check ids, thresholds and fix.',
  annotations: { readOnlyHint: true, idempotentHint: true, openWorldHint: false },
  inputSchema: {
    type: 'object',
    properties: {
      id: { type: 'string', enum: gateIds(), description: 'Return one gate by id (default both).' },
      format: { type: 'string', enum: ['markdown', 'json'], description: 'Output format (default markdown).' }
    }
  },
  async handler(args = {}) {
    const selected = args.id ? GATES.filter((gate) => gate.id === args.id) : GATES;
    if (!selected.length) throw new Error(`Unknown gate "${args.id}". Use ${gateIds().join(' or ')}.`);
    const payload = { ok: true, thresholds: GATE_THRESHOLDS, gates: selected };
    if (args.format === 'json') {
      return { text: fence('json', JSON.stringify(payload, null, 2)), structured: payload };
    }
    const lines = ['# UnslopMe gates', ''];
    for (const gate of selected) {
      lines.push(
        `## ${gate.name}`,
        '',
        gate.summary,
        '',
        `- Inspired by: ${gate.inspiredBy}`,
        `- Static rules: ${gate.static.map((id) => '`' + id + '`').join(', ')}`,
        `- Runtime checks: ${gate.runtime.map((id) => '`' + id + '`').join(', ')}`,
        `- Passes when: ${gate.threshold}`,
        `- Fails when: ${gate.failsWhen}`,
        `- How it measures: ${gate.measure}`,
        `- Fix: ${gate.fix}`,
        ''
      );
    }
    lines.push('Run the runtime half with `npx unslopme-verify --dir <build>` or `--url <page>`.');
    return { text: lines.join('\n'), structured: payload };
  }
};

export const TOOLS = [auditTool, securityTool, copyTool, paletteTool, heroTool, checklistTool, verifyTool, stackTool, gatesTool];

export const getTool = (name) => TOOLS.find((t) => t.name === name) || null;

/** Tool descriptors for `tools/list` — no handlers over the wire. */
export function toolDescriptors() {
  return TOOLS.map((t) => ({
    name: t.name,
    title: t.title,
    description: t.description,
    inputSchema: t.inputSchema,
    annotations: t.annotations
  }));
}

/**
 * Call one tool. Never throws: a failure comes back as `{ isError: true }` with
 * the message in both the text content and `structured.error`.
 */
export async function callTool(name, args = {}) {
  const tool = getTool(name);
  if (!tool) {
    const err = `Unknown tool "${name}". Available: ${TOOLS.map((t) => t.name).join(', ')}`;
    return { content: [{ type: 'text', text: err }], isError: true, structuredContent: { ok: false, error: err } };
  }
  try {
    const result = await tool.handler(args || {});
    return {
      content: [{ type: 'text', text: String(result.text ?? '') }],
      structuredContent: result.structured ?? null,
      isError: Boolean(result.isError)
    };
  } catch (error) {
    const message = error && error.message ? error.message : String(error);
    return {
      content: [{ type: 'text', text: `UnslopMe tool "${name}" failed: ${message}` }],
      isError: true,
      structuredContent: { ok: false, error: message }
    };
  }
}

/* --------------------------------------------------------------- resources */

export const RULE_RESOURCES = [
  { uri: 'unslopme://rules/slop-indicators', name: 'slop-indicators', title: '20 AI-slop indicators', mimeType: 'text/markdown' },
  { uri: 'unslopme://rules/structural-checks', name: 'structural-checks', title: `${STRUCTURAL_CHECKS.length} structural checks`, mimeType: 'text/markdown' },
  { uri: 'unslopme://rules/heroes', name: 'heroes', title: '8 non-split hero architectures', mimeType: 'text/markdown' },
  { uri: 'unslopme://rules/palette', name: 'palette', title: 'Colour system and harmonies', mimeType: 'text/markdown' },
  { uri: 'unslopme://rules/copy', name: 'copy', title: 'Copy humanizer rules', mimeType: 'text/markdown' },
  { uri: 'unslopme://rules/checklist', name: 'checklist', title: 'Craft checklist', mimeType: 'text/markdown' },
  { uri: 'unslopme://rules/security', name: 'security', title: '10-point security and privacy audit', mimeType: 'text/markdown' },
  { uri: 'unslopme://skills/stack', name: 'stack', title: `Non-slop stack: ${STACK_SKILLS.length} curated skills and tools`, mimeType: 'text/markdown' },
  { uri: 'unslopme://rules/gates', name: 'gates', title: `Hover-delta and zero-CLS gates (${GATES.length})`, mimeType: 'text/markdown' }
];

export function resourceContent(uri) {
  switch (uri) {
    case 'unslopme://rules/slop-indicators':
      return [`# 20 AI-slop indicators`, '', ...SLOP_INDICATORS.map((c, i) => `${i + 1}. **${c.title}** (${c.severity}) — ${c.why}\n   - Fix: ${c.fix}`)].join('\n');
    case 'unslopme://rules/structural-checks':
      return [`# ${STRUCTURAL_CHECKS.length} structural checks`, '', ...STRUCTURAL_CHECKS.map((c, i) => `${i + 1}. **${c.title}** (${c.severity}) — ${c.why}\n   - Fix: ${c.fix}`)].join('\n');
    case 'unslopme://rules/heroes':
      return [`# 8 non-split hero architectures`, '', ...listHeroes().map((h) => `${h.index + 1}. **${h.name}** (\`${h.id}\`) — ${h.summary}\n   - Best for: ${h.bestFor}`)].join('\n');
    case 'unslopme://rules/palette':
      return [
        '# Colour system',
        '',
        '60% canvas · 30% surfaces · 10% action. Never pure black, never warm cream, never the indigo band for the accent.',
        '',
        '## Harmonies',
        ...HARMONIES.map((h) => `- \`${h}\``),
        '',
        '## Curated moods',
        ...MOODS.map((m) => `- \`${m.id}\` — ${m.name}: ${m.note} (canvas \`${m.canvas}\`, accent \`${m.accent}\`)`),
        '',
        '## Example system',
        '',
        toCssVariables(generatePalette({ seed: 'resource-example' }).roles)
      ].join('\n');
    case 'unslopme://rules/copy':
      return ['# Copy humanizer rules', '', ...COPY_RULES.map((r) => `- **${r.title}** (${r.severity}) — ${r.why}\n  - Fix: ${r.fix}`)].join('\n');
    case 'unslopme://rules/checklist':
      return getCraftChecklist('all', 'markdown').markdown;
    case 'unslopme://rules/security':
      return [
        `# 10-point security and privacy audit`,
        '',
        ...securityChecklist().map(
          (point) =>
            `${point.index}. **${point.title}** (${point.severity}, ${point.area}) — ${point.why}\n   - Surface: ${point.surface}\n   - Exposure: ${point.exposure}\n   - Fix: ${point.fix}`
        )
      ].join('\n');
    case 'unslopme://skills/stack':
      return stackMarkdown('all');
    case 'unslopme://rules/gates':
      return gatesMarkdown();
    default:
      return null;
  }
}

/* --------------------------------------------------------------- prompts */

export const PROMPTS = [
  {
    name: 'audit-and-fix',
    title: 'Audit a page and fix the top findings',
    description: 'Run the UnslopMe audit, then fix the highest-severity findings without changing the content or brand.',
    arguments: [{ name: 'target', description: 'File, directory or URL to audit', required: true }]
  },
  {
    name: 'redesign-hero',
    title: 'Replace a split hero',
    description: 'Replace a two-column text/image hero with one of the eight non-split architectures and apply the palette.',
    arguments: [
      { name: 'brief', description: 'What the page is for and who it serves', required: true },
      { name: 'current', description: 'The current hero markup, if available', required: false }
    ]
  },
  {
    name: 'humanize-copy',
    title: 'Humanize UI copy',
    description: 'Check UI copy for AI-sounding prose and return line-level rewrites that keep every claim.',
    arguments: [{ name: 'text', description: 'The copy to humanize', required: true }]
  }
];

export function promptContent(name, args = {}) {
  if (name === 'audit-and-fix') {
    return {
      description: 'Audit and fix',
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: [
              `Audit ${args.target || 'the project'} with the UnslopMe \`audit_unslop\` tool, then fix the findings.`,
              '',
              'Order of work:',
              '1. Call `audit_unslop` with the target and read the score and findings.',
              '2. Fix every high-severity finding first (split hero, uniform card grid, default canvases, AI font stack, indigo gradient), then medium.',
              '3. Use `suggest_palette` for the colour system and `suggest_hero_architecture` for the hero instead of inventing a new one.',
              '4. Keep the copy and the brand meaning: this is a craft pass, not a rewrite.',
              '5. Re-run `audit_unslop` and report the before and after score and the findings that remain.'
            ].join('\n')
          }
        }
      ]
    };
  }
  if (name === 'redesign-hero') {
    return {
      description: 'Redesign the hero',
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: [
              `Redesign the hero for: ${args.brief || 'this page'}.`,
              '',
              'Rules:',
              '- No two-column text-left / image-right split. Call `suggest_hero_architecture` and build the returned structure.',
              '- Call `suggest_palette` and use the returned canvas, surface, accent and ink.',
              '- Keep the headline short enough to read at 390px; no pill badge, no eyebrow, no title period.',
              '- Ship reduced-motion guards and a visible focus state.',
              args.current ? `\nCurrent markup to replace:\n\n${args.current}` : ''
            ].join('\n')
          }
        }
      ]
    };
  }
  if (name === 'humanize-copy') {
    return {
      description: 'Humanize copy',
      messages: [
        {
          role: 'user',
          content: {
            type: 'text',
            text: [
              'Check this copy with `check_copy_humanizer`, then rewrite it.',
              '',
              'Keep every fact, name, number and claim. Remove staged openers, not-X-but-Y contrasts, forced triads, dash crutches and inflated verbs. Return the final text only, in the voice of the original.',
              '',
              args.text || '(paste the copy)'
            ].join('\n')
          }
        }
      ]
    };
  }
  return null;
}

export const DEBUG = { checks: ALL_CHECKS.length, heroes: HERO_ARCHITECTURES.length, security: SECURITY_CHECKS.length, stack: STACK_SKILLS.length };
