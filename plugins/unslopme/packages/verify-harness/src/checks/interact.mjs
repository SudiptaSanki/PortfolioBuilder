/**
 * Interactive control exercise and keyboard audit.
 *
 * Discovers buttons, tabs, toggles, disclosure controls, links and sliders,
 * clicks (or drags) them one at a time on a freshly loaded page, and decides
 * whether the page responded: URL change, scroll, DOM mutation outside the
 * control itself, aria state flip, new overlay, popup or value change.
 * Dialogs that open are checked for Escape-to-close.
 */
import {
  callExpression,
  discoverProbe,
  interactionProbe,
  overlayProbe,
  activeElementProbe
} from './inpage.mjs';

function comparableState(state) {
  if (!state) return '';
  const keys = Object.keys(state).sort();
  return keys.map((k) => `${k}=${state[k]}`).join('&');
}

function overlayKey(list) {
  return (list || [])
    .map((o) => `${o.kind}:${o.selector}`)
    .sort()
    .join('|');
}

async function readMutationCount(adapter) {
  try {
    return await adapter.evaluate(
      '(() => (window.__unslopmeRec ? window.__unslopmeRec.meaningful : 0))()'
    );
  } catch {
    return 0;
  }
}

/**
 * Click / drag one control and report whether the page responded.
 */
async function exerciseControl(adapter, control, options) {
  const baseUrl = options.baseUrl;

  for (let attempt = 1; attempt <= 2; attempt += 1) {
    await adapter.goto(baseUrl);
    const before = await adapter.evaluate(
      callExpression(interactionProbe, {
        phase: 'before',
        selector: control.selector,
        index: control.index
      })
    );
    if (!before || !before.found) {
      return { status: 'skip', reason: 'control disappeared before it could be clicked' };
    }
    if (before.obstructed) {
      return {
        status: 'warn',
        reason: `control is covered by ${before.hit || 'another element'} at its click point`
      };
    }

    // Measure the page's background mutation rate so continuous animations or
    // clocks do not make a dead control look responsive.
    await adapter.wait(220);
    const baseline = await readMutationCount(adapter);

    let dragged = false;
    if (control.kind === 'slider') {
      const x1 = Math.round(before.cx - before.width / 2 + before.width * 0.2);
      const x2 = Math.round(before.cx - before.width / 2 + before.width * 0.82);
      await adapter.drag(x1, before.cy, x2, before.cy);
      dragged = true;
    } else {
      await adapter.clickAt(before.cx, before.cy);
    }
    await adapter.wait(options.interactionWait ?? 420);

    const after = await adapter.evaluate(
      callExpression(interactionProbe, {
        phase: 'after',
        selector: control.selector,
        index: control.index
      })
    );
    if (!after) {
      return { status: 'skip', reason: 'page state unreadable after the click' };
    }

    const urlChanged = after.url !== before.url;
    const scrollChanged = Math.abs((after.scrollY || 0) - (before.scrollY || 0)) > 2;
    const mutationDelta = (after.recMeaningful || 0) - baseline;
    const stateChanged = comparableState(after.state) !== comparableState(before.state);
    const openedPopup = (after.opens || 0) > 0;
    const beforeOverlays = before.overlays || [];
    const afterOverlays = after.overlays || [];
    const overlayChanged = overlayKey(beforeOverlays) !== overlayKey(afterOverlays);
    const newOverlays = afterOverlays.filter(
      (o) => !beforeOverlays.some((b) => b.selector === o.selector && b.kind === o.kind)
    );

    const responded =
      urlChanged || scrollChanged || mutationDelta > 0 || stateChanged || openedPopup || overlayChanged;

    if (!responded && attempt === 1) {
      continue; // one retry before calling it dead
    }

    const evidence = [];
    if (urlChanged) evidence.push('navigated');
    if (scrollChanged) evidence.push('scrolled');
    if (mutationDelta > 0) evidence.push(`${mutationDelta} DOM change${mutationDelta === 1 ? '' : 's'}`);
    if (stateChanged) evidence.push('state flipped');
    if (openedPopup) evidence.push(`opened popup ${after.lastOpen ? '→ ' + after.lastOpen : ''}`.trim());
    if (overlayChanged) evidence.push('overlay ' + (newOverlays.length ? 'opened' : 'closed'));

    const result = {
      status: responded ? 'pass' : 'fail',
      reason: responded
        ? evidence.join(', ')
        : dragged
          ? 'dragging the slider changed nothing'
          : 'clicking changed nothing on the page',
      attempts: attempt,
      evidence,
      samples: (after.samples || []).slice(0, 4)
    };

    // Escape-to-close for anything that just opened.
    if (newOverlays.length) {
      const escapes = [];
      for (const overlay of newOverlays) {
        await adapter.press('Escape');
        await adapter.wait(320);
        const remaining = await adapter.evaluate(callExpression(overlayProbe, undefined));
        const stillOpen = (remaining || []).some((o) => o.selector === overlay.selector);
        escapes.push({
          overlay: `${overlay.kind} ${overlay.selector}`,
          kind: overlay.kind,
          closed: !stillOpen
        });
      }
      result.escape = escapes;
    }

    return result;
  }

  return { status: 'fail', reason: 'clicking changed nothing on the page' };
}

