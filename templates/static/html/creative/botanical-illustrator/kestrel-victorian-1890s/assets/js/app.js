/* Kestrel & Loom — shared behaviour: sticky header, drawer, reveals, year. */
(function () {
  'use strict';

  var doc = document;
  var body = doc.body;
  var head = doc.querySelector('.site-head');

  /* ---------- header state ---------- */
  if (head) {
    var onScroll = function () {
      if (window.scrollY > 24) head.classList.add('is-stuck');
      else head.classList.remove('is-stuck');
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- drawer ---------- */
  var burger = doc.querySelector('.burger');
  var drawer = doc.querySelector('.drawer');

  if (burger && drawer) {
    var lastFocus = null;
    var links = drawer.querySelectorAll('a[href],button:not([disabled])');

    var setOpen = function (open) {
      burger.setAttribute('aria-expanded', String(open));
      drawer.setAttribute('data-open', String(open));
      drawer.setAttribute('aria-hidden', String(!open));
      body.classList.toggle('is-locked', open);
      if (open) {
        lastFocus = doc.activeElement;
        var first = drawer.querySelector('.drawer__close') || links[0];
        if (first) window.setTimeout(function () { first.focus(); }, 60);
      } else if (lastFocus && lastFocus.focus) {
        lastFocus.focus();
      }
    };

    burger.addEventListener('click', function () {
      setOpen(burger.getAttribute('aria-expanded') !== 'true');
    });

    doc.querySelectorAll('[data-drawer-close]').forEach(function (el) {
      el.addEventListener('click', function () { setOpen(false); });
    });

    drawer.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); setOpen(false); return; }
      if (e.key !== 'Tab') return;
      var f = Array.prototype.filter.call(links, function (el) {
        return el.offsetParent !== null;
      });
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth >= 940 && drawer.getAttribute('data-open') === 'true') setOpen(false);
    });

    setOpen(false);
  }

  /* ---------- reveal on scroll ---------- */
  var targets = doc.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && targets.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    targets.forEach(function (t) { io.observe(t); });
  } else {
    targets.forEach(function (t) { t.classList.add('is-in'); });
  }

  /* ---------- current year ---------- */
  doc.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = String(new Date().getFullYear());
  });
})();
