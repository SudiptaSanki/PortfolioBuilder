/* Kaze Sound Lab — shared shell, section rail, toasts, audio engine */
export const $ = (s, r = document) => r.querySelector(s);
export const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
export const on = (el, ev, fn, opt) => el && el.addEventListener(ev, fn, opt);

export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const fmt = (n, d = 0) => Number(n).toLocaleString('en-US', { minimumFractionDigits: d, maximumFractionDigits: d });
export const yen = (n) => '¥' + fmt(n);
export const prefersReduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function rafThrottle(fn) {
  let queued = false, lastArgs = null;
  return function (...args) {
    lastArgs = args;
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; fn.apply(this, lastArgs); });
  };
}

/* ---------------------------------------------------------------- toasts */
let toastHost = null;
export function toast({ code = 'SYSTEM', title = '', body = '', kind = 'info', ms = 4200 } = {}) {
  if (!toastHost) {
    toastHost = document.createElement('div');
    toastHost.className = 'toasts';
    toastHost.setAttribute('aria-live', 'polite');
    toastHost.setAttribute('aria-atomic', 'false');
    document.body.appendChild(toastHost);
  }
  while (toastHost.children.length >= 3) toastHost.firstElementChild.remove();
  const el = document.createElement('div');
  el.className = 'toast';
  el.dataset.kind = kind;
  el.innerHTML = `
    <div class="t-top"><span class="t-code">${code}</span><span class="t-title">${title}</span></div>
    <p class="t-body">${body}</p>
    <button class="t-x" type="button" aria-label="Dismiss notification">
      <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9" stroke="currentColor" stroke-width="1.3"/></svg>
    </button>`;
  const kill = () => { el.classList.add('out'); setTimeout(() => el.remove(), 320); };
  el.querySelector('.t-x').addEventListener('click', kill);
  toastHost.appendChild(el);
  if (ms > 0) setTimeout(kill, ms);
  return el;
}

/* ---------------------------------------------------------------- dialogs */
export function openDialog(d) {
  if (!d) return;
  if (typeof d.showModal === 'function') { if (!d.open) d.showModal(); }
  else { d.setAttribute('open', ''); document.body.dataset.modal = 'open'; }
  d.dataset.open = 'true';
}
export function closeDialog(d) {
  if (!d) return;
  if (typeof d.close === 'function' && d.open) d.close();
  else { d.removeAttribute('open'); delete document.body.dataset.modal; }
  d.dataset.open = 'false';
}
export function wireDialog(d) {
  if (!d) return;
  d.addEventListener('click', (e) => { if (e.target === d) closeDialog(d); });
  d.addEventListener('cancel', (e) => { e.preventDefault(); closeDialog(d); });
  $$('[data-dialog-close]', d).forEach((b) => b.addEventListener('click', () => closeDialog(d)));
}

/* ---------------------------------------------------------------- shell */
export function initShell() {
  /* drawer */
  const drawer = $('#drawer');
  const openBtn = $('[data-menu-open]');
  const closeBtn = $('[data-menu-close]');
  const setDrawer = (open) => {
    if (!drawer) return;
    drawer.dataset.open = open ? 'true' : 'false';
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) document.body.dataset.nav = 'open';
    else delete document.body.dataset.nav;
    if (openBtn) openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
  };
  on(openBtn, 'click', () => { setDrawer(true); closeBtn && closeBtn.focus(); });
  on(closeBtn, 'click', () => { setDrawer(false); openBtn && openBtn.focus(); });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Escape') return;
    if (drawer && drawer.dataset.open === 'true') { setDrawer(false); openBtn && openBtn.focus(); }
  });
  $$('#drawer a[href]').forEach((a) => on(a, 'click', () => setDrawer(false)));

  /* vertical stepper index */
  const sections = $$('[data-step]').filter((s) => s.id);
  if (sections.length) {
    const nav = document.createElement('nav');
    nav.className = 'rail';
    nav.setAttribute('aria-label', 'Page section index');
    const ol = document.createElement('ol');
    sections.forEach((sec, i) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = '#' + sec.id;
      a.dataset.rail = String(i);
      a.innerHTML = `<span class="r-t">${sec.dataset.stepTitle || 'Section'}</span><span class="r-num">${String(i + 1).padStart(2, '0')}</span>`;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        sec.scrollIntoView({ behavior: prefersReduced() ? 'auto' : 'smooth', block: 'start' });
        history.replaceState(null, '', '#' + sec.id);
      });
      li.appendChild(a);
      ol.appendChild(li);
    });
    nav.innerHTML = '<span class="rail-line"></span><span class="rail-fill"></span>';
    nav.appendChild(ol);
    document.body.appendChild(nav);
    const fill = nav.querySelector('.rail-fill');
    const links = Array.from(nav.querySelectorAll('a'));
    const update = () => {
      const probe = window.scrollY + window.innerHeight * 0.42;
      let idx = 0;
      sections.forEach((s, i) => { if (s.offsetTop <= probe) idx = i; });
      links.forEach((a, i) => {
        if (i === idx) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
      });
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const prog = max > 8 ? clamp(window.scrollY / max, 0, 1) : 0;
      fill.style.height = Math.round(prog * Math.max(0, nav.clientHeight - 12)) + 'px';
    };
    addEventListener('scroll', rafThrottle(update), { passive: true });
    addEventListener('resize', rafThrottle(update));
    update();
    setTimeout(update, 600);
  }

  /* scroll reveal */
  const targets = $$('[data-reveal]');
  if (targets.length) {
    if (!('IntersectionObserver' in window) || prefersReduced()) {
      targets.forEach((t) => t.classList.add('in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
        });
      }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
      targets.forEach((t) => io.observe(t));
    }
  }

  /* write the current year */
  $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });
}

