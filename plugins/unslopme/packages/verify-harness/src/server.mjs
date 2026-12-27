/**
 * Zero-dependency static file server used by `unslopme-verify --dir`.
 * Serves a directory over HTTP on localhost so the headless browser can load
 * the page exactly as a visitor would (correct MIME types, 404s, relative URLs).
 */
import http from 'node:http';
import { createReadStream } from 'node:fs';
import { stat } from 'node:fs/promises';
import path from 'node:path';

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.htm': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.map': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.gif': 'image/gif',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.ico': 'image/x-icon',
  '.woff': 'font/woff',
  '.woff2': 'font/woff2',
  '.ttf': 'font/ttf',
  '.otf': 'font/otf',
  '.mp4': 'video/mp4',
  '.webm': 'video/webm',
  '.mp3': 'audio/mpeg',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.pdf': 'application/pdf',
  '.glb': 'model/gltf-binary',
  '.gltf': 'model/gltf+json',
  '.ktx2': 'image/ktx2'
};

function safeJoin(root, requestPath) {
  let decoded;
  try {
    decoded = decodeURIComponent(requestPath.split('?')[0].split('#')[0]);
  } catch {
    return null;
  }
  const normalized = path.normalize(decoded).replace(/^(\.\.(\/|\\|$))+/, '');
  const filePath = path.join(root, normalized);
  const resolved = path.resolve(filePath);
  if (resolved !== root && !resolved.startsWith(root + path.sep)) return null;
  return resolved;
}

/**
 * Start a static file server.
 * @param {string} rootDir Directory to serve.
 * @param {{port?:number, host?:string, entry?:string}} [options]
 * @returns {Promise<{url:string, origin:string, port:number, root:string, close:()=>Promise<void>}>}
 */
export async function startStaticServer(rootDir, options = {}) {
  const root = path.resolve(rootDir);
  const host = options.host || '127.0.0.1';
  const port = Number.isInteger(options.port) ? options.port : 0;
  const entry = options.entry || '';

  const server = http.createServer(async (req, res) => {
    if (req.method !== 'GET' && req.method !== 'HEAD') {
      res.writeHead(405, { 'Content-Type': 'text/plain; charset=utf-8', Allow: 'GET, HEAD' });
      res.end('Method Not Allowed');
      return;
    }

    let filePath = safeJoin(root, req.url || '/');
    if (!filePath) {
      res.writeHead(400, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Bad Request');
      return;
    }

    try {
      let info = await stat(filePath);
      if (info.isDirectory()) {
        const indexPath = path.join(filePath, 'index.html');
        try {
          info = await stat(indexPath);
          filePath = indexPath;
        } catch {
          // Directory without index: render a tiny listing so debugging is easy.
          res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
          res.end(`<!doctype html><meta charset="utf-8"><title>Index of ${path.relative(root, filePath) || '/'}</title><h1>Index</h1><p>No index.html here. Point --entry at a file inside this directory.</p>`);
          return;
        }
      }

      const ext = path.extname(filePath).toLowerCase();
      const headers = {
        'Content-Type': MIME[ext] || 'application/octet-stream',
        'Content-Length': info.size,
        'Cache-Control': 'no-store',
        'Access-Control-Allow-Origin': '*'
      };
      res.writeHead(200, headers);
      if (req.method === 'HEAD') {
        res.end();
        return;
      }
      const stream = createReadStream(filePath);
      stream.on('error', () => {
        if (!res.headersSent) res.writeHead(500);
        res.end();
      });
      stream.pipe(res);
    } catch (error) {
      const missingFavicon = (req.url || '').startsWith('/favicon.ico');
      if (missingFavicon) {
        // Browsers request /favicon.ico on their own; answer quietly so the
        // console-error check only reports errors the page itself causes.
        res.writeHead(204);
        res.end();
        return;
      }
      res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end(`Not Found: ${req.url}`);
    }
  });

  await new Promise((resolve, reject) => {
    const onError = (err) => reject(err);
    server.once('error', onError);
    server.listen(port, host, () => {
      server.off('error', onError);
      resolve();
    });
  });

  const address = server.address();
  const actualPort = typeof address === 'object' && address ? address.port : port;
  const origin = `http://${host}:${actualPort}`;
  const url = entry ? `${origin}/${String(entry).replace(/^\/+/, '')}` : `${origin}/`;

  return {
    url,
    origin,
    port: actualPort,
    root,
    close: () =>
      new Promise((resolve) => {
        server.close(() => resolve());
        // Do not wait forever on keep-alive sockets.
        setTimeout(() => server.closeAllConnections?.(), 500).unref?.();
      })
  };
}
