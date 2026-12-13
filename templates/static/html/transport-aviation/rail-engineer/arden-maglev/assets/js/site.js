/* Arden Maglev — shared shell: header state, drawer, toasts, tooltips,
   cryo-coil & linear-motor audio, scroll reveals. */

export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const SITE = { corridor: 'Veyra–Arden SC-04' };

/* ---------------- toasts ---------------- */
const ICON_ALERT = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M10 2.4 18.2 17H1.8L10 2.4Z"/><path d="M10 7.4v4.2M10 14.1v.5"/></svg>';
const ICON_CHECK = '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><path d="M3 10.6 7.8 15 17 5.2"/></svg>';

export function toast(message, { label = 'Corridor control', kind = 'cyan', icon = 'alert', timeout = 6200 } = {}) {
  let region = document.querySelector('.toast-stack');
  if (!region) {
    region = document.createElement('div');
    region.className = 'toast-stack';
    region.setAttribute('role', 'status');
    region.setAttribute('aria-live', 'polite');
    document.body.append(region);
  }
  while (region.children.length >= 3) region.firstElementChild.remove();

  const el = document.createElement('div');
  el.className = 'toast' + (kind === 'lime' ? ' toast--lime' : '');
  el.innerHTML = `
    <span class="toast__ico">${icon === 'check' ? ICON_CHECK : ICON_ALERT}</span>
    <span class="toast__body"><span class="toast__lab">${label}</span><span class="toast__msg">${message}</span></span>
    <button class="toast__x" type="button" aria-label="Dismiss notification">
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8"/></svg>
    </button>
    <span class="toast__bar" style="animation-duration:${timeout}ms"></span>`;
  region.append(el);

  const kill = () => {
    if (el.classList.contains('is-out')) return;
    el.classList.add('is-out');
    el.addEventListener('animationend', () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 500);
  };
  el.querySelector('.toast__x').addEventListener('click', kill);
  setTimeout(kill, timeout);
  return el;
}

/* ---------------- header ---------------- */
function initHeader() {
  const head = document.querySelector('[data-head]');
  if (!head) return;
  const onScroll = () => head.classList.toggle('is-solid', window.scrollY > 36);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------------- drawer ---------------- */
function initDrawer() {
  const burger = document.querySelector('[data-burger]');
  const drawer = document.querySelector('[data-drawer]');
  const veil = document.querySelector('[data-veil]');
  const close = document.querySelector('[data-drawer-close]');
  if (!burger || !drawer || !veil) return;
  let lastFocus = null;

  const setOpen = (open) => {
    drawer.classList.toggle('is-on', open);
    veil.classList.toggle('is-on', open);
    burger.setAttribute('aria-expanded', String(open));
    drawer.setAttribute('aria-hidden', String(!open));
    drawer.inert = !open;
    document.body.classList.toggle('is-locked', open);
    if (open) {
      lastFocus = document.activeElement;
      setTimeout(() => (close || drawer.querySelector('a, button'))?.focus(), 80);
    } else if (lastFocus && document.contains(lastFocus)) {
      lastFocus.focus();
    }
  };

  burger.addEventListener('click', () => setOpen(burger.getAttribute('aria-expanded') !== 'true'));
  veil.addEventListener('click', () => setOpen(false));
  close?.addEventListener('click', () => setOpen(false));
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setOpen(false)));
  document.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('is-on')) return;
    if (e.key === 'Escape') { e.preventDefault(); setOpen(false); }
    if (e.key === 'Tab') {
      const items = [...drawer.querySelectorAll('a, button')].filter((n) => !n.disabled && n.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1040 && drawer.classList.contains('is-on')) setOpen(false);
  });
  drawer.setAttribute('aria-hidden', 'true');
  drawer.inert = true;
  drawer._setOpen = setOpen;
}

/* ---------------- tooltips ---------------- */
function initTips() {
  let tip = null;
  let current = null;
  const show = (el) => {
    const text = el.getAttribute('data-tip');
    if (!text) return;
    if (!tip) {
      tip = document.createElement('div');
      tip.className = 'tip';
      tip.setAttribute('role', 'tooltip');
      document.body.append(tip);
    }
    tip.innerHTML = text;
    tip.classList.add('is-on');
    const r = el.getBoundingClientRect();
    const tr = tip.getBoundingClientRect();
    let left = r.left + r.width / 2 - tr.width / 2;
    left = Math.max(10, Math.min(left, window.innerWidth - tr.width - 10));
    let top = r.top - tr.height - 9;
    if (top < 8) top = r.bottom + 9;
    tip.style.left = `${left}px`;
    tip.style.top = `${top}px`;
    current = el;
  };
  const hide = () => {
    if (tip) tip.classList.remove('is-on');
    current = null;
  };
  document.querySelectorAll('[data-tip]').forEach((el) => {
    el.addEventListener('pointerenter', () => show(el));
    el.addEventListener('pointerleave', hide);
    el.addEventListener('focus', () => show(el));
    el.addEventListener('blur', hide);
  });
  window.addEventListener('scroll', hide, { passive: true });
  document.addEventListener('click', (e) => { if (current && !current.contains(e.target)) hide(); });
}

