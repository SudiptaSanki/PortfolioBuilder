/* ==========================================================================
   Foley — code generation
   Turns the tuned layer data into the exact function the app just played:
   a standalone `playSound()` for one sound, or a single-file ES module with
   all twelve. No build step, no dependencies, no audio files.
   ========================================================================== */

import { SOUNDS, layersFor, defaultTuning } from './recipes.js';

const date = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
};

const num = (v) => {
  const s = String(Math.round(v * 1000) / 1000);
  return s;
};

function layerLine(l) {
  const parts = [`type: ${JSON.stringify(l.type)}`];
  if (l.type === 'tone') parts.push(`wave: ${JSON.stringify(l.wave)}`);
  if (l.type === 'noise') parts.push(`filter: ${JSON.stringify(l.filter || 'lowpass')}`);
  parts.push(`hz: ${num(l.hz)}`);
  if (l.to) parts.push(`to: ${num(l.to)}`);
  if (l.glide) parts.push(`glide: ${num(l.glide)}`);
  if (l.q != null) parts.push(`q: ${num(l.q)}`);
  parts.push(`ms: ${num(l.ms)}`, `gain: ${num(l.gain)}`);
  if (l.cut) parts.push(`cut: ${num(l.cut)}`);
  if (l.at) parts.push(`at: ${num(l.at)}`);
  if (l.atk) parts.push(`atk: ${num(l.atk)}`);
  return `  { ${parts.join(', ')} },`;
}

const SNIPPET_ENGINE = `let ac = null, noise = null, muted = false;
function setFoleyMuted(on) { muted = !!on; }

function noiseFor(c) {
  if (!noise) {
    noise = c.createBuffer(1, c.sampleRate * 1.5, c.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return noise;
}

function bus() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const comp = ac.createDynamicsCompressor(), out = ac.createGain();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 4;
    out.gain.value = 0.85;
    comp.connect(out);
    out.connect(ac.destination);
    bus.in = comp;
  }
  if (ac.state === "suspended") ac.resume();
  return ac;
}

function render(c, when, layers) {
  for (const n of layers) {
    const t0 = when + (n.at || 0) / 1000, t1 = t0 + n.ms / 1000;
    const tg = n.glide ? t0 + n.glide / 1000 : t1;
    let src, head;
    if (n.type === "noise") {
      src = c.createBufferSource();
      src.buffer = noiseFor(c);
      src.loop = true;
      const f = c.createBiquadFilter();
      f.type = n.filter;
      f.frequency.setValueAtTime(n.hz, t0);
      if (n.to) f.frequency.exponentialRampToValueAtTime(n.to, tg);
      if (n.q) f.Q.value = n.q;
      src.connect(f);
      head = f;
    } else {
      src = c.createOscillator();
      src.type = n.wave;
      src.frequency.setValueAtTime(n.hz, t0);
      if (n.to) src.frequency.exponentialRampToValueAtTime(n.to, tg);
      head = src;
    }
    const g = c.createGain(), atk = Math.min((n.atk || 3) / 1000, n.ms / 2000);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(n.gain, t0 + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t1);
    if (n.cut) {
      const f = c.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = n.cut;
      head.connect(f);
      head = f;
    }
    head.connect(g);
    g.connect(bus.in);
    if (n.type === "noise") src.start(t0, Math.random());
    else src.start(t0);
    src.stop(t1 + 0.03);
  }
}

function playSound() {
  if (muted) return false;
  // Reduced-motion visitors get no sound. Delete this line to keep it on.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const c = bus();
  render(c, c.currentTime + 0.006, FOLEY_LAYERS);
  return true;
}

window.playSound = playSound;
window.setFoleyMuted = setFoleyMuted;`;

export function snippetFor(sound, layers) {
  const lines = layers.map(layerLine).join('\n');
  return `/* Foley — ${sound.name}
   ${layers.length} layers, synthesised with Web Audio. No audio files.
   Generated ${date()} from the Web Audio Foley Kit. */

const FOLEY_LAYERS = [
${lines}
];

${SNIPPET_ENGINE}
`;
}

