/* ============================================================================
   ATELIER KIRO · site.js
   Shared shell: drawer, opt-in tape hiss + shutter, scroll reveals, counters,
   Kyoto clock. No dependency, no build step. Loaded on all four pages.
   ========================================================================== */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DESKTOP = window.matchMedia('(min-width: 901px)');

  /* ---------------------------------------------------------------- sound -- */
  var Sound = (function () {
    var ctx = null;
    var master = null;
    var on = false;
    var built = false;
    var toggles = [];

    function build() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      try {
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0;
        master.connect(ctx.destination);

        // two seconds of brown-ish noise, looped — tape hiss, not white fuzz
        var len = Math.floor(ctx.sampleRate * 2);
        var buf = ctx.createBuffer(1, len, ctx.sampleRate);
        var data = buf.getChannelData(0);
        var last = 0;
        for (var i = 0; i < len; i++) {
          var w = Math.random() * 2 - 1;
          last = (last + 0.021 * w) / 1.021;
          data[i] = last * 3.1;
        }
        var noise = ctx.createBufferSource();
        noise.buffer = buf;
        noise.loop = true;

        var hp = ctx.createBiquadFilter();
        hp.type = 'highpass';
        hp.frequency.value = 440;

        var lp = ctx.createBiquadFilter();
        lp.type = 'lowpass';
        lp.frequency.value = 5200;

        var hiss = ctx.createGain();
        hiss.gain.value = 0.85;

        // a slow wobble in the filter reads as tape wow without a chorus effect
        var lfo = ctx.createOscillator();
        var lfoGain = ctx.createGain();
        lfo.frequency.value = 0.27;
        lfoGain.gain.value = 90;
        lfo.connect(lfoGain);
        lfoGain.connect(lp.frequency);
        lfo.start();

        noise.connect(hp);
        hp.connect(lp);
        lp.connect(hiss);
        hiss.connect(master);
        noise.start();
        built = true;
        return true;
      } catch (err) {
        return false;
      }
    }

    function burst(kind) {
      if (!on || !ctx) return;
      var now = ctx.currentTime;
      var dur = kind === 'shutter' ? 0.11 : 0.045;
      var len = Math.floor(ctx.sampleRate * dur);
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var d = buf.getChannelData(0);
      for (var i = 0; i < len; i++) {
        var t = i / len;
        d[i] = (Math.random() * 2 - 1) * Math.pow(1 - t, 3.4);
      }
      var src = ctx.createBufferSource();
      src.buffer = buf;
      var bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = kind === 'shutter' ? 2100 : 3400;
      bp.Q.value = kind === 'shutter' ? 0.9 : 1.6;
      var g = ctx.createGain();
      g.gain.value = kind === 'shutter' ? 0.5 : 0.28;
      src.connect(bp);
      bp.connect(g);
      g.connect(master);
      src.start(now);

      if (kind === 'shutter') {
        var osc = ctx.createOscillator();
        var og = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(132, now);
        osc.frequency.exponentialRampToValueAtTime(58, now + 0.09);
        og.gain.setValueAtTime(0.22, now);
        og.gain.exponentialRampToValueAtTime(0.0001, now + 0.1);
        osc.connect(og);
        og.connect(master);
        osc.start(now);
        osc.stop(now + 0.12);
      }
    }

    function paint() {
      toggles.forEach(function (b) {
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        var label = b.querySelector('[data-sound-label]');
        if (label) label.textContent = on ? 'Sound on' : 'Sound off';
      });
      try {
        window.localStorage.setItem('kiro-sound', on ? '1' : '0');
      } catch (e) {}
    }

    function toggle() {
      if (!built && !build()) return false;
      on = !on;
      if (ctx.state === 'suspended') ctx.resume();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(on ? 0.05 : 0, ctx.currentTime, on ? 0.35 : 0.18);
      if (on) burst('relay');
      paint();
      return on;
    }

    function register(buttons) {
      toggles = buttons.slice();
      var stored = null;
      try {
        stored = window.localStorage.getItem('kiro-sound');
      } catch (e) {}
      // never autoplay: a stored "on" only lights the switch; audio waits for a click
      if (stored === '1') {
        toggles.forEach(function (b) {
          b.setAttribute('aria-pressed', 'false');
        });
      }
      toggles.forEach(function (b) {
        b.addEventListener('click', toggle);
      });
    }

    return {
      register: register,
      toggle: toggle,
      click: burst,
      isOn: function () {
        return on;
      },
      level: function () {
        // used by the VU meters: a plausible drift tied to the hiss state
        return on ? 0.55 + Math.sin(Date.now() / 420) * 0.22 : 0;
      }
    };
  })();

  window.kiroSound = Sound;

  /* --------------------------------------------------------------- drawer -- */
  function initDrawer() {
    var drawer = document.querySelector('[data-drawer]');
    var burger = document.querySelector('[data-burger]');
    if (!drawer || !burger) return;

    function close(returnFocus) {
      document.body.classList.remove('drawer-open');
      burger.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      if (returnFocus) burger.focus();
    }
    function open() {
      document.body.classList.add('drawer-open');
      burger.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      var first = drawer.querySelector('a, button');
      if (first) first.focus({ preventScroll: true });
    }
    drawer.setAttribute('aria-hidden', 'true');
    burger.addEventListener('click', function () {
      if (document.body.classList.contains('drawer-open')) close(true);
      else open();
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) close(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && document.body.classList.contains('drawer-open')) close(true);
    });
    var onChange = function (e) {
      if (e.matches) close(false);
    };
    if (DESKTOP.addEventListener) DESKTOP.addEventListener('change', onChange);
    else if (DESKTOP.addListener) DESKTOP.addListener(onChange);
  }

  /* -------------------------------------------------------------- reveals -- */
  function initReveals() {
    var items = document.querySelectorAll('[data-rev], .step, .rule-grow');
    if (!items.length) return;
    if (reduce || !('IntersectionObserver' in window)) {
      items.forEach(function (el) {
        el.classList.add('is-in');
      });
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 }
    );
    items.forEach(function (el) {
      io.observe(el);
    });
  }

  /* ------------------------------------------------------------- counters -- */
  function initCounters() {
    var nodes = document.querySelectorAll('[data-count]');
    if (!nodes.length) return;

    function run(el) {
      var target = parseFloat(el.getAttribute('data-count'));
      var dec = parseInt(el.getAttribute('data-dec') || '0', 10);
      var suffix = el.getAttribute('data-suffix') || '';
      if (reduce) {
        el.textContent = target.toFixed(dec) + suffix;
        return;
      }
      var start = performance.now();
      var dur = 1500;
      function tick(now) {
        var t = Math.min(1, (now - start) / dur);
        var e = 1 - Math.pow(1 - t, 3);
        var v = target * e;
        el.textContent = v.toFixed(dec).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + suffix;
        if (t < 1) requestAnimationFrame(tick);
      }
      requestAnimationFrame(tick);
    }

    if (!('IntersectionObserver' in window)) {
      nodes.forEach(run);
      return;
    }
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) return;
          run(entry.target);
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    nodes.forEach(function (el) {
      io.observe(el);
    });
  }

  /* --------------------------------------------------------------- clocks -- */
  function initClocks() {
    var clocks = document.querySelectorAll('[data-clock]');
    if (!clocks.length) return;
    var fmt;
    try {
      fmt = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Tokyo',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
    } catch (e) {
      fmt = null;
    }
    function paint() {
      var t = fmt ? fmt.format(new Date()) : '--:--:--';
      clocks.forEach(function (el) {
        el.textContent = t;
      });
    }
    paint();
    setInterval(paint, 1000);
  }

  /* ----------------------------------------------------------------- year -- */
  function initYear() {
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  }

  /* ------------------------------------------------------------------ go --- */
  function boot() {
    Sound.register(Array.prototype.slice.call(document.querySelectorAll('[data-sound]')));
    initDrawer();
    initReveals();
    initCounters();
    initClocks();
    initYear();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
