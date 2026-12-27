/* Dr. Clara Takahashi — shared behaviour.
   Header state, drawer, opt-in glass-clink + fume-hood hum (Web Audio),
   reveal-on-scroll. Every block is opt-in by the elements a page carries. */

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

/* --------------------------------------- lab sound (opt-in, never autoplay)
   Nothing is built until the first press. Two voices:
   — glass clink: a struck borosilicate flask, inharmonic sine partials
     (1 : 2.32 : 3.9 : 5.4) over a 60 ms band-passed noise tick;
   — fume-hood hum: looped brown noise under a 150 Hz low-pass, plus 55/110 Hz
     sine layers breathing on a 0.11 Hz LFO. Quiet by design (0.22 master). */
const labSound = (() => {
  let ctx = null;
  let master = null;
  let bus = null;
  let humGain = null;
  let noiseBuf = null;
  let on = false;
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

    /* noise buffer: half white tick, half brown body */
    const len = Math.floor(ctx.sampleRate * 2.2);
    noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = noiseBuf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }

    /* fume-hood hum chain */
    humGain = ctx.createGain();
    humGain.gain.value = 0.0001;
    const hood = ctx.createBufferSource();
    hood.buffer = noiseBuf;
    hood.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 150;
    lp.Q.value = 0.6;
    const hoodGain = ctx.createGain();
    hoodGain.gain.value = 0.5;
    hood.connect(lp).connect(hoodGain).connect(humGain);

    [55, 110].forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = f;
      const g = ctx.createGain();
      g.gain.value = i === 0 ? 0.09 : 0.04;
      osc.connect(g).connect(humGain);
      osc.start();
    });

    /* slow breathing LFO on the hood level */
    const lfo = ctx.createOscillator();
    lfo.frequency.value = 0.11;
    const lfoGain = ctx.createGain();
    lfoGain.gain.value = 0.05;
    lfo.connect(lfoGain).connect(humGain.gain);
    lfo.start();

    humGain.connect(bus);
    hood.start();
    return true;
  };

  /* one struck-flask voice */
  const clink = (at, freq = 1568, gain = 1) => {
    if (!ctx) return;
    const partials = [
      [1, 1, 1.9],
      [2.32, 0.46, 1.1],
      [3.9, 0.22, 0.62],
      [5.43, 0.1, 0.34]
    ];
    partials.forEach(([ratio, amp, decay]) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq * ratio;
      const env = ctx.createGain();
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(amp * 0.3 * gain, at + 0.003);
      env.gain.exponentialRampToValueAtTime(0.0005, at + decay);
      osc.connect(env).connect(bus);
      osc.start(at);
      osc.stop(at + decay + 0.02);
    });

    const src = ctx.createBufferSource();
    src.buffer = noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = Math.min(7600, freq * 2.8);
    bp.Q.value = 2.1;
    const nenv = ctx.createGain();
    nenv.gain.setValueAtTime(0.07 * gain, at);
    nenv.gain.exponentialRampToValueAtTime(0.0003, at + 0.06);
    src.connect(bp).connect(nenv).connect(bus);
    src.start(at);
    src.stop(at + 0.1);
  };

  const api = {
    get running() { return on; },
    async toggle() {
      /* The toggle is UI state first: even when a device has no audio output
         (or the context is interrupted), pressing again must always flip it. */
      const next = !on;
      try {
        if (!ctx && !build()) return false;
        if (next && ctx.state === 'suspended') {
          try { await ctx.resume(); } catch (resumeErr) { /* leave the context as it is */ }
        }
        on = next;
        const t = ctx.currentTime;
        master.gain.cancelScheduledValues(t);
        master.gain.linearRampToValueAtTime(on ? level : 0, t + (on ? 0.12 : 0.24));
        if (on) {
          humGain.gain.cancelScheduledValues(t);
          humGain.gain.linearRampToValueAtTime(1, t + 0.9);
          clink(t + 0.04, 1568, 1);
          clink(t + 0.24, 1174.7, 0.6);
        } else {
          humGain.gain.cancelScheduledValues(t);
          humGain.gain.linearRampToValueAtTime(0.0001, t + 0.3);
        }
      } catch (err) {
        on = next;
      }
      return on;
    },
    ring(freq = 1568, gain = 0.7) {
      if (!on || !ctx) return;
      try {
        if (ctx.state === 'suspended') ctx.resume();
        clink(ctx.currentTime + 0.008, freq, gain);
      } catch (err) { /* audio is optional */ }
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
        const prefix = btn.closest('.drawer') ? 'Fume hood: ' : 'Lab sound: ';
        label.textContent = prefix + (isOn ? 'on' : 'off');
      }
      btn.setAttribute('aria-label', 'Glass clink and fume-hood hum: ' + (isOn ? 'on' : 'off'));
    });
  };
  soundButtons.forEach((btn) => {
    btn.addEventListener('click', async () => {
      const isOn = await labSound.toggle();
      sync(isOn);
    });
  });

  /* quiet clink on navigation presses while sound is on */
  document.addEventListener('click', (e) => {
    const hit = e.target.closest('a.btn, .nav__link, .drawer__link, .link-arrow');
    if (hit && labSound.running) labSound.ring(1568, 0.5);
  }, true);

  document.addEventListener('visibilitychange', () => {
    if (!labSound.running) return;
    const st = labSound.stats();
    if (st.state === 'none') return;
    try {
      if (document.hidden && window.AudioContext) { /* context suspends on its own in most browsers */ }
    } catch (err) { /* noop */ }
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
window.TakahashiChem = { sound: labSound, reduce: reduceMotion };
