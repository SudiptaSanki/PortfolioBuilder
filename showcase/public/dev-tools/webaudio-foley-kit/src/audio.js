/* ==========================================================================
   Foley — audio engine
   One AudioContext, created on the first sound, through a compressor and a
   master gain. Every sound is scheduled from layer data, so the same numbers
   you tune in the rack are the numbers written into the exported code.
   ========================================================================== */

const AC = () => window.AudioContext || window.webkitAudioContext;

let ctx = null;
let bus = null;
let master = null;
let buffer = null;
let muted = false;
let volume = 0.85;
let plays = 0;
let lastPlayed = null;
let activeUntil = 0;
let ticker = null;

const listeners = new Set();

function notify() {
  for (const fn of listeners) fn(snapshot());
}

export function subscribe(fn) {
  listeners.add(fn);
  fn(snapshot());
  return () => listeners.delete(fn);
}

export function snapshot() {
  return {
    created: !!ctx,
    state: ctx ? ctx.state : 'idle',
    sampleRate: ctx ? ctx.sampleRate : 0,
    plays,
    lastPlayed,
    voices: activeUntil > performance.now() ? currentVoices : 0,
    muted,
    volume,
  };
}

let currentVoices = 0;

export function ensureContext() {
  if (!ctx) {
    const Ctor = AC();
    if (!Ctor) throw new Error('Web Audio is not available in this browser');
    ctx = new Ctor({ latencyHint: 'interactive' });
    bus = ctx.createDynamicsCompressor();
    bus.threshold.value = -16;
    bus.knee.value = 18;
    bus.ratio.value = 4;
    bus.attack.value = 0.003;
    bus.release.value = 0.14;
    master = ctx.createGain();
    master.gain.value = muted ? 0 : volume;
    bus.connect(master);
    master.connect(ctx.destination);
  }
  if (ctx.state === 'suspended') ctx.resume().catch(() => {});
  notify();
  return ctx;
}

function noiseFor(c) {
  if (!buffer || buffer.sampleRate !== c.sampleRate) {
    buffer = c.createBuffer(1, Math.floor(c.sampleRate * 1.5), c.sampleRate);
    const d = buffer.getChannelData(0);
    for (let i = 0; i < d.length; i += 1) d[i] = Math.random() * 2 - 1;
  }
  return buffer;
}

/** Schedule one layer set into a context, at an absolute time. */
export function schedule(c, layers, when, out) {
  for (const n of layers) {
    const t0 = when + (n.at || 0) / 1000;
    const t1 = t0 + n.ms / 1000;
    const tg = n.glide ? t0 + n.glide / 1000 : t1;
    let src;
    let head;
    if (n.type === 'noise') {
      src = c.createBufferSource();
      src.buffer = noiseFor(c);
      src.loop = true;
      const f = c.createBiquadFilter();
      f.type = n.filter || 'lowpass';
      f.frequency.setValueAtTime(n.hz, t0);
      if (n.to) f.frequency.exponentialRampToValueAtTime(n.to, tg);
      if (n.q != null) f.Q.value = n.q;
      src.connect(f);
      head = f;
    } else {
      const o = c.createOscillator();
      o.type = n.wave || 'sine';
      o.frequency.setValueAtTime(n.hz, t0);
      if (n.to) o.frequency.exponentialRampToValueAtTime(n.to, tg);
      src = o;
      head = o;
    }
    const g = c.createGain();
    const atk = Math.min((n.atk || 3) / 1000, (n.ms / 1000) * 0.5);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, n.gain), t0 + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t1);
    let tail = head;
    if (n.cut) {
      const f = c.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = n.cut;
      head.connect(f);
      tail = f;
    }
    tail.connect(g);
    g.connect(out);
    if (n.type === 'noise') src.start(t0, Math.random() * 1.2);
    else src.start(t0);
    src.stop(t1 + 0.03);
  }
}

/**
 * Play a tuned sound. Returns false when muted, so the UI can stay honest.
 */