const MODULE_ENGINE = `let ctx = null;
let noise = null;
let muted = false;

function bus() {
  if (!ctx) {
    const Ctor = window.AudioContext || window.webkitAudioContext;
    ctx = new Ctor({ latencyHint: "interactive" });
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -16;
    comp.knee.value = 18;
    comp.ratio.value = 4;
    const master = ctx.createGain();
    master.gain.value = 0.85;
    comp.connect(master);
    master.connect(ctx.destination);
    bus.input = comp;
  }
  if (ctx.state === "suspended") ctx.resume();
  return ctx;
}

function noiseFor(c) {
  if (!noise) {
    noise = c.createBuffer(1, Math.floor(c.sampleRate * 1.5), c.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  }
  return noise;
}

function render(c, when, layers, pitch, level) {
  for (const n of layers) {
    const t0 = when + (n.at || 0) / 1000;
    const t1 = t0 + n.ms / 1000;
    const tg = n.glide ? t0 + n.glide / 1000 : t1;
    const hz = Math.min(18000, Math.max(20, n.hz * pitch));
    const to = n.to ? Math.min(18000, Math.max(20, n.to * pitch)) : 0;
    const gain = n.gain * level;
    let src, head;
    if (n.type === "noise") {
      src = c.createBufferSource();
      src.buffer = noiseFor(c);
      src.loop = true;
      const f = c.createBiquadFilter();
      f.type = n.filter || "lowpass";
      f.frequency.setValueAtTime(hz, t0);
      if (to) f.frequency.exponentialRampToValueAtTime(to, tg);
      if (n.q != null) f.Q.value = n.q;
      src.connect(f);
      head = f;
    } else {
      src = c.createOscillator();
      src.type = n.wave || "sine";
      src.frequency.setValueAtTime(hz, t0);
      if (to) src.frequency.exponentialRampToValueAtTime(to, tg);
      head = src;
    }
    const g = c.createGain();
    const atk = Math.min((n.atk || 3) / 1000, (n.ms / 1000) * 0.5);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, gain), t0 + atk);
    g.gain.exponentialRampToValueAtTime(0.0001, t1);
    let tail = head;
    if (n.cut) {
      const f = c.createBiquadFilter();
      f.type = "lowpass";
      f.frequency.value = Math.min(18000, n.cut * pitch);
      head.connect(f);
      tail = f;
    }
    tail.connect(g);
    g.connect(bus.input);
    if (n.type === "noise") src.start(t0, Math.random() * 1.2);
    else src.start(t0);
    src.stop(t1 + 0.03);
  }
}

/**
 * Play a kit sound. volume scales the whole sound (1 = as tuned),
 * pitch bends it (1 = as tuned; 1.12 is about two semitones up).
 */
export function playSound(name, { volume = 1, pitch = 1 } = {}) {
  if (muted) return false;
  // Reduced-motion visitors get no sound. Delete this line to keep it on.
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return false;
  const layers = SOUNDS[name];
  if (!layers) return false;
  const c = bus();
  render(c, c.currentTime + 0.006, layers, pitch, volume);
  return true;
}

export function setMuted(on) {
  muted = !!on;
}

export const NAMES = Object.keys(SOUNDS);
export default playSound;`;

export function moduleCode(tuning = {}) {
  const entries = SOUNDS.map((s) => {
    const layers = layersFor(s.id, tuning[s.id] || defaultTuning(s.id));
    const lines = layers.map(layerLine).map((l) => `  ${l}`).join('\n');
    return `  ${JSON.stringify(s.id)}: [\n${lines}\n  ],`;
  }).join('\n');
  return `/* ui-foley.js — twelve interface sounds, synthesised with Web Audio.
   No audio files, no dependencies. Generated ${date()} from the
   Web Audio Foley Kit. MIT licensed. */

export const SOUNDS = {
${entries}
};

${MODULE_ENGINE}
`;
}

export function bytes(text) {
  return new TextEncoder().encode(text).length;
}

export function kb(text) {
  return (bytes(text) / 1024).toFixed(1);
}
