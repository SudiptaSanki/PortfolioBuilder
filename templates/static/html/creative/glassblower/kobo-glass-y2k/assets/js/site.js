/* Kobo & Glass — shared behaviour.
   Header state, drawer, opt-in glass-resonance chime, reveal-on-scroll.
   Every block is opt-in by the elements a page carries. */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------------------ header */
const head = document.querySelector('[data-head]');
if (head) {
  const onShadow = () => head.classList.toggle('is-scrolled', window.scrollY > 20);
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
    if (window.innerWidth > 940 && drawer.classList.contains('is-open')) close();
  });

  drawer.querySelectorAll('a[href]').forEach((a) => {
    a.addEventListener('click', () => {
      if (drawer.classList.contains('is-open')) close();
    });
  });
}

/* ------------------------------------------------- glass-resonance chime (opt-in)
   Nothing is built until the first press. A struck glass ring is a handful of
   inharmonic sine partials (1 : 2.74 : 5.18 : 8.6) over a very short filtered
   noise tick. Two strikes 240 ms apart sit at 0.20 gain — quiet by design. */
const chime = (() => {
  let ctx = null;
  let master = null;
  let bus = null;
  let noiseBuf = null;
  let on = false;
  const level = 0.2;

  const build = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    ctx = new Ctx();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    bus = ctx.createGain();
    bus.gain.value = 1;
    const comp = ctx.createDynamicsCompressor();
    comp.threshold.value = -20;
    comp.ratio.value = 3.2;
    bus.connect(comp).connect(master);

    const len = Math.floor(ctx.sampleRate * 0.12);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      const env = 1 - i / len;
      data[i] = (Math.random() * 2 - 1) * env * env * env;
    }
    return true;
  };

  /* one struck-glass voice; freq is the fundamental */
  const strike = (at, freq = 1046, gain = 1) => {
    if (!ctx) return;
    const partials = [
      [1, 1, 2.9],
      [2.74, 0.42, 1.7],
      [5.18, 0.2, 1.0],
      [8.61, 0.09, 0.55]
    ];
    partials.forEach(([ratio, amp, decay]) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq * ratio;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(amp * 0.32 * gain, at + 0.004);
      env.gain.exponentialRampToValueAtTime(0.0006, at + decay);
      osc.connect(env).connect(bus);
      osc.start(at);
      osc.stop(at + decay + 0.02);
    });

    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = Math.min(7200, freq * 3.4);
    bp.Q.value = 1.6;
    const nenv = ctx.createGain();
    nenv.gain.setValueAtTime(0.09 * gain, at);
    nenv.gain.exponentialRampToValueAtTime(0.0004, at + 0.07);
    src.connect(bp).connect(nenv).connect(bus);
    src.start(at);
    src.stop(at + 0.12);
  };

  const api = {
    get running() { return on; },
    async toggle() {
      if (!ctx && !build()) return false;
      if (ctx.state === 'suspended') await ctx.resume();
      on = !on;
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.linearRampToValueAtTime(on ? level : 0, t + (on ? 0.1 : 0.22));
      if (on) {
        strike(t + 0.03, 1174.7, 1);
        strike(t + 0.28, 880, 0.72);
      }
      return on;
    },
    /* pages call this for a single quiet ring */
    ring(freq = 1046, gain = 0.8) {
      if (!on || !ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      strike(ctx.currentTime + 0.01, freq, gain);
    },
    stats() {
      return {
        context: !!ctx,
        state: ctx ? ctx.state : 'none',
        running: on,
        gain: master ? +master.gain.value.toFixed(3) : 0
      };
    }
  };
  return api;
})();

const soundButtons = document.querySelectorAll('[data-audio]');
if (soundButtons.length) {
  const sync = (isOn) => {
    soundButtons.forEach((btn) => {
      btn.setAttribute('aria-pressed', String(!!isOn));
      const label = btn.querySelector('.sound__txt');
      if (label) {
        const prefix = btn.closest('.drawer') ? 'Glass chime: ' : 'Sound ';
        label.textContent = prefix + (isOn ? 'on' : 'off');
      }
      btn.setAttribute('aria-label', 'Glass resonance chime: ' + (isOn ? 'on' : 'off'));
    });
  };
  soundButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const isOn = await chime.toggle();
      sync(isOn);
    });
  });
}

/* --------------------------------------------------------------- reveals */
const revealed = document.querySelectorAll('.rv');
if (revealed.length) {
  if (reduceMotion.matches) {
    revealed.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    revealed.forEach((el) => io.observe(el));
  }
}

/* small public surface for the harness */
window.KoboGlass = { chime, reduce: reduceMotion };
