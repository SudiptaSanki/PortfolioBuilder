/**
 * UnslopMe audit engine.
 *
 * `auditProject(target)` accepts a directory, a file, an HTML string, or an
 * in-memory source bag and returns one structured report:
 *
 *   { score, grade, passed, findings, paletteSuggestion, heroSuggestion, ... }
 *
 * The report is deterministic for the same input, apart from `generatedAt`
 * and `durationMs`.
 */

import { buildProject, resolveTarget } from './lib/source.js';
import { scoreFindings, createFinding, compareFindings } from './lib/findings.js';
import { parseColor, luminance, hueClusters } from './lib/colors.js';
import { runSlopIndicators, SLOP_INDICATORS } from './rules/slop-indicators.js';
import { runCraftChecks } from './rules/craft-3d-audio.js';
import { runSecurityChecks, summarizeSecurity, auditSecurityContext } from './rules/security-privacy.js';
import { scanCopy, checkHeadline, auditCopy as auditCopyText, humanizeCopy } from './rules/copy-humanizer.js';
import { generatePalette, pickCuratedPalette, auditPalette, paletteToCss } from './rules/color-systems.js';
import { detectHeroArchitecture, suggestHero } from './rules/hero-architectures.js';
import { TOOL_NAME, VERSION, SCHEMA_VERSION } from './lib/constants.js';
import { truncate } from './lib/text.js';

const BG_PROP = /^(background|background-color|background-image|--(?:bg|background|surface|canvas|page-bg)[\w-]*)$/;

