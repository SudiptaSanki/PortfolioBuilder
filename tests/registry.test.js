const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const { buildRegistry } = require('../scripts/build-registry');

const repoRoot = path.resolve(__dirname, '..');

describe('Centralized Registry & Auto-Discovery', () => {
  it('verifies centralized registry has zero drift against live source files', () => {
    const res = buildRegistry({ checkOnly: true, quiet: true });
    assert.equal(res.ok, true, `Registry drift detected: ${(res.drift || []).join('; ')}`);
    assert.ok(res.checksum && res.checksum.length === 16, 'Expected 16-char deterministic checksum');
  });

  it('publishes complete templates, component packs, and tools in registry/manifest.json', () => {
    const manifestPath = path.join(repoRoot, 'registry', 'manifest.json');
    assert.equal(fs.existsSync(manifestPath), true, 'registry/manifest.json must exist');

    const manifest = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
    assert.ok(manifest.counts.templates >= 917, `Expected >= 917 templates, got ${manifest.counts.templates}`);
    assert.ok(manifest.counts.componentPacks >= 8, `Expected >= 8 packs, got ${manifest.counts.componentPacks}`);
    assert.ok(manifest.counts.studioTools >= 7, `Expected >= 7 tools, got ${manifest.counts.studioTools}`);
    assert.equal(manifest.templates.length, manifest.counts.templates);
    assert.equal(manifest.componentPacks.length, manifest.counts.componentPacks);
    assert.equal(manifest.tools.length, manifest.counts.studioTools);

    // Check backward compatibility of template identifiers, dates, and paths
    const ids = new Set();
    for (const t of manifest.templates) {
      assert.ok(t.id && typeof t.id === 'string', 'Every template must have a string id');
      assert.equal(ids.has(t.id), false, `Duplicate template id detected: ${t.id}`);
      ids.add(t.id);
      assert.match(t.registeredAt, /^\d{4}-\d{2}-\d{2}$/, `Invalid registeredAt on ${t.id}`);
      assert.ok(t.provider && typeof t.provider === 'string', `Missing provider on ${t.id}`);
    }

    const compiled = JSON.parse(fs.readFileSync(path.join(repoRoot, 'showcase', 'src', 'data', 'templates.json'), 'utf8'));
    assert.equal(compiled.length, manifest.counts.templates);
    for (const t of compiled) {
      assert.ok(t.deployment?.liveUrl?.startsWith('https://'), `Missing liveUrl on ${t.id}`);
    }
  });

  it('validates all discovered component packs and browser tools cleanly', () => {
    const out = execFileSync(process.execPath, [path.join(repoRoot, 'scripts', 'validate-components.js')], {
      cwd: repoRoot,
      encoding: 'utf8',
    });
    assert.match(out, /passed/i);
  });
});
