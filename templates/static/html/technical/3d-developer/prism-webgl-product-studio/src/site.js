// Solstice Interactive — shared behaviour.

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header + progress */

const head = $('.site-head');
const bar = $('.progress-bar');

const onScroll = () => {
  const y = window.scrollY || 0;
  if (head) head.classList.toggle('is-stuck', y > 16);
  if (bar) {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
  }
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* reveal */

const revealEls = $$('.reveal, .rise');
if ('IntersectionObserver' in window && !reduceMotion) {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -5% 0px' }
  );
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('is-in'));
}

/* drawer */

const drawer = $('#drawer');
const burger = $('.burger');
let lastFocus = null;

function openDrawer() {
  if (!drawer) return;
  lastFocus = document.activeElement;
  document.body.classList.add('drawer-open', 'is-locked');
  drawer.setAttribute('aria-hidden', 'false');
  if (burger) burger.setAttribute('aria-expanded', 'true');
  const first = $('.drawer-nav a', drawer);
  if (first) setTimeout(() => first.focus({ preventScroll: true }), 220);
}

function closeDrawer() {
  if (!drawer) return;
  document.body.classList.remove('drawer-open', 'is-locked');
  drawer.setAttribute('aria-hidden', 'true');
  if (burger) burger.setAttribute('aria-expanded', 'false');
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

if (drawer) {
  burger && burger.addEventListener('click', () => {
    if (document.body.classList.contains('drawer-open')) closeDrawer();
    else openDrawer();
  });
  drawer.addEventListener('click', (e) => {
    if (e.target.closest('[data-close-drawer]')) closeDrawer();
  });
  document.addEventListener('keydown', (e) => {
    if (!document.body.classList.contains('drawer-open')) return;
    if (e.key === 'Escape') return closeDrawer();
    if (e.key !== 'Tab') return;
    const focusables = $$('a[href], button', drawer).filter((el) => el.offsetParent !== null);
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  });
  // close on resize to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 860 && document.body.classList.contains('drawer-open')) closeDrawer();
  });
}

/* year */

$$('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));

window.SOL = { $, $$, reduceMotion, openDrawer, closeDrawer };
