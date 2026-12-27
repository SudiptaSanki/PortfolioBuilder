/* Helix & Co. — shared house behaviour.
   Header shadow, drawer with focus trap, opt-in Web Audio ambient pulse,
   reveal-on-scroll and the clinic clock. Every block is opt-in by the
   elements present, so the same file serves all four pages. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------------------ header */
const head = document.querySelector('[data-head]');
if (head) {
  const onShadow = () => head.classList.toggle('is-scrolled', window.scrollY > 18);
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

/* -------------------------------------------------------- ambient pulse
   A condensation-cold room tone: a slow two-voice pad, filtered air, and a
   single soft sonar ping every nine seconds that returns off the glass.
   Nothing is created until the first press — no autoplay, no fetch. */
const soundBtn = document.querySelector('[data-audio]');
const sound = (() => {
  let ctx = null;
  let master = null;
  let timer = null;
  let running = false;
  const level = 0.12;

  const build = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    ctx = new Ctx();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    /* room tone — two slightly detuned voices under a lowpass */
    const pad = ctx.createGain();
    pad.gain.value = 0.22;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 640;
    lp.Q.value = 0.4;
    pad.connect(lp).connect(master);

    [174.6, 261.6, 349.2].forEach((f, i) => {
      const osc = ctx.createOscillator();
      osc.type = i === 2 ? 'triangle' : 'sine';
      osc.frequency.value = f * (i === 1 ? 1.0025 : 1);
      const g = ctx.createGain();
      g.gain.value = i === 2 ? 0.05 : 0.16;
      osc.connect(g).connect(pad);
      osc.start();
      /* slow breathing on the pad */
      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.045 + i * 0.012;
      const depth = ctx.createGain();
      depth.gain.value = 0.06;
      lfo.connect(depth).connect(g.gain);
      lfo.start();
    });

    /* air — filtered noise bed, barely audible */
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 2.6;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 900;
    bp.Q.value = 0.7;
    const ng = ctx.createGain();
    ng.gain.value = 0.045;
    noise.connect(bp).connect(ng).connect(master);
    noise.start();

    /* ping bus with one reflective delay */
    const pingBus = ctx.createGain();
    pingBus.gain.value = 0.5;
    const delay = ctx.createDelay(1.2);
    delay.delayTime.value = 0.42;
    const fb = ctx.createGain();
    fb.gain.value = 0.22;
    pingBus.connect(master);
    pingBus.connect(delay).connect(fb).connect(delay);
    delay.connect(master);

    const ping = (freq, at, dur, gain) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(freq, at);
      osc.frequency.exponentialRampToValueAtTime(freq * 0.985, at + dur);
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(gain, at + 0.02);
      env.gain.exponentialRampToValueAtTime(0.0008, at + dur);
      osc.connect(env).connect(pingBus);
      osc.start(at);
      osc.stop(at + dur + 0.05);
    };

    const schedule = () => {
      if (!running || !ctx) return;
      const t = ctx.currentTime + 0.05;
      ping(1318.5, t, 1.15, 0.26);
      ping(1975.5, t + 0.015, 0.7, 0.07);
      timer = window.setTimeout(schedule, 9000);
    };

    timer = null;
    sound._schedule = schedule;
    return true;
  };

  const api = {
    _schedule: null,
    get running() { return running; },
    async toggle() {
      if (!ctx && !build()) return false;
      if (ctx.state === 'suspended') await ctx.resume();
      running = !running;
      const t = ctx.currentTime;
      master.gain.cancelScheduledValues(t);
      master.gain.linearRampToValueAtTime(running ? level : 0, t + (running ? 1.4 : 0.5));
      if (running) { if (api._schedule) api._schedule(); }
      else if (timer) { window.clearTimeout(timer); timer = null; }
      return running;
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

if (soundBtn) {
  const txt = soundBtn.querySelector('.sound__txt');
  soundBtn.addEventListener('click', async () => {
    const on = await sound.toggle();
    soundBtn.setAttribute('aria-pressed', String(!!on));
    soundBtn.setAttribute('aria-label', on ? 'Ambient room tone: on' : 'Ambient room tone: off');
    if (txt) txt.textContent = on ? 'Room tone on' : 'Room tone';
  });
}

/* ------------------------------------------------------------------- clock */
/* The house clock is the clinic's own reading — set in the fiction, never
   the visitor's locale. */
const clockEl = document.querySelector('[data-clock]');
if (clockEl) {
  const tick = () => {
    const now = new Date();
    /* Bayfront runs on UTC+8 in the fiction; kept fixed so the reading is
       the house's, not the visitor's. */
    const t = new Date(now.getTime() + (8 * 60 + now.getTimezoneOffset()) * 60000);
    const p = (n) => String(n).padStart(2, '0');
    clockEl.textContent = `${p(t.getHours())}:${p(t.getMinutes())}:${p(t.getSeconds())}`;
  };
  tick();
  window.setInterval(tick, 1000);
}

/* ---------------------------------------------------------------- reveals */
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

/* a small public surface so the harness can read state */
window.HelixSite = { sound, reduce };
