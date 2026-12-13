/* Linden Civic Observatory — shared behaviour: header state, navigation
   drawer, scroll reveals, and the small drawing helpers the pages share. */

(function () {
  var body = document.body;
  var head = document.querySelector('.site-head');
  var burger = document.querySelector('.burger');
  var drawer = document.getElementById('drawer');
  var root = document.documentElement;

  var solidHead = body.getAttribute('data-head') === 'solid';

  function syncHead() {
    if (!head) return;
    var scrolled = window.scrollY > 24;
    head.classList.toggle('is-solid', solidHead || scrolled);
  }
  syncHead();
  window.addEventListener('scroll', syncHead, { passive: true });

  /* ---- drawer ---- */
  var lastFocus = null;

  function openNav() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    body.classList.add('nav-open', 'is-locked');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    drawer.hidden = false;
    var first = drawer.querySelector('a, button');
    if (first) first.focus({ preventScroll: true });
  }

  function closeNav(restore) {
    if (!drawer) return;
    body.classList.remove('nav-open', 'is-locked');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    if (restore !== false && lastFocus) lastFocus.focus({ preventScroll: true });
  }

  if (burger) {
    burger.addEventListener('click', function () {
      if (body.classList.contains('nav-open')) closeNav();
      else openNav();
    });
  }

  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeNav(false);
    });
  }

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && body.classList.contains('nav-open')) {
      closeNav();
    }
    if (e.key === 'Tab' && body.classList.contains('nav-open') && drawer) {
      var items = drawer.querySelectorAll('a, button');
      if (!items.length) return;
      var first = items[0];
      var last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });

  window.addEventListener('resize', function () {
    if (window.innerWidth > 900 && body.classList.contains('nav-open')) closeNav(false);
  });

  /* ---- reveals ---- */
  var reveals = document.querySelectorAll('.reveal');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!('IntersectionObserver' in window) || reduced) {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('force'); });
  } else {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  }

  /* ---- shared helpers ---- */
  window.LINDEN_UI = {
    spark: function (canvas, values, opts) {
      if (!canvas || !values || !values.length) return;
      opts = opts || {};
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var w = canvas.clientWidth || canvas.width || 120;
      var h = canvas.clientHeight || canvas.height || 28;
      canvas.width = Math.max(1, Math.round(w * dpr));
      canvas.height = Math.max(1, Math.round(h * dpr));
      var ctx = canvas.getContext('2d');
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      var min = Math.min.apply(null, values);
      var max = Math.max.apply(null, values);
      if (max - min < 0.001) max = min + 0.001;
      var pad = opts.pad || 3;
      var step = (w - 1) / Math.max(1, values.length - 1);
      var pt = function (i, v) {
        return [i * step, h - pad - ((v - min) / (max - min)) * (h - pad * 2)];
      };

      if (opts.fill) {
        ctx.beginPath();
        ctx.moveTo(0, h);
        values.forEach(function (v, i) { var p = pt(i, v); ctx.lineTo(p[0], p[1]); });
        ctx.lineTo(w, h);
        ctx.closePath();
        ctx.fillStyle = opts.fill;
        ctx.fill();
      }

      ctx.beginPath();
      values.forEach(function (v, i) {
        var p = pt(i, v);
        if (i === 0) ctx.moveTo(p[0], p[1]);
        else ctx.lineTo(p[0], p[1]);
      });
      ctx.strokeStyle = opts.color || '#2563eb';
      ctx.lineWidth = opts.weight || 1.4;
      ctx.lineJoin = 'round';
      ctx.stroke();

      if (opts.dot) {
        var last = pt(values.length - 1, values[values.length - 1]);
        ctx.beginPath();
        ctx.arc(last[0] - 1, last[1], 2.1, 0, Math.PI * 2);
        ctx.fillStyle = opts.dot;
        ctx.fill();
      }
    },
    fmt: function (n, digits) {
      if (n === null || n === undefined || isNaN(n)) return '—';
      return Number(n).toFixed(digits === undefined ? 1 : digits);
    }
  };

  var yr = document.getElementById('year');
  if (yr) yr.textContent = new Date().getFullYear();
})();
