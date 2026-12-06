/* Verve Lattice — shared behaviour: drawer, reveals, small utilities. */
(function () {
  'use strict';

  var body = document.body;

  /* ---------- mobile drawer ---------- */
  var openBtn = document.querySelector('[data-nav-open]');
  var panel = document.getElementById('navPanel');
  var closeEls = Array.prototype.slice.call(document.querySelectorAll('[data-nav-close]'));

  function focusables(container) {
    return Array.prototype.slice
      .call(container.querySelectorAll('a[href], button:not([disabled])'))
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function setNav(open) {
    if (!panel || !openBtn) return;
    body.classList.toggle('nav-open', open);
    body.classList.toggle('is-locked', open);
    openBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    openBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    panel.setAttribute('aria-hidden', open ? 'false' : 'true');
    if (open) {
      var first = focusables(panel)[0];
      if (first) first.focus({ preventScroll: true });
    } else if (document.activeElement && panel.contains(document.activeElement)) {
      openBtn.focus({ preventScroll: true });
    }
  }

  if (openBtn) {
    openBtn.addEventListener('click', function () {
      setNav(!body.classList.contains('nav-open'));
    });
  }
  closeEls.forEach(function (el) {
    el.addEventListener('click', function () { setNav(false); });
  });
  if (panel) {
    panel.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') { setNav(false); return; }
      if (event.key !== 'Tab') return;
      var list = focusables(panel);
      if (!list.length) return;
      var first = list[0];
      var last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    });
  }
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && body.classList.contains('nav-open')) setNav(false);
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1024 && body.classList.contains('nav-open')) setNav(false);
  });

  /* close the drawer when a link inside it is followed */
  if (panel) {
    panel.addEventListener('click', function (event) {
      if (event.target.closest('a[href]')) setNav(false);
    });
  }

  /* ---------- scroll reveals ---------- */
  var revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealEls.length) {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* ---------- seeded random ---------- */
  window.VL = window.VL || {};
  window.VL.rng = function (seed) {
    var s = seed >>> 0 || 1;
    return function () {
      s ^= s << 13; s >>>= 0;
      s ^= s >> 17;
      s ^= s << 5; s >>>= 0;
      return s / 4294967296;
    };
  };

  /* ---------- sticky header shade on scroll ---------- */
  var head = document.getElementById('siteHead');
  if (head) {
    var onScroll = function () {
      head.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- year ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
