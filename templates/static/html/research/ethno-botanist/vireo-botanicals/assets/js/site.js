/* Vireo Botanicals — shared behaviour: header, drawer, sound, toasts, tooltip, popover, reveal. */

export const reduceMotion = () =>
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------------------------------------------------------------- sound ---- */
class GlasshouseSound {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.enabled = false;
    this.rain = null;
    this.dripTimer = null;
    try { this.enabled = sessionStorage.getItem('vireo:sound') === 'on'; } catch (e) { /* private mode */ }
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.17;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return this.ctx;
  }

  setEnabled(on) {
    this.enabled = !!on;
    try { sessionStorage.setItem('vireo:sound', this.enabled ? 'on' : 'off'); } catch (e) { /* noop */ }
    if (this.enabled) {
      this.ensure();
      this.startRain();
      this.chime(0);
    } else {
      this.stopRain();
    }
    document.body.classList.toggle('sound-on', this.enabled);
    document.querySelectorAll('[data-sound]').forEach((btn) => {
      btn.setAttribute('aria-pressed', this.enabled ? 'true' : 'false');
      btn.classList.toggle('is-on', this.enabled);
      const label = btn.querySelector('[data-sound-label]');
      if (label) label.textContent = this.enabled ? 'Sound on' : 'Sound off';
    });
  }

  toggle() { this.setEnabled(!this.enabled); return this.enabled; }

  startRain() {
    if (!this.ctx || this.rain) return;
    const ctx = this.ctx;
    const len = ctx.sampleRate * 2;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    let last = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      last = (last + 0.02 * white) / 1.02;
      data[i] = last * 3.2;
    }
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    src.loop = true;
    const lp = ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = 1500;
    const hp = ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = 240;
    const gain = ctx.createGain();
    gain.gain.value = 0.5;
    src.connect(hp).connect(lp).connect(gain).connect(this.master);
    src.start();
    this.rain = { src, gain, lp };
    this.drip();
    this.dripTimer = setInterval(() => this.drip(), 2600 + Math.random() * 2600);
  }

  stopRain() {
    if (this.dripTimer) { clearInterval(this.dripTimer); this.dripTimer = null; }
    if (!this.rain) return;
    const { src, gain } = this.rain;
    try {
      gain.gain.setTargetAtTime(0.0001, this.ctx.currentTime, 0.25);
      src.stop(this.ctx.currentTime + 1.2);
    } catch (e) { /* already stopped */ }
    this.rain = null;
  }

  drip() {
    if (!this.enabled || !this.ctx) return;
    const ctx = this.ctx;
    const t = ctx.currentTime + Math.random() * 0.4;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1250 + Math.random() * 700, t);
    osc.frequency.exponentialRampToValueAtTime(320, t + 0.09);
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.075, t + 0.008);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.13);
    osc.connect(gain).connect(this.master);
    osc.start(t); osc.stop(t + 0.16);
  }

  /* a leaf chime: two soft partials, pentatonic */
  chime(step = 0) {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const scale = [523.25, 587.33, 659.25, 783.99, 880.0, 1046.5];
    const f = scale[Math.abs(step) % scale.length];
    const t = ctx.currentTime + 0.01;
    [1, 2.01, 2.98].forEach((mult, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = i === 0 ? 'sine' : 'triangle';
      osc.frequency.value = f * mult;
      const peak = 0.16 / (i + 1.4);
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(peak, t + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.5 - i * 0.28);
      osc.connect(gain).connect(this.master);
      osc.start(t); osc.stop(t + 1.6);
    });
  }

  mist() {
    if (!this.enabled) return;
    const ctx = this.ensure();
    if (!ctx) return;
    const t = ctx.currentTime;
    const len = ctx.sampleRate * 1.8;
    const buffer = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * (1 - i / len);
    const src = ctx.createBufferSource();
    src.buffer = buffer;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 1.1;
    bp.frequency.setValueAtTime(900, t);
    bp.frequency.exponentialRampToValueAtTime(3400, t + 0.7);
    bp.frequency.exponentialRampToValueAtTime(700, t + 1.7);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.0001, t);
    gain.gain.exponentialRampToValueAtTime(0.14, t + 0.12);
    gain.gain.exponentialRampToValueAtTime(0.0001, t + 1.75);
    src.connect(bp).connect(gain).connect(this.master);
    src.start(t);
  }
}

