/**
 * The security and privacy routes: `/audit/security` and `/api/audit/security`.
 */

import test, { before, after } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { startServer } from '../src/http-server.js';

let running;
let base;

before(async () => {
  running = await startServer({ port: 0, host: '127.0.0.1', corsOrigin: undefined });
  base = running.url;
});

after(async () => {
  if (running) await running.close();
});

const postJson = (route, body) =>
  fetch(`${base}${route}`, { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body) });

const SIGNUP = '<html><body><form><input type="tel" name="phone"></form></body></html>';

test('POST /audit/security returns the ten points', async () => {
  const response = await postJson('/audit/security', { code: SIGNUP, filename: 'signup.html' });
  assert.equal(response.status, 200);
  assert.match(response.headers.get('content-type'), /application\/json/);
  assert.equal(response.headers.get('access-control-allow-origin'), '*');
  const body = await response.json();
  assert.equal(body.ok, true);
  assert.equal(body.tool, 'audit_security');
  assert.equal(body.data.points.length, 10);
  assert.ok(body.data.summary.failedIds.includes('sms-missing-consent'));
  assert.match(body.text, /UnslopMe security audit/);
});

test('POST /api/audit/security is the same route', async () => {
  const response = await postJson('/api/audit/security', { code: SIGNUP });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.tool, 'audit_security');
  assert.equal(body.data.summary.points, 10);
});

test('POST /audit/security accepts a raw HTML body', async () => {
  const response = await fetch(`${base}/audit/security`, {
    method: 'POST',
    headers: { 'content-type': 'text/html' },
    body: '<section><input type="tel" name="phone"></section>'
  });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.ok(body.data.points.some((point) => point.id === 'sms-missing-consent' && point.status === 'fail'));
});

test('POST /audit/security reads a directory from disk', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'unslopme-http-sec-'));
  fs.writeFileSync(path.join(dir, 'app.js'), 'const key = "ghp_abcdefghijklmnopqrstuvwxyz0123456789";\n');
  const response = await postJson('/audit/security', { path: dir });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.ok(body.data.summary.failedIds.includes('frontend-api-key-leak'));
});

test('POST /audit/security without code or path is a 400', async () => {
  const response = await postJson('/audit/security', {});
  assert.equal(response.status, 400);
  const body = await response.json();
  assert.equal(body.ok, false);
  assert.match(body.error, /code|path/);
});

test('GET /audit/security works for bots with a query string', async () => {
  const response = await fetch(`${base}/audit/security?code=${encodeURIComponent(SIGNUP)}`);
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.data.summary.points, 10);
  const missing = await fetch(`${base}/audit/security`);
  assert.equal(missing.status, 400);
});

test('POST /audit/security rejects other methods and bad JSON', async () => {
  const put = await fetch(`${base}/audit/security`, { method: 'PUT' });
  assert.equal(put.status, 405);
  const bad = await fetch(`${base}/audit/security`, {
    method: 'POST',
    headers: { 'content-type': 'application/json' },
    body: '{not json}'
  });
  assert.equal(bad.status, 400);
});

test('a project with every defect returns ten failures over HTTP', async () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'unslopme-http-sec-all-'));
  fs.writeFileSync(
    path.join(dir, 'index.html'),
    '<html><head><link href="https://fonts.googleapis.com/css2?family=Inter" rel="stylesheet"></head>' +
      '<body><h1>Storytime for kids</h1><form><input type="email"><input type="tel" name="phone"></form>' +
      '<div class="chat"><textarea></textarea></div></body></html>',
  );
  fs.writeFileSync(
    path.join(dir, 'app.js'),
    "const supabase = createClient('https://abcd.supabase.co', 'anon');\n" +
      "const gemini = 'AIzaSyD-1234567890abcdefghijklmnopqrstuv';\n" +
      "fetch('/api/chat');\nconst s = await navigator.mediaDevices.getUserMedia({ video: true });\nconst f = await startFaceScan(s);\n",
  );
  fs.mkdirSync(path.join(dir, 'api'));
  fs.writeFileSync(path.join(dir, 'api', 'otp.js'), "export default async function handler(req, res) { res.end('sent'); }\n");
  fs.writeFileSync(path.join(dir, 'vercel.json'), '{ "builds": [] }\n');
  const response = await postJson('/audit/security', { path: dir });
  assert.equal(response.status, 200);
  const body = await response.json();
  assert.equal(body.data.summary.failed, 10, body.data.summary.failedIds.join(','));
  assert.equal(body.data.summary.critical, 1);
  assert.equal(body.data.passed, false);
});

test('/health counts the ten security checks', async () => {
  const body = await (await fetch(`${base}/health`)).json();
  assert.equal(body.rules.security, 10);
});

test('the route index lists the security audit', async () => {
  const body = await (await fetch(`${base}/api`)).json();
  assert.ok(body.routes.some((route) => route.path === '/api/audit/security'));
});
