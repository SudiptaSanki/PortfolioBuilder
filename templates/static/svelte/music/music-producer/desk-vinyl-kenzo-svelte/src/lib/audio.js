// ConsoleAudio — a small, deliberately quiet Web Audio chain for the desk.
// Muted by default: nothing is created until the needle actually drops on a user gesture.
// Signal path: pad (four detuned sines from the record's key) + vinyl crackle
//   → low shelf → mid peak → high shelf → master gain → destination.
// The voicing presets (Flat / Warm / Club) and the three faders reshape the shelves in real time.

const VOICING_EQ = {
  flat: { low: 0, mid: 0, high: 0, lp: 1800, pad: 0.9 },
  warm: { low: 5.5, mid: 0.5, high: -5, lp: 950, pad: 1.0 },
  club: { low: 7.5, mid: -1, high: 3, lp: 1500, pad: 1.06 },
};

export class ConsoleAudio {
  constructor() {
    this.ctx = null;
    this.nodes = null;
    this.down = false;
    this.voicing = 'flat';
    this.levels = [0.5, 0.5, 0.5];
    this.chords = [92.5, 138.59, 185.0, 220.0];
    this.target = 0;
    this.errors = [];
    this.resumes = 0;
  }

  init() {
    if (this.ctx) return this.ctx;
    try {
      const AC = typeof window !== 'undefined' ? window.AudioContext || window.webkitAudioContext : null;
      if (!AC) return null;
      const ctx = new AC();
      this.ctx = ctx;

      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);

      const low = ctx.createBiquadFilter();
      low.type = 'lowshelf';
      low.frequency.value = 160;
      const mid = ctx.createBiquadFilter();
      mid.type = 'peaking';
      mid.frequency.value = 850;
      mid.Q.value = 0.8;
      const high = ctx.createBiquadFilter();
      high.type = 'highshelf';
      high.frequency.value = 3800;
      low.connect(mid);
      mid.connect(high);
      high.connect(master);

      // Pad: four sines tuned to the active record's key, slowly breathing.
      const padGain = ctx.createGain();
      padGain.gain.value = 0.5;
      const lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 1800;
      lp.Q.value = 0.4;
      const trem = ctx.createGain();
      trem.gain.value = 0.8;
      lp.connect(trem);
      trem.connect(padGain);
      padGain.connect(low);
      const oscs = [];
      const oscGains = [];
      const shapes = ['sine', 'sine', 'triangle', 'sine'];
      const weights = [0.5, 0.3, 0.22, 0.14];
      for (let i = 0; i < 4; i += 1) {
        const o = ctx.createOscillator();
        o.type = shapes[i];
        o.frequency.value = this.chords[i] || 110;
        o.detune.value = i === 2 ? -6 : i === 3 ? 5 : 0;
        const g = ctx.createGain();
        g.gain.value = weights[i];
        o.connect(g);
        g.connect(lp);
        o.start();
        oscs.push(o);
        oscGains.push(g);
      }
      const lfo = ctx.createOscillator();
      lfo.frequency.value = 0.16;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.14;
      lfo.connect(lfoGain);
      lfoGain.connect(trem.gain);
      lfo.start();

      // Crackle: sparse pops over a low hiss, looped.
      const len = Math.floor(ctx.sampleRate * 2.4);
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      let seed = 48271;
      const rand = () => {
        seed = (seed * 16807) % 2147483647;
        return seed / 2147483647;
      };
      for (let i = 0; i < len; i += 1) d[i] = (rand() * 2 - 1) * 0.03;
      for (let k = 0; k < 64; k += 1) {
        const at = Math.floor(rand() * (len - 30));
        const amp = 0.16 + rand() * 0.5;
        for (let j = 0; j < 26; j += 1) d[at + j] += (rand() * 2 - 1) * amp * Math.exp(-j / 3.4);
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 1100;
      const crGain = ctx.createGain();
      crGain.gain.value = 0.42;
      noise.connect(hp);
      hp.connect(crGain);
      crGain.connect(low);
      noise.start();

      this.nodes = { master, low, mid, high, padGain, lp, trem, oscs, oscGains, noise, crGain };
      this.applyVoicing();
      return ctx;
    } catch (e) {
      this.errors.push(String((e && e.message) || e));
      return null;
    }
  }

  async resume() {
    const ctx = this.init();
    if (!ctx) return false;
    try {
      if (ctx.state === 'suspended') {
        await ctx.resume();
        this.resumes += 1;
      }
      return ctx.state === 'running';
    } catch (e) {
      this.errors.push(String((e && e.message) || e));
      return false;
    }
  }

  ramp(target) {
    this.target = target;
    const ctx = this.ctx;
    if (!ctx || !this.nodes) return;
    try {
      const t = ctx.currentTime;
      const g = this.nodes.master.gain;
      g.cancelScheduledValues(t);
      g.setValueAtTime(Math.max(0.0001, g.value), t);
      g.linearRampToValueAtTime(Math.max(0.0001, target), t + 0.9);
    } catch (e) {
      /* noop */
    }
  }

  needleDown(releaseIndex) {
    this.down = true;
    if (typeof releaseIndex === 'number') this.setRelease(releaseIndex);
    this.resume().then((ok) => {
      if (ok && this.down) this.ramp(0.5);
    });
  }
  needleUp() {
    this.down = false;
    this.ramp(0);
  }

  setRelease(i) {
    const chords = (this.chordTable && this.chordTable[i]) || null;
    if (!chords) return;
    this.chords = chords;
    const ctx = this.ctx;
    if (!ctx || !this.nodes) return;
    try {
      const t = ctx.currentTime;
      for (let k = 0; k < 4; k += 1) this.nodes.oscs[k].frequency.setTargetAtTime(chords[k], t, 0.08);
    } catch (e) {
      /* noop */
    }
  }

  setChordTable(table) {
    this.chordTable = table;
  }

  setVoicing(v) {
    this.voicing = v;
    this.applyVoicing();
  }

  applyVoicing() {
    const ctx = this.ctx;
    const n = this.nodes;
    if (!ctx || !n) return;
    const eq = VOICING_EQ[this.voicing] || VOICING_EQ.flat;
    const t = ctx.currentTime;
    const l = this.levels;
    n.low.gain.setTargetAtTime(eq.low + (l[0] - 0.5) * 14, t, 0.08);
    n.mid.gain.setTargetAtTime(eq.mid + (l[1] - 0.5) * 12, t, 0.08);
    n.high.gain.setTargetAtTime(eq.high + (l[2] - 0.5) * 14, t, 0.08);
    n.lp.frequency.setTargetAtTime(eq.lp, t, 0.1);
    n.padGain.gain.setTargetAtTime(0.5 * eq.pad, t, 0.1);
  }

  setLevels(levels) {
    this.levels = [levels[0], levels[1], levels[2]];
    this.applyVoicing();
  }

  status() {
    return {
      ctx: this.ctx ? this.ctx.state : 'none',
      down: this.down,
      voicing: this.voicing,
      levels: this.levels.map((v) => +v.toFixed(3)),
      target: this.target,
      resumes: this.resumes,
      errors: this.errors.slice(0, 3),
    };
  }
}
