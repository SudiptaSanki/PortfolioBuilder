/* ORPHEO VINYL — shared site behaviour: header, drawer, toasts, small helpers */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- header state ---------- */
  var head = document.getElementById('siteHead');
  var lastY = -1;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (y === lastY) return;
    lastY = y;
    if (head) head.classList.toggle('is-stuck', y > 6);
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- drawer ---------- */
  var drawer = document.getElementById('drawer');
  var burger = document.getElementById('burger');
  var drawerClose = document.getElementById('drawerClose');
  var lastFocus = null;

  function focusables(root) {
    return Array.prototype.filter.call(
      root.querySelectorAll('a[href], button:not([disabled]), input, textarea, select, [tabindex]:not([tabindex="-1"])'),
      function (el) { return el.offsetParent !== null || el === document.activeElement; }
    );
  }

  function openDrawer() {
    if (!drawer) return;
    drawer.removeAttribute('hidden');
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    document.body.classList.add('is-locked');
    if (burger) { burger.setAttribute('aria-expanded', 'true'); burger.setAttribute('aria-label', 'Close menu'); }
    window.setTimeout(function () { if (drawerClose) drawerClose.focus(); }, 60);
  }

  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    if (burger) { burger.setAttribute('aria-expanded', 'false'); burger.setAttribute('aria-label', 'Open menu'); }
    if (lastFocus) lastFocus.focus();
    window.setTimeout(function () {
      if (!drawer.classList.contains('is-open')) drawer.setAttribute('hidden', '');
    }, 520);
  }

  if (drawer) drawer.removeAttribute('hidden');
  if (burger) burger.addEventListener('click', function () {
    if (drawer.classList.contains('is-open')) closeDrawer(); else openDrawer();
  });
  if (drawerClose) drawerClose.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer();
    });
    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
      if (e.key !== 'Tab') return;
      var f = focusables(drawer);
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980) closeDrawer();
  });

  /* ---------- toasts ---------- */
  var host = document.getElementById('toasts');
  var live = 0;
  function toast(opts) {
    if (!host) return;
    opts = opts || {};
    var life = opts.life || 6200;
    var el = document.createElement('div');
    el.className = 'toast' + (opts.tone ? ' toast--' + opts.tone : '');
    el.innerHTML =
      '<span class="toast__bar" aria-hidden="true"></span>' +
      '<div class="toast__body">' +
        '<div class="toast__title">' + (opts.title || 'Bench') +
          (opts.tag ? ' <em>' + opts.tag + '</em>' : '') + '</div>' +
        (opts.msg ? '<p class="toast__msg">' + opts.msg + '</p>' : '') +
      '</div>' +
      '<button class="toast__x" type="button" aria-label="Dismiss alert">' +
        '<svg width="11" height="11" viewBox="0 0 12 12" stroke="currentColor" stroke-width="1.4" fill="none" aria-hidden="true"><path d="M1 1l10 10M11 1L1 11"/></svg>' +
      '</button>' +
      '<span class="toast__life" style="animation-duration:' + life + 'ms"></span>';
    host.appendChild(el);
    live++;
    host.dataset.count = String(live);

    var timer = null;
    function kill() {
      if (el.classList.contains('is-out')) return;
      el.classList.add('is-out');
      window.setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
        live = host.children.length;
        host.dataset.count = String(live);
        document.dispatchEvent(new CustomEvent('orpheo:toastcount', { detail: live }));
      }, 240);
    }
    function arm() {
      clearTimeout(timer);
      timer = window.setTimeout(kill, Math.max(2400, life - 900));
    }
    arm();
    el.querySelector('.toast__x').addEventListener('click', kill);
    el.addEventListener('mouseenter', function () { clearTimeout(timer); });
    el.addEventListener('mouseleave', arm);
    el.addEventListener('focusin', function () { clearTimeout(timer); });
    el.addEventListener('focusout', arm);
    el.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); kill(); } });

    while (host.children.length > 3) host.firstElementChild.remove();
    live = host.children.length;
    document.dispatchEvent(new CustomEvent('orpheo:toastcount', { detail: live }));
    return el;
  }

  /* ---------- reveal on enter ---------- */
  var revealables = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && !reduce && revealables.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
    revealables.forEach(function (el) { io.observe(el); });
  } else {
    revealables.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- misc ---------- */
  document.querySelectorAll('a[href^="#"]').forEach(function (a) {
    a.addEventListener('click', function (e) {
      var id = a.getAttribute('href');
      if (!id || id === '#') return;
      var t = document.querySelector(id);
      if (!t) return;
      e.preventDefault();
      t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'start' });
      if (!t.hasAttribute('tabindex')) t.setAttribute('tabindex', '-1');
      window.setTimeout(function () { t.focus({ preventScroll: true }); }, reduce ? 0 : 500);
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !host) return;
    if (document.querySelector('.modal.is-open') || document.getElementById('drawer').classList.contains('is-open')) return;
    Array.prototype.forEach.call(host.children, function (t) {
      if (t.classList.contains('is-out')) return;
      t.classList.add('is-out');
      window.setTimeout(function () { if (t.parentNode) t.parentNode.removeChild(t); }, 240);
    });
    live = 0;
    document.dispatchEvent(new CustomEvent('orpheo:toastcount', { detail: 0 }));
  });

  window.Orpheo = {
    reduce: reduce,
    toast: toast,
    closeDrawer: closeDrawer,
    openDrawer: openDrawer
  };
})();
