/**
 * plan-shard-deploys.js
 * Determines which GitHub-Actions-managed template hosting shards should deploy
 * based on changed files between Git commits or an explicit manual shard selector.
 *
 * Usage:
 *   node scripts/plan-shard-deploys.js --base <sha> --head <sha>
 *   node scripts/plan-shard-deploys.js --shard <shardId|all>
 */

const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const repoRoot = path.resolve(__dirname, '..');
const defaultShardsPath = path.join(repoRoot, 'deployments', 'shards.json');

const SUPPORTED_PROVIDERS = ['vercel', 'netlify', 'firebase', 'cloudflare-pages'];

const OUT_DIRS = {
  vercel: '_vercel_deploy/public',
  netlify: '_netlify_out',
  firebase: '_firebase_out',
  'cloudflare-pages': '_cf_out',
};

const GLOBAL_FILES = new Set([
  'deployments/shards.json',
  'scripts/stage-provider.js',
  'scripts/plan-shard-deploys.js',
  '.github/workflows/deploy-shards.yml',
]);

const SHARD_ID_RE = /^[a-z0-9-]+$/;
const ENV_NAME_RE = /^[A-Za-z0-9._-]+$/;

function isEligibleShard(shard) {
  if (!shard || typeof shard !== 'object') return false;
  if (!shard.deploy || shard.deploy.method !== 'github-actions') return false;
  if (shard.status && shard.status !== 'active') return false;
  if (!SUPPORTED_PROVIDERS.includes(shard.provider)) return false;
  if (typeof shard.id !== 'string' || !SHARD_ID_RE.test(shard.id)) return false;
  if (typeof shard.deploy.environment !== 'string' || !ENV_NAME_RE.test(shard.deploy.environment)) {
    return false;
  }
  return true;
}

function eligibleShards(shards) {
  return (Array.isArray(shards) ? shards : [])
    .filter(isEligibleShard)
    .slice()
    .sort((a, b) => a.id.localeCompare(b.id));
}

function toPlanEntry(shard, reasons) {
  return {
    shard: shard.id,
    provider: shard.provider,
    environment: shard.deploy.environment,
    outDir: OUT_DIRS[shard.provider],
    reasons: Array.from(reasons),
  };
}

function planManual({ shards, selector }) {
  const eligible = eligibleShards(shards);
  const cleanSelector = (selector || '').trim();

  if (cleanSelector === 'all') {
    return {
      mode: 'manual',
      shards: eligible.map((s) => toPlanEntry(s, ['manual all'])),
    };
  }

  const target = eligible.find((s) => s.id === cleanSelector);
  if (!target) {
    const validIds = eligible.map((s) => s.id).join(', ') || 'none';
    throw new Error(`Unknown or non-deployable shard '${cleanSelector}'. Valid shard ids: ${validIds}`);
  }

  return {
    mode: 'manual',
    shards: [toPlanEntry(target, ['manual selection'])],
  };
}

