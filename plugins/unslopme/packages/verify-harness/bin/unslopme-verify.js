#!/usr/bin/env node
/**
 * unslopme-verify — headless browser verification for UnslopMe-built pages.
 *
 * Exit codes:
 *   0  every error-level check passed
 *   1  at least one check failed (or a warning failed under --strict)
 *   2  usage / environment error (target, browser engine, filesystem)
 */
import { readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { runVerify, DEFAULT_VIEWPORTS } from '../src/verify.mjs';
import { formatHuman, formatJson } from '../src/report.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PKG = JSON.parse(readFileSync(path.join(HERE, '..', 'package.json'), 'utf8'));

const HELP = `unslopme-verify ${PKG.version} — headless browser verification for UnslopMe-built pages

Usage
  unslopme-verify --url <http://…> [options]
  unslopme-verify --dir <path> [options]

Target
  --url <url>            Page to verify (http/https).
  --dir <path>           Serve a local directory with the built-in zero-dependency
                         static server, verify it, then shut the server down.
  --entry <file>         File to open inside --dir (default: index.html).
  --port <n>             Port for the static server (default: random free port).

Checks
  --viewports <list>     Comma separated WxH list (default: 1440x900,390x844,844x390).
  --max-controls <n>     Max interactive controls tested per viewport (default: 12).
  --allow-destructive    Also click controls labelled delete/pay/unsubscribe/…
                         (off by default: a verification run must not spend data).
  --ignore-console <re>  Ignore console errors matching this regex (repeatable).
  --cookie <name=value>  Set a cookie on the target origin before the first load
                         (repeatable; for trust or consent gates).
  --strict               Treat warnings as failures.
  --timeout <ms>         Navigation timeout (default: 30000).
  --wait <ms>            Wait after each control click (default: 420).

Output
  --json                 Print one structured JSON report (nothing else on stdout).
  --output <file>        Also write the JSON report to a file.
  --screenshots <dir>    Save desktop.png, mobile.png, landscape.png in <dir>.
  --full-page            Screenshot the full page instead of the viewport.
  --quiet                Print only the final result line.

Browser
  --engine <name>        auto | playwright | puppeteer (default: auto).
  --executable <path>    Chromium executable to launch (useful in CI containers).

  Install one engine:
    npm i -D playwright && npx playwright install chromium
    npm i -D puppeteer
  Already installed elsewhere?
    UNSLOPME_MODULE_PATHS=/path/to/node_modules unslopme-verify …
  Puppeteer honors PUPPETEER_EXECUTABLE_PATH; Playwright honors
  PLAYWRIGHT_BROWSERS_PATH.

Exit codes
  0 pass · 1 verification failures · 2 usage or environment error

Examples
  unslopme-verify --dir ./dist --screenshots ./.verify
  unslopme-verify --url https://example.com --json > report.json
  unslopme-verify --dir . --entry sample.html --viewports 1440x900,390x844`;

function fail(message) {
  const error = new Error(message);
  error.code = 'USAGE';
  throw error;
}

function parseViewports(value) {
  const parts = String(value)
    .split(',')
    .map((p) => p.trim())
    .filter(Boolean);
  if (!parts.length) fail('--viewports needs at least one WxH pair.');
  return parts.map((part, index) => {
    const match = part.match(/^(\d+)\s*[x×]\s*(\d+)$/i);
    if (!match) fail(`Invalid viewport "${part}" — expected WxH, e.g. 1440x900.`);
    const width = Number(match[1]);
    const height = Number(match[2]);
    if (width < 120 || height < 120) fail(`Viewport ${part} is too small.`);
    const known = DEFAULT_VIEWPORTS.find((v) => v.width === width && v.height === height);
    return {
      name: known ? known.name : `custom-${index + 1}`,
      width,
      height
    };
  });
}

function parseArgs(argv) {
  const options = {
    ignoreConsole: [],
    cookies: [],
    json: false,
    quiet: false
  };
  const stack = [...argv];

  const takeValue = (flag, inline) => {
    if (inline !== undefined) return inline;
    const next = stack.shift();
    if (next === undefined || next.startsWith('--')) fail(`${flag} needs a value.`);
    return next;
  };

  while (stack.length) {
    const raw = stack.shift();
    if (!raw.startsWith('--')) {
      if (!options.url && /^https?:\/\//i.test(raw)) {
        options.url = raw;
        continue;
      }
      fail(`Unexpected argument "${raw}".`);
    }
    const eq = raw.indexOf('=');
    const name = (eq === -1 ? raw.slice(2) : raw.slice(2, eq)).trim();
    const inline = eq === -1 ? undefined : raw.slice(eq + 1);

    switch (name) {
      case 'help':
      case 'h':
        options.help = true;
        break;
      case 'version':
      case 'v':
        options.version = true;
        break;
      case 'url':
        options.url = takeValue('--url', inline);
        break;
      case 'dir':
        options.dir = takeValue('--dir', inline);
        break;
      case 'entry':
      case 'index':
        options.entry = takeValue('--entry', inline);
        break;
      case 'port':
        options.port = Number(takeValue('--port', inline));
        if (!Number.isInteger(options.port) || options.port < 0 || options.port > 65535) fail('--port must be 0-65535.');
        break;
      case 'viewports':
        options.viewports = parseViewports(takeValue('--viewports', inline));
        break;
      case 'max-controls':
        options.maxControls = Number(takeValue('--max-controls', inline));
        if (!Number.isInteger(options.maxControls) || options.maxControls < 0) fail('--max-controls must be a positive integer.');
        break;
      case 'allow-destructive':
        options.allowDestructive = true;
        break;
      case 'ignore-console':
        options.ignoreConsole.push(takeValue('--ignore-console', inline));
        break;
      case 'cookie': {
        const pair = takeValue('--cookie', inline);
        const at = pair.indexOf('=');
        if (at < 1) fail('--cookie needs name=value.');
        options.cookies.push({ name: pair.slice(0, at), value: pair.slice(at + 1) });
        break;
      }
      case 'strict':
        options.strict = true;
        break;
      case 'timeout':
        options.timeout = Number(takeValue('--timeout', inline));
        if (!Number.isInteger(options.timeout) || options.timeout < 1000) fail('--timeout must be at least 1000ms.');
        break;
      case 'wait':
        options.interactionWait = Number(takeValue('--wait', inline));
        if (!Number.isInteger(options.interactionWait) || options.interactionWait < 0) fail('--wait must be a non-negative integer.');
        break;
      case 'json':
        options.json = true;
        break;
      case 'output':
        options.output = takeValue('--output', inline);
        break;
      case 'screenshots':
        options.screenshots = takeValue('--screenshots', inline);
        break;
      case 'full-page':
        options.fullPage = true;
        break;
      case 'quiet':
        options.quiet = true;
        break;
      case 'engine':
        options.engine = takeValue('--engine', inline);
        if (!['auto', 'playwright', 'puppeteer'].includes(options.engine)) {
          fail('--engine must be auto, playwright or puppeteer.');
        }
        break;
      case 'executable':
        options.executablePath = takeValue('--executable', inline);
        break;
      case 'no-color':
        options.color = false;
        break;
      default:
        fail(`Unknown option --${name}. Run unslopme-verify --help.`);
    }
  }

  return options;
}

async function main() {
  let options;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    process.stderr.write(`${error.message}\n\n${HELP}\n`);
    process.exitCode = 2;
    return;
  }

  if (options.help) {
    process.stdout.write(`${HELP}\n`);
    return;
  }
  if (options.version) {
    process.stdout.write(`${PKG.version}\n`);
    return;
  }

  const report = await runVerify(options);

  if (options.output) {
    writeFileSync(path.resolve(options.output), formatJson(report) + '\n');
  }

  if (options.json) {
    process.stdout.write(formatJson(report) + '\n');
  } else {
    if (!options.quiet && process.stderr.isTTY) {
      process.stderr.write(`Verifying ${report.target.url} across ${report.viewports.length} viewports…\n`);
    }
    process.stdout.write(formatHuman(report, { quiet: options.quiet }) + '\n');
  }

  process.exitCode = report.passed ? 0 : 1;
}

main().catch((error) => {
  const message = String(error && error.message ? error.message : error);
  process.stderr.write(`unslopme-verify: ${message}\n`);
  process.exitCode = error && error.code === 'BAD_TARGET' ? 2 : 2;
});
