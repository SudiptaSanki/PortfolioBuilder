#!/usr/bin/env node
// Clone X-Ray — UI / hover / motion extraction CLI.
//
//   node tools/clone-xray/extract.mjs <url> [--out <dir>] [--name <slug>]
//        [--max-hover 20] [--max-scroll-steps 5] [--skip-mobile] [--full-max 5200] [--quiet]
//
// Launches headless Chromium (Playwright), captures screenshots, design tokens, hover effects,
// keyframes, scroll choreography, section blueprint + anti-slop audit, then writes:
//   shots/*.png · tokens.json · tokens.css · hover-effects.json · animations.json ·
//   blueprint.json · spec.json · REPORT.md · viewer.html (self-contained offline viewer)
//
// Rebrand boundary: this tool extracts the design system, layout grammar and motion mechanics for
// study. A rebuild must replace every name, line of copy, logo, photo and video (see REPORT.md).

import fs from 'node:fs';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

import { decodePng, diffImages } from './lib/png.mjs';
import { publicColor } from './lib/colors.mjs';
import * as pageFns from './lib/collect.mjs';
import {
  buildPalette, typographySummary, shapeSummary, analyzeHover, analyzeFocusDelta,
  analyzeScroll, buildAudit, buildTokensCss, buildHoverRecipe, parseTransitions, transitionSettleMs,
} from './lib/analysis.mjs';
import { writeReports, REBUILD_PROMPT } from './lib/report.mjs';
import { buildViewerHtml } from './lib/viewer.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WORKSPACE = path.resolve(__dirname, '..', '..');
const VERSION = '1.0.0';
const T0 = Date.now();
const log = (...a) => { if (!QUIET) console.log('[clone-xray]', ...a); };
let QUIET = false;

// ───────────────────────────────────────────── module resolution
function resolvePlaywright() {
  const tryReq = (base) => { try { return createRequire(base)('playwright'); } catch { return null; } };
  let pw = tryReq(import.meta.url);
  if (pw) return pw;
  const cands = [];
  if (process.env.CLONE_XRAY_PLAYWRIGHT) cands.push(process.env.CLONE_XRAY_PLAYWRIGHT);
  cands.push(path.join(WORKSPACE, 'vellum-verify', 'node_modules', 'playwright'));
  try {
    for (const d of fs.readdirSync(WORKSPACE)) {
      if (d.endsWith('-verify')) cands.push(path.join(WORKSPACE, d, 'node_modules', 'playwright'));
    }
  } catch {}
  for (const c of cands) {
    if (fs.existsSync(path.join(c, 'package.json'))) { const p = tryReq(path.join(c, 'package.json')); if (p) { log('playwright resolved from', c); return p; } }
  }
  throw new Error('Playwright not found. Set CLONE_XRAY_PLAYWRIGHT to a playwright package path, or npm i playwright in tools/clone-xray.');
}

function resolveSharp() {
  if (process.env.CLONE_XRAY_NO_SHARP) return null;
  const tryReq = (p, base) => { try { return createRequire(base)(p); } catch { return null; } };
  let s = tryReq('sharp', import.meta.url);
  if (s) return s;
  const cands = [path.join(WORKSPACE, 'templates', 'kova-systems-bento-nextjs', 'node_modules', 'sharp')];
  try {
    const tdir = path.join(WORKSPACE, 'templates');
    for (const d of fs.readdirSync(tdir)) { const p = path.join(tdir, d, 'node_modules', 'sharp'); if (fs.existsSync(path.join(p, 'package.json'))) { cands.unshift(p); if (cands.length > 12) break; } }
  } catch {}
  for (const c of cands) {
    if (fs.existsSync(path.join(c, 'package.json'))) { s = tryReq(c, path.join(c, 'package.json')); if (s) { return s; } }
  }
  return null;
}

function prepareEnv() {
  if (!process.env.PLAYWRIGHT_BROWSERS_PATH && fs.existsSync(path.join(WORKSPACE, 'tools', 'pw-browsers'))) process.env.PLAYWRIGHT_BROWSERS_PATH = path.join(WORKSPACE, 'tools', 'pw-browsers');
  const libs = [path.join(WORKSPACE, 'tools', 'atklibs', 'root', 'usr', 'lib', 'x86_64-linux-gnu'), path.join(WORKSPACE, 'tools', 'atklibs', 'extra')].filter((p) => fs.existsSync(p));
  if (libs.length) process.env.LD_LIBRARY_PATH = [libs.join(':'), process.env.LD_LIBRARY_PATH || ''].filter(Boolean).join(':');
}

// ───────────────────────────────────────────── args
function parseArgs(argv) {
  const a = { url: null, out: null, name: null, maxHover: 20, maxScrollSteps: 5, skipMobile: false, fullMax: 5200, allowLocal: false, quiet: false };
  const rest = [];
  for (let i = 0; i < argv.length; i++) {
    const t = argv[i];
    if (t === '--out') a.out = argv[++i];
    else if (t === '--name') a.name = argv[++i];
    else if (t === '--max-hover') a.maxHover = Math.max(0, parseInt(argv[++i], 10) || 0);
    else if (t === '--max-scroll-steps') a.maxScrollSteps = Math.max(1, parseInt(argv[++i], 10) || 5);
    else if (t === '--skip-mobile') a.skipMobile = true;
    else if (t === '--full-max') a.fullMax = Math.max(900, parseInt(argv[++i], 10) || 5200);
    else if (t === '--quiet') a.quiet = true;
    else if (t === '--allow-local') a.allowLocal = true;
    else if (t === '--help' || t === '-h') a.help = true;
    else rest.push(t);
  }
  a.url = rest[0] || null;
  return a;
}
const USAGE = `Clone X-Ray ${VERSION} — UI / hover / motion extraction CLI

Usage:
  node tools/clone-xray/extract.mjs <url> [options]

Options:
  --out <dir>               Output directory (default: ./clone-xray-<slug>)
  --name <slug>             Report slug / title suffix (default: hostname)
  --max-hover <n>           Interactive elements to hover-test (default 20, 0 skips)
  --max-scroll-steps <n>    Desktop scroll-step screenshots (default 5)
  --skip-mobile             Skip mobile (390×844) and landscape (844×390) heroes
  --full-max <px>           Cap for desktop-full.png height (default 5200)
  --quiet                   Less console chatter
  -h, --help                This help
`;