function planFromChanges({ changedFiles, shards, getTemplateShards }) {
  const eligible = eligibleShards(shards);
  const byId = new Map(eligible.map((s) => [s.id, s]));
  const byProvider = new Map();
  for (const shard of eligible) {
    if (!byProvider.has(shard.provider)) byProvider.set(shard.provider, []);
    byProvider.get(shard.provider).push(shard);
  }

  const selectedReasons = new Map();
  const addShard = (shard, reason) => {
    if (!shard) return;
    if (!selectedReasons.has(shard.id)) {
      selectedReasons.set(shard.id, { shard, reasons: new Set() });
    }
    selectedReasons.get(shard.id).reasons.add(reason);
  };

  const addProviderShards = (provider, reason) => {
    for (const shard of byProvider.get(provider) || []) {
      addShard(shard, reason);
    }
  };

  const addAllEligible = (reason) => {
    for (const shard of eligible) {
      addShard(shard, reason);
    }
  };

  const inspectedTemplateDirs = new Map();
  const resolveTemplateShards = typeof getTemplateShards === 'function' ? getTemplateShards : () => [];

  for (const rawFile of changedFiles || []) {
    const file = String(rawFile || '').trim().replace(/\\/g, '/').replace(/^\.\//, '');
    if (!file) continue;

    if (GLOBAL_FILES.has(file)) {
      addAllEligible(file);
      continue;
    }

    if (file === 'vercel.json' || file.startsWith('deploy/vercel/')) {
      addProviderShards('vercel', file);
      continue;
    }

    if (file === 'netlify.toml' || file.startsWith('deploy/netlify/')) {
      addProviderShards('netlify', file);
      continue;
    }

    if (file === 'firebase.json' || file.startsWith('deploy/firebase/')) {
      addProviderShards('firebase', file);
      continue;
    }

    if (file.startsWith('deploy/cloudflare-pages/')) {
      addProviderShards('cloudflare-pages', file);
      continue;
    }

    if (file.startsWith('templates/')) {
      const parts = file.split('/');
      if (parts.length >= 7) {
        const templateDir = parts.slice(0, 6).join('/');
        if (!inspectedTemplateDirs.has(templateDir)) {
          inspectedTemplateDirs.set(templateDir, resolveTemplateShards(templateDir) || []);
        }
        for (const shardId of inspectedTemplateDirs.get(templateDir)) {
          const shard = byId.get(shardId);
          if (shard) {
            addShard(shard, templateDir);
          }
        }
      }
    }
  }

  const planned = Array.from(selectedReasons.values())
    .map(({ shard, reasons }) => toPlanEntry(shard, reasons))
    .sort((a, b) => a.shard.localeCompare(b.shard));

  return {
    mode: 'diff',
    shards: planned,
  };
}

function collectShardIdsFromMeta(rawJson, allShards) {
  const results = [];
  if (!rawJson) return results;
  try {
    const data = JSON.parse(rawJson);
    const dep = data.deployment || {};
    if (
      dep.managedBy === 'contributor' ||
      dep.type === 'contributor-hosted' ||
      dep.type === 'external' ||
      dep.shard === 'contributor-external'
    ) {
      return results;
    }
    if (dep.shard) {
      results.push(dep.shard);
    } else if (dep.provider) {
      const firstMatch = allShards.find((s) => s.provider === dep.provider);
      if (firstMatch) results.push(firstMatch.id);
    }
  } catch {
    // Ignore unreadable or partial template metadata
  }
  return results;
}

function makeTemplateShardResolver(baseRef, allShards) {
  return (templateDir) => {
    const ids = new Set();

    const wtMetaPath = path.join(repoRoot, templateDir, 'template.json');
    if (fs.existsSync(wtMetaPath)) {
      for (const id of collectShardIdsFromMeta(fs.readFileSync(wtMetaPath, 'utf8'), allShards)) {
        ids.add(id);
      }
    }

    if (baseRef) {
      try {
        const baseMeta = execFileSync('git', ['show', `${baseRef}:${templateDir}/template.json`], {
          cwd: repoRoot,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'ignore'],
        });
        for (const id of collectShardIdsFromMeta(baseMeta, allShards)) {
          ids.add(id);
        }
      } catch {
        // Template did not exist on baseRef
      }
    }

    return Array.from(ids);
  };
}

