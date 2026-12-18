const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const repoRoot = path.resolve(__dirname, '..');

function runSamplerCheck() {
  const script = `
    import fs from 'node:fs';
    import { partitionTemplatesByEra, sampleShowcaseRows } from './showcase/src/lib/showcaseSampler.ts';
    const catalog = JSON.parse(fs.readFileSync('showcase/public/data/templates-catalog.json', 'utf8'));
    const buckets = partitionTemplatesByEra(catalog);
    const det = sampleShowcaseRows(catalog, { perRow: 6, randomize: false });
    const randA = sampleShowcaseRows(catalog, { perRow: 6, randomize: true });
    const randB = sampleShowcaseRows(catalog, { perRow: 6, randomize: true });
    const no3d = sampleShowcaseRows(catalog, { perRow: 6, randomize: true, exclude3d: true });
    console.log(JSON.stringify({
      counts: {
        latest: buckets.latest.length,
        mid: buckets['mid-journey'].length,
        classic: buckets.classic.length,
      },
      detRows: det.map(r => ({ era: r.era, ids: r.templates.map(t => t.id), dates: r.templates.map(t => t.registeredAt) })),
      randAIds: randA.flatMap(r => r.templates.map(t => t.id)),
      randBIds: randB.flatMap(r => r.templates.map(t => t.id)),
      no3dHas3d: no3d.flatMap(r => r.templates).some(t => (t.tags || []).includes('3d-webgl')),
    }));
  `;
  const stdout = execFileSync(
    process.execPath,
    ['--experimental-strip-types', '--input-type=module', '-e', script],
    { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
  );
  return JSON.parse(stdout.trim());
}

describe('Homepage Showcase Era Sampler', () => {
  it('partitions 917 templates across latest, mid-journey, and classic eras without duplicate IDs', () => {
    const res = runSamplerCheck();
    assert.ok(res.counts.latest > 100, 'Expected substantial latest cohort');
    assert.ok(res.counts.mid > 30, 'Expected mid-journey cohort');
    assert.ok(res.counts.classic > 100, 'Expected classic archive cohort');

    assert.equal(res.detRows.length, 3);
    const allDetIds = res.detRows.flatMap((r) => r.ids);
    assert.equal(allDetIds.length, 18);
    assert.equal(new Set(allDetIds).size, 18, 'All 18 tiles must be unique');

    // Verify chronological alignment per row
    for (const d of res.detRows[0].dates) assert.ok(d >= '2026-12-10');
    for (const d of res.detRows[1].dates) assert.ok(d >= '2026-12-01' && d < '2026-12-10');
    for (const d of res.detRows[2].dates) assert.ok(!d || d < '2026-12-01');

    // Verify randomization produces distinct draws
    assert.notDeepEqual(res.randAIds, res.randBIds);
    assert.equal(res.no3dHas3d, false, 'exclude3d must filter out 3d-webgl templates');
  });
});
