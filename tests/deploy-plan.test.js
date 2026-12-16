const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');

const {
  SUPPORTED_PROVIDERS,
  OUT_DIRS,
  eligibleShards,
  planManual,
  planFromChanges,
} = require('../scripts/plan-shard-deploys');

const FIXTURE_SHARDS = [
  {
    id: 'vercel-a',
    provider: 'vercel',
    status: 'active',
    deploy: { method: 'github-actions', environment: 'vercel-a' },
  },
  {
    id: 'vercel-b',
    provider: 'vercel',
    status: 'active',
    deploy: { method: 'github-actions', environment: 'vercel-b' },
  },
  {
    id: 'netlify-main',
    provider: 'netlify',
    status: 'active',
    deploy: { method: 'github-actions', environment: 'netlify-main' },
  },
  {
    id: 'firebase-x',
    provider: 'firebase',
    status: 'active',
    deploy: { method: 'github-actions', environment: 'firebase-x' },
  },
  {
    id: 'cf-pool',
    provider: 'cloudflare-pages',
    status: 'active',
    deploy: { method: 'github-actions', environment: 'cf-pool' },
  },
  {
    id: 'github-pages-01',
    provider: 'github-pages',
    status: 'active',
    deploy: { method: 'github-pages-workflow' },
  },
  {
    id: 'cloudflare-edge-01',
    provider: 'cloudflare-workers',
    status: 'active',
  },
  {
    id: 'contributor-external',
    provider: 'external',
    status: 'active',
    deploy: { method: 'contributor' },
  },
];

describe('plan-shard-deploys', () => {
  it('selects only the touched vercel shard for a template change', () => {
    const plan = planFromChanges({
      changedFiles: ['templates/static/nextjs/business/nextjs-developer/app-two/page.tsx'],
      shards: FIXTURE_SHARDS,
      getTemplateShards: (dir) => {
        assert.equal(dir, 'templates/static/nextjs/business/nextjs-developer/app-two');
        return ['vercel-b'];
      },
    });
    assert.equal(plan.mode, 'diff');
    assert.equal(plan.shards.length, 1);
    assert.equal(plan.shards[0].shard, 'vercel-b');
    assert.equal(plan.shards[0].provider, 'vercel');
    assert.equal(plan.shards[0].outDir, OUT_DIRS.vercel);
  });

  it('selects nothing for docs-only changes', () => {
    const plan = planFromChanges({
      changedFiles: ['README.md', 'docs/architecture/SHARD-DEPLOY-PIPELINE.md', 'showcase/src/app/page.tsx'],
      shards: FIXTURE_SHARDS,
      getTemplateShards: () => ['vercel-a'],
    });
    assert.deepEqual(plan.shards, []);
  });

  it('selects all eligible shards on deployments/shards.json change and excludes non-actions shards', () => {
    const plan = planFromChanges({
      changedFiles: ['deployments/shards.json'],
      shards: FIXTURE_SHARDS,
    });
    const ids = plan.shards.map((s) => s.shard);
    assert.deepEqual(ids, ['cf-pool', 'firebase-x', 'netlify-main', 'vercel-a', 'vercel-b']);
    assert.ok(!ids.includes('github-pages-01'));
    assert.ok(!ids.includes('cloudflare-edge-01'));
    assert.ok(!ids.includes('contributor-external'));
  });

  it('selects provider shards for vercel.json and netlify.toml independently', () => {
    const vercelPlan = planFromChanges({
      changedFiles: ['vercel.json'],
      shards: FIXTURE_SHARDS,
    });
    assert.deepEqual(
      vercelPlan.shards.map((s) => s.shard),
      ['vercel-a', 'vercel-b']
    );

    const netlifyPlan = planFromChanges({
      changedFiles: ['netlify.toml'],
      shards: FIXTURE_SHARDS,
    });
    assert.deepEqual(
      netlifyPlan.shards.map((s) => s.shard),
      ['netlify-main']
    );
  });

  it('selects both old and new shards when a template moves between shards', () => {
    const plan = planFromChanges({
      changedFiles: ['templates/static/react/technical/frontend-developer/demo/template.json'],
      shards: FIXTURE_SHARDS,
      getTemplateShards: () => ['netlify-main', 'cf-pool'],
    });
    assert.deepEqual(
      plan.shards.map((s) => s.shard),
      ['cf-pool', 'netlify-main']
    );
  });

  it('supports manual all, single shard selection, and rejects unknown ids', () => {
    const allPlan = planManual({ shards: FIXTURE_SHARDS, selector: 'all' });
    assert.deepEqual(
      allPlan.shards.map((s) => s.shard),
      ['cf-pool', 'firebase-x', 'netlify-main', 'vercel-a', 'vercel-b']
    );

    const onePlan = planManual({ shards: FIXTURE_SHARDS, selector: 'firebase-x' });
    assert.equal(onePlan.shards.length, 1);
    assert.equal(onePlan.shards[0].shard, 'firebase-x');
    assert.equal(onePlan.shards[0].outDir, OUT_DIRS.firebase);

    assert.throws(
      () => planManual({ shards: FIXTURE_SHARDS, selector: 'github-pages-01' }),
      /Unknown or non-deployable shard/
    );
    assert.throws(
      () => planManual({ shards: FIXTURE_SHARDS, selector: 'nonexistent-shard' }),
      /Unknown or non-deployable shard/
    );
  });

  it('assigns expected outDir for every supported provider', () => {
    const allPlan = planManual({ shards: FIXTURE_SHARDS, selector: 'all' });
    for (const entry of allPlan.shards) {
      assert.ok(SUPPORTED_PROVIDERS.includes(entry.provider));
      assert.equal(entry.outDir, OUT_DIRS[entry.provider]);
    }
  });

  it('matches real deployments/shards.json eligible shards', () => {
    const shardsPath = path.resolve(__dirname, '..', 'deployments', 'shards.json');
    const doc = JSON.parse(fs.readFileSync(shardsPath, 'utf8'));
    const eligible = eligibleShards(doc.shards);
    assert.deepEqual(
      eligible.map((s) => s.id),
      ['cloudflare-static-01', 'firebase-static-01', 'netlify-static-01', 'vercel-runtime-01']
    );
    for (const shard of eligible) {
      assert.ok(shard.deploy && typeof shard.deploy.environment === 'string' && shard.deploy.environment.length > 0);
    }
  });
});
