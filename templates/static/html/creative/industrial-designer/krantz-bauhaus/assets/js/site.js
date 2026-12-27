/* ==========================================================================
   KRANTZ WERK — site.js
   header state · drawer · reveal · stage parallax · counters · ticker
   ========================================================================== */
(function () {
  'use strict';

  var $  = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------ header */
  var hdr = $('#hdr');
  var lastY = 0;
  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    if (hdr) hdr.classList.toggle('is-solid', y > 24);
    lastY = y;
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------ drawer */
  var burger = $('#burger');
  var drawer = $('#drawer');
  var drawerClose = $('#drawerClose');
  var lastFocus = null;

  function drawerOpen() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    document.documentElement.style.overflow = 'hidden';
    document.body.style.overflow = 'hidden';
    var first = drawer.querySelector('a, button');
    if (first) setTimeout(function () { first.focus(); }, 120);
  }
  function drawerShut(restore) {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.documentElement.style.overflow = '';
    document.body.style.overflow = '';
    if (restore !== false && burger) burger.focus();
  }
  if (burger && drawer) {
    burger.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) drawerShut();
      else drawerOpen();
    });
    if (drawerClose) drawerClose.addEventListener('click', function () { drawerShut(); });
    drawer.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (a) drawerShut(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') drawerShut();
      if (e.key === 'Tab' && drawer.classList.contains('is-open')) {
        var f = $$('a, button', drawer).filter(function (el) { return el.offsetParent !== null; });
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1024) drawerShut(false);
    });
  }

  /* ------------------------------------------------------------ reveal */
  var revealables = $$('[data-reveal]');
  if (revealables.length) {
    if (reduced || !('IntersectionObserver' in window)) {
      revealables.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -12% 0px', threshold: 0.08 });
      revealables.forEach(function (el) { io.observe(el); });
    }
  }

  /* ------------------------------------------------------------ counters */
  function runCounters(root) {
    $$('[data-count]', root || document).forEach(function (el) {
      if (el.dataset.done) return;
      var target = parseFloat(el.dataset.count);
      if (isNaN(target)) return;
      el.dataset.done = '1';
      if (reduced) { el.textContent = String(target); return; }
      var start = performance.now(), dur = 1100;
      function step(t) {
        var p = Math.min(1, (t - start) / dur);
        var eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(step);
      }
      requestAnimationFrame(step);
    });
  }
  if ('IntersectionObserver' in window) {
    var cio = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { runCounters(en.target.closest('.wstat') || document); cio.disconnect(); }
      });
    }, { threshold: 0.2 });
    var wstat = $('.wstat');
    if (wstat) cio.observe(wstat); else runCounters();
  } else { runCounters(); }

  /* ------------------------------------------------------------ ticker */
  var tick = $('#tickTrack');
  if (tick) {
    var original = tick.innerHTML;
    tick.innerHTML = original + original;
  }

  /* ------------------------------------------------------------ stage parallax */
  var stage = $('[data-stage]');
  if (stage && !reduced && window.matchMedia('(hover:hover) and (pointer:fine)').matches) {
    var raf = null, tx = 0, ty = 0;
    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      stage.classList.add('is-tilting');
      if (raf) return;
      raf = requestAnimationFrame(function () {
        stage.style.setProperty('--mx', (tx * 10).toFixed(2));
        stage.style.setProperty('--my', (ty * 10).toFixed(2));
        raf = null;
      });
    });
    stage.addEventListener('pointerleave', function () {
      stage.classList.remove('is-tilting');
      stage.style.setProperty('--mx', '0');
      stage.style.setProperty('--my', '0');
    });
  }

  /* ------------------------------------------------------------ scroll parallax */
  if (stage && !reduced) {
    var sraf = null;
    function scrollParallax() {
      sraf = null;
      var r = stage.getBoundingClientRect();
      var vh = window.innerHeight || 1;
      if (r.bottom < -80 || r.top > vh + 80) return;
      var mid = r.top + r.height / 2;
      var p = (vh / 2 - mid) / vh;      /* -1 … 1 as the stage crosses the viewport */
      stage.style.setProperty('--sy', Math.max(-1, Math.min(1, p * 2)).toFixed(3));
    }
    window.addEventListener('scroll', function () {
      if (sraf) return;
      sraf = requestAnimationFrame(scrollParallax);
    }, { passive: true });
    window.addEventListener('resize', scrollParallax);
    scrollParallax();
  }

  /* ------------------------------------------------------------ raster toggle */
  var rasterBtn = $('#rasterBtn');
  if (rasterBtn && stage) {
    rasterBtn.addEventListener('click', function () {
      var on = rasterBtn.getAttribute('aria-pressed') === 'true';
      rasterBtn.setAttribute('aria-pressed', on ? 'false' : 'true');
      stage.classList.toggle('is-rasted', !on);
    });
  }

  /* ------------------------------------------------------------ copy helper */
  window.kwCopy = function (text, done, fail) {
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      document.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = document.execCommand('copy'); } catch (e) { ok = false; }
      document.body.removeChild(ta);
      if (ok && done) done(); else if (fail) fail();
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { if (done) done(); }, fallback);
    } else fallback();
  };
})();
