// Exact RBJ second-order low-pass magnitude response — mirrors the BiquadFilterNode in the
// Web Audio graph so the X/Y pad's curve is real filter maths, even before sound is enabled.

function lowpassMag(freq, cutoff, Q, sr = 48000) {
  const f = Math.min(freq, sr * 0.49)
  const w0 = (2 * Math.PI * cutoff) / sr
  const alpha = Math.sin(w0) / (2 * Q)
  const cosw0 = Math.cos(w0)
  const a0 = 1 + alpha
  const b0 = (1 - cosw0) / 2 / a0
  const b1 = (1 - cosw0) / a0
  const b2 = b0
  const a1 = (-2 * cosw0) / a0
  const a2 = (1 - alpha) / a0
  const w = (2 * Math.PI * f) / sr
  const cosw = Math.cos(w)
  const sinw = Math.sin(w)
  const numRe = b0 + b1 * cosw + b2 * Math.cos(2 * w)
  const numIm = -(b1 * sinw + b2 * Math.sin(2 * w))
  const denRe = 1 + a1 * cosw + a2 * Math.cos(2 * w)
  const denIm = -(a1 * sinw + a2 * Math.sin(2 * w))
  return Math.sqrt((numRe * numRe + numIm * numIm) / (denRe * denRe + denIm * denIm))
}

// Returns an SVG path in a 300 x 120 viewBox. X is logarithmic 30 Hz -> 16 kHz,
// Y maps +18 dB (top) to -36 dB (bottom).
export function buildCurvePath(cutoff, resonance, width = 300, height = 120, steps = 96) {
  const fMin = 30
  const fMax = 16000
  const dbTop = 18
  const dbBottom = -36
  let d = ''
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps
    const f = fMin * Math.pow(fMax / fMin, t)
    const mag = lowpassMag(f, cutoff, resonance)
    const db = 20 * Math.log10(Math.max(mag, 0.0001))
    const x = t * width
    const y = ((dbTop - Math.min(dbTop, Math.max(dbBottom, db))) / (dbTop - dbBottom)) * height
    d += `${i === 0 ? 'M' : 'L'}${x.toFixed(2)},${y.toFixed(2)} `
  }
  return d.trim()
}

export function formatHz(hz) {
  if (hz >= 1000) return `${(hz / 1000).toFixed(hz >= 10000 ? 1 : 2)} kHz`
  return `${Math.round(hz)} Hz`
}
