/* Norden Polar — shared behaviour
   header · drawer · toasts · reveal · counters · hull audio */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ------------------------------------------------------------------ header */
const header = $('.site-header');
let lastY = window.scrollY;
function onScrollHeader() {
  const y = window.scrollY;
  if (header) header.classList.toggle('is-solid', y > 24);
  lastY = y;
}
onScrollHeader();
window.addEventListener('scroll', onScrollHeader, { passive: true });

const yearEls = $$('[data-year]');
yearEls.forEach((el) => { el.textContent = String(new Date().getFullYear()); });

/* ------------------------------------------------------------------ drawer */
const drawer = $('[data-drawer]');
const menuBtn = $('[data-menu-open]');
if (drawer && menuBtn) {
  const openers = $$('[data-menu-open]');
  const closers = $$('[data-drawer-close]', drawer);
  let previouslyFocused = null;

  const focusables = () => $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', drawer)
    .filter((el) => el.offsetParent !== null);

  function openDrawer() {
    previouslyFocused = document.activeElement;
    drawer.dataset.open = 'true';
    drawer.removeAttribute('inert');
    document.body.classList.add('is-locked');
    openers.forEach((b) => b.setAttribute('aria-expanded', 'true'));
    const first = focusables()[0];
    if (first) first.focus({ preventScroll: true });
  }
  function closeDrawer(restore = true) {
    drawer.dataset.open = 'false';
    drawer.setAttribute('inert', '');
    document.body.classList.remove('is-locked');
    openers.forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (restore && previouslyFocused) previouslyFocused.focus({ preventScroll: true });
  }

  drawer.setAttribute('inert', '');
  openers.forEach((b) => {
    b.setAttribute('aria-expanded', 'false');
    b.setAttribute('aria-controls', 'site-drawer');
    b.addEventListener('click', openDrawer);
  });
  closers.forEach((b) => b.addEventListener('click', () => closeDrawer()));

  drawer.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
    if (e.key !== 'Tab') return;
    const items = focusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  $$('a', drawer).forEach((a) => a.addEventListener('click', () => closeDrawer(false)));

  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && drawer.dataset.open === 'true') closeDrawer(false);
  });
}

/* ------------------------------------------------------------------ toasts */
const toastHost = (() => {
  let host = $('.toast-host');
  if (!host) {
    host = document.createElement('div');
    host.className = 'toast-host';
    host.setAttribute('role', 'region');
    host.setAttribute('aria-label', 'Notifications');
    host.setAttribute('aria-live', 'polite');
    document.body.appendChild(host);
  }
  return host;
})();

function dismissToast(el) {
  if (!el || el.classList.contains('is-out')) return;
  el.classList.add('is-out');
  setTimeout(() => el.remove(), 340);
}

function toast({ label = 'Norden Polar', msg = '', tone = 'mint', life = 6200 } = {}) {
  while (toastHost.children.length >= 3) dismissToast(toastHost.firstElementChild);
  const el = document.createElement('div');
  el.className = 'toast';
  el.dataset.tone = tone;
  el.innerHTML = `
    <span class="toast__dot" aria-hidden="true"></span>
    <div class="toast__body">
      <span class="toast__label"></span>
      <span class="toast__msg"></span>
    </div>
    <button class="toast__x" type="button" aria-label="Dismiss notification">
      <svg viewBox="0 0 12 12" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11"/></svg>
    </button>`;
  el.querySelector('.toast__label').textContent = label;
  el.querySelector('.toast__msg').textContent = msg;
  el.querySelector('.toast__x').addEventListener('click', () => dismissToast(el));
  toastHost.appendChild(el);
  if (life > 0) {
    let timer = setTimeout(() => dismissToast(el), life);
    el.addEventListener('pointerenter', () => clearTimeout(timer));
    el.addEventListener('pointerleave', () => { timer = setTimeout(() => dismissToast(el), 2400); });
  }
  return el;
}

/* ------------------------------------------------------------------ reveal + counters */
function animateCount(el) {
  const target = Number(el.dataset.count);
  const decimals = Number(el.dataset.decimals || 0);
  const prefix = el.dataset.prefix || '';
  const suffix = el.dataset.suffix || '';
  if (reduceMotion || !Number.isFinite(target)) {
    el.textContent = prefix + target.toFixed(decimals) + suffix;
    return;
  }
  const dur = Number(el.dataset.dur || 1200);
  const start = performance.now();
  const fmt = (v) => prefix + v.toFixed(decimals) + suffix;
  function frame(now) {
    const p = Math.min(1, (now - start) / dur);
    const eased = 1 - Math.pow(1 - p, 3);
    el.textContent = fmt(target * eased);
    if (p < 1) requestAnimationFrame(frame);
    else el.textContent = fmt(target);
  }
  requestAnimationFrame(frame);
}

const revealEls = $$('[data-reveal]');
if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-in');
      $$('[data-count]', entry.target).forEach((el) => {
        if (!el.dataset.counted) { el.dataset.counted = '1'; animateCount(el); }
      });
      io.unobserve(entry.target);
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  revealEls.forEach((el) => io.observe(el));
  setTimeout(() => {
    revealEls.forEach((el) => {
      if (!el.classList.contains('is-in') && el.getBoundingClientRect().top < window.innerHeight * 1.2) {
        el.classList.add('is-in');
        $$('[data-count]', el).forEach((n) => {
          if (!n.dataset.counted) { n.dataset.counted = '1'; animateCount(n); }
        });
      }
    });
  }, 2600);
} else {
  revealEls.forEach((el) => el.classList.add('is-in'));
  $$('[data-count]').forEach(animateCount);
}

