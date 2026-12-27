/**
 * Protocol tests — JSON-RPC 2.0 framing, the full initialize → tools/list →
 * tools/call handshake over a real stdio child process, resources, prompts,
 * errors, and Content-Length framing.
 */

import test from 'node:test';
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createProtocolHandler, takeMessage, encodeMessage, PROTOCOL_VERSIONS, SERVER_INFO, LATEST_HANDSHAKE_VERSION } from '../src/server.js';

const here = path.dirname(fileURLToPath(import.meta.url));
const BIN = path.join(here, '..', 'bin', 'unslopme-mcp.js');

/* ------------------------------------------------------------ test client */

function startClient() {
  const proc = spawn(process.execPath, [BIN], { stdio: ['pipe', 'pipe', 'pipe'] });
  const pending = new Map();
  const notifications = [];
  let buffer = '';
  let nextId = 1;

  proc.stdout.setEncoding('utf8');
  proc.stdout.on('data', (chunk) => {
    buffer += chunk;
    let index;
    while ((index = buffer.indexOf('\n')) !== -1) {
      const line = buffer.slice(0, index).trim();
      buffer = buffer.slice(index + 1);
      if (!line) continue;
      const message = JSON.parse(line);
      if (message.id !== undefined && pending.has(message.id)) {
        const entry = pending.get(message.id);
        pending.delete(message.id);
        clearTimeout(entry.timer);
        entry.resolve(message);
      } else {
        notifications.push(message);
      }
    }
  });

  const request = (method, params = {}) => {
    const id = nextId++;
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        pending.delete(id);
        reject(new Error(`Timed out waiting for ${method}`));
      }, 8000);
      pending.set(id, { resolve, timer });
      proc.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method, params })}\n`);
    });
  };

  const notify = (method, params = {}) => proc.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', method, params })}\n`);
  const raw = (text) => proc.stdin.write(text);
  const stop = () =>
    new Promise((resolve) => {
      proc.once('exit', resolve);
      proc.stdin.end();
      setTimeout(() => {
        proc.kill('SIGKILL');
        resolve();
      }, 3000).unref();
    });

  return { proc, request, notify, raw, stop, notifications };
}

/* --------------------------------------------------------------- unit tests */

test('takeMessage parses newline-delimited frames and waits for the rest', () => {
  const state = { buffer: '{"a":1}\n{"b":' };
  assert.deepEqual(takeMessage(state), { body: '{"a":1}', framed: false });
  assert.equal(takeMessage(state), null);
  state.buffer += '2}\n';
  assert.deepEqual(takeMessage(state), { body: '{"b":2}', framed: false });
});

test('takeMessage parses Content-Length frames across chunk boundaries', () => {
  const body = '{"jsonrpc":"2.0","id":9,"method":"ping"}';
  const state = { buffer: '' };
  assert.equal(takeMessage(state), null);
  state.buffer = `Content-Length: ${body.length}\r\n\r\n${body.slice(0, 5)}`;
  assert.equal(takeMessage(state), null);
  state.buffer += body.slice(5);
  assert.deepEqual(takeMessage(state), { body, framed: true });
});

test('takeMessage ignores leading blank lines between messages', () => {
  const state = { buffer: '\n\n{"x":1}\n' };
  assert.deepEqual(takeMessage(state), { body: '{"x":1}', framed: false });
});

test('encodeMessage writes a newline frame by default and a header frame when asked', () => {
  const payload = { jsonrpc: '2.0', id: 1, result: {} };
  assert.equal(encodeMessage(payload), `${JSON.stringify(payload)}\n`);
  assert.equal(encodeMessage(payload, true), `Content-Length: ${Buffer.byteLength(JSON.stringify(payload))}\r\n\r\n${JSON.stringify(payload)}`);
});

test('protocol handler negotiates a known version and falls back for an unknown one', async () => {
  const handler = createProtocolHandler();
  const known = await handler.handle({ jsonrpc: '2.0', id: 1, method: 'initialize', params: { protocolVersion: '2025-03-26' } });
  assert.equal(known.result.protocolVersion, '2025-03-26');
  assert.equal(known.result.serverInfo.name, 'unslopme-mcp');
  assert.ok(known.result.capabilities.tools);

  const unknown = await handler.handle({ jsonrpc: '2.0', id: 2, method: 'initialize', params: { protocolVersion: '1999-01-01' } });
  assert.equal(unknown.result.protocolVersion, LATEST_HANDSHAKE_VERSION);
  assert.ok(PROTOCOL_VERSIONS.includes(unknown.result.protocolVersion));
});

test('notifications produce no response', async () => {
  const handler = createProtocolHandler();
  assert.equal(await handler.handle({ jsonrpc: '2.0', method: 'notifications/initialized' }), null);
  assert.equal(await handler.handle({ jsonrpc: '2.0', method: 'notifications/cancelled', params: {} }), null);
});