export const sound = new GlasshouseSound();

/* ---------------------------------------------------------------- toasts --- */
let toastRoot = null;
export function toast(tag, message, opts = {}) {
  if (!toastRoot) {
    toastRoot = document.getElementById('toasts');
    if (!toastRoot) {
      toastRoot = document.createElement('div');
      toastRoot.id = 'toasts';
      toastRoot.className = 'toasts';
      toastRoot.setAttribute('aria-live', 'polite');
      toastRoot.setAttribute('aria-atomic', 'false');
      document.body.appendChild(toastRoot);
    }
  }
  while (toastRoot.children.length >= 3) toastRoot.removeChild(toastRoot.firstElementChild);

  const el = document.createElement('div');
  el.className = 'toast' + (opts.tone ? ' toast--' + opts.tone : '');
  el.setAttribute('role', 'status');
  el.innerHTML = `
    <span class="toast-dot" aria-hidden="true"></span>
    <div class="toast-body">
      ${tag ? `<span class="toast-tag">${tag}</span>` : ''}
      <p>${message}</p>
    </div>
    <button class="toast-x" type="button" aria-label="Dismiss notification">
      <svg viewBox="0 0 12 12" width="12" height="12" aria-hidden="true"><path d="M2 2l8 8M10 2l-8 8" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>
    </button>`;
  const close = () => {
    if (!el.isConnected) return;
    el.classList.add('is-out');
    setTimeout(() => el.remove(), 260);
  };
  el.querySelector('.toast-x').addEventListener('click', close);
  toastRoot.appendChild(el);
  const ttl = opts.ttl || 5200;
  const timer = setTimeout(close, ttl);
  el.addEventListener('mouseenter', () => clearTimeout(timer), { once: true });
  return el;
}

/* --------------------------------------------------------------- tooltip --- */
function initTooltips() {
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.id = 'site-tip';
  tip.setAttribute('role', 'tooltip');
  document.body.appendChild(tip);
  let current = null;

  const place = (target) => {
    const r = target.getBoundingClientRect();
    tip.textContent = target.getAttribute('data-tip');
    tip.classList.add('is-show');
    const tw = tip.offsetWidth;
    const th = tip.offsetHeight;
    let left = r.left + r.width / 2 - tw / 2;
    left = Math.max(12, Math.min(left, window.innerWidth - tw - 12));
    let top = r.top - th - 10;
    if (top < 60) top = r.bottom + 10;
    tip.style.left = left + 'px';
    tip.style.top = top + 'px';
  };

  const show = (e) => {
    const target = e.target.closest('[data-tip]');
    if (!target) return;
    current = target;
    target.setAttribute('aria-describedby', 'site-tip');
    place(target);
  };
  const hide = (e) => {
    if (current && (!e || !e.target.closest('[data-tip]'))) {
      current.removeAttribute('aria-describedby');
      current = null;
      tip.classList.remove('is-show');
    }
  };
  document.addEventListener('mouseover', show);
  document.addEventListener('focusin', show);
  document.addEventListener('mouseout', (e) => {
    if (e.target.closest('[data-tip]') && (!e.relatedTarget || !e.relatedTarget.closest('[data-tip]'))) hide(e);
  });
  document.addEventListener('focusout', hide);
  window.addEventListener('scroll', () => { if (current) place(current); }, { passive: true });
  window.addEventListener('resize', () => { if (current) place(current); });
}