/* ------------------------------------------------------------------ hull audio */
const soundButtons = $$('[data-sound]');

const audio = {
  ctx: null,
  master: null,
  creakGain: null,
  pingTimer: null,
  creakTimer: null,
  on: false,
  start() {
    if (this.on) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    try {
      if (!this.ctx) this.build(AC);
      if (this.ctx.state === 'suspended') this.ctx.resume();
      this.on = true;
      this.master.gain.cancelScheduledValues(this.ctx.currentTime);
      this.master.gain.setTargetAtTime(0.5, this.ctx.currentTime, 0.4);
      this.loopCreak();
      this.ping();
      this.pingTimer = setInterval(() => this.ping(), 7200);
    } catch (err) {
      console.warn('audio unavailable', err);
      this.on = false;
    }
  },
  stop() {
    this.on = false;
    if (!this.ctx) return;
    this.master.gain.setTargetAtTime(0, this.ctx.currentTime, 0.25);
    clearInterval(this.pingTimer);
    clearTimeout(this.creakTimer);
    this.pingTimer = null;
    this.creakTimer = null;
  },
  build(AC) {
    const ctx = new AC();
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.master.connect(ctx.destination);

    /* noise buffer for ice grinding */
    const len = ctx.sampleRate * 2;
    const buf = ctx.createBuffer(1, len, ctx.sampleRate);
    const data = buf.getChannelData(0);
    let lastOut = 0;
    for (let i = 0; i < len; i++) {
      const white = Math.random() * 2 - 1;
      lastOut = (lastOut + 0.02 * white) / 1.02;
      data[i] = lastOut * 3.5;
    }
    this.noiseBuf = buf;

    /* ambience bed: filtered sea/wind noise */
    const bed = ctx.createBufferSource();
    bed.buffer = buf;
    bed.loop = true;
    const bedFilter = ctx.createBiquadFilter();
    bedFilter.type = 'lowpass';
    bedFilter.frequency.value = 420;
    const bedGain = ctx.createGain();
    bedGain.gain.value = 0.1;
    bed.connect(bedFilter).connect(bedGain).connect(this.master);
    bed.start();
  },
  loopCreak() {
    if (!this.on) return;
    const ctx = this.ctx;
    const src = ctx.createBufferSource();
    src.buffer = this.noiseBuf;
    const bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 190 + Math.random() * 160;
    bp.Q.value = 6;
    const g = ctx.createGain();
    g.gain.value = 0;
    src.connect(bp).connect(g).connect(this.master);
    const now = ctx.currentTime;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.16, now + 0.5);
    g.gain.exponentialRampToValueAtTime(0.0008, now + 2.1);
    src.start(now);
    src.stop(now + 2.2);
    this.creakTimer = setTimeout(() => this.loopCreak(), 2600 + Math.random() * 3200);
  },
  ping() {
    if (!this.on || !this.ctx) return;
    const ctx = this.ctx;
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const g = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(1180, now);
    osc.frequency.exponentialRampToValueAtTime(760, now + 0.28);
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.12, now + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0006, now + 1.5);
    const delay = ctx.createDelay();
    delay.delayTime.value = 0.28;
    const fb = ctx.createGain();
    fb.gain.value = 0.22;
    osc.connect(g).connect(this.master);
    g.connect(delay).connect(fb).connect(delay);
    delay.connect(this.master);
    osc.start(now);
    osc.stop(now + 1.6);
  }
};

soundButtons.forEach((btn) => {
  btn.setAttribute('aria-pressed', 'false');
  btn.setAttribute('aria-label', 'Hull audio: creak and sonar');
  btn.addEventListener('click', () => {
    if (audio.on) {
      audio.stop();
      soundButtons.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-label', 'Hull audio: creak and sonar (off)');
      toast({ label: 'Audio off', msg: 'Hull creak and sonar muted.', tone: 'mint', life: 3200 });
    } else {
      audio.start();
      if (!audio.on) {
        toast({ label: 'Audio unavailable', msg: 'This browser blocked the audio context.', tone: 'coral' });
        return;
      }
      soundButtons.forEach((b) => b.setAttribute('aria-pressed', 'true'));
      btn.setAttribute('aria-label', 'Hull audio: creak and sonar (on)');
      toast({ label: 'Audio on', msg: 'Hull creak bed and sonar ping, 24 dB under speech.', tone: 'mint', life: 4200 });
    }
  });
});

/* stop audio when tab hidden to be polite */
document.addEventListener('visibilitychange', () => {
  if (!audio.ctx) return;
  if (document.hidden) audio.master.gain.setTargetAtTime(0, audio.ctx.currentTime, 0.2);
  else if (audio.on) audio.master.gain.setTargetAtTime(0.5, audio.ctx.currentTime, 0.3);
});

/* ------------------------------------------------------------------ helpers */
window.NP = { toast, reduceMotion, $, $$ };
export { toast, audio, reduceMotion, $, $$ };
