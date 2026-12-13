/* Camber Aero — cockpit tone. Small Web Audio rig: a filtered wind bed on every
   page, plus the vario beep on the works page. Nothing plays until a click. */

export function createAudio() {
  const profile = document.body.dataset.audio || 'vario';
  let ctx = null, master = null, noiseSrc = null, noiseFilter = null, noiseGain = null;
  let osc = null, oscGain = null, beepTimer = 0, on = false, climb = 0;
  let noiseBuf = null;

  function buildNoise() {
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const w = Math.random() * 2 - 1;
      last = (last + 0.02 * w) / 1.02;
      d[i] = last * 3.2;
    }
    return buf;
  }

  function init() {
    if (ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      ctx = new AC();
      ctx.addEventListener && ctx.addEventListener('error', () => {});
      ctx.onerror = () => {};
    } catch (e) {
      ctx = null;
      return;
    }
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    noiseBuf = buildNoise();
    noiseSrc = ctx.createBufferSource();
    noiseSrc.buffer = noiseBuf;
    noiseSrc.loop = true;
    noiseFilter = ctx.createBiquadFilter();
    noiseFilter.type = 'bandpass';
    noiseFilter.frequency.value = profile === 'tunnel' ? 1650 : 620;
    noiseFilter.Q.value = profile === 'tunnel' ? 0.7 : 1.1;
    noiseGain = ctx.createGain();
    noiseGain.gain.value = profile === 'tunnel' ? 0.12 : 0.07;
    noiseSrc.connect(noiseFilter).connect(noiseGain).connect(master);
    noiseSrc.start();

    if (profile === 'vario') {
      osc = ctx.createOscillator();
      osc.type = 'triangle';
      osc.frequency.value = 440;
      oscGain = ctx.createGain();
      oscGain.gain.value = 0;
      osc.connect(oscGain).connect(master);
      osc.start();
      schedule();
    }
  }

  function beep() {
    if (!ctx || !on || !osc) return;
    const now = ctx.currentTime;
    const f = Math.min(860, 360 + Math.max(0, climb) * 128);
    osc.frequency.setTargetAtTime(f, now, 0.02);
    oscGain.gain.cancelScheduledValues(now);
    oscGain.gain.setValueAtTime(0.0001, now);
    oscGain.gain.exponentialRampToValueAtTime(climb > 0.2 ? 0.16 : 0.05, now + 0.012);
    oscGain.gain.exponentialRampToValueAtTime(0.0001, now + 0.085);
    const gap = climb > 0.15 ? Math.max(0.075, 0.62 - climb * 0.11) : 0;
    if (gap) {
      ctx.state === 'running' && setTimeout(() => on && beep(), gap * 1000);
    }
  }

  function schedule() {
    clearInterval(beepTimer);
    beepTimer = setInterval(() => {
      if (on && ctx && ctx.state === 'running') beep();
    }, 640);
  }

  return {
    get on() { return on; },
    setClimb(v) { climb = Math.max(-6, Math.min(8, v || 0)); },
    start() {
      init();
      if (!ctx) return false;
      try { ctx.resume(); } catch (e) { return false; }
      on = true;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(profile === 'vario' ? 0.9 : 0.8, ctx.currentTime, 0.25);
      if (profile === 'vario') setTimeout(() => on && beep(), 60);
      return true;
    },
    stop() {
      on = false;
      if (!ctx) return;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
    },
  };
}