function slugify(s) {
  return String(s).toLowerCase().replace(/^https?:\/\//, '').replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'target';
}

// ───────────────────────────────────────────── shared utilities
function pngSize(buf) {
  if (!buf || buf.length < 24) return { w: 0, h: 0 };
  return { w: buf.readUInt32BE(16), h: buf.readUInt32BE(20) };
}

async function passInterstitial(page) {
  const sel = 'text=Yes, proceed to preview';
  const found = await page.waitForSelector(sel, { timeout: 2600, state: 'visible' }).catch(() => null);
  if (!found) return false;
  await found.click({ timeout: 5000 }).catch(() => {});
  await page.waitForTimeout(3200);
  await page.waitForLoadState('load', { timeout: 25000 }).catch(() => {});
  log('passed CodeSandbox anti-phishing interstitial');
  return true;
}

async function gotoAndSettle(page, url) {
  const notes = [];
  try { await page.goto(url, { waitUntil: 'load', timeout: 60000 }); } catch (e) { notes.push('goto load: ' + String(e.message).slice(0, 120)); }
  const passed = await passInterstitial(page);
  if (passed) await page.waitForTimeout(1200);
  await page.waitForLoadState('load', { timeout: 20000 }).catch(() => {});
  await page.waitForLoadState('networkidle', { timeout: 8000 }).catch(() => notes.push('networkidle timeout (third-party/long-poll requests still open)'));
  await page.waitForTimeout(900);
  return notes;
}

async function warmScroll(page) {
  await page.evaluate(async () => {
    const step = Math.round(innerHeight * 0.75);
    const max = document.documentElement.scrollHeight - innerHeight;
    for (let y = 0; y <= max; y += step) { window.scrollTo({ top: y, left: 0, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 150)); }
    window.scrollTo({ top: max, left: 0, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 380));
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    await new Promise((r) => setTimeout(r, 550));
  });
  await page.waitForTimeout(500);
}

async function captureFullCapped(page, context, { width, height, cap }) {
  const h = Math.min(height, cap);
  try {
    const client = await context.newCDPSession(page);
    const { data } = await client.send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: true, clip: { x: 0, y: 0, width, height: h, scale: 1 } });
    // NOTE: do NOT detach the CDP session here. In headless Chromium, detaching right after a
    // captureBeyondViewport screenshot leaves the renderer's hover state stuck and CSS :hover
    // rules stop applying for the rest of the session (verified: :hover matches but styles don't).
    return Buffer.from(data, 'base64');
  } catch (e) {
    log('CDP full capture failed, falling back to fullPage screenshot:', String(e.message).slice(0, 100));
    try {
      const buf = await page.screenshot({ fullPage: true, timeout: 30000 });
      return buf;
    } catch (e2) {
      log('fullPage screenshot failed too:', String(e2.message).slice(0, 100));
      return null;
    }
  }
}

function computeClip(rect, vw, vh, pad = 30) {
  const minW = Math.min(300, vw), minH = Math.min(120, vh);
  const w = Math.min(vw, Math.max(rect.w + pad * 2, minW));
  const h = Math.min(vh, Math.max(rect.h + pad * 2, minH));
  let x = Math.round(rect.x + rect.w / 2 - w / 2);
  let y = Math.round(rect.y + rect.h / 2 - h / 2);
  x = Math.max(0, Math.min(vw - w, x));
  y = Math.max(0, Math.min(vh - h, y));
  return { x, y, width: Math.round(w), height: Math.round(h) };
}

// Pointer target inside the part of the element that is actually on screen (tall cards may overflow the fold).
function centerPoint(rect, vw, vh) {
  const top = Math.max(rect.y, 0), bot = Math.min(rect.y + rect.h, vh);
  const y = bot - top > 20 ? (top + bot) / 2 : rect.y + rect.h / 2;
  const x = rect.x + rect.w / 2;
  return { x: Math.round(Math.min(vw - 3, Math.max(3, x))), y: Math.round(Math.min(vh - 3, Math.max(3, y))) };
}

async function focusViaTabs(page, id, maxTabs = 45) {
  await page.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
  for (let n = 0; n < maxTabs; n++) {
    await page.keyboard.press('Tab');
    const cur = await page.evaluate(() => (document.activeElement && document.activeElement.getAttribute ? document.activeElement.getAttribute('data-xray-hover') : null));
    if (cur === String(id)) return true;
  }
  // Fallback: programmatic focus (still yields :focus-visible on most Chromium builds after keyboard modality)
  await page.evaluate((i) => { const el = document.querySelector(`[data-xray-hover="${i}"]`); if (el) el.focus({ preventScroll: true }); }, id);
  const ok = await page.evaluate((i) => { const el = document.querySelector(`[data-xray-hover="${i}"]`); return !!el && document.activeElement === el; }, id);
  return ok;
}

