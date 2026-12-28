/**
 * load-balancer.js
 * Deterministic weighted multi-provider load balancer for Portfolio Builder.
 *
 * Commands:
 *   node scripts/load-balancer.js report
 *   node scripts/load-balancer.js plan [--include-ready]
 *   node scripts/load-balancer.js assign <templateDir> [--apply] [--include-ready]
 *   node scripts/load-balancer.js rebalance [--apply] [--include-ready]
 *   node scripts/load-balancer.js snapshot
 */

const fs = require('fs');
const path = require('path');

const repoRoot = path.resolve(__dirname, '..');
const templatesRoot = path.join(repoRoot, 'templates');
const shardsPath = path.join(repoRoot, 'deployments', 'shards.json');
const policyPath = path.join(repoRoot, 'deployments', 'load-balancer.json');
const redirectsPath = path.join(repoRoot, 'deployments', 'redirects.json');
const snapshotOutPath = path.join(repoRoot, 'showcase', 'src', 'data', 'load-balancer-status.json');
const effectsShelfDir = path.join(repoRoot, 'showcase', 'public', 'effects-shelf');

function walkFiles(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git'].includes(entry.name)) continue;
      walkFiles(full, out);
    } else if (entry.isFile()) {
      out.push(full);
    }
  }
  return out;
}

function measureDir(dir) {
  const files = walkFiles(dir);
  let bytes = 0;
  for (const f of files) {
    try {
      bytes += fs.statSync(f).size;
    } catch {
      // Ignore unreadable entries
    }
  }
  return { files: files.length, bytes, mb: bytes / (1024 * 1024) };
}

function findTemplateMetas(dir, list = []) {
  if (!fs.existsSync(dir)) return list;
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (['node_modules', '.git', 'dist', 'out'].includes(entry.name)) continue;
      findTemplateMetas(full, list);
    } else if (entry.isFile() && entry.name === 'template.json') {
      list.push(full);
    }
  }
  return list;
}

function loadContext() {
  const shardsDoc = JSON.parse(fs.readFileSync(shardsPath, 'utf8'));
  const policy = JSON.parse(fs.readFileSync(policyPath, 'utf8'));
  const metaFiles = findTemplateMetas(templatesRoot);
  const templates = metaFiles.map((filePath) => {
    const data = JSON.parse(fs.readFileSync(filePath, 'utf8'));
    const dir = path.dirname(filePath);
    const stats = measureDir(dir);
    return { filePath, dir, data, stats };
  });
  return { shardsDoc, policy, templates };
}

function computeUtilization(usage, shard) {
  const softBytes = (shard.softMaxMB || 500) * 1024 * 1024;
  const softFiles = shard.softMaxFiles || 10000;
  const cap = shard.capacity || 1000;
  const byteRatio = usage.bytes / softBytes;
  const fileRatio = usage.files / softFiles;
  const countRatio = usage.templates / cap;
  const peakRatio = Math.max(byteRatio, fileRatio, countRatio);
  const weight = shard.weight || 0.25;
  return {
    byteRatio,
    fileRatio,
    countRatio,
    peakRatio,
    weightedScore: peakRatio / weight,
  };
}

function buildPreferredProviders(tpl, policy) {
  const { data, stats } = tpl;
  const framework = (data.framework || 'html').toLowerCase();
  const rendering = (data.rendering || 'static').toLowerCase();
  const tags = Array.isArray(data.tags) ? data.tags : [];

  // 1. Tag overrides (e.g. Firebase Auth/Firestore apps)
  for (const [tag, provider] of Object.entries(policy.tagOverrides || {})) {
    if (tags.includes(tag)) {
      return [provider, 'cloudflare-pages', 'github-pages'];
    }
  }

  // 2. Rendering overrides (SSR / Edge)
  if (rendering === 'ssr' || rendering === 'edge') {
    const renRules = (policy.renderingOverrides || {})[rendering] || {};
    return renRules[framework] || renRules.default || ['cloudflare-workers'];
  }

  // 3. Framework affinity
  const stackRule = (policy.stackAffinity || {})[framework];
  if (!stackRule) return ['github-pages'];

  if (framework === 'html') {
    const heavyThreshold = policy.sizeThresholdsMB?.heavyStatic ?? 1.0;
    const heavyTags = policy.heavyTags || [];
    const isHeavy = stats.mb >= heavyThreshold || heavyTags.some((ht) => tags.includes(ht));
    if (isHeavy) {
      return stackRule.heavyPreferredProviders || ['cloudflare-pages', 'github-pages'];
    }
    return stackRule.lightPreferredProviders || ['github-pages', 'cloudflare-pages'];
  }

  return [...(stackRule.preferredProviders || []), ...(stackRule.fallbackProviders || [])];
}

