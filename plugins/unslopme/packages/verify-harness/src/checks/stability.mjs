/**
 * Zero-CLS streaming and reduced-motion gates.
 *
 * Two failures that a screenshot after the fact cannot show:
 *
 *  - A streamed answer, feed or results list grows after paint inside a
 *    container with no reserved space, so everything below it jumps. The gate
 *    reads the layout-shift entries the browser recorded and the streaming
 *    containers that reserve nothing.
 *  - A canvas render loop keeps drawing when the visitor asked for reduced
 *    motion. CSS animations are visible to `document.getAnimations()`; a
 *    requestAnimationFrame loop is not, so the gate counts frames while the
 *    preference is emulated.
 */
import { callExpression, stabilityProbe, resetFrameProbe } from './inpage.mjs';

export const CLS_BUDGET = 0.1;
export const CLS_WARN = 0.05;

/**
 * Read the recorded layout shifts and streaming containers.
 * @param {object} adapter
 */
export async function readStability(adapter, options = {}) {
  try {
    const result = await adapter.evaluate(callExpression(stabilityProbe, { limit: options.limit ?? 8 }));
    return result || null;
  } catch {
    return null;
  }
}

/**
 * Count animation frames over a window. Used while reduced motion is emulated.
 *
 * @param {object} adapter
 * @param {number} [windowMs]
 * @returns {Promise<{frames:number, canvasCount:number, visibleCanvas:boolean}>}
 */
export async function measureFrames(adapter, windowMs = 600) {
  try {
    await adapter.evaluate(callExpression(resetFrameProbe));
    await adapter.wait(windowMs);
    const result = await adapter.evaluate(callExpression(stabilityProbe, { limit: 1 }));
    return {
      frames: result ? result.frames : 0,
      canvasCount: result ? result.canvasCount : 0,
      visibleCanvas: result ? result.visibleCanvas : false
    };
  } catch (error) {
    return { frames: 0, canvasCount: 0, visibleCanvas: false, error: String(error && error.message ? error.message : error) };
  }
}

/** Frames above this in a 600ms window mean a render loop is still running. */
export const FRAME_BUDGET = 18;

export default readStability;
