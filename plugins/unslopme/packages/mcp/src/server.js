/**
 * UnslopMe MCP server — JSON-RPC 2.0 over stdio.
 *
 * Transport: newline-delimited JSON-RPC (one message per line), with
 * `Content-Length` header framing also accepted for clients that send it. The
 * reply uses the same framing as the request.
 *
 * Methods: initialize, server/discover, ping, tools/list, tools/call,
 * resources/list, resources/read, prompts/list, prompts/get, plus silent
 * handling of notifications. Everything is logged to stderr only, so stdout
 * stays a clean protocol stream.
 */

import { toolDescriptors, callTool, RULE_RESOURCES, resourceContent, PROMPTS, promptContent, SERVER_VERSION } from './tools.js';

export const SERVER_NAME = 'unslopme-mcp';

/** Newest first. The handshake versions come after the current per-request one. */
export const PROTOCOL_VERSIONS = ['2026-07-28', '2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05'];
export const LATEST_HANDSHAKE_VERSION = '2025-11-25';
export const DEFAULT_PROTOCOL_VERSION = '2025-06-18';

export const INSTRUCTIONS = [
  'UnslopMe keeps generated interfaces from looking generated.',
  '',
  'Workflow: call audit_unslop on the code or directory, fix high-severity findings first, then medium.',
  'Use suggest_palette for colour (60-30-10, never pure black or warm cream, never an indigo gradient accent).',
  'Use suggest_hero_architecture instead of building a two-column text/image hero.',
  'Use check_copy_humanizer on UI copy before shipping it.',
  'Run audit_security before a launch: privacy policy, keys in the bundle, SMS consent, Supabase row-level security, child data, OTP rate limits, spending caps, biometric consent and AI chat disclaimers.',
  'Call recommend_stack before you build a section: it names the motion engine, component library, typeface or mockup tool that fits, with the licence each one arrives under.',
  'Use get_craft_checklist before a 3D, audio or motion build and generate_verify_config before calling a page done.',
  'Read unslopme://rules/* resources for the full rule text.'
].join('\n');

export const SERVER_INFO = { name: SERVER_NAME, version: SERVER_VERSION, title: 'UnslopMe' };

export const SERVER_CAPABILITIES = {
  tools: { listChanged: false },
  resources: { subscribe: false, listChanged: false },
  prompts: { listChanged: false },
  logging: {}
};

const RPC = {
  PARSE_ERROR: -32700,
  INVALID_REQUEST: -32600,
  METHOD_NOT_FOUND: -32601,
  INVALID_PARAMS: -32602,
  INTERNAL_ERROR: -32603,
  RESOURCE_NOT_FOUND: -32002
};

const result = (id, payload) => ({ jsonrpc: '2.0', id, result: { resultType: 'complete', ...payload } });
const failure = (id, code, message, data) => ({ jsonrpc: '2.0', id: id ?? null, error: { code, message, ...(data ? { data } : {}) } });

/**
 * Create a protocol handler. Stateful only for the negotiated version and the
 * client identity, so tests can drive it directly without a process.
 */