function chooseShard(tpl, shards, usageByShard, policy, includeReady, forceCore = false) {
  const { data } = tpl;
  const framework = (data.framework || 'html').toLowerCase();
  const rendering = (data.rendering || 'static').toLowerCase();

  // Keep contributor-hosted external nodes untouched unless explicitly adopting via `adopt`
  const isContributorOwned =
    data.deployment?.type === 'contributor-hosted' ||
    data.deployment?.managedBy === 'contributor' ||
    data.deployment?.shard === 'contributor-external';
  if (!forceCore && isContributorOwned) {
    return shards.find((s) => s.id === 'contributor-external') || null;
  }

  const eligibleStates = includeReady ? ['live', 'ready'] : ['live'];
  const preferredProviders = buildPreferredProviders(tpl, policy);
  const ceiling = policy.saturationCeiling ?? 0.85;

  for (const prov of preferredProviders) {
    const candidates = shards.filter(
      (s) =>
        s.provider === prov &&
        s.status === 'active' &&
        eligibleStates.includes(s.activationState || 'live') &&
        (!s.supportedRendering || s.supportedRendering.includes(rendering)) &&
        (!s.supportedStacks || s.supportedStacks.includes(framework))
    );
    if (candidates.length === 0) continue;

    // Pick lowest weighted utilization below ceiling; otherwise least loaded among candidates
    const scored = candidates
      .map((s) => {
        const u = usageByShard.get(s.id) || { templates: 0, bytes: 0, files: 0 };
        const projected = {
          templates: u.templates + 1,
          bytes: u.bytes + tpl.stats.bytes,
          files: u.files + tpl.stats.files,
        };
        return { shard: s, metrics: computeUtilization(projected, s) };
      })
      .sort((a, b) => a.metrics.weightedScore - b.metrics.weightedScore);

    const underCeiling = scored.find((x) => x.metrics.peakRatio <= ceiling);
    if (underCeiling) return underCeiling.shard;

    // If this is the last preferred provider, still select best available candidate
    if (prov === preferredProviders[preferredProviders.length - 1]) {
      return scored[0].shard;
    }
  }

  // Fallback to current shard if nothing matched
  return shards.find((s) => s.id === data.deployment?.shard) || shards[0];
}

function buildLiveUrl(shard, deployPath, framework) {
  const clean = deployPath.replace(/^\/+|\/+$/g, '');
  if (!shard.baseUrl) return '';
  if (shard.provider === 'vercel' && framework === 'nextjs') {
    return `${shard.baseUrl}/${clean}/`;
  }
  return `${shard.baseUrl}/${clean}/index.html`;
}

function computeCanonicalDeployPath(tpl) {
  const existing = (tpl.data.deployment?.path || '').replace(/^\/+|\/+$/g, '');
  if (existing) return existing;
  const rel = path.relative(templatesRoot, tpl.dir).replace(/\\/g, '/').split('/');
  // templates/<rendering>/<stack>/<category>/<role>/<slug>
  return rel.slice(2).join('/');
}

function summarizeCurrent(shards, templates) {
  const usage = new Map();
  for (const s of shards) {
    usage.set(s.id, { templates: 0, bytes: 0, files: 0 });
  }
  for (const tpl of templates) {
    const sid = tpl.data.deployment?.shard || 'github-pages-01';
    if (!usage.has(sid)) usage.set(sid, { templates: 0, bytes: 0, files: 0 });
    const u = usage.get(sid);
    u.templates += 1;
    u.bytes += tpl.stats.bytes;
    u.files += tpl.stats.files;
  }
  return usage;
}

function simulateAllocation(shards, templates, policy, includeReady) {
  const usage = new Map();
  for (const s of shards) {
    usage.set(s.id, { templates: 0, bytes: 0, files: 0 });
  }
  const assignments = [];
  // Assign largest templates first (First-Fit Decreasing bin packing for balanced disk usage)
  const ordered = [...templates].sort((a, b) => b.stats.bytes - a.stats.bytes);
  for (const tpl of ordered) {
    const targetShard = chooseShard(tpl, shards, usage, policy, includeReady);
    const u = usage.get(targetShard.id);
    u.templates += 1;
    u.bytes += tpl.stats.bytes;
    u.files += tpl.stats.files;
    assignments.push({ tpl, targetShard });
  }
  return { usage, assignments };
}

