/**
 * Browser engine abstraction.
 *
 * UnslopMe Verify works with whichever headless browser automation library is
 * already installed — Playwright or Puppeteer — and never bundles either one.
 * This module resolves the library (local, hoisted, monorepo or global),
 * launches headless Chromium and exposes one small uniform page adapter so the
 * rest of the harness does not care which library is doing the work.
 */
import { createRequire } from 'node:module';
import { pathToFileURL, fileURLToPath } from 'node:url';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const HERE = path.dirname(fileURLToPath(import.meta.url));

const LAUNCH_ARGS = [
  '--no-sandbox',
  '--disable-dev-shm-usage',
  '--force-device-scale-factor=1',
  '--disable-features=Translate,MediaRouter',
  '--disable-background-timer-throttling',
  '--disable-backgrounding-occluded-windows',
  '--disable-renderer-backgrounding'
];

/** Extra directories to search for playwright / puppeteer installs. */
function moduleBases() {
  const bases = [];
  if (process.env.UNSLOPME_MODULE_PATHS) {
    for (const entry of process.env.UNSLOPME_MODULE_PATHS.split(path.delimiter)) {
      if (entry) bases.push(entry);
    }
  }
  for (const entry of (process.env.NODE_PATH || '').split(path.delimiter)) {
    if (entry) bases.push(entry);
  }
  bases.push(process.cwd());
  bases.push(path.resolve(HERE, '..'));
  try {
    const globalRoot = execSync('npm root -g', {
      stdio: ['ignore', 'pipe', 'ignore'],
      timeout: 4000
    })
      .toString()
      .trim();
    if (globalRoot) bases.push(globalRoot);
  } catch {
    /* npm not available — fine */
  }
  return [...new Set(bases.map((b) => path.resolve(b)))];
}

async function importFrom(base, name) {
  const requireFrom = createRequire(path.join(base, '__unslopme_resolver__.cjs'));
  const resolved = requireFrom.resolve(name);
  const mod = await import(pathToFileURL(resolved).href);
  return { mod: mod, resolved };
}

async function tryLoad(name) {
  // 1. Plain resolution (works when the library sits next to the harness).
  try {
    const resolved = import.meta.resolve ? import.meta.resolve(name) : null;
    if (resolved) {
      const mod = await import(resolved);
      return { mod, resolved };
    }
  } catch {
    /* fall through */
  }
  try {
    const mod = await import(name);
    return { mod, resolved: name };
  } catch {
    /* fall through */
  }
  // 2. Resolve from likely roots (cwd, monorepo, global, UNSLOPME_MODULE_PATHS).
  for (const base of moduleBases()) {
    try {
      return await importFrom(base, name);
    } catch {
      /* try next base */
    }
  }
  return null;
}

function readVersion(resolvedPath, packageName) {
  let file = resolvedPath;
  try {
    if (resolvedPath.startsWith('file:')) file = fileURLToPath(resolvedPath);
    let dir = path.dirname(file);
    for (let i = 0; i < 8; i += 1) {
      const candidate = path.join(dir, 'package.json');
      try {
        const pkg = JSON.parse(readFileSync(candidate, 'utf8'));
        if (pkg.name === packageName && pkg.version) return pkg.version;
      } catch {
        /* keep walking */
      }
      const parent = path.dirname(dir);
      if (parent === dir) break;
      dir = parent;
    }
  } catch {
    /* ignore */
  }
  return 'unknown';
}

const PLAYWRIGHT_NAMES = ['playwright', 'playwright-core'];
const PUPPETEER_NAMES = ['puppeteer', 'puppeteer-core'];

/**
 * Resolve an installed browser engine.
 * @param {'auto'|'playwright'|'puppeteer'} preferred
 * @returns {Promise<{kind:'playwright'|'puppeteer', name:string, version:string, api:any}>}
 */
