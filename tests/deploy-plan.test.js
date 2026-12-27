const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

const {
  SUPPORTED_PROVIDERS,
  OUT_DIRS,
  eligibleShards,
  planManual,
  planFromChanges,
} = require('../scripts/plan-shard-deploys');
const {
  CANONICAL_SHOWCASE_URL,
  writeShardRootRedirect,
} = require('../scripts/stage-provider');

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

describe('shard zero-identity root redirect rulebook', () => {
  const repoRoot = path.resolve(__dirname, '..');

  it('enforces root redirect and X-Robots-Tag in firebase.json, vercel configs, and netlify.toml', () => {
    const firebaseCfg = JSON.parse(fs.readFileSync(path.join(repoRoot, 'firebase.json'), 'utf8'));
    const fbRedirects = firebaseCfg.hosting?.redirects || [];
    assert.ok(
      fbRedirects.some((r) => r.source === '/' && r.destination === CANONICAL_SHOWCASE_URL && r.type === 301),
      'firebase.json must 301-redirect / to canonical showcase'
    );
    assert.ok(
      fbRedirects.some((r) => r.source === '/index.html' && r.destination === CANONICAL_SHOWCASE_URL && r.type === 301),
      'firebase.json must 301-redirect /index.html to canonical showcase'
    );
    assert.ok(
      (firebaseCfg.hosting?.headers || []).some((h) =>
        (h.headers || []).some((hdr) => hdr.key === 'X-Robots-Tag' && hdr.value.includes('noindex'))
      ),
      'firebase.json must set X-Robots-Tag noindex'
    );

    for (const rel of ['vercel.json', 'deploy/vercel/vercel.json', 'deploy/vercel/prebuilt.vercel.json']) {
      const vc = JSON.parse(fs.readFileSync(path.join(repoRoot, rel), 'utf8'));
      const vcRedirects = vc.redirects || [];
      assert.ok(
        vcRedirects.some((r) => r.source === '/' && r.destination === CANONICAL_SHOWCASE_URL && r.permanent === true),
        `${rel} must permanently redirect / to canonical showcase`
      );
      assert.ok(
        vcRedirects.some((r) => r.source === '/index.html' && r.destination === CANONICAL_SHOWCASE_URL && r.permanent === true),
        `${rel} must permanently redirect /index.html to canonical showcase`
      );
      assert.ok(
        (vc.headers || []).some((h) =>
          (h.headers || []).some((hdr) => hdr.key === 'X-Robots-Tag' && hdr.value.includes('noindex'))
        ),
        `${rel} must set X-Robots-Tag noindex`
      );
    }

    const netlifyToml = fs.readFileSync(path.join(repoRoot, 'netlify.toml'), 'utf8');
    assert.ok(netlifyToml.includes('from = "/"') && netlifyToml.includes(`to = "${CANONICAL_SHOWCASE_URL}"`));
    assert.ok(netlifyToml.includes('status = 301') && netlifyToml.includes('force = true'));
    assert.ok(netlifyToml.includes('X-Robots-Tag = "noindex, nofollow"'));
  });

  it('emits zero-link silent root redirects and robots.txt for every staged shard provider', () => {
    const tmpBase = fs.mkdtempSync(path.join(os.tmpdir(), 'pb-shard-rulebook-'));
    try {
      for (const provider of ['firebase', 'vercel', 'netlify', 'cloudflare-pages', 'github-pages']) {
        const outDir = path.join(tmpBase, provider);
        fs.mkdirSync(outDir, { recursive: true });
        writeShardRootRedirect(outDir, provider);

        const robots = fs.readFileSync(path.join(outDir, 'robots.txt'), 'utf8');
        assert.ok(robots.includes('Disallow: /'), `${provider} must emit Disallow: / robots.txt`);

        if (provider === 'netlify' || provider === 'cloudflare-pages') {
          const redirs = fs.readFileSync(path.join(outDir, '_redirects'), 'utf8');
          assert.ok(redirs.includes(`/ ${CANONICAL_SHOWCASE_URL} 301`), `${provider} must emit root _redirects`);
          assert.ok(redirs.includes(`/index.html ${CANONICAL_SHOWCASE_URL} 301`), `${provider} must emit /index.html _redirects`);
        }

        const idxPath = path.join(outDir, 'index.html');
        if (provider === 'cloudflare-pages') {
          assert.equal(fs.existsSync(idxPath), false, 'cloudflare-pages omits root index.html so _redirects fires at edge');
        } else {
          const html = fs.readFileSync(idxPath, 'utf8');
          assert.ok(html.includes(CANONICAL_SHOWCASE_URL), `${provider} index.html must redirect to showcase`);
          assert.ok(html.includes('noindex, nofollow'), `${provider} index.html must include noindex`);
          assert.equal(/<a\b/i.test(html), false, `${provider} root redirect must contain zero <a> links`);
          assert.equal(/<ul\b|<input\b/i.test(html), false, `${provider} root redirect must contain zero listings or search inputs`);
        }
      }
    } finally {
      fs.rmSync(tmpBase, { recursive: true, force: true });
    }
  });
});
