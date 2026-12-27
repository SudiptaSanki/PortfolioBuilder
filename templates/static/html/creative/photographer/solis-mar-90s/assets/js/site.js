/* ==========================================================================
   site.js — shared: drawer, SF clock, scroll progress, reveal, shutter sound
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  d.documentElement.classList.add('js');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- scroll progress ---------------- */
  var bar = d.querySelector('[data-progress]');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      ticking = false;
      if (bar) {
        var h = d.documentElement.scrollHeight - window.innerHeight;
        var p = h > 0 ? (window.scrollY / h) : 0;
        bar.style.width = Math.min(1, Math.max(0, p)) * 100 + '%';
      }
      if (typeof window.SMonScroll === 'function') window.SMonScroll();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- studio clock (San Francisco) ---------------- */
  var clockEls = d.querySelectorAll('[data-clock]');
  if (clockEls.length) {
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'America/Los_Angeles', hour12: false,
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
    } catch (e) { fmt = null; }
    var tick = function () {
      var t = fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 8);
      clockEls.forEach(function (el) {
        el.textContent = (el.getAttribute('data-clock-prefix') || 'SF ') + t;
      });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------------- drawer ---------------- */
  var drawer = d.querySelector('[data-drawer]');
  var backdrop = d.querySelector('[data-backdrop]');
  var openBtns = d.querySelectorAll('[data-menu-open]');
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = d.activeElement;
    drawer.setAttribute('data-open', 'true');
    drawer.setAttribute('aria-hidden', 'false');
    if (backdrop) { backdrop.hidden = false; backdrop.setAttribute('data-open', 'true'); }
    d.body.style.overflow = 'hidden';
    openBtns.forEach(function (b) { b.setAttribute('aria-expanded', 'true'); });
    var first = drawer.querySelector('[data-menu-close]');
    if (first) first.focus();
  }
  function closeDrawer() {
    if (!drawer) return;
    drawer.setAttribute('data-open', 'false');
    drawer.setAttribute('aria-hidden', 'true');
    if (backdrop) { backdrop.setAttribute('data-open', 'false'); }
    d.body.style.overflow = '';
    openBtns.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    window.setTimeout(function () { if (backdrop && backdrop.getAttribute('data-open') === 'false') backdrop.hidden = true; }, 320);
  }
  openBtns.forEach(function (b) { b.addEventListener('click', openDrawer); });
  d.querySelectorAll('[data-menu-close]').forEach(function (b) {
    b.addEventListener('click', function (e) { e.preventDefault(); closeDrawer(); });
  });
  if (backdrop) backdrop.addEventListener('click', closeDrawer);
  d.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.getAttribute('data-open') === 'true') closeDrawer();
    if (e.key === 'Tab' && drawer && drawer.getAttribute('data-open') === 'true') {
      var f = drawer.querySelectorAll('a[href],button:not([disabled])');
      if (!f.length) return;
      var firstEl = f[0], lastEl = f[f.length - 1];
      if (e.shiftKey && d.activeElement === firstEl) { e.preventDefault(); lastEl.focus(); }
      else if (!e.shiftKey && d.activeElement === lastEl) { e.preventDefault(); firstEl.focus(); }
    }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1040 && drawer && drawer.getAttribute('data-open') === 'true') closeDrawer();
  });

  /* ---------------- shutter sound (opt-in) ---------------- */
  var audio = null;
  var soundOn = false;
  var soundBtns = d.querySelectorAll('[data-sound]');

  function ctx() {
    if (!audio) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audio = new AC();
    }
    if (audio.state === 'suspended') audio.resume();
    return audio;
  }
  function shutter() {
    if (!soundOn) return;
    var ac = ctx();
    if (!ac) return;
    var now = ac.currentTime;
    var len = 0.16;
    var buf = ac.createBuffer(1, Math.ceil(ac.sampleRate * len), ac.sampleRate);
    var data = buf.getChannelData(0);
    for (var i = 0; i < data.length; i++) {
      var t = i / data.length;
      data[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 2.6);
    }
    var src = ac.createBufferSource();
    src.buffer = buf;
    var bp = ac.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 2200; bp.Q.value = 1.1;
    var g = ac.createGain();
    g.gain.setValueAtTime(0.28, now);
    g.gain.exponentialRampToValueAtTime(0.0008, now + len);
    src.connect(bp).connect(g).connect(ac.destination);
    src.start(now);

    var osc = ac.createOscillator();
    var og = ac.createGain();
    osc.type = 'square'; osc.frequency.setValueAtTime(180, now);
    osc.frequency.exponentialRampToValueAtTime(70, now + 0.07);
    og.gain.setValueAtTime(0.06, now);
    og.gain.exponentialRampToValueAtTime(0.0005, now + 0.09);
    osc.connect(og).connect(ac.destination);
    osc.start(now); osc.stop(now + 0.1);
  }
  window.SMsfx = shutter;

  function paintSound() {
    soundBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
      var lab = b.querySelector('[data-sound-label]');
      if (lab) lab.textContent = soundOn ? 'Sound on' : 'Sound off';
    });
  }
  soundBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      soundOn = !soundOn;
      paintSound();
      if (soundOn) { ctx(); shutter(); }
    });
  });
  paintSound();

  /* ---------------- reveal on scroll ---------------- */
  var revealEls = d.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---------------- clipboard helper ---------------- */
  window.SMcopy = function (text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallback(text); });
    }
    return Promise.resolve(fallback(text));
    function fallback(t) {
      var ta = d.createElement('textarea');
      ta.value = t;
      ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;top:-1000px;left:0;opacity:0';
      d.body.appendChild(ta);
      ta.select();
      var ok = false;
      try { ok = d.execCommand('copy'); } catch (e) { ok = false; }
      d.body.removeChild(ta);
      return ok;
    }
  };
})();
