/**
 * UnslopMe HTTP / bot API.
 *
 * A single zero-dependency `node:http` server that exposes the same engine as
 * the MCP server, shaped for bots and web apps:
 *
 *   GET  /health                 liveness + rule counts
 *   GET  /api                  route index
 *   POST /api/audit              { code } or { path } or a raw text/html body
 *   POST /api/audit/security     the 10-point security and privacy audit
 *   POST /audit/security         same route, short form
 *   POST /api/humanize           { text } or a raw text/plain body
 *   GET  /api/palette            ?mood=&harmony=&seed=&mode=&hue=&contrast=
 *   GET  /api/hero               ?id=&index=&seed=&includeCode=
 *   GET  /api/checklist          ?area=&format=
 *   POST /api/verify-config      { url, dir, outDir, ci }
 *   GET  /stack                  ?category=&need=&framework=&limit=&format=
 *   POST /api/stack              { category, need, framework, limit }
 *   GET  /api/tools              tool descriptors
 *
 * CORS is open by default so a browser app, a Discord interaction endpoint and
 * a Slack slash command can all call it. Every JSON response wraps the tool
 * result as `{ ok, tool, text, data }`.
 */

import http from 'node:http';
import { callTool, toolDescriptors, SERVER_VERSION } from '../../mcp/src/tools.js';
import { SLOP_INDICATORS, STRUCTURAL_CHECKS } from '../../mcp/src/rules-data.js';
import { HERO_ARCHITECTURES } from '../../mcp/src/heroes.js';
import { SECURITY_CHECKS } from '../../mcp/src/security.js';
import { STACK_SKILLS } from '../../mcp/src/stack.js';
import { GATES } from '../../mcp/src/gates.js';

export const NAME = 'unslopme-server';
export const VERSION = SERVER_VERSION;

const DEFAULT_LIMIT = 2 * 1024 * 1024; // 2 MB of source is already a huge page

const CORS_HEADERS = (origin) => ({
  'access-control-allow-origin': origin || '*',
  'access-control-allow-methods': 'GET, POST, OPTIONS',
  'access-control-allow-headers': 'content-type, authorization, x-unslopme-key',
  'access-control-max-age': '86400',
  vary: 'origin'
});

function sendJson(res, status, payload, origin, extraHeaders = {}) {
  const body = JSON.stringify(payload, null, 2);
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'content-length': Buffer.byteLength(body),
    'cache-control': 'no-store',
    ...CORS_HEADERS(origin),
    ...extraHeaders
  });
  res.end(body);
}

function sendOptions(res, origin) {
  res.writeHead(204, CORS_HEADERS(origin));
  res.end();
}

function readBody(req, limit) {
  return new Promise((resolve, reject) => {
    let size = 0;
    let overflow = false;
    const chunks = [];
    req.on('data', (chunk) => {
      if (overflow) return;
      size += chunk.length;
      if (size > limit) {
        overflow = true;
        req.pause();
        reject(Object.assign(new Error(`Request body exceeds ${limit} bytes.`), { statusCode: 413 }));
        return;
      }
      chunks.push(chunk);
    });
    req.on('end', () => {
      if (!overflow) resolve(Buffer.concat(chunks).toString('utf8'));
    });
    req.on('error', reject);
  });
}

const bool = (value, fallback) => {
  if (value === undefined || value === null || value === '') return fallback;
  if (typeof value === 'boolean') return value;
  return !['false', '0', 'no', 'off'].includes(String(value).toLowerCase());
};

const num = (value) => {
  if (value === undefined || value === null || value === '') return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
};

function parseBody(raw, contentType = '') {
  if (!raw || !raw.trim()) return {};
  if (contentType.includes('application/json') || raw.trim().startsWith('{')) {
    try {
      return JSON.parse(raw);
    } catch (error) {
      throw Object.assign(new Error(`Invalid JSON body: ${error.message}`), { statusCode: 400 });
    }
  }
  // Raw source bodies (curl --data-binary, webhooks, HTML pasted from a bot).
  return { code: raw };
}

async function runTool(res, toolName, args, origin) {
  const result = await callTool(toolName, args);
  if (result.isError) {
    const error = result.structuredContent && result.structuredContent.error ? result.structuredContent.error : result.content[0].text;
    sendJson(res, 400, { ok: false, tool: toolName, error }, origin);
    return;
  }
  sendJson(res, 200, { ok: true, tool: toolName, text: result.content[0].text, data: result.structuredContent }, origin);
}

/**
 * @param {object} [options]
 * @param {string} [options.corsOrigin]  value for Access-Control-Allow-Origin (default '*')
 * @param {number} [options.maxBodyBytes]
 */
