#!/usr/bin/env node
/**
 * Portfolio Builder UI Upscaler CLI
 * Bridges @unslopme/core (design, copy, craft, and security audits) with the
 * Portfolio Builder catalog (templates, Effects Shelf components, packs, and
 * Agent Kit design skills) to produce a concrete UI upgrade plan.
 *
 * Zero runtime dependencies. Node 18+.
 */

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  auditProject,
  auditSecurity,
  recommendStack,
  stackHintsFor,
  heroStarter,
  generatePalette,
} from '../../unslopme/packages/core/index.js';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PLUGIN_ROOT = path.resolve(HERE, '..');
const REPO_ROOT = path.resolve(PLUGIN_ROOT, '..', '..');

const SKILL_MATCHERS = [
  { id: 'dark-precision', keywords: ['dark', 'saas', 'devtools', 'infra', 'engineering', 'technical', 'api'] },
  { id: 'editorial-serif', keywords: ['editorial', 'magazine', 'writer', 'author', 'journal', 'serif', 'press'] },
  { id: 'swiss-grid', keywords: ['swiss', 'bauhaus', 'grid', 'minimal', 'architect', 'type', 'index'] },
  { id: 'terminal-mono', keywords: ['terminal', 'cli', 'hacker', 'devops', 'systems', 'mono', 'console'] },
  { id: 'cinematic-darkroom', keywords: ['photo', 'film', 'cinema', 'darkroom', 'video', 'director', 'camera'] },
  { id: 'warm-craft', keywords: ['warm', 'bakery', 'craft', 'ceramic', 'botanical', 'tea', 'studio', 'interiors'] },
  { id: 'blueprint-telemetry', keywords: ['blueprint', 'cad', 'aerospace', 'rail', 'robot', 'telemetry', 'hardware'] },
  { id: 'bento-product', keywords: ['bento', 'product', 'startup', 'founder', 'launch', 'app', 'showcase'] },
];

function parseArgs(argv) {
  const args = { target: '.', brief: '', json: false, seed: '', harmony: 'split-complementary', mode: 'dark', limit: 5 };
  const positional = [];
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--json') args.json = true;
    else if (a === '--brief' && argv[i + 1]) args.brief = argv[++i];
    else if (a === '--seed' && argv[i + 1]) args.seed = argv[++i];
    else if (a === '--harmony' && argv[i + 1]) args.harmony = argv[++i];
    else if (a === '--mode' && argv[i + 1]) args.mode = argv[++i];
    else if (a === '--limit' && argv[i + 1]) args.limit = Math.max(1, Math.min(12, Number(argv[++i]) || 5));
    else if (a === '--help' || a === '-h') args.help = true;
    else positional.push(a);
  }
  if (positional[0]) args.target = positional[0];
  return args;
}

function readJsonIfExists(filePath, fallback) {
  try {
    if (!fs.existsSync(filePath)) return fallback;
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
  } catch {
    return fallback;
  }
}

function pickDesignSkill(brief) {
  const low = String(brief || '').toLowerCase();
  let best = { id: 'dark-precision', score: 0 };
  for (const entry of SKILL_MATCHERS) {
    let score = 0;
    for (const kw of entry.keywords) {
      if (low.includes(kw)) score += 1;
    }
    if (score > best.score) best = { id: entry.id, score };
  }
  const skillPath = path.join(REPO_ROOT, 'agent-kit', 'design-skills', `${best.id}.md`);
  return {
    id: best.id,
    path: fs.existsSync(skillPath) ? path.relative(REPO_ROOT, skillPath).replace(/\\/g, '/') : null,
  };
}

function matchTemplates(brief, limit) {
  const catalog = readJsonIfExists(path.join(REPO_ROOT, 'showcase', 'public', 'data', 'templates-catalog.json'), []);
  const excluded = new Set(
    readJsonIfExists(path.join(REPO_ROOT, 'registry', 'featured.json'), {}).excludedFromShowcaseIds || []
  );
  const tokens = String(brief || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2);

  const scored = [];
  for (const t of catalog) {
    if (!t || excluded.has(t.id)) continue;
    const hay = [t.id, t.name, t.role, t.category, ...(t.tags || []), ...(t.styles || []), ...(t.colors || [])]
      .join(' ')
      .toLowerCase();
    let score = 0;
    if (tokens.length === 0) {
      if (t.registeredAt && t.registeredAt >= '2026-12-01') score += 2;
      if (t.id === 'holt-industrial-spatial-studio' || t.id === 'kora-analog-darkroom-studio') score += 5;
    } else {
      for (const tok of tokens) {
        if (hay.includes(tok)) score += 2;
      }
    }
    if (score > 0 || tokens.length === 0) {
      scored.push({
        id: t.id,
        name: t.name,
        category: t.category,
        role: t.role || '',
        stack: t.stack || '',
        liveUrl: t.deployment?.liveUrl || '',
        path: t.path,
        score,
      });
    }
  }
  scored.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  return scored.slice(0, limit);
}