export function createProtocolHandler(logger = () => {}) {
  const state = { protocolVersion: DEFAULT_PROTOCOL_VERSION, clientInfo: null, initialized: false };

  function negotiate(requested) {
    if (!requested) return LATEST_HANDSHAKE_VERSION;
    if (PROTOCOL_VERSIONS.includes(requested)) return requested;
    return LATEST_HANDSHAKE_VERSION;
  }

  async function dispatch(method, params = {}, id) {
    switch (method) {
      case 'initialize': {
        state.protocolVersion = negotiate(params.protocolVersion);
        state.clientInfo = params.clientInfo || null;
        state.initialized = true;
        logger(`initialize from ${state.clientInfo ? `${state.clientInfo.name}@${state.clientInfo.version}` : 'unknown client'} → ${state.protocolVersion}`);
        return result(id, {
          protocolVersion: state.protocolVersion,
          capabilities: SERVER_CAPABILITIES,
          serverInfo: SERVER_INFO,
          instructions: INSTRUCTIONS
        });
      }

      case 'server/discover':
        return result(id, {
          supportedVersions: PROTOCOL_VERSIONS,
          capabilities: SERVER_CAPABILITIES,
          _meta: { 'io.modelcontextprotocol/serverInfo': SERVER_INFO },
          instructions: INSTRUCTIONS,
          ttlMs: 3600000,
          cacheScope: 'public'
        });

      case 'ping':
        return result(id, {});

      case 'tools/list':
        return result(id, { tools: toolDescriptors() });

      case 'tools/call': {
        const name = params.name;
        if (!name || typeof name !== 'string') return failure(id, RPC.INVALID_PARAMS, 'tools/call requires a string `name`.');
        const args = params.arguments && typeof params.arguments === 'object' ? params.arguments : {};
        logger(`tools/call ${name}`);
        const payload = await callTool(name, args);
        return result(id, payload);
      }

      case 'resources/list':
        return result(id, { resources: RULE_RESOURCES.map((r) => ({ ...r, description: resourceDescription(r.uri) })) });

      case 'resources/templates/list':
        return result(id, { resourceTemplates: [] });

      case 'resources/read': {
        const uri = params.uri;
        if (!uri || typeof uri !== 'string') return failure(id, RPC.INVALID_PARAMS, 'resources/read requires a string `uri`.');
        const text = resourceContent(uri);
        if (text === null) return failure(id, RPC.RESOURCE_NOT_FOUND, `Unknown resource: ${uri}`, { available: RULE_RESOURCES.map((r) => r.uri) });
        return result(id, { contents: [{ uri, mimeType: 'text/markdown', text }] });
      }

      case 'prompts/list':
        return result(id, { prompts: PROMPTS });

      case 'prompts/get': {
        const name = params.name;
        if (!name) return failure(id, RPC.INVALID_PARAMS, 'prompts/get requires a string `name`.');
        const prompt = promptContent(name, params.arguments || {});
        if (!prompt) return failure(id, RPC.INVALID_PARAMS, `Unknown prompt: ${name}`, { available: PROMPTS.map((p) => p.name) });
        return result(id, prompt);
      }

      case 'logging/setLevel':
        return result(id, {});

      case 'notifications/initialized':
      case 'notifications/cancelled':
      case 'notifications/roots/list_changed':
      case 'notifications/progress':
        return null;

      default:
        if (method.startsWith('notifications/')) return null;
        return failure(id, RPC.METHOD_NOT_FOUND, `Method not found: ${method}`);
    }
  }

  /** Handle one raw JSON-RPC object. Returns the response object or null. */
  async function handle(message) {
    if (!message || typeof message !== 'object' || Array.isArray(message)) {
      return failure(null, RPC.INVALID_REQUEST, 'Expected a single JSON-RPC 2.0 object.');
    }
    const { id, method } = message;
    if (typeof method !== 'string') return failure(id ?? null, RPC.INVALID_REQUEST, 'Missing string `method`.');
    const isNotification = id === undefined || id === null;
    const response = await dispatch(method, message.params || {}, id);
    if (isNotification) return null;
    return response;
  }

  return { handle, dispatch, state };
}

function resourceDescription(uri) {
  const map = {
    'unslopme://rules/slop-indicators': 'The 20 interface, type, copy and effect tells that make a page read as generated.',
    'unslopme://rules/structural-checks': 'Layout, colour, motion and content defects that make a page read as a template.',
    'unslopme://rules/heroes': 'Eight hero architectures that are not the two-column split.',
    'unslopme://rules/palette': '60-30-10 roles, seven harmonies and eight curated atmospheres.',
    'unslopme://rules/copy': 'Copy humanizer rules with before/after intent.',
    'unslopme://rules/checklist': '2D, 3D, audio, motion and verification checklists.',
    'unslopme://skills/stack': 'Curated motion engines, component libraries, typefaces, mockup tools, visual sources and reference galleries, with licences and caveats.'
  };
  return map[uri] || '';
}

/* --------------------------------------------------------------------------
 * stdio transport
 * ------------------------------------------------------------------------ */

/**
 * Read one framed message from the front of `buffer`.
 * Mutates the buffer and returns `{ body, framed }` or null when incomplete.
 */
