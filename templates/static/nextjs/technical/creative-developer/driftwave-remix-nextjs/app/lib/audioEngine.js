// Driftwave Synth — procedural Web Audio engine (no audio files, no network).
//
// Signal flow
//   voices ─▶ stem input ─▶ gain ─▶ biquad lowpass ─▶ bus gate ─┐
//   pad / lead sends ─▶ dotted-eighth delay (feedback + lowpass) ─▶ mix
//   pad / lead sends ─▶ generated convolution reverb ─────────────▶ mix
//   mix ─▶ compressor ─▶ master out ─▶ analyser (FFT 512) ─▶ destination
//
// The AudioContext is created lazily on the first explicit Play click and the
// engine is always silent on load. Stop ramps the master to zero and suspends.

import { STEMS, STEM_ORDER, audibleMap, cutoffHz } from '../data/content.js';

const midiHz = (m) => 440 * Math.pow(2, (m - 69) / 12);
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

// 16-step programs for the three remix scenes. Durations for bass, pad and lead
// are given in beats (quarter notes); step length = 1/4 beat.
export const AUDIO_PROGRAMS = {
  'night-drive': {
    root: 45, // A2
    kick: [[0, 1], [4, 0.92], [8, 1], [12, 0.95]],
    snare: [[4, 0.68], [12, 0.8]],
    hat: [[0, 0.34, 0], [2, 0.5, 0], [4, 0.3, 0], [6, 0.54, 0], [8, 0.34, 0], [10, 0.5, 0], [14, 0.56, 1]],
    bass: [
      [0, 0, 1.35, 0.95],
      [2, 0, 0.35, 0.65],
      [3, 12, 0.3, 0.55],
      [6, -2, 0.7, 0.8],
      [8, 0, 1.2, 0.9],
      [10, 3, 0.4, 0.65],
      [12, 7, 0.8, 0.85],
      [14, 5, 0.45, 0.6],
    ],
    chords: [
      [[0, 8, [0, 3, 7, 10]], [8, 8, [-4, 0, 3, 7]]],
      [[0, 8, [-4, 0, 3, 7]], [8, 8, [-7, -3, 0, 4]]],
    ],
    lead: [[0, 19, 0.85, 0.62], [3, 24, 0.6, 0.55], [6, 22, 0.7, 0.5], [10, 19, 1.1, 0.6], [13, 15, 0.55, 0.48]],
  },
  'glass-echo': {
    root: 50, // D3
    kick: [[0, 0.86], [4, 0.78], [8, 0.86], [12, 0.8]],
    snare: [[4, 0.5], [12, 0.58]],
    hat: [[2, 0.48, 0], [3, 0.22, 0], [6, 0.52, 0], [7, 0.22, 0], [10, 0.48, 0], [11, 0.22, 0], [14, 0.55, 1], [15, 0.24, 0]],
    bass: [
      [0, 0, 2.4, 0.86],
      [6, 3, 0.8, 0.66],
      [10, -2, 0.7, 0.7],
      [14, 5, 0.45, 0.6],
    ],
    chords: [
      [[0, 16, [0, 3, 7, 10, 14]]],
      [[0, 16, [-4, 0, 3, 7, 12]]],
    ],
    lead: [
      [0, 19, 0.4, 0.6],
      [2, 26, 0.4, 0.52],
      [4, 22, 0.4, 0.58],
      [6, 24, 0.4, 0.5],
      [8, 19, 0.4, 0.6],
      [10, 29, 0.4, 0.55],
      [12, 26, 0.4, 0.56],
      [14, 22, 0.4, 0.5],
    ],
  },
  'peak-pulse': {
    root: 42, // F#2
    kick: [[0, 1], [4, 0.96], [8, 1], [12, 0.96], [14, 0.6]],
    snare: [[4, 0.78], [12, 0.86]],
    hat: [[0, 0.3, 0], [1, 0.24, 0], [2, 0.55, 0], [3, 0.3, 0], [5, 0.24, 0], [6, 0.55, 0], [7, 0.3, 0], [9, 0.24, 0], [10, 0.55, 0], [11, 0.3, 0], [13, 0.26, 0], [14, 0.6, 1], [15, 0.32, 0]],
    bass: [
      [2, 0, 0.24, 0.9],
      [3, 12, 0.22, 0.76],
      [6, 0, 0.24, 0.9],
      [7, 12, 0.22, 0.76],
      [10, 0, 0.24, 0.9],
      [11, 7, 0.22, 0.8],
      [14, 0, 0.24, 0.9],
      [15, 12, 0.22, 0.76],
    ],
    chords: [
      [[0, 5, [0, 3, 7, 10]], [8, 5, [0, 3, 7, 12]]],
      [[0, 5, [-2, 3, 5, 10]], [8, 5, [-4, 0, 3, 7]]],
    ],
    lead: [
      [0, 19, 0.22, 0.62],
      [1, 24, 0.2, 0.5],
      [2, 26, 0.22, 0.58],
      [3, 24, 0.2, 0.5],
      [4, 22, 0.22, 0.56],
      [5, 26, 0.2, 0.54],
      [6, 31, 0.22, 0.6],
      [7, 26, 0.2, 0.5],
      [8, 19, 0.22, 0.62],
      [9, 24, 0.2, 0.5],
      [10, 26, 0.22, 0.58],
      [11, 29, 0.2, 0.52],
      [12, 31, 0.22, 0.58],
      [13, 26, 0.2, 0.52],
      [14, 22, 0.22, 0.56],
      [15, 19, 0.2, 0.5],
    ],
  },
};

