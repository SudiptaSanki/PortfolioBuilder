/* Oakhaven & Co. — shared behaviour: header, drawer, sound, field clock,
   telemetry rail, reveals. Every module is opt-in by the elements present. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
const html = document.documentElement;

/* ------------------------------------------------------------------ header */
const head = document.querySelector('[data-head]');
if (head) {
  const onScroll = () => head.classList.toggle('is-scrolled', window.scrollY > 24);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ------------------------------------------------------------------ drawer */
const burger = document.querySelector('[data-burger]');
const drawer = document.querySelector('[data-drawer]');

if (burger && drawer) {
  const panel = drawer.querySelector('.drawer__panel');
  const closers = drawer.querySelectorAll('[data-drawer-close]');
  let lastFocus = null;

  const focusables = () => panel.querySelectorAll('a[href], button:not([disabled])');
  const open = () => {
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('is-locked');
    const first = panel.querySelector('a[href], button');
    if (first) window.setTimeout(() => first.focus(), 60);
  };
  const close = () => {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('is-locked');
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    else burger.focus();
  };

  burger.addEventListener('click', () => {
    if (drawer.classList.contains('is-open')) close();
    else open();
  });
  closers.forEach((el) => el.addEventListener('click', close));

  document.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); close(); return; }
    if (e.key !== 'Tab') return;
    const list = Array.from(focusables()).filter((el) => el.offsetParent !== null);
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && drawer.classList.contains('is-open')) close();
  });

  drawer.querySelectorAll('a[href]').forEach((a) => {
    a.addEventListener('click', () => {
      if (drawer.classList.contains('is-open')) close();
    });
  });
}

/* ------------------------------------------------------------------- sound */
const soundBtn = document.querySelector('[data-audio]');
const sound = (() => {
  let ctx = null;
  let master = null;
  let engineGain = null;
  let osc1 = null;
  let osc2 = null;
  let windGain = null;
  let noise = null;
  let running = false;
  let level = 0.16;

  const noiseBuffer = (c) => {
    const len = c.sampleRate * 2;
    const buf = c.createBuffer(1, len, c.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2 + white * 0.25;
    }
    return buf;
  };

  const build = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    ctx = new Ctx();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    /* engine — two detuned saws through a soft lowpass, amplitude flutter */
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 460;
    lp.Q.value = 0.9;
    engineGain = ctx.createGain();
    engineGain.gain.value = 0.55;
    lp.connect(engineGain).connect(master);

    osc1 = ctx.createOscillator();
    osc2 = ctx.createOscillator();
    osc1.type = 'sawtooth';
    osc2.type = 'sawtooth';
    osc1.frequency.value = 42;
    osc2.frequency.value = 63.5;

    const flutter = ctx.createGain();
    flutter.gain.value = 0.72;
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 7.4;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.28;
    lfo.connect(lfoGain).connect(flutter.gain);
    lfo.start();

    osc1.connect(flutter);
    osc2.connect(flutter);
    flutter.connect(lp);
    osc1.start();
    osc2.start();

    /* wind — filtered noise, slow swell */
    noise = ctx.createBufferSource();
    noise.buffer = noiseBuffer(ctx);
    noise.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 720;
    bp.Q.value = 0.7;
    windGain = ctx.createGain();
    windGain.gain.value = 0.34;
    const swell = ctx.createOscillator();
    swell.frequency.value = 0.09;
    const swellGain = ctx.createGain();
    swellGain.gain.value = 0.16;
    swell.connect(swellGain).connect(windGain.gain);
    swell.start();
    noise.connect(bp).connect(windGain).connect(master);
    noise.start();
    return true;
  };

  const api = {
    get running() { return running; },
    async toggle() {
      if (!ctx && !build()) return false;
      if (ctx.state === 'suspended') await ctx.resume();
      running = !running;
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.linearRampToValueAtTime(running ? level : 0, t + (running ? 1.6 : 0.5));
      return running;
    },
    setPitch(hz) {
      if (!ctx || !osc1) return;
      const t = ctx.currentTime;
      osc1.frequency.setTargetAtTime(hz, t, 0.35);
      osc2.frequency.setTargetAtTime(hz * 1.512, t, 0.35);
    },
    stats() {
      return { context: !!ctx, state: ctx ? ctx.state : 'none', running, gain: master ? +master.gain.value.toFixed(3) : 0 };
    }
  };
  return api;
})();

if (soundBtn) {
  const txt = soundBtn.querySelector('.sound__txt');
  soundBtn.addEventListener('click', async () => {
    const on = await sound.toggle();
    soundBtn.setAttribute('aria-pressed', String(!!on));
    soundBtn.setAttribute('aria-label', on ? 'Sound: on' : 'Sound: off');
    if (txt) txt.textContent = on ? 'Sound on' : 'Sound off';
  });
}

/* ------------------------------------------------------------------- clock */
/* Field time is fixed at GMT in the fiction; the page never reads the
   visitor's own zone. */
const clockEl = document.querySelector('[data-clock]');
if (clockEl) {
  const tick = () => {
    const now = new Date();
    clockEl.textContent = now.toLocaleTimeString('en-GB', { timeZone: 'UTC', hour12: false });
  };
  tick();
  window.setInterval(tick, 1000);
}

/* --------------------------------------------------------------- telemetry */
const rail = document.querySelector('[data-rail]');
const telFields = {
  alt: document.querySelector('[data-tel="alt"]'),
  hdg: document.querySelector('[data-tel="hdg"]'),
  ias: document.querySelector('[data-tel="ias"]'),
  oat: document.querySelector('[data-tel="oat"]')
};
if (telFields.alt) {
  let frame = 0;
  const pad = (n, w = 3) => String(Math.round(n)).padStart(w, '0');
  const update = () => {
    frame = 0;
    const max = Math.max(1, document.body.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / max));
    const alt = p * 12480;
    const hdg = 36 + p * 212;
    const ias = 118 + p * 74;
    const oat = 15 - alt / 1000 * 1.98;
    telFields.alt.textContent = pad(alt).replace(/^0+(?=\d)/, '');
    telFields.hdg.textContent = pad(hdg);
    telFields.ias.textContent = pad(ias);
    telFields.oat.textContent = (oat >= 0 ? '+' : '−') + Math.abs(oat).toFixed(0);
    if (rail) rail.dataset.alt = String(Math.round(alt));
  };
  const request = () => { if (!frame) frame = window.requestAnimationFrame(update); };
  update();
  window.addEventListener('scroll', request, { passive: true });
  window.addEventListener('resize', request);
}

/* ------------------------------------------------------------------ reveals */
const revealables = document.querySelectorAll('.rv');
if (revealables.length) {
  if (reduce.matches || !('IntersectionObserver' in window)) {
    revealables.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.12 });
    revealables.forEach((el) => io.observe(el));
  }
}

/* expose a small surface for the verification harness */
window.OakhavenSite = { sound, reduce };