/* ---------------- audio: cryo coils + linear motor ---------------- */
const audio = {
  ctx: null,
  master: null,
  nodes: [],
  playing: false,
  async start() {
    if (!this.ctx) {
      const Ctx = window.AudioContext || window.webkitAudioContext;
      if (!Ctx) throw new Error('Audio unavailable');
      const ctx = new Ctx();
      this.ctx = ctx;
      const master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);
      this.master = master;

      /* 1 · cryo-coil hum — two close sine tones beating against each other */
      const humGain = ctx.createGain();
      humGain.gain.value = 0.5;
      humGain.connect(master);
      [41.2, 41.9, 82.6].forEach((f, i) => {
        const o = ctx.createOscillator();
        o.type = 'sine';
        o.frequency.value = f;
        const g = ctx.createGain();
        g.gain.value = i === 2 ? 0.16 : 0.4;
        o.connect(g).connect(humGain);
        o.start();
        this.nodes.push(o);
      });

      /* 2 · helium vent — filtered noise, very quiet */
      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const data = buf.getChannelData(0);
      let last = 0;
      for (let i = 0; i < len; i += 1) {
        const white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.2;
      }
      const noise = ctx.createBufferSource();
      noise.buffer = buf;
      noise.loop = true;
      const nf = ctx.createBiquadFilter();
      nf.type = 'bandpass';
      nf.frequency.value = 620;
      nf.Q.value = 0.7;
      const ng = ctx.createGain();
      ng.gain.value = 0.22;
      noise.connect(nf).connect(ng).connect(master);
      noise.start();
      this.nodes.push(noise);

      /* 3 · linear-motor hum — saw through a low-pass, slowly breathing */
      const motor = ctx.createOscillator();
      motor.type = 'sawtooth';
      motor.frequency.value = 116;
      const mf = ctx.createBiquadFilter();
      mf.type = 'lowpass';
      mf.frequency.value = 720;
      mf.Q.value = 3;
      const mg = ctx.createGain();
      mg.gain.value = 0.1;
      motor.connect(mf).connect(mg).connect(master);
      motor.start();
      this.nodes.push(motor);

      const lfo = ctx.createOscillator();
      lfo.type = 'sine';
      lfo.frequency.value = 0.17;
      const lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.055;
      lfo.connect(lfoGain).connect(mg.gain);
      lfo.start();
      this.nodes.push(lfo);
    }
    if (this.ctx.state === 'suspended') await this.ctx.resume();
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(0.085, this.ctx.currentTime, 0.6);
    this.playing = true;
  },
  stop() {
    if (!this.ctx) return;
    this.master.gain.cancelScheduledValues(this.ctx.currentTime);
    this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.22);
    this.playing = false;
  },
};

export { audio };

function initAudio() {
  const btn = document.querySelector('[data-audio]');
  if (!btn) return;
  let saved = false;
  try { saved = sessionStorage.getItem('arden-hum') === 'on'; } catch (e) { /* private mode */ }
  const paint = (on) => {
    btn.setAttribute('aria-pressed', String(on));
    btn.setAttribute('aria-label', `Cryo-coil and linear-motor hum: ${on ? 'on' : 'off'}`);
    btn.querySelector('.audio__txt').textContent = on ? 'Hum on' : 'Hum off';
  };
  paint(false);

  btn.addEventListener('click', async () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    if (on) {
      try {
        await audio.start();
        paint(true);
        try { sessionStorage.setItem('arden-hum', 'on'); } catch (e) { /* ignore */ }
        toast('Cryo-coil bed at <b>41.2 Hz</b> and linear-motor hum at <b>116 Hz</b> mixed in. Volume is deliberately low.', { label: 'Audio · guideway', icon: 'check' });
      } catch (err) {
        toast('This browser blocked the audio context. The hum needs a direct tap.', { label: 'Audio · blocked' });
      }
    } else {
      audio.stop();
      paint(false);
      try { sessionStorage.setItem('arden-hum', 'off'); } catch (e) { /* ignore */ }
    }
  });

  if (saved) {
    const kick = () => {
      audio.start().then(() => paint(true)).catch(() => paint(false));
      window.removeEventListener('pointerdown', kick);
      window.removeEventListener('keydown', kick);
    };
    window.addEventListener('pointerdown', kick, { once: true });
    window.addEventListener('keydown', kick, { once: true });
  }
}

/* ---------------- reveals ---------------- */
function initReveals() {
  const nodes = document.querySelectorAll('.rv');
  if (!nodes.length) return;
  if (reduceMotion) { nodes.forEach((n) => n.classList.add('in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
  nodes.forEach((n) => io.observe(n));
}

export function initSite() {
  initHeader();
  initDrawer();
  initTips();
  initAudio();
  initReveals();
  const typed = document.querySelector('[data-typed]');
  if (typed) typed.textContent = `${SITE.corridor} · ${typed.dataset.typed}`;
  const yr = document.querySelector('[data-year]');
  if (yr) yr.textContent = String(new Date().getFullYear());
}
