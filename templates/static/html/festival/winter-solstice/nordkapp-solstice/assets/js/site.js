/* Nordkapp Solstice — shared page chrome: header, drawer, small utilities. */
(function () {
  'use strict';

  var head = document.querySelector('[data-head]');
  var openBtn = document.querySelector('[data-drawer-open]');
  var drawer = document.getElementById('siteDrawer');
  var scrims = document.querySelectorAll('[data-drawer-close]');
  var body = document.body;
  var lastFocus = null;
  var drawerOpen = false;

  function setHeadState() {
    if (!head) return;
    var solid = head.classList.contains('site-head--light') || head.hasAttribute('data-solid') || window.scrollY > 24;
    head.classList.toggle('is-solid', solid);
  }

  setHeadState();
  window.addEventListener('scroll', setHeadState, { passive: true });

  function focusables() {
    if (!drawer) return [];
    return Array.prototype.slice
      .call(drawer.querySelectorAll('a[href], button:not([disabled])'))
      .filter(function (el) { return el.offsetWidth > 0 || el.offsetHeight > 0; });
  }

  function openDrawer() {
    if (!drawer || drawerOpen) return;
    drawerOpen = true;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    scrims.forEach(function (el) { if (el.classList.contains('drawer-scrim')) el.classList.add('is-open'); });
    body.classList.add('is-locked');
    var f = focusables();
    if (f.length) window.setTimeout(function () { f[0].focus(); }, 120);
  }

  function closeDrawer(returnFocus) {
    if (!drawer || !drawerOpen) return;
    drawerOpen = false;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    scrims.forEach(function (el) { if (el.classList.contains('drawer-scrim')) el.classList.remove('is-open'); });
    body.classList.remove('is-locked');
    if (returnFocus !== false) {
      if (lastFocus && document.contains(lastFocus) && typeof lastFocus.focus === 'function') lastFocus.focus();
      else if (openBtn) openBtn.focus();
    }
  }

  if (openBtn) openBtn.addEventListener('click', openDrawer);

  scrims.forEach(function (el) {
    if (el.classList.contains('drawer-scrim')) el.addEventListener('click', function () { closeDrawer(); });
    else el.addEventListener('click', function () { closeDrawer(); });
  });

  document.addEventListener('keydown', function (e) {
    if (!drawerOpen) return;
    if (e.key === 'Escape') {
      e.preventDefault();
      closeDrawer();
      return;
    }
    if (e.key === 'Tab') {
      var f = focusables();
      if (!f.length) return;
      var first = f[0];
      var last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && drawerOpen) closeDrawer(false);
    setHeadState();
  });

  // Expose the scene helpers to the page scripts.
  window.NK = window.NK || {};
  window.NK.clamp = function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  window.NK.lerp = function (a, b, t) { return a + (b - a) * t; };
  window.NK.reducedMotion = function () {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  };
})();
