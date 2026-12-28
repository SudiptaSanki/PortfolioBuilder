// Opt-in escapement audio — a Web Audio tick/tock at the real 28,800 vph beat rate (8 beats/s),
// synthesised from short band-passed noise clicks + a tiny resonant ping. Nothing is loaded.
export class EscapementAudio {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.on = false;
    this.timer = null;
    this.nextBeat = 0;
    this.beat = 0;
    this.volume = 0.065;
  }

  get supported() {
    return typeof window !== 'undefined' && !!(window.AudioContext || window.webkitAudioContext);
  }

  async toggle() {
    if (this.on) {
      this.stop();
      return false;
    }
    this.start();
    return true;
  }

  start() {
    if (!this.supported) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!this.ctx) this.ctx = new AC();
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
    if (!this.master) {
      this.master = this.ctx.createGain();
      this.master.gain.value = 0;
      this.master.connect(this.ctx.destination);
    }
    const now = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(now);
    this.master.gain.setTargetAtTime(this.volume, now, 0.04);
    this.on = true;
    this.beat = 0;
    this.nextBeat = now + 0.06;
    if (this.timer) clearInterval(this.timer);
    this.timer = setInterval(() => this.schedule(), 40);
    this.schedule();
  }

  stop() {
    this.on = false;
    if (this.timer) {
      clearInterval(this.timer);
      this.timer = null;
    }
    if (this.master && this.ctx) {
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.03);
    }
  }

  schedule() {
    if (!this.on || !this.ctx) return;
    // 28,800 vph = 8 beats per second = 0.125 s between beats.
    while (this.nextBeat < this.ctx.currentTime + 0.14) {
      this.beatAt(this.nextBeat, this.beat % 2 === 0);
      this.nextBeat += 0.125;
      this.beat += 1;
    }
  }

  beatAt(time, tick) {
    const ctx = this.ctx;
    if (!ctx) return;
    try {
      const dur = 0.022;
      const len = Math.max(8, Math.floor(ctx.sampleRate * dur));
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < len; i++) {
        const k = i / len;
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - k, 5.5);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;
      const bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = tick ? 5400 : 4100;
      bp.Q.value = 2.2;
      const g = ctx.createGain();
      g.gain.value = tick ? 0.55 : 0.4;
      src.connect(bp);
      bp.connect(g);
      g.connect(this.master);
      src.start(time);

      const osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = tick ? 2380 : 1890;
      const og = ctx.createGain();
      og.gain.setValueAtTime(0.11, time);
      og.gain.exponentialRampToValueAtTime(0.0001, time + 0.032);
      osc.connect(og);
      og.connect(this.master);
      osc.start(time);
      osc.stop(time + 0.045);
    } catch (e) {
      /* scheduling errors are silent */
    }
  }

  dispose() {
    this.stop();
    if (this.ctx && this.ctx.close) {
      try {
        this.ctx.close().catch(() => {});
      } catch (e) {
        /* ignore */
      }
    }
  }
}
