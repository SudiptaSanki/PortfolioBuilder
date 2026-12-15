/**
 * scripts/check-duplicates.js
 * Hybrid Duplicate Detection & AI Similarity CLI.
 *
 * Usage:
 *   node scripts/check-duplicates.js --changed [--base origin/develop] [--no-ai] [--fail-on-exact]
 *   node scripts/check-duplicates.js --target <template-or-pack-id> [--no-ai]
 *   node scripts/check-duplicates.js --all [--no-ai] [--limit 50]
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');
const { fingerprintDirectory, findTopMatches } = require('./similarity/deterministic');
const { SemanticSimilarityAnalyzer } = require('./similarity/ai-analyzer');

const repoRoot = path.resolve(__dirname, '..');
const templatesJsonPath = path.join(repoRoot, 'showcase', 'src', 'data', 'templates.json');
const packsRegPath = path.join(repoRoot, 'showcase', 'src', 'data', 'components-registry.json');
const fingerprintsPath = path.join(repoRoot, 'registry', 'cache', 'fingerprints.json');
const reportJsonPath = path.join(repoRoot, 'registry', 'reports', 'similarity-report.json');
const reportMdPath = path.join(repoRoot, 'registry', 'reports', 'similarity-report.md');

function parseFlags(argv) {
  const flags = { changed: false, all: false, noAi: false, failOnExact: false, base: '', target: '', limit: 0 };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--changed') flags.changed = true;
    else if (a === '--all') flags.all = true;
    else if (a === '--no-ai') flags.noAi = true;
    else if (a === '--fail-on-exact') flags.failOnExact = true;
    else if (a === '--base' && argv[i + 1]) flags.base = argv[++i];
    else if (a === '--target' && argv[i + 1]) flags.target = argv[++i];
    else if (a === '--limit' && argv[i + 1]) flags.limit = Number(argv[++i]) || 0;
  }
  if (!flags.changed && !flags.all && !flags.target) flags.changed = true;
  return flags;
}

function getChangedPaths(baseRef) {
  const candidates = baseRef ? [baseRef] : ['origin/develop', 'develop', 'origin/main', 'HEAD~1'];
  for (const ref of candidates) {
    try {
      const out = execFileSync('git', ['diff', '--name-only', `${ref}...HEAD`], { cwd: repoRoot, encoding: 'utf8' });
      const untracked = execFileSync('git', ['ls-files', '--others', '--exclude-standard'], { cwd: repoRoot, encoding: 'utf8' });
      const staged = execFileSync('git', ['diff', '--name-only', '--cached'], { cwd: repoRoot, encoding: 'utf8' });
      const unstaged = execFileSync('git', ['diff', '--name-only'], { cwd: repoRoot, encoding: 'utf8' });
      return new Set(
        `${out}\n${untracked}\n${staged}\n${unstaged}`
          .split(/\r?\n/)
          .map((s) => s.trim().replace(/\\/g, '/'))
          .filter(Boolean)
      );
    } catch {
      // Try next base ref
    }
  }
  return new Set();
}

function buildMarkdownReport(report) {
  const lines = [
    '# Duplicate Detection & Similarity Analysis Report',
    '',
    `- **Generated:** ${report.generatedAt}`,
    `- **Mode:** ${report.mode}`,
    `- **Items scanned:** ${report.scannedItems} (corpus: ${report.corpusSize})`,
    `- **Exact duplicates:** ${report.summary.exactDuplicates}`,
    `- **Near duplicates:** ${report.summary.nearDuplicates}`,
    `- **Valid variations:** ${report.summary.validVariations}`,
    `- **Pending human/AI review:** ${report.summary.pendingReview}`,
    `- **Genuinely new:** ${report.summary.genuinelyNew}`,
    '',
  ];

  if (report.candidates.length === 0) {
    lines.push('No duplicate or high-similarity candidates detected for the scanned items.');
    return lines.join('\n') + '\n';
  }

  lines.push('## Flagged Candidates');
  lines.push('');
  lines.push('| Submitted Item | Closest Match | Score | Classification | Source | Recommended Action |');
  lines.push('| --- | --- | :---: | --- | --- | --- |');
  for (const c of report.candidates.slice(0, 50)) {
    const top = c.closestMatches[0];
    lines.push(
      `| \`${c.id}\` (${c.kind}) | \`${top?.matchId || '-'}\` | ${c.similarityScore}% | ${c.classification} | ${c.source} | ${c.recommendedAction} |`
    );
  }
  lines.push('');
  return lines.join('\n');
}

async function runDuplicateCheck(flags) {
  const templates = fs.existsSync(templatesJsonPath)
    ? JSON.parse(fs.readFileSync(templatesJsonPath, 'utf8'))
    : [];
  const packsDoc = fs.existsSync(packsRegPath)
    ? JSON.parse(fs.readFileSync(packsRegPath, 'utf8'))
    : { packs: [] };

  const allItems = [
    ...templates.map((t) => ({
      id: t.id,
      kind: 'template',
      name: t.name,
      category: t.category,
      role: t.role,
      stack: t.stack,
      tags: t.tags,
      libraries: t.libraries,
      description: t.description,
      path: t.path,
    })),
    ...(packsDoc.packs || []).map((p) => ({
      id: p.id,
      kind: 'component-pack',
      name: p.name,
      category: 'components',
      role: p.kind,
      stack: (p.stacks || []).join(', '),
      tags: p.tags,
      libraries: [],
      description: p.detail,
      path: p.sourcePath,
    })),
  ];

  const existingCache = fs.existsSync(fingerprintsPath)
    ? JSON.parse(fs.readFileSync(fingerprintsPath, 'utf8'))
    : {};

  const nextCache = {};
  const corpusFps = [];
  const fpById = new Map();

  for (const item of allItems) {
    const fp = fingerprintDirectory(item, repoRoot, existingCache);
    nextCache[item.id] = fp;
    corpusFps.push(fp);
    fpById.set(item.id, fp);
  }

  fs.mkdirSync(path.dirname(fingerprintsPath), { recursive: true });
  fs.writeFileSync(fingerprintsPath, JSON.stringify(nextCache), 'utf8');

  // Determine which items to analyze
  let targetItems = [];
  let mode = 'changed';
  if (flags.target) {
    mode = `target:${flags.target}`;
    targetItems = allItems.filter((it) => it.id === flags.target);
    if (targetItems.length === 0) {
      throw new Error(`Target '${flags.target}' not found in registry.`);
    }
  } else if (flags.all) {
    mode = 'full-corpus';
    targetItems = flags.limit > 0 ? allItems.slice(0, flags.limit) : allItems;
  } else {
    mode = 'changed';
    const changedFiles = getChangedPaths(flags.base);
    targetItems = allItems.filter((it) => {
      if (!it.path) return false;
      const prefix = `${it.path.replace(/\/+$/, '')}/`;
      for (const cf of changedFiles) {
        if (cf === it.path || cf.startsWith(prefix)) return true;
      }
      return false;
    });
  }

  const analyzer = new SemanticSimilarityAnalyzer();
  const thresholds = analyzer.router.config.thresholds || {};
  const exactThreshold = thresholds.exactDuplicate ?? 0.98;
  const ambiguousLow = thresholds.ambiguousLow ?? 0.35;
  const maxCand = thresholds.maxCandidatesPerItem ?? 3;

  const candidates = [];
  const summary = {
    exactDuplicates: 0,
    nearDuplicates: 0,
    validVariations: 0,
    reusableComponents: 0,
    pendingReview: 0,
    genuinelyNew: 0,
  };

  for (const item of targetItems) {
    const fp = fpById.get(item.id);
    const matches = findTopMatches(fp, corpusFps, maxCand);
    const top = matches[0];

    if (!top || top.score < ambiguousLow) {
      summary.genuinelyNew += 1;
      continue;
    }

    if (top.exactCode || top.score >= exactThreshold) {
      summary.exactDuplicates += 1;
      candidates.push({
        id: item.id,
        kind: item.kind,
        name: item.name,
        category: item.category,
        similarityScore: Math.round(top.score * 100),
        classification: 'exact_duplicate',
        source: 'deterministic-layer1',
        recommendedAction: 'reject_duplicate',
        reasonsForSimilarity: top.reasons,
        meaningfulDifferences: [],
        closestMatches: matches.map((m) => ({ matchId: m.matchId, matchName: m.matchName, score: Math.round(m.score * 100) })),
      });
      continue;
    }

    // Ambiguous band: invoke Layer 2 AI semantic review (cached + Omni-Router fallback)
    const ai = await analyzer.analyzeAmbiguousSubmission({
      sourceFp: fp,
      matches,
      matchFingerprintsMap: fpById,
      dryRun: flags.noAi || flags.all, // Never spam LLM on full 917-item baseline scans
    });

    if (ai.classification === 'exact_duplicate') summary.exactDuplicates += 1;
    else if (ai.classification === 'near_duplicate') summary.nearDuplicates += 1;
    else if (ai.classification === 'reusable_component') summary.reusableComponents += 1;
    else if (ai.classification === 'genuinely_new') summary.genuinelyNew += 1;
    else summary.validVariations += 1;

    if (!ai.aiEvaluated) summary.pendingReview += 1;

    if (ai.classification !== 'genuinely_new') {
      candidates.push({
        id: item.id,
        kind: item.kind,
        name: item.name,
        category: item.category,
        similarityScore: ai.similarityScore,
        classification: ai.classification,
        source: ai.aiEvaluated ? `ai:${ai.providerNode}${ai.cached ? ' (cached)' : ''}` : `deterministic (${ai.reason})`,
        recommendedAction: ai.recommendedAction,
        reasonsForSimilarity: ai.reasonsForSimilarity,
        meaningfulDifferences: ai.meaningfulDifferences,
        closestMatches: matches.map((m) => ({ matchId: m.matchId, matchName: m.matchName, score: Math.round(m.score * 100) })),
      });
    }
  }

  candidates.sort((a, b) => b.similarityScore - a.similarityScore || a.id.localeCompare(b.id));

  const report = {
    generatedAt: new Date().toISOString(),
    mode,
    corpusSize: allItems.length,
    scannedItems: targetItems.length,
    summary,
    candidates,
  };

  fs.mkdirSync(path.dirname(reportJsonPath), { recursive: true });
  fs.writeFileSync(reportJsonPath, JSON.stringify(report, null, 2) + '\n', 'utf8');
  fs.writeFileSync(reportMdPath, buildMarkdownReport(report), 'utf8');

  console.log(
    `[dedup:${mode}] Scanned ${targetItems.length}/${allItems.length} items | ` +
    `exact=${summary.exactDuplicates}, near=${summary.nearDuplicates}, variation=${summary.validVariations}, ` +
    `pendingReview=${summary.pendingReview}, new=${summary.genuinelyNew}`
  );
  console.log(`Reports written: registry/reports/similarity-report.json & .md`);

  if (flags.failOnExact && summary.exactDuplicates > 0) {
    console.error(`FAIL: ${summary.exactDuplicates} exact duplicate(s) detected.`);
    process.exit(1);
  }
  return report;
}

if (require.main === module) {
  const flags = parseFlags(process.argv.slice(2));
  runDuplicateCheck(flags).catch((err) => {
    console.error(err);
    process.exit(1);
  });
}

module.exports = { runDuplicateCheck, parseFlags, buildMarkdownReport };