export async function resolveEngine(preferred = 'auto') {
  const order =
    preferred === 'playwright'
      ? PLAYWRIGHT_NAMES
      : preferred === 'puppeteer'
        ? PUPPETEER_NAMES
        : [...PLAYWRIGHT_NAMES, ...PUPPETEER_NAMES];

  for (const name of order) {
    const found = await tryLoad(name);
    if (!found) continue;
    const api = found.mod.default || found.mod;
    if (name.startsWith('playwright')) {
      const chromium = api.chromium || found.mod.chromium;
      if (!chromium) continue;
      return {
        kind: 'playwright',
        name,
        version: readVersion(found.resolved, name),
        api: { chromium }
      };
    }
    if (typeof api.launch === 'function') {
      return { kind: 'puppeteer', name, version: readVersion(found.resolved, name), api };
    }
  }

  const hint =
    'No headless browser library found.\n' +
    'Install one of:\n' +
    '  npm i -D playwright && npx playwright install chromium\n' +
    '  # or\n' +
    '  npm i -D puppeteer\n' +
    'If it is already installed elsewhere, point the harness at it with\n' +
    '  UNSLOPME_MODULE_PATHS=/path/to/node_modules unslopme-verify ...';
  const error = new Error(hint);
  error.code = 'ENGINE_NOT_FOUND';
  throw error;
}

function installErrorMessage(engine, error) {
  const message = String(error && error.message ? error.message : error);
  if (/Executable doesn't exist|please run the following command|browserType\.launch/i.test(message)) {
    return new Error(
      `${engine.name} is installed but its Chromium build is missing.\n` +
        'Run: npx playwright install chromium\n' +
        `Original error: ${message}`
    );
  }
  if (/Could not find Chrome|Could not find browser/i.test(message)) {
    return new Error(
      `Puppeteer could not find Chrome.\nRun: npx puppeteer browsers install chrome\n` +
        `Or pass --executable /path/to/chrome.\nOriginal error: ${message}`
    );
  }
  return error;
}

const NEUTRALIZE_SCRIPT = `
(() => {
  if (window.__unslopmeInstalled) return;
  window.__unslopmeInstalled = true;
  window.__unslopme = { opens: 0, lastOpen: '', lastDialog: '' };
  try {
    window.open = function (url) {
      window.__unslopme.opens += 1;
      window.__unslopme.lastOpen = String(url || '');
      return null;
    };
    window.alert = function (msg) { window.__unslopme.lastDialog = 'alert: ' + String(msg || ''); };
    window.confirm = function (msg) { window.__unslopme.lastDialog = 'confirm: ' + String(msg || ''); return false; };
    window.prompt = function (msg) { window.__unslopme.lastDialog = 'prompt: ' + String(msg || ''); return null; };
  } catch (e) { /* ignore */ }
})();
`;

/** Events every adapter records. */
class PageSignals {
  constructor() {
    this.consoleErrors = [];
    this.pageErrors = [];
    this.failedRequests = [];
    this.dialogs = [];
  }
  reset() {
    this.consoleErrors.length = 0;
    this.pageErrors.length = 0;
    this.failedRequests.length = 0;
    this.dialogs.length = 0;
  }
  toJSON() {
    return {
      consoleErrors: this.consoleErrors,
      pageErrors: this.pageErrors,
      failedRequests: this.failedRequests,
      dialogs: this.dialogs
    };
  }
}

class PlaywrightAdapter {
  constructor(engine, browser, options = {}) {
    this.engine = engine;
    this.browser = browser;
    this.context = null;
    this.page = null;
    this.cookies = options.cookies || [];
    this.signals = new PageSignals();
    this._dialogHandler = null;
  }

  async newPage({ width, height, reducedMotion = 'no-preference' }) {
    this.context = await this.browser.newContext({
      viewport: { width, height },
      deviceScaleFactor: 1,
      reducedMotion,
      colorScheme: 'light'
    });
    if (this.cookies.length) {
      try {
        await this.context.addCookies(
          this.cookies.map(({ name, value, url }) => ({ name, value, url, secure: true, sameSite: 'None' }))
        );
      } catch {
        /* a page behind a gate still gets every other check */
      }
    }
    this.context.setDefaultTimeout(15000);
    this.context.setDefaultNavigationTimeout(30000);
    this.page = await this.context.newPage();
    const signals = this.signals;
    this.page.on('console', (msg) => {
      if (msg.type() !== 'error') return;
      signals.consoleErrors.push({ text: msg.text(), location: msg.location?.() || null });
    });
    this.page.on('pageerror', (error) => {
      signals.pageErrors.push({ message: String(error && error.message ? error.message : error) });
    });
    this.page.on('requestfailed', (request) => {
      const failure = request.failure();
      signals.failedRequests.push({
        url: request.url(),
        resourceType: request.resourceType(),
        error: failure ? failure.errorText : 'failed'
      });
    });
    this.page.on('response', (response) => {
      if (response.status() >= 400) {
        signals.failedRequests.push({
          url: response.url(),
          resourceType: response.request().resourceType(),
          status: response.status()
        });
      }
    });
    this.page.on('dialog', async (dialog) => {
      signals.dialogs.push({ type: dialog.type(), message: dialog.message() });
      try {
        await dialog.dismiss();
      } catch {
        /* already handled */
      }
    });
    await this.page.addInitScript(NEUTRALIZE_SCRIPT);
    return this;
  }

