/**
 * UnslopMe Verify — orchestration.
 *
 * Loads a page in headless Chromium at three standard viewports and runs the
 * full check suite: horizontal overflow, console/page errors, broken media,
 * interactive controls, overlays and Escape, reduced motion, document
 * structure, keyboard focus and contrast. Returns one structured report which
 * the CLI renders as a human summary or JSON.
 */
import { readFileSync } from 'node:fs';
import { mkdir, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

import { resolveEngine, launchBrowser, closeBrowser } from './browser.mjs';
import { startStaticServer } from './server.mjs';
import {
  callExpression,
  metricsProbe,
  overflowProbe,
  mediaProbe,
  clippedProbe,
  structureProbe,
  contrastProbe,
  motionProbe,
  resourceProbe,
  touchTargetProbe,
  cssomCraftProbe,
  STABILITY_INIT_SCRIPT
} from './checks/inpage.mjs';
import { runInteractionSuite, runKeyboardAudit } from './checks/interact.mjs';
import { runHoverDeltaSuite } from './checks/hover.mjs';
import { runPressDeltaSuite } from './checks/press.mjs';
import { readStability, measureFrames, CLS_BUDGET, CLS_WARN, FRAME_BUDGET } from './checks/stability.mjs';
import { createCheck, countChecks, failedEntries, FIX_HINTS } from './report.mjs';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const PKG = JSON.parse(readFileSync(path.join(HERE, '..', 'package.json'), 'utf8'));

export const DEFAULT_VIEWPORTS = [
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'mobile', width: 390, height: 844 },
  { name: 'landscape', width: 844, height: 390 }
];

const DEFAULT_IGNORE_CONSOLE = [
  /favicon\.ico/i,
  /Download the React DevTools/i,
  /net::ERR_INTERNET_DISCONNECTED.*(analytics|gtag|googletagmanager)/i
];

function uniqueBy(list, keyFn) {
  const seen = new Set();
  const out = [];
  for (const item of list) {
    const key = keyFn(item);
    if (seen.has(key)) continue;
    seen.add(key);
    out.push(item);
  }
  return out;
}

function compileIgnore(patterns) {
  const compiled = [...DEFAULT_IGNORE_CONSOLE];
  for (const pattern of patterns || []) {
    try {
      compiled.push(pattern instanceof RegExp ? pattern : new RegExp(pattern, 'i'));
    } catch {
      /* ignore invalid user pattern */
    }
  }
  return compiled;
}

function isIgnored(text, patterns) {
  return patterns.some((re) => re.test(text));
}

async function safeEval(adapter, expression, fallback = null) {
  try {
    return await adapter.evaluate(expression);
  } catch {
    return fallback;
  }
}

async function fileExists(target) {
  try {
    const info = await stat(target);
    return info.isDirectory();
  } catch {
    return false;
  }
}

/**
 * Run the full verification.
 * @param {object} options
 * @returns {Promise<object>} report
 */
