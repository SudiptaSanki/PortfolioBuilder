/**
 * Hover-Delta Gate.
 *
 * Inspired by ns-ui, whose Playwright suite refuses to pass a component whose
 * hover looks identical to its resting state. A control that renders the same
 * computed style at rest and under the pointer reads as a picture of a
 * control: the reader has no confirmation that it is alive.
 *
 * The gate measures the visible properties of each candidate — transform,
 * fill, text colour, border, shadow, opacity, outline, underline — on the
 * element and up to three of its children, at rest, under the pointer, and
 * with keyboard focus. One changed property is enough to pass; a `cursor`
 * change alone is not, because it is not drawn on the control.
 */
import { callExpression, hoverProbe, hoverSignatureProbe } from './inpage.mjs';

function flatten(signature) {
  const map = {};
  for (const part of signature || []) {
    for (const [prop, value] of Object.entries(part.styles || {})) {
      map[`${part.part}:${prop}`] = value;
    }
  }
  return map;
}

function diff(before, after) {
  const a = flatten(before && before.parts);
  const b = flatten(after && after.parts);
  const keys = new Set([...Object.keys(a), ...Object.keys(b)]);
  const changed = [];
  for (const key of keys) {
    if (a[key] !== b[key]) changed.push(key);
  }
  return changed;
}

async function measure(adapter, index, mode) {
  return adapter.evaluate(callExpression(hoverSignatureProbe, { index, mode }));
}

/**
 * Run the hover and focus delta suite.
 *
 * @param {object} adapter
 * @param {{baseUrl:string, maxControls?:number, hoverWait?:number, focusWait?:number}} options
 * @returns {Promise<{candidates:Array, dead:Array, tested:number, skipped:number, total:number}>}
 */
export async function runHoverDeltaSuite(adapter, options) {
  const maxControls = options.maxControls ?? 8;
  let discovery;
  try {
    // Start from a clean page: the interaction suite may leave an overlay open
    // or the page scrolled, and a hover measurement needs the resting state.
    if (options.baseUrl) {
      await adapter.goto(options.baseUrl);
      // Let first-paint work and any streamed demo content settle before the
      // candidate list is taken, so a stamped control keeps its coordinates.
      await adapter.wait(700);
    }
    discovery = await adapter.evaluate(callExpression(hoverProbe, { max: maxControls }));
  } catch (error) {
    return {
      candidates: [],
      dead: [],
      tested: 0,
      skipped: 0,
      total: 0,
      error: String(error && error.message ? error.message : error)
    };
  }

  const candidates = (discovery && discovery.candidates) || [];
  if (!candidates.length) {
    return { candidates: [], dead: [], tested: 0, skipped: 0, total: (discovery && discovery.total) || 0 };
  }

  const results = [];
  for (const candidate of candidates) {
    let rest;
    let hover;
    try {
      await adapter.hoverAt(2, 2);
      await adapter.wait(70);
      rest = await measure(adapter, candidate.index, 'rest');
      if (!rest || !rest.found) {
        results.push({ ...candidate, status: 'skip', reason: 'control disappeared before it could be hovered' });
        continue;
      }
      // Hover by selector: Playwright scrolls the control into view and waits for
      // it to stop moving, which keeps the measurement on the element even when
      // streamed content shifts the section between discovery and the hover.
      const target = `[data-unslopme-hover="${candidate.index}"]`;
      if (typeof adapter.hoverSelector === 'function') await adapter.hoverSelector(target);
      else await adapter.hoverAt(candidate.cx, candidate.cy);
      await adapter.wait(options.hoverWait ?? 300);
      hover = await measure(adapter, candidate.index, 'hover');
    } catch (error) {
      results.push({
        ...candidate,
        status: 'warn',
        reason: `could not measure hover: ${String(error && error.message ? error.message : error)}`
      });
      continue;
    }

    const hoverChanges = diff(rest, hover);
    if (hoverChanges.length) {
      results.push({ ...candidate, status: 'pass', hoverChanges, focusChanges: [], evidence: hoverChanges.slice(0, 4) });
      continue;
    }

    // No hover change: keyboard focus may still give the control a state.
    let focus = null;
    try {
      await adapter.hoverAt(2, 2);
      await adapter.wait(90);
      focus = await measure(adapter, candidate.index, 'focus');
      await adapter.wait(options.focusWait ?? 90);
    } catch {
      focus = null;
    }
    const focusChanges = (focus ? diff(rest, focus) : []).filter(
      // The browser's own focus ring is not designed state: an outline-only
      // change on focus would pass every native control with no work at all.
      (key) => !key.endsWith(':outline-color') && !key.endsWith(':outline-width')
    );
    if (focusChanges.length) {
      results.push({
        ...candidate,
        status: 'pass',
        hoverChanges: [],
        focusChanges,
        focusVisible: !!focus.focusVisible,
        evidence: focusChanges.slice(0, 4)
      });
      continue;
    }

    results.push({
      ...candidate,
      status: 'fail',
      hoverChanges: [],
      focusChanges: [],
      reason: rest.cursor === 'pointer'
        ? 'pointer cursor but no visible style change on hover or focus'
        : 'no visible style change on hover or focus'
    });
  }

  // Leave the page at rest for the checks that follow.
  try {
    await adapter.hoverAt(2, 2);
    await adapter.wait(60);
  } catch {
    /* ignore */
  }

  const dead = results.filter((entry) => entry.status === 'fail');
  return {
    candidates: results,
    dead,
    tested: results.filter((entry) => entry.status === 'pass' || entry.status === 'fail').length,
    skipped: results.filter((entry) => entry.status === 'skip').length,
    total: (discovery && discovery.total) || candidates.length
  };
}

export default runHoverDeltaSuite;