/** Gather the colours that appear to drive the interface. */
export function inferPalette(ctx) {
  const counts = new Map();
  const add = (value, role) => {
    const color = typeof value === 'string' ? parseColor(value) : value;
    if (!color) return;
    const entry = counts.get(color.hex) || { hex: color.hex, count: 0, alpha: color.a, roles: new Set() };
    entry.count += 1;
    entry.roles.add(role);
    counts.set(color.hex, entry);
  };

  const variables = new Map();
  for (const declaration of ctx.declarations) {
    if (!declaration.prop.startsWith('--')) continue;
    const color = parseColor(declaration.value);
    if (!color) continue;
    variables.set(declaration.prop, color.hex);
    const name = declaration.prop.toLowerCase();
    const role = /canvas|page|background|(^|-)bg($|-)/.test(name)
      ? 'canvas'
      : /surface|panel|card|raised/.test(name)
        ? 'canvas'
        : /accent|brand|primary|highlight|action/.test(name)
          ? 'accent'
          : /border|line|stroke/.test(name)
            ? 'border'
            : 'ink';
    add(color, role);
  }

  const resolve = (value) =>
    String(value).replace(/var\((--[\w-]+)[^)]*\)/g, (match, name) => variables.get(name) || match);
  const colorTokens = /#[0-9a-fA-F]{3,8}\b|rgba?\([^)]*\)|hsla?\([^)]*\)/g;

  for (const declaration of ctx.declarations) {
    if (declaration.prop.startsWith('--')) continue;
    const value = resolve(declaration.value);
    if (BG_PROP.test(declaration.prop)) {
      for (const token of value.match(colorTokens) || []) add(token, 'canvas');
    } else if (declaration.prop === 'color' || declaration.prop === 'fill' || declaration.prop === 'stroke') {
      for (const token of value.match(colorTokens) || []) add(token, 'ink');
    } else if (/^border/.test(declaration.prop) || /^outline/.test(declaration.prop)) {
      for (const token of value.match(colorTokens) || []) add(token, 'border');
    }
  }

  for (const element of ctx.elements) {
    for (const token of element.classes) {
      const match = token.match(/(?:^|:)(?:bg|from|via|to|text|border|ring|fill|stroke)-(\[#[0-9a-fA-F]{3,8}\]|(?:[a-z]+-\d{2,3}))$/);
      if (!match) continue;
      const raw = match[1];
      const value = raw.startsWith('[') ? raw.slice(1, -1) : raw;
      const color = parseColor(value) || parseColor(value.replace(/^[a-z]+-/, ''));
      if (!color) continue;
      const role = /(?:^|:)bg-/.test(token) ? 'canvas' : /(?:^|:)text-/.test(token) ? 'ink' : 'accent';
      add(color, role);
    }
  }

  return [...counts.values()]
    .map((entry) => ({ hex: entry.hex, count: entry.count, alpha: entry.alpha, roles: [...entry.roles] }))
    .sort((a, b) => b.count - a.count || a.hex.localeCompare(b.hex))
    .slice(0, 16);
}

function detectMode(detected) {
  const opaque = detected.filter((entry) => entry.alpha == null || entry.alpha >= 0.5);
  const backgrounds = opaque.filter((entry) => entry.roles.includes('canvas'));
  const sample = backgrounds.length ? backgrounds : opaque;
  if (!sample.length) return 'dark';
  let darkVotes = 0;
  let lightVotes = 0;
  for (const entry of sample) {
    const lum = luminance(entry.hex);
    if (lum < 0.22) darkVotes += entry.count;
    else if (lum > 0.55) lightVotes += entry.count;
  }
  if (darkVotes === 0 && lightVotes === 0) return 'dark';
  return darkVotes >= lightVotes ? 'dark' : 'light';
}

function paletteSuggestionFor(ctx, findings, options = {}) {
  const detected = inferPalette(ctx);
  const audit = auditPalette(detected);
  const mode = options.mode || detectMode(detected);
  const avoidHues = audit.issues.length ? hueClusters(detected.map((entry) => entry.hex)) : [];
  const purpleHeavy = findings.some((finding) => finding.id === 'purple-indigo-gradient');
  const palette = pickCuratedPalette({ mode, avoidHues, seed: `${ctx.target}:${detected.map((entry) => entry.hex).join(',')}` });

  const reasons = [];
  if (audit.issues.length) reasons.push(...audit.issues.map((issue) => issue.message));
  if (purpleHeavy && !audit.issues.some((issue) => issue.id === 'purple-dominance')) {
    reasons.push('A purple or indigo gradient was detected in the interface.');
  }
  if (!reasons.length) {
    reasons.push(
      detected.length
        ? 'The detected palette has no obvious default. Keep it, or use this set for a deliberate 60-30-10 split.'
        : 'No palette colours were detected. Use this set as a deliberate starting point.',
    );
  }

  return {
    detected,
    mode,
    issues: audit.issues,
    stats: audit.stats,
    reason: reasons.join(' '),
    palette: {
      id: palette.id,
      name: palette.name,
      mode: palette.mode,
      harmony: palette.harmony,
      harmonyName: palette.harmonyName,
      seed: palette.seed,
      split: palette.split,
      roles: Object.fromEntries(
        Object.entries(palette.roles).map(([role, value]) => [role, value.hex]),
      ),
      usage: Object.fromEntries(Object.entries(palette.roles).map(([role, value]) => [role, value.usage])),
      contrast: palette.contrast,
      css: palette.css,
      summary: palette.summary,
    },
  };
}

function heroSuggestionFor(ctx, findings) {
  const documents = ctx.documents;
  const html = documents.map((document) => document.file.content).join('\n');
  const css = ctx.styleFiles.map((file) => file.content).join('\n');
  const detected = detectHeroArchitecture({ html, css });
  const splitHero = findings.some((finding) => finding.id === 'split-hero');
  const recommended = suggestHero({
    seed: `${ctx.target}:${detected.id || 'none'}`,
    exclude: detected.id && !splitHero ? [detected.id] : [],
  });
  const reasons = [];
  if (splitHero) reasons.push('The current hero is a two-column split with copy on one side and media on the other.');
  else if (detected.id) reasons.push(`The closest existing architecture is "${detected.name}", so try a different one from the set.`);
  else reasons.push('No hero architecture was recognised, so start from one of the eight blueprints.');
  return {
    detected: detected.id ? { id: detected.id, name: detected.name, confidence: detected.confidence } : null,
    splitHero,
    reason: reasons.join(' '),
    recommended: {
      id: recommended.id,
      name: recommended.name,
      tagline: recommended.tagline,
      description: recommended.description,
      bestFor: recommended.bestFor,
      blueprint: recommended.blueprint,
    },
  };
}

/** Merge repeated findings (copy rules across several documents). */
function mergeFindings(findings) {
  const groups = new Map();
  for (const finding of findings) {
    const existing = groups.get(finding.id);
    if (!existing) {
      groups.set(finding.id, { ...finding, evidence: [...finding.evidence], count: finding.count });
      continue;
    }
    existing.count += finding.count;
    existing.evidence.push(...finding.evidence);
  }
  return [...groups.values()].map((group) =>
    createFinding({
      ...group,
      evidence: group.evidence,
      count: group.count,
      maxEvidence: 8,
    }),
  );
}

/** Copy findings from markup text and headings, with lines mapped back. */
function copyFindingsFor(ctx) {
  const collected = [];
  if (ctx.targetKind === 'file') {
    for (const file of ctx.docFiles) {
      const scan = scanCopy(file.content);
      for (const finding of scan.findings) {
        collected.push({
          ...finding,
          evidence: finding.evidence.map((entry) => ({ ...entry, file: file.label })),
        });
      }
    }
  }
  for (const document of ctx.documents) {
    const nodes = document.text.nodes;
    if (nodes.length) {
      const text = nodes.map((node) => node.text).join('\n');
      if (text.trim()) {
        const scan = scanCopy(text, { stripCode: false });
        for (const finding of scan.findings) {
          const evidence = finding.evidence.map((entry) => {
            const node = nodes[Math.min(nodes.length - 1, Math.max(0, (entry.line || 1) - 1))];
            return {
              ...entry,
              file: document.file.label,
              line: node?.line || 1,
            };
          });
          collected.push({ ...finding, evidence, count: finding.count || evidence.length });
        }
      }
    }
    const headingIssues = new Map();
    for (const heading of document.headings) {
      for (const issue of checkHeadline(heading.text)) {
        const list = headingIssues.get(issue.id) || [];
        list.push({ file: document.file.label, line: heading.line, snippet: truncate(heading.text, 120), value: issue.match || null });
        headingIssues.set(issue.id, list);
      }
    }
    for (const [id, evidence] of headingIssues) {
      const meta = {
        'dramatic-period-headline': {
          title: 'Period at the end of a short headline',
          message: 'A full stop after a three-word headline is used to make a slogan sound final.',
          fix: 'Drop the full stop. Let size and spacing end the line.',
          severity: 'low',
          weight: 2,
        },
        'forced-triad': {
          title: 'Forced three-item list',
          message: 'Three items joined by a comma and "and" is the default cadence of generated copy.',
          fix: 'Keep the strongest item or split the sentence.',
          severity: 'low',
          weight: 2,
        },
        'inflated-lexicon': {
          title: 'Inflated vocabulary in a headline',
          message: 'Words such as "delve" and "elevate" make a simple claim sound significant.',
          fix: 'Use the plain word a person would say out loud.',
          severity: 'medium',
          weight: 3,
        },
      }[id];
      if (!meta) continue;
      collected.push(
        createFinding({
          id,
          title: meta.title,
          category: 'copy',
          severity: meta.severity,
          weight: meta.weight,
          message: meta.message,
          fix: meta.fix,
          evidence,
          count: evidence.length,
          source: 'copy',
        }),
      );
    }
  }
  return mergeFindings(collected);
}

/**
 * Audit an already-built project context.
 *
 * @param {object} ctx
 * @param {object} [options]
 */
export function auditContext(ctx, options = {}) {
  const started = Date.now();
  const threshold = Number.isFinite(options.threshold) ? options.threshold : 85;
  const findings = [];
  let security = null;

  if (options.design !== false) {
    findings.push(...runSlopIndicators(ctx, { only: options.only, ignore: options.ignore }));
  }
  if (options.craft !== false) {
    findings.push(...runCraftChecks(ctx, { only: options.craftOnly }));
  }
  if (options.copy !== false) {
    findings.push(...copyFindingsFor(ctx));
  }
  if (options.security !== false) {
    const securityRun = runSecurityChecks(ctx, {
      only: options.securityOnly ?? options.only,
      ignore: options.ignore,
    });
    findings.push(...securityRun.findings);
    if (securityRun.points.length) security = summarizeSecurity(securityRun.points);
  }

  const unique = mergeFindings(findings).sort(compareFindings);
  const scored = scoreFindings(unique, { threshold });

  const paletteSuggestion = options.palette === false ? null : paletteSuggestionFor(ctx, unique, { mode: options.mode });
  const heroSuggestion = options.hero === false ? null : heroSuggestionFor(ctx, unique);

  return {
    tool: TOOL_NAME,
    version: VERSION,
    schemaVersion: SCHEMA_VERSION,
    target: ctx.target,
    targetKind: ctx.targetKind,
    generatedAt: new Date(options.now ?? Date.now()).toISOString(),
    score: scored.score,
    grade: scored.grade,
    passed: scored.passed,
    threshold,
    summary: {
      files: ctx.stats.files,
      analysedFiles: ctx.stats.analysedFiles,
      bytes: ctx.stats.bytes,
      truncated: ctx.stats.truncated,
      findings: unique.length,
      penalty: scored.penalty,
      bySeverity: scored.bySeverity,
      byCategory: scored.byCategory,
      bySource: scored.bySource,
    },
    findings: unique,
    security,
    paletteSuggestion,
    heroSuggestion,
    stats: {
      documents: ctx.documents.length,
      stylesheets: ctx.stats.stylesheets,
      scripts: ctx.stats.scripts,
      markup: ctx.stats.markup,
      declarations: ctx.declarations.length,
      elements: ctx.elements.length,
      skippedFiles: ctx.stats.skipped,
      durationMs: Date.now() - started,
    },
  };
}

/**
 * Audit a project.
 *
 * @param {string|{html?: string, css?: string, js?: string, jsx?: string,
 *   files?: Array<{path?: string, relPath?: string, content: string}>, label?: string}} target
 * @param {object} [options]
 * @returns {Promise<object>}
 */
export async function auditProject(target, options = {}) {
  const resolved = await resolveTarget(target, {
    maxFiles: options.maxFiles,
    ignore: options.ignoreFiles,
    ignoreDirs: options.ignoreDirs,
    maxFileSize: options.maxFileSize,
    followSymlinks: options.followSymlinks,
  });
  const ctx = await buildProject(resolved, options);
  return auditContext(ctx, options);
}

/** Audit in-memory sources with a stable signature. */
export function auditSource(sources, options = {}) {
  return auditProject(sources, options);
}

/**
 * Run only the 10-point security and privacy audit.
 *
 * @param {string|{html?: string, css?: string, js?: string, files?: Array}} target
 * @param {object} [options]
 */
export async function auditSecurity(target, options = {}) {
  const resolved = await resolveTarget(target, {
    maxFiles: options.maxFiles,
    ignore: options.ignoreFiles,
    ignoreDirs: options.ignoreDirs,
    maxFileSize: options.maxFileSize,
    followSymlinks: options.followSymlinks,
  });
  const ctx = await buildProject(resolved, options);
  return auditSecurityContext(ctx, options);
}

/** Re-export the copy audit for convenience. */
export function auditCopy(text, options = {}) {
  return auditCopyText(text, options);
}

export { humanizeCopy, scoreFindings, SLOP_INDICATORS, generatePalette, paletteToCss };
export { auditSecurityContext };
