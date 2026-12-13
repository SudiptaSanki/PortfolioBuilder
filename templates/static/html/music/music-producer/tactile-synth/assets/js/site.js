/* Tactile Synth — shared shell: navigation drawer, toasts, reveals, type fit. */

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
export const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a, b, t) => a + (b - a) * t;
export const easeOut = (t) => 1 - Math.pow(1 - t, 3);
export const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const prefersFine = () => window.matchMedia('(hover: hover) and (pointer: fine)').matches;

/* ---------- drawer ---------- */

export function initDrawer() {
  const drawer = $('[data-drawer]');
  if (!drawer) return;
  const opener = $('[data-menu-open]');
  const closer = $('[data-menu-close]');
  let lastFocus = null;

  const open = () => {
    lastFocus = document.activeElement;
    drawer.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    if (opener) opener.setAttribute('aria-expanded', 'true');
    document.body.dataset.locked = 'true';
    (closer || drawer.querySelector('a, button'))?.focus({ preventScroll: true });
  };
  const close = (restore = true) => {
    if (drawer.dataset.open !== 'true') return;
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    if (opener) opener.setAttribute('aria-expanded', 'false');
    delete document.body.dataset.locked;
    if (restore && lastFocus) lastFocus.focus({ preventScroll: true });
  };

  opener?.addEventListener('click', open);
  closer?.addEventListener('click', () => close());
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => close(false)));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') close();
    if (e.key === 'Tab' && drawer.dataset.open === 'true') {
      const items = [...drawer.querySelectorAll('a, button, [tabindex]:not([tabindex="-1"])')]
        .filter((el) => el.offsetParent !== null);
      if (!items.length) return;
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', () => { if (window.innerWidth > 899) close(false); });
  window.__closeDrawer = close;
}

/* ---------- toasts ---------- */

let toastZone = null;
export function toast({ title, msg = '', tone = 'dark', ms = 4600 }) {
  if (!toastZone) {
    toastZone = document.createElement('div');
    toastZone.className = 'toast-zone';
    toastZone.setAttribute('role', 'status');
    toastZone.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastZone);
  }
  const el = document.createElement('div');
  el.className = 'toast' + (tone === 'lime' ? ' toast--lime' : '');
  el.innerHTML = `
    <span class="t-mark" aria-hidden="true">
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 14v-4M8 17V7M12 20V4M16 17V7M20 14v-4" stroke-linecap="round"/></svg>
    </span>
    <div><b></b><span></span></div>
    <button class="t-x" type="button" aria-label="Dismiss notification">
      <svg viewBox="0 0 12 12"><path d="M2 2l8 8M10 2l-8 8"/></svg>
    </button>`;
  el.querySelector('b').textContent = title;
  const span = el.querySelector('div > span');
  if (msg) span.textContent = msg; else span.remove();
  const kill = () => {
    el.dataset.out = 'true';
    setTimeout(() => el.remove(), 360);
  };
  el.querySelector('.t-x').addEventListener('click', kill);
  toastZone.appendChild(el);
  while (toastZone.children.length > 3) toastZone.firstElementChild.remove();
  requestAnimationFrame(() => { el.dataset.in = 'true'; });
  if (ms) setTimeout(kill, ms);
  return el;
}

/* ---------- scroll reveals ---------- */

export function initReveals() {
  const items = $$('.rv');
  if (!items.length) return;
  if (reduceMotion() || !('IntersectionObserver' in window)) {
    items.forEach((el) => el.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((el) => io.observe(el));
}

/* ---------- oversized display type that fills its band exactly ---------- */

export function fitDisplayType() {
  $$('[data-fit]').forEach((el) => {
    const box = el.parentElement;
    const avail = box.clientWidth - parseFloat(getComputedStyle(box).paddingLeft) - parseFloat(getComputedStyle(box).paddingRight);
    if (avail <= 0) return;
    // measure the text itself at a neutral size, then scale once
    el.style.width = 'max-content';
    el.style.fontSize = '100px';
    const w = el.getBoundingClientRect().width;
    el.style.width = '';
    if (!w) return;
    const cap = window.innerHeight * 0.3;
    const size = Math.min(avail / w * 100, cap);
    el.style.fontSize = size.toFixed(2) + 'px';
  });
}

/* ---------- generic progress reader ---------- */

export function scrollProgress(el, offset = 0) {
  const r = el.getBoundingClientRect();
  const vh = window.innerHeight;
  const total = r.height - vh + offset;
  if (total <= 0) return clamp((vh - r.top) / vh);
  return clamp((-r.top + offset) / total);
}

/* ---------- boot ---------- */

export function boot() {
  initDrawer();
  initReveals();
  fitDisplayType();
  let t;
  window.addEventListener('resize', () => { clearTimeout(t); t = setTimeout(fitDisplayType, 160); });
  document.addEventListener('visibilitychange', () => { if (!document.hidden) fitDisplayType(); });
  $$('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
  if (document.fonts?.ready) document.fonts.ready.then(fitDisplayType);
  document.documentElement.dataset.ready = 'true';
}
