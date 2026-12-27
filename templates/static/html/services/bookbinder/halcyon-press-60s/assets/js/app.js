/* Halcyon Press — shared chrome: masthead state, index drawer, reveal */

(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var body = document.body;

  /* ---- masthead condenses once the stage is behind us ---- */
  var masthead = document.getElementById('masthead');
  var hasHero = !!document.querySelector('.hero');
  var lastState = null;
  function onScroll() {
    if (!masthead) return;
    var live = !hasHero || window.scrollY > 48;
    if (live !== lastState) {
      masthead.classList.toggle('is-live', live);
      lastState = live;
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---- index drawer ---- */
  var drawer = document.getElementById('drawer');
  var menuBtn = document.getElementById('menu-btn');
  var closeBtn = document.getElementById('drawer-close');
  var openTimer = null;
  var lastFocus = null;

  function isOpen() {
    return drawer && drawer.classList.contains('is-open');
  }

  function openDrawer() {
    if (!drawer || isOpen()) return;
    clearTimeout(openTimer);
    lastFocus = document.activeElement;
    drawer.hidden = false;
    /* force a frame so the transform transition runs from the closed state */
    void drawer.offsetHeight;
    drawer.classList.add('is-open');
    body.classList.add('is-locked');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    var first = drawer.querySelector('.drawer__close');
    if (first) first.focus();
  }

  function closeDrawer() {
    if (!drawer || !isOpen()) return;
    drawer.classList.remove('is-open');
    body.classList.remove('is-locked');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
    openTimer = setTimeout(function () {
      if (!isOpen()) drawer.hidden = true;
    }, reduce.matches ? 0 : 560);
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus();
    else if (menuBtn) menuBtn.focus();
  }

  if (menuBtn) {
    menuBtn.addEventListener('click', function () {
      if (isOpen()) closeDrawer();
      else openDrawer();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);

  if (drawer) {
    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        closeDrawer();
        return;
      }
      if (e.key !== 'Tab') return;
      var items = drawer.querySelectorAll('a[href], button:not([disabled])');
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && isOpen()) closeDrawer();
  });

  window.matchMedia('(min-width: 901px)').addEventListener('change', function (e) {
    if (e.matches) closeDrawer();
  });

  /* ---- reveal on first scroll into view ---- */
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length) {
    if (!('IntersectionObserver' in window) || reduce.matches) {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---- shared tiny helpers ---- */
  window.HP = window.HP || {};
  window.HP.reduceMotion = function () { return reduce.matches; };
  window.HP.lerp = function (a, b, t) { return a + (b - a) * t; };
})();
