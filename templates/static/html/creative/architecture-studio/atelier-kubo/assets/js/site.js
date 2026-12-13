/* Atelier Kubo — site chrome: mega menu, mobile drawer, scroll reveals. */

import { PROJECTS, plateSVG } from './projects.js';

const megaPlate = document.querySelector('[data-mega-plate]');
if (megaPlate) {
  const featured = PROJECTS.find((p) => p.id === 'kogane-library') || PROJECTS[0];
  megaPlate.innerHTML = plateSVG(featured, 0, { frame: false });
}

const head = document.querySelector('.site-head');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header border on scroll */
if (head) {
  const onScroll = () => head.classList.toggle('is-scrolled', window.scrollY > 8);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- hover-expanded mega menu ---------- */
const megaEntry = document.querySelector('[data-mega-entry]');
if (megaEntry) {
  const trigger = megaEntry.querySelector('.nav-trigger');
  const panel = document.getElementById('megaMenu');
  const closeTimer = { id: 0 };
  let open = false;

  // split link text into words for the staggered reveal
  const words = [];
  panel.querySelectorAll('[data-split]').forEach((el) => {
    const parts = el.textContent.trim().split(/\s+/);
    el.textContent = '';
    parts.forEach((word, i) => {
      const outer = document.createElement('span');
      outer.className = 'mw';
      const inner = document.createElement('span');
      inner.className = 'mwi';
      inner.textContent = word;
      inner.style.setProperty('--i', String(i));
      outer.append(inner);
      el.append(outer, i < parts.length - 1 ? document.createTextNode(' ') : '');
    });
    words.push(el);
  });
  const maxWords = Math.max(1, ...words.map((el) => el.querySelectorAll('.mwi').length));

  const paint = () => {
    panel.querySelectorAll('.mwi').forEach((w) => {
      const i = Number(w.style.getPropertyValue('--i')) || 0;
      // reverse stagger: the last word of each line lands first
      w.style.transitionDelay = `${(maxWords - 1 - i) * 42}ms`;
    });
  };

  const setOpen = (next) => {
    if (open === next) return;
    open = next;
    trigger.setAttribute('aria-expanded', String(next));
    panel.classList.toggle('is-open', next);
    megaEntry.classList.toggle('is-open', next);
    if (next) {
      paint();
      panel.removeAttribute('inert');
    } else {
      panel.querySelectorAll('.mwi').forEach((w) => { w.style.transitionDelay = '0ms'; });
    }
  };

  const cancel = () => { clearTimeout(closeTimer.id); };
  const queueClose = () => {
    cancel();
    closeTimer.id = window.setTimeout(() => setOpen(false), 170);
  };

  trigger.addEventListener('click', () => {
    cancel();
    setOpen(!open);
  });
  [megaEntry, panel].forEach((el) => {
    el.addEventListener('mouseenter', () => { cancel(); setOpen(true); });
    el.addEventListener('mouseleave', queueClose);
  });
  panel.addEventListener('focusout', (e) => {
    if (!panel.contains(e.relatedTarget) && !megaEntry.contains(e.relatedTarget)) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && open) {
      setOpen(false);
      trigger.focus();
    }
  });
  document.addEventListener('pointerdown', (e) => {
    if (open && !panel.contains(e.target) && !megaEntry.contains(e.target)) setOpen(false);
  });
}

/* ---------- mobile drawer ---------- */
const burger = document.querySelector('[data-nav-open]');
const drawer = document.getElementById('navPanel');
const scrim = document.querySelector('[data-nav-close]');
if (burger && drawer) {
  const closeBtn = drawer.querySelector('.nav-close');
  let lastFocus = null;

  const setDrawer = (next) => {
    drawer.classList.toggle('is-open', next);
    drawer.setAttribute('aria-hidden', String(!next));
    burger.setAttribute('aria-expanded', String(next));
    document.body.classList.toggle('is-locked', next);
    if (next) {
      lastFocus = document.activeElement;
      (closeBtn || drawer).focus({ preventScroll: true });
    } else if (lastFocus) {
      lastFocus.focus({ preventScroll: true });
    }
  };

  burger.addEventListener('click', () => setDrawer(!drawer.classList.contains('is-open')));
  drawer.querySelectorAll('[data-nav-close]').forEach((el) => {
    el.addEventListener('click', () => setDrawer(false));
  });
  drawer.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('is-open')) setDrawer(false);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 900 && drawer.classList.contains('is-open')) setDrawer(false);
  }, { passive: true });
}

/* ---------- scroll reveals ----------
   Runs after the page scripts have built their lists, so a card added later
   still gets observed. */
export function initReveals() {
  const revealables = document.querySelectorAll('[data-reveal]:not(.is-in)');
  if (!revealables.length) return;
  if (reduce || !('IntersectionObserver' in window)) {
    revealables.forEach((el) => el.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    },
    { rootMargin: '0px 0px -12% 0px', threshold: 0.08 }
  );
  revealables.forEach((el) => io.observe(el));
}

if (document.readyState === 'complete') {
  requestAnimationFrame(initReveals);
} else {
  window.addEventListener('load', () => requestAnimationFrame(initReveals), { once: true });
}

/* footer year */
document.querySelectorAll('[data-year]').forEach((el) => {
  el.textContent = String(new Date().getFullYear());
});
