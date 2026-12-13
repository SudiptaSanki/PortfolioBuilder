/* ASCII Reveal — projects sampled into a character grid.
   A 2x scene is painted offscreen, averaged into cells, then mapped onto a
   luminance ramp. No per-character DOM, just one <pre> of text. */

import { paintScene } from './art.js';

const RAMP = ' .:-=+*#%@';

export function asciiFor(project, cols = 96, rows = 44, invert = false) {
  const off = document.createElement('canvas');
  const paintW = 220;
  const paintH = Math.max(40, Math.round((rows / cols) * paintW * 1.15));
  off.width = paintW;
  off.height = paintH;
  const ctx = off.getContext('2d');
  paintScene(ctx, paintW, paintH, project);

  const small = document.createElement('canvas');
  small.width = cols;
  small.height = rows;
  const sctx = small.getContext('2d');
  sctx.imageSmoothingEnabled = true;
  sctx.drawImage(off, 0, 0, cols, rows);
  const data = sctx.getImageData(0, 0, cols, rows).data;

  const lines = [];
  for (let y = 0; y < rows; y++) {
    let line = '';
    for (let x = 0; x < cols; x++) {
      const i = (y * cols + x) * 4;
      const lum = (0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]) / 255;
      const idx = Math.min(RAMP.length - 1, Math.floor(Math.pow(lum, 0.45) * RAMP.length));
      line += invert ? RAMP[RAMP.length - 1 - idx] : RAMP[idx];
    }
    lines.push(line);
  }
  return lines.join('\n');
}

export function renderAsciiInto(pre, project, opts = {}) {
  const own = pre.getBoundingClientRect();
  const boxEl = pre.parentElement || pre;
  const box = boxEl.getBoundingClientRect();
  const width = Math.max(box.width || 0, own.width || 0, 260);
  const height = Math.max(box.height || 0, 220);
  const innerW = Math.max(120, width - 28);
  const innerH = Math.max(80, height - 28);
  const maxCols = Math.max(40, Math.floor(innerW / 3.2));
  const wanted = Math.round(opts.cols || 110);
  const cols = Math.max(40, Math.min(maxCols, wanted));
  const fs = Math.max(3.4, innerW / (cols * 0.602));
  let rows = Math.round(innerH / (fs * 1.03));
  rows = Math.max(14, Math.min(120, rows));
  pre.style.fontSize = `${fs.toFixed(2)}px`;
  pre.style.lineHeight = '1.03';
  pre.textContent = asciiFor(project, cols, rows, Boolean(opts.invert));
}