function parseCliArgs(argv) {
  let shard = '';
  let base = 'HEAD~1';
  let head = 'HEAD';
  let shardsFile = defaultShardsPath;

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--shard') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) throw new Error('Missing value for --shard');
      shard = next.trim();
      i++;
    } else if (arg.startsWith('--shard=')) {
      shard = arg.slice('--shard='.length).trim();
    } else if (arg === '--base') {
      const next = argv[i + 1];
      if (next === undefined || next.startsWith('--')) throw new Error('Missing value for --base');
      base = next.trim();
      i++;
    } else if (arg.startsWith('--base=')) {
      base = arg.slice('--base='.length).trim();
    } else if (arg === '--head') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) throw new Error('Missing value for --head');
      head = next.trim();
      i++;
    } else if (arg.startsWith('--head=')) {
      head = arg.slice('--head='.length).trim();
    } else if (arg === '--shards') {
      const next = argv[i + 1];
      if (!next || next.startsWith('--')) throw new Error('Missing value for --shards');
      shardsFile = path.resolve(process.cwd(), next.trim());
      i++;
    } else {
      throw new Error(`Unknown option: ${arg}`);
    }
  }

  return { shard, base, head, shardsFile };
}

function writeGitHubOutputs(plan) {
  const outputPath = process.env.GITHUB_OUTPUT;
  if (outputPath) {
    const include = plan.shards.map(({ shard, provider, environment, outDir }) => ({
      shard,
      provider,
      environment,
      outDir,
    }));
    const lines = [
      `matrix=${JSON.stringify({ include })}`,
      `count=${plan.shards.length}`,
      '',
    ].join('\n');
    fs.appendFileSync(outputPath, lines, 'utf8');
  }

  const summaryPath = process.env.GITHUB_STEP_SUMMARY;
  if (summaryPath) {
    const rows = [
      '### Shard Deploy Plan',
      '',
      '| Shard | Provider | Environment | Trigger Reason |',
      '| --- | --- | --- | --- |',
    ];
    if (plan.shards.length === 0) {
      rows.push('| None | - | - | No shard files changed |');
    } else {
      for (const item of plan.shards) {
        rows.push(
          `| \`${item.shard}\` | \`${item.provider}\` | \`${item.environment}\` | ${item.reasons.join(', ')} |`
        );
      }
    }
    rows.push('');
    fs.appendFileSync(summaryPath, `${rows.join('\n')}\n`, 'utf8');
  }
}

function main() {
  let opts;
  try {
    opts = parseCliArgs(process.argv.slice(2));
  } catch (err) {
    console.error(err.message);
    process.exit(1);
  }

  const shardsDoc = JSON.parse(fs.readFileSync(opts.shardsFile, 'utf8'));
  const allShards = Array.isArray(shardsDoc.shards) ? shardsDoc.shards : [];
  const eligible = eligibleShards(allShards);

  let plan;
  if (opts.shard && opts.shard !== 'auto') {
    try {
      plan = planManual({ shards: allShards, selector: opts.shard });
    } catch (err) {
      console.error(err.message);
      process.exit(1);
    }
  } else {
    const isZeroBase = !opts.base || /^0+$/.test(opts.base);
    let diffFiles = null;

    if (!isZeroBase) {
      try {
        const diffOut = execFileSync('git', ['diff', '--name-only', opts.base, opts.head], {
          cwd: repoRoot,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'pipe'],
        });
        diffFiles = diffOut
          .split(/\r?\n/)
          .map((line) => line.trim())
          .filter(Boolean);
      } catch {
        diffFiles = null;
      }
    }

    if (diffFiles === null) {
      plan = {
        mode: 'fallback',
        shards: eligible.map((s) => toPlanEntry(s, ['diff unavailable'])),
      };
    } else {
      plan = planFromChanges({
        changedFiles: diffFiles,
        shards: allShards,
        getTemplateShards: makeTemplateShardResolver(opts.base, allShards),
      });
    }
  }

  if (plan.shards.length === 0) {
    console.log('[deploy-plan] no shard changes');
  } else {
    for (const item of plan.shards) {
      console.log(
        `[deploy-plan] ${item.shard} (${item.provider}, env ${item.environment}) <- ${item.reasons.join(', ')}`
      );
    }
  }

  writeGitHubOutputs(plan);
}

if (require.main === module) {
  main();
}

module.exports = {
  SUPPORTED_PROVIDERS,
  OUT_DIRS,
  eligibleShards,
  planManual,
  planFromChanges,
};
