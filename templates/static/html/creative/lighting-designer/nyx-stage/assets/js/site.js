/* Nyx Stage — shared shell: header, drawer, toasts, reveal */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header state ---------- */
  var header = document.querySelector('[data-header]');
  function onScroll() {
    if (!header) return;
    header.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- mobile drawer ---------- */
  var drawer = document.querySelector('[data-drawer]');
  var openBtn = document.querySelector('[data-menu-open]');
  var closeBtn = document.querySelector('[data-drawer-close]');
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.setAttribute('data-open', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    var first = drawer.querySelector('a, button');
    if (first) window.setTimeout(function () { first.focus(); }, 240);
  }
  function closeDrawer(returnFocus) {
    if (!drawer) return;
    drawer.setAttribute('data-open', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    if (returnFocus !== false && lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', function () { closeDrawer(); });
  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { closeDrawer(false); });
    });
    drawer.addEventListener('click', function (e) {
      if (e.target === drawer) closeDrawer();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    if (drawer && drawer.getAttribute('data-open') === 'true') closeDrawer();
  });

  /* ---------- toasts ---------- */
  var wrap = document.querySelector('[data-toasts]');
  var timers = new WeakMap();

  function dismiss(el) {
    if (!el || el.classList.contains('is-out')) return;
    el.classList.add('is-out');
    window.setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 320);
  }

  function toast(title, meta, opts) {
    if (!wrap) return null;
    opts = opts || {};
    var el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.innerHTML =
      '<span class="toast-mark" aria-hidden="true"></span>' +
      '<span class="toast-body"><span class="toast-title"></span>' +
      (meta ? '<span class="toast-meta"></span>' : '') + '</span>';
    el.querySelector('.toast-title').textContent = title;
    if (meta) el.querySelector('.toast-meta').textContent = meta;
    wrap.appendChild(el);

    var keep = opts.persist ? 0 : 4600;
    if (keep) {
      timers.set(el, window.setTimeout(function () { dismiss(el); }, keep));
    }
    el.addEventListener('click', function () { dismiss(el); });
    // keep at most four on screen
    var all = wrap.querySelectorAll('.toast:not(.is-out)');
    if (all.length > 4) dismiss(all[0]);
    return el;
  }
  window.NyxToast = toast;
  window.NyxDismissToasts = function () {
    wrap && wrap.querySelectorAll('.toast:not(.is-out)').forEach(dismiss);
  };

  /* ---------- reveal on scroll ---------- */
  var rvs = document.querySelectorAll('[data-rv]');
  if (rvs.length) {
    if (reduce || !('IntersectionObserver' in window)) {
      rvs.forEach(function (el) { el.classList.add('in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
      rvs.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------- smooth same-page anchors that skip unknown hashes ---------- */
  document.querySelectorAll('a[href*="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var href = a.getAttribute('href') || '';
      var hash = href.indexOf('#') > -1 ? href.slice(href.indexOf('#')) : '';
      if (!hash || hash === '#') return;
      var target = document.querySelector(hash);
      if (!target) return;
      // let the browser handle cross-page links to other files
      if (href.indexOf('.html') > -1 && href.split('#')[0] !== location.pathname.split('/').pop()) return;
      e.preventDefault();
      var top = target.getBoundingClientRect().top + window.scrollY - (parseInt(getComputedStyle(document.documentElement).getPropertyValue('--header-h'), 10) || 68) - 12;
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? 'auto' : 'smooth' });
    });
  });
})();
