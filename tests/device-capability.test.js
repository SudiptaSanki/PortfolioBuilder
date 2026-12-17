const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const { execFileSync } = require('node:child_process');

const repoRoot = path.resolve(__dirname, '..');

function evalProfile(signalsList) {
  const script = `
    import { computePreviewProfile } from './showcase/src/lib/deviceCapability.ts';
    const inputs = ${JSON.stringify(signalsList)};
    console.log(JSON.stringify(inputs.map(s => computePreviewProfile(s))));
  `;
  const stdout = execFileSync(
    process.execPath,
    ['--experimental-strip-types', '--input-type=module', '-e', script],
    { cwd: repoRoot, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }
  );
  return JSON.parse(stdout.trim());
}

describe('Adaptive Device Preview Capability', () => {
  it('classifies eco, light, balanced, and high device profiles accurately', () => {
    const [ecoSaveData, eco2g, lightMobile, lightLowRam, balancedTablet, highDesktop, safariFallback] =
      evalProfile([
        { viewportWidth: 1440, hardwareConcurrency: 8, deviceMemory: 8, saveData: true },
        { viewportWidth: 1440, hardwareConcurrency: 8, deviceMemory: 8, effectiveType: '2g' },
        { viewportWidth: 390, hardwareConcurrency: 8, deviceMemory: 8, effectiveType: '4g' },
        { viewportWidth: 1440, hardwareConcurrency: 2, deviceMemory: 2, effectiveType: '4g' },
        { viewportWidth: 1024, hardwareConcurrency: 4, deviceMemory: 4, effectiveType: '4g' },
        { viewportWidth: 1440, hardwareConcurrency: 8, deviceMemory: 8, effectiveType: '4g' },
        { viewportWidth: 1440 },
      ]);

    assert.equal(ecoSaveData.tier, 'eco');
    assert.equal(ecoSaveData.allow3dAuto, false);
    assert.equal(ecoSaveData.maxConcurrent, 1);

    assert.equal(eco2g.tier, 'eco');
    assert.equal(eco2g.maxHeavy3d, 0);

    assert.equal(lightMobile.tier, 'light');
    assert.equal(lightMobile.label, 'Mobile');
    assert.equal(lightMobile.maxConcurrent, 1);
    assert.equal(lightMobile.maxCached, 6);

    assert.equal(lightLowRam.tier, 'light');

    assert.equal(balancedTablet.tier, 'balanced');
    assert.equal(balancedTablet.maxConcurrent, 2);
    assert.equal(balancedTablet.maxCached, 15);

    assert.equal(highDesktop.tier, 'high');
    assert.equal(highDesktop.maxConcurrent, 3);
    assert.equal(highDesktop.maxCached, 24);
    assert.equal(highDesktop.allow3dAuto, true);

    // When hardwareConcurrency is omitted (default 4), desktop stays safely balanced
    assert.equal(safariFallback.tier, 'balanced');
  });
});