function makeNoiseBuffer(ctx, seconds = 2) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(1, len, ctx.sampleRate);
  const d = buf.getChannelData(0);
  let seed = 1337;
  for (let i = 0; i < len; i++) {
    // xorshift noise, slightly darker than pure white
    seed ^= seed << 13;
    seed ^= seed >>> 17;
    seed ^= seed << 5;
    d[i] = ((seed >>> 0) / 2147483648 - 1) * 0.9;
  }
  return buf;
}

function makeImpulse(ctx, seconds = 2.6, decay = 3.1) {
  const len = Math.floor(ctx.sampleRate * seconds);
  const buf = ctx.createBuffer(2, len, ctx.sampleRate);
  let seed = 424242;
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch);
    for (let i = 0; i < len; i++) {
      seed ^= seed << 13;
      seed ^= seed >>> 17;
      seed ^= seed << 5;
      const n = (seed >>> 0) / 2147483648 - 1;
      d[i] = n * Math.pow(1 - i / len, decay) * (i < 220 ? i / 220 : 1);
    }
  }
  return buf;
}

export class DriftwaveAudio {
  constructor() {
    this.ctx = null;
    this.playing = false;
    this.bpm = 96;
    this.sceneId = 'night-drive';
    this.offset = 0;
    this.t0 = 0;
    this.nextTime = 0;
    this.timer = null;
    this.suspendTimer = null;
    this.freq = null;
    this.nodes = {};
    this.stems = null;
  }

  get supported() {
    return typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
  }

  isRunning() {
    return !!(this.ctx && this.playing && this.ctx.state === 'running');
  }

  audioState() {
    if (!this.ctx) return 'idle';
    if (this.playing) return this.ctx.state === 'running' ? 'running' : 'starting';
    return 'suspended';
  }

  beatPos(t) {
    return this.offset + ((t - this.t0) * this.bpm) / 60;
  }

  sixteenth() {
    return 60 / this.bpm / 4;
  }

  _build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    const ctx = new AC({ latencyHint: 'interactive' });
    this.ctx = ctx;
    // Diagnostics flag for verification harnesses: stays undefined until the first Play click.
    try {
      window.__dwAudioBuilt = true;
    } catch (e) {
      /* noop */
    }

    // Master chain
    this.mix = ctx.createGain();
    this.mix.gain.value = 1;
    this.comp = ctx.createDynamicsCompressor();
    this.comp.threshold.value = -16;
    this.comp.knee.value = 14;
    this.comp.ratio.value = 5;
    this.comp.attack.value = 0.004;
    this.comp.release.value = 0.22;
    this.masterOut = ctx.createGain();
    this.masterOut.gain.value = 0; // always silent until Play
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 512;
    this.analyser.smoothingTimeConstant = 0.74;
    this.analyser.minDecibels = -92;
    this.analyser.maxDecibels = -8;
    this.freq = new Uint8Array(this.analyser.frequencyBinCount);

    this.mix.connect(this.comp);
    this.comp.connect(this.masterOut);
    this.masterOut.connect(this.analyser);
    this.analyser.connect(ctx.destination);

    // Shared noise + reverb impulse
    this.noise = makeNoiseBuffer(ctx);

    // Dotted-eighth delay bus
    this.delay = ctx.createDelay(1.2);
    this.delay.delayTime.value = Math.min(0.95, 0.75 * (60 / this.bpm));
    this.delayFb = ctx.createGain();
    this.delayFb.gain.value = 0.36;
    this.delayLp = ctx.createBiquadFilter();
    this.delayLp.type = 'lowpass';
    this.delayLp.frequency.value = 3200;
    this.delayOut = ctx.createGain();
    this.delayOut.gain.value = 0.46;
    this.delaySend = ctx.createGain();
    this.delaySend.gain.value = 1;
    this.delaySend.connect(this.delay);
    this.delay.connect(this.delayLp);
    this.delayLp.connect(this.delayFb);
    this.delayFb.connect(this.delay);
    this.delay.connect(this.delayOut);
    this.delayOut.connect(this.mix);