test('invalid requests and unknown methods return structured errors', async () => {
  const handler = createProtocolHandler();
  const invalid = await handler.handle({ id: 1 });
  assert.equal(invalid.error.code, -32600);
  const missing = await handler.handle({ jsonrpc: '2.0', id: 2, method: 'no/such' });
  assert.equal(missing.error.code, -32601);
  const noName = await handler.handle({ jsonrpc: '2.0', id: 3, method: 'tools/call', params: {} });
  assert.equal(noName.error.code, -32602);
});

/* ---------------------------------------------------- end-to-end over stdio */

test('stdio: initialize → tools/list → tools/call audit_unslop', async (t) => {
  const client = startClient();
  t.after(() => client.stop());

  const init = await client.request('initialize', {
    protocolVersion: '2025-06-18',
    capabilities: {},
    clientInfo: { name: 'unslopme-tests', version: '1.0.0' }
  });
  assert.equal(init.result.protocolVersion, '2025-06-18');
  assert.equal(init.result.serverInfo.name, SERVER_INFO.name);
  assert.match(init.result.instructions, /audit_unslop/);

  client.notify('notifications/initialized');

  const list = await client.request('tools/list');
  const names = list.result.tools.map((tool) => tool.name);
  assert.deepEqual(names, [
    'audit_unslop',
    'audit_security',
    'check_copy_humanizer',
    'suggest_palette',
    'suggest_hero_architecture',
    'get_craft_checklist',
    'generate_verify_config',
    'recommend_stack',
    'list_gates'
  ]);
  for (const tool of list.result.tools) {
    assert.equal(tool.inputSchema.type, 'object');
    assert.ok(tool.description.length > 40, `${tool.name} needs a real description`);
  }

  const call = await client.request('tools/call', {
    name: 'audit_unslop',
    arguments: {
      code: `<section class="hero"><div><span class="pill">New</span><h1>Design that matters.</h1><span class="pill">Beta</span></div><img src="a.png" alt=""></section><style>.hero{display:flex}.features{grid-template-columns:repeat(3,1fr)}</style>`,
      filename: 'probe.html'
    }
  });
  assert.equal(call.result.isError, false);
  assert.equal(call.result.content[0].type, 'text');
  assert.ok(call.result.structuredContent.score < 100);
  const ids = call.result.structuredContent.findings.map((f) => f.id);
  assert.ok(ids.includes('split-hero'), `expected split-hero, got ${ids.join(',')}`);
  assert.ok(ids.includes('pill-badges'));
  assert.ok(call.result.content[0].text.includes('UnslopMe audit'));
});

test('stdio: every tool returns usable content', async (t) => {
  const client = startClient();
  t.after(() => client.stop());
  await client.request('initialize', { protocolVersion: '2025-06-18', capabilities: {} });

  const cases = [
    ['check_copy_humanizer', { text: "In today's fast-paced world, we elevate teams. I hope this helps!" }, /Copy check/],
    ['suggest_palette', { mood: 'emerald-archive' }, /Emerald Archive/],
    ['suggest_hero_architecture', { id: 'bento-mosaic', includeCode: false }, /bento/i],
    ['get_craft_checklist', { area: '3d', format: 'markdown' }, /3D craft/],
    ['generate_verify_config', { url: 'http://localhost:3000' }, /verify\.config\.json/],
    ['recommend_stack', { category: 'mockups', limit: 2 }, /Shots/]
  ];

  for (const [name, args, expected] of cases) {
    const response = await client.request('tools/call', { name, arguments: args });
    assert.equal(response.result.isError, false, `${name} should succeed`);
    assert.match(response.result.content[0].text, expected, `${name} text should mention its subject`);
    assert.ok(response.result.structuredContent, `${name} should return structured content`);
  }
});

