/* Solara Optics — shared behaviour.
   Header state, drawer, opt-in shutter / focus-motor sound, reveal-on-scroll.
   Each block is opt-in by the elements on the page. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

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

/* ------------------------------------------ shutter & focus motor (opt-in)
   Nothing is built until the first press. A shutter is two filtered noise
   clicks 70 ms apart; the focus motor is a short sawtooth pull through a low
   pass with a little noise on top. Quiet on purpose — the level sits at 0.22. */
const sound = (() => {
  let ctx = null;
  let master = null;
  let bus = null;
  let running = false;
  let noiseBuf = null;
  const level = 0.22;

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
    comp.threshold.value = -18;
    comp.ratio.value = 3;
    bus.connect(comp).connect(master);

    const len = Math.floor(ctx.sampleRate * 0.4);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i += 1) {
      const env = 1 - i / len;
      data[i] = (Math.random() * 2 - 1) * env * env;
    }
    return true;
  };

  const click = (at, gain = 0.9, freq = 2400) => {
    if (!ctx) return;
    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = freq;
    bp.Q.value = 1.1;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(gain, at + 0.003);
    env.gain.exponentialRampToValueAtTime(0.0008, at + 0.055);
    src.connect(bp).connect(env).connect(bus);
    src.start(at);
    src.stop(at + 0.09);
  };

  const motor = (at, dur = 0.46) => {
    if (!ctx) return;
    const osc = ctx.createOscillator();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(120, at);
    osc.frequency.linearRampToValueAtTime(168, at + dur * 0.55);
    osc.frequency.linearRampToValueAtTime(104, at + dur);
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 760;
    lp.Q.value = 2.4;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(0.16, at + 0.05);
    env.gain.setValueAtTime(0.16, at + dur - 0.09);
    env.gain.exponentialRampToValueAtTime(0.0009, at + dur);
    osc.connect(lp).connect(env).connect(bus);
    osc.start(at);
    osc.stop(at + dur + 0.02);

    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const nlp = ctx.createBiquadFilter();
    nlp.type = 'bandpass';
    nlp.frequency.value = 1400;
    nlp.Q.value = 0.8;
    const nenv = ctx.createGain();
    nenv.gain.setValueAtTime(0, at);
    nenv.gain.linearRampToValueAtTime(0.05, at + 0.06);
    nenv.gain.exponentialRampToValueAtTime(0.0008, at + dur);
    src.connect(nlp).connect(nenv).connect(bus);
    src.start(at);
    src.stop(at + dur);
  };

  const api = {
    get running() { return running; },
    async toggle() {
      if (!ctx && !build()) return false;
      if (ctx.state === 'suspended') await ctx.resume();
      running = !running;
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.linearRampToValueAtTime(running ? level : 0, t + (running ? 0.12 : 0.2));
      if (running) {
        click(t + 0.04, 1, 2600);
        click(t + 0.11, 0.6, 1900);
        motor(t + 0.2);
        motor(t + 0.78, 0.3);
      }
      return running;
    },
    /* a single shutter press, for pages that want it */
    shutter() {
      if (!running || !ctx) return;
      const t = ctx.currentTime + 0.01;
      click(t, 1, 2600);
      click(t + 0.07, 0.62, 1900);
    },
    stats() {
      return {
        context: !!ctx,
        state: ctx ? ctx.state : 'none',
        running,
        gain: master ? +master.gain.value.toFixed(3) : 0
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
      if (label) {
        const short = btn.closest('.drawer') ? 'Shutter & focus motor: ' : 'Sound ';
        label.textContent = short + (on ? 'on' : 'off');
      }
      btn.setAttribute('aria-label', 'Shutter and focus-motor sound: ' + (on ? 'on' : 'off'));
    });
  };
  soundButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const on = await sound.toggle();
      sync(on);
    });
  });
}

/* --------------------------------------------------------------- reveals */
const revealed = document.querySelectorAll('.rv');
if (revealed.length) {
  if (reduce.matches) {
    revealed.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -10% 0px', threshold: 0.06 });
    revealed.forEach((el) => io.observe(el));
  }
}

/* small public surface for the harness */
window.SolaraSite = { sound, reduce };
