/* Halcyon Lab — shared site behaviour: header, drawer, reveals, clock. */

export const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, min, max) => Math.min(max, Math.max(min, v));

export function initSite() {
  const header = document.querySelector('[data-header]');
  const onScroll = () => {
    if (header) header.classList.toggle('is-scrolled', window.scrollY > 8);
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  initDrawer();
  initReveal();
  initClocks();
}

function initDrawer() {
  const drawer = document.querySelector('[data-drawer]');
  const openBtn = document.querySelector('[data-menu-btn]');
  if (!drawer || !openBtn) return;

  const closeBtn = drawer.querySelector('[data-drawer-close]');
  let lastFocus = null;

  const focusables = () =>
    Array.from(
      drawer.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
    ).filter((el) => el.offsetParent !== null);

  function open() {
    lastFocus = document.activeElement;
    drawer.hidden = false;
    drawer.classList.add('open');
    openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('no-scroll');
    const focusTarget = () => {
      if (!drawer.classList.contains('open')) return;
      const closeBtnEl = drawer.querySelector('[data-drawer-close]');
      const target = closeBtnEl || focusables()[0];
      if (target) {
        try { target.focus({ preventScroll: true }); } catch (err) { target.focus(); }
      }
    };
    requestAnimationFrame(() => requestAnimationFrame(focusTarget));
    [80, 220, 420].forEach((delay) => setTimeout(focusTarget, delay));
  }

  function close(returnFocus = true) {
    if (!drawer.classList.contains('open')) return;
    drawer.classList.remove('open');
    openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('no-scroll');
    const finish = () => {
      if (!drawer.classList.contains('open')) drawer.hidden = true;
    };
    if (reduceMotion) finish();
    else setTimeout(finish, 430);
    if (returnFocus && lastFocus) lastFocus.focus();
  }

  openBtn.addEventListener('click', () => {
    if (drawer.classList.contains('open')) close();
    else open();
  });
  if (closeBtn) closeBtn.addEventListener('click', () => close());

  drawer.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => close(false));
  });

  document.addEventListener('keydown', (e) => {
    if (!drawer.classList.contains('open')) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key !== 'Tab') return;
    const items = focusables();
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });

  const mq = window.matchMedia('(min-width: 961px)');
  const onDesktop = (e) => { if (e.matches) close(false); };
  if (mq.addEventListener) mq.addEventListener('change', onDesktop);
}

function initReveal() {
  const nodes = document.querySelectorAll('[data-reveal]');
  if (!nodes.length) return;
  if (reduceMotion || !('IntersectionObserver' in window)) {
    nodes.forEach((n) => n.classList.add('in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  nodes.forEach((n) => io.observe(n));
}

function initClocks() {
  const els = document.querySelectorAll('[data-clock]');
  if (!els.length) return;
  const tick = () => {
    const now = new Date();
    const time = new Intl.DateTimeFormat('en-GB', {
      timeZone: 'Europe/Amsterdam',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(now);
    els.forEach((el) => { el.textContent = time + ' CET'; });
  };
  tick();
  setInterval(tick, 30000);
}

/* Reusable: run a function only while an element is near the viewport. */
export function whenVisible(el, cb, rootMargin = '120px') {
  if (!('IntersectionObserver' in window)) { cb(true); return () => {}; }
  let active = false;
  const io = new IntersectionObserver(
    (entries) => {
      const next = entries[0].isIntersecting;
      if (next !== active) {
        active = next;
        cb(active);
      }
    },
    { rootMargin }
  );
  io.observe(el);
  return () => io.disconnect();
}