function printShardTable(title, shards, usage) {
  console.log(`\n=== ${title} ===`);
  console.log(
    `${'Shard ID'.padEnd(23)} ${'State'.padEnd(7)} ${'Count'.padStart(6)} ${'Size MB'.padStart(9)} ${'Soft MB'.padStart(8)} ${'Files'.padStart(7)} ${'Load %'.padStart(8)}  Base URL`
  );
  console.log('-'.repeat(110));
  for (const s of shards) {
    if (s.id === 'contributor-external') continue;
    const u = usage.get(s.id) || { templates: 0, bytes: 0, files: 0 };
    const m = computeUtilization(u, s);
    console.log(
      `${s.id.padEnd(23)} ${(s.activationState || 'live').padEnd(7)} ${String(u.templates).padStart(6)} ${(u.bytes / (1024 * 1024)).toFixed(1).padStart(9)} ${String(s.softMaxMB || '-').padStart(8)} ${String(u.files).padStart(7)} ${(m.peakRatio * 100).toFixed(1).padStart(7)}%  ${s.baseUrl}`
    );
  }
}

function writeSnapshot(shardsDoc, policy, templates) {
  const shards = shardsDoc.shards;
  const currentUsage = summarizeCurrent(shards, templates);
  const projected = simulateAllocation(shards, templates, policy, true);
  const compStats = measureDir(effectsShelfDir);

  const shardRows = shards
    .filter((s) => s.id !== 'contributor-external')
    .map((s) => {
      const cur = currentUsage.get(s.id) || { templates: 0, bytes: 0, files: 0 };
      const proj = projected.usage.get(s.id) || { templates: 0, bytes: 0, files: 0 };
      const curUtil = computeUtilization(cur, s);
      const projUtil = computeUtilization(proj, s);
      return {
        id: s.id,
        name: s.name,
        provider: s.provider,
        baseUrl: s.baseUrl,
        activationState: s.activationState || 'live',
        deployDir: s.deployDir || '',
        weight: s.weight || 0.25,
        monthlyBandwidthGB: s.monthlyBandwidthGB ?? 100,
        softMaxMB: s.softMaxMB || 500,
        capacity: s.capacity || 1000,
        supportedStacks: s.supportedStacks || [],
        supportedRendering: s.supportedRendering || ['static'],
        current: {
          templates: cur.templates,
          sizeMB: Number((cur.bytes / (1024 * 1024)).toFixed(2)),
          files: cur.files,
          utilizationPct: Number((curUtil.peakRatio * 100).toFixed(1)),
        },
        balancedProjection: {
          templates: proj.templates,
          sizeMB: Number((proj.bytes / (1024 * 1024)).toFixed(2)),
          files: proj.files,
          utilizationPct: Number((projUtil.peakRatio * 100).toFixed(1)),
        },
      };
    });

  const registeredIds = new Set(shards.filter((s) => s.id !== 'contributor-external').map((s) => s.id));
  let unassignedExternalCount = 0;
  let unassignedExternalBytes = 0;
  for (const [sid, u] of currentUsage.entries()) {
    if (!registeredIds.has(sid)) {
      unassignedExternalCount += u.templates;
      unassignedExternalBytes += u.bytes;
    }
  }

  const payload = {
    generatedAt: new Date().toISOString(),
    totalTemplates: templates.length,
    totalTemplatesMB: Number(
      (templates.reduce((sum, t) => sum + t.stats.bytes, 0) / (1024 * 1024)).toFixed(2)
    ),
    unassignedExternalCount,
    unassignedExternalMB: Number((unassignedExternalBytes / (1024 * 1024)).toFixed(2)),
    components: {
      host: policy.componentsPolicy?.currentHost || 'cloudflare-showcase',
      path: policy.componentsPolicy?.currentPath || 'showcase/public/effects-shelf',
      publicUrl: policy.componentsPolicy?.publicUrl || '',
      sizeMB: Number(compStats.mb.toFixed(2)),
      files: compStats.files,
      overflowThresholdMB: policy.componentsPolicy?.overflowThresholdMB ?? 15,
    },
    shards: shardRows,
  };

  fs.mkdirSync(path.dirname(snapshotOutPath), { recursive: true });
  fs.writeFileSync(snapshotOutPath, JSON.stringify(payload, null, 2) + '\n', 'utf8');
  return payload;
}

