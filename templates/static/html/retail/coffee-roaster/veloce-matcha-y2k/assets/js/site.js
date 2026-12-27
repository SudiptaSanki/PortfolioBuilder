/* Veloce Cyber-Matcha — shared behaviour.
   Header state, drawer, opt-in ice-clink + cafe chime, reveal-on-scroll.
   Each block is opt-in by the elements on the page. */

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
    if (window.innerWidth > 960 && drawer.classList.contains('is-open')) close();
  });

  drawer.querySelectorAll('a[href]').forEach((a) => {
    a.addEventListener('click', () => {
      if (drawer.classList.contains('is-open')) close();
    });
  });
}

/* ---------------------------------------- ice clink & cafe chime (opt-in)
   Nothing is built until the first press. The clink is two filtered noise
   strikes plus a short resonant sine pair — ice in a glass, not a "ding". The
   room is a low brown-noise bed with a pentatonic bell every 8–13 s, far back
   and quiet (master sits at 0.2). */
const sound = (() => {
  let ctx = null;
  let master = null;
  let bus = null;
  let noise = null;
  let running = false;
  let bellTimer = null;
  const level = 0.2;
  const scale = [523.25, 587.33, 698.46, 783.99, 880.0, 1046.5];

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
    comp.threshold.value = -20;
    comp.ratio.value = 3.2;
    bus.connect(comp).connect(master);

    const len = Math.floor(ctx.sampleRate * 2);
    noise = ctx.createBuffer(1, len, ctx.sampleRate);
    const d = noise.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i += 1) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;     // brown-ish bed
      d[i] = last * 3.2;
    }
    return true;
  };

  const strike = (at, gain, freq, dur) => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 5200;
    bp.Q.value = 0.9;
    const env = ctx.createGain();
    env.gain.setValueAtTime(0, at);
    env.gain.linearRampToValueAtTime(gain, at + 0.002);
    env.gain.exponentialRampToValueAtTime(0.0006, at + 0.06);
    src.connect(bp).connect(env).connect(bus);
    src.start(at);
    src.stop(at + 0.08);

    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq, at);
    osc.frequency.exponentialRampToValueAtTime(freq * 0.94, at + dur);
    const oenv = ctx.createGain();
    oenv.gain.setValueAtTime(0, at);
    oenv.gain.linearRampToValueAtTime(gain * 0.5, at + 0.004);
    oenv.gain.exponentialRampToValueAtTime(0.0005, at + dur);
    osc.connect(oenv).connect(bus);
    osc.start(at);
    osc.stop(at + dur + 0.02);
  };

  const bell = (at, freq, gain = 0.1) => {
    [1, 2.01, 2.98].forEach((mult, i) => {
      const osc = ctx.createOscillator();
      osc.type = 'sine';
      osc.frequency.value = freq * mult;
      const env = ctx.createGain();
      const g = gain / (i + 1.6);
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(g, at + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0004, at + 3.4 - i * 0.6);
      osc.connect(env).connect(bus);
      osc.start(at);
      osc.stop(at + 3.6);
    });
  };

  const startRoom = () => {
    const src = ctx.createBufferSource();
    src.buffer = noise;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 420;
    const g = ctx.createGain();
    g.gain.value = 0.05;
    src.connect(lp).connect(g).connect(bus);
    src.start();

    const tick = () => {
      if (!running || !ctx) return;
      bell(ctx.currentTime + 0.02, scale[Math.floor(Math.random() * scale.length)], 0.075);
      if (Math.random() > 0.55) {
        strike(ctx.currentTime + 0.6, 0.12, 2600 + Math.random() * 900, 0.12);
      }
      bellTimer = window.setTimeout(tick, 8000 + Math.random() * 5000);
    };
    bellTimer = window.setTimeout(tick, 1800);
  };

  const api = {
    get running() { return running; },
    async toggle() {
      if (!ctx && !build()) return false;
      if (ctx.state === 'suspended') await ctx.resume();
      running = !running;
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.linearRampToValueAtTime(running ? level : 0, t + (running ? 0.18 : 0.24));
      if (running) {
        if (!ctx._roomOn) { startRoom(); ctx._roomOn = true; }
        strike(t + 0.05, 0.9, 2480, 0.16);
        strike(t + 0.13, 0.6, 3120, 0.12);
        bell(t + 0.42, 698.46, 0.11);
      } else {
        window.clearTimeout(bellTimer);
        ctx._roomOn = false;
      }
      return running;
    },
    clink() {
      if (!running || !ctx) return;
      const t = ctx.currentTime + 0.01;
      strike(t, 0.85, 2480, 0.16);
      strike(t + 0.08, 0.55, 3180, 0.11);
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
        const short = btn.closest('.drawer') ? 'Ice clink & room: ' : 'Room ';
        label.textContent = short + (on ? 'on' : 'off');
      }
      btn.setAttribute('aria-label', 'Ice clink and cafe room sound: ' + (on ? 'on' : 'off'));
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
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.05 });
    revealed.forEach((el) => io.observe(el));
  }
}

/* --------------------------------------------------- shared pointer tilt
   A generic [data-tilt] element leans toward the pointer. Amplitudes come
   from data-tilt-x / data-tilt-y / data-tilt-r (px, px, deg). */
const tiltEls = document.querySelectorAll('[data-tilt]');
if (tiltEls.length && !reduce.matches) {
  let raf = 0;
  let tx = 0;
  let ty = 0;
  const apply = () => {
    raf = 0;
    tiltEls.forEach((el) => {
      const ax = parseFloat(el.dataset.tiltX || 0);
      const ay = parseFloat(el.dataset.tiltY || 0);
      const ar = parseFloat(el.dataset.tiltR || 0);
      el.style.setProperty('--tilt-x', (tx * ax).toFixed(2) + 'px');
      el.style.setProperty('--tilt-y', (ty * ay).toFixed(2) + 'px');
      el.style.setProperty('--tilt-r', (tx * ar).toFixed(3) + 'deg');
    });
  };
  window.addEventListener('pointermove', (e) => {
    tx = (e.clientX / window.innerWidth - 0.5) * 2;
    ty = (e.clientY / window.innerHeight - 0.5) * 2;
    if (!raf) raf = window.requestAnimationFrame(apply);
  }, { passive: true });
}

/* small public surface for the harness */
window.VeloceSite = { sound, reduce };
