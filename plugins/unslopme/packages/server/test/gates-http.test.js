/**
 * HTTP: `GET /gates` and `GET /api/gates`, plus the gate count on /health.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../src/http-server.js';
import { GATES } from '../../mcp/src/gates.js';

const withServer = async (run) => {
  const server = await startServer({ port: 0 });
  try {
    await run(server.url);
  } finally {
    await server.close();
  }
};

test('GET /gates lists both gates', async () => {
  await withServer(async (url) => {
    const response = await fetch(`${url}/gates`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.ok, true);
    assert.equal(body.tool, 'list_gates');
    assert.equal(body.data.gates.length, GATES.length);
    assert.match(body.text, /Hover-Delta Gate/);
  });
});

test('GET /api/gates returns JSON for one gate', async () => {
  await withServer(async (url) => {
    const response = await fetch(`${url}/api/gates?id=zero-cls-streaming&format=json`);
    const body = await response.json();
    assert.equal(response.status, 200);
    assert.equal(body.data.gates.length, 1);
    assert.equal(body.data.gates[0].id, 'zero-cls-streaming');
  });
});

test('GET /api lists the gates route', async () => {
  await withServer(async (url) => {
    const body = await (await fetch(`${url}/api`)).json();
    assert.ok(body.routes.some((route) => route.path === '/gates'));
  });
});
