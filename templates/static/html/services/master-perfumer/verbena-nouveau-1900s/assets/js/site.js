/* ==========================================================================
   MAISON VERBENA — site.js
   Shared chrome: header, mobile drawer, ornaments, reveal, toast, sound engine
   (opt-in Web Audio glass-chime + conservatory ambience — default OFF)
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- Ornaments (inline SVG, injected into .orn[data-orn]) ---------- */
  var ORNAMENTS = {
    divider:
      '<svg viewBox="0 0 320 30" aria-hidden="true" focusable="false">' +
      '<g fill="none" stroke="currentColor" stroke-width="1.1" stroke-linecap="round">' +
      '<path d="M4 15 C28 15 44 4 68 8 C86 11 88 22 76 21 C66 20 68 10 82 12 C104 16 120 15 140 15"/>' +
      '<path d="M4 15 C28 15 44 26 68 22 C82 20 86 13 78 13" opacity=".45"/>' +
      '<path d="M316 15 C292 15 276 4 252 8 C234 11 232 22 244 21 C254 20 252 10 238 12 C216 16 200 15 180 15"/>' +
      '<path d="M316 15 C292 15 276 26 252 22 C238 20 234 13 242 13" opacity=".45"/>' +
      '</g>' +
      '<g transform="translate(160 15)">' +
      '<path d="M0 -8 L8 0 L0 8 L-8 0 Z" fill="currentColor"/>' +
      '<circle cx="17" cy="0" r="1.8" fill="currentColor"/><circle cx="-17" cy="0" r="1.8" fill="currentColor"/>' +
      '</g></svg>',

    whiplash:
      '<svg viewBox="0 0 600 420" aria-hidden="true" focusable="false">' +
      '<g fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round">' +
      '<path d="M-20 360 C120 330 190 210 160 120 C140 60 60 50 52 110 C46 160 110 178 138 140 C170 96 150 30 220 10"/>' +
      '<path d="M160 120 C220 160 290 120 330 70 C370 20 440 10 470 60 C494 100 456 140 424 118 C398 100 412 64 444 70"/>' +
      '<path d="M330 70 C300 120 250 170 200 240 C160 300 180 360 260 372 C330 382 372 330 344 288 C320 252 272 264 274 302"/>' +
      '<path d="M470 60 C500 120 560 150 620 120"/>' +
      '<path d="M200 240 C160 270 90 270 40 300"/>' +
      '</g>' +
      '<g fill="currentColor">' +
      '<circle cx="220" cy="10" r="3.2"/><circle cx="470" cy="60" r="3.2"/><circle cx="344" cy="288" r="3"/><circle cx="274" cy="302" r="2.2"/>' +
      '<ellipse cx="138" cy="140" rx="9" ry="4" transform="rotate(-32 138 140)" opacity=".8"/>' +
      '<ellipse cx="444" cy="70" rx="8" ry="3.6" transform="rotate(-20 444 70)" opacity=".8"/>' +
      '</g></svg>',

    stem:
      '<svg viewBox="0 0 120 300" aria-hidden="true" focusable="false">' +
      '<g fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round">' +
      '<path d="M60 300 C60 220 20 190 34 130 C44 86 88 80 92 44 C94 22 78 10 66 20"/>' +
      '<path d="M34 130 C56 150 92 140 104 110"/>' +
      '<path d="M28 200 C8 190 2 168 14 156"/>' +
      '</g><circle cx="66" cy="20" r="2.6" fill="currentColor"/></svg>'
  };

  function injectOrnaments() {
    var nodes = document.querySelectorAll('.orn[data-orn]');
    for (var i = 0; i < nodes.length; i++) {
      var key = nodes[i].getAttribute('data-orn');
      if (ORNAMENTS[key]) nodes[i].innerHTML = ORNAMENTS[key];
    }
  }

  /* ---------- Toast ---------- */
  var toastEl = null;
  var toastTimer = null;
  function toast(message) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = message;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('is-visible'); }, 2600);
  }

  /* ---------- Header scroll + mobile drawer ---------- */
  function initHeader() {
    var head = document.getElementById('siteHead');
    if (head) {
      var onScroll = function () {
        head.classList.toggle('is-scrolled', window.scrollY > 24);
      };
      onScroll();
      window.addEventListener('scroll', onScroll, { passive: true });
    }

    var toggle = document.getElementById('navToggle');
    var drawer = document.getElementById('mobileNav');
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.hidden = !open;
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Fermer le menu' : 'Ouvrir le menu');
      if (head) head.classList.toggle('is-open', open);
      document.body.style.overflow = open ? 'hidden' : '';
      if (open) {
        var first = drawer.querySelector('a, button');
        if (first) first.focus({ preventScroll: true });
      } else {
        toggle.focus({ preventScroll: true });
      }
    }

    toggle.addEventListener('click', function () {
      setOpen(drawer.hidden);
    });
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !drawer.hidden) setOpen(false);
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 980 && !drawer.hidden) {
        drawer.hidden = true;
        toggle.setAttribute('aria-expanded', 'false');
        if (head) head.classList.remove('is-open');
        document.body.style.overflow = '';
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  function initReveal() {
    var els = document.querySelectorAll('[data-reveal]');
    if (!els.length) return;
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce || !('IntersectionObserver' in window)) {
      for (var i = 0; i < els.length; i++) els[i].classList.add('is-in');
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -6% 0px' });
    for (var j = 0; j < els.length; j++) io.observe(els[j]);
  }

  /* ---------- Opt-in sound: conservatory air + glass chimes ---------- */
  var Sound = (function () {
    var ctx = null, master = null, chimeTimer = null, on = false, btn = null, stateEl = null;
    var SCALE = [587.33, 659.25, 739.99, 880.0, 987.77, 1174.66]; // D major pentatonic, glass register

    function build() {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      master.connect(ctx.destination);

      // Soft conservatory air (filtered brown noise) with a slow breeze LFO
      var len = ctx.sampleRate * 3;
      var buf = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = buf.getChannelData(0);
      var last = 0;
      for (var i = 0; i < len; i++) {
        var white = Math.random() * 2 - 1;
        last = (last + 0.02 * white) / 1.02;
        data[i] = last * 3.1;
      }
      var src = ctx.createBufferSource();
      src.buffer = buf; src.loop = true;
      var bp = ctx.createBiquadFilter();
      bp.type = 'bandpass'; bp.frequency.value = 560; bp.Q.value = 0.55;
      var ng = ctx.createGain(); ng.gain.value = 0.2;
      src.connect(bp); bp.connect(ng); ng.connect(master);
      src.start();
      var lfo = ctx.createOscillator(); lfo.frequency.value = 0.07;
      var lg = ctx.createGain(); lg.gain.value = 0.08;
      lfo.connect(lg); lg.connect(ng.gain); lfo.start();

      // Distant glasshouse drone (D-A-F#)
      [146.83, 220, 369.99].forEach(function (f, k) {
        var o = ctx.createOscillator(); o.type = 'sine'; o.frequency.value = f;
        var g = ctx.createGain(); g.gain.value = [0.05, 0.036, 0.02][k];
        o.connect(g); g.connect(master); o.start();
      });
      return true;
    }

    function chime() {
      if (!ctx || !on) return;
      var t = ctx.currentTime;
      var freq = SCALE[Math.floor(Math.random() * SCALE.length)];
      var pan = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
      if (pan) pan.pan.value = Math.random() * 1.2 - 0.6;

      [1, 2.76, 5.4].forEach(function (mult, idx) {
        var o = ctx.createOscillator();
        o.type = idx === 0 ? 'sine' : 'triangle';
        o.frequency.value = freq * mult;
        var g = ctx.createGain();
        var peak = [0.11, 0.035, 0.014][idx];
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + [3.2, 1.4, 0.7][idx]);
        o.connect(g);
        if (pan) { g.connect(pan); } else { g.connect(master); }
        o.start(t); o.stop(t + 3.4);
      });
      if (pan) pan.connect(master);
      chimeTimer = setTimeout(chime, 2400 + Math.random() * 3200);
    }

    function paint() {
      if (!btn) return;
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
      btn.setAttribute('aria-label', on ? 'Couper le son de la maison (ambiance verrière et chimes de verre)' : 'Éveiller le son de la maison (ambiance verrière et chimes de verre)');
      if (stateEl) stateEl.textContent = on ? 'Éveillé' : 'Éteint';
      btn.title = on ? 'Son éveillé — cliquer pour éteindre' : 'Son éteint — cliquer pour éveiller';
    }

    function toggle() {
      if (!ctx && !build()) return;
      on = !on;
      if (ctx.state === 'suspended') ctx.resume();
      var now = ctx.currentTime;
      master.gain.cancelScheduledValues(now);
      master.gain.setValueAtTime(master.gain.value, now);
      master.gain.linearRampToValueAtTime(on ? 0.72 : 0, now + (on ? 1.1 : 0.45));
      clearTimeout(chimeTimer);
      if (on) chimeTimer = setTimeout(chime, 900);
      paint();
      if (window.Verbena && window.Verbena.toast) {
        toast(on ? 'Son éveillé — verrière et chimes de verre' : 'Son éteint');
      }
    }

    function init() {
      btn = document.getElementById('soundToggle');
      if (!btn) return;
      stateEl = btn.querySelector('.sound-state');
      paint();
      btn.addEventListener('click', toggle);
    }

    return { init: init, toggle: toggle, isOn: function () { return on; } };
  })();

  /* ---------- Boot ---------- */
  function boot() {
    injectOrnaments();
    initHeader();
    initReveal();
    Sound.init();
    var years = document.querySelectorAll('[data-year]');
    for (var i = 0; i < years.length; i++) years[i].textContent = String(new Date().getFullYear());
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  window.Verbena = { toast: toast, sound: Sound };
})();
