/* Kestrel Press: menu drawer, proof-ink switch and the press stamp.
   Shared by all four pages. Every lookup is guarded so a page without the
   element still runs clean. */

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

/* ------------------------------------------------------------------ menu -- */
const navToggle = document.querySelector('.nav-toggle');
const drawer = document.getElementById('drawer');
const backdrop = document.querySelector('.drawer-backdrop');
const closeButtons = document.querySelectorAll('[data-drawer-close]');
let lastFocus = null;

function drawerIsOpen() {
  return drawer ? drawer.classList.contains('is-open') : false;
}

function openDrawer() {
  if (!drawer || !navToggle) return;
  lastFocus = document.activeElement;
  drawer.classList.add('is-open');
  drawer.setAttribute('aria-hidden', 'false');
  if (backdrop) backdrop.classList.add('is-open');
  navToggle.setAttribute('aria-expanded', 'true');
  navToggle.setAttribute('aria-label', 'Close menu');
  document.body.classList.add('is-locked');
  requestAnimationFrame(() => {
    const first = drawer.querySelector('nav a') || drawer.querySelector('a, button');
    if (first) first.focus();
  });
}

function closeDrawer(restoreFocus = true) {
  if (!drawer || !navToggle) return;
  drawer.classList.remove('is-open');
  drawer.setAttribute('aria-hidden', 'true');
  if (backdrop) backdrop.classList.remove('is-open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
  document.body.classList.remove('is-locked');
  if (restoreFocus && lastFocus && typeof lastFocus.focus === 'function') {
    lastFocus.focus();
  }
}

if (navToggle && drawer) {
  navToggle.addEventListener('click', () => {
    if (drawerIsOpen()) closeDrawer();
    else openDrawer();
  });

  closeButtons.forEach((btn) => btn.addEventListener('click', () => closeDrawer()));

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => closeDrawer(false));
  });

  document.addEventListener('keydown', (event) => {
    if (!drawerIsOpen()) return;
    if (event.key === 'Escape') {
      event.preventDefault();
      closeDrawer();
      return;
    }
    if (event.key !== 'Tab') return;
    const focusable = Array.from(
      drawer.querySelectorAll('a[href], button:not([disabled])')
    ).filter((el) => el.offsetParent !== null);
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 960 && drawerIsOpen()) closeDrawer(false);
  });
}

/* ------------------------------------------------------------- proof ink -- */
document.querySelectorAll('[data-ink-target]').forEach((group) => {
  const stage = document.querySelector(group.dataset.inkTarget);
  if (!stage) return;
  const buttons = Array.from(group.querySelectorAll('[data-ink-set]'));

  function setInk(value) {
    stage.dataset.ink = value;
    buttons.forEach((button) => {
      button.setAttribute('aria-pressed', String(button.dataset.inkSet === value));
    });
    stage.dispatchEvent(new CustomEvent('proofink', { detail: { ink: value } }));
  }

  group.addEventListener('click', (event) => {
    const button = event.target.closest('[data-ink-set]');
    if (!button || !group.contains(button)) return;
    setInk(button.dataset.inkSet);
  });

  group.addEventListener('keydown', (event) => {
    const direction = event.key === 'ArrowRight' ? 1 : event.key === 'ArrowLeft' ? -1 : 0;
    if (!direction) return;
    event.preventDefault();
    const active = document.activeElement;
    const index = buttons.indexOf(active);
    if (index === -1) return;
    const next = buttons[(index + direction + buttons.length) % buttons.length];
    next.focus();
    setInk(next.dataset.inkSet);
  });
});

/* ----------------------------------------------------------- press stamp -- */
const pullButton = document.querySelector('[data-pull-proof]');
const stamp = document.querySelector('[data-proof-stamp]');
let proofNumber = 138;

if (pullButton && stamp) {
  const stampNo = stamp.querySelector('[data-stamp-no]');
  const stampMeta = stamp.querySelector('[data-stamp-meta]');
  const today = new Intl.DateTimeFormat('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  pullButton.addEventListener('click', () => {
    proofNumber += 1;
    const serial = String(proofNumber).padStart(4, '0');
    if (stampNo) stampNo.textContent = `Proof ${serial}`;
    if (stampMeta) stampMeta.textContent = `Kestrel Press · ${today}`;
    stamp.hidden = false;
    stamp.classList.remove('is-stamped');
    pullButton.classList.add('is-pressed');
    window.setTimeout(() => pullButton.classList.remove('is-pressed'), 130);

    if (!reduceMotion.matches) {
      /* force a reflow so a second pull restamps instead of sitting still */
      void stamp.offsetWidth;
      requestAnimationFrame(() => stamp.classList.add('is-stamped'));
    } else {
      stamp.classList.add('is-stamped');
    }
  });
}
