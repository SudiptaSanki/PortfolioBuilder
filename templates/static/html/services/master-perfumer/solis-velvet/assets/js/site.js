/* Solis Velvet — shared page furniture: drawer, toasts, wishlist, reveals. */
(function () {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  /* ---------------- drawer ---------------- */
  const drawer = $('.drawer');
  const scrim = $('.drawer-scrim');
  const navDockTrigger = $('[data-drawer-open]');
  let lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    scrim.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    if (navDockTrigger) navDockTrigger.setAttribute('aria-expanded', 'true');
    const first = $('.drawer__close', drawer);
    if (first) first.focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    scrim.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (navDockTrigger) navDockTrigger.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  if (drawer) {
    drawer.setAttribute('aria-hidden', 'true');
    $$('[data-drawer-open]').forEach((b) => b.addEventListener('click', openDrawer));
    $$('[data-drawer-close]').forEach((b) => b.addEventListener('click', closeDrawer));
    if (scrim) scrim.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeDrawer();
      if (e.key === 'Tab' && drawer.classList.contains('is-open')) {
        const f = $$('a[href], button:not([disabled]), input, [tabindex]:not([tabindex="-1"])', drawer)
          .filter((el) => el.offsetParent !== null);
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------------- toasts ---------------- */
  let stack = $('.toast-stack');
  if (!stack) {
    stack = document.createElement('div');
    stack.className = 'toast-stack';
    stack.setAttribute('aria-live', 'polite');
    stack.setAttribute('aria-atomic', 'false');
    document.body.appendChild(stack);
  }
  const heartIcon = '<svg class="toast__icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M12 20s-7.5-4.6-7.5-9.4A4.1 4.1 0 0 1 12 7.4a4.1 4.1 0 0 1 7.5 3.2C19.5 15.4 12 20 12 20Z"/></svg>';

  function toast(title, detail, opts) {
    const o = opts || {};
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.innerHTML = `${o.icon === false ? '' : heartIcon}
      <div class="toast__body"><strong></strong><span></span></div>
      ${o.actionLabel ? '<button class="toast__action" type="button"></button>' : ''}`;
    $('.toast__body strong', el).textContent = title;
    $('.toast__body span', el).textContent = detail || '';
    if (o.actionLabel) {
      const b = $('.toast__action', el);
      b.textContent = o.actionLabel;
      b.addEventListener('click', () => { if (o.onAction) o.onAction(); dismiss(); });
    }
    stack.appendChild(el);
    while (stack.children.length > 3) stack.firstElementChild.remove();
    requestAnimationFrame(() => el.classList.add('is-in'));
    let timer = setTimeout(dismiss, o.duration || 4600);
    el.addEventListener('mouseenter', () => clearTimeout(timer));
    el.addEventListener('mouseleave', () => { timer = setTimeout(dismiss, 1800); });
    function dismiss() {
      clearTimeout(timer);
      el.classList.remove('is-in');
      setTimeout(() => el.remove(), 450);
    }
    return el;
  }
  window.SVtoast = toast;

  /* ---------------- wishlist ---------------- */
  const KEY = 'solis-velvet-wishlist';
  let wish = [];
  try { wish = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { wish = []; }
  if (!Array.isArray(wish)) wish = [];

  const listeners = [];
  const read = () => wish.slice();
  const save = () => {
    try { localStorage.setItem(KEY, JSON.stringify(wish)); } catch (e) { /* private mode */ }
    paint();
    listeners.forEach((fn) => fn(read()));
  };

  function paint() {
    $$('[data-wish]').forEach((btn) => {
      const id = btn.dataset.wish;
      const on = wish.includes(id);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', (on ? 'Remove ' : 'Save ') + (btn.dataset.name || 'item') + (on ? ' from your wishlist' : ' to your wishlist'));
    });
    $$('[data-wish-count]').forEach((el) => { el.textContent = String(wish.length); });
    const list = $('[data-wish-list]');
    if (list) {
      list.innerHTML = '';
      if (!wish.length) {
        const p = document.createElement('p');
        p.className = 'drawer__note';
        p.textContent = 'Nothing saved yet. Tap the heart on a set and it waits here.';
        list.appendChild(p);
      } else {
        wish.forEach((id) => {
          const name = nameOf(id);
          const row = document.createElement('div');
          row.className = 'drawer__wish-item';
          const span = document.createElement('span');
          span.textContent = name;
          const b = document.createElement('button');
          b.type = 'button';
          b.textContent = 'Remove';
          b.addEventListener('click', () => remove(id, name));
          row.append(span, b);
          list.appendChild(row);
        });
      }
    }
  }

  const names = {};
  function registerName(id, name) { if (!names[id]) names[id] = name; }
  function nameOf(id) { return names[id] || id; }

  function add(id, name) {
    registerName(id, name);
    if (wish.includes(id)) return;
    wish.push(id);
    save();
    toast('Saved to your wishlist', `${name} is in the drawer, bottom right.`, {
      actionLabel: 'Undo',
      onAction: () => { wish = wish.filter((x) => x !== id); save(); }
    });
  }
  function remove(id, name) {
    if (!wish.includes(id)) return;
    wish = wish.filter((x) => x !== id);
    save();
    toast('Taken off the wishlist', name, {
      actionLabel: 'Undo',
      onAction: () => { wish.push(id); save(); }
    });
  }
  function toggle(id, name) {
    registerName(id, name);
    if (wish.includes(id)) remove(id, name); else add(id, name);
  }

  // Delegated, so cards rendered later keep working.
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-wish]');
    if (!btn) return;
    const id = btn.dataset.wish;
    if (!id) return;
    toggle(id, btn.dataset.name || nameOf(id));
  });
  $$('[data-wish]').forEach((btn) => registerName(btn.dataset.wish, btn.dataset.name || btn.dataset.wish));
  paint();

  window.SVWish = {
    toggle, add, remove, sync: paint, registerName,
    has: (id) => wish.includes(id),
    list: read,
    onChange: (fn) => listeners.push(fn)
  };

  /* ---------------- shared svg art ---------------- */
  $$('[data-art]').forEach((host) => {
    if (host.dataset.artDone) return;
    const kind = host.dataset.art;
    const mood = host.dataset.artMood || 'pine';
    let svg = '';
    if (kind === 'bottle') svg = window.SV.bottle(mood, { scale: host.dataset.artScale || 'edp' });
    else if (kind === 'box') svg = window.SV.box(host.dataset.artKind || 'petite');
    else if (kind === 'case') svg = window.SV.caseArt();
    else if (kind === 'candle') svg = window.SV.candle();
    else if (kind === 'balm') svg = window.SV.balm();
    else if (kind === 'quina') svg = window.SV.bottleWithEyes();
    host.insertAdjacentHTML('afterbegin', svg);
    host.dataset.artDone = '1';
  });

  /* ---------------- reveals ---------------- */
  const targets = $$('.reveal');
  if (targets.length) {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-in'));
    } else {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: .08 });
      targets.forEach((el) => io.observe(el));
    }
  }

  /* ---------------- newsletter ---------------- */
  $$('[data-newsletter]').forEach((form) => {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const input = $('input', form);
      const v = input ? input.value.trim() : '';
      if (!v || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)) {
        toast('That address looks short', 'Write it as name@domain.com and press again.', { icon: false });
        if (input) input.focus();
        return;
      }
      form.reset();
      toast('You are on the list', 'One letter a month, mostly about what is in the still.', { icon: false });
    });
  });

  /* ---------------- footer year ---------------- */
  $$('[data-year]').forEach((el) => { el.textContent = String(new Date().getFullYear()); });

  /* ---------------- keep clear of the CodeSandbox preview badge ---------------- */
  (function hostBadge() {
    const found = () => {
      const has = !!document.querySelector('iframe[id^="sb__open-sandbox"]');
      if (has) document.body.classList.add('has-sb-badge');
      return has;
    };
    if (found()) return;
    const mo = new MutationObserver(() => { if (found()) mo.disconnect(); });
    mo.observe(document.body, { childList: true, subtree: true });
    window.setTimeout(() => mo.disconnect(), 20000);
  })();

  /* ---------------- brand tone over light and dark sections ---------------- */
  const brand = $('.brand');
  if (brand) {
    const darkZones = () => $$('.hero, .page-head, .journal-head, .ribbon-sec, .moods, .quiet, .editions, .concierge, .foot');
    let toneTicking = false;
    const tone = () => {
      toneTicking = false;
      const zones = darkZones();
      const probeY = 30;
      let dark = false;
      for (const z of zones) {
        const r = z.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY) { dark = true; break; }
      }
      brand.classList.toggle('brand--on-dark', dark);
      brand.classList.toggle('brand--pinned', window.scrollY > 44);
    };
    window.addEventListener('scroll', () => {
      if (!toneTicking) { toneTicking = true; requestAnimationFrame(tone); }
    }, { passive: true });
    window.addEventListener('resize', tone);
    tone();
  }

  /* ---------------- external-ish links ---------------- */
  $$('a[href^="#"]').forEach((a) => {
    if (a.getAttribute('href') === '#') a.addEventListener('click', (e) => e.preventDefault());
  });
})();
