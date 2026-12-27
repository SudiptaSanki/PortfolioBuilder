/* ==========================================================================
   VESPERA CHRONO — site.js
   Shared bench furniture: sticky header, drawer, reveal, toasts, clipboard,
   pointer tilt and the opt-in escapement. No dependencies, no trackers.
   ========================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');

  /* ------------------------------------------------------------ header */
  var hdr = document.getElementById('hdr');
  function onScroll() {
    if (!hdr) return;
    hdr.dataset.solid = window.scrollY > 14 ? '1' : '0';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------------ drawer */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  var scrim = document.getElementById('scrim');
  var lastFocus = null;

  function drawerOpen() {
    return drawer && drawer.dataset.open === '1';
  }
  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.dataset.open = '1';
    drawer.removeAttribute('inert');
    scrim.hidden = false;
    scrim.dataset.open = '1';
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    document.body.style.overflow = 'hidden';
    var first = drawer.querySelector('a,button');
    if (first) first.focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.dataset.open = '0';
    scrim.dataset.open = '0';
    scrim.hidden = true;
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  if (burger) {
    burger.addEventListener('click', function () {
      drawerOpen() ? closeDrawer() : openDrawer();
    });
  }
  if (scrim) scrim.addEventListener('click', closeDrawer);
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer();
    });
    drawer.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var f = drawer.querySelectorAll('a[href],button:not([disabled])');
      if (!f.length) return;
      var first = f[0], last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawerOpen()) closeDrawer();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980 && drawerOpen()) closeDrawer();
  });

  /* ------------------------------------------------------------ toasts */
  var toasts = document.getElementById('toasts');
  function toast(msg, ms) {
    if (!toasts) return;
    var el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML = msg;
    toasts.appendChild(el);
    var life = ms || 3200;
    setTimeout(function () {
      el.dataset.out = '1';
      setTimeout(function () { el.remove(); }, 260);
    }, life);
  }
  window.VSP = window.VSP || {};
  window.VSP.toast = toast;
  window.VSP.reduce = reduce;

  /* ------------------------------------------------------ reveal on view */
  var reveal = document.querySelectorAll('[data-reveal]');
  if (reveal.length) {
    if ('IntersectionObserver' in window && !reduce.matches) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.dataset.in = '1'; io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
      reveal.forEach(function (el) { io.observe(el); });
    } else {
      reveal.forEach(function (el) { el.dataset.in = '1'; });
    }
  }

  /* ---------------------------------------------------------- clipboard */
  window.VSP.copy = function (text, okMsg) {
    function done() { toast(okMsg || 'Copied to the clipboard'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(); });
    } else { fallback(); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;left:-9999px;top:0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { toast('The clipboard is blocked in this browser'); }
      ta.remove();
    }
  };

  /* ------------------------------------------------ opt-in escapement */
  var btn = document.getElementById('sound');
  var label = btn ? btn.querySelector('[data-sound-label]') : null;
  var esc = { ctx: null, timer: null, on: false, buf: null };

  function makeBuffer(ctx) {
    var len = Math.floor(ctx.sampleRate * 0.06);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) {
      d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 5);
    }
    return buf;
  }
  function beat(strong) {
    var ctx = esc.ctx;
    if (!ctx) return;
    var now = ctx.currentTime;
    var src = ctx.createBufferSource();
    src.buffer = esc.buf;
    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = strong ? 2100 : 2700;
    bp.Q.value = 1.1;
    var g = ctx.createGain();
    g.gain.value = strong ? 0.17 : 0.11;
    src.connect(bp); bp.connect(g); g.connect(ctx.destination);
    src.start(now);
    src.stop(now + 0.07);
    // a low body under the tick, like a case resonating
    var osc = ctx.createOscillator();
    var og = ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(strong ? 186 : 172, now);
    og.gain.setValueAtTime(0.045, now);
    og.gain.exponentialRampToValueAtTime(0.0001, now + 0.05);
    osc.connect(og); og.connect(ctx.destination);
    osc.start(now); osc.stop(now + 0.06);
  }
  function startEsc() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) { toast('This browser has no Web Audio'); return; }
    try {
      if (!esc.ctx) { esc.ctx = new AC(); esc.buf = makeBuffer(esc.ctx); }
    } catch (err) {
      toast('The audio device is not available here');
      return;
    }
    if (esc.ctx.state === 'suspended' && esc.ctx.resume) esc.ctx.resume().catch(function () {});
    if (!esc.timer) {
      var n = 0;
      beat(true); n++;
      esc.timer = setInterval(function () { beat(n % 2 === 1); n++; }, 200);
    }
    esc.on = true;
    btn.setAttribute('aria-pressed', 'true');
    if (label) label.textContent = 'Escapement on';
  }
  function stopEsc() {
    if (esc.timer) { clearInterval(esc.timer); esc.timer = null; }
    esc.on = false;
    if (btn) btn.setAttribute('aria-pressed', 'false');
    if (label) label.textContent = 'Escapement off';
  }
  if (btn) {
    btn.addEventListener('click', function () {
      if (esc.on) { stopEsc(); toast('Escapement off — the bench is quiet'); }
      else { startEsc(); toast('Escapement on · 18 000 vph · five beats a second'); }
    });
  }
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && esc.on) { stopEsc(); toast('Escapement paused while the tab is hidden'); }
  });

  /* ------------------------------------------------------- pointer tilt */
  window.VSP.tilt = function (stage, world, depth) {
    if (!stage || !world) return;
    if (reduce.matches || !fine.matches) return;
    var raf = null, tx = 0, ty = 0;
    function apply() {
      raf = null;
      world.style.setProperty('--ry', (ty * 3.4).toFixed(2) + 'deg');
      world.style.setProperty('--rx', (-tx * 2.6).toFixed(2) + 'deg');
      if (depth) depth(tx, ty);
    }
    stage.addEventListener('pointermove', function (e) {
      var r = stage.getBoundingClientRect();
      tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });
    stage.addEventListener('pointerleave', function () {
      tx = 0; ty = 0;
      if (!raf) raf = requestAnimationFrame(apply);
    });
  };

  /* --------------------------------------------------- scroll parallax */
  window.VSP.parallax = function (host, layers) {
    if (!host || reduce.matches) return;
    var raf = null;
    function run() {
      raf = null;
      var r = host.getBoundingClientRect();
      var p = Math.min(1, Math.max(0, -r.top / Math.max(1, r.height)));
      layers.forEach(function (l) {
        l.el.style.setProperty(l.varName, (p * l.factor).toFixed(1) + 'px');
      });
    }
    window.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(run); }, { passive: true });
    window.addEventListener('resize', function () { if (!raf) raf = requestAnimationFrame(run); });
    run();
  };
})();
