/* Cairn Editions. Shared behaviour: sticky header, the mobile drawer,
   scroll reveals, and the foil sheen that follows the page. */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- header ---------- */
  var header = document.querySelector('.site-header');
  if (header) {
    var setStuck = function () {
      header.classList.toggle('is-stuck', window.scrollY > 8);
    };
    setStuck();
    window.addEventListener('scroll', setStuck, { passive: true });
  }

  /* ---------- mobile drawer ---------- */
  var drawer = document.querySelector('[data-nav-drawer]');
  var toggle = document.querySelector('[data-nav-toggle]');
  if (drawer && toggle) {
    var panel = drawer.querySelector('.site-drawer__panel');
    var closeBtns = drawer.querySelectorAll('[data-nav-close]');
    var lastFocus = null;
    var desk = window.matchMedia('(min-width: 981px)');

    var focusables = function () {
      return Array.prototype.slice
        .call(panel.querySelectorAll('a[href], button:not([disabled])'))
        .filter(function (el) { return el.offsetParent !== null; });
    };

    var onKey = function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        close(true);
        return;
      }
      if (e.key !== 'Tab') return;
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
    };

    var open = function () {
      lastFocus = document.activeElement;
      document.body.classList.add('nav-open');
      toggle.setAttribute('aria-expanded', 'true');
      drawer.removeAttribute('aria-hidden');
      drawer.removeAttribute('inert');
      var f = focusables();
      if (f.length) f[0].focus({ preventScroll: true });
      document.addEventListener('keydown', onKey);
    };

    var close = function (returnFocus) {
      if (!document.body.classList.contains('nav-open')) return;
      document.body.classList.remove('nav-open');
      toggle.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      drawer.setAttribute('inert', '');
      document.removeEventListener('keydown', onKey);
      if (returnFocus && lastFocus && lastFocus.focus) {
        lastFocus.focus({ preventScroll: true });
      }
    };

    toggle.addEventListener('click', function () {
      if (document.body.classList.contains('nav-open')) close(true);
      else open();
    });

    Array.prototype.forEach.call(closeBtns, function (btn) {
      btn.addEventListener('click', function () { close(true); });
    });

    var onDesk = function (e) { if (e.matches) close(false); };
    if (desk.addEventListener) desk.addEventListener('change', onDesk);
    else desk.addListener(onDesk);
  }

  /* ---------- reveals ---------- */
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length) {
    if (!('IntersectionObserver' in window) || reduce.matches) {
      Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            io.unobserve(entry.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
    }
  }

  /* ---------- foil sheen follows scroll ---------- */
  var scopes = document.querySelectorAll('[data-sheen-scope]');
  if (scopes.length) {
    var ticking = false;
    var paint = function () {
      Array.prototype.forEach.call(scopes, function (scope) {
        var r = scope.getBoundingClientRect();
        var vh = window.innerHeight || 1;
        var p = (vh - r.top) / (vh + r.height);
        p = Math.max(0, Math.min(1, p));
        scope.style.setProperty('--sheen', p.toFixed(3));
      });
      ticking = false;
    };
    var queue = function () {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
  }

  /* ---------- year ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-year]'), function (el) {
    el.textContent = '2026';
  });

  /* ---------- copy buttons ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('[data-copy]'), function (btn) {
    btn.addEventListener('click', function () {
      var text = btn.getAttribute('data-copy');
      var done = function () {
        var old = btn.getAttribute('data-label') || btn.textContent;
        btn.setAttribute('data-label', old);
        btn.textContent = 'Copied';
        window.setTimeout(function () { btn.textContent = old; }, 1600);
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done, done);
      } else {
        done();
      }
    });
  });
})();
