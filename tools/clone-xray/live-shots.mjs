#!/usr/bin/env node
// Clone X-Ray — screenshot a LIVE csb.app viewer (passes the CodeSandbox preview gate).
//
//   node tools/clone-xray/live-shots.mjs <live-url> [--out-dir downloads] [--prefix clone-xray-viewer]
//
// Writes <out-dir>/<prefix>-live.png (top of the live report) and
//        <out-dir>/<prefix>-recipes.png (hover recipes section, after clicking the nav link).

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE = path.resolve(__dirname, '..', '..');
const argv = process.argv.slice(2);
const url = argv.find((a) => a.startsWith('http'));
const outDir = path.resolve(argv.includes('--out-dir') ? argv[argv.indexOf('--out-dir') + 1] : path.join(WORKSPACE, 'downloads'));
const prefix = argv.includes('--prefix') ? argv[argv.indexOf('--prefix') + 1] : 'clone-xray-viewer';
if (!url) { console.log('usage: node live-shots.mjs <live-url> [--out-dir downloads] [--prefix clone-xray-viewer]'); process.exit(1); }
fs.mkdirSync(outDir, { recursive: true });

function resolvePlaywright() {
  const tryReq = (base) => { try { return createRequire(base)('playwright'); } catch { return null; } };
  let pw = tryReq(import.meta.url);
  if (pw) return pw;
  const cands = [process.env.CLONE_XRAY_PLAYWRIGHT, path.join(WORKSPACE, 'vellum-verify', 'node_modules', 'playwright')].filter(Boolean);
  try { for (const d of fs.readdirSync(WORKSPACE)) if (d.endsWith('-verify')) cands.push(path.join(WORKSPACE, d, 'node_modules', 'playwright')); } catch {}
  for (const c of cands) if (fs.existsSync(path.join(c, 'package.json'))) { const p = tryReq(path.join(c, 'package.json')); if (p) return p; }
  throw new Error('Playwright not found');
}
if (!process.env.PLAYWRIGHT_BROWSERS_PATH && fs.existsSync(path.join(WORKSPACE, 'tools', 'pw-browsers'))) process.env.PLAYWRIGHT_BROWSERS_PATH = path.join(WORKSPACE, 'tools', 'pw-browsers');
const libs = [path.join(WORKSPACE, 'tools', 'atklibs', 'root', 'usr', 'lib', 'x86_64-linux-gnu'), path.join(WORKSPACE, 'tools', 'atklibs', 'extra')].filter((p) => fs.existsSync(p));
if (libs.length) process.env.LD_LIBRARY_PATH = [libs.join(':'), process.env.LD_LIBRARY_PATH || ''].filter(Boolean).join(':');

const { chromium } = resolvePlaywright();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
let browser;
for (let k = 0; k < 8 && !browser; k++) {
  try {
    const b = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--renderer-process-limit=1', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-background-networking', '--num-raster-threads=1', '--hide-scrollbars'] });
    const c = await b.newContext({ viewport: { width: 1440, height: 900 } }); await c.newPage(); await c.close(); browser = b;
  } catch (e) { await sleep(2500 + k * 1200); }
}
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, deviceScaleFactor: 1 });
const page = await ctx.newPage();
const errs = [];
page.on('console', (m) => { if (m.type() === 'error' && !/codesandbox\.io|phishing|ERR_FAILED|status of 400/i.test(m.text())) errs.push(m.text().slice(0, 160)); });
page.on('pageerror', (e) => errs.push('PE: ' + e.message.slice(0, 160)));
await page.goto(url, { waitUntil: 'load', timeout: 60000 });
const gate = await page.waitForSelector('text=Yes, proceed to preview', { timeout: 4000 }).catch(() => null);
if (gate) { await gate.click().catch(() => {}); await page.waitForTimeout(3500); await page.waitForLoadState('load', { timeout: 20000 }).catch(() => {}); }
await page.waitForTimeout(1800);
const title = await page.title();
const info = await page.evaluate(() => ({ title: document.title, imgs: document.images.length, broken: [...document.images].filter((i) => !i.complete || !i.naturalWidth).length, sw: document.querySelectorAll('.swatch').length, fx: document.querySelectorAll('.fx').length, h: document.documentElement.scrollHeight }));
console.log('live page:', JSON.stringify(info));
const livePath = path.join(outDir, `${prefix}-live.png`);
await page.screenshot({ path: livePath });
console.log('saved', livePath);
// click the Hover nav link → recipes section
const navHover = page.locator('.nav a[href="#hover"]').first();
if (await navHover.count()) {
  await navHover.click();
} else {
  await page.evaluate(() => { const el = document.getElementById('hover'); if (el) el.scrollIntoView({ block: 'start', behavior: 'instant' }); });
}
await page.waitForTimeout(1400);
const atHover = await page.evaluate(() => { const h = document.getElementById('hover'); const r = h.getBoundingClientRect(); return { top: Math.round(r.top), scrollY: Math.round(scrollY), hash: location.hash }; });
console.log('hover section position:', JSON.stringify(atHover));
const recPath = path.join(outDir, `${prefix}-recipes.png`);
await page.screenshot({ path: recPath });
console.log('saved', recPath);
console.log('errors:', errs.length ? errs : 'none');
await ctx.close();
await browser.close();
