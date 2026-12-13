/* Kuroda Robotics — shared site behaviour: header, drawer, reveal, tooltip, popover */

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const REDUCED = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- header ---------- */
const header = $('[data-header]');
if (header) {
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('is-stuck', y > 24);
    header.dataset.veil = y > lastY && y > 160 ? 'hidden' : 'shown';
    lastY = y;
  };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

/* ---------- drawer ---------- */
const drawer = $('[data-drawer]');
const openBtn = $('[data-menu-open]');
const closeBtn = $('[data-menu-close]');
let lastFocus = null;

const focusables = (root) =>
  $$('a[href], button:not([disabled]), input:not([disabled]), select, textarea, [tabindex]:not([tabindex="-1"])', root)
    .filter((el) => el.offsetParent !== null || getComputedStyle(el).position === 'fixed');

function setDrawer(open) {
  if (!drawer || !openBtn) return;
  drawer.dataset.open = String(open);
  drawer.setAttribute('aria-hidden', String(!open));
  openBtn.setAttribute('aria-expanded', String(open));
  document.body.classList.toggle('is-locked', open);
  if (open) {
    lastFocus = document.activeElement;
    const first = focusables(drawer)[0];
    if (first) setTimeout(() => first.focus(), 120);
  } else if (lastFocus) {
    lastFocus.focus();
  }
}

openBtn?.addEventListener('click', () => setDrawer(true));
closeBtn?.addEventListener('click', () => setDrawer(false));
$$('.drawer a').forEach((a) => a.addEventListener('click', () => setDrawer(false)));

document.addEventListener('keydown', (e) => {
  if (!drawer || drawer.dataset.open !== 'true') return;
  if (e.key === 'Escape') { e.preventDefault(); setDrawer(false); return; }
  if (e.key === 'Tab') {
    const items = focusables(drawer);
    if (!items.length) return;
    const first = items[0];
    const last = items[items.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  }
});

/* close drawer if the viewport grows past the mobile breakpoint */
window.addEventListener('resize', () => {
  if (window.innerWidth > 860 && drawer?.dataset.open === 'true') setDrawer(false);
});

/* ---------- reveal on scroll (fails open) ---------- */
const revealEls = $$('.reveal');
if (revealEls.length) {
  if (REDUCED || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
    );
    revealEls.forEach((el) => io.observe(el));
    /* fail open: nothing stays hidden */
    setTimeout(() => revealEls.forEach((el) => el.classList.add('is-in')), 2800);
  }
}

/* ---------- tooltip ---------- */
const tip = document.createElement('div');
tip.className = 'kd-tip';
tip.setAttribute('role', 'tooltip');
tip.id = 'kd-tip';
tip.dataset.show = 'false';
document.body.appendChild(tip);

let tipTarget = null;

function showTip(el) {
  const text = el.getAttribute('data-tip');
  if (!text) return;
  tipTarget = el;
  tip.textContent = text;
  tip.dataset.show = 'true';
  positionTip(el);
}

function positionTip(el) {
  const pad = 10;
  const r = el.getBoundingClientRect();
  const tr = tip.getBoundingClientRect();
  let x = r.left + r.width / 2 - tr.width / 2;
  x = Math.max(pad, Math.min(x, window.innerWidth - tr.width - pad));
  let y = r.top - tr.height - 10;
  let side = 'above';
  if (y < pad) { y = r.bottom + 10; side = 'below'; }
  tip.dataset.side = side;
  tip.style.left = `${Math.round(x)}px`;
  tip.style.top = `${Math.round(y)}px`;
}

function hideTip() {
  tipTarget = null;
  tip.dataset.show = 'false';
}

document.addEventListener('pointerover', (e) => {
  const el = e.target.closest?.('[data-tip]');
  if (el && el !== tipTarget) showTip(el);
});
document.addEventListener('pointerout', (e) => {
  const el = e.target.closest?.('[data-tip]');
  if (el && !el.contains(e.relatedTarget)) hideTip();
});
document.addEventListener('focusin', (e) => {
  const el = e.target.closest?.('[data-tip]');
  if (el) showTip(el);
});
document.addEventListener('focusout', (e) => {
  if (e.target.closest?.('[data-tip]')) hideTip();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && tipTarget) hideTip();
});
window.addEventListener('scroll', () => { if (tipTarget) hideTip(); }, { passive: true });
window.addEventListener('resize', () => { if (tipTarget) hideTip(); });

/* ---------- popover ---------- */
const pops = $$('[data-pop]');

function closePops(except) {
  pops.forEach((p) => {
    if (p === except) return;
    p.dataset.open = 'false';
    p.setAttribute('aria-hidden', 'true');
    const btn = $(`[data-pop-btn="${p.id}"]`);
    if (btn) btn.setAttribute('aria-expanded', 'false');
  });
}

pops.forEach((p) => {
  p.setAttribute('aria-hidden', p.dataset.open === 'true' ? 'false' : 'true');
});

$$('[data-pop-btn]').forEach((btn) => {
  btn.setAttribute('aria-haspopup', 'dialog');
  btn.setAttribute('aria-expanded', 'false');
  btn.addEventListener('click', (e) => {
    e.stopPropagation();
    const panel = document.getElementById(btn.dataset.popBtn);
    if (!panel) return;
    const open = panel.dataset.open !== 'true';
    closePops(panel);
    panel.dataset.open = String(open);
    panel.setAttribute('aria-hidden', String(!open));
    btn.setAttribute('aria-expanded', String(open));
    if (open) {
      positionPop(panel, btn);
      const focusTarget = panel.querySelector('a, button, [tabindex]');
      if (focusTarget) setTimeout(() => focusTarget.focus(), 60);
    }
  });
});

function positionPop(panel, btn) {
  const pad = 14;
  const r = btn.getBoundingClientRect();
  const pr = panel.getBoundingClientRect();
  let x = r.left + r.width / 2 - pr.width / 2;
  x = Math.max(pad, Math.min(x, window.innerWidth - pr.width - pad));
  let y = r.bottom + 10;
  if (y + pr.height > window.innerHeight - pad) y = Math.max(pad, r.top - pr.height - 10);
  panel.style.left = `${Math.round(x)}px`;
  panel.style.top = `${Math.round(y)}px`;
}

document.addEventListener('click', (e) => {
  if (!e.target.closest?.('.pop') && !e.target.closest?.('[data-pop-btn]')) closePops();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closePops();
});

/* ---------- current year ---------- */
$$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

/* ---------- smooth in-page anchors (respect reduced motion) ---------- */
$$('a[href^="#"]').forEach((a) => {
  a.addEventListener('click', (e) => {
    const id = a.getAttribute('href');
    if (!id || id === '#') return;
    const target = document.querySelector(id);
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
  });
});

export { $, $$, REDUCED };