    // Generated convolution reverb bus
    this.conv = ctx.createConvolver();
    this.conv.buffer = makeImpulse(ctx);
    this.reverbOut = ctx.createGain();
    this.reverbOut.gain.value = 0.5;
    this.reverbSend = ctx.createGain();
    this.reverbSend.gain.value = 1;
    this.reverbSend.connect(this.conv);
    this.conv.connect(this.reverbOut);
    this.reverbOut.connect(this.mix);

    // Stem chains
    for (const id of STEM_ORDER) {
      const input = ctx.createGain();
      const gain = ctx.createGain();
      const filter = ctx.createBiquadFilter();
      filter.type = 'lowpass';
      filter.Q.value = id === 'bass' ? 2.2 : id === 'lead' ? 1.6 : id === 'pad' ? 0.9 : 0.7;
      filter.frequency.value = cutoffHz(id, 0.6);
      const bus = ctx.createGain();
      input.connect(gain);
      gain.connect(filter);
      filter.connect(bus);
      bus.connect(this.mix);
      this.nodes[id] = { input, gain, filter, bus };
    }
  }

  async start(state) {
    if (!this.supported) return false;
    if (!this.ctx) this._build();
    const ctx = this.ctx;
    if (this.suspendTimer) {
      clearTimeout(this.suspendTimer);
      this.suspendTimer = null;
    }
    try {
      await ctx.resume();
    } catch (e) {
      return false;
    }
    const now = ctx.currentTime;
    this.bpm = state.bpm;
    this.sceneId = state.sceneId;
    this.offset = 0;
    this.t0 = now + 0.08;
    this.nextTime = this.t0;
    this.playing = true;
    this._applyMix(state.stems, true);
    this.masterOut.gain.cancelScheduledValues(now);
    this.masterOut.gain.setValueAtTime(0.001, now);
    this.masterOut.gain.exponentialRampToValueAtTime(0.78, now + 0.09);
    this.delay.delayTime.setTargetAtTime(Math.min(0.95, 0.75 * (60 / this.bpm)), now, 0.04);
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => this._tick(), 30);
    this._tick();
    return true;
  }

  stop() {
    this.playing = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.ctx) {
      const now = this.ctx.currentTime;
      this.masterOut.gain.cancelScheduledValues(now);
      this.masterOut.gain.setTargetAtTime(0.0001, now, 0.025);
      if (this.suspendTimer) clearTimeout(this.suspendTimer);
      this.suspendTimer = setTimeout(() => {
        if (!this.playing && this.ctx) this.ctx.suspend().catch(() => {});
      }, 700);
    }
  }

  setScene(sceneId) {
    this.sceneId = sceneId;
  }

  setBpm(bpm) {
    if (!this.ctx) {
      this.bpm = bpm;
      return;
    }
    const now = this.ctx.currentTime;
    const pos = this.beatPos(now);
    this.offset = pos;
    this.t0 = now;
    this.bpm = bpm;
    this.nextTime = now + 0.06;
    this.delay.delayTime.setTargetAtTime(Math.min(0.95, 0.75 * (60 / bpm)), now, 0.04);
  }

  _applyMix(stems, immediate = false) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const aud = audibleMap(stems);
    const tau = immediate ? 0.012 : 0.022;
    for (const id of STEM_ORDER) {
      const n = this.nodes[id];
      const st = stems[id];
      n.gain.gain.setTargetAtTime(Math.pow(clamp(st.gain, 0, 1), 1.5) * 1.05, now, tau);
      n.filter.frequency.setTargetAtTime(cutoffHz(id, clamp(st.cut, 0, 1)), now, tau);
      n.bus.gain.setTargetAtTime(aud[id] ? 1 : 0, now, 0.014);
    }
  }

  updateMix(stems, bpm, sceneId) {
    this.sceneId = sceneId;
    if (bpm !== this.bpm) this.setBpm(bpm);
    this._applyMix(stems);
  }

  _tick() {
    if (!this.playing || !this.ctx) return;
    const ctx = this.ctx;
    if (ctx.state !== 'running') return;
    const now = ctx.currentTime;
    if (this.nextTime < now - 0.3) this.nextTime = now + 0.05;
    let guard = 0;
    while (this.nextTime < now + 0.15 && guard < 24) {
      guard += 1;
      const pos = this.beatPos(this.nextTime);
      const stepPos = Math.round(pos * 4);
      const step = ((stepPos % 16) + 16) % 16;
      const bar = Math.floor(stepPos / 16);
      this._scheduleStep(step, bar, Math.max(this.nextTime, now + 0.005));
      this.nextTime += this.sixteenth();
    }
  }

  _scheduleStep(step, bar, t) {
    const prog = AUDIO_PROGRAMS[this.sceneId] || AUDIO_PROGRAMS['night-drive'];
    const six = this.sixteenth();
    for (const [s, v] of prog.kick) if (s === step) this._kick(t, v);
    for (const [s, v] of prog.snare) if (s === step) this._snare(t, v);
    for (const [s, v, open] of prog.hat) if (s === step) this._hat(t, v, open === 1);
    for (const [s, semi, beats, v] of prog.bass) {
      if (s === step) this._bassNote(t, prog.root + semi, Math.max(0.08, beats * six), v);
    }
    const chords = prog.chords[((bar % prog.chords.length) + prog.chords.length) % prog.chords.length];
    for (const [s, len, semis] of chords) {
      if (s === step) {
        this._padChord(
          t,
          semis.map((x) => prog.root + 12 + x),
          len * six,
          0.9
        );
      }
    }
    for (const [s, semi, beats, v] of prog.lead) {
      if (s === step) this._leadNote(t, prog.root + 24 + semi, Math.max(0.07, beats * six), v);
    }
  }

  _noiseBurst(t, dur) {
    const src = this.ctx.createBufferSource();
    src.buffer = this.noise;
    src.loop = true;
    src.loopStart = Math.random() * 1.2;
    src.loopEnd = src.loopStart + dur + 0.02;
    return src;
  }

  // ---- Voices -------------------------------------------------------------

  _kick(t, vel) {
    const ctx = this.ctx;
    const out = this.nodes.drums.input;
    const o = ctx.createOscillator();
    const g = ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(158, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.11);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.9 * vel, t + 0.005);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.34);
    o.connect(g);
    g.connect(out);
    o.start(t);
    o.stop(t + 0.37);

    const n = this._noiseBurst(t, 0.03);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 1900;
    const ng = ctx.createGain();
    ng.gain.setValueAtTime(0.16 * vel, t);
    ng.gain.exponentialRampToValueAtTime(0.0001, t + 0.022);
    n.connect(hp);
    hp.connect(ng);
    ng.connect(out);
    n.start(t);
    n.stop(t + 0.03);
  }

  _snare(t, vel) {
    const ctx = this.ctx;
    const out = this.nodes.drums.input;
    const n = this._noiseBurst(t, 0.2);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1750;
    bp.Q.value = 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.52 * vel, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.2);
    n.connect(bp);
    bp.connect(g);
    g.connect(out);
    n.start(t);
    n.stop(t + 0.22);

    const o = ctx.createOscillator();
    const og = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(196, t);
    o.frequency.exponentialRampToValueAtTime(132, t + 0.09);
    og.gain.setValueAtTime(0.0001, t);
    og.gain.exponentialRampToValueAtTime(0.24 * vel, t + 0.004);
    og.gain.exponentialRampToValueAtTime(0.0001, t + 0.11);
    o.connect(og);
    og.connect(out);
    o.start(t);
    o.stop(t + 0.13);
  }

  _hat(t, vel, open) {
    const ctx = this.ctx;
    const out = this.nodes.drums.input;
    const dur = open ? 0.26 : 0.05;
    const n = this._noiseBurst(t, dur);
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 7600;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.4 * vel, t + 0.003);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    n.connect(hp);
    hp.connect(g);
    g.connect(out);
    n.start(t);
    n.stop(t + dur + 0.02);
  }

  _bassNote(t, midi, dur, vel) {
    const ctx = this.ctx;
    const out = this.nodes.bass.input;
    const f = midiHz(midi);
    const saw = ctx.createOscillator();
    saw.type = 'sawtooth';
    saw.frequency.value = f;
    saw.detune.value = 4;
    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.value = f;
    const sg = ctx.createGain();
    sg.gain.value = 0.62;
    const subg = ctx.createGain();
    subg.gain.value = 0.85;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.42 * vel, t + 0.014);
    env.gain.exponentialRampToValueAtTime(0.3 * vel, t + Math.max(0.05, dur * 0.55));
    env.gain.setValueAtTime(0.3 * vel, t + Math.max(0.06, dur - 0.03));
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.06);
    saw.connect(sg);
    sg.connect(env);
    sub.connect(subg);
    subg.connect(env);
    env.connect(out);
    saw.start(t);
    sub.start(t);
    saw.stop(t + dur + 0.09);
    sub.stop(t + dur + 0.09);
  }

  _padChord(t, midis, dur, vel) {
    const ctx = this.ctx;
    const out = this.nodes.pad.input;
    const env = ctx.createGain();
    const attack = 0.22;
    env.gain.setValueAtTime(0.0001, t);
    env.gain.linearRampToValueAtTime(0.5 * vel, t + attack);
    env.gain.setValueAtTime(0.5 * vel, t + Math.max(attack + 0.02, dur - 0.08));
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur + 0.7);
    env.connect(out);
    const dsend = ctx.createGain();
    dsend.gain.value = 0.14;
    env.connect(dsend);
    dsend.connect(this.delaySend);
    const rsend = ctx.createGain();
    rsend.gain.value = 0.42;
    env.connect(rsend);
    rsend.connect(this.reverbSend);

    const total = dur + 0.8;
    midis.forEach((m, idx) => {
      const f = midiHz(m);
      for (const [type, det, lvl] of [
        ['sawtooth', -7, 0.2],
        ['sawtooth', 7, 0.2],
        ['triangle', 0, 0.26],
      ]) {
        const o = ctx.createOscillator();
        o.type = type;
        o.frequency.value = f;
        o.detune.value = det;
        const og = ctx.createGain();
        og.gain.value = lvl / Math.sqrt(midis.length);
        o.connect(og);
        og.connect(env);
        o.start(t + idx * 0.012);
        o.stop(t + total);
      }
    });
  }

  _leadNote(t, midi, dur, vel) {
    const ctx = this.ctx;
    const out = this.nodes.lead.input;
    const f = midiHz(midi);
    const o1 = ctx.createOscillator();
    o1.type = 'square';
    o1.frequency.value = f;
    const o2 = ctx.createOscillator();
    o2.type = 'triangle';
    o2.frequency.value = f;
    o2.detune.value = 6;
    const g1 = ctx.createGain();
    g1.gain.value = 0.24;
    const g2 = ctx.createGain();
    g2.gain.value = 0.4;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0.0001, t);
    env.gain.exponentialRampToValueAtTime(0.46 * vel, t + 0.008);
    env.gain.exponentialRampToValueAtTime(0.14 * vel, t + Math.max(0.09, dur));
    env.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(0.1, dur + 0.08));
    o1.connect(g1);
    g1.connect(env);
    o2.connect(g2);
    g2.connect(env);
    env.connect(out);
    const dsend = ctx.createGain();
    dsend.gain.value = 0.4;
    env.connect(dsend);
    dsend.connect(this.delaySend);
    const rsend = ctx.createGain();
    rsend.gain.value = 0.16;
    env.connect(rsend);
    rsend.connect(this.reverbSend);
    o1.start(t);
    o2.start(t);
    o1.stop(t + dur + 0.12);
    o2.stop(t + dur + 0.12);
  }

  // ---- Analysis -----------------------------------------------------------

  sample(bands, e) {
    if (!this.analyser || !this.ctx) return;
    const f = this.freq;
    this.analyser.getByteFrequencyData(f);
    const N = f.length;
    for (let i = 0; i < 64; i++) {
      const x0 = Math.pow(i / 64, 1.5);
      const x1 = Math.pow((i + 1) / 64, 1.5);
      let lo = Math.floor(x0 * (N - 2)) + 1;
      let hi = Math.max(lo + 1, Math.floor(x1 * (N - 2)) + 1);
      let m = 0;
      let sum = 0;
      let cnt = 0;
      for (let k = lo; k < hi && k < N; k++) {
        if (f[k] > m) m = f[k];
        sum += f[k];
        cnt += 1;
      }
      const avg = cnt ? sum / cnt : 0;
      bands[i] = clamp(Math.pow((0.65 * m + 0.35 * avg) / 255, 0.9) * 1.12, 0, 1);
    }
    const avgRange = (a, b) => {
      let s = 0;
      let c = 0;
      for (let k = a; k < b && k < N; k++) {
        s += f[k];
        c += 1;
      }
      return c ? s / c / 255 : 0;
    };
    e.bass = clamp(avgRange(1, 6) * 1.65, 0, 1);
    e.mid = clamp(avgRange(6, 38) * 2.1, 0, 1);
    e.high = clamp(avgRange(38, 128) * 2.6, 0, 1);
    const pos = this.beatPos(this.ctx.currentTime);
    const frac = pos - Math.floor(pos);
    e.beat = Math.exp(-frac * 5.4);
    e.level = (e.bass + e.mid + e.high) / 3;
  }
}
