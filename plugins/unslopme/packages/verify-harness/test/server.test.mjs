import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, writeFileSync, rmSync, mkdirSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

import { startStaticServer } from '../src/server.mjs';

const dir = mkdtempSync(path.join(os.tmpdir(), 'unslopme-server-'));
mkdirSync(path.join(dir, 'assets'));
writeFileSync(path.join(dir, 'index.html'), '<!doctype html><title>home</title><h1>Home</h1>');
writeFileSync(path.join(dir, 'page.html'), '<!doctype html><title>page</title>');
writeFileSync(path.join(dir, 'assets', 'app.css'), 'body{color:#111}');

test('serves index.html, files, MIME types and 404s', async () => {
  const server = await startStaticServer(dir);
  try {
    const home = await fetch(server.url);
    assert.equal(home.status, 200);
    assert.match(home.headers.get('content-type'), /text\/html/);
    assert.match(await home.text(), /Home/);

    const css = await fetch(server.url + 'assets/app.css');
    assert.equal(css.status, 200);
    assert.match(css.headers.get('content-type'), /text\/css/);

    const missing = await fetch(server.url + 'nope.png');
    assert.equal(missing.status, 404);

    const favicon = await fetch(server.url + 'favicon.ico');
    assert.equal(favicon.status, 204);

    assert.equal(server.port > 0, true);
    assert.match(server.url, /^http:\/\/127\.0\.0\.1:\d+\/$/);
  } finally {
    await server.close();
  }
});

test('--entry builds a file URL inside the directory', async () => {
  const server = await startStaticServer(dir, { entry: 'page.html' });
  try {
    assert.match(server.url, /page\.html$/);
    const response = await fetch(server.url);
    assert.equal(response.status, 200);
    assert.match(await response.text(), /<title>page<\/title>/);
  } finally {
    await server.close();
  }
});

test('blocks path traversal outside the served root', async () => {
  const server = await startStaticServer(dir);
  try {
    const attempts = [
      server.origin + '/%2e%2e/%2e%2e/etc/passwd',
      server.origin + '/..%2f..%2fetc%2fpasswd',
      server.origin + '/assets/%2e%2e/%2e%2e/package.json'
    ];
    for (const url of attempts) {
      const response = await fetch(url);
      assert.ok(response.status === 400 || response.status === 404, `${url} returned ${response.status}`);
    }
  } finally {
    await server.close();
  }
});

test('rejects non-GET methods', async () => {
  const server = await startStaticServer(dir);
  try {
    const response = await fetch(server.url, { method: 'POST' });
    assert.equal(response.status, 405);
  } finally {
    await server.close();
  }
});

test.after(() => rmSync(dir, { recursive: true, force: true }));
