/* Prof. Henrik Lindholm — QED · shared behaviour.
   Header state, drawer, opt-in Web Audio harmonic oscillator + chalk tick,
   reveal-on-scroll. Each block is opt-in by the elements on the page. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------------------ header */
const head = document.querySelector('[data-head]');
if (head) {
  const onShadow = () => head.classList.toggle('is-scrolled', window.scrollY > 16);
  onShadow();
  window.addEventListener('scroll', onShadow, { passive: true });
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

/* ---------------------------------------- harmonic oscillator + chalk tick (opt-in)
   Nothing is built until the first press. A quiet three-partial sine drone
   (110 Hz with its 2nd and 3rd partials) breathes under a slow LFO, giving
   the gentle beating of two nearly-equal oscillators. A filtered noise burst
   is the chalk tick that fires when a card flips or a ledger row opens. */
const sound = (() => {
  let ctx = null;
  let master = null;
  let bus = null;
  let noise = null;
  let lfo = null;
  let running = false;
  const level = 0.16;
  const partials = [
    { f: 110, type: 'sine', g: 0.55 },
    { f: 220, type: 'sine', g: 0.22 },
    { f: 330.4, type: 'triangle', g: 0.09 }
  ];
  const voices = [];

  const build = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    ctx = new Ctx();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    bus = ctx.createGain();
    bus.gain.value = 0.9;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -22;
    comp.ratio.value = 3;
    bus.connect(comp).connect(master);

    partials.forEach((p) => {
      const osc = ctx.createOscillator();
      osc.type = p.type;
      osc.frequency.value = p.f;
      const g = ctx.createGain();
      g.gain.value = p.g;
      osc.connect(g).connect(bus);
      osc.start();
      voices.push({ osc, g });
    });

    /* slow breathing LFO on the 3rd partial — two near-equal tones beat */
    lfo = ctx.createOscillator();
    lfo.frequency.value = 0.11;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.05;
    lfo.connect(lfoGain).connect(voices[2].g.gain);
    lfo.start();

    /* chalk noise buffer */
    const len = Math.floor(ctx.sampleRate * 0.3);
    noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noise.getChannelData(0);
    for (let i = 0; i < len; i += 1) d[i] = (Math.random() * 2 - 1) * (1 - i / len);
    return true;
  };

  const tick = (gain = 0.5, at = 0) => {
    if (!running || !ctx) return;
    const t = ctx.currentTime + at;
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2600 + Math.random() * 600;
    bp.Q.value = 1.1;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(gain, t + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0006, t + 0.055);
    src.connect(bp).connect(env).connect(bus);
    src.start(t);
    src.stop(t + 0.07);
  };

  const api = {
    get running() { return running; },
    async toggle() {
      if (!ctx && !build()) return false;
      if (ctx.state === 'suspended') await ctx.resume();
      running = !running;
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.linearRampToValueAtTime(running ? level : 0, t + (running ? 0.25 : 0.3));
      if (running) { tick(0.35, 0.02); tick(0.22, 0.12); }
      return running;
    },
    tick,
    stats() {
      return {
        context: !!ctx,
        state: ctx ? ctx.state : 'none',
        running,
        gain: master ? +master.gain.value.toFixed(3) : 0,
        partials: voices.map((v) => v.osc.frequency.value)
      };
    }
  };
  return api;
})();

const soundButtons = document.querySelectorAll('[data-audio]');
if (soundButtons.length) {
  const sync = (on) => {
    soundButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(!!on));
      const label = btn.querySelector('.sound__txt');
      if (label) label.textContent = on ? 'Tone on' : 'Tone off';
      btn.setAttribute('aria-label', 'Harmonic oscillator tone: ' + (on ? 'on' : 'off'));
    });
  };
  soundButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const on = await sound.toggle();
      sync(on);
    });
  });
}

window.LindholmSound = sound;

/* ---------------------------------------------------------- reveal on scroll */
const rv = document.querySelectorAll('.rv');
if (rv.length) {
  if (reduce.matches || !('IntersectionObserver' in window)) {
    rv.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    rv.forEach((el) => io.observe(el));
  }
}

/* ---------------------------------------------------------- footer year (static) */
document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = '2026'; });