function main() {
  const args = process.argv.slice(2);
  const cmd = args[0] || 'report';
  const includeReady = args.includes('--include-ready');
  const apply = args.includes('--apply');

  const { shardsDoc, policy, templates } = loadContext();
  const shards = shardsDoc.shards;

  if (cmd === 'report') {
    const currentUsage = summarizeCurrent(shards, templates);
    const compStats = measureDir(effectsShelfDir);
    printShardTable('Current Live Shard Utilization', shards, currentUsage);
    console.log(
      `\nComponents Workbench (${policy.componentsPolicy?.currentHost}): ${compStats.mb.toFixed(2)} MB (${compStats.files} files) — split threshold ${policy.componentsPolicy?.overflowThresholdMB} MB`
    );

    const projected = simulateAllocation(shards, templates, policy, true);
    printShardTable(
      'Projected Optimal Balance (When Cloudflare Static + Firebase Shards Are Activated)',
      shards,
      projected.usage
    );
    return;
  }

  if (cmd === 'snapshot') {
    const snap = writeSnapshot(shardsDoc, policy, templates);
    console.log(
      `Wrote load-balancer snapshot (${snap.totalTemplates} templates, ${snap.totalTemplatesMB} MB, ${snap.shards.length} shards) -> ${path.relative(repoRoot, snapshotOutPath)}`
    );
    return;
  }

  if (cmd === 'plan' || cmd === 'rebalance') {
    const { usage, assignments } = simulateAllocation(shards, templates, policy, includeReady);
    const moves = assignments.filter(
      ({ tpl, targetShard }) =>
        tpl.data.deployment?.shard !== targetShard.id ||
        tpl.data.deployment?.provider !== targetShard.provider
    );

    printShardTable(
      includeReady ? 'Rebalance Plan (Live + Ready Shards)' : 'Rebalance Plan (Live Shards Only)',
      shards,
      usage
    );
    console.log(`\nTemplates scheduled to move: ${moves.length}`);
    for (const m of moves.slice(0, 15)) {
      console.log(
        `  ${m.tpl.data.id.padEnd(38)} (${m.tpl.stats.mb.toFixed(2)} MB) : ${m.tpl.data.deployment?.shard} -> ${m.targetShard.id}`
      );
    }
    if (moves.length > 15) console.log(`  ... and ${moves.length - 15} more.`);

    if (cmd === 'rebalance' && apply) {
      const redirectsDoc = fs.existsSync(redirectsPath)
        ? JSON.parse(fs.readFileSync(redirectsPath, 'utf8'))
        : { version: '1.0.0', redirects: {} };
      if (!redirectsDoc.externalRedirects) redirectsDoc.externalRedirects = {};

      for (const { tpl, targetShard } of moves) {
        const oldProvider = tpl.data.deployment?.provider;
        const deployPath = computeCanonicalDeployPath(tpl);
        const newLiveUrl = buildLiveUrl(targetShard, deployPath, tpl.data.framework);

        // Preserve old GitHub Pages URL via external redirect stub when migrating off GitHub Pages
        if (oldProvider === 'github-pages' && targetShard.provider !== 'github-pages') {
          redirectsDoc.externalRedirects[deployPath] = newLiveUrl;
        }

        tpl.data.deployment = {
          ...(tpl.data.deployment || {}),
          provider: targetShard.provider,
          type: targetShard.type,
          shard: targetShard.id,
          managedBy: 'core',
          baseUrl: targetShard.baseUrl,
          path: deployPath,
          liveUrl: newLiveUrl,
          status: 'active',
        };
        fs.writeFileSync(tpl.filePath, JSON.stringify(tpl.data, null, 2) + '\n', 'utf8');
      }

      // Sync shards.json currentTemplates
      for (const s of shardsDoc.shards) {
        s.currentTemplates = usage.get(s.id)?.templates || 0;
      }
      fs.writeFileSync(shardsPath, JSON.stringify(shardsDoc, null, 2) + '\n', 'utf8');
      fs.writeFileSync(redirectsPath, JSON.stringify(redirectsDoc, null, 2) + '\n', 'utf8');
      writeSnapshot(shardsDoc, policy, templates);
      console.log(`\nApplied rebalance: moved ${moves.length} templates and updated shards.json + redirects.json.`);
    } else if (cmd === 'rebalance') {
      console.log('\nDry run complete. Pass --apply to write changes to template.json and shards.json.');
    }
    return;
  }

  if (cmd === 'assign') {
    const targetArg = args.find((a, i) => i > 0 && !a.startsWith('--'));
    if (!targetArg) {
      console.error('Usage: node scripts/load-balancer.js assign <templateDir> [--apply] [--include-ready]');
      process.exit(1);
    }
    const targetDir = path.resolve(repoRoot, targetArg);
    const metaFile = path.join(targetDir, 'template.json');
    if (!fs.existsSync(metaFile)) {
      console.error(`template.json not found at ${metaFile}`);
      process.exit(1);
    }
    const currentUsage = summarizeCurrent(shards, templates);
    const tpl = {
      filePath: metaFile,
      dir: targetDir,
      data: JSON.parse(fs.readFileSync(metaFile, 'utf8')),
      stats: measureDir(targetDir),
    };
    const chosen = chooseShard(tpl, shards, currentUsage, policy, includeReady);
    const deployPath = computeCanonicalDeployPath(tpl);
    const liveUrl = buildLiveUrl(chosen, deployPath, tpl.data.framework);
    console.log(`Assigned '${tpl.data.id}' (${tpl.stats.mb.toFixed(2)} MB, ${tpl.data.framework}/${tpl.data.rendering}):`);
    console.log(`  provider: ${chosen.provider}`);
    console.log(`  shard:    ${chosen.id}`);
    console.log(`  liveUrl:  ${liveUrl}`);

    if (apply) {
      tpl.data.deployment = {
        ...(tpl.data.deployment || {}),
        provider: chosen.provider,
        type: chosen.type,
        shard: chosen.id,
        managedBy: 'core',
        baseUrl: chosen.baseUrl,
        path: deployPath,
        liveUrl,
        status: 'active',
      };
      fs.writeFileSync(metaFile, JSON.stringify(tpl.data, null, 2) + '\n', 'utf8');
      console.log('Updated template.json.');
    }
    return;
  }

  if (cmd === 'adopt') {
    const targetArg = args.find((a, i) => i > 0 && !a.startsWith('--'));
    if (!targetArg) {
      console.error('Usage: node scripts/load-balancer.js adopt <templateDir> [--apply] [--include-ready]');
      process.exit(1);
    }
    const targetDir = path.resolve(repoRoot, targetArg);
    const metaFile = path.join(targetDir, 'template.json');
    if (!fs.existsSync(metaFile)) {
      console.error(`template.json not found at ${metaFile}`);
      process.exit(1);
    }
    const currentUsage = summarizeCurrent(shards, templates);
    const tpl = {
      filePath: metaFile,
      dir: targetDir,
      data: JSON.parse(fs.readFileSync(metaFile, 'utf8')),
      stats: measureDir(targetDir),
    };
    const chosen = chooseShard(tpl, shards, currentUsage, policy, includeReady, true);
    const deployPath = computeCanonicalDeployPath(tpl);
    const liveUrl = buildLiveUrl(chosen, deployPath, tpl.data.framework);
    const oldUrl = tpl.data.deployment?.liveUrl || '';
    console.log(`Adopting community template '${tpl.data.id}' (${tpl.stats.mb.toFixed(2)} MB) onto core shard:`);
    console.log(`  previous liveUrl: ${oldUrl}`);
    console.log(`  target shard:     ${chosen.id} (${chosen.provider})`);
    console.log(`  new liveUrl:      ${liveUrl}`);
    console.log(`  contributor kept: ${tpl.data.contributor?.name || 'Community'} (@${tpl.data.contributor?.github || 'unknown'})`);

    if (apply) {
      tpl.data.deployment = {
        ...(tpl.data.deployment || {}),
        provider: chosen.provider,
        type: chosen.type,
        shard: chosen.id,
        managedBy: 'core',
        adoptedFrom: oldUrl || undefined,
        baseUrl: chosen.baseUrl,
        path: deployPath,
        liveUrl,
        embeddable: true,
        status: 'active',
      };
      fs.writeFileSync(metaFile, JSON.stringify(tpl.data, null, 2) + '\n', 'utf8');
      console.log('Adopted template into core hosting while preserving original contributor credit.');
    } else {
      console.log('Dry run complete. Pass --apply to adopt into core hosting.');
    }
    return;
  }

  console.error(`Unknown command: ${cmd}`);
  process.exit(1);
}

main();
