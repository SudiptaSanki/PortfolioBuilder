// Opt-in Web Audio feedback (muted until the visitor turns sound on):
// a crisp metallic snip for the nickel shears, a small switch click for the lamp,
// and a soft cloth brush when a swatch turns.
let ctx = null;
let noiseBuf = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return null;
  if (!ctx) {
    try { ctx = new AC(); } catch (e) { return null; }
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  return ctx;
}

function noise(c) {
  if (!noiseBuf) {
    noiseBuf = c.createBuffer(1, Math.floor(c.sampleRate * 0.25), c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < d.length; i += 1) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
}

function ping(c, at, freq, dur, gainV, type = 'triangle') {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, at);
  o.frequency.exponentialRampToValueAtTime(Math.max(80, freq * 0.42), at + dur);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(gainV, at + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(c.destination);
  o.start(at);
  o.stop(at + dur + 0.02);
}

function hiss(c, at, dur, gainV, cutoff, q = 0.8) {
  const src = c.createBufferSource();
  src.buffer = noise(c);
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(cutoff, at);
  f.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(gainV, at + 0.005);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(f).connect(g).connect(c.destination);
  src.start(at);
  src.stop(at + dur + 0.02);
}

export function tick(kind) {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + 0.005;
  if (kind === 'snip') {
    // two crisp blade snips, the second lighter
    hiss(c, now, 0.05, 0.2, 5200, 1.6);
    ping(c, now, 3400, 0.06, 0.09, 'triangle');
    hiss(c, now + 0.26, 0.045, 0.13, 6000, 1.8);
    ping(c, now + 0.26, 4100, 0.05, 0.06, 'triangle');
  } else if (kind === 'lamp') {
    hiss(c, now, 0.03, 0.12, 2400, 1.2);
    ping(c, now, 900, 0.05, 0.05, 'square');
  } else if (kind === 'cloth') {
    hiss(c, now, 0.085, 0.11, 1300, 0.6);
    hiss(c, now + 0.06, 0.07, 0.07, 800, 0.6);
  } else {
    hiss(c, now, 0.09, 0.07, 1100, 0.7);
  }
}