/**
 * Run the interaction suite for one viewport.
 * @returns {Promise<{controls:Array, dead:Array, skipped:object, total:number}>}
 */
export async function runInteractionSuite(adapter, options) {
  const maxControls = options.maxControls ?? 12;
  let discovery;
  try {
    discovery = await adapter.evaluate(
      callExpression(discoverProbe, {
        max: maxControls + 10,
        allowDestructive: !!options.allowDestructive
      })
    );
  } catch (error) {
    return {
      controls: [],
      dead: [],
      skipped: {},
      total: 0,
      error: String(error && error.message ? error.message : error)
    };
  }

  const candidates = (discovery.candidates || []).slice(0, maxControls);
  const controls = [];
  let overlaysOpened = 0;
  let escapeFailures = [];

  for (const control of candidates) {
    if (control.selected && control.kind === 'tab') {
      controls.push({
        ...control,
        status: 'skip',
        reason: 'tab is already selected'
      });
      continue;
    }

    if (control.selfLink) {
      controls.push({
        ...control,
        status: 'skip',
        reason: 'link already points at this page'
      });
      continue;
    }

    let outcome;
    try {
      outcome = await exerciseControl(adapter, control, options);
    } catch (error) {
      outcome = {
        status: 'warn',
        reason: `could not exercise control: ${String(error && error.message ? error.message : error)}`
      };
    }
    controls.push({ ...control, ...outcome });
    if (outcome.escape) {
      overlaysOpened += outcome.escape.length;
      for (const esc of outcome.escape) {
        if (!esc.closed) escapeFailures.push(esc);
      }
    }
  }

  const dead = controls.filter((c) => c.status === 'fail');
  return {
    controls,
    dead,
    escapeFailures,
    overlaysOpened,
    total: discovery.total || candidates.length,
    skipped: discovery.skipped || {},
    tested: controls.filter((c) => c.status === 'pass' || c.status === 'fail').length
  };
}

/**
 * Tab through the page and record focus stops and visible focus indicators.
 */
export async function runKeyboardAudit(adapter, options = {}) {
  const maxTabs = options.maxTabs ?? 8;
  await adapter.goto(options.baseUrl || adapter.currentUrl);
  try {
    await adapter.evaluate('(() => { if (document.activeElement && document.activeElement.blur) document.activeElement.blur(); window.scrollTo(0, 0); return true; })()');
  } catch {
    /* ignore */
  }
  await adapter.wait(120);

  const stops = [];
  let previous = null;
  for (let i = 0; i < maxTabs; i += 1) {
    try {
      await adapter.press('Tab');
    } catch {
      break;
    }
    await adapter.wait(90);
    let info;
    try {
      info = await adapter.evaluate(callExpression(activeElementProbe, undefined));
    } catch {
      break;
    }
    if (!info || info.empty) break;
    const signature = `${info.signature}#${i}`;
    if (info.signature === previous) break;
    previous = info.signature;
    stops.push({ ...info, order: i + 1, signature });
  }

  const withoutIndicator = stops.filter((s) => !s.visibleIndicator);
  return {
    stops,
    count: stops.length,
    withoutIndicator,
    noFocusable: stops.length === 0
  };
}
