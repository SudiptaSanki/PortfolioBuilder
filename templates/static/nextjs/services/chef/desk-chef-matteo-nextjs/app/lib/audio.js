// Opt-in Web Audio feedback (muted until the visitor turns sound on):
// a mechanical tick for the copper timer, a paper flick for cards and pages.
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

function click(c, at, freq, dur, gainV, type = 'square') {
  const o = c.createOscillator();
  const g = c.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, at);
  o.frequency.exponentialRampToValueAtTime(Math.max(80, freq * 0.35), at + dur);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(gainV, at + 0.004);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(c.destination);
  o.start(at);
  o.stop(at + dur + 0.02);
}

function hiss(c, at, dur, gainV, cutoff) {
  const src = c.createBufferSource();
  src.buffer = noise(c);
  const f = c.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.setValueAtTime(cutoff, at);
  f.Q.value = 0.8;
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(gainV, at + 0.006);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  src.connect(f).connect(g).connect(c.destination);
  src.start(at);
  src.stop(at + dur + 0.02);
}

export function tick(kind) {
  const c = getCtx();
  if (!c) return;
  const now = c.currentTime + 0.005;
  if (kind === 'timer') {
    // two-part mechanical click + tiny bell ping
    hiss(c, now, 0.035, 0.16, 2600);
    click(c, now, 1900, 0.05, 0.08);
    click(c, now + 0.075, 2350, 0.09, 0.06, 'triangle');
    hiss(c, now + 0.07, 0.03, 0.1, 3200);
  } else if (kind === 'card') {
    hiss(c, now, 0.075, 0.1, 1500);
    hiss(c, now + 0.05, 0.06, 0.06, 900);
  } else {
    hiss(c, now, 0.09, 0.07, 1100);
  }
}
