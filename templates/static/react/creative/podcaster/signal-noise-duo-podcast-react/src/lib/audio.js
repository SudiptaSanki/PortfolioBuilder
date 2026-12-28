/* Preview tone — a small generative Web Audio stand-in for an episode.
   No audio files ship with the site. Pressing play builds two low "mic" voices
   (one at 98 Hz, one a fifth above it) through a soft low-pass filter, adds a
   filtered noise bed shaped like room air, lets a slow speech-rate LFO nudge
   the level, fades in, counts the preview down, then fades out. */

export const PREVIEW_SECONDS = 20;

export class PreviewTone {
  constructor({ onTick, onEnded } = {}) {
    this.onTick = onTick || (() => {});
    this.onEnded = onEnded || (() => {});
    this.ctx = null;
    this.master = null;
    this.nodes = [];
    this.playing = false;
    this._raf = 0;
    this._endTimer = 0;
    this._startedAt = 0;
    this._duration = PREVIEW_SECONDS;
    this._stopped = false;
  }

  get supported() {
    return typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
  }

  _build() {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!this.ctx) this.ctx = new AC();
    const ctx = this.ctx;
    const t0 = ctx.currentTime + 0.04;

    const master = ctx.createGain();
    master.gain.setValueAtTime(0.0001, t0);
    master.gain.exponentialRampToValueAtTime(0.34, t0 + 0.9);
    master.connect(ctx.destination);

    // -- two mic voices through a soft low-pass
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 340;
    lp.Q.value = 0.6;
    lp.connect(master);

    const voices = [
      [98, 'sine', 0.5, 0],
      [146.83, 'triangle', 0.22, 5],
      [196, 'sine', 0.12, -4],
      [293.66, 'sine', 0.05, 6]
    ];
    voices.forEach(([freq, type, level, detune]) => {
      const osc = ctx.createOscillator();
      const g = ctx.createGain();
      osc.type = type;
      osc.frequency.value = freq;
      osc.detune.value = detune;
      g.gain.value = level;
      osc.connect(g);
      g.connect(lp);
      osc.start(t0);
      this.nodes.push(osc, g);
    });

    // -- speech-rate tremolo on the mic bus
    const lfo = ctx.createOscillator();
    const lfoGain = ctx.createGain();
    lfo.type = 'sine';
    lfo.frequency.value = 0.34;
    lfoGain.gain.value = 0.07;
    lfo.connect(lfoGain);
    lfoGain.connect(master.gain);
    lfo.start(t0);
    this.nodes.push(lfo, lfoGain);

    // -- room air: browned noise through a band-pass
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.0;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 560;
    bp.Q.value = 0.8;
    const ng = ctx.createGain();
    ng.gain.value = 0.36;
    noise.connect(bp);
    bp.connect(ng);
    ng.connect(master);
    noise.start(t0);
    this.nodes.push(noise, bp, ng);

    this.master = master;
    return { t0 };
  }

  async play(seconds = PREVIEW_SECONDS) {
    if (!this.supported || this.playing) return false;
    this._stopped = false;
    this._duration = seconds;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!this.ctx) this.ctx = new AC();
    const audio = this.ctx;
    if (audio.state === 'suspended') {
      try {
        await audio.resume();
      } catch (e) {
        /* ignore */
      }
    }
    if (this._stopped) return false;
    const { t0 } = this._build();
    this.playing = true;
    this._startedAt = performance.now();

    this.master.gain.setValueAtTime(0.0001, t0);
    this.master.gain.exponentialRampToValueAtTime(0.34, t0 + 0.9);
    this.master.gain.setValueAtTime(0.34, t0 + Math.max(1, seconds - 0.7));
    this.master.gain.linearRampToValueAtTime(0.0001, t0 + seconds);

    const loop = () => {
      if (!this.playing) return;
      const elapsed = Math.min(seconds, (performance.now() - this._startedAt) / 1000);
      this.onTick(elapsed, seconds);
      if (elapsed >= seconds) {
        this._finish();
        return;
      }
      this._raf = requestAnimationFrame(loop);
    };
    this._raf = requestAnimationFrame(loop);
    this._endTimer = window.setTimeout(() => this._finish(), seconds * 1000 + 60);
    return true;
  }

  _finish() {
    if (!this.playing) return;
    this.playing = false;
    cancelAnimationFrame(this._raf);
    clearTimeout(this._endTimer);
    this._teardown(0.05);
    this.onTick(this._duration, this._duration);
    this.onEnded();
  }

  stop() {
    this._stopped = true;
    if (!this.playing) return;
    this.playing = false;
    cancelAnimationFrame(this._raf);
    clearTimeout(this._endTimer);
    this._teardown(0.12);
    this.onTick(0, this._duration);
  }

  _teardown(fade) {
    const ctx = this.ctx;
    if (ctx && this.master) {
      try {
        const now = ctx.currentTime;
        this.master.gain.cancelScheduledValues(now);
        this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), now);
        this.master.gain.linearRampToValueAtTime(0.0001, now + fade);
      } catch (e) {
        /* ignore */
      }
    }
    const nodes = this.nodes;
    const master = this.master;
    this.nodes = [];
    this.master = null;
    window.setTimeout(() => {
      nodes.forEach((n) => {
        try {
          if (typeof n.stop === 'function') n.stop();
          n.disconnect();
        } catch (e) {
          /* ignore */
        }
      });
      try {
        master && master.disconnect();
      } catch (e) {
        /* ignore */
      }
    }, Math.round(fade * 1000) + 70);
  }

  dispose() {
    this.stop();
    const ctx = this.ctx;
    this.ctx = null;
    if (ctx && ctx.state !== 'closed') {
      try {
        ctx.close();
      } catch (e) {
        /* ignore */
      }
    }
  }
}

export function formatClock(sec) {
  const s = Math.max(0, Math.floor(sec));
  const m = Math.floor(s / 60);
  const r = s % 60;
  return `${m}:${String(r).padStart(2, '0')}`;
}