export function play(id, layers) {
  if (muted) return false;
  const c = ensureContext();
  const when = c.currentTime + 0.006;
  schedule(c, layers, when, bus);
  plays += 1;
  lastPlayed = { id, at: performance.now() };
  currentVoices = layers.length;
  const tail = layers.reduce((m, l) => Math.max(m, (l.at || 0) + l.ms), 0);
  activeUntil = performance.now() + tail + 150;
  if (!ticker) {
    ticker = setInterval(() => {
      if (activeUntil <= performance.now()) {
        currentVoices = 0;
        clearInterval(ticker);
        ticker = null;
        notify();
      }
    }, 90);
  }
  notify();
  return true;
}

export function setMuted(on) {
  muted = !!on;
  if (master && ctx) master.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.012);
  notify();
}

export function isMuted() {
  return muted;
}

export function setVolume(v) {
  volume = Math.min(1, Math.max(0, v));
  if (master && ctx) master.gain.setTargetAtTime(muted ? 0 : volume, ctx.currentTime, 0.015);
  notify();
}

/* --------------------------------------------------------------------------
   Offline approximation for the readout. Runs the same layers through a
   one-pole filter and the same attack/decay shape, at display resolution,
   so the picture follows every slider without touching the audio thread.
   -------------------------------------------------------------------------- */

function waveAt(type, phase) {
  const x = phase % (Math.PI * 2);
  if (type === 'square') return x < Math.PI ? 1 : -1;
  if (type === 'sawtooth') return 1 - (2 * x) / (Math.PI * 2);
  if (type === 'triangle') return 4 * Math.abs((x / (Math.PI * 2)) % 1 - 0.5) - 1;
  return Math.sin(x);
}

export function sample(layers, sr = 12000) {
  const duration = Math.max(40, layers.reduce((m, l) => Math.max(m, (l.at || 0) + l.ms), 0));
  const n = Math.ceil((duration / 1000) * sr) + 1;
  const data = new Float32Array(n);
  let seed = 0x9e3779b9;
  const rnd = () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };

  for (const l of layers) {
    const start = Math.round(((l.at || 0) / 1000) * sr);
    const len = Math.max(1, Math.round((l.ms / 1000) * sr));
    const dur = l.ms / 1000;
    const atk = Math.min((l.atk || 3) / 1000, dur * 0.5);
    const glide = l.glide ? Math.max(1, Math.round((l.glide / 1000) * sr)) : len;
    let alpha = 1;
    let phase = 0;
    let lp = 0;
    if (l.type === 'noise') seed = (seed ^ Math.round(l.hz)) | 0;
    for (let i = 0; i < len; i += 1) {
      const idx = start + i;
      if (idx >= n) break;
      const t = i / sr;
      const freq = l.to ? l.hz * Math.pow(l.to / l.hz, Math.min(1, i / glide)) : l.hz;
      let src;
      if (l.type === 'noise') {
        src = rnd() * 2 - 1;
      } else {
        phase += (Math.PI * 2 * freq) / sr;
        src = waveAt(l.wave, phase);
      }
      if (i % 16 === 0) {
        const fc = Math.min(18000, l.type === 'noise' ? freq : l.cut || 18000);
        alpha = 1 - Math.exp((-2 * Math.PI * fc) / sr);
      }
      lp += alpha * (src - lp);
      let env;
      if (t < atk) env = Math.max(0.0001, t / atk);
      else {
        const span = Math.max(0.001, dur - atk);
        env = Math.max(0.0001, Math.exp(Math.log(0.0001) * ((t - atk) / span)));
      }
      data[idx] += lp * env * l.gain;
    }
  }

  let peak = 0;
  for (let i = 0; i < n; i += 1) peak = Math.max(peak, Math.abs(data[i]));
  return { data, peak, duration, sr };
}

export function resetStats() {
  plays = 0;
  lastPlayed = null;
  notify();
}
