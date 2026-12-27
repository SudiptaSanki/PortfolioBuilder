/**
 * HTTP / bot API tests — every route, CORS, method handling, body formats and
 * the error paths a bot will actually hit.
 */

import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import { startServer, NAME, VERSION } from '../src/http-server.js';

let running;
let base;

before(async () => {
  running = await startServer({ port: 0, host: '127.0.0.1', corsOrigin: undefined });
  base = running.url;
});

after(async () => {
  if (running) await running.close();
});

const get = (path, init) => fetch(`${base}${path}`, init);
const postJson = (path, body, headers = {}) =>
  fetch(`${base}${path}`, { method: 'POST', headers: { 'content-type': 'application/json', ...headers }, body: JSON.stringify(body) });

test('GET /health reports status, version and rule counts', async () => {
  const response = await get('/health');
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.equal(body.status, 'ok');
  assert.equal(body.name, NAME);
  assert.equal(body.version, VERSION);
  assert.deepEqual(body.rules, { indicators: 20, structural: 15, heroes: 8, security: 10, stack: 65, gates: 2 });
  assert.equal(typeof body.uptimeSeconds, 'number');
});

test('GET / lists every route', async () => {
  const body = await (await get('/api')).json();
  assert.equal(body.ok, true);
  assert.ok(body.routes.length >= 9);
  assert.ok(body.routes.some((r) => r.path === '/api/audit'));
});

test('POST /api/audit accepts JSON code and returns findings', async () => {
  const response = await postJson('/api/audit', {
    code: '<div class="hero"><h1>Design that matters.</h1><img src="x.png" alt=""></div><style>.hero{display:flex}</style>',
    filename: 'hero.html'
  });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.equal(body.tool, 'audit_unslop');
  assert.ok(body.data.score < 100);
  assert.ok(body.data.findings.some((f) => f.id === 'title-period'));
  assert.match(body.text, /UnslopMe audit/);
});

test('POST /api/audit accepts a raw HTML body for webhooks', async () => {
  const response = await fetch(`${base}/api/audit`, {
    method: 'POST',
    headers: { 'content-type': 'text/html' },
    body: '<section><h1>Ship it.</h1></section>'
  });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.ok(body.data.findings.some((f) => f.id === 'title-period'));
});

test('GET /api/audit works with a query string', async () => {
  const body = await (await get(`/api/audit?code=${encodeURIComponent('<h1 style="letter-spacing:-0.05em">Big</h1>')}`)).json();
  assert.equal(body.ok, true);
  assert.ok(body.data.findings.some((f) => f.id === 'negative-kerning'));
});

test('POST /api/audit without code or path is a 400', async () => {
  const response = await postJson('/api/audit', { filename: 'x.html' });
  assert.equal(response.status, 400);
  const body = await response.json();
  assert.equal(body.ok, false);
  assert.match(body.error, /code|path/i);
});

test('POST /api/humanize accepts JSON and raw text', async () => {
  const json = await (await postJson('/api/humanize', { text: "In today's fast-paced world, we elevate teams." })).json();
  assert.equal(json.ok, true);
  assert.equal(json.tool, 'check_copy_humanizer');
  assert.ok(json.data.findings.some((f) => f.id === 'staged-opener'));

  const raw = await fetch(`${base}/api/humanize`, {
    method: 'POST',
    headers: { 'content-type': 'text/plain' },
    body: 'Look no further — this is world-class.'
  });
  assert.equal(raw.status, 200);
  const cooked = await raw.json();
  assert.ok(cooked.data.findings.length >= 1);
});

test('GET /api/humanize mirrors the POST for quick bot checks', async () => {
  const body = await (await get(`/api/humanize?text=${encodeURIComponent('Get started today!')}`)).json();
  assert.equal(body.ok, true);
  assert.ok(body.data.findings.some((f) => f.id === 'generic-cta'));
});

test('GET /api/palette returns a measured palette by default', async () => {
  const body = await (await get('/api/palette')).json();
  assert.equal(body.ok, true);
  assert.equal(body.data.swatches.length, 6);
  assert.ok(body.data.contrast.inkOnCanvas >= 4.5);
});

