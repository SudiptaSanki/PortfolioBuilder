/* Helios & Sons — shared station behaviour.
   Header, drawer, opt-in Web Audio telemetry pulse, UTC clock, reveal-on-scroll,
   and the side rail readings. Every block is opt-in by the elements present. */

const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------------------ header */
const head = document.querySelector('[data-head]');
if (head) {
  const onShadow = () => head.classList.toggle('is-scrolled', window.scrollY > 24);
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

/* ------------------------------------------------- telemetry pulse (audio)
   A quiet receiver bed plus a repeating two-tone pulse — the sound the dish
   makes when it is tracking something. Built only after the first press. */
const soundBtn = document.querySelector('[data-audio]');
const sound = (() => {
  let ctx = null;
  let master = null;
  let bedGain = null;
  let pulseGain = null;
  let timer = null;
  let running = false;
  let schedule = null;
  const level = 0.14;

  const build = () => {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (!Ctx) return false;
    ctx = new Ctx();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    /* receiver bed: low filtered noise, barely there */
    const len = Math.floor(ctx.sampleRate * 2);
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.018 * white) / 1.018;
      data[i] = last * 3.0;
    }
    const noise = ctx.createBufferSource();
    noise.buffer = buf;
    noise.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 320;
    bedGain = ctx.createGain();
    bedGain.gain.value = 0.5;
    noise.connect(lp).connect(bedGain).connect(master);
    noise.start();

    /* pulse bus, with a short delay so it reads as a room, not a beep */
    pulseGain = ctx.createGain();
    pulseGain.gain.value = 0.32;
    const delay = ctx.createDelay(0.6);
    delay.delayTime.value = 0.27;
    const fb = ctx.createGain();
    fb.gain.value = 0.18;
    pulseGain.connect(master);
    pulseGain.connect(delay).connect(fb).connect(delay);
    delay.connect(master);

    const blip = (freq, at, dur, gain) => {
      const osc = ctx.createOscillator();
      const env = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      env.gain.setValueAtTime(0, at);
      env.gain.linearRampToValueAtTime(gain, at + 0.012);
      env.gain.exponentialRampToValueAtTime(0.0008, at + dur);
      osc.connect(env).connect(pulseGain);
      osc.start(at);
      osc.stop(at + dur + 0.05);
    };

    let step = 0;
    schedule = () => {
      if (!running || !ctx) return;
      const t = ctx.currentTime + 0.06;
      /* two tones, then a rest: da-dum … da-dum */
      blip(1180, t, 0.13, 0.5);
      blip(1760, t + 0.17, 0.1, 0.32);
      if (step % 4 === 0) blip(880, t + 0.42, 0.2, 0.2);
      step += 1;
      timer = window.setTimeout(schedule, 2600);
    };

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
      master.gain.linearRampToValueAtTime(running ? level : 0, t + (running ? 1.2 : 0.4));
      if (running && schedule) schedule();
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
    soundBtn.setAttribute('aria-label', on ? 'Telemetry pulse: on' : 'Telemetry pulse: off');
    if (txt) txt.textContent = on ? 'Pulse on' : 'Pulse off';
  });
}

/* ------------------------------------------------------------------- clock */
/* Station time is UTC in the fiction; the page never reads the visitor's
   own zone or locale. */
const clockEl = document.querySelector('[data-clock]');
if (clockEl) {
  const tick = () => {
    const now = new Date();
    const p = (n) => String(n).padStart(2, '0');
    clockEl.textContent = `${p(now.getUTCHours())}:${p(now.getUTCMinutes())}:${p(now.getUTCSeconds())}`;
  };
  tick();
  window.setInterval(tick, 1000);
}

/* --------------------------------------------------------------- side rail */
const rail = document.querySelector('.rail');
if (rail) {
  const alt = rail.querySelector('[data-tel="alt"]');
  const az = rail.querySelector('[data-tel="az"]');
  const see = rail.querySelector('[data-tel="see"]');
  const ext = rail.querySelector('[data-tel="ext"]');

  const update = () => {
    const span = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, window.scrollY / span));
    if (alt) alt.textContent = (2140 + Math.round(p * 160)).toLocaleString('en-US');
    if (az) az.textContent = String(Math.round(118 + p * 62));
    if (see) see.textContent = (1.1 + p * 0.5).toFixed(1);
    if (ext) ext.textContent = '−' + (3.4 - p * 0.3).toFixed(1);
  };
  update();
  window.addEventListener('scroll', update, { passive: true });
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
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    revealed.forEach((el) => io.observe(el));
  }
}

/* a small public surface so the harness can read state */
window.HeliosSite = { sound, reduce };