const CS_DENY = /codesandbox\.io|\/phishing\b|phishing/i;

// Headless Chromium in a small container can crash at launch/context creation — retry with a health check.
async function launchBrowser(chromium) {
  const args = ['--no-sandbox', '--disable-dev-shm-usage', '--renderer-process-limit=1', '--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--disable-background-networking', '--num-raster-threads=1', '--hide-scrollbars'];
  let last;
  for (let k = 0; k < 8; k++) {
    try {
      const b = await chromium.launch({ headless: true, args, timeout: 60000 });
      try {
        const c = await b.newContext({ viewport: { width: 800, height: 600 } });
        const pg = await c.newPage();
        await pg.goto('about:blank', { timeout: 10000 }).catch(() => {});
        await c.close();
        return b;
      } catch (e) {
        last = e;
        await Promise.race([b.close().catch(() => {}), new Promise((r) => setTimeout(r, 6000))]);
      }
    } catch (e) { last = e; }
    log(`launch retry ${k + 1}/8: ${String(last && last.message).slice(0, 90)}`);
    await new Promise((r) => setTimeout(r, 2500 + k * 1200));
  }
  throw last;
}

async function newPageWithRetry(browser, opts) {
  let last;
  for (let k = 0; k < 4; k++) {
    try {
      const ctx = await browser.newContext(opts);
      const pg = await ctx.newPage();
      return { ctx, pg };
    } catch (e) { last = e; await new Promise((r) => setTimeout(r, 1200 + k * 800)); }
  }
  throw last;
}

