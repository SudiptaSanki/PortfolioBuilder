// Bramwell Archive — shared behaviour.

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* header */

const head = $('.site-head');
const onScroll = () => {
  if (head) head.classList.toggle('is-stuck', (window.scrollY || 0) > 16);
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

/* reveal */

const revealEls = $$('.reveal, .line-mask');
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

/* overlay menu */

const menu = $('#overlayMenu');
const menuBtn = $('.menu-btn');
let lastFocus = null;

function openMenu() {
  if (!menu) return;
  lastFocus = document.activeElement;
  document.body.classList.add('menu-open', 'is-locked');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
  const first = $('.overlay-link', menu);
  if (first) setTimeout(() => first.focus({ preventScroll: true }), 260);
}

function closeMenu() {
  if (!menu) return;
  document.body.classList.remove('menu-open', 'is-locked');
  if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
}

if (menu && menuBtn) {
  menuBtn.addEventListener('click', () => {
    if (document.body.classList.contains('menu-open')) closeMenu();
    else openMenu();
  });
  document.addEventListener('keydown', (e) => {
    if (!document.body.classList.contains('menu-open')) return;
    if (e.key === 'Escape') return closeMenu();
    if (e.key !== 'Tab') return;
    const focusables = [menuBtn].concat($$('a[href], button', menu).filter((el) => el.offsetParent !== null));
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
}

/* live clock, fixed to GMT so it does not use the visitor's zone */

const clockEl = $('#overlayClock');
function paintClock() {
  if (!clockEl) return;
  const d = new Date();
  const hh = String(d.getUTCHours()).padStart(2, '0');
  const mm = String(d.getUTCMinutes()).padStart(2, '0');
  const ss = String(d.getUTCSeconds()).padStart(2, '0');
  clockEl.innerHTML = `${hh}:${mm}<span>${ss}</span><small>Greenwich Mean Time</small>`;
}
paintClock();
setInterval(paintClock, 1000);

/* marquee duplication */

$$('.hero-marquee').forEach((el) => {
  const text = el.textContent.trim();
  el.innerHTML = `<span>${text} ${text}</span>`;
});

/* year */

$$('[data-year]').forEach((el) => (el.textContent = String(new Date().getFullYear())));

/* generic lightbox */

const lb = $('#lightbox');
const lbState = { items: [], i: 0 };
let lbLastFocus = null;

function paintLightbox() {
  if (!lb) return;
  const item = lbState.items[lbState.i];
  if (!item) return;
  const art = $('#lbArt');
  if (art) art.className = `art ${item.art}`;
  const set = (sel, text) => {
    const el = $(sel);
    if (el) el.textContent = text;
  };
  set('#lbKind', `${item.kind} · ${item.year}`);
  set('#lbTitle', item.title);
  set('#lbDesc', item.desc);
  set('#lbPlace', item.place);
  set('#lbCount', `${String(lbState.i + 1).padStart(2, '0')} / ${String(lbState.items.length).padStart(2, '0')}`);
  set('#lbIndex', String(lbState.i + 1).padStart(2, '0'));
}

function openLightbox(items, i) {
  if (!lb) return;
  lbState.items = items;
  lbState.i = (i + items.length) % items.length;
  lbLastFocus = document.activeElement;
  paintLightbox();
  lb.classList.add('is-open');
  lb.setAttribute('aria-hidden', 'false');
  document.body.classList.add('is-locked');
  const close = $('.lb-close', lb);
  if (close) setTimeout(() => close.focus({ preventScroll: true }), 60);
}

function closeLightbox() {
  if (!lb) return;
  lb.classList.remove('is-open');
  lb.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('is-locked');
  if (lbLastFocus && lbLastFocus.focus) lbLastFocus.focus({ preventScroll: true });
}

function stepLightbox(dir) {
  if (!lbState.items.length) return;
  lbState.i = (lbState.i + dir + lbState.items.length) % lbState.items.length;
  paintLightbox();
}

if (lb) {
  lb.addEventListener('click', (e) => {
    if (e.target === lb || e.target.closest('.lb-close')) closeLightbox();
  });
  $('#lbPrev') && $('#lbPrev').addEventListener('click', () => stepLightbox(-1));
  $('#lbNext') && $('#lbNext').addEventListener('click', () => stepLightbox(1));
  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') stepLightbox(-1);
    if (e.key === 'ArrowRight') stepLightbox(1);
  });
}

window.AT = { $, $$, reduceMotion, openLightbox, closeLightbox, stepLightbox, get lightboxIndex() { return lbState.i; } };
