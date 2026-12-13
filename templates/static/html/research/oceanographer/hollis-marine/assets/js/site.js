/* Hollis Marine — shared chrome: drawer, reveal, toasts */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- mobile drawer ---------------- */
  var menuBtn = document.querySelector('.menu-btn');
  var drawer = document.getElementById('navDrawer');
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'true');
      menuBtn.classList.add('is-open');
    }
    document.body.classList.add('is-locked');
    var first = drawer.querySelector('a, button');
    if (first) setTimeout(function () { first.focus(); }, 60);
  }

  function closeDrawer() {
    if (!drawer) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (menuBtn) {
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.classList.remove('is-open');
    }
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) closeDrawer();
      else openDrawer();
    });
    drawer.querySelectorAll('[data-close-drawer], .drawer-nav a').forEach(function (el) {
      el.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) closeDrawer();
      if (e.key === 'Tab' && drawer.classList.contains('is-open')) {
        var focusables = drawer.querySelectorAll('a[href], button:not([disabled])');
        if (!focusables.length) return;
        var first = focusables[0];
        var last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080 && drawer.classList.contains('is-open')) closeDrawer();
    });
  }

  /* ---------------- reveal on scroll ---------------- */
  var revealEls = document.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if (reduceMotion || !('IntersectionObserver' in window)) {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          var el = entry.target;
          var delay = Number(el.getAttribute('data-reveal') || 0);
          setTimeout(function () { el.classList.add('is-in'); }, delay);
          io.unobserve(el);
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------------- toast dock ---------------- */
  var dock = document.createElement('div');
  dock.className = 'toast-dock';
  dock.setAttribute('role', 'status');
  dock.setAttribute('aria-live', 'polite');
  dock.setAttribute('aria-atomic', 'false');
  document.body.appendChild(dock);

  function stamp() {
    var d = new Date();
    return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }) + ' local';
  }

  function dismiss(toast) {
    if (!toast || toast.dataset.leaving) return;
    toast.dataset.leaving = '1';
    toast.classList.remove('is-in');
    toast.classList.add('is-out');
    setTimeout(function () { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 400);
  }

  function toast(opts) {
    opts = opts || {};
    while (dock.children.length >= 3) {
      var oldest = dock.firstElementChild;
      if (!oldest) break;
      oldest.remove();
    }
    var el = document.createElement('div');
    el.className = 'toast' + (opts.tone === 'alert' ? ' alert' : '');
    el.innerHTML =
      '<div class="t-head">' + (opts.tone === 'alert' ? '▲ ALERT' : '● BUOY PING') +
      ' <b>' + (opts.id || 'HM-00') + '</b></div>' +
      '<p>' + (opts.body || '') + '</p>' +
      '<time>' + (opts.time || stamp()) + '</time>' +
      '<button class="toast-close" type="button" aria-label="Dismiss notification">' +
      '<svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1 1l8 8M9 1L1 9"/></svg></button>';
    dock.appendChild(el);
    el.querySelector('.toast-close').addEventListener('click', function () { dismiss(el); });

    var timer = null;
    function start() {
      clearTimeout(timer);
      timer = setTimeout(function () { dismiss(el); }, opts.duration || 6200);
    }
    function stop() { clearTimeout(timer); }
    el.addEventListener('mouseenter', stop);
    el.addEventListener('mouseleave', start);
    el.addEventListener('focusin', stop);
    el.addEventListener('focusout', start);
    el._pause = stop;
    el._resume = start;
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { el.classList.add('is-in'); });
    });
    start();
    return el;
  }

  window.HMToast = toast;

  document.addEventListener('visibilitychange', function () {
    Array.prototype.forEach.call(dock.children, function (el) {
      if (document.hidden) { if (el._pause) el._pause(); }
      else if (el._resume) el._resume();
    });
  });

  /* ---------------- footer year ---------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