/* ---------------------------------------------------------------- audio */
export class AudioLab {
  constructor({ freq = 220, type = 'sine', level = 0.055 } = {}) {
    this.freq = freq;
    this.type = type;
    this.level = level;
    this.on = false;
    this.ctx = null;
    this.suspendTimer = null;
  }
  build() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) throw new Error('Web Audio is not available in this browser.');
    this.ctx = new AC();
    const ctx = this.ctx;
    this.osc = ctx.createOscillator();
    this.osc.type = this.type;
    this.osc.frequency.value = this.freq;
    this.filter = ctx.createBiquadFilter();
    this.filter.type = 'lowpass';
    this.filter.frequency.value = 5200;
    this.filter.Q.value = 0.4;
    this.master = ctx.createGain();
    this.master.gain.value = 0;
    this.analyser = ctx.createAnalyser();
    this.analyser.fftSize = 2048;
    this.osc.connect(this.filter);
    this.filter.connect(this.master);
    this.master.connect(this.analyser);
    this.analyser.connect(ctx.destination);
    this.osc.start();
    this.buf = new Float32Array(this.analyser.fftSize);
  }
  async enable() {
    this.build();
    clearTimeout(this.suspendTimer);
    await this.ctx.resume();
    if (this.ctx.state !== 'running') throw new Error('Audio device unavailable');
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), t);
    this.master.gain.exponentialRampToValueAtTime(this.level, t + 0.35);
    this.on = true;
    return this.on;
  }
  disable() {
    if (!this.ctx) { this.on = false; return; }
    const t = this.ctx.currentTime;
    this.master.gain.cancelScheduledValues(t);
    this.master.gain.setValueAtTime(Math.max(0.0001, this.master.gain.value), t);
    this.master.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    this.on = false;
    clearTimeout(this.suspendTimer);
    this.suspendTimer = setTimeout(() => { if (!this.on && this.ctx) this.ctx.suspend().catch(() => {}); }, 500);
  }
  setFreq(v) {
    this.freq = v;
    if (this.osc) this.osc.frequency.setTargetAtTime(v, this.ctx.currentTime, 0.02);
  }
  setType(t) {
    this.type = t;
    if (this.osc) this.osc.type = t;
  }
  meter() {
    if (!this.analyser || !this.on) return { peak: 0, rms: 0 };
    this.analyser.getFloatTimeDomainData(this.buf);
    let peak = 0, sum = 0;
    for (let i = 0; i < this.buf.length; i++) {
      const v = Math.abs(this.buf[i]);
      if (v > peak) peak = v;
      sum += v * v;
    }
    return { peak, rms: Math.sqrt(sum / this.buf.length) };
  }
}

/* ---------------------------------------------------------------- canvas */
export function fitCanvas(canvas, heightCss) {
  const dpr = Math.min(2.5, window.devicePixelRatio || 1);
  const w = canvas.clientWidth || canvas.parentElement.clientWidth || 300;
  const h = heightCss || canvas.clientHeight || 150;
  canvas.width = Math.max(1, Math.round(w * dpr));
  canvas.height = Math.max(1, Math.round(h * dpr));
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}