// ───────────────────────────────────────────── main
async function main() {
  const args = parseArgs(process.argv.slice(2));
  if (args.help || !args.url) { console.log(USAGE); process.exit(args.help ? 0 : 1); }
  QUIET = args.quiet;
  let url = args.url;
  if (!/^https?:\/\//i.test(url)) url = 'https://' + url;
  const host = (() => { try { return new URL(url).hostname; } catch { return 'site'; } })();
  if (!args.allowLocal && /^(localhost|127\.|10\.|192\.168\.|169\.254\.|172\.(1[6-9]|2\d|3[01])\.|0\.0\.0\.0|\[?::1\]?$)/i.test(host)) {
    throw new Error(`Refusing to scan private/loopback host "${host}". Pass --allow-local to override.`);
  }
  const name = args.name || slugify(host);
  const outDir = path.resolve(args.out || path.join(process.cwd(), `clone-xray-${slugify(name === host ? host : name + '-' + host)}`));
  const shotsDir = path.join(outDir, 'shots');
  fs.mkdirSync(shotsDir, { recursive: true });
  log(`Clone X-Ray ${VERSION} → ${url}`);
  log(`output: ${outDir}`);

  prepareEnv();
  const { chromium } = resolvePlaywright();
  const sharp = resolveSharp();
  log('sharp:', sharp ? 'available (JPEG embed + resize)' : 'not found (PNG embeds)');

  const browser = await launchBrowser(chromium);

  const notes = [];
  const screenshots = []; // {file, kind, w, h, caption, bytes}
  const VW = 1440, VH = 900;
  let context, page;

  const recordShot = (file, kind, caption, buf) => {
    const s = pngSize(buf);
    screenshots.push({ file, kind, caption, w: s.w, h: s.h, bytes: buf.length });
    log(`shot ${file} (${s.w}×${s.h}, ${Math.round(buf.length / 1024)} KB)`);
  };

  try {
    ({ ctx: context, pg: page } = await newPageWithRetry(browser, { viewport: { width: VW, height: VH }, deviceScaleFactor: 1, locale: 'en-US' }));
    const consoleErrors = [], pageErrors = [], failedRequests = [];
    page.on('console', (m) => { if (m.type() === 'error') consoleErrors.push(m.text().slice(0, 220)); });
    page.on('pageerror', (e) => pageErrors.push(String(e.message).slice(0, 220)));
    page.on('requestfailed', (r) => failedRequests.push(`${r.method()} ${r.url().slice(0, 120)} — ${(r.failure() && r.failure().errorText) || 'failed'}`));

    const navNotes = await gotoAndSettle(page, url);
    notes.push(...navNotes);
    await page.evaluate(pageFns.installHelpers);
    // Warm scroll: trigger IntersectionObserver reveals, lazy images, sticky headers
    await warmScroll(page);
    const meta0 = await page.evaluate(pageFns.collectMeta);
    log(`loaded "${meta0.title}" · ${meta0.domNodes} nodes · ${meta0.scrollHeight}px tall · hover:hover=${meta0.media.hover} pointer:fine=${meta0.media.pointerFine}`);
    if (meta0.media.hover === false) notes.push('Headless context reported (hover: hover) = false — hover-only @media rules will not apply.');
    if (!meta0.title || /codesandbox preview/i.test(meta0.title)) notes.push('Page title still looks like the preview gate — extraction may be incomplete.');

    const pageMetrics = { title: meta0.title, url: meta0.url, scrollHeight: meta0.scrollHeight, nodes: meta0.domNodes };
    const maxScroll = Math.max(0, meta0.scrollHeight - VH);

    // ── 1. Desktop screenshots ────────────────────────────────────────────────
    await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
    await page.waitForTimeout(650);
    let buf = await page.screenshot({ type: 'png' });
    fs.writeFileSync(path.join(shotsDir, 'desktop-hero.png'), buf);
    recordShot('shots/desktop-hero.png', 'hero', `Desktop hero at 1440×900 — ${meta0.title}`, buf);

    const scrollSteps = [];
    const N = args.maxScrollSteps;
    for (let i = 1; i <= N; i++) {
      const y = Math.round((maxScroll * i) / N);
      await page.evaluate((yy) => window.scrollTo({ top: yy, left: 0, behavior: 'instant' }), y);
      await page.waitForTimeout(720);
      buf = await page.screenshot({ type: 'png' });
      const rel = `shots/desktop-scroll-${i}.png`;
      fs.writeFileSync(path.join(outDir, rel), buf);
      const label = await page.evaluate(() => { const el = document.elementFromPoint(innerWidth / 2, innerHeight / 2); const h = el && el.closest('section, header, footer'); const hh = h && h.querySelector('h1,h2,h3'); return hh ? (hh.innerText || '').trim().replace(/\s+/g, ' ').slice(0, 50) : ''; });
      scrollSteps.push({ index: i, y, pct: Math.round((i / N) * 100), file: rel, heading: label });
      recordShot(rel, 'scroll', `Scroll step ${i}/${N} — y=${y}px (${Math.round((i / N) * 100)}%)${label ? ' — ' + label : ''}`, buf);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
    await page.waitForTimeout(400);

    const fullBuf = await captureFullCapped(page, context, { width: VW, height: meta0.scrollHeight, cap: args.fullMax });
    if (fullBuf) {
      fs.writeFileSync(path.join(shotsDir, 'desktop-full.png'), fullBuf);
      const caption = `Full desktop page (${VW}×${Math.min(meta0.scrollHeight, args.fullMax)}${meta0.scrollHeight > args.fullMax ? `, capped from ${meta0.scrollHeight}` : ''})`;
      recordShot('shots/desktop-full.png', 'full', caption, fullBuf);
    } else notes.push('desktop-full.png could not be captured (page too tall for headless capture) — scroll steps cover the page.');

    // ── 2. Tokens, animations base, blueprint ────────────────────────────────
    log('extracting tokens…');
    const rawTokens = await page.evaluate(pageFns.collectTokens);
    log('extracting CSSOM / animations…');
    const animBase = await page.evaluate(pageFns.collectAnimationsBase);
    log('extracting blueprint + audit…');
    const blueprintDom = await page.evaluate(pageFns.collectBlueprint);

    const palette = buildPalette(rawTokens);
    const typography = typographySummary(rawTokens);
    const shape = shapeSummary(rawTokens);
    // Merge page-declared custom properties from CSSOM (:root rules) with computed ones; CSSOM carries the originals.
    {
      const varMap = new Map();
      for (const v of animBase.cssVars) if (!varMap.has(v.name)) varMap.set(v.name, { name: v.name, value: v.value, source: v.file || 'cssom' });
      for (const v of shape.customProperties) if (!varMap.has(v.name)) varMap.set(v.name, { name: v.name, value: v.value, source: 'computed' });
      shape.customProperties = [...varMap.values()];
    }
    log(`palette: ${palette.uniqueColors} unique colours · ${palette.roles.surfaces.length + 2} role tokens · ${palette.roles.accents.length} accents · ${animBase.keyframes.length} @keyframes · ${animBase.webAnimations.length} live animations`);

    // ── 3. Scroll choreography sampling ──────────────────────────────────────
    log('sampling scroll choreography…');
    await page.evaluate(() => window.scrollTo({ top: 0, left: 0, behavior: 'instant' }));
    await page.waitForTimeout(450);
    const tracked = await page.evaluate(pageFns.markScrollTracked, 44);
    const sampleCount = 8;
    const scrollSamples = [];
    for (let i = 0; i <= sampleCount; i++) {
      const y = Math.round((maxScroll * i) / sampleCount);
      await page.evaluate(pageFns.jumpTo, y);
      await page.waitForTimeout(480);
      scrollSamples.push(await page.evaluate(pageFns.measureScrollTracked));
    }
    await page.evaluate(pageFns.jumpTo, 0);
    await page.waitForTimeout(450);
    const scrollChoreo = analyzeScroll(tracked, scrollSamples);
    log(`scroll: ${tracked.candidates} candidates, ${tracked.tracked.length} tracked, ${scrollChoreo.changedCount} change with scroll`);

    // Video scrub hint: sample currentTime twice
    let videoHint = [];
    if (animBase.video.length) {
      const v1 = await page.evaluate(pageFns.sampleVideos);
      await page.waitForTimeout(420);
      const v2 = await page.evaluate(pageFns.sampleVideos);
      videoHint = v1.map((v, i) => ({ ...animBase.video[i], playing: v2[i] && Math.abs(v2[i].t - v.t) > 0.01, scrubHint: v.paused && animBase.video[i].autoplay === false ? 'paused at t=' + v.t.toFixed(2) + ' — candidate for scroll-scrubbed playback' : 'ambient playback' }));
    }

    // ── 4. Hover testing ─────────────────────────────────────────────────────
    const hoverEffects = [];
    const unchanged = [];
    const hoverMedia = meta0.media;
    let discovered = 0, testedCount = 0;
    if (args.maxHover > 0) {
      const disc = await page.evaluate(pageFns.discoverInteractives, args.maxHover);
      discovered = disc.discovered;
      testedCount = disc.selected.length;
      log(`hover: ${disc.discovered} interactive candidates, testing top ${disc.selected.length}`);
      let effectNo = 0;
      const DEBUG = !!process.env.CLONE_XRAY_DEBUG;
      for (const cand of disc.selected) {
        const i = cand.i;
        try {
          await page.mouse.move(2, 2);
          await page.waitForTimeout(150);
          await page.evaluate(pageFns.jumpTo, 0);
          await page.waitForTimeout(240);
          const prep = await page.evaluate(pageFns.prepareHoverTarget, i);
          if (!prep) continue;
          await page.waitForTimeout(480);
          await page.mouse.move(2, 2);
          await page.waitForTimeout(150);
          const rest = await page.evaluate(pageFns.snapshotHoverState, i);
          if (!rest) continue;
          const restRect = { x: rest.rect.x, y: rest.rect.y, w: rest.rect.w, h: rest.rect.h };
          const clip = computeClip(restRect, rest.vw, rest.vh, 30);
          const restPng = await page.screenshot({ clip, type: 'png' });
          const cp = centerPoint(restRect, rest.vw, rest.vh);
          const cx = cp.x, cy = cp.y;
          const hit = await page.evaluate(([x, y, id]) => { const el = document.elementFromPoint(x, y); const t = document.querySelector(`[data-xray-hover="${id}"]`); return !!el && !!t && (el === t || t.contains(el) || el.contains(t)); }, [cx, cy, i]);
          await page.mouse.move(cx, cy, { steps: 5 });
          const trans = parseTransitions(rest.style);
          const settle = Math.max(transitionSettleMs(trans), 380);
          await page.waitForTimeout(settle);
          let hover = await page.evaluate(pageFns.snapshotHoverState, i);
          if (hover && !hover.hovered) {
            // pointer may have slipped off after a layout shift — retry once at the element's current visible centre
            const hp = centerPoint({ x: hover.rect.x, y: hover.rect.y, w: hover.rect.w, h: hover.rect.h }, rest.vw, rest.vh);
            await page.mouse.move(hp.x, hp.y, { steps: 3 });
            await page.waitForTimeout(settle);
            hover = await page.evaluate(pageFns.snapshotHoverState, i);
          }
          if (DEBUG) log(`debug hover i=${i} ${cand.selector} scrollY=${rest.docScroll} rect=${JSON.stringify(restRect)} prepHit=${prep.hit} hit=${hit} hovered=${hover && hover.hovered} restColor=${rest.style.color} hovColor=${hover && hover.style.color} restT=${rest.style.transform} hovT=${hover && hover.style.transform}`);
          const hoverPng = await page.screenshot({ clip, type: 'png' });
          const diff = diffImages(restPng, hoverPng, { threshold: 26 });
          const analysis = analyzeHover({ rest, hover, meta: hoverMedia });
          const onlyMicro = analysis.effectTypes.length > 0 && analysis.effectTypes.every((t) => t === 'pointer-micro-shift');
          const hasRealDelta = analysis.hasDelta && !onlyMicro;
          const visibleChange = hasRealDelta || (!onlyMicro && analysis.effectTypes.length > 0 && diff.diffPct >= 0.2);
          const base = {
            i, tag: cand.tag, selector: cand.selector, path: cand.path, text: cand.text, section: cand.section, docY: cand.docY,
            cursor: cand.cursor, hitTarget: hit,
          };

          if (visibleChange) {
            effectNo++;
            const entry = {
              ...base, effectNo, state: 'hover', effectTypes: analysis.effectTypes, diffPct: diff.diffPct, meanDiff: diff.meanAbs, changedPx: diff.changedPx, diffBbox: diff.bbox,
              clip, transitions: analysis.transitions, pseudoTransitions: analysis.pseudoTransitions, settleMs: settle,
              deltas: analysis.deltas, beforeActive: analysis.beforeActive, afterActive: analysis.afterActive,
              hoverCheck: { hovered: hover.hovered },
              screenshots: { rest: `shots/hover-${effectNo}-rest.png`, hover: `shots/hover-${effectNo}-hover.png` },
            };
            entry.recipe = buildHoverRecipe(entry);
            if (diff.diffPct >= 8 && entry.effectTypes.every((t) => t === 'outline-ring' || t === 'radius')) entry.aside = 'Large pixel delta — this state also changes surrounding content (ancestor or JS-driven state) beyond the element\'s own computed styles.';
            fs.writeFileSync(path.join(shotsDir, `hover-${effectNo}-rest.png`), restPng);
            fs.writeFileSync(path.join(shotsDir, `hover-${effectNo}-hover.png`), hoverPng);
            hoverEffects.push(entry);
            log(`hover #${effectNo} ${cand.selector} "${cand.text.slice(0, 26)}" → [${entry.effectTypes.join(', ')}] Δ${diff.diffPct}% ${transit(trans)}`);
            await page.mouse.move(2, 2);
            await page.waitForTimeout(120);
            continue;
          }

          // Zero hover delta → test keyboard focus-visible
          await page.mouse.move(2, 2);
          await page.waitForTimeout(200);
          const focusedOk = await focusViaTabs(page, i, 45);
          let focusResult = { focusedOk, changed: false };
          if (focusedOk) {
            await page.waitForTimeout(260);
            const f = await page.evaluate(pageFns.snapshotHoverState, i);
            const fRect = { x: f.rect.x, y: f.rect.y, w: f.rect.w, h: f.rect.h };
            const fclip = computeClip(fRect, f.vw, f.vh, 30);
            const fPng = await page.screenshot({ clip: fclip, type: 'png' });
            const fdiff = diffImages(restPng, fPng, { threshold: 26 });
            const fa = analyzeFocusDelta(rest, f);
            if (fdiff.diffPct >= 0.02 || fa.hasDelta) {
              effectNo++;
              const entry = {
                ...base, effectNo, state: 'focus-visible', effectTypes: fa.effectTypes.length ? fa.effectTypes : ['outline-ring'], diffPct: fdiff.diffPct, meanDiff: fdiff.meanAbs, changedPx: fdiff.changedPx, diffBbox: fdiff.bbox,
                clip: fclip, transitions: fa.transitions, pseudoTransitions: fa.pseudoTransitions, settleMs: 0,
                deltas: fa.deltas, beforeActive: false, afterActive: false, focusCheck: { focusVisible: f.focusVisible, focused: f.focused },
                screenshots: { rest: `shots/hover-${effectNo}-rest.png`, hover: `shots/hover-${effectNo}-focus.png` },
              };
              entry.recipe = buildHoverRecipe(entry);
              if (fdiff.diffPct >= 8 && entry.effectTypes.every((t) => t === 'outline-ring' || t === 'radius')) entry.aside = 'Large pixel delta — this state also changes surrounding content (ancestor or JS-driven state) beyond the element\'s own computed styles.';
              fs.writeFileSync(path.join(shotsDir, `hover-${effectNo}-rest.png`), restPng);
              fs.writeFileSync(path.join(shotsDir, `hover-${effectNo}-focus.png`), fPng);
              hoverEffects.push(entry);
              focusResult.changed = true;
              log(`hover #${effectNo} ${cand.selector} — no mouse delta → focus-visible [${entry.effectTypes.join(', ')}] Δ${fdiff.diffPct}%`);
            }
          }
          await page.evaluate(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); });
          await page.keyboard.press('Escape').catch(() => {});
          if (!focusResult.changed) {
            const reason = onlyMicro ? 'only a sub-pixel pointer-follow transform (magnetic micro-shift) — no hover style effect' : (analysis.hasDelta ? 'computed delta below visibility threshold' : (diff.diffPct >= 0.5 ? 'pixel change comes from an ancestor or sibling hover state — this element has no rest→hover style delta of its own' : 'no visual delta on mouse hover or keyboard focus-visible'));
            unchanged.push({ i, selector: cand.selector, text: cand.text, section: cand.section, reason, hoverDiffPct: diff.diffPct, hovered: hover && hover.hovered, focusedOk: focusResult.focusedOk, hitTarget: hit });
          }
        } catch (e) {
          unchanged.push({ i, selector: cand.selector, text: cand.text, reason: 'test error: ' + String(e.message).slice(0, 120) });
          await page.mouse.move(2, 2).catch(() => {});
        }
      }
      await page.evaluate(() => { document.querySelectorAll('[data-xray-hover]').forEach((e) => e.removeAttribute('data-xray-hover')); });
    } else notes.push('Hover testing skipped (--max-hover 0).');

    const hoverChangedHover = hoverEffects.filter((e) => e.state === 'hover').length;
    const hoverChangedFocus = hoverEffects.filter((e) => e.state === 'focus-visible').length;
    const hoverTypes = {};
    for (const e of hoverEffects) for (const t of e.effectTypes) hoverTypes[t] = (hoverTypes[t] || 0) + 1;
    log(`hover done: ${hoverEffects.length} effects (${hoverChangedHover} hover, ${hoverChangedFocus} focus-visible), ${unchanged.length} unchanged`);

    // Register hover crops in the screenshot manifest so REPORT.md and the viewer can list them.
    for (const h of hoverEffects) {
      for (const rel of [h.screenshots.rest, h.screenshots.hover]) {
        try {
          const bufH = fs.readFileSync(path.join(outDir, rel));
          const sz = pngSize(bufH);
          screenshots.push({ file: rel, kind: 'hover', caption: `${h.state === 'focus-visible' ? 'Focus-visible' : 'Hover'} #${h.effectNo} — ${h.selector}${h.text ? ' "' + h.text.slice(0, 30) + '"' : ''} · ${rel.includes('-rest') ? 'rest' : h.state}`, w: sz.w, h: sz.h, bytes: bufH.length });
        } catch {}
      }
    }

    // Clean helper attributes from the live DOM (tracked) before mobile recon
    const filteredConsoleErrors = consoleErrors.filter((t) => !CS_DENY.test(t));
    const filteredFailed = failedRequests.filter((t) => !CS_DENY.test(t));

    // ── 5. Mobile + landscape ────────────────────────────────────────────────
    const mobile = { captured: false };
    if (!args.skipMobile) {
      const shotsToTake = [['mobile-hero', 'Mobile hero at 390×844', { width: 390, height: 844 }], ['landscape-hero', 'Landscape hero at 844×390', { width: 844, height: 390 }]];
      for (const [file, caption, vp] of shotsToTake) {
        let mctx;
        try {
          const mpair = await newPageWithRetry(browser, { viewport: vp, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'en-US' });
          mctx = mpair.ctx;
          const mp = mpair.pg;
          await gotoAndSettle(mp, url);
          await mp.evaluate(pageFns.installHelpers);
          await mp.evaluate(async () => { const step = Math.round(innerHeight * 0.8); const max = document.documentElement.scrollHeight - innerHeight; for (let y = 0; y <= max; y += step) { window.scrollTo({ top: y, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 120)); } window.scrollTo({ top: 0, behavior: 'instant' }); await new Promise((r) => setTimeout(r, 500)); });
          await mp.waitForTimeout(600);
          const mbuf = await mp.screenshot({ type: 'png' });
          fs.writeFileSync(path.join(shotsDir, `${file}.png`), mbuf);
          recordShot(`shots/${file}.png`, file.startsWith('mobile') ? 'mobile' : 'landscape', caption, mbuf);
          const minfo = await mp.evaluate(() => ({ scrollWidth: document.documentElement.scrollWidth, innerWidth, scrollHeight: document.documentElement.scrollHeight, hoverMedia: matchMedia('(hover: hover)').matches, pointerCoarse: matchMedia('(pointer: coarse)').matches, h1: (document.querySelector('h1') || {}).innerText || '' }));
          mobile[file] = { viewport: vp, ...minfo, overflowX: Math.max(0, minfo.scrollWidth - minfo.innerWidth) };
          await mctx.close();
        } catch (e) {
          notes.push(`${file} capture failed: ${String(e.message).slice(0, 120)}`);
          if (mctx) await mctx.close().catch(() => {});
        }
      }
      mobile.captured = true;
    }

    // ── 6. Assemble artifacts ────────────────────────────────────────────────
    const extractedAt = new Date().toISOString();
    const meta = {
      generator: `clone-xray ${VERSION}`,
      name,
      url: meta0.url || url,
      title: meta0.title || name,
      description: meta0.description,
      lang: meta0.lang,
      themeColor: meta0.themeColor,
      extractedAt,
      viewport: { width: VW, height: VH },
      scrollHeight: meta0.scrollHeight,
      domNodes: meta0.domNodes,
      media: meta0.media,
      devicePixelRatio: 1,
      headless: true,
      browser: 'Playwright headless Chromium (SwiftShader)',
      notes,
      consoleErrors: { total: consoleErrors.length, filtered: filteredConsoleErrors.slice(0, 12) },
      pageErrors: pageErrors.slice(0, 12),
      failedRequests: { total: failedRequests.length, filtered: filteredFailed.slice(0, 12) },
      screenshots: screenshots.map((s) => ({ file: s.file, kind: s.kind, caption: s.caption, w: s.w, h: s.h, bytes: s.bytes })),
      scrollSteps,
      mobile,
      durationMs: Date.now() - T0,
    };

    const tokens = {
      meta: { url: meta.url, title: meta.title, extractedAt, viewport: meta.viewport },
      palette: palette.palette,
      roles: { bg: pubRole(palette.roles.bg), surfaces: palette.roles.surfaces.map(pubRole), ink: palette.roles.ink.map(pubRole), accents: palette.roles.accents.map(pubRole), borders: palette.roles.borders.map(pubRole) },
      contrast: palette.contrast,
      uniqueColors: palette.uniqueColors,
      typography,
      shape,
      raw: {
        colors: rawTokens.colors, typographyScale: rawTokens.typographyScale, spacing: rawTokens.spacing, radii: rawTokens.radii,
        shadows: rawTokens.shadows, backdropFilters: rawTokens.backdropFilters, grids: rawTokens.grids, maxWidths: rawTokens.maxWidths,
        customProperties: rawTokens.customProperties, visibleElements: rawTokens.visibleElements,
      },
    };

    const animations = {
      meta: { url: meta.url, extractedAt, hoverMedia: meta0.media.hover, pointerFine: meta0.media.pointerFine },
      keyframes: animBase.keyframes,
      webAnimations: animBase.webAnimations,
      inventory: animBase.inventory,
      scrollBehavior: animBase.scroll,
      scrollChoreography: scrollChoreo,
      canvas: animBase.canvas,
      video: videoHint.length ? videoHint : animBase.video,
      svg: animBase.svg,
      preloaders: animBase.preloaders,
      customCursor: { html: animBase.scroll.htmlCursor, body: animBase.scroll.bodyCursor, urlCursors: animBase.inventory.cursorUrl, pointerCursorElements: animBase.inventory.pointerCursor, grabElements: animBase.inventory.grab },
      libraries: animBase.libraries,
      resources: animBase.resources,
      stylesheets: animBase.sheets,
      fontFaces: animBase.fontFaces,
      mediaQueries: animBase.mediaQueries,
      cssSignals: {
        hoverRules: animBase.hoverRules, easeIn: animBase.easeIn, scaleZero: animBase.scaleZero, gridDecls: animBase.gridDecls, cssVars: animBase.cssVars,
        reducedMotionRules: animBase.reducedMotionRules, focusVisibleRules: animBase.focusVisibleRules, tapHighlightRules: animBase.tapHighlightRules, textWrapRules: animBase.textWrapRules, tabularRules: animBase.tabularRules,
        accessibleRuleCount: animBase.accessibleRuleCount, blockedSheets: animBase.blockedSheets, totalSheets: animBase.totalSheets, fixedBackground: animBase.fixedBackground,
      },
    };

    const audit = buildAudit({ meta, anim: animBase, blueprint: blueprintDom });
    const blueprint = {
      meta: { url: meta.url, title: meta.title, extractedAt, viewport: meta.viewport, scrollHeight: meta.scrollHeight },
      counts: blueprintDom.counts,
      heroHeading: blueprintDom.heroHeading,
      sections: blueprintDom.sections,
      headings: blueprintDom.headings,
      mediaList: blueprintDom.mediaList,
      layout: blueprintDom.layout,
      audit,
      domAuditRaw: blueprintDom.audit,
    };

    const hoverEffectsJson = {
      meta: {
        url: meta.url, extractedAt,
        methodology: 'Computed styles snapshotted at rest and after a real mouse move (page.mouse.move to element centre, transition-settle wait), plus ::before/::after pseudo-element snapshots. Cropped screenshots before/after are pixel-diffed. Elements with zero hover delta were retried with keyboard Tab focus (:focus-visible).',
        hoverMediaQuery: { hover: meta0.media.hover, anyHover: meta0.media.anyHover, pointerFine: meta0.media.pointerFine, note: meta0.media.hover ? 'Headless Chromium on this host reports (hover: hover) = true, so hover-only @media rules apply. Real touch devices will not run these effects.' : 'Headless Chromium reported (hover: hover) = false — hover-only @media rules were NOT applied during this run.' },
        discoverSelector: 'a[href], button, [role=button], [role=link], [role=tab], summary, input[type=submit], input[type=button], [class*=btn|card|tile|chip|pill|tab]',
        candidatesDiscovered: discovered, tested: testedCount,
        changed: hoverEffects.length, changedOnHover: hoverChangedHover, changedOnFocusVisible: hoverChangedFocus, unchanged: unchanged.length,
        classificationCounts: hoverTypes,
      },
      effects: hoverEffects,
      unchanged,
    };

    const spec = {
      generator: `clone-xray ${VERSION}`,
      extractedAt,
      name, meta, tokens, hoverEffects: hoverEffectsJson, animations, blueprint,
      files: ['shots/', 'tokens.json', 'tokens.css', 'hover-effects.json', 'animations.json', 'blueprint.json', 'spec.json', 'REPORT.md', 'viewer.html'],
    };

    const tokensCss = buildTokensCss({ meta, palette, typography, shape, animations, audit });
    fs.writeFileSync(path.join(outDir, 'tokens.json'), JSON.stringify(tokens, null, 2));
    fs.writeFileSync(path.join(outDir, 'tokens.css'), tokensCss);
    fs.writeFileSync(path.join(outDir, 'hover-effects.json'), JSON.stringify(hoverEffectsJson, null, 2));
    fs.writeFileSync(path.join(outDir, 'animations.json'), JSON.stringify(animations, null, 2));
    fs.writeFileSync(path.join(outDir, 'blueprint.json'), JSON.stringify(blueprint, null, 2));
    fs.writeFileSync(path.join(outDir, 'spec.json'), JSON.stringify(spec, null, 2));

    log('writing REPORT.md…');
    const { reportMd, rebuildPrompt } = writeReports({ outDir, spec, tokensCss });
    spec.rebuildPrompt = rebuildPrompt;
    fs.writeFileSync(path.join(outDir, 'spec.json'), JSON.stringify(spec, null, 2));

    log('building viewer.html (embedding screenshots)…');
    const viewerHtml = await buildViewerHtml({ spec, tokensCss, reportMd, outDir, shotsDir, sharp, version: VERSION });
    fs.writeFileSync(path.join(outDir, 'viewer.html'), viewerHtml);

    const summary = {
      ok: true, name, url: meta.url, outDir, extractedAt, durationMs: Date.now() - T0,
      counts: {
        screenshots: screenshots.length,
        uniqueColors: palette.uniqueColors,
        palette: palette.palette.length,
        textRoles: Object.keys(typography.roles).length,
        hoverTested: hoverEffects.length + unchanged.length,
        hoverChanged: hoverEffects.length, hoverChangedOnHover: hoverChangedHover, hoverChangedOnFocusVisible: hoverChangedFocus, hoverUnchanged: unchanged.length,
        keyframes: animBase.keyframes.length, webAnimations: animBase.webAnimations.length,
        transitionsInventory: animBase.inventory.transitions.length, stickyFixed: animBase.inventory.stickyFixed.length,
        scrollLinked: scrollChoreo.summary, scrollTracked: scrollChoreo.trackedCount, scrollChanged: scrollChoreo.changedCount,
        sections: blueprintDom.sections.length, headings: blueprintDom.headings.length,
        auditPassed: audit.summary.passed, auditTotal: audit.summary.total, auditScore: audit.summary.score,
        libraries: animBase.libraries.map((l) => l.name),
        canvas: animBase.canvas.length, video: animBase.video.length, svgAnimations: animBase.svg.smilAnimations, preloaders: animBase.preloaders.length,
      },
      audit: audit.flags.map((f) => ({ id: f.id, pass: f.pass, count: f.count })),
      files: ['shots/*.png', 'tokens.json', 'tokens.css', 'hover-effects.json', 'animations.json', 'blueprint.json', 'spec.json', 'REPORT.md', 'viewer.html'],
      viewerBytes: viewerHtml.length,
      notes,
    };
    fs.writeFileSync(path.join(outDir, 'run-summary.json'), JSON.stringify(summary, null, 2));
    console.log(JSON.stringify(summary, null, 2));
  } finally {
    await browser.close().catch(() => {});
  }
}

function transit(trans) {
  if (!trans || !trans.length) return 'no transition';
  const t = trans.reduce((a, b) => (a.durationMs >= b.durationMs ? a : b));
  return `${t.durationMs}ms ${t.easing}`;
}
function pubRole(c) {
  if (!c) return null;
  const { _c, ...rest } = c;
  return { token: c.token || null, hex: c.hexBase || c.hex, css: c.css || c.hexBase || c.hex, rgb: c.rgb, oklch: c.oklch, chroma: c.chroma, alpha: c.alpha, count: c.count, area: c.area, categories: c.categories, samples: c.samples, alphas: c.alphas };
}

main().catch((e) => { console.error('[clone-xray] FAILED:', e && e.stack || e); process.exit(1); });
