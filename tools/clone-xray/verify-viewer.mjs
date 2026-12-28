#!/usr/bin/env node
// Clone X-Ray — verify a generated viewer.html (local file or live URL).
//
//   node tools/clone-xray/verify-viewer.mjs <viewer.html | https://…> [--shots <dir>] [--prefix name]
//
// Checks: 0 console/page errors, 0px horizontal overflow at 1440×900 and 390×844, CLS < 0.02,
// section content present, copy-button toast + hover-preview toggle actually work.
// Writes JSON to <shots>/<prefix>-verify.json and screenshots when --shots is set.

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE = path.resolve(__dirname, '..', '..');

function resolvePlaywright() {
  const tryReq = (base) => { try { return createRequire(base)('playwright'); } catch { return null; } };
  let pw = tryReq(import.meta.url);
  if (pw) return pw;
  const cands = [process.env.CLONE_XRAY_PLAYWRIGHT, path.join(WORKSPACE, 'vellum-verify', 'node_modules', 'playwright')].filter(Boolean);
  try { for (const d of fs.readdirSync(WORKSPACE)) if (d.endsWith('-verify')) cands.push(path.join(WORKSPACE, d, 'node_modules', 'playwright')); } catch {}
  for (const c of cands) if (fs.existsSync(path.join(c, 'package.json'))) { const p = tryReq(path.join(c, 'package.json')); if (p) return p; }
  throw new Error('Playwright not found — set CLONE_XRAY_PLAYWRIGHT');
}

if (!process.env.PLAYWRIGHT_BROWSERS_PATH && fs.existsSync(path.join(WORKSPACE, 'tools', 'pw-browsers'))) process.env.PLAYWRIGHT_BROWSERS_PATH = path.join(WORKSPACE, 'tools', 'pw-browsers');
const libs = [path.join(WORKSPACE, 'tools', 'atklibs', 'root', 'usr', 'lib', 'x86_64-linux-gnu'), path.join(WORKSPACE, 'tools', 'atklibs', 'extra')].filter((p) => fs.existsSync(p));
if (libs.length) process.env.LD_LIBRARY_PATH = [libs.join(':'), process.env.LD_LIBRARY_PATH || ''].filter(Boolean).join(':');

const argv = process.argv.slice(2);
const target = argv.find((a) => !a.startsWith('--') && !['--shots', '--prefix'].includes(argv[argv.indexOf(a) - 1]));
const shotsIdx = argv.indexOf('--shots');
const shotsDir = shotsIdx >= 0 ? path.resolve(argv[shotsIdx + 1]) : null;
const prefixIdx = argv.indexOf('--prefix');
const prefix = prefixIdx >= 0 ? argv[prefixIdx + 1] : 'viewer';
if (!target) { console.log('usage: node verify-viewer.mjs <viewer.html | https://…> [--shots <dir>] [--prefix name]'); process.exit(1); }
const url = /^https?:\/\//.test(target) ? target : 'file://' + path.resolve(target);
if (shotsDir) fs.mkdirSync(shotsDir, { recursive: true });

