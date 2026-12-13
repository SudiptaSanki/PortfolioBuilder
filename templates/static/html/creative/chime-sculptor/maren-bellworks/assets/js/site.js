/* Maren Bellworks — shared shell: drawer, toasts, small helpers */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- drawer ---------- */
  var drawer = doc.getElementById('drawer');
  var openBtn = doc.querySelector('[data-menu-open]');
  var closeBtn = doc.querySelector('[data-menu-close]');
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = doc.activeElement;
    drawer.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    body.dataset.locked = 'true';
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    var first = drawer.querySelector('a, button');
    if (first) first.focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    body.dataset.locked = 'false';
    if (openBtn) {
      openBtn.setAttribute('aria-expanded', 'false');
      openBtn.focus({ preventScroll: true });
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus({ preventScroll: true });
    }
  }
  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer();
    });
    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      var items = drawer.querySelectorAll('a[href], button:not([disabled])');
      if (!items.length) return;
      var first = items[0], last = items[items.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.dataset.open === 'true') closeDrawer();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && drawer && drawer.dataset.open === 'true') closeDrawer();
  });

  /* ---------- toasts ---------- */
  var host = doc.getElementById('toasts');
  function toast(title, detail, tone) {
    if (!host) return;
    var el = doc.createElement('div');
    el.className = 'toast' + (tone === 'amber' ? ' toast--amber' : '');
    el.setAttribute('role', 'status');
    var b = doc.createElement('b');
    b.textContent = title;
    el.appendChild(b);
    if (detail) {
      var s = doc.createElement('span');
      s.textContent = detail;
      el.appendChild(s);
    }
    host.appendChild(el);
    var timer = null;
    var start = 0;
    var left = 4600;
    function run() {
      start = Date.now();
      timer = window.setTimeout(dismiss, left);
    }
    function pause() {
      if (timer) { window.clearTimeout(timer); timer = null; left -= Date.now() - start; }
    }
    function dismiss() {
      if (timer) { window.clearTimeout(timer); timer = null; }
      el.dataset.leaving = 'true';
      window.setTimeout(function () { el.remove(); }, reduce ? 0 : 220);
    }
    el.addEventListener('mouseenter', pause);
    el.addEventListener('mouseleave', function () { if (left > 0) run(); });
    doc.addEventListener('visibilitychange', function () {
      if (doc.hidden) pause(); else if (left > 0) run();
    });
    run();
    return el;
  }
  window.MBToast = toast;

  /* ---------- result counter text ---------- */
  window.MB = { reduce: reduce };

  /* ---------- page year ---------- */
  var y = doc.querySelectorAll('[data-year]');
  for (var i = 0; i < y.length; i++) y[i].textContent = String(new Date().getFullYear());
})();
