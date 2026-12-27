/* ==========================================================================
   LYRA & LENS — site.js
   Shared behaviour: nav drawer, opt-in flash-capacitor Web Audio,
   scroll reveal, footer year. No dependencies, no build step.
   ========================================================================== */
(function () {
  'use strict';

  var doc = document;
  var root = doc.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------------------- drawer --- */
  var drawer = doc.querySelector('[data-drawer]');
  var burger = doc.querySelector('[data-burger]');

  function drawerFocusables() {
    if (!drawer) return [];
    return Array.prototype.slice
      .call(drawer.querySelectorAll('a[href], button:not([disabled])'))
      .filter(function (el) { return el.offsetParent !== null; });
  }

  function openDrawer() {
    if (!drawer || !burger) return;
    drawer.dataset.open = 'true';
    drawer.removeAttribute('aria-hidden');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    doc.body.classList.add('is-locked');
    var first = drawer.querySelector('[data-drawer-close]');
    if (first) first.focus();
  }

  function closeDrawer() {
    if (!drawer || !burger) return;
    var wasOpen = drawer.dataset.open === 'true';
    drawer.dataset.open = 'false';
    drawer.setAttribute('aria-hidden', 'true');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    doc.body.classList.remove('is-locked');
    if (wasOpen) burger.focus();
  }

  if (burger) {
    burger.addEventListener('click', function () {
      if (drawer.dataset.open === 'true') closeDrawer();
      else openDrawer();
    });
  }
  if (drawer) {
    var closers = drawer.querySelectorAll('[data-drawer-close], .drawer__veil');
    Array.prototype.forEach.call(closers, function (el) {
      el.addEventListener('click', closeDrawer);
    });
    Array.prototype.forEach.call(drawer.querySelectorAll('a[href]'), function (a) {
      a.addEventListener('click', function () { closeDrawer(); });
    });
    doc.addEventListener('keydown', function (e) {
      if (drawer.dataset.open !== 'true') return;
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
      if (e.key === 'Tab') {
        var list = drawerFocusables();
        if (!list.length) return;
        var first = list[0], last = list[list.length - 1];
        if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 860 && drawer.dataset.open === 'true') closeDrawer();
    });
  }

  /* -------------------------------------------------------------- sound --- */
  var Sound = (function () {
    var ctx = null, master = null, whineGain = null, buffer = null;
    var on = false, failed = false;

    function build() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) { failed = true; return false; }
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.0001;
      master.connect(ctx.destination);

      // slow-charging flash capacitor: a high sine plus a mains hum
      var whine = ctx.createOscillator();
      whine.type = 'sine';
      whine.frequency.value = 7200;
      whineGain = ctx.createGain();
      whineGain.gain.value = 0.0075;
      var lp = ctx.createBiquadFilter();
      lp.type = 'lowpass';
      lp.frequency.value = 9000;
      whine.connect(whineGain).connect(lp).connect(master);
      whine.start();

      var hum = ctx.createOscillator();
      hum.type = 'sine';
      hum.frequency.value = 58;
      var humGain = ctx.createGain();
      humGain.gain.value = 0.03;
      hum.connect(humGain).connect(master);
      hum.start();

      var lfo = ctx.createOscillator();
      lfo.frequency.value = 0.13;
      var lfoGain = ctx.createGain();
      lfoGain.gain.value = 0.004;
      lfo.connect(lfoGain).connect(whineGain.gain);
      lfo.start();

      var len = Math.floor(ctx.sampleRate * 0.085);
      buffer = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = buffer.getChannelData(0);
      for (var i = 0; i < len; i++) {
        data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 7);
      }
      return true;
    }

    function ramp(to, seconds) {
      if (!master || !ctx) return;
      var now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(Math.max(master.gain.value, 0.0001), now);
      master.gain.linearRampToValueAtTime(to, now + seconds);
    }

    function click(strength) {
      if (!on || !ctx || !buffer) return;
      var src = ctx.createBufferSource();
      src.buffer = buffer;
      var bp = ctx.createBiquadFilter();
      bp.type = 'bandpass';
      bp.frequency.value = 2400;
      bp.Q.value = 0.9;
      var g = ctx.createGain();
      g.gain.value = 0.5 * (strength || 1);
      src.connect(bp).connect(g).connect(master);
      src.start();

      var tick = ctx.createOscillator();
      tick.type = 'square';
      tick.frequency.value = 1450;
      var tg = ctx.createGain();
      tg.gain.setValueAtTime(0.09 * (strength || 1), ctx.currentTime);
      tg.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.05);
      tick.connect(tg).connect(master);
      tick.start();
      tick.stop(ctx.currentTime + 0.06);
    }

    function sync() {
      Array.prototype.forEach.call(doc.querySelectorAll('[data-sound]'), function (btn) {
        btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        var label = btn.querySelector('[data-sound-label]');
        if (label) label.textContent = on ? 'Sound on' : 'Sound off';
        btn.setAttribute('aria-label', on ? 'Turn studio sound off' : 'Turn studio sound on');
      });
    }

    function toggle() {
      if (failed) return false;
      if (!ctx && !build()) return false;
      on = !on;
      if (on) {
        if (ctx.state === 'suspended') ctx.resume();
        ramp(0.85, 0.6);
        click(1);
      } else {
        ramp(0.0001, 0.25);
      }
      sync();
      return on;
    }

    return {
      toggle: toggle,
      click: click,
      sync: sync,
      isOn: function () { return on; }
    };
  })();

  Array.prototype.forEach.call(doc.querySelectorAll('[data-sound]'), function (btn) {
    btn.addEventListener('click', function () { Sound.toggle(); });
  });

  function hasControlAncestor(el) {
    var n = el;
    while (n && n !== doc.body) {
      if (n.hasAttribute && (n.hasAttribute('data-sound') || n.hasAttribute('data-no-click'))) return true;
      n = n.parentElement;
    }
    return false;
  }

  doc.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var hit = t.closest('a[href], button, .sheet__flip, summary');
    if (!hit) return;
    if (hasControlAncestor(hit)) return;
    Sound.click(0.85);
  }, true);

  /* ------------------------------------------------------------- reveal --- */
  var revealables = doc.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduced) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    Array.prototype.forEach.call(revealables, function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(revealables, function (el) { el.classList.add('in'); });
  }

  /* --------------------------------------------------------------- misc --- */
  Array.prototype.forEach.call(doc.querySelectorAll('[data-year]'), function (el) {
    el.textContent = String(new Date().getFullYear());
  });

  window.LL = {
    reduced: reduced,
    sound: Sound,
    closeDrawer: closeDrawer
  };

  root.classList.add('js-ready');
})();