const { chromium } = resolvePlaywright();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
async function launch() {
  let last;
  for (let k = 0; k < 8; k++) {
    try {
      const b = await chromium.launch({ headless: true, args: ['--no-sandbox', '--disable-dev-shm-usage', '--renderer-process-limit=1', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-background-networking', '--num-raster-threads=1', '--hide-scrollbars'] });
      try { const c = await b.newContext(); await c.newPage(); await c.close(); return b; } catch (e) { last = e; await b.close().catch(() => {}); }
    } catch (e) { last = e; }
    await sleep(2500 + k * 1200);
  }
  throw last;
}

const CLS_INIT = `
  window.__cls = 0; window.__shifts = [];
  try {
    new PerformanceObserver((list) => {
      for (const e of list.getEntries()) { if (!e.hadRecentInput) { window.__cls += e.value; window.__shifts.push({ v: +e.value.toFixed(4), t: Math.round(e.startTime) }); } }
    }).observe({ type: 'layout-shift', buffered: true });
  } catch (e) {}
  window.__lcp = 0;
  try { new PerformanceObserver((l) => { const es = l.getEntries(); window.__lcp = Math.round(es[es.length - 1].startTime); }).observe({ type: 'largest-contentful-paint', buffered: true }); } catch (e) {}
`;

async function passGate(page) {
  const btn = await page.waitForSelector('text=Yes, proceed to preview', { timeout: 3000 }).catch(() => null);
  if (btn) { await btn.click().catch(() => {}); await page.waitForTimeout(3200); await page.waitForLoadState('load', { timeout: 20000 }).catch(() => {}); return true; }
  return false;
}

async function runProfile(browser, name, viewport, opts = {}) {
  const ctx = await browser.newContext({ viewport, deviceScaleFactor: opts.dsf || 1, isMobile: !!opts.mobile, hasTouch: !!opts.mobile });
  const page = await ctx.newPage();
  const consoleErrors = [], pageErrors = [];
  const isCsbHost = /csb\.app/.test(url);
  page.on('console', (m) => { if (m.type() === 'error') { const t = m.text(); if (!(isCsbHost && /codesandbox\.io|phishing|400|ERR_FAILED/i.test(t))) consoleErrors.push(t.slice(0, 200)); } });
  page.on('pageerror', (e) => pageErrors.push(String(e.message).slice(0, 200)));
  await page.addInitScript(CLS_INIT);
  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await passGate(page);
  await page.waitForTimeout(900);
  // initial measurements (before any scroll)
  const initial = await page.evaluate(() => ({
    scrollWidth: document.documentElement.scrollWidth, clientWidth: document.documentElement.clientWidth, innerWidth,
    bodyScrollWidth: document.body.scrollWidth, scrollHeight: document.documentElement.scrollHeight,
    cls: +window.__cls.toFixed(4), lcp: window.__lcp,
    title: document.title,
    counts: {
      swatches: document.querySelectorAll('#palette .swatch').length, neutrals: document.querySelectorAll('.nsw').length,
      fx: document.querySelectorAll('#hover .fx').length, compares: document.querySelectorAll('.compare').length,
      codes: document.querySelectorAll('.code pre').length, keyframes: document.querySelectorAll('.kf-grid .code').length,
      flags: document.querySelectorAll('.audit-grid .flag').length, secrows: document.querySelectorAll('.secrow').length,
      choreo: document.querySelectorAll('.chcard').length, shotsImg: document.querySelectorAll('#sightings img').length,
      imgs: document.images.length, imgsBroken: [...document.images].filter((i) => !i.complete || i.naturalWidth === 0).length,
      typeRows: document.querySelectorAll('.tbl-type tbody tr').length, auditScore: (document.querySelector('.bigscore') || {}).textContent || '',
    },
  }));
  // scroll through the whole page, then measure CLS + overflow again
  await page.evaluate(async () => { const H = document.documentElement.scrollHeight; const step = Math.round(innerHeight * 0.85); for (let y = 0; y <= H; y += step) { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 90)); } });
  await page.waitForTimeout(400);
  const afterScroll = await page.evaluate(() => ({ cls: +window.__cls.toFixed(4), shifts: window.__shifts.slice(0, 8), scrollWidth: document.documentElement.scrollWidth, scrollY: Math.round(scrollY), scrollHeight: document.documentElement.scrollHeight }));
  const overflowX = Math.max(initial.scrollWidth - initial.clientWidth, initial.scrollWidth - initial.innerWidth, afterScroll.scrollWidth - initial.clientWidth);

  const result = { name, viewport, overflowX: Math.max(0, overflowX), clsLoad: initial.cls, clsAfterScroll: afterScroll.cls, improvements: afterScroll.shifts, lcp: initial.lcp, counts: initial.counts, consoleErrors, pageErrors, shots: {} };

  // interaction tests (desktop only)
  if (!opts.mobile) {
    // 1. palette copy → toast appears
    await page.evaluate(() => document.querySelector('#palette .swatch .mini-btn').scrollIntoView({ block: 'center' }));
    await page.waitForTimeout(250);
    const hex = await page.evaluate(() => document.querySelector('#palette .swatch .mini-btn').getAttribute('data-copy'));
    const btn = page.locator('#palette .swatch .mini-btn').first();
    await btn.click();
    await page.waitForTimeout(250);
    const toast1 = await page.evaluate(() => ({ text: (document.getElementById('toast') || {}).textContent || '', on: !!(document.getElementById('toast') || {}).classList && document.getElementById('toast').classList.contains('on') }));
    result.interactions = { copySwatch: { copied: hex, toast: toast1.text, toastVisible: toast1.on } };
    // 2. compare toggle
    const cmp = page.locator('.compare').first();
    await cmp.scrollIntoViewIfNeeded();
    await page.waitForTimeout(250);
    const before = await cmp.evaluate((el) => el.classList.contains('is-on'));
    await cmp.click();
    await page.waitForTimeout(200);
    const after = await cmp.evaluate((el) => ({ on: el.classList.contains('is-on'), pressed: el.getAttribute('aria-pressed') }));
    await cmp.click();
    const after2 = await cmp.evaluate((el) => el.classList.contains('is-on'));
    result.interactions.compareToggle = { before, afterClick: after.on, ariaPressed: after.pressed, afterSecondClick: after2 };
    // 3. copy recipe code block → toast
    const codeBtn = page.locator('#hover .fx .code .copy').first();
    await codeBtn.scrollIntoViewIfNeeded();
    await page.waitForTimeout(200);
    await codeBtn.click();
    await page.waitForTimeout(250);
    const toast2 = await page.evaluate(() => ({ text: (document.getElementById('toast') || {}).textContent || '', on: document.getElementById('toast').classList.contains('on') }));
    result.interactions.copyRecipe = { toast: toast2.text, toastVisible: toast2.on };
    // 4. keyboard: focus compare + Enter toggles
    await cmp.focus();
    await page.keyboard.press('Enter');
    await page.waitForTimeout(150);
    result.interactions.compareKeyboard = await cmp.evaluate((el) => el.classList.contains('is-on'));
    await page.keyboard.press('Enter');
  }

  if (shotsDir) {
    await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
    await page.waitForTimeout(500);
    await page.screenshot({ path: path.join(shotsDir, `${prefix}-${name}-top.png`) });
    if (!opts.mobile) {
      await page.evaluate(() => document.getElementById('hover').scrollIntoView({ block: 'start', behavior: 'instant' }));
      await page.waitForTimeout(500);
      await page.screenshot({ path: path.join(shotsDir, `${prefix}-${name}-hover.png`) });
      await page.evaluate(() => document.getElementById('palette').scrollIntoView({ block: 'start', behavior: 'instant' }));
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(shotsDir, `${prefix}-${name}-palette.png`) });
      await page.evaluate(() => document.getElementById('motion').scrollIntoView({ block: 'start', behavior: 'instant' }));
      await page.waitForTimeout(400);
      await page.screenshot({ path: path.join(shotsDir, `${prefix}-${name}-motion.png`) });
    }
  }
  await ctx.close();
  return result;
}

const browser = await launch();
try {
  const results = [];
  results.push(await runProfile(browser, 'desktop', { width: 1440, height: 900 }, {}));
  results.push(await runProfile(browser, 'mobile', { width: 390, height: 844 }, { mobile: true, dsf: 2 }));
  const report = { url, verifiedAt: new Date().toISOString(), results, pass: results.every((r) => r.overflowX === 0 && r.consoleErrors.length === 0 && r.pageErrors.length === 0 && r.clsLoad < 0.02 && r.clsAfterScroll < 0.02 && r.counts.imgsBroken === 0 && r.counts.fx > 0 && r.counts.swatches > 0) };
  if (shotsDir) fs.writeFileSync(path.join(shotsDir, `${prefix}-verify.json`), JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 1));
  process.exit(report.pass ? 0 : 2);
} finally {
  await browser.close().catch(() => {});
}
