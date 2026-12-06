/* Mersi Spatial / shared behaviour: menu drawer, reveals, spec drawer. */
import { byId } from './data.js';
import { drawing } from './drawings.js';

export const $ = (sel, root = document) => root.querySelector(sel);
export const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
export const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const FOCUS = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function trapTab(e, root) {
  if (e.key !== 'Tab') return;
  const items = $$(FOCUS, root).filter((el) => el.offsetWidth > 0 || el.offsetHeight > 0);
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
}

/* ---------- mobile menu ---------- */
export function initMenu() {
  const drawer = $('[data-drawer]');
  const opener = $('[data-drawer-open]');
  if (!drawer || !opener) return;
  const panel = $('.drawer__panel', drawer);
  const closers = $$('[data-drawer-close]', drawer);
  let lastFocus = null;

  const open = () => {
    lastFocus = document.activeElement;
    drawer.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    opener.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    /* force the style change so the links are focusable, then move focus in */
    void drawer.offsetHeight;
    const target = $('.drawer__nav a', drawer);
    if (target) target.focus({ preventScroll: true });
  };
  const close = () => {
    if (drawer.dataset.open !== 'true') return;
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    opener.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  };

  opener.addEventListener('click', () => (drawer.dataset.open === 'true' ? close() : open()));
  closers.forEach((el) => el.addEventListener('click', close));
  $$('.drawer__nav a', drawer).forEach((a) => a.addEventListener('click', close));
  document.addEventListener('keydown', (e) => {
    if (drawer.dataset.open !== 'true') return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab' && !panel.contains(document.activeElement)) {
      e.preventDefault();
      const first = $$(FOCUS, panel)[0];
      if (first) first.focus();
      return;
    }
    trapTab(e, panel);
  });
  window.addEventListener('resize', () => {
    if (window.innerWidth > 1180) close();
  });
}

/* ---------- reveal on scroll ---------- */
export function initReveal() {
  const items = $$('[data-reveal]');
  if (!items.length) return;
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((el) => el.classList.add('is-in'));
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
    { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- spec drawer ---------- */
export function initSpec(options = {}) {
  const root = $('[data-spec]');
  if (!root) return null;
  const panel = $('.spec__panel', root);
  const title = $('[data-spec-title]', root);
  const sub = $('[data-spec-sub]', root);
  const no = $('[data-spec-no]', root);
  const kicker = $('[data-spec-kicker]', root);
  const art = $('[data-spec-art]', root);
  const facts = $('[data-spec-facts]', root);
  const prose = $('[data-spec-prose]', root);
  const list = $('[data-spec-list]', root);
  const cta = $('[data-spec-cta]', root);
  const steps = $$('[data-spec-step]', root);
  const order = options.order || [];
  let current = null;
  let lastFocus = null;

  const render = (id, push) => {
    const p = byId(id);
    if (!p) return;
    current = id;
    no.textContent = `MS-${p.no}`;
    kicker.textContent = `${p.typology} / ${p.city} / ${p.year}`;
    title.textContent = p.name;
    sub.textContent = p.summary;
    art.innerHTML = drawing(p.id, 'section', { label: `${p.name}, section` });
    facts.innerHTML = p.facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    prose.innerHTML = p.body.map((t) => `<p>${t}</p>`).join('');
    list.innerHTML = p.specs.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
    if (cta) cta.href = `contact.html?ref=${p.id}`;
    const idx = order.indexOf(id);
    steps.forEach((btn) => {
      const dir = Number(btn.dataset.specStep);
      const nextId = order.length ? order[(idx + dir + order.length) % order.length] : id;
      const next = byId(nextId) || p;
      const nameEl = btn.querySelector('[data-step-name]');
      const labelEl = btn.querySelector('[data-step-label]');
      if (nameEl) nameEl.textContent = next.name;
      if (labelEl) labelEl.textContent = dir < 0 ? 'Previous' : 'Next';
    });
    panel.scrollTop = 0;
    if (push) history.pushState({ spec: id }, '', `#${id}`);
  };

  const open = (id, opts = {}) => {
    if (!byId(id)) return;
    if (root.dataset.open !== 'true') lastFocus = document.activeElement;
    render(id, opts.push !== false);
    root.dataset.open = 'true';
    root.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    const closeBtn = $('.spec__close', root);
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  };

  const close = (opts = {}) => {
    if (root.dataset.open !== 'true') return;
    root.dataset.open = 'false';
    root.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (opts.clearHash !== false) history.replaceState(null, '', location.pathname + location.search);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
    current = null;
  };

  root.addEventListener('click', (e) => {
    if (e.target.closest('[data-spec-close]')) {
      e.preventDefault();
      close();
    }
  });

  $$('[data-open-spec]').forEach((el) => {
    el.addEventListener('click', (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      open(el.dataset.openSpec);
    });
  });

  steps.forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!current || !order.length) return;
      const idx = order.indexOf(current);
      const dir = Number(btn.dataset.specStep);
      const next = order[(idx + dir + order.length) % order.length];
      render(next, false);
      history.replaceState({ spec: next }, '', `#${next}`);
    });
  });

  document.addEventListener('keydown', (e) => {
    if (root.dataset.open !== 'true') return;
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab' && !panel.contains(document.activeElement)) {
      e.preventDefault();
      const first = $$(FOCUS, panel)[0];
      if (first) first.focus();
      return;
    }
    trapTab(e, panel);
  });

  window.addEventListener('popstate', () => {
    const id = location.hash.replace('#', '');
    if (id && byId(id)) open(id, { push: false });
    else close({ clearHash: false });
  });

  const initial = location.hash.replace('#', '');
  if (initial && byId(initial)) {
    setTimeout(() => open(initial, { push: false }), 320);
  }

  return { open, close, render };
}

/* ---------- boot ---------- */
export function paintArt(root = document) {
  $$('[data-art]', root).forEach((el) => {
    if (el.dataset.painted === 'true') return;
    const [id, kind] = el.dataset.art.split(':');
    el.innerHTML = drawing(id, kind || 'plan', { label: el.dataset.label || 'Architectural drawing' });
    el.dataset.painted = 'true';
  });
}

export function boot() {
  initMenu();
  initReveal();
  paintArt();
  const year = $('[data-year]');
  if (year) year.textContent = new Date().getFullYear();
}