function matchComponentPacks(brief) {
  const reg = readJsonIfExists(path.join(REPO_ROOT, 'showcase', 'src', 'data', 'components-registry.json'), { packs: [] });
  const tokens = String(brief || '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((t) => t.length >= 2);
  const packs = Array.isArray(reg.packs) ? reg.packs : [];
  if (tokens.length === 0) return packs.slice(0, 4);
  const ranked = packs
    .map((p) => {
      const hay = `${p.id} ${p.name} ${p.detail || ''}`.toLowerCase();
      let score = 0;
      for (const tok of tokens) if (hay.includes(tok)) score += 1;
      return { pack: p, score };
    })
    .sort((a, b) => b.score - a.score);
  return ranked.slice(0, 4).map((r) => r.pack);
}

export async function runUpscale(options = {}) {
  const targetPath = path.resolve(options.target || '.');
  const brief = String(options.brief || '');
  const limit = options.limit || 5;

  const audit = await auditProject(targetPath, { threshold: 85, copy: true, craft: true, security: true });
  const security = audit.security || (await auditSecurity(targetPath, { threshold: 80 }));
  const stackHints = stackHintsFor(audit.findings || []);
  const stackPlan = recommendStack({
    category: 'all',
    need: brief || (audit.findings || []).map((f) => f.title).slice(0, 3).join(' ') || 'portfolio website',
    limit: 3,
  });

  const heroId = audit.heroSuggestion?.id || 'stage-and-bar';
  const hero = heroStarter(heroId);
  const palette = options.seed
    ? generatePalette({ harmony: options.harmony || 'split-complementary', seed: options.seed, mode: options.mode || 'dark' })
    : audit.paletteSuggestion || null;

  const skill = pickDesignSkill(brief);
  const templates = matchTemplates(brief, limit);
  const packs = matchComponentPacks(brief);
  const meta = readJsonIfExists(path.join(REPO_ROOT, 'showcase', 'src', 'data', 'components-meta.json'), {});
  const stats = readJsonIfExists(path.join(REPO_ROOT, 'showcase', 'src', 'data', 'catalog-stats.json'), {});

  return {
    plugin: 'portfolio-upscaler',
    version: '1.0.0',
    target: targetPath,
    brief,
    catalog: {
      templateCount: stats.templateCount || 0,
      componentPieces: meta.totalPieces || 0,
      packCount: stats.packCount || 0,
    },
    audit: {
      score: audit.score,
      grade: audit.grade,
      passed: audit.passed,
      findingCount: (audit.findings || []).length,
      topFindings: (audit.findings || []).slice(0, 10).map((f) => ({
        id: f.id,
        severity: f.severity,
        title: f.title,
        fix: f.fix,
        count: f.count,
      })),
    },
    security: {
      score: security.score ?? null,
      failedIds: security.summary?.failedIds || security.failedIds || [],
    },
    recommendedDesignSkill: skill,
    suggestedHero: { id: heroId, name: hero?.name || heroId },
    suggestedPalette: palette
      ? {
          harmony: palette.harmony || options.harmony || 'split-complementary',
          mood: palette.mood || 'custom',
          roles: palette.roles || null,
        }
      : null,
    referenceTemplates: templates,
    recommendedPacks: packs.map((p) => ({ id: p.id, name: p.name, href: p.href, kindLabel: p.kindLabel })),
    stackHints: (stackHints || []).slice(0, 6),
    stackPicks: (stackPlan.picks || []).slice(0, 4).map((g) => ({
      category: g.category,
      items: (g.items || []).slice(0, 2).map((i) => ({ name: i.name, license: i.license, url: i.url })),
    })),
  };
}

function formatTextReport(report) {
  const lines = [
    `Portfolio Builder UI Upscaler v${report.version}`,
    `Target: ${report.target}`,
    `Score: ${report.audit.score}/100 (${report.audit.grade}) | Passed: ${report.audit.passed ? 'yes' : 'no'}`,
    `Findings: ${report.audit.findingCount} | Security failed: ${report.security.failedIds.length ? report.security.failedIds.join(', ') : 'none'}`,
    '',
    `Recommended Design Skill: ${report.recommendedDesignSkill.id}${report.recommendedDesignSkill.path ? ` (${report.recommendedDesignSkill.path})` : ''}`,
    `Suggested Hero Architecture: ${report.suggestedHero.name} (${report.suggestedHero.id})`,
    '',
    'Top Fixes:',
  ];
  if (report.audit.topFindings.length === 0) {
    lines.push('  No design findings reported.');
  } else {
    for (const f of report.audit.topFindings) {
      lines.push(`  [${f.severity}] ${f.id}: ${f.title} -> ${f.fix}`);
    }
  }
  lines.push('', `Reference Templates (from ${report.catalog.templateCount} indexed):`);
  for (const t of report.referenceTemplates) {
    lines.push(`  - ${t.name} (${t.id}, ${t.stack}) ${t.liveUrl}`);
  }
  lines.push('', `Recommended Component Packs (${report.catalog.packCount} packs, ${report.catalog.componentPieces} Effects Shelf pieces available):`);
  for (const p of report.recommendedPacks) {
    lines.push(`  - ${p.name} (${p.kindLabel}) -> ${p.href}`);
  }
  return lines.join('\n');
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help) {
    console.log('Usage: node plugins/portfolio-upscaler/bin/upscale.js [target] [--brief "..."] [--seed "#14B8A6"] [--mode dark|light] [--limit 5] [--json]');
    process.exit(0);
  }
  const report = await runUpscale(args);
  if (args.json) console.log(JSON.stringify(report, null, 2));
  else console.log(formatTextReport(report));
}

const isCli = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isCli) {
  main().catch((err) => {
    console.error('portfolio-upscaler error:', err.message);
    process.exit(1);
  });
}
