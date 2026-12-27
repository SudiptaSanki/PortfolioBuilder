/**
 * HTTP: `GET /stack`, `POST /api/stack` and the stack count on /health.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { startServer } from '../src/http-server.js';
import { STACK_SKILLS } from '../../mcp/src/stack.js';

const withServer = async (run) => {
  const server = await startServer({ port: 0 });
  try {
    await run(server.url);
  } finally {
    await server.close();
  }
};

const getJson = async (url, path) => {
  const response = await fetch(`${url}${path}`);
  return { status: response.status, body: await response.json(), text: response.headers.get('content-type') };
};

test('GET /stack recommends a shelf for a brief', async () => {
  await withServer(async (url) => {
    const { status, body } = await getJson(url, '/stack?category=ui&need=pricing%20section&limit=2');
    assert.equal(status, 200);
    assert.equal(body.ok, true);
    assert.equal(body.tool, 'recommend_stack');
    assert.equal(body.data.category, 'ui');
    assert.ok(body.data.picks[0].items.length <= 2);
    assert.match(body.text, /Recommended stack/);
    assert.ok(body.data.picks[0].items[0].url.startsWith('https://'));
  });
});

test('GET /api/stack is the same route', async () => {
  await withServer(async (url) => {
    const { status, body } = await getJson(url, '/api/stack?category=mockups&format=json');
    assert.equal(status, 200);
    assert.equal(body.data.picks[0].category, 'mockups');
    assert.match(body.text, /```json/);
  });
});

test('POST /api/stack takes a JSON body', async () => {
  await withServer(async (url) => {
    const response = await fetch(`${url}/api/stack`, {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ category: 'fonts', limit: 1 })
    });
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.ok, true);
    assert.equal(body.data.picks[0].items[0].id, 'fontshare');
    assert.match(body.data.picks[0].items[0].license, /commercial/i);
  });
});

test('POST /api/stack without a body falls back to the whole registry', async () => {
  await withServer(async (url) => {
    const response = await fetch(`${url}/api/stack`, { method: 'POST' });
    assert.equal(response.status, 200);
    const body = await response.json();
    assert.equal(body.data.picks.length, 6);
  });
});

test('GET /stack rejects other methods and reports the route', async () => {
  await withServer(async (url) => {
    const response = await fetch(`${url}/stack`, { method: 'DELETE' });
    assert.equal(response.status, 405);
    const body = await response.json();
    assert.match(body.error, /GET or POST/);

    const index = await getJson(url, '/');
    assert.ok(index.body.routes.some((route) => route.path === '/stack'));
    assert.ok(index.body.routes.some((route) => route.path === '/api/stack' && route.method === 'POST'));
  });
});

test('/health counts the stack entries', async () => {
  await withServer(async (url) => {
    const { body } = await getJson(url, '/health');
    assert.equal(body.rules.stack, STACK_SKILLS.length);
    assert.ok(body.version.startsWith('1.3.'));
  });
});
