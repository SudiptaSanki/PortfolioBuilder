/**
 * Press-Feedback check (v1.4.0).
 *
 * Hover alone is not tactile feedback: a control that lights up under the
 * pointer but looks identical the moment it is pressed reads as a picture with
 * a hover state. This suite presses each sampled control with a real pointer
 * (`mouse.down()`), reads the visible computed properties while the button is
 * held, and compares them with the hovered-but-unpressed state. One visible
 * change — a 1 to 2px press translate, a darker fill, a shadow drop, a scale —
 * passes. An outline-only change is ignored, like the browser's native ring.
 *
 * The pointer is moved away before release so the press never fires a click.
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
 * @param {object} adapter
 * @param {{baseUrl?:string, maxControls?:number, pressWait?:number}} options
 */
export async function runPressDeltaSuite(adapter, options = {}) {
  const maxControls = options.maxControls ?? 8;
  let discovery;
  try {
    if (options.baseUrl) {
      await adapter.goto(options.baseUrl);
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
    const target = `[data-unslopme-hover="${candidate.index}"]`;
    try {
      await adapter.hoverAt(2, 2);
      await adapter.wait(50);
      if (typeof adapter.hoverSelector === 'function') await adapter.hoverSelector(target);
      else await adapter.hoverAt(candidate.cx, candidate.cy);
      await adapter.wait(options.pressWait ?? 140);
      const hovered = await measure(adapter, candidate.index, 'press');
      if (!hovered || !hovered.found) {
        results.push({ ...candidate, status: 'skip', reason: 'control disappeared before it could be pressed' });
        continue;
      }
      await adapter.pressDown();
      await adapter.wait(options.pressWait ?? 140);
      const pressed = await measure(adapter, candidate.index, 'press');
      // Move the pointer off the control before releasing so no click fires.
      await adapter.hoverAt(2, 2);
      await adapter.wait(40);
      await adapter.pressUp();
      await adapter.wait(40);
      const changes = diff(hovered, pressed).filter(
        (key) => !key.endsWith(':outline-color') && !key.endsWith(':outline-width')
      );
      if (changes.length) {
        results.push({ ...candidate, status: 'pass', pressChanges: changes, evidence: changes.slice(0, 4) });
      } else {
        results.push({
          ...candidate,
          status: 'fail',
          pressChanges: [],
          reason: 'looks identical while pressed — no :active state'
        });
      }
    } catch (error) {
      try {
        await adapter.hoverAt(2, 2);
        await adapter.pressUp();
      } catch {
        /* ignore */
      }
      results.push({
        ...candidate,
        status: 'warn',
        reason: `could not measure press: ${String(error && error.message ? error.message : error)}`
      });
    }
  }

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

export default runPressDeltaSuite;
