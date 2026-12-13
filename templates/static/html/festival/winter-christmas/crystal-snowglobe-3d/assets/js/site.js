/* FROSTVALE — shared shell: header, drawer, audio chime, reveals, small helpers. */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------------------------------------------------------- header */
  var head = doc.querySelector('.site-head');
  function onScroll() {
    if (!head) return;
    head.classList.toggle('is-scrolled', window.scrollY > 12);
  }
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ---------------------------------------------------------------- drawer */
  var drawer = doc.querySelector('[data-drawer]');
  var openers = doc.querySelectorAll('[data-drawer-open]');
  var closeEls = doc.querySelectorAll('[data-drawer-close]');
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = doc.activeElement;
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    root.style.overflow = 'hidden';
    var first = drawer.querySelector('a, button');
    if (first) first.focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    root.style.overflow = '';
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  Array.prototype.forEach.call(openers, function (el) {
    el.addEventListener('click', function () { openDrawer(); });
  });
  Array.prototype.forEach.call(closeEls, function (el) {
    el.addEventListener('click', closeDrawer);
  });
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('[data-drawer-close]') || e.target.classList.contains('drawer__scrim')) closeDrawer();
      if (e.target.closest('.drawer__links a')) closeDrawer();
    });
    drawer.addEventListener('keydown', function (e) {
      if (e.key !== 'Tab') return;
      var focusables = drawer.querySelectorAll('a[href], button:not([disabled])');
      if (!focusables.length) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
    });
  }
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeDrawer();
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 980) closeDrawer();
  });

  /* ---------------------------------------------------------------- audio */
  /* A small music-box voice. Silent until the visitor turns it on. */
  var audio = (function () {
    var ctx = null;
    var master = null;
    var verb = null;
    var enabled = false;
    try { enabled = window.localStorage.getItem('fv-audio') === 'on'; } catch (err) { /* private mode */ }

    function build() {
      if (ctx) return ctx;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.0;
      master.connect(ctx.destination);

      verb = ctx.createConvolver();
      var len = Math.floor(ctx.sampleRate * 1.9);
      var ir = ctx.createBuffer(2, len, ctx.sampleRate);
      for (var c = 0; c < 2; c++) {
        var data = ir.getChannelData(c);
        for (var i = 0; i < len; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3.1);
        }
      }
      verb.buffer = ir;
      var wet = ctx.createGain();
      wet.gain.value = 0.34;
      verb.connect(wet);
      wet.connect(master);
      return ctx;
    }

    function note(freq, at, dur, gain) {
      if (!ctx) return;
      var osc = ctx.createOscillator();
      var osc2 = ctx.createOscillator();
      var g = ctx.createGain();
      var g2 = ctx.createGain();
      osc.type = 'sine';
      osc2.type = 'triangle';
      osc.frequency.value = freq;
      osc2.frequency.value = freq * 2.001;
      g2.gain.value = 0.16;
      osc.connect(g); osc2.connect(g2); g2.connect(g);
      g.connect(master);
      if (verb) g.connect(verb);
      var t = ctx.currentTime + at;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.start(t); osc2.start(t);
      osc.stop(t + dur + 0.05); osc2.stop(t + dur + 0.05);
    }

    var SONGS = {
      cabin: [523.25, 659.25, 783.99, 1046.5],
      snowman: [587.33, 739.99, 880.0, 1174.66],
      starlight: [493.88, 622.25, 739.99, 987.77],
      gold: [659.25, 830.61, 987.77, 1318.51],
      shake: [1318.51, 1174.66, 987.77, 830.61, 659.25]
    };

    function play(name) {
      if (!enabled) return;
      build();
      if (!ctx) return;
      if (ctx.state === 'suspended') ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.55, ctx.currentTime, 0.08);
      var seq = SONGS[name] || SONGS.cabin;
      var step = name === 'shake' ? 0.075 : 0.115;
      for (var i = 0; i < seq.length; i++) {
        note(seq[i], i * step, name === 'shake' ? 0.55 : 1.5, name === 'shake' ? 0.18 : 0.22);
      }
    }

    function setEnabled(next) {
      enabled = !!next;
      try { window.localStorage.setItem('fv-audio', enabled ? 'on' : 'off'); } catch (err) { /* ignore */ }
      var btns = doc.querySelectorAll('[data-audio-toggle]');
      Array.prototype.forEach.call(btns, function (b) {
        b.setAttribute('aria-pressed', enabled ? 'true' : 'false');
        var label = b.querySelector('[data-audio-label]');
        if (label) label.textContent = enabled ? 'Sound on' : 'Sound off';
      });
      if (enabled) {
        build();
        if (ctx && ctx.state === 'suspended') ctx.resume();
        play('cabin');
      } else if (ctx) {
        master.gain.setTargetAtTime(0.0, ctx.currentTime, 0.12);
      }
    }

    function toggle() { setEnabled(!enabled); }

    doc.addEventListener('click', function (e) {
      if (e.target.closest('[data-audio-toggle]')) toggle();
    });

    /* reflect stored state on load */
    Array.prototype.forEach.call(doc.querySelectorAll('[data-audio-toggle]'), function (b) {
      b.setAttribute('aria-pressed', enabled ? 'true' : 'false');
      var label = b.querySelector('[data-audio-label]');
      if (label) label.textContent = enabled ? 'Sound on' : 'Sound off';
    });

    return {
      play: play,
      toggle: toggle,
      get enabled() { return enabled; }
    };
  })();

  /* ---------------------------------------------------------------- reveal */
  var revealEls = doc.querySelectorAll('.reveal');
  if (!reduced && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(revealEls, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(revealEls, function (el) { el.classList.add('is-in'); });
  }

  /* ---------------------------------------------------------------- year */
  Array.prototype.forEach.call(doc.querySelectorAll('[data-year]'), function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  window.Frostvale = {
    audio: audio,
    reducedMotion: reduced,
    drawer: { open: openDrawer, close: closeDrawer }
  };
})();