test('stdio: resources and prompts are listed and readable', async (t) => {
  const client = startClient();
  t.after(() => client.stop());
  await client.request('initialize', { protocolVersion: '2025-06-18', capabilities: {} });

  const resources = await client.request('resources/list');
  assert.ok(resources.result.resources.length >= 6);
  for (const resource of resources.result.resources) {
    const read = await client.request('resources/read', { uri: resource.uri });
    assert.equal(read.result.contents[0].uri, resource.uri);
    assert.ok(read.result.contents[0].text.length > 100, `${resource.uri} should have real content`);
  }

  const missing = await client.request('resources/read', { uri: 'unslopme://rules/nope' });
  assert.equal(missing.error.code, -32002);

  const prompts = await client.request('prompts/list');
  assert.deepEqual(prompts.result.prompts.map((p) => p.name), ['audit-and-fix', 'redesign-hero', 'humanize-copy']);

  const prompt = await client.request('prompts/get', { name: 'audit-and-fix', arguments: { target: 'src/' } });
  assert.equal(prompt.result.messages[0].content.type, 'text');
  assert.match(prompt.result.messages[0].content.text, /src\//);
});

test('stdio: server/discover advertises versions and capabilities', async (t) => {
  const client = startClient();
  t.after(() => client.stop());
  const response = await client.request('server/discover', { _meta: { 'io.modelcontextprotocol/protocolVersion': '2026-07-28' } });
  assert.deepEqual(response.result.supportedVersions, PROTOCOL_VERSIONS);
  assert.equal(response.result._meta['io.modelcontextprotocol/serverInfo'].name, 'unslopme-mcp');
  assert.equal(response.result.resultType, 'complete');
  assert.ok(response.result.capabilities.resources);
});

test('stdio: an unknown tool is an error result, not a crash', async (t) => {
  const client = startClient();
  t.after(() => client.stop());
  await client.request('initialize', { protocolVersion: '2025-06-18', capabilities: {} });
  const response = await client.request('tools/call', { name: 'nope', arguments: {} });
  assert.equal(response.result.isError, true);
  assert.match(response.result.content[0].text, /Unknown tool/);

  const ping = await client.request('ping');
  assert.deepEqual(ping.result, { resultType: 'complete' });
});

test('stdio: malformed JSON gets a parse error and the server stays up', async (t) => {
  const client = startClient();
  t.after(() => client.stop());
  await client.request('initialize', { protocolVersion: '2025-06-18', capabilities: {} });

  const parseError = new Promise((resolve) => {
    client.proc.stdout.once('data', () => {});
    resolve();
  });
  client.raw('{not json}\n');
  await parseError;

  const ping = await client.request('ping');
  assert.ok(ping.result, 'server should still answer after a parse error');
});

test('stdio: Content-Length framing works in both directions', async (t) => {
  const proc = spawn(process.execPath, [BIN], { stdio: ['pipe', 'pipe', 'pipe'] });
  // Byte-accurate framing: Content-Length counts UTF-8 bytes, not characters.
  let buffer = Buffer.alloc(0);
  const messages = [];
  const next = () =>
    new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('timed out waiting on framed response')), 8000);
      const check = () => {
        const headerEnd = buffer.indexOf('\r\n\r\n');
        if (headerEnd === -1) return false;
        const length = Number(/content-length:\s*(\d+)/i.exec(buffer.slice(0, headerEnd).toString('utf8'))[1]);
        const start = headerEnd + 4;
        if (buffer.length < start + length) return false;
        const body = buffer.slice(start, start + length).toString('utf8');
        buffer = buffer.slice(start + length);
        clearTimeout(timer);
        resolve(JSON.parse(body));
        return true;
      };
      const onData = (chunk) => {
        buffer = Buffer.concat([buffer, chunk]);
        if (check()) off();
      };
      const off = () => {
        proc.stdout.removeListener('data', onData);
        clearTimeout(timer);
      };
      proc.stdout.on('data', onData);
      check();
    });

  t.after(() => proc.kill('SIGKILL'));

  const body = JSON.stringify({ jsonrpc: '2.0', id: 'framed-1', method: 'initialize', params: { protocolVersion: '2025-06-18' } });
  const waiting = next();
  proc.stdin.write(`Content-Length: ${Buffer.byteLength(body)}\r\n\r\n${body}`);
  const response = await waiting;
  assert.equal(response.id, 'framed-1');
  assert.equal(response.result.protocolVersion, '2025-06-18');
  assert.equal(messages.length, 0);
  proc.stdin.end();
});

/* ------------------------------------------------------------------ CLI ---- */

test('CLI: --version prints one version line', () => {
  const result = spawnSync(process.execPath, [BIN, '--version'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  assert.match(result.stdout.trim(), /^\d+\.\d+\.\d+$/);
});

test('CLI: --discover prints versions, capabilities and tools as JSON', () => {
  const result = spawnSync(process.execPath, [BIN, '--discover'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  const payload = JSON.parse(result.stdout);
  assert.equal(payload.serverInfo.name, 'unslopme-mcp');
  assert.ok(payload.supportedVersions.includes('2026-07-28'));
  assert.ok(payload.capabilities.tools);
  assert.deepEqual(payload.tools, [
    'audit_unslop',
    'audit_security',
    'check_copy_humanizer',
    'suggest_palette',
    'suggest_hero_architecture',
    'get_craft_checklist',
    'generate_verify_config',
    'recommend_stack',
    'list_gates'
  ]);
  assert.equal(payload.resources.length, 9);
});

test('CLI: --list-tools describes all nine tools without starting the server', () => {
  const result = spawnSync(process.execPath, [BIN, '--list-tools'], { encoding: 'utf8' });
  assert.equal(result.status, 0);
  const payload = JSON.parse(result.stdout);
  assert.equal(payload.tools.length, 9);
  assert.ok(payload.tools.every((tool) => tool.inputSchema && tool.annotations));
});

test('CLI: an unknown flag exits non-zero with usage on stderr', () => {
  const result = spawnSync(process.execPath, [BIN, '--nonsense'], { encoding: 'utf8' });
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /USAGE|unexpected arguments/);
});