export async function runVerify(options = {}) {
  const startedAt = Date.now();
  const opts = {
    url: options.url || null,
    dir: options.dir || null,
    entry: options.entry || null,
    port: Number.isInteger(options.port) ? options.port : 0,
    viewports: options.viewports && options.viewports.length ? options.viewports : DEFAULT_VIEWPORTS,
    screenshots: options.screenshots || null,
    fullPage: !!options.fullPage,
    engine: options.engine || 'auto',
    executablePath: options.executablePath || options.executable || null,
    maxControls: options.maxControls ?? 12,
    allowDestructive: !!options.allowDestructive,
    cookies: Array.isArray(options.cookies) ? options.cookies : [],
    strict: !!options.strict,
    ignoreConsole: compileIgnore(options.ignoreConsole),
    timeout: options.timeout || 30000,
    interactionWait: options.interactionWait,
    headless: options.headless !== false,
    onCheck: typeof options.onCheck === 'function' ? options.onCheck : null
  };

  if (!opts.url && !opts.dir) {
    const error = new Error('Provide --url <http://…> or --dir <path>.');
    error.code = 'BAD_TARGET';
    throw error;
  }
  if (opts.url && opts.dir) {
    const error = new Error('Use either --url or --dir, not both.');
    error.code = 'BAD_TARGET';
    throw error;
  }

  let server = null;
  let targetUrl = opts.url;

  if (opts.dir) {
    const dir = path.resolve(opts.dir);
    if (!(await fileExists(dir))) {
      const error = new Error(`--dir is not a directory: ${dir}`);
      error.code = 'BAD_TARGET';
      throw error;
    }
    server = await startStaticServer(dir, { port: opts.port, entry: opts.entry });
    targetUrl = server.url;
  }

  let engine;
  let adapter;
  const report = {
    tool: 'unslopme-verify',
    version: PKG.version,
    startedAt: new Date(startedAt).toISOString(),
    finishedAt: null,
    durationMs: 0,
    node: process.version,
    strict: opts.strict,
    target: {
      input: opts.url ? 'url' : 'dir',
      path: opts.dir ? path.resolve(opts.dir) : null,
      url: targetUrl,
      served: !!server,
      port: server ? server.port : null
    },
    engine: null,
    options: {
      viewports: opts.viewports,
      screenshots: opts.screenshots,
      maxControls: opts.maxControls,
      fullPage: opts.fullPage
    },
    viewports: [],
    passed: false,
    summary: null,
    failures: [],
    warnings: [],
    fixHints: []
  };

  try {
    engine = await resolveEngine(opts.engine);
    report.engine = {
      name: engine.name,
      kind: engine.kind,
      version: engine.version
    };

    adapter = await launchBrowser({
      engine,
      executablePath: opts.executablePath,
      headless: opts.headless,
      timeout: opts.timeout,
      cookies: opts.cookies.map((cookie) => ({ ...cookie, url: targetUrl }))
    });

    for (const viewport of opts.viewports) {
      const result = await runViewport(adapter, targetUrl, viewport, opts);
      report.viewports.push(result);
    }
  } catch (error) {
    report.engine = report.engine || null;
    report.error = {
      message: String(error && error.message ? error.message : error),
      code: error && error.code ? error.code : 'RUNTIME_ERROR'
    };
    throw error;
  } finally {
    if (adapter) await closeBrowser(adapter);
    if (server) await server.close();
  }

  report.durationMs = Date.now() - startedAt;
  report.finishedAt = new Date().toISOString();
  const counts = countChecks(report);
  report.summary = {
    errors: counts.errors,
    warnings: counts.warnings,
    passes: counts.passes,
    checks: counts.checks,
    viewports: report.viewports.length
  };
  report.passed = counts.errors === 0 && (!opts.strict || counts.warnings === 0);
  const flagged = failedEntries(report);
  report.failures = flagged.filter((entry) => entry.status === 'fail');
  report.warnings = flagged.filter((entry) => entry.status === 'warn');
  report.fixHints = [...new Set(report.failures.map((f) => f.id))]
    .filter((id) => FIX_HINTS[id])
    .map((id) => ({ check: id, hint: FIX_HINTS[id] }));

  return report;
}

