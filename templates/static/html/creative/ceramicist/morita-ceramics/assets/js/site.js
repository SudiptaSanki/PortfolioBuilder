/* Morita Kiln & Ceramics — shared behaviour */
(function () {
  'use strict';

  var header = document.querySelector('[data-header]');
  var drawer = document.querySelector('[data-drawer]');
  var openBtn = document.querySelector('[data-menu-open]');
  var closeBtn = document.querySelector('[data-menu-close]');
  var lastFocus = null;

  /* sticky header */
  var heroEl = document.querySelector('[data-hero]');
  function onScroll() {
    if (!header) return;
    var overHero = false;
    if (heroEl) {
      var r = heroEl.getBoundingClientRect();
      overHero = r.bottom > 76;
      header.classList.toggle('on-dark', overHero);
      header.classList.toggle('is-hero', overHero);
    }
    header.classList.toggle('is-stuck', window.scrollY > 24 && !overHero);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* drawer */
  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.dataset.open = 'true';
    drawer.setAttribute('aria-hidden', 'false');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-locked');
    var first = drawer.querySelector('a, button');
    if (first) setTimeout(function () { first.focus(); }, 60);
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    if (openBtn) openBtn.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  if (openBtn) openBtn.addEventListener('click', openDrawer);
  if (closeBtn) closeBtn.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer();
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.dataset.open === 'true') closeDrawer();
    if (e.key === 'Tab' && drawer && drawer.dataset.open === 'true') {
      var f = drawer.querySelectorAll('a[href], button:not([disabled])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 860 && drawer && drawer.dataset.open === 'true') closeDrawer();
  });

  /* reveal on scroll */
  var reveals = document.querySelectorAll('[data-reveal]');
  if (reveals.length && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    reveals.forEach(function (el, i) {
      el.style.transitionDelay = Math.min(i % 4, 3) * 60 + 'ms';
      el.classList.add('is-armed');
      io.observe(el);
    });
    /* fail open: nothing stays hidden if the observer never fires */
    setTimeout(function () {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    }, 2600);
  } else {
    reveals.forEach(function (el) { el.classList.add('is-in'); });
  }

  /* year */
  var y = document.querySelector('[data-year]');
  if (y) y.textContent = String(new Date().getFullYear());

  /* ---------- shared canvas helpers ---------- */
  var DPR = Math.min(window.devicePixelRatio || 1, 2);

  function fitCanvas(cv, w, h) {
    if (!cv) return null;
    var cw = Math.max(1, Math.round(w));
    var ch = Math.max(1, Math.round(h));
    var bw = Math.round(cw * DPR), bh = Math.round(ch * DPR);
    if (cv.width !== bw || cv.height !== bh) {
      cv.width = bw; cv.height = bh;
    }
    cv.style.width = cw + 'px';
    cv.style.height = ch + 'px';
    var ctx = cv.getContext('2d');
    ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
    return { ctx: ctx, w: cw, h: ch };
  }

  function watchSize(el, cb) {
    var raf = null;
    function run() {
      raf = null;
      var r = el.getBoundingClientRect();
      if (r.width && r.height) cb(r.width, r.height);
    }
    function queue() { if (!raf) raf = requestAnimationFrame(run); }
    if ('ResizeObserver' in window) {
      var ro = new ResizeObserver(queue);
      ro.observe(el);
    }
    window.addEventListener('resize', queue);
    queue();
    return queue;
  }

  function lerp(a, b, t) { return a + (b - a) * t; }
  function clamp(v, a, b) { return Math.min(b, Math.max(a, v)); }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  function hexToRgb(h) {
    h = h.replace('#', '');
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    return [parseInt(h.slice(0, 2), 16), parseInt(h.slice(2, 4), 16), parseInt(h.slice(4, 6), 16)];
  }
  function rgbToHex(c) {
    return '#' + c.map(function (v) {
      var s = Math.round(clamp(v, 0, 255)).toString(16);
      return s.length === 1 ? '0' + s : s;
    }).join('');
  }
  function mix(a, b, t) {
    var A = hexToRgb(a), B = hexToRgb(b);
    return rgbToHex([lerp(A[0], B[0], t), lerp(A[1], B[1], t), lerp(A[2], B[2], t)]);
  }
  function rgba(hex, a) {
    var c = hexToRgb(hex);
    return 'rgba(' + c[0] + ',' + c[1] + ',' + c[2] + ',' + a + ')';
  }

  window.Morita = {
    DPR: DPR,
    fitCanvas: fitCanvas,
    watchSize: watchSize,
    lerp: lerp,
    clamp: clamp,
    smooth: smooth,
    easeOut: easeOut,
    mix: mix,
    rgba: rgba,
    reduced: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  };
})();