  async goto(url) {
    await this.page.goto(url, { waitUntil: 'load', timeout: this.navTimeout || 30000 });
    await this.settle();
  }

  async reload() {
    await this.page.reload({ waitUntil: 'load', timeout: this.navTimeout || 30000 });
    await this.settle();
  }

  async settle(ms = 400) {
    try {
      await this.page.evaluate(() => document.fonts && document.fonts.ready);
    } catch {
      /* ignore */
    }
    await this.wait(ms);
  }

  async setViewport(width, height) {
    await this.page.setViewportSize({ width, height });
    await this.wait(120);
  }

  async evaluate(expression) {
    return this.page.evaluate(expression);
  }

  async screenshot(file, options = {}) {
    await this.page.screenshot({ path: file, fullPage: !!options.fullPage, type: 'png' });
  }

  async press(key) {
    await this.page.keyboard.press(key);
  }

  async hoverAt(x, y) {
    await this.page.mouse.move(x, y, { steps: 3 });
  }

  async hoverSelector(selector) {
    await this.page.hover(selector, { timeout: 5000 });
  }

  async hoverSelector(selector) {
    await this.page.hover(selector, { timeout: 5000 });
  }

  async clickAt(x, y) {
    await this.page.mouse.move(x, y);
    await this.page.mouse.click(x, y);
  }

  async pressDown() {
    await this.page.mouse.down();
  }

  async pressUp() {
    await this.page.mouse.up();
  }

  async drag(x1, y1, x2, y2) {
    await this.page.mouse.move(x1, y1);
    await this.page.mouse.down();
    const steps = 8;
    for (let i = 1; i <= steps; i += 1) {
      await this.page.mouse.move(x1 + ((x2 - x1) * i) / steps, y1 + ((y2 - y1) * i) / steps);
    }
    await this.page.mouse.up();
  }

  async emulateReducedMotion(enabled) {
    await this.page.emulateMedia({ reducedMotion: enabled ? 'reduce' : 'no-preference' });
    await this.wait(150);
  }

  async addInitScript(source) {
    await this.page.addInitScript(source);
  }

  async wait(ms) {
    await new Promise((resolve) => setTimeout(resolve, ms));
  }

  scrollPosition() {
    return this.page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }));
  }

  async close() {
    try {
      await this.context?.close();
    } catch {
      /* ignore */
    }
    this.context = null;
    this.page = null;
  }
}

class PuppeteerAdapter {
  constructor(engine, browser, options = {}) {
    this.engine = engine;
    this.browser = browser;
    this.page = null;
    this.cookies = options.cookies || [];
    this.signals = new PageSignals();
  }

  async newPage({ width, height }) {
    this.page = await this.browser.newPage();
    this.page.setDefaultTimeout(15000);
    this.page.setDefaultNavigationTimeout(30000);
    await this.page.setViewport({ width, height, deviceScaleFactor: 1 });
    if (this.cookies.length) {
      try {
        await this.page.setCookie(...this.cookies.map(({ name, value, url }) => ({ name, value, url })));
      } catch {
        /* ignore */
      }
    }
    const signals = this.signals;
    this.page.on('console', (msg) => {
      if (msg.type() !== 'error') return;
      const location = msg.location ? msg.location() : null;
      signals.consoleErrors.push({ text: msg.text(), location });
    });
    this.page.on('pageerror', (error) => {
      signals.pageErrors.push({ message: String(error && error.message ? error.message : error) });
    });
    this.page.on('requestfailed', (request) => {
      const failure = request.failure();
      signals.failedRequests.push({
        url: request.url(),
        resourceType: request.resourceType(),
        error: failure ? failure.errorText : 'failed'
      });
    });
    this.page.on('response', (response) => {
      if (response.status() >= 400) {
        signals.failedRequests.push({
          url: response.url(),
          resourceType: response.request().resourceType(),
          status: response.status()
        });
      }
    });
    this.page.on('dialog', async (dialog) => {
      signals.dialogs.push({ type: dialog.type(), message: dialog.message() });
      try {
        await dialog.dismiss();
      } catch {
        /* ignore */
      }
    });
    await this.page.evaluateOnNewDocument(NEUTRALIZE_SCRIPT);
    return this;
  }

