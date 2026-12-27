/* ==========================================================================
   site.js — Klangwerk 11 shared: progress, Leipzig clock, drawer, reveal,
   clipboard + toast, opt-in Web Audio polyphonic pad, shared VU meters
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------------- scroll progress + page hook ---------------- */
  var bar = d.querySelector('[data-progress]');
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function () {
      ticking = false;
      if (bar) {
        var h = d.documentElement.scrollHeight - window.innerHeight;
        var p = h > 0 ? (window.scrollY / h) : 0;
        bar.style.width = (Math.min(1, Math.max(0, p)) * 100) + '%';
      }
      if (typeof window.KWonScroll === 'function') window.KWonScroll();
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------------- Leipzig clock ---------------- */
  var clockEls = d.querySelectorAll('[data-clock]');
  if (clockEls.length) {
    var fmt = null;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Europe/Berlin', hour12: false,
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
    } catch (e) { fmt = null; }
    var tick = function () {
      var t = fmt ? fmt.format(new Date()) : new Date().toTimeString().slice(0, 8);
      clockEls.forEach(function (el) {
        el.textContent = (el.getAttribute('data-clock-prefix') || 'LE ') + t;
      });
    };
    tick();
    setInterval(tick, 1000);
  }

  /* ---------------- toast + clipboard ---------------- */
  var toastEl = d.querySelector('[data-toast]');
  var toastText = d.querySelector('[data-toast-text]');
  var toastTimer = null;
  window.KWtoast = function (text) {
    if (!toastEl || !toastText) return;
    toastText.textContent = text;
    toastEl.setAttribute('data-open', 'true');
    if (toastTimer) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      toastEl.setAttribute('data-open', 'false');
    }, 2600);
  };
  window.KWcopy = function (text) {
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
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).then(function () { return true; }).catch(function () { return fallback(text); });
    }
    return Promise.resolve(fallback(text));
  };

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
    if (backdrop) backdrop.setAttribute('data-open', 'false');
    d.body.style.overflow = '';
    openBtns.forEach(function (b) { b.setAttribute('aria-expanded', 'false'); });
    if (lastFocus && lastFocus.focus) lastFocus.focus();
    window.setTimeout(function () {
      if (backdrop && backdrop.getAttribute('data-open') === 'false') backdrop.hidden = true;
    }, 320);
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

  /* ---------------- reveal on scroll ---------------- */
  var revealEls = d.querySelectorAll('[data-reveal]');
  if (revealEls.length) {
    if ('IntersectionObserver' in window && !reduce) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) {
            en.target.classList.add('is-in');
            io.unobserve(en.target);
          }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
      revealEls.forEach(function (el) { io.observe(el); });
    } else {
      revealEls.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ==========================================================================
     Web Audio — opt-in polyphonic pad + filter (never autoplays)
     ========================================================================== */
  var AC = window.AudioContext || window.webkitAudioContext;
  var engine = null;
  var padOn = false;
  var padState = { cutoff: 1240, resonance: 4.2, drive: 6, env: true };
  var changeFns = [];

  var CHORDS = [
    [48, 55, 59, 62, 64, 67],   // Cmaj9
    [45, 52, 55, 59, 60, 64],   // Am9
    [41, 48, 52, 55, 57, 60],   // Fmaj9
    [43, 50, 53, 57, 60, 62]    // G9sus
  ];
  function hz(midi) { return 440 * Math.pow(2, (midi - 69) / 12); }

  function buildEngine() {
    if (engine) return engine;
    if (!AC) return null;
    var ctx;
    try { ctx = new AC(); } catch (e) { return null; }

    var master = ctx.createGain();
    master.gain.value = 0.0001;
    var analyser = ctx.createAnalyser();
    analyser.fftSize = 512;
    analyser.smoothingTimeConstant = 0.75;
    master.connect(analyser);
    analyser.connect(ctx.destination);

    /* two cascaded low-pass stages = 24 dB/oct ladder feel */
    var filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = padState.cutoff;
    filter.Q.value = padState.resonance;
    var filter2 = ctx.createBiquadFilter();
    filter2.type = 'lowpass';
    filter2.frequency.value = padState.cutoff;
    filter2.Q.value = 0.7071;

    var shaper = ctx.createWaveShaper();
    shaper.oversample = '2x';
    function curveFor(db) {
      var n = 1024, c = new Float32Array(n), k = 1 + Math.pow(10, db / 20) * 0.9;
      for (var i = 0; i < n; i++) {
        var x = (i / (n - 1)) * 2 - 1;
        c[i] = Math.tanh(k * x) / Math.tanh(k);
      }
      return c;
    }
    shaper.curve = curveFor(padState.drive);

    filter.connect(filter2);
    filter2.connect(shaper);
    shaper.connect(master);

    /* slow envelope-style modulation of cutoff */
    var lfo = ctx.createOscillator();
    lfo.type = 'sine';
    lfo.frequency.value = 0.13;
    var lfoGain = ctx.createGain();
    lfoGain.gain.value = padState.env ? Math.min(padState.cutoff * 0.42, 5200) : 0;
    lfo.connect(lfoGain);
    lfoGain.connect(filter.frequency);
    lfoGain.connect(filter2.frequency);
    lfo.start();

    /* six two-oscillator voices */
    var voices = [];
    for (var v = 0; v < 6; v++) {
      var vg = ctx.createGain();
      vg.gain.value = 0.05;
      var o1 = ctx.createOscillator();
      o1.type = 'sawtooth';
      var o2 = ctx.createOscillator();
      o2.type = 'triangle';
      o1.detune.value = -6;
      o2.detune.value = 7;
      o1.connect(vg); o2.connect(vg);
      vg.connect(filter);
      o1.start(); o2.start();
      voices.push({ g: vg, o1: o1, o2: o2 });
    }

    var chordIndex = 0;
    function setChord(i) {
      var notes = CHORDS[i % CHORDS.length];
      var t = ctx.currentTime + 0.06;
      voices.forEach(function (vc, n) {
        var f = hz(notes[n]);
        vc.o1.frequency.setTargetAtTime(f, t, 0.5);
        vc.o2.frequency.setTargetAtTime(f, t, 0.5);
      });
    }
    setChord(0);

    engine = {
      ctx: ctx, master: master, analyser: analyser, filter: filter, filter2: filter2, shaper: shaper,
      lfo: lfo, lfoGain: lfoGain, voices: voices, chordTimer: null,
      curveFor: curveFor, setChord: setChord,
      advanceChord: function () { chordIndex++; setChord(chordIndex); },
      buf: new Uint8Array(analyser.fftSize)
    };
    return engine;
  }

  function applyParams() {
    if (!engine) return;
    var t = engine.ctx.currentTime;
    engine.filter.frequency.setTargetAtTime(padState.cutoff, t, 0.05);
    engine.filter.Q.setTargetAtTime(padState.resonance, t, 0.05);
    engine.filter2.frequency.setTargetAtTime(padState.cutoff, t, 0.05);
    engine.filter2.Q.setTargetAtTime(0.7071, t, 0.05);
    engine.shaper.curve = engine.curveFor(padState.drive);
    engine.lfoGain.gain.setTargetAtTime(padState.env ? Math.min(padState.cutoff * 0.42, 5200) : 0, t, 0.08);
  }

  function paintSound() {
    d.querySelectorAll('[data-sound]').forEach(function (b) {
      b.setAttribute('aria-pressed', padOn ? 'true' : 'false');
      var lab = b.querySelector('[data-sound-label]');
      if (lab) lab.textContent = padOn ? 'Pad on' : 'Pad off';
    });
    changeFns.forEach(function (fn) { try { fn(padOn); } catch (e) {} });
  }

  function padOnFn() {
    var e = buildEngine();
    if (!e) { window.KWtoast('Audio is not available in this browser.'); return; }
    try {
      if (e.ctx.state === 'suspended') e.ctx.resume();
      var t = e.ctx.currentTime;
      e.master.gain.cancelScheduledValues(t);
      e.master.gain.setValueAtTime(Math.max(e.master.gain.value, 0.0001), t);
      e.master.gain.exponentialRampToValueAtTime(0.19, t + 0.9);
      if (!e.chordTimer) {
        e.chordTimer = window.setInterval(function () {
          if (!padOn) return;
          e.advanceChord();
        }, 4600);
      }
    } catch (err) { /* no audio device */ }
    padOn = true;
    applyParams();
    paintSound();
  }

  function padOffFn() {
    padOn = false;
    if (engine) {
      try {
        var t = engine.ctx.currentTime;
        engine.master.gain.cancelScheduledValues(t);
        engine.master.gain.setTargetAtTime(0.0001, t, 0.12);
      } catch (err) {}
    }
    paintSound();
  }

  window.KWaudio = {
    toggle: function () { if (padOn) padOffFn(); else padOnFn(); },
    on: padOnFn,
    off: padOffFn,
    isOn: function () { return padOn; },
    setParams: function (p) {
      if (!p) return;
      if (typeof p.cutoff === 'number') padState.cutoff = Math.max(20, Math.min(18000, p.cutoff));
      if (typeof p.resonance === 'number') padState.resonance = Math.max(0.4, Math.min(18, p.resonance));
      if (typeof p.drive === 'number') padState.drive = Math.max(0, Math.min(18, p.drive));
      if (typeof p.env === 'boolean') padState.env = p.env;
      applyParams();
    },
    getParams: function () { return { cutoff: padState.cutoff, resonance: padState.resonance, drive: padState.drive, env: padState.env }; },
    level: function () {
      if (!padOn || !engine) return 0;
      try {
        engine.analyser.getByteTimeDomainData(engine.buf);
        var sum = 0;
        for (var i = 0; i < engine.buf.length; i++) {
          var x = (engine.buf[i] - 128) / 128;
          sum += x * x;
        }
        var rms = Math.sqrt(sum / engine.buf.length);
        return Math.max(0, Math.min(1, rms * 4.2));
      } catch (e) { return 0; }
    },
    onChange: function (fn) { if (typeof fn === 'function') changeFns.push(fn); }
  };

  d.querySelectorAll('[data-sound]').forEach(function (b) {
    b.addEventListener('click', function () { window.KWaudio.toggle(); });
  });
  paintSound();

  /* ==========================================================================
     Shared VU meters + LED ladders
     ========================================================================== */
  var meters = Array.prototype.slice.call(d.querySelectorAll('[data-vu]'));
  var ledSets = Array.prototype.slice.call(d.querySelectorAll('[data-leds]'));
  if ((meters.length || ledSets.length) && !reduce) {
    var needle = -30, t0 = performance.now(), lastMeter = 0, metersVisible = true;
    if ('IntersectionObserver' in window) {
      metersVisible = !!(((meters[0] || ledSets[0]).getBoundingClientRect().top < window.innerHeight) && ((meters[0] || ledSets[0]).getBoundingClientRect().bottom > 0));
      var mo = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) { metersVisible = en.isIntersecting; });
      }, { rootMargin: '80px' });
      meters.forEach(function (el) { mo.observe(el); });
      ledSets.forEach(function (el) { mo.observe(el); });
    }
    function meterLoop(now) {
      if (now - lastMeter < 45) { window.requestAnimationFrame(meterLoop); return; }
      lastMeter = now;
      if (d.hidden || !metersVisible) { window.requestAnimationFrame(meterLoop); return; }
      var level = window.KWaudio ? window.KWaudio.level() : 0;
      var t = (now - t0) / 1000;
      var target;
      if (padOn) target = -44 + Math.min(1, level) * 84;
      else target = -20 + Math.sin(t * 0.8) * 9 + Math.sin(t * 0.37) * 4;
      needle += (target - needle) * 0.09;
      meters.forEach(function (el) { el.style.setProperty('--needle', needle.toFixed(1) + 'deg'); });
      var lit = padOn ? Math.round(Math.max(0, Math.min(1, level)) * 10)
                      : Math.max(1, Math.round(3 + Math.sin(t * 0.9) * 1.4 + Math.sin(t * 0.41) * 0.9));
      ledSets.forEach(function (el) {
        el.style.setProperty('--lit', String(lit));
        var kids = el.children;
        for (var k = 0; k < kids.length; k++) kids[k].classList.toggle('is-lit', k < lit);
      });
      window.requestAnimationFrame(meterLoop);
    }
    window.requestAnimationFrame(meterLoop);
  } else if (meters.length) {
    meters.forEach(function (el) { el.style.setProperty('--needle', '-28deg'); });
  }
})();
