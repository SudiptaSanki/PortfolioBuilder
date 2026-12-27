#!/usr/bin/env node
/**
 * unslopme-server — start the HTTP / bot API.
 *
 *   unslopme-server                     listen on 127.0.0.1:8787
 *   unslopme-server --port 3001         pick a port
 *   unslopme-server --host 0.0.0.0      listen on every interface (containers)
 *   unslopme-server --cors https://app.example.com
 *   unslopme-server --max-body 1048576
 *
 * Environment: PORT, HOST, UNSLOPME_CORS_ORIGIN, UNSLOPME_MAX_BODY.
 */

import { startServer, NAME, VERSION } from '../src/http-server.js';

const HELP = `${NAME} ${VERSION}
Zero-dependency HTTP API for UnslopMe.

USAGE
  unslopme-server [--port 8787] [--host 127.0.0.1] [--cors <origin>] [--max-body <bytes>] [--quiet]

ENDPOINTS
  GET  /health
  POST /api/audit          { code } | { path } | raw HTML/CSS body
  POST /api/humanize       { text } | raw text body
  GET  /api/palette        ?mood=&harmony=&seed=&hue=&contrast=
  GET  /api/hero           ?id=&index=&seed=&includeCode=
  GET  /api/checklist      ?area=&format=
  POST /api/verify-config  { url, dir, outDir, ci }
  GET  /api/tools

EXAMPLES
  curl http://127.0.0.1:8787/health
  curl -X POST http://127.0.0.1:8787/api/audit -H 'content-type: application/json' \\
       -d '{"code":"<section class=\\"hero\\"><h1>Hello.</h1><img src=\\"x.png\\"></section>"}'
  curl 'http://127.0.0.1:8787/api/palette?mood=midnight-cobalt&harmony=split-complementary'
`;

function parseArgs(argv) {
  const options = { port: undefined, host: undefined, corsOrigin: undefined, maxBodyBytes: undefined, quiet: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    const next = () => argv[++i];
    if (arg === '--help' || arg === '-h') options.help = true;
    else if (arg === '--version' || arg === '-v') options.version = true;
    else if (arg === '--quiet' || arg === '-q') options.quiet = true;
    else if (arg === '--port' || arg === '-p') options.port = Number(next());
    else if (arg.startsWith('--port=')) options.port = Number(arg.split('=')[1]);
    else if (arg === '--host') options.host = next();
    else if (arg.startsWith('--host=')) options.host = arg.split('=')[1];
    else if (arg === '--cors') options.corsOrigin = next();
    else if (arg.startsWith('--cors=')) options.corsOrigin = arg.split('=')[1];
    else if (arg === '--max-body') options.maxBodyBytes = Number(next());
    else if (arg.startsWith('--max-body=')) options.maxBodyBytes = Number(arg.split('=')[1]);
    else options.unknown = arg;
  }
  return options;
}

async function main() {
  const options = parseArgs(process.argv.slice(2));
  if (options.help) {
    process.stdout.write(HELP);
    return;
  }
  if (options.version) {
    process.stdout.write(`${VERSION}\n`);
    return;
  }
  if (options.unknown) {
    process.stderr.write(`${NAME}: unknown argument "${options.unknown}"\n\n${HELP}`);
    process.exitCode = 2;
    return;
  }

  const running = await startServer({
    port: Number.isFinite(options.port) ? options.port : Number(process.env.PORT || 8787),
    host: options.host || process.env.HOST || '127.0.0.1',
    corsOrigin: options.corsOrigin || process.env.UNSLOPME_CORS_ORIGIN,
    maxBodyBytes: Number.isFinite(options.maxBodyBytes) ? options.maxBodyBytes : Number(process.env.UNSLOPME_MAX_BODY || undefined) || undefined
  });

  if (!options.quiet) {
    process.stdout.write(`${NAME} ${VERSION} listening on ${running.url}\n`);
    process.stdout.write(`  health   ${running.url}/health\n`);
    process.stdout.write(`  audit    POST ${running.url}/api/audit\n`);
    process.stdout.write(`  palette  GET  ${running.url}/api/palette\n`);
  }

  const shutdown = async (signal) => {
    if (!options.quiet) process.stdout.write(`\n${NAME}: ${signal} received, closing.\n`);
    await running.close();
    process.exit(0);
  };
  process.on('SIGINT', () => shutdown('SIGINT'));
  process.on('SIGTERM', () => shutdown('SIGTERM'));
}

main().catch((error) => {
  process.stderr.write(`${NAME}: fatal: ${error && error.stack ? error.stack : error}\n`);
  process.exit(1);
});
