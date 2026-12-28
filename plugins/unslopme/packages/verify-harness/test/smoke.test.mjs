import test from 'node:test';
import assert from 'node:assert/strict';

test('verify-harness ESM modules export expected API surface', async () => {
  const verifyMod = await import('../src/verify.mjs');
  const serverMod = await import('../src/server.mjs');
  const reportMod = await import('../src/report.mjs');
  assert.equal(typeof verifyMod.runVerify, 'function');
  assert.equal(typeof serverMod.startStaticServer, 'function');
  assert.ok(reportMod && typeof reportMod === 'object');
});
