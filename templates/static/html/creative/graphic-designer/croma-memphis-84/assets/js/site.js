/* ==========================================================================
   STUDIO CROMA 84 — site.js
   Shell behaviour shared by all four pages: header state, drawer, reveal,
   toasts, clipboard, and the opt-in two-operator FM pluck.
   ========================================================================== */
(function () {
  'use strict';

  /* ------------------------------------------------------------- header */
  var hdr = document.getElementById('hdr');
  function onScroll() {
    if (!hdr) return;
    hdr.dataset.scrolled = window.scrollY > 12 ? '1' : '0';
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ------------------------------------------------------- FM pluck ---- */
  var actx = null;
  var master = null;
  var soundOn = false;
  var toggles = document.querySelectorAll('.sound');

  function audio() {
    if (actx) return actx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
    master = actx.createGain();
    master.gain.value = 0.5;
    master.connect(actx.destination);
    return actx;
  }

  /* Two-operator FM: a sine carrier with a sine modulator at a non-integer
     ratio, both under a fast plucked envelope. Short, wooden, 1980s. */
  function pluck(freq, opts) {
    if (!soundOn) return;
    var a = audio();
    if (!a) return;
    opts = opts || {};
    var t0 = a.currentTime + (opts.delay || 0);
    var dur = opts.dur || 0.42;
    var peak = (opts.gain || 0.22);
    var ratio = opts.ratio || 2.01;
    var index = opts.index || 1.7;

    var carrier = a.createOscillator();
    var mod = a.createOscillator();
    var modGain = a.createGain();
    var amp = a.createGain();
    var filter = a.createBiquadFilter();

    carrier.type = 'sine';
    mod.type = 'sine';
    carrier.frequency.value = freq;
    mod.frequency.value = freq * ratio;
    modGain.gain.value = freq * index;

    filter.type = 'lowpass';
    filter.frequency.value = Math.min(9000, freq * 7);
    filter.Q.value = 0.6;

    mod.connect(modGain);
    modGain.connect(carrier.frequency);
    carrier.connect(filter);
    filter.connect(amp);
    amp.connect(master);

    amp.gain.setValueAtTime(0.0001, t0);
    amp.gain.exponentialRampToValueAtTime(peak, t0 + 0.006);
    amp.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);

    modGain.gain.setValueAtTime(freq * index, t0);
    modGain.gain.exponentialRampToValueAtTime(freq * index * 0.06, t0 + dur * 0.7);

    carrier.start(t0);
    mod.start(t0);
    carrier.stop(t0 + dur + 0.02);
    mod.stop(t0 + dur + 0.02);
  }

  function chord(freqs) {
    freqs.forEach(function (f, i) {
      pluck(f, { delay: i * 0.055, gain: 0.15, dur: 0.5 });
    });
  }

  Array.prototype.forEach.call(toggles, function (btn) {
    btn.addEventListener('click', function () {
      soundOn = !soundOn;
      btn.setAttribute('aria-pressed', soundOn ? 'true' : 'false');
      var label = btn.querySelector('[data-sound-label]');
      if (label) label.textContent = soundOn ? 'FM pluck on' : 'FM pluck off';
      if (soundOn) {
        var a = audio();
        if (a && a.state === 'suspended') a.resume();
        chord([329.63, 415.30, 493.88, 659.25]);
        toast('FM pluck on · two operators, no samples');
      } else {
        toast('FM pluck off');
      }
    });
  });

  /* -------------------------------------------------------------- toast */
  var box = document.getElementById('toasts');
  function toast(msg) {
    if (!box) return;
    var el = document.createElement('p');
    el.className = 'toast';
    el.textContent = msg;
    box.appendChild(el);
    setTimeout(function () {
      el.dataset.out = '1';
      setTimeout(function () { el.remove(); }, 300);
    }, 2600);
    while (box.children.length > 3) box.firstElementChild.remove();
  }

  /* ------------------------------------------------------------ clipboard */
  function copy(text, msg) {
    function done() { toast(msg || 'Copied'); }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(); });
    } else {
      fallback();
    }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.left = '-9999px';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); } catch (err) { toast('Copy blocked by the browser'); }
      ta.remove();
    }
  }

  /* -------------------------------------------------------------- drawer */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  var scrim = document.getElementById('scrim');
  var closeBtn = document.getElementById('drawerClose');
  var lastFocus = null;

  function drawerOpen() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.dataset.open = '1';
    drawer.removeAttribute('inert');
    scrim.hidden = false;
    requestAnimationFrame(function () { scrim.dataset.open = '1'; });
    if (burger) burger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    var first = drawer.querySelector('a, button');
    if (first) first.focus({ preventScroll: true });
    pluck(392, { gain: 0.14, dur: 0.3 });
  }
  function drawerClose() {
    if (!drawer) return;
    drawer.dataset.open = '0';
    scrim.dataset.open = '0';
    if (burger) burger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    setTimeout(function () { if (drawer.dataset.open === '0') scrim.hidden = true; }, 300);
    if (lastFocus) lastFocus.focus({ preventScroll: true });
    pluck(261.63, { gain: 0.11, dur: 0.24 });
  }
  if (burger) {
    burger.addEventListener('click', function () {
      if (drawer.dataset.open === '1') drawerClose();
      else drawerOpen();
    });
  }
  if (closeBtn) closeBtn.addEventListener('click', drawerClose);
  if (drawer) {
    Array.prototype.forEach.call(drawer.querySelectorAll('a'), function (link) {
      link.addEventListener('click', function () {
        if (drawer.dataset.open === '1') drawerClose();
      });
    });
  }
  if (scrim) scrim.addEventListener('click', drawerClose);
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && drawer && drawer.dataset.open === '1') drawerClose();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1080 && drawer && drawer.dataset.open === '1') drawerClose();
  });

  /* -------------------------------------------------------------- reveal */
  var reveals = document.querySelectorAll('[data-reveal]');
  if ('IntersectionObserver' in window && reveals.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) {
          en.target.classList.add('is-in');
          io.unobserve(en.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(reveals, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(reveals, function (el) { el.classList.add('is-in'); });
  }

  /* --------------------------------------------------------------- export */
  window.CRM = {
    toast: toast,
    copy: copy,
    pluck: pluck,
    chord: chord,
    isSoundOn: function () { return soundOn; },
    reduceMotion: window.matchMedia('(prefers-reduced-motion: reduce)').matches
  };
})();