export function createUnslopServer(options = {}) {
  const { corsOrigin, maxBodyBytes = DEFAULT_LIMIT } = options;
  const startedAt = Date.now();

  const server = http.createServer(async (req, res) => {
    const origin = corsOrigin || req.headers.origin || '*';
    if (req.method === 'OPTIONS') return sendOptions(res, origin);

    let url;
    try {
      url = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
    } catch {
      return sendJson(res, 400, { ok: false, error: 'Malformed URL.' }, origin);
    }
    const pathname = url.pathname.replace(/\/+$/, '') || '/';
    const query = Object.fromEntries(url.searchParams.entries());

    try {
      /* -------------------------------------------------------------- meta */

      if (pathname === '/' || pathname === '/api') {
        if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Use GET.' }, origin);
        return sendJson(
          res,
          200,
          {
            ok: true,
            name: NAME,
            version: VERSION,
            docs: 'https://github.com/unslopme/unslopme',
            routes: [
              { method: 'GET', path: '/health', description: 'Liveness and rule counts' },
              { method: 'POST', path: '/api/audit', description: '{ code } | { path } | raw HTML body' },
              { method: 'POST', path: '/api/audit/security', description: '10-point security and privacy audit: { code } | { path }' },
              { method: 'POST', path: '/api/humanize', description: '{ text } | raw text body' },
              { method: 'GET', path: '/api/palette', description: '?mood=&harmony=&seed=&hue=&contrast=' },
              { method: 'GET', path: '/api/hero', description: '?id=&index=&seed=&includeCode=' },
              { method: 'GET', path: '/api/checklist', description: '?area=all|2d|3d|audio|motion|verify&format=' },
              { method: 'POST', path: '/api/verify-config', description: '{ url, dir, outDir, ci }' },
              { method: 'GET', path: '/stack', description: '?category=&need=&framework=&limit=&format=  (also /api/stack)' },
              { method: 'POST', path: '/api/stack', description: '{ category, need, framework, limit }' },
              { method: 'GET', path: '/gates', description: 'The hover-delta and zero-CLS gates (also /api/gates)' },
              { method: 'GET', path: '/api/tools', description: 'MCP tool descriptors' }
            ]
          },
          origin
        );
      }

      if (pathname === '/health') {
        if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Use GET.' }, origin);
        return sendJson(
          res,
          200,
          {
            ok: true,
            status: 'ok',
            name: NAME,
            version: VERSION,
            uptimeSeconds: Math.round((Date.now() - startedAt) / 1000),
            rules: {
              indicators: SLOP_INDICATORS.length,
              structural: STRUCTURAL_CHECKS.length,
              heroes: HERO_ARCHITECTURES.length,
              security: SECURITY_CHECKS.length,
              stack: STACK_SKILLS.length,
              gates: GATES.length
            },
            time: new Date().toISOString()
          },
          origin
        );
      }

      if (pathname === '/api/tools') {
        if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Use GET.' }, origin);
        return sendJson(res, 200, { ok: true, tools: toolDescriptors() }, origin);
      }

      /* ------------------------------------------------------------- audit */

      if (pathname === '/api/audit') {
        if (req.method === 'POST') {
          const body = parseBody(await readBody(req, maxBodyBytes), req.headers['content-type'] || '');
          const args = {
            code: body.code,
            path: body.path,
            filename: body.filename,
            suggest: bool(body.suggest, true)
          };
          if (!args.code && !args.path) {
            return sendJson(res, 400, { ok: false, error: 'Send `code`, `path`, or a raw HTML/CSS body.' }, origin);
          }
          return runTool(res, 'audit_unslop', args, origin);
        }
        if (req.method === 'GET') {
          // Convenience for bots: ?code=<urlencoded>
          if (!query.code && !query.path) return sendJson(res, 400, { ok: false, error: 'Pass ?code= or ?path=.' }, origin);
          return runTool(res, 'audit_unslop', { code: query.code, path: query.path, filename: query.filename, suggest: bool(query.suggest, true) }, origin);
        }
        return sendJson(res, 405, { ok: false, error: 'Use POST or GET.' }, origin);
      }

      /* ----------------------------------------------------------- security */

      if (pathname === '/audit/security' || pathname === '/api/audit/security') {
        if (req.method === 'POST') {
          const raw = await readBody(req, maxBodyBytes);
          const isJson = (req.headers['content-type'] || '').includes('json') || raw.trim().startsWith('{');
          const body = isJson ? parseBody(raw, 'application/json') : { code: raw };
          const args = { code: body.code, path: body.path, filename: body.filename };
          if (!args.code && !args.path) {
            return sendJson(res, 400, { ok: false, error: 'Send `code`, `path`, or a raw HTML/CSS body.' }, origin);
          }
          return runTool(res, 'audit_security', args, origin);
        }
        if (req.method === 'GET') {
          if (!query.code && !query.path) return sendJson(res, 400, { ok: false, error: 'Pass ?code= or ?path=.' }, origin);
          return runTool(res, 'audit_security', { code: query.code, path: query.path, filename: query.filename }, origin);
        }
        return sendJson(res, 405, { ok: false, error: 'Use POST or GET.' }, origin);
      }

      /* ---------------------------------------------------------- humanize */

      if (pathname === '/api/humanize') {
        if (req.method === 'POST') {
          const raw = await readBody(req, maxBodyBytes);
          const isJson = (req.headers['content-type'] || '').includes('json') || raw.trim().startsWith('{');
          const body = isJson ? parseBody(raw, 'application/json') : { text: raw };
          if (!body.text && !body.path) return sendJson(res, 400, { ok: false, error: 'Send `text` or a raw text body.' }, origin);
          return runTool(res, 'check_copy_humanizer', { text: body.text, path: body.path, rewrite: bool(body.rewrite, true) }, origin);
        }
        if (req.method === 'GET') {
          if (!query.text) return sendJson(res, 400, { ok: false, error: 'Pass ?text=.' }, origin);
          return runTool(res, 'check_copy_humanizer', { text: query.text, rewrite: bool(query.rewrite, true) }, origin);
        }
        return sendJson(res, 405, { ok: false, error: 'Use POST or GET.' }, origin);
      }

      /* ----------------------------------------------------------- palette */

      if (pathname === '/api/palette') {
        if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Use GET.' }, origin);
        return runTool(
          res,
          'suggest_palette',
          {
            mood: query.mood,
            harmony: query.harmony,
            seed: query.seed,
            mode: query.mode,
            hue: num(query.hue),
            contrast: query.contrast,
            includeTailwind: bool(query.includeTailwind, true)
          },
          origin
        );
      }

      /* -------------------------------------------------------------- hero */

      if (pathname === '/api/hero') {
        if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Use GET.' }, origin);
        return runTool(
          res,
          'suggest_hero_architecture',
          { id: query.id, index: num(query.index), seed: query.seed, includeCode: bool(query.includeCode, true) },
          origin
        );
      }

      /* --------------------------------------------------------- checklist */

      if (pathname === '/api/checklist') {
        if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Use GET.' }, origin);
        return runTool(res, 'get_craft_checklist', { area: query.area || 'all', format: query.format || 'markdown' }, origin);
      }

      /* ----------------------------------------------------- verify config */

      if (pathname === '/api/verify-config') {
        if (req.method !== 'POST') return sendJson(res, 405, { ok: false, error: 'Use POST.' }, origin);
        const body = parseBody(await readBody(req, maxBodyBytes), req.headers['content-type'] || '');
        if (!body.url && !body.dir) return sendJson(res, 400, { ok: false, error: 'Send `url` or `dir`.' }, origin);
        return runTool(res, 'generate_verify_config', body, origin);
      }

      /* -------------------------------------------------------------- stack */

      if (pathname === '/stack' || pathname === '/api/stack') {
        if (req.method === 'GET') {
          const args = {
            category: query.category || 'all',
            need: query.need || '',
            framework: query.framework || '',
            limit: num(query.limit),
            format: query.format || 'markdown'
          };
          return runTool(res, 'recommend_stack', args, origin);
        }
        if (req.method === 'POST') {
          const body = parseBody(await readBody(req, maxBodyBytes), req.headers['content-type'] || '');
          const args = {
            category: body.category || 'all',
            need: body.need || '',
            framework: body.framework || '',
            limit: num(body.limit),
            format: body.format || 'markdown'
          };
          return runTool(res, 'recommend_stack', args, origin);
        }
        return sendJson(res, 405, { ok: false, error: 'Use GET or POST.' }, origin);
      }

      /* -------------------------------------------------------------- gates */

      if (pathname === '/gates' || pathname === '/api/gates') {
        if (req.method !== 'GET') return sendJson(res, 405, { ok: false, error: 'Use GET.' }, origin);
        return runTool(res, 'list_gates', { id: query.id, format: query.format || 'markdown' }, origin);
      }

      /* -------------------------------------------------------------- 404 */

      return sendJson(res, 404, { ok: false, error: `No route for ${req.method} ${pathname}`, routes: '/' }, origin);
    } catch (error) {
      const status = error.statusCode || 500;
      const extra = status === 413 ? { connection: 'close' } : {};
      return sendJson(res, status, { ok: false, error: error.message || 'Internal error' }, origin, extra);
    }
  });

  server.on('clientError', (error, socket) => {
    if (socket.writable) socket.end('HTTP/1.1 400 Bad Request\r\n\r\n');
  });

  return server;
}

/**
 * Start the server. Resolves once it is listening.
 * @returns {Promise<{server: http.Server, port: number, host: string, url: string, close: () => Promise<void>}>}
 */
export async function startServer(options = {}) {
  const { port = Number(process.env.PORT || 8787), host = process.env.HOST || '127.0.0.1' } = options;
  const server = createUnslopServer(options);
  await new Promise((resolve, reject) => {
    server.once('error', reject);
    server.listen(port, host, resolve);
  });
  const address = server.address();
  const actualPort = typeof address === 'object' && address ? address.port : port;
  const displayHost = host === '0.0.0.0' || host === '::' ? '127.0.0.1' : host;
  return {
    server,
    port: actualPort,
    host,
    url: `http://${displayHost}:${actualPort}`,
    close: () => new Promise((resolve) => server.close(() => resolve()))
  };
}