/* --------------------------------------------------------------- popover --- */
function initPopovers() {
  const triggers = Array.from(document.querySelectorAll('[data-pop]'));
  const close = (btn, panel) => {
    panel.classList.remove('is-open');
    panel.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
  };
  const closeAll = (except) => {
    triggers.forEach((btn) => {
      const panel = document.getElementById(btn.getAttribute('data-pop'));
      if (panel && btn !== except) close(btn, panel);
    });
  };
  triggers.forEach((btn) => {
    const panel = document.getElementById(btn.getAttribute('data-pop'));
    if (!panel){
      return;
    }
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    btn.setAttribute('aria-controls', panel.id);

    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = btn.getAttribute('aria-expanded') === 'true';
      closeAll(btn);
      if (open) { close(btn, panel); return; }
      /* place the panel under its trigger, clamped to the viewport */
      panel.style.visibility = 'hidden';
      panel.classList.add('is-open');
      panel.setAttribute('aria-hidden', 'false');
      btn.setAttribute('aria-expanded', 'true');
      const r = btn.getBoundingClientRect();
      const pw = panel.offsetWidth;
      let left = Math.min(Math.max(12, r.left), window.innerWidth - pw - 12);
      panel.style.left = left + 'px';
      panel.style.top = Math.min(r.bottom + 10, window.innerHeight - panel.offsetHeight - 12) + 'px';
      panel.style.visibility = '';
      panel.querySelector('.pop-close')?.focus({ preventScroll: true });
    });
    panel.querySelector('.pop-close')?.addEventListener('click', () => { close(btn, panel); btn.focus(); });
    panel.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') { close(btn, panel); btn.focus(); }
    });
  });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.pop') && !e.target.closest('[data-pop]')) closeAll(null);
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeAll(null); });
}

/* ---------------------------------------------------------------- drawer --- */
function initHeader() {
  const header = document.querySelector('[data-header]');
  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  const opener = document.querySelector('[data-menu-open]');
  const drawer = document.querySelector('[data-drawer]');
  if (!opener || !drawer) return;
  let lastFocus = null;
  const focusables = () => Array.from(drawer.querySelectorAll('a[href], button:not([disabled])'));

  const open = () => {
    lastFocus = document.activeElement;
    drawer.setAttribute('data-open', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    opener.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    setTimeout(() => focusables()[0]?.focus(), 60);
  };
  const shut = () => {
    drawer.setAttribute('data-open', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    opener.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    lastFocus?.focus();
  };
  opener.addEventListener('click', () => {
    if (drawer.getAttribute('data-open') === 'true') shut(); else open();
  });
  drawer.querySelectorAll('[data-menu-close], a[href]').forEach((el) => {
    el.addEventListener('click', () => { if (drawer.getAttribute('data-open') === 'true') shut(); });
  });
  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); shut(); return; }
    if (e.key !== 'Tab') return;
    const items = focusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && drawer.getAttribute('data-open') === 'true') shut();
  });
}

/* ---------------------------------------------------------------- reveal --- */
function initReveal() {
  const items = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!items.length) return;
  if (reduceMotion()) { items.forEach((el) => el.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((el) => io.observe(el));
}

/* --------------------------------------------------------------- counters -- */
export function initCounters() {
  const els = Array.from(document.querySelectorAll('[data-count]'));
  if (!els.length) return;
  const run = (el) => {
    const target = Number(el.getAttribute('data-count'));
    const suffix = el.getAttribute('data-suffix') || '';
    const dur = 1300;
    if (reduceMotion()) { el.textContent = target.toLocaleString('en-IN') + suffix; return; }
    const start = performance.now();
    const tick = (now) => {
      const p = Math.min(1, (now - start) / dur);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased).toLocaleString('en-IN') + suffix;
      if (p < 1) requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
  };
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      run(entry.target);
      io.unobserve(entry.target);
    });
  }, { threshold: 0.4 });
  els.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------------ boot --- */
export function bootSite() {
  initHeader();
  initTooltips();
  initPopovers();
  initReveal();
  initCounters();

  document.querySelectorAll('[data-sound]').forEach((btn) => {
    btn.setAttribute('aria-pressed', sound.enabled ? 'true' : 'false');
    btn.classList.toggle('is-on', sound.enabled);
    btn.addEventListener('click', () => {
      const on = sound.toggle();
      if (on) toast('SOUND', 'Rain on glass, leaf chimes, low room tone. Press again to hush.');
      else toast('SOUND', 'The glasshouse is quiet again.');
    });
  });

  /* mark the current page in both navs */
  const here = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('[data-nav] a').forEach((a) => {
    const href = a.getAttribute('href');
    if (href === here) a.setAttribute('aria-current', 'page');
  });

  document.querySelectorAll('[data-year]').forEach((el) => {
    el.textContent = new Date().getFullYear();
  });

  /* soft in-page anchors, honouring reduced motion */
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    const id = a.getAttribute('href');
    if (id.length < 2) return;
    a.addEventListener('click', (e) => {
      const target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'start' });
      history.replaceState(null, '', id);
    });
  });
}
