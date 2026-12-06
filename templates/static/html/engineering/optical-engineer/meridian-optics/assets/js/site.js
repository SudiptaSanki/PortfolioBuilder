/* Meridian Optics — shared shell */
(function () {
  'use strict';

  var head = document.getElementById('siteHead');
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  var lastFocus = null;

  /* sticky header state */
  var onScroll = function () {
    if (!head) return;
    head.classList.toggle('is-stuck', window.scrollY > 28);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* drawer */
  function setDrawer(open) {
    if (!drawer || !burger) return;
    document.body.classList.toggle('drawer-open', open);
    document.documentElement.classList.toggle('lock', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    burger.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    drawer.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      lastFocus = document.activeElement;
      var first = drawer.querySelector('a');
      if (first) setTimeout(function () { first.focus(); }, 260);
    } else if (lastFocus && lastFocus.focus) {
      lastFocus.focus();
      lastFocus = null;
    }
  }

  if (burger) {
    burger.addEventListener('click', function () {
      setDrawer(!document.body.classList.contains('drawer-open'));
    });
  }
  if (drawer) {
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () { setDrawer(false); });
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && document.body.classList.contains('drawer-open')) setDrawer(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && document.body.classList.contains('drawer-open')) setDrawer(false);
  });

  /* reveal */
  var reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* keep current year honest */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
})();
