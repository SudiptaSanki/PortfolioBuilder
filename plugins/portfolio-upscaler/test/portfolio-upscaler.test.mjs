import { describe, it } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const pluginRoot = path.resolve(HERE, '..');
const repoRoot = path.resolve(pluginRoot, '..', '..');

describe('portfolio-upscaler plugin', () => {
  it('ships valid manifests and adapter JSON files', () => {
    for (const rel of ['plugin.json', 'adapters/mcp.json', 'adapters/claude-plugin.json']) {
      const parsed = JSON.parse(fs.readFileSync(path.join(pluginRoot, rel), 'utf8'));
      assert.ok(parsed.mcpServers['portfolio-builder'], `${rel} missing portfolio-builder MCP`);
      assert.ok(parsed.mcpServers.unslopme, `${rel} missing unslopme MCP`);
    }
    const cursor = fs.readFileSync(path.join(pluginRoot, 'adapters/cursor.mdc'), 'utf8');
    assert.ok(cursor.startsWith('---'));
    assert.ok(fs.existsSync(path.join(pluginRoot, 'SKILL.md')));
    assert.ok(fs.existsSync(path.join(pluginRoot, 'rules/AGENTS.md')));
  });

  it('audits a sample page and returns design skill, hero, templates, and packs', async () => {
    const mod = await import(pathToFileURL(path.join(pluginRoot, 'bin/upscale.js')).href);
    const sample = path.join(repoRoot, 'plugins/unslopme/packages/core/test/fixtures/clean-page.html');
    const report = await mod.runUpscale({
      target: sample,
      brief: 'industrial darkroom photographer',
      limit: 4,
    });
    assert.equal(report.plugin, 'portfolio-upscaler');
    assert.ok(typeof report.audit.score === 'number');
    assert.equal(report.recommendedDesignSkill.id, 'cinematic-darkroom');
    assert.ok(report.referenceTemplates.length > 0);
    assert.ok(report.recommendedPacks.length > 0);
    assert.ok(report.catalog.templateCount >= 950);
    assert.ok(report.catalog.packCount >= 12);
    for (const bad of ['game-developer-deep', 'novelist-warm', '8-biome-3d-explorer', '3d-hologram-dev']) {
      assert.ok(!report.referenceTemplates.some((t) => t.id === bad), `Excluded template leaked: ${bad}`);
    }
  });
});
