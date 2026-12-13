/* Vespera NYE — a small Web Audio room: shells, fizz, midnight chime.
   Nothing plays until the listener asks for it. */

export function createRoomSound() {
  let ctx = null;
  let master = null;
  let on = false;
  let lastBoom = 0;

  function boot() {
    if (ctx) return ctx;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
    master = ctx.createGain();
    master.gain.value = 0.32;
    master.connect(ctx.destination);
    return ctx;
  }

  function noiseBuffer(seconds = 1) {
    const len = Math.floor(ctx.sampleRate * seconds);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 1.6);
    return buf;
  }

  function boom(strength = 1) {
    if (!on || !ctx) return;
    const now = ctx.currentTime;
    if (now - lastBoom < 0.11) return;
    lastBoom = now;

    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(1.1);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.setValueAtTime(560 * strength, now);
    lp.frequency.exponentialRampToValueAtTime(90, now + 0.9);
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.5 * strength, now + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);
    src.connect(lp).connect(g).connect(master);
    src.start(now);
    src.stop(now + 1.1);

    const sub = ctx.createOscillator();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(78, now);
    sub.frequency.exponentialRampToValueAtTime(38, now + 0.55);
    const sg = ctx.createGain();
    sg.gain.setValueAtTime(0.0001, now);
    sg.gain.exponentialRampToValueAtTime(0.28 * strength, now + 0.03);
    sg.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
    sub.connect(sg).connect(master);
    sub.start(now);
    sub.stop(now + 0.75);
  }

  function crackle() {
    if (!on || !ctx) return;
    const now = ctx.currentTime;
    for (let i = 0; i < 7; i++) {
      const t = now + 0.16 + Math.random() * 0.5;
      const src = ctx.createBufferSource();
      src.buffer = noiseBuffer(0.05);
      const hp = ctx.createBiquadFilter();
      hp.type = 'highpass';
      hp.frequency.value = 2400 + Math.random() * 2200;
      const g = ctx.createGain();
      g.gain.value = 0.05 + Math.random() * 0.06;
      src.connect(hp).connect(g).connect(master);
      src.start(t);
    }
  }

  function chime() {
    if (!on || !ctx) return;
    const now = ctx.currentTime;
    [659.25, 987.77, 1318.51, 1975.53].forEach((f, i) => {
      const t = now + i * 0.13;
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.13 / (i * 0.5 + 1), t + 0.015);
      g.gain.exponentialRampToValueAtTime(0.0001, t + 1.9);
      osc.connect(g).connect(master);
      osc.start(t);
      osc.stop(t + 2);
    });
  }

  function fizz() {
    if (!on || !ctx) return;
    const now = ctx.currentTime;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuffer(0.9);
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 5200;
    bp.Q.value = 0.8;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, now);
    g.gain.exponentialRampToValueAtTime(0.075, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.0001, now + 0.85);
    src.connect(bp).connect(g).connect(master);
    src.start(now);
  }

  async function toggle(force) {
    const next = typeof force === 'boolean' ? force : !on;
    if (next) {
      const c = boot();
      if (!c) return false;
      if (c.state === 'suspended') await c.resume().catch(() => {});
      on = true;
      chime();
    } else {
      on = false;
      if (ctx && ctx.state === 'running') ctx.suspend().catch(() => {});
    }
    return on;
  }

  return {
    toggle,
    boom,
    crackle,
    chime,
    fizz,
    get enabled() { return on; },
  };
}

export function bindSoundButton(engine) {
  const btn = document.querySelector('[data-sound]');
  if (!btn) return;
  const label = btn.querySelector('[data-sound-label]');
  const slash = btn.querySelector('[data-sound-slash]');
  const paint = (state) => {
    btn.setAttribute('aria-pressed', String(state));
    btn.setAttribute('aria-label', state ? 'Turn rooftop sound off' : 'Turn rooftop sound on');
    if (label) label.textContent = state ? 'Sound on' : 'Sound off';
    if (slash) slash.style.opacity = state ? '0' : '1';
    btn.style.color = state ? 'var(--gold)' : '';
    btn.style.borderColor = state ? 'rgba(250,204,21,.45)' : '';
  };
  paint(false);
  btn.addEventListener('click', async () => {
    const state = await engine.toggle();
    paint(state);
  });
}
