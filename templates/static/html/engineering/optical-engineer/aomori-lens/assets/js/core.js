/* ==========================================================================
   Aomori Lens — shared behaviour: bar, index menu, clock, reveals, toasts
   ========================================================================== */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

/* ---------- clock (workshop time in Aomori) ---------- */

export function startClock() {
  const node = $('[data-clock]');
  if (!node) return;
  const fmt = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Tokyo', hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit'
  });
  const tick = () => { node.textContent = fmt.format(new Date()); };
  tick();
  setInterval(tick, 1000);
}

/* ---------- full index menu ---------- */

export function initMenu() {
  const menu = $('[data-menu]');
  const openBtn = $('[data-menu-open]');
  const closeBtn = $('[data-menu-close]');
  if (!menu || !openBtn) return;
  let lastFocus = null;

  const focusables = () => $$('a[href], button:not([disabled])', menu).filter((el) => el.offsetParent !== null);

  function onKey(e) {
    if (e.key === 'Escape') { close(); return; }
    if (e.key !== 'Tab') return;
    const items = focusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }

  function open() {
    lastFocus = document.activeElement;
    menu.hidden = false;
    document.body.classList.add('is-locked');
    requestAnimationFrame(() => menu.classList.add('is-open'));
    openBtn.setAttribute('aria-expanded', 'true');
    (closeBtn || focusables()[0]).focus();
    document.addEventListener('keydown', onKey);
  }

  function close() {
    menu.classList.remove('is-open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    document.removeEventListener('keydown', onKey);
    const done = () => { menu.hidden = true; menu.removeEventListener('transitionend', done); };
    menu.addEventListener('transitionend', done);
    setTimeout(() => { if (!menu.classList.contains('is-open')) menu.hidden = true; }, 420);
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  openBtn.addEventListener('click', open);
  if (closeBtn) closeBtn.addEventListener('click', close);
  menu.addEventListener('click', (e) => {
    if (e.target === menu) close();
    const a = e.target.closest('a');
    if (a && a.getAttribute('href') && !a.getAttribute('href').startsWith('http')) close();
  });
}

/* ---------- toasts ---------- */

let toastHost = null;

export function toast({ title = 'Reading', msg = '', tone = '', dur = 4600 } = {}) {
  if (!toastHost) {
    toastHost = document.createElement('div');
    toastHost.className = 'toasts';
    toastHost.setAttribute('role', 'status');
    toastHost.setAttribute('aria-live', 'polite');
    document.body.appendChild(toastHost);
  }
  const el = document.createElement('div');
  el.className = 'toast' + (tone ? ' toast--' + tone : '');
  const t = document.createElement('div');
  t.className = 'toast__t';
  t.textContent = title;
  const m = document.createElement('div');
  m.className = 'toast__m';
  m.textContent = msg;
  const x = document.createElement('button');
  x.className = 'toast__x';
  x.type = 'button';
  x.setAttribute('aria-label', 'Dismiss notification');
  x.textContent = '\u00d7';
  el.append(t, x, m);
  toastHost.appendChild(el);

  let gone = false;
  const remove = () => {
    if (gone) return;
    gone = true;
    el.classList.add('is-out');
    setTimeout(() => el.remove(), 320);
  };
  x.addEventListener('click', remove);
  setTimeout(remove, dur);
  return el;
}

/* ---------- reveals ---------- */

export function initReveal() {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) { items.forEach((i) => i.classList.add('is-in')); return; }
  const io = new IntersectionObserver((entries) => {
    for (const en of entries) {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((i) => io.observe(i));
}

/* ---------- eyebrow counters (used by gallery counts) ---------- */

export const reduced = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export function boot() {
  startClock();
  initMenu();
  initReveal();
  const y = $('[data-year]');
  if (y) y.textContent = String(new Date().getFullYear());
}