export function takeMessage(state) {
  let buffer = state.buffer;
  // Leading blank lines are legal between newline-delimited messages.
  if (!buffer.trim()) {
    state.buffer = '';
    return null;
  }
  const leading = buffer.match(/^[\r\n]+/);
  if (leading) buffer = buffer.slice(leading[0].length);

  if (/^content-length:/i.test(buffer)) {
    const crlf = buffer.indexOf('\r\n\r\n');
    const lf = buffer.indexOf('\n\n');
    const headerEnd = crlf !== -1 && (lf === -1 || crlf < lf) ? crlf : lf;
    if (headerEnd === -1) return null;
    const header = buffer.slice(0, headerEnd);
    const match = /content-length:\s*(\d+)/i.exec(header);
    if (!match) {
      state.buffer = buffer.slice(headerEnd + (headerEnd === crlf ? 4 : 2));
      return takeMessage(state);
    }
    const bodyStart = headerEnd + (headerEnd === crlf ? 4 : 2);
    const length = Number(match[1]);
    if (buffer.length < bodyStart + length) {
      state.buffer = buffer;
      return null;
    }
    const body = buffer.slice(bodyStart, bodyStart + length);
    state.buffer = buffer.slice(bodyStart + length);
    return { body, framed: true };
  }

  const newline = buffer.indexOf('\n');
  if (newline === -1) {
    state.buffer = buffer;
    return null;
  }
  const line = buffer.slice(0, newline).trim();
  state.buffer = buffer.slice(newline + 1);
  if (!line) return takeMessage(state);
  return { body: line, framed: false };
}

/** Encode a response in the requested framing. */
export function encodeMessage(payload, framed = false) {
  const json = JSON.stringify(payload);
  if (!framed) return `${json}\n`;
  return `Content-Length: ${Buffer.byteLength(json)}\r\n\r\n${json}`;
}

/**
 * Attach the handler to a stream pair. Returns `{ done, stop }`.
 * Used by the bin script and by the tests' child process.
 */
export function attachStdio({ input = process.stdin, output = process.stdout, logger } = {}) {
  const handler = createProtocolHandler(logger || (() => {}));
  const state = { buffer: '' };
  let queue = Promise.resolve();
  let stopped = false;

  const write = (payload, framed) => {
    if (stopped) return;
    try {
      output.write(encodeMessage(payload, framed));
    } catch {
      // The client closed the pipe; nothing left to answer.
      stopped = true;
    }
  };

  const processMessage = async (message, framed) => {
    let parsed;
    try {
      parsed = JSON.parse(message.body);
    } catch {
      write(failure(null, RPC.PARSE_ERROR, 'Parse error: message is not valid JSON.'), framed);
      return;
    }
    try {
      if (Array.isArray(parsed)) {
        // Batches are gone in the current spec; answer each element for older clients.
        for (const item of parsed) {
          const response = await handler.handle(item);
          if (response) write(response, framed);
        }
        return;
      }
      const response = await handler.handle(parsed);
      if (response) write(response, framed);
    } catch (error) {
      write(failure(parsed && parsed.id !== undefined ? parsed.id : null, RPC.INTERNAL_ERROR, error.message || 'Internal error'), framed);
    }
  };

  const drain = () => {
    for (;;) {
      const message = takeMessage(state);
      if (!message) return;
      const { body, framed } = message;
      queue = queue.then(() => processMessage({ body, framed }, framed)).catch(() => {});
    }
  };

  const onData = (chunk) => {
    state.buffer += typeof chunk === 'string' ? chunk : chunk.toString('utf8');
    drain();
  };

  input.setEncoding('utf8');
  input.on('data', onData);
  // A client that exits mid-response (head, a crashed IDE) must not crash us.
  const onOutputError = (error) => {
    if (error && error.code === 'EPIPE') stopped = true;
  };
  if (output && typeof output.on === 'function') output.on('error', onOutputError);
  const done = new Promise((resolve) => {
    input.on('end', () => {
      queue.then(() => resolve());
    });
    input.on('close', () => {
      queue.then(() => resolve());
    });
  });

  return {
    done,
    state,
    handler,
    stop() {
      stopped = true;
      input.removeListener('data', onData);
    }
  };
}

/** Convenience for the bin script: run on the process streams. */
export function runStdio(options = {}) {
  const debug = process.env.UNSLOPME_MCP_DEBUG === '1';
  const logger = options.logger || (debug ? (msg) => process.stderr.write(`[unslopme-mcp] ${msg}\n`) : () => {});
  return attachStdio({ logger });
}