async function runViewport(adapter, targetUrl, viewport, opts) {
  const checks = [];
  const origin = (() => {
    try {
      return new URL(targetUrl).origin;
    } catch {
      return '';
    }
  })();

  await adapter.close();
  await adapter.newPage({ width: viewport.width, height: viewport.height });
  adapter.signals.reset();

  const push = (check) => {
    checks.push(check);
    if (opts.onCheck) {
      try {
        opts.onCheck(viewport.name, check);
      } catch {
        /* ignore listener errors */
      }
    }
  };

  let loaded = true;
  try {
    await adapter.addInitScript(STABILITY_INIT_SCRIPT);
  } catch {
    /* an engine without init scripts still gets the post-load checks */
  }
  try {
    await adapter.goto(targetUrl);
  } catch (error) {
    loaded = false;
    push(
      createCheck({
        id: 'page-load',
        title: 'page loads',
        status: 'fail',
        message: `page did not finish loading: ${String(error && error.message ? error.message : error)}`
      })
    );
  }

  if (!loaded) {
    return {
      name: viewport.name,
      width: viewport.width,
      height: viewport.height,
      checks,
      screenshots: []
    };
  }

  const screenshots = [];
  if (opts.screenshots) {
    try {
      await mkdir(opts.screenshots, { recursive: true });
      const file = path.join(opts.screenshots, `${viewport.name}.png`);
      await adapter.screenshot(file, { fullPage: opts.fullPage });
      screenshots.push(file);
    } catch (error) {
      push(
        createCheck({
          id: 'screenshot',
          title: 'screenshot',
          status: 'warn',
          severity: 'warning',
          message: `screenshot failed: ${String(error && error.message ? error.message : error)}`
        })
      );
    }
  }

  /* ------------------------------------------------------ horizontal overflow */
  const metrics = await safeEval(adapter, callExpression(metricsProbe), {});
  const overflow = await safeEval(adapter, callExpression(overflowProbe, { limit: 6 }), null);
  if (overflow && typeof metrics.docScrollWidth === 'number') {
    const clean = metrics.docScrollWidth <= metrics.innerWidth;
    push(
      createCheck({
        id: 'horizontal-overflow',
        title: 'no horizontal overflow',
        status: clean ? 'pass' : 'fail',
        message: clean
          ? `document ${metrics.docScrollWidth}px ≤ viewport ${metrics.innerWidth}px`
          : `document is ${metrics.docScrollWidth}px wide in a ${metrics.innerWidth}px viewport (${Math.max(0, metrics.docScrollWidth - metrics.innerWidth)}px overflow)`,
        details: clean ? null : { viewportWidth: metrics.innerWidth, docWidth: metrics.docScrollWidth, offenders: overflow.offenders }
      })
    );
  } else {
    push(
      createCheck({
        id: 'horizontal-overflow',
        title: 'no horizontal overflow',
        status: 'warn',
        severity: 'warning',
        message: 'could not measure document width'
      })
    );
  }

  /* --------------------------------------------------------------- media */
  const media = await safeEval(adapter, callExpression(mediaProbe, { limit: 6 }), null);
  if (media) {
    const broken = media.brokenImages || [];
    const pending = media.pendingImages || [];
    if (broken.length) {
      push(
        createCheck({
          id: 'broken-images',
          title: 'images render',
          status: 'fail',
          message: `${broken.length} image${broken.length === 1 ? '' : 's'} failed to load`,
          details: { images: broken }
        })
      );
    } else if (pending.length) {
      push(
        createCheck({
          id: 'broken-images',
          title: 'images render',
          status: 'warn',
          severity: 'warning',
          message: `${pending.length} image${pending.length === 1 ? ' is' : 's are'} still loading`,
          details: { images: pending }
        })
      );
    } else {
      push(
        createCheck({
          id: 'broken-images',
          title: 'images render',
          status: 'pass',
          message: media.imageCount === 0 ? 'no <img> elements on the page' : `${media.imageCount} image${media.imageCount === 1 ? '' : 's'} loaded (naturalWidth > 0)`
        })
      );
    }

    const empty = media.emptySvgs || [];
    push(
      createCheck({
        id: 'empty-svg',
        title: 'svg has geometry',
        status: empty.length ? 'fail' : 'pass',
        message: empty.length
          ? `${empty.length} visible <svg> element${empty.length === 1 ? ' has' : 's have'} no geometry`
          : `${media.svgCount} svg element${media.svgCount === 1 ? '' : 's'}, none empty`,
        details: empty.length ? { svgs: empty } : null
      })
    );
  }

  /* --------------------------------------------------------- clipped controls */
  const clipped = await safeEval(adapter, callExpression(clippedProbe, { limit: 6 }), null);
  if (clipped) {
    push(
      createCheck({
        id: 'clipped-controls',
        title: 'controls are not clipped',
        status: clipped.total ? 'fail' : 'pass',
        message: clipped.total
          ? `${clipped.total} control${clipped.total === 1 ? ' clips its' : 's clip their'} own label`
          : 'no control clips its label',
        details: clipped.total ? { clipped: clipped.items } : null
      })
    );
  }

  /* ------------------------------------ v1.4.0 touch targets & CSSOM craft */
  const touch = await safeEval(adapter, callExpression(touchTargetProbe, { limit: 8 }), null);
  if (touch) {
    const undersized = touch.violations || [];
    push(
      createCheck({
        id: 'touch-targets',
        title: `touch targets are at least ${touch.min}×${touch.min}px`,
        status: undersized.length ? 'fail' : 'pass',
        message: undersized.length
          ? `${undersized.length} of ${touch.checked} interactive control${touch.checked === 1 ? '' : 's'} measure under ${touch.min}px`
          : `${touch.checked} interactive control${touch.checked === 1 ? '' : 's'} meet the ${touch.min}px minimum`,
        details: undersized.length ? { controls: undersized } : null
      })
    );
  }

  const cssom = await safeEval(adapter, callExpression(cssomCraftProbe, { limit: 8 }), null);
  if (cssom) {
    const hoverLeaks = cssom.hoverOutside || [];
    push(
      createCheck({
        id: 'hover-media-query',
        title: ':hover only inside @media (hover: hover)',
        status: hoverLeaks.length ? 'fail' : 'pass',
        message: hoverLeaks.length
          ? `${hoverLeaks.length} :hover rule${hoverLeaks.length === 1 ? '' : 's'} apply outside @media (hover: hover)`
          : cssom.accessible
            ? `all ${cssom.ruleCount} CSSOM rules keep :hover inside hover-capable media${cssom.blocked ? ` (${cssom.blocked} cross-origin sheet${cssom.blocked === 1 ? '' : 's'} unreadable)` : ''}`
            : 'no readable stylesheets',
        details: hoverLeaks.length ? { rules: hoverLeaks.map((rule) => rule.selector) } : null
      })
    );

    const timing = cssom.easeIn || [];
    const zero = cssom.scaleZero || [];
    const motionTotal = timing.length + zero.length;
    push(
      createCheck({
        id: 'ease-in-transition',
        title: 'no ease-in opens or scale(0) pop-ins',
        status: motionTotal ? 'fail' : 'pass',
        message: motionTotal
          ? `${timing.length} ease-in timing${timing.length === 1 ? '' : 's'} and ${zero.length} scale(0) start${zero.length === 1 ? '' : 's'} in the CSSOM`
          : 'no ease-in timing or scale(0) starts in the CSSOM',
        details: motionTotal ? { rules: [...timing, ...zero].map((rule) => `${rule.selector} — ${rule.value}`) } : null
      })
    );

    const slow = cssom.slowTransitions || [];
    push(
      createCheck({
        id: 'transition-timing',
        title: 'UI transitions stay under 700ms with little delay',
        status: slow.length ? 'fail' : 'pass',
        message: slow.length
          ? `${slow.length} transition${slow.length === 1 ? '' : 's'} run past the 700ms timing bound or delay past 250ms`
          : `${cssom.timedSelectors} transitioned selector${cssom.timedSelectors === 1 ? '' : 's'}, none slower than 0.7s or delayed past 0.25s`,
        details: slow.length ? { rules: slow.map((rule) => `${rule.selector} — ${rule.value}`) } : null
      })
    );

    if (!cssom.dialogs) {
      push(
        createCheck({
          id: 'dialog-overscroll',
          title: 'dialogs contain their scroll',
          status: 'skip',
          message: 'no dialog, drawer or sheet on the page'
        })
      );
    } else {
      push(
        createCheck({
          id: 'dialog-overscroll',
          title: 'dialogs contain their scroll',
          status: cssom.dialogContained ? 'pass' : 'fail',
          message: cssom.dialogContained
            ? `${cssom.dialogs} dialog layer${cssom.dialogs === 1 ? '' : 's'}, overscroll-behavior: contain on ${cssom.overscrollSelectors.join(', ')}`
            : `${cssom.dialogs} dialog layer${cssom.dialogs === 1 ? '' : 's'} with no overscroll-behavior: contain rule`,
          details: cssom.dialogContained ? null : { selectors: cssom.overscrollSelectors }
        })
      );
    }
  }

  /* ------------------------------------------------ zero-CLS & streaming */
  const stability = await readStability(adapter, { limit: 8 });
  if (stability) {
    if (stability.cls >= CLS_BUDGET) {
      push(
        createCheck({
          id: 'layout-shift',
          title: 'no layout shift on load (CLS < 0.1)',
          status: 'fail',
          message: `cumulative layout shift is ${stability.cls} (budget ${CLS_BUDGET})`,
          details: { shifts: stability.shifts }
        })
      );
    } else if (stability.cls >= CLS_WARN) {
      push(
        createCheck({
          id: 'layout-shift',
          title: 'no layout shift on load (CLS < 0.1)',
          status: 'warn',
          severity: 'warning',
          message: `cumulative layout shift is ${stability.cls}, close to the ${CLS_BUDGET} budget`,
          details: { shifts: stability.shifts }
        })
      );
    } else {
      push(
        createCheck({
          id: 'layout-shift',
          title: 'no layout shift on load (CLS < 0.1)',
          status: 'pass',
          message: `cumulative layout shift ${stability.cls} across ${stability.shifts.length} recorded shift${stability.shifts.length === 1 ? '' : 's'}`
        })
      );
    }

    const uncontained = stability.uncontained || [];
    if (uncontained.length) {
      push(
        createCheck({
          id: 'streaming-container',
          title: 'streamed containers reserve their space',
          status: 'fail',
          message: `${uncontained.length} live or streaming container${uncontained.length === 1 ? ' reserves' : 's reserve'} no height or containment`,
          details: { streams: uncontained }
        })
      );
    } else {
      push(
        createCheck({
          id: 'streaming-container',
          title: 'streamed containers reserve their space',
          status: 'pass',
          message: stability.streamContainers.length
            ? `${stability.streamContainers.length} live container${stability.streamContainers.length === 1 ? '' : 's'}, all with reserved space`
            : 'no live or streaming containers on the page'
        })
      );
    }
  }

  /* ------------------------------------------------------------- structure */
  const structure = await safeEval(adapter, callExpression(structureProbe), null);
  if (structure) {
    const issues = [];
    let severe = false;
    if (structure.h1Count === 0) {
      severe = true;
      issues.push('no <h1> on the page');
    }
    if (structure.h1Count > 1) issues.push(`${structure.h1Count} <h1> elements`);
    let previous = 0;
    let jump = null;
    for (const heading of structure.headings) {
      if (previous && heading.level > previous + 1 && !jump) {
        jump = `h${previous} → h${heading.level} at “${heading.text}”`;
      }
      previous = heading.level;
    }
    if (jump) issues.push(`heading level skipped (${jump})`);
    if (!structure.landmarks.main) issues.push('no <main> landmark');
    if (!structure.title) issues.push('empty <title>');
    if (!structure.lang) issues.push('<html> has no lang');
    const status = severe ? 'fail' : issues.length ? 'warn' : 'pass';
    push(
      createCheck({
        id: 'document-structure',
        title: 'landmarks & heading hierarchy',
        status,
        severity: severe ? 'error' : 'warning',
        message: issues.length
          ? issues.join('; ')
          : `1 h1, ${structure.headings.length} headings, main landmark, lang "${structure.lang}"`,
        details: issues.length
          ? { headings: structure.headings.slice(0, 12).map((h) => `h${h.level} ${h.text}`).join(' → ') }
          : null
      })
    );
  }

  /* --------------------------------------------------------------- contrast */
  const contrast = await safeEval(adapter, callExpression(contrastProbe, { limit: 6 }), null);
  if (contrast) {
    if (!contrast.checked) {
      push(
        createCheck({
          id: 'contrast',
          title: 'text contrast (WCAG AA)',
          status: 'skip',
          message: 'no measurable text/background pairs'
        })
      );
    } else {
      push(
        createCheck({
          id: 'contrast',
          title: 'text contrast (WCAG AA)',
          status: contrast.totalViolations ? 'fail' : 'pass',
          message: contrast.totalViolations
            ? `${contrast.totalViolations} text element${contrast.totalViolations === 1 ? '' : 's'} below WCAG AA`
            : `${contrast.checked} text element${contrast.checked === 1 ? '' : 's'} meet WCAG AA${contrast.skipped ? ` (${contrast.skipped} skipped: image backgrounds)` : ''}`,
          details: contrast.totalViolations ? { violations: contrast.violations } : null
        })
      );
    }
  }

  /* ---------------------------------------------------------- reduced motion */
  try {
    await adapter.emulateReducedMotion(true);
    // Let transitions that started before the preference changed finish, so the
    // check reports motion that keeps running rather than one already in flight.
    await adapter.wait(450);
    const motion = await safeEval(adapter, callExpression(motionProbe), null);
    const frames = await measureFrames(adapter, opts.frameWindow || 600);
    await adapter.emulateReducedMotion(false);
    if (motion) {
      if (!motion.matches) {
        push(
          createCheck({
            id: 'reduced-motion',
            title: 'respects prefers-reduced-motion',
            status: 'warn',
            severity: 'warning',
            message: 'headless browser did not apply the reduced-motion preference'
          })
        );
      } else {
        push(
          createCheck({
            id: 'reduced-motion',
            title: 'respects prefers-reduced-motion',
            status: motion.runningCount ? 'fail' : 'pass',
            message: motion.runningCount
              ? `${motion.runningCount} animation${motion.runningCount === 1 ? ' keeps' : 's keep'} running with reduced motion requested`
              : 'no animation runs when reduced motion is requested',
            details: motion.runningCount ? { motion: motion.samples } : null
          })
        );
      }
    }

    if (frames && frames.visibleCanvas) {
      const running = frames.frames > FRAME_BUDGET;
      push(
        createCheck({
          id: 'canvas-motion',
          title: 'canvas loop stops under reduced motion',
          status: running ? 'fail' : 'pass',
          message: running
            ? `canvas kept drawing ${frames.frames} frames in ${Math.round((opts.frameWindow || 600) / 100) / 10}s with reduced motion requested`
            : `canvas frame loop quiet under reduced motion (${frames.frames} frame${frames.frames === 1 ? '' : 's'})`
        })
      );
    }
  } catch (error) {
    push(
      createCheck({
        id: 'reduced-motion',
        title: 'respects prefers-reduced-motion',
        status: 'warn',
        severity: 'warning',
        message: `could not emulate reduced motion: ${String(error && error.message ? error.message : error)}`
      })
    );
  }

  /* --------------------------------------------------------------- keyboard */
  try {
    const keyboard = await runKeyboardAudit(adapter, { baseUrl: targetUrl, maxTabs: 8 });
    if (keyboard.noFocusable) {
      push(
        createCheck({
          id: 'focus-visible',
          title: 'keyboard focus is visible',
          status: 'warn',
          severity: 'warning',
          message: 'Tab reached no focusable element'
        })
      );
    } else if (keyboard.withoutIndicator.length) {
      push(
        createCheck({
          id: 'focus-visible',
          title: 'keyboard focus is visible',
          status: 'warn',
          severity: 'warning',
          message: `${keyboard.withoutIndicator.length} of ${keyboard.count} focus stops show no visible focus ring`,
          details: { focus: keyboard.withoutIndicator }
        })
      );
    } else {
      push(
        createCheck({
          id: 'focus-visible',
          title: 'keyboard focus is visible',
          status: 'pass',
          message: `${keyboard.count} Tab stops, all with a visible focus ring`
        })
      );
    }
  } catch (error) {
    push(
      createCheck({
        id: 'focus-visible',
        title: 'keyboard focus is visible',
        status: 'warn',
        severity: 'warning',
        message: `keyboard audit failed: ${String(error && error.message ? error.message : error)}`
      })
    );
  }

  /* ------------------------------------------------------------ interaction */
  let interaction = null;
  try {
    interaction = await runInteractionSuite(adapter, {
      baseUrl: targetUrl,
      maxControls: opts.maxControls,
      allowDestructive: opts.allowDestructive,
      interactionWait: opts.interactionWait
    });
  } catch (error) {
    push(
      createCheck({
        id: 'dead-controls',
        title: 'controls respond',
        status: 'warn',
        severity: 'warning',
        message: `interaction suite failed: ${String(error && error.message ? error.message : error)}`
      })
    );
  }

  if (interaction) {
    const dead = interaction.dead || [];
    const tested = interaction.tested || 0;
    if (dead.length) {
      push(
        createCheck({
          id: 'dead-controls',
          title: 'controls respond',
          status: 'fail',
          message: `${dead.length} of ${tested} exercised control${tested === 1 ? '' : 's'} did nothing`,
          details: { controls: dead }
        })
      );
    } else if (tested === 0) {
      push(
        createCheck({
          id: 'dead-controls',
          title: 'controls respond',
          status: 'skip',
          message: 'no interactive controls found'
        })
      );
    } else {
      push(
        createCheck({
          id: 'dead-controls',
          title: 'controls respond',
          status: 'pass',
          message: `${tested} control${tested === 1 ? '' : 's'} responded to click${interaction.overlaysOpened ? `, ${interaction.overlaysOpened} overlay${interaction.overlaysOpened === 1 ? '' : 's'} opened` : ''}`
        })
      );
    }

    const escapeFailures = interaction.escapeFailures || [];
    if (!interaction.overlaysOpened) {
      push(
        createCheck({
          id: 'modal-escape',
          title: 'Escape closes overlays',
          status: 'skip',
          message: 'no dialog, drawer or menu opened during interaction'
        })
      );
    } else if (escapeFailures.length) {
      const dialogs = escapeFailures.filter((f) => f.kind === 'dialog');
      push(
        createCheck({
          id: 'modal-escape',
          title: 'Escape closes overlays',
          status: dialogs.length ? 'fail' : 'warn',
          severity: dialogs.length ? 'error' : 'warning',
          message: `${escapeFailures.length} overlay${escapeFailures.length === 1 ? '' : 's'} ignored the Escape key`,
          details: { escape: escapeFailures }
        })
      );
    } else {
      push(
        createCheck({
          id: 'modal-escape',
          title: 'Escape closes overlays',
          status: 'pass',
          message: `${interaction.overlaysOpened} overlay${interaction.overlaysOpened === 1 ? '' : 's'} closed on Escape`
        })
      );
    }
  }

  /* ------------------------------------------------------------ hover delta */
  let hover = null;
  try {
    hover = await runHoverDeltaSuite(adapter, {
      baseUrl: targetUrl,
      maxControls: opts.maxHoverControls ?? Math.min(8, opts.maxControls),
      hoverWait: opts.hoverWait
    });
  } catch (error) {
    push(
      createCheck({
        id: 'hover-delta',
        title: 'controls change on hover or focus',
        status: 'warn',
        severity: 'warning',
        message: `hover-delta gate failed to run: ${String(error && error.message ? error.message : error)}`
      })
    );
  }

  if (hover) {
    const deadHover = hover.dead || [];
    if (deadHover.length) {
      push(
        createCheck({
          id: 'hover-delta',
          title: 'controls change on hover or focus',
          status: 'fail',
          message: `${deadHover.length} of ${hover.tested} control${hover.tested === 1 ? '' : 's'} look identical at rest, on hover and on focus`,
          details: { controls: deadHover.map((entry) => ({ kind: entry.tag, label: entry.label, reason: entry.reason, selector: entry.selector })) }
        })
      );
    } else if (hover.tested === 0) {
      push(
        createCheck({
          id: 'hover-delta',
          title: 'controls change on hover or focus',
          status: 'skip',
          message: 'no button, link or card large enough to measure'
        })
      );
    } else {
      const focusOnly = hover.candidates.filter((entry) => entry.status === 'pass' && entry.hoverChanges.length === 0).length;
      push(
        createCheck({
          id: 'hover-delta',
          title: 'controls change on hover or focus',
          status: 'pass',
          message: `${hover.tested} control${hover.tested === 1 ? '' : 's'} changed on hover${focusOnly ? ` (${focusOnly} on focus only)` : ''}`
        })
      );
    }
  }

  /* ------------------------------------------------------- press feedback */
  let press = null;
  try {
    press = await runPressDeltaSuite(adapter, {
      baseUrl: targetUrl,
      maxControls: opts.maxPressControls ?? Math.min(6, opts.maxControls),
      pressWait: opts.pressWait
    });
  } catch (error) {
    push(
      createCheck({
        id: 'active-feedback',
        title: 'controls respond to press',
        status: 'warn',
        severity: 'warning',
        message: `press-feedback suite failed to run: ${String(error && error.message ? error.message : error)}`
      })
    );
  }

  if (press) {
    const flat = press.dead || [];
    if (flat.length) {
      push(
        createCheck({
          id: 'active-feedback',
          title: 'controls respond to press',
          status: 'fail',
          message: `${flat.length} of ${press.tested} pressed control${press.tested === 1 ? '' : 's'} look identical on press (no :active state)`,
          details: { controls: flat.map((entry) => ({ kind: entry.tag, label: entry.label, reason: entry.reason, selector: entry.selector })) }
        })
      );
    } else if (press.tested === 0) {
      push(
        createCheck({
          id: 'active-feedback',
          title: 'controls respond to press',
          status: 'skip',
          message: 'no button, link or card large enough to press'
        })
      );
    } else {
      push(
        createCheck({
          id: 'active-feedback',
          title: 'controls respond to press',
          status: 'pass',
          message: `${press.tested} pressed control${press.tested === 1 ? '' : 's'} changed while held down`
        })
      );
    }
  }

  /* ------------------------------------------------------------- diagnostics */
  const allConsole = uniqueBy(adapter.signals.consoleErrors, (entry) => `${entry.text}|${JSON.stringify(entry.location)}`);
  const pageErrors = uniqueBy(adapter.signals.pageErrors, (entry) => entry.message);
  const pageErrorTexts = pageErrors.map((e) => e.message);
  const consoleErrors = allConsole.filter((entry) => {
    if (isIgnored(entry.text, opts.ignoreConsole)) return false;
    if (pageErrorTexts.some((msg) => msg && entry.text.includes(msg))) return false;
    return true;
  });

  push(
    createCheck({
      id: 'console-errors',
      title: 'no console errors',
      status: consoleErrors.length ? 'fail' : 'pass',
      message: consoleErrors.length
        ? `${consoleErrors.length} console error${consoleErrors.length === 1 ? '' : 's'}`
        : 'console is clean',
      details: consoleErrors.length ? { console: consoleErrors.slice(0, 6) } : null
    })
  );

  push(
    createCheck({
      id: 'page-errors',
      title: 'no uncaught exceptions',
      status: pageErrors.length ? 'fail' : 'pass',
      message: pageErrors.length
        ? `${pageErrors.length} uncaught exception${pageErrors.length === 1 ? '' : 's'}`
        : 'no uncaught page errors',
      details: pageErrors.length ? { console: pageErrors } : null
    })
  );

  const sameOriginFailed = uniqueBy(
    adapter.signals.failedRequests.filter((request) => {
      if (request.status && request.status < 400) return false;
      try {
        return !origin || new URL(request.url).origin === origin;
      } catch {
        return false;
      }
    }),
    (request) => `${request.url}|${request.status || request.error}`
  );
  push(
    createCheck({
      id: 'failed-requests',
      title: 'same-origin requests succeed',
      status: sameOriginFailed.length ? 'warn' : 'pass',
      severity: 'warning',
      message: sameOriginFailed.length
        ? `${sameOriginFailed.length} same-origin request${sameOriginFailed.length === 1 ? '' : 's'} failed`
        : 'all same-origin requests succeeded',
      details: sameOriginFailed.length ? { requests: sameOriginFailed.slice(0, 6) } : null
    })
  );

  return {
    name: viewport.name,
    width: viewport.width,
    height: viewport.height,
    checks,
    screenshots
  };
}

export default runVerify;
