// Clone X-Ray — tiny pure-Node PNG decoder + pixel diff.
// Supports 8-bit PNGs (color types 0, 2, 4, 6; non-interlaced) — exactly what Chromium screenshots emit.
// No dependencies beyond Node's built-in zlib.

import zlib from 'node:zlib';

const SIG = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

export function decodePng(buf) {
  if (!Buffer.isBuffer(buf) || buf.length < 33 || !buf.subarray(0, 8).equals(SIG)) {
    throw new Error('Not a PNG buffer');
  }
  let pos = 8;
  let width = 0, height = 0, bitDepth = 0, colorType = 0, interlace = 0;
  const idat = [];
  while (pos < buf.length) {
    const len = buf.readUInt32BE(pos);
    const type = buf.toString('ascii', pos + 4, pos + 8);
    const data = buf.subarray(pos + 8, pos + 8 + len);
    if (type === 'IHDR') {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      interlace = data[12];
    } else if (type === 'IDAT') {
      idat.push(data);
    } else if (type === 'IEND') break;
    pos += 12 + len;
  }
  if (bitDepth !== 8) throw new Error(`Unsupported PNG bit depth ${bitDepth}`);
  if (interlace !== 0) throw new Error('Interlaced PNG not supported');
  const channels = { 0: 1, 2: 3, 4: 2, 6: 4 }[colorType];
  if (!channels) throw new Error(`Unsupported PNG color type ${colorType}`);
  const raw = zlib.inflateSync(Buffer.concat(idat));
  const stride = width * channels;
  const out = Buffer.alloc(width * height * 4);
  let prev = Buffer.alloc(stride);
  let cur = Buffer.alloc(stride);
  let rp = 0;
  for (let y = 0; y < height; y++) {
    const filter = raw[rp++];
    raw.copy(cur, 0, rp, rp + stride);
    rp += stride;
    for (let i = 0; i < stride; i++) {
      const a = i >= channels ? cur[i - channels] : 0;
      const b = prev[i];
      const c = i >= channels ? prev[i - channels] : 0;
      let v = cur[i];
      if (filter === 1) v = (v + a) & 255;
      else if (filter === 2) v = (v + b) & 255;
      else if (filter === 3) v = (v + ((a + b) >> 1)) & 255;
      else if (filter === 4) {
        const p = a + b - c;
        const pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c);
        const pr = pa <= pb && pa <= pc ? a : pb <= pc ? b : c;
        v = (v + pr) & 255;
      }
      cur[i] = v;
    }
    // Convert to RGBA
    for (let x = 0; x < width; x++) {
      const o = (y * width + x) * 4;
      const s = x * channels;
      if (channels === 4) { out[o] = cur[s]; out[o + 1] = cur[s + 1]; out[o + 2] = cur[s + 2]; out[o + 3] = cur[s + 3]; }
      else if (channels === 3) { out[o] = cur[s]; out[o + 1] = cur[s + 1]; out[o + 2] = cur[s + 2]; out[o + 3] = 255; }
      else if (channels === 2) { const g = cur[s]; out[o] = g; out[o + 1] = g; out[o + 2] = g; out[o + 3] = cur[s + 1]; }
      else { const g = cur[s]; out[o] = g; out[o + 1] = g; out[o + 2] = g; out[o + 3] = 255; }
    }
    const t = prev; prev = cur; cur = t;
  }
  return { width, height, data: out };
}

// Compare two same-size (or overlapping) RGBA images.
// diffPct = % of pixels whose summed channel delta exceeds `threshold`; meanAbs = average per-channel delta (0-255).
export function diffImages(aBuf, bBuf, { threshold = 28, ignoreAlpha = true } = {}) {
  const A = Buffer.isBuffer(aBuf) && aBuf.width ? aBuf : decodePng(aBuf);
  const B = Buffer.isBuffer(bBuf) && bBuf.width ? bBuf : decodePng(bBuf);
  const w = Math.min(A.width, B.width);
  const h = Math.min(A.height, B.height);
  let changed = 0, sum = 0, n = 0;
  let minX = w, minY = h, maxX = -1, maxY = -1;
  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const oa = (y * A.width + x) * 4;
      const ob = (y * B.width + x) * 4;
      const d = Math.abs(A.data[oa] - B.data[ob]) + Math.abs(A.data[oa + 1] - B.data[ob + 1]) + Math.abs(A.data[oa + 2] - B.data[ob + 2]);
      if (d > threshold) {
        changed++;
        if (x < minX) minX = x;
        if (x > maxX) maxX = x;
        if (y < minY) minY = y;
        if (y > maxY) maxY = y;
      }
      sum += d / 3;
      n++;
    }
  }
  return {
    width: w,
    height: h,
    diffPct: n ? +((changed / n) * 100).toFixed(3) : 0,
    meanAbs: n ? +(sum / n).toFixed(2) : 0,
    changedPx: changed,
    bbox: maxX >= 0 ? { x: minX, y: minY, w: maxX - minX + 1, h: maxY - minY + 1 } : null,
    sizeMismatch: A.width !== B.width || A.height !== B.height,
  };
}

// Build an RGBA image from raw rgba data (used by the 1×1 / solid checks if needed).
export function blankImage(w, h, rgba = [0, 0, 0, 255]) {
  const data = Buffer.alloc(w * h * 4);
  for (let i = 0; i < w * h; i++) { data[i * 4] = rgba[0]; data[i * 4 + 1] = rgba[1]; data[i * 4 + 2] = rgba[2]; data[i * 4 + 3] = rgba[3]; }
  return { width: w, height: h, data };
}
