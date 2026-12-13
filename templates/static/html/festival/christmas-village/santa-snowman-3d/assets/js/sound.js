/* Hollyhollow — a small Web Audio bell foundry.
   Off by default. Nothing is created until the visitor turns sound on
   (or presses a bell while it is on), so it never blocks the page. */

const KEY = 'hh.sound';
const NOTES = { C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880, B5: 987.77, C6: 1046.5, D6: 1174.66, E6: 1318.51 };

let ctx = null;
let master = null;
let verbSend = null;
let on = false;
try { on = localStorage.getItem(KEY) === 'on'; } catch {}

function build() {
  if (ctx) return true;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return false;
  try { ctx = new AC(); } catch { return false; }
  master = ctx.createGain();
  master.gain.value = 0.9;
  master.connect(ctx.destination);

  // a short, soft parish-room reverb
  const rate = ctx.sampleRate;
  const len = Math.floor(rate * 2.6);
  const ir = ctx.createBuffer(2, len, rate);
  for (let ch = 0; ch < 2; ch++) {
    const d = ir.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.4) * (i < 40 ? i / 40 : 1);
    }
  }
  const conv = ctx.createConvolver();
  conv.buffer = ir;
  verbSend = ctx.createGain();
  verbSend.gain.value = 0.34;
  verbSend.connect(conv);
  conv.connect(master);
  return true;
}

function resume() {
  if (ctx && ctx.state === 'suspended') ctx.resume().catch(() => {});
}

function voice(freq, when, dur, level, send) {
  const t0 = ctx.currentTime + Math.max(0, when);
  const partials = [
    [1, 1, 1],
    [2.01, 0.5, 0.82],
    [3.0, 0.27, 0.68],
    [4.17, 0.15, 0.54],
    [5.43, 0.085, 0.44],
    [6.79, 0.05, 0.36],
    [8.21, 0.028, 0.3]
  ];
  for (const [ratio, amp, decay] of partials) {
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq * ratio * (1 + (Math.random() - 0.5) * 0.004);
    const peak = Math.max(0.0002, amp * level * 0.26);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(peak, t0 + 0.014);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * decay);
    osc.connect(g);
    g.connect(master);
    const sendGain = ctx.createGain();
    sendGain.gain.value = send;
    g.connect(sendGain);
    sendGain.connect(verbSend);
    osc.start(t0);
    osc.stop(t0 + dur * decay + 0.08);
  }
}

function noiseBuffer(seconds = 0.5) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  return buf;
}

export const Sound = {
  get on() { return on; },
  notes: NOTES,

  set(value) {
    value = !!value;
    if (value && !build()) return false;
    on = value;
    try { localStorage.setItem(KEY, on ? 'on' : 'off'); } catch {}
    if (on) {
      resume();
      window.setTimeout(() => { if (on) this.bell(NOTES.E5, 0, 1.6, 0.5); }, 30);
    }
    window.dispatchEvent(new CustomEvent('hh:sound', { detail: { on } }));
    return on;
  },

  toggle() { return this.set(!on); },

  unlock() { if (on) { build(); resume(); } },

  bell(freq = 880, when = 0, dur = 2.4, level = 0.6) {
    if (!on) return;
    if (!build()) return;
    resume();
    voice(freq, when, dur, level, 0.55);
  },

  chime(pattern = [0, 4, 7, 12], root = NOTES.C5, gap = 0.1, level = 0.55) {
    if (!on) return;
    pattern.forEach((semi, i) => this.bell(root * Math.pow(2, semi / 12), i * gap, 2.4, level * (1 - i * 0.05)));
  },

  click() {
    if (!on || !build()) return;
    resume();
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(0.06);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2100;
    bp.Q.value = 1.2;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.12, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    src.connect(bp); bp.connect(g); g.connect(master);
    src.start(t);
  },

  whoosh() {
    if (!on || !build()) return;
    resume();
    const t = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(0.9);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(280, t);
    lp.frequency.linearRampToValueAtTime(1400, t + 0.35);
    lp.frequency.linearRampToValueAtTime(320, t + 0.9);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(0.09, t + 0.18);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.9);
    src.connect(lp); lp.connect(g); g.connect(master);
    src.start(t);
  },

  peal() {
    if (!on || !build()) return;
    resume();
    const seq = [NOTES.C5, NOTES.E5, NOTES.G5, NOTES.C6, NOTES.G5, NOTES.E5, NOTES.C5];
    seq.forEach((f, i) => this.bell(f, i * 0.42, 3.2, i === 6 ? 0.7 : 0.5));
    this.bell(NOTES.C6 * 1.5, 1.2, 3.4, 0.35);
  }
};