test('GET /api/palette honours mood, harmony, hue and contrast', async () => {
  const body = await (await get('/api/palette?mood=emerald-archive&harmony=triadic&contrast=AAA')).json();
  assert.equal(body.data.mood, 'emerald-archive');
  assert.equal(body.data.harmony, 'triadic');
  assert.equal(body.data.contrastTarget.startsWith('AAA'), true);
  assert.ok(body.data.contrast.accentOnCanvas >= 4.5);

  const hueForced = await (await get('/api/palette?hue=150&harmony=complementary')).json();
  assert.equal(hueForced.data.baseHue, 150);
});

test('GET /api/hero picks deterministically and can omit code', async () => {
  const first = await (await get('/api/hero?seed=studio')).json();
  const second = await (await get('/api/hero?seed=studio')).json();
  assert.equal(first.data.id, second.data.id);

  const lean = await (await get('/api/hero?id=bento-mosaic&includeCode=false')).json();
  assert.equal(lean.data.id, 'bento-mosaic');
  assert.equal(lean.data.html, undefined);
  assert.match(lean.text, /bento/i);
});

test('GET /api/hero with an unknown id is a 400', async () => {
  const response = await get('/api/hero?id=split-screen-genius');
  assert.equal(response.status, 400);
  const body = await response.json();
  assert.equal(body.ok, false);
  assert.match(body.error, /Unknown hero id/);
});

test('GET /api/checklist returns one area as JSON', async () => {
  const body = await (await get('/api/checklist?area=2d&format=json')).json();
  assert.equal(body.ok, true);
  assert.equal(body.data.groups.length, 1);
  assert.equal(body.data.groups[0].id, '2d');
  assert.ok(body.data.total >= 10);
});

test('POST /api/verify-config returns files and commands', async () => {
  const hoisted = await (
    await postJson('/api/verify-config', { url: 'https://example.com', ci: true })
  ).json();
  assert.equal(hoisted.ok, true);
  assert.ok(hoisted.data.files['verify.config.json']);
  assert.ok(hoisted.data.files['.github/workflows/unslopme-verify.yml']);
  assert.ok(hoisted.data.commands.length >= 2);
});

test('POST /api/verify-config without a target is a 400', async () => {
  const response = await postJson('/api/verify-config', {});
  assert.equal(response.status, 400);
});

test('GET /api/tools exposes the eight MCP descriptors', async () => {
  const body = await (await get('/api/tools')).json();
  assert.equal(body.ok, true);
  assert.equal(body.tools.length, 9);
  assert.ok(body.tools.every((t) => t.inputSchema.type === 'object'));
  assert.ok(body.tools.some((t) => t.name === 'audit_security'));
});

test('CORS preflight answers with the origin and methods', async () => {
  const response = await fetch(`${base}/api/audit`, {
    method: 'OPTIONS',
    headers: { origin: 'https://app.example.com', 'access-control-request-method': 'POST' }
  });
  assert.equal(response.status, 204);
  assert.equal(response.headers.get('access-control-allow-origin'), 'https://app.example.com');
  assert.match(response.headers.get('access-control-allow-methods'), /POST/);
  assert.match(response.headers.get('access-control-allow-headers'), /content-type/);
});

test('CORS defaults to a wildcard when no origin is sent', async () => {
  const response = await get('/health');
  assert.equal(response.headers.get('access-control-allow-origin'), '*');
});

test('unknown routes return a 404 with the route index', async () => {
  const response = await get('/api/nope');
  assert.equal(response.status, 404);
  const body = await response.json();
  assert.equal(body.ok, false);
  assert.match(body.error, /No route/);
});

test('a wrong method on a known route is a 405', async () => {
  const response = await fetch(`${base}/api/palette`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: '{}' });
  assert.equal(response.status, 405);
  assert.match((await response.json()).error, /GET/);
});

test('invalid JSON is a 400, not a crash', async () => {
  const response = await fetch(`${base}/api/audit`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{"code": '
  });
  assert.equal(response.status, 400);
  assert.match((await response.json()).error, /Invalid JSON/);
});

test('a body above the limit is rejected with 413', async () => {
  const small = await startServer({ port: 0, host: '127.0.0.1', maxBodyBytes: 512 });
  try {
    const response = await fetch(`${small.url}/api/audit`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ code: 'x'.repeat(2048) })
    });
    assert.equal(response.status, 413);
  } finally {
    await small.close();
  }
});