  async goto(url) {
    await this.page.goto(url, { waitUntil: 'load', timeout: this.navTimeout || 30000 });
    await this.settle();
  }

  async reload() {
    await this.page.reload({ waitUntil: 'load', timeout: this.navTimeout || 30000 });
    await this.settle();
  }

  async settle(ms = 400) {
    try {
      await this.page.evaluate(() => document.fonts && document.fonts.ready);
    } catch {
      /* ignore */
    }
    await this.wait(ms);
  }

  async setViewport(width, height) {
    await this.page.setViewport({ width, height, deviceScaleFactor: 1 });
    await this.wait(120);
  }

  async evaluate(expression) {
    return this.page.evaluate(expression);
  }

  async screenshot(file, options = {}) {
    await this.page.screenshot({ path: file, fullPage: !!options.fullPage, type: 'png' });
  }

  async press(key) {
    await this.page.keyboard.press(key);
  }

  async hoverAt(x, y) {
    await this.page.mouse.move(x, y, { steps: 3 });
  }

  async hoverSelector(selector) {
    await this.page.hover(selector, { timeout: 5000 });
  }

  async clickAt(x, y) {
    await this.page.mouse.move(x, y);
    await this.page.mouse.click(x, y);
  }

  async pressDown() {
    await this.page.mouse.down();
  }

  async pressUp() {
    await this.page.mouse.up();
  }

  async drag(x1, y1, x2, y2) {
    await this.page.mouse.move(x1, y1);
    await this.page.mouse.down();
    const steps = 8;
    for (let i = 1; i <= steps; i += 1) {
      await this.page.mouse.move(x1 + ((x2 - x1) * i) / steps, y1 + ((y2 - y1) * i) / steps);
    }
    await this.page.mouse.up();
  }

  async emulateReducedMotion(enabled) {
    await this.page.emulateMediaFeatures([
      { name: 'prefers-reduced-motion', value: enabled ? 'reduce' : 'no-preference' }
    ]);
    await this.wait(150);
  }

  async addInitScript(source) {
    await this.page.evaluateOnNewDocument(source);
  }

  async wait(ms) {
    await new Promise((resolve) => setTimeout(resolve, ms));
  }

  scrollPosition() {
    return this.page.evaluate(() => ({ x: window.scrollX, y: window.scrollY }));
  }

  async close() {
    try {
      await this.page?.close();
    } catch {
      /* ignore */
    }
    this.page = null;
  }
}

/**
 * Launch headless Chromium and return an adapter bound to a single page.
 * @param {{engine:any, executablePath?:string, headless?:boolean}} options
 */
export async function launchBrowser(options) {
  const engine = options.engine;
  const headless = options.headless !== false;
  const launchOptions = {
    headless,
    args: LAUNCH_ARGS,
    timeout: options.timeout || 30000
  };
  if (options.executablePath) launchOptions.executablePath = options.executablePath;

  let browser;
  try {
    browser = engine.api.chromium
      ? await engine.api.chromium.launch(launchOptions)
      : await engine.api.launch(launchOptions);
  } catch (error) {
    throw installErrorMessage(engine, error);
  }

  const adapter =
    engine.kind === 'playwright'
      ? new PlaywrightAdapter(engine, browser, options)
      : new PuppeteerAdapter(engine, browser, options);
  adapter.browser = browser;
  adapter.navTimeout = options.timeout || 30000;
  return adapter;
}

export async function closeBrowser(adapter) {
  if (!adapter) return;
  try {
    await adapter.close();
  } catch {
    /* ignore */
  }
  try {
    await adapter.browser?.close();
  } catch {
    /* ignore */
  }
}
