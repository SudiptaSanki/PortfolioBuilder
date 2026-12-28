// Opt-in Web Audio music box. Nothing is created until the visitor turns sound on.
// Timbre: three detuned sine partials per tine (fundamental + 2x + 4.02x) with a
// fast attack and a long exponential decay — no samples, no network, no autoplay.

const PENTA = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66, 1318.51]; // D major pentatonic, D5..E6

export class MusicBox {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = false;
  }

  async enable() {
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      if (!this.ctx) {
        this.ctx = new AC();
        this.master = this.ctx.createGain();
        this.master.gain.value = 0.42;
        this.master.connect(this.ctx.destination);
      }
      if (this.ctx.state === 'suspended') await this.ctx.resume();
      this.enabled = true;
      return true;
    } catch (e) {
      return false;
    }
  }

  disable() {
    this.enabled = false;
    try {
      if (this.ctx && this.ctx.state === 'running') this.ctx.suspend();
    } catch (e) {
      /* noop */
    }
  }

  tine(freq, at, dur, vel) {
    if (!this.ctx || !this.master) return;
    const ctx = this.ctx;
    const t0 = ctx.currentTime + at;
    const parts = [
      [1, 1, 0],
      [2.0, 0.26, 2],
      [4.02, 0.09, 5],
      [6.27, 0.03, 9]
    ];
    parts.forEach(([mult, amp, detune]) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq * mult;
      osc.detune.value = detune;
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(Math.max(0.0002, amp * vel), t0 + 0.006);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur * (mult > 1 ? 0.45 : 1));
      osc.connect(g);
      g.connect(this.master);
      osc.start(t0);
      osc.stop(t0 + dur + 0.08);
    });
  }

  // A slow six-bar music-box phrase (original, in D major)
  phrase() {
    if (!this.enabled) return;
    try {
      const seq = [
        [5, 0.0], [7, 0.22], [6, 0.44], [5, 0.66], [4, 0.98], [3, 1.2],
        [2, 1.52], [3, 1.74], [4, 1.96], [5, 2.3], [3, 2.62], [1, 2.95]
      ];
      seq.forEach(([i, at], k) => this.tine(PENTA[i], at, 2.2, k === 0 ? 0.5 : 0.36));
    } catch (e) {
      /* noop */
    }
  }

  chime(n = 0) {
    if (!this.enabled) return;
    try {
      this.tine(PENTA[n % PENTA.length], 0, 1.5, 0.34);
      this.tine(PENTA[(n + 2) % PENTA.length], 0.07, 1.3, 0.18);
    } catch (e) {
      /* noop */
    }
  }

  gliss() {
    if (!this.enabled) return;
    try {
      for (let i = 0; i < 7; i++) this.tine(PENTA[i], i * 0.045, 1.3, 0.26);
    } catch (e) {
      /* noop */
    }
  }

  tick() {
    if (!this.enabled) return;
    try {
      this.tine(PENTA[3], 0, 0.4, 0.12);
    } catch (e) {
      /* noop */
    }
  }
}
