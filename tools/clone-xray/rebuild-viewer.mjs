#!/usr/bin/env node
// Clone X-Ray — rebuild viewer.html for an existing extraction folder from its JSON artifacts.
// Useful after editing lib/viewer.mjs, or to re-embed screenshots without re-crawling the target.
//
//   node tools/clone-xray/rebuild-viewer.mjs <extraction-dir> [--deploy]

import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { buildViewerHtml } from './lib/viewer.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE = path.resolve(__dirname, '..', '..');

function resolveSharp() {
  const tryReq = (p, base) => { try { return createRequire(base)(p); } catch { return null; } };
  let s = tryReq('sharp', import.meta.url);
  if (s) return s;
  try {
    for (const d of fs.readdirSync(path.join(WORKSPACE, 'templates'))) {
      const p = path.join(WORKSPACE, 'templates', d, 'node_modules', 'sharp');
      if (fs.existsSync(path.join(p, 'package.json'))) { s = tryReq(p, path.join(p, 'package.json')); if (s) return s; }
    }
  } catch {}
  return null;
}

const dir = process.argv[2];
if (!dir) { console.log('usage: node rebuild-viewer.mjs <extraction-dir>'); process.exit(1); }
const outDir = path.resolve(dir);
const spec = JSON.parse(fs.readFileSync(path.join(outDir, 'spec.json'), 'utf8'));
const tokensCss = fs.readFileSync(path.join(outDir, 'tokens.css'), 'utf8');
if (!spec.rebuildPrompt) { try { spec.rebuildPrompt = fs.readFileSync(path.join(outDir, 'REBUILD-PROMPT.txt'), 'utf8'); } catch {} }
const sharp = resolveSharp();
const html = await buildViewerHtml({ spec, tokensCss, reportMd: '', outDir, shotsDir: path.join(outDir, 'shots'), sharp, version: '1.0.0' });
fs.writeFileSync(path.join(outDir, 'viewer.html'), html);
console.log(`rebuilt ${path.join(outDir, 'viewer.html')} (${(html.length / 1024).toFixed(0)} KB)`);
