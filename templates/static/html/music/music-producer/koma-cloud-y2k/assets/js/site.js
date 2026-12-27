/* ==========================================================================
   KOMA & CLOUD — site.js
   Shared shell: masthead fit, drawer, opt-in Web Audio, status strip,
   depth-stage parallax, reveal + counters.
   ========================================================================== */
(function () {
  'use strict';
  var doc = document;
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ------------------------------------------------ masthead fit (edge to edge) */
  var wordmark = doc.querySelector('.wordmark');
  function fitWordmark() {
    if (!wordmark) return;
    var band = wordmark.parentElement;
    var cs = getComputedStyle(band);
    var avail = band.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    if (avail <= 0) return;
    /* the h1 is a block-level flex row, so its border box is always the band width.
       Measure max-content instead, then scale the type to that width. */
    wordmark.style.width = 'max-content';
    var size = parseFloat(getComputedStyle(wordmark).fontSize) || 60;
    for (var i = 0; i < 5; i++) {
      var w = wordmark.getBoundingClientRect().width;
      if (!w) break;
      var next = Math.max(24, size * (avail / w));
      if (Math.abs(next - size) < 0.4) { size = next; break; }
      size = next;
      wordmark.style.fontSize = size + 'px';
    }
    if (window.innerHeight <= 560) size = Math.min(size, window.innerHeight * 0.28);
    wordmark.style.fontSize = size + 'px';
    wordmark.style.width = '';
  }
  if (wordmark) {
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(fitWordmark);
    fitWordmark();
    window.addEventListener('resize', fitWordmark);
  }

  /* ------------------------------------------------ drawer */
  var burger = doc.getElementById('burger');
  var drawer = doc.getElementById('drawer');
  var veil = doc.createElement('div');
  veil.className = 'drawer-veil';
  doc.body.appendChild(veil);
  var lastFocus = null;

  function focusables(root) {
    return Array.prototype.filter.call(
      root.querySelectorAll('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])'),
      function (el) { return el.offsetParent !== null; }
    );
  }
  function openDrawer() {
    if (!drawer || !burger) return;
    lastFocus = doc.activeElement;
    drawer.classList.add('is-open');
    veil.classList.add('is-open');
    drawer.inert = false;
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    doc.body.style.overflow = 'hidden';
    var f = focusables(drawer);
    if (f.length) f[0].focus();
  }
  function closeDrawer(restore) {
    if (!drawer || !burger) return;
    drawer.classList.remove('is-open');
    veil.classList.remove('is-open');
    drawer.inert = true;
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    doc.body.style.overflow = '';
    if (restore !== false && lastFocus) lastFocus.focus();
  }
  if (drawer) drawer.inert = true;
  if (burger) {
    burger.addEventListener('click', function () {
      if (burger.getAttribute('aria-expanded') === 'true') closeDrawer();
      else openDrawer();
    });
  }
  if (veil) veil.addEventListener('click', function () { closeDrawer(); });
  var drawerClose = doc.getElementById('drawerClose');
  if (drawerClose) drawerClose.addEventListener('click', function () { closeDrawer(); });
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      if (e.target.closest('a')) closeDrawer(false);
    });
  }
  doc.addEventListener('keydown', function (e) {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
    if (e.key !== 'Tab') return;
    var f = focusables(drawer);
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  window.addEventListener('resize', function () {
    if (window.innerWidth > 1080 && drawer && drawer.classList.contains('is-open')) closeDrawer(false);
  });

  /* ------------------------------------------------ opt-in Web Audio */
  var Sound = (function () {
    var ctx = null, master = null, delay = null, wet = null, timer = null;
    var step = 0, on = false;
    var PATTERN = [0, 7, 12, 15, 19, 15, 12, 7];
    var BASE = 220; /* A3 */
    var startedAt = 0;
    var noiseBuf = null;
    var tone = { wave: 'triangle', cutoff: 4200, q: 1, decay: 340, heard: { 'osc-a': true }, ring: false, vca: false, send: 0.18 };

    function ensure() {
      if (ctx) return;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      delay = ctx.createDelay(0.6);
      delay.delayTime.value = 0.28;
      var fb = ctx.createGain(); fb.gain.value = 0.34;
      var damp = ctx.createBiquadFilter(); damp.type = 'lowpass'; damp.frequency.value = 2600;
      wet = ctx.createGain(); wet.gain.value = tone.send;
      master.connect(ctx.destination);
      master.connect(delay);
      delay.connect(damp); damp.connect(fb); fb.connect(delay);
      delay.connect(wet); wet.connect(ctx.destination);
      noiseBuf = ctx.createBuffer(1, ctx.sampleRate * 0.4, ctx.sampleRate);
      var d = noiseBuf.getChannelData(0);
      for (var i = 0; i < d.length; i++) d[i] = (Math.random() * 2 - 1) * 0.6;
    }

    function voice(freq, when, dur, gain, type, opts) {
      if (!ctx) return;
      opts = opts || {};
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      var lp = ctx.createBiquadFilter();
      osc.type = type || 'triangle';
      osc.frequency.setValueAtTime(freq, when);
      lp.type = 'lowpass';
      lp.Q.value = opts.q || 1;
      var c0 = opts.cutoff || 4200;
      lp.frequency.setValueAtTime(c0 * 0.42, when);
      lp.frequency.exponentialRampToValueAtTime(c0, when + dur * 0.5);
      g.gain.setValueAtTime(0.0001, when);
      g.gain.exponentialRampToValueAtTime(gain, when + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      osc.connect(lp); lp.connect(g); g.connect(master);
      osc.start(when); osc.stop(when + dur + 0.05);
    }

    function noise(when, dur, gain) {
      if (!ctx || !noiseBuf) return;
      var src = ctx.createBufferSource();
      var bp = ctx.createBiquadFilter();
      var g = ctx.createGain();
      src.buffer = noiseBuf;
      bp.type = 'bandpass'; bp.frequency.value = 6200; bp.Q.value = 0.8;
      g.gain.setValueAtTime(gain, when);
      g.gain.exponentialRampToValueAtTime(0.0001, when + dur);
      src.connect(bp); bp.connect(g); g.connect(master);
      src.start(when); src.stop(when + dur + 0.02);
    }

    function schedule() {
      if (!ctx) return;
      var t = ctx.currentTime + 0.06;
      var dur = Math.max(0.06, (tone.decay / 1000) * (tone.vca ? 0.5 : 1));
      var f = BASE * Math.pow(2, PATTERN[step % PATTERN.length] / 12);
      voice(f, t, dur, 0.16, tone.wave, { cutoff: tone.cutoff, q: tone.q });
      if (tone.heard['osc-b']) voice(BASE / 2, t, dur + 0.18, 0.12, 'sine', { cutoff: 900, q: 0.8 });
      if (tone.ring) voice(f * 2.5, t + 0.01, dur * 0.8, 0.05, 'sine', { cutoff: 5200, q: 2 });
      if (tone.heard.noise && step % 2 === 1) noise(t, 0.1, 0.05);
      if (tone.heard.lfo) voice(f * 1.006, t + 0.14, dur * 0.7, 0.04, 'sine', { cutoff: tone.cutoff, q: tone.q });
      step++;
    }

    function start() {
      ensure();
      if (!ctx) return false;
      if (ctx.state === 'suspended') ctx.resume();
      on = true;
      startedAt = Date.now();
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setTargetAtTime(0.5, ctx.currentTime, 0.25);
      step = 0;
      schedule();
      timer = window.setInterval(schedule, 300);
      paint();
      return true;
    }
    function stop() {
      on = false;
      if (ctx && master) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setTargetAtTime(0, ctx.currentTime, 0.12);
      }
      if (timer) { window.clearInterval(timer); timer = null; }
      paint();
    }
    function chime(mult) {
      if (!on || !ctx) return;
      var t = ctx.currentTime + 0.01;
      voice(BASE * 4 * (mult || 1), t, 0.18, 0.1, 'sine', { cutoff: 6000, q: 1 });
    }

    function setTone(o) {
      if (!o) return;
      if (o.wave) tone.wave = o.wave;
      if (typeof o.cutoff === 'number') tone.cutoff = o.cutoff;
      if (typeof o.q === 'number') tone.q = o.q;
      if (typeof o.decay === 'number') tone.decay = o.decay;
    }

    /* patch: { lpf, vca, ring, delay } each holding a source key or null */
    function setPatch(patch) {
      if (!patch) return;
      var heard = {};
      var keys = ['lpf', 'vca', 'ring', 'delay'];
      keys.forEach(function (k) {
        var s = patch[k];
        if (s) heard[s] = true;
      });
      if (!Object.keys(heard).length) heard['osc-a'] = true;
      tone.heard = heard;
      tone.ring = !!patch.ring;
      tone.vca = !!patch.vca;
      tone.send = patch.delay ? 0.55 : 0.18;
      if (wet && ctx) wet.gain.setTargetAtTime(tone.send, ctx.currentTime, 0.1);
    }

    var toggles, states, strip, clock, meterBars;
    function paint() {
      if (!toggles) {
        toggles = Array.prototype.slice.call(doc.querySelectorAll('[data-sound-toggle]'));
        states = Array.prototype.slice.call(doc.querySelectorAll('[data-sound-state]'));
        strip = doc.querySelector('.strip');
      }
      toggles.forEach(function (b) {
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
        var ico = b.querySelector('.tp__ico');
        if (ico) ico.textContent = on ? '❚❚' : '▶';
      });
      states.forEach(function (s) {
        s.textContent = s.closest('.strip__status') ? (on ? 'audio on' : 'audio off') : (on ? 'on' : 'off');
      });
      if (strip) strip.classList.toggle('is-live', on);
      if (clock) clock.textContent = on ? '00:00' : '--:--';
      if (!on && meterBars) meterBars.forEach(function (b, i) { b.style.height = (6 + (i % 3) * 2) + 'px'; });
    }

    doc.addEventListener('DOMContentLoaded', function () {
      clock = doc.querySelector('[data-clock]');
      meterBars = Array.prototype.slice.call(doc.querySelectorAll('.strip__meter i'));
      paint();
    });

    return {
      isOn: function () { return on; },
      toggle: function () { return on ? (stop(), false) : start(); },
      chime: chime,
      start: start,
      setTone: setTone,
      setPatch: setPatch
    };
  })();

  Array.prototype.forEach.call(doc.querySelectorAll('[data-sound-toggle]'), function (btn) {
    btn.addEventListener('click', function () {
      var enabled = Sound.toggle();
      if (enabled) { /* label handled in paint() */ }
    });
  });

  /* strip playback clock + meter */
  (function () {
    var clock = doc.querySelector('[data-clock]');
    var bars = Array.prototype.slice.call(doc.querySelectorAll('.strip__meter i'));
    if (!clock || !bars.length) return;
    var startedAt = null;
    setInterval(function () {
      if (!Sound.isOn()) { startedAt = null; return; }
      if (!startedAt) startedAt = Date.now();
      var s = Math.floor((Date.now() - startedAt) / 1000);
      var mm = String(Math.floor(s / 60)).padStart(2, '0');
      var ss = String(s % 60).padStart(2, '0');
      clock.textContent = mm + ':' + ss;
    }, 250);
    var last = 0;
    function loop(t) {
      if (Sound.isOn() && t - last > 95) {
        last = t;
        bars.forEach(function (b, i) {
          var h = 5 + Math.abs(Math.sin(t / 240 + i * 0.7) * 16) + Math.random() * 5;
          b.style.height = Math.min(26, h) + 'px';
        });
      }
      requestAnimationFrame(loop);
    }
    if (!reduceMotion) requestAnimationFrame(loop);
  })();

  /* ------------------------------------------------ reveal + counters */
  var revealTargets = doc.querySelectorAll('.sect__head,.matrix-wrap,.counters li,.room__fig,.room__body,.pick,.labtease__panel,.labtease__body,.batchbox,.unit,.lab-panel');
  Array.prototype.forEach.call(revealTargets, function (el) { el.classList.add('reveal'); });

  var seen = new WeakSet();
  function countUp(el) {
    if (seen.has(el)) return;
    seen.add(el);
    var target = parseInt(el.getAttribute('data-count'), 10);
    if (isNaN(target)) return;
    var pad = /^0\d/.test(el.textContent.trim());
    if (reduceMotion) { el.textContent = pad && target < 10 ? '0' + target : String(target); return; }
    var t0 = performance.now(), dur = 1100;
    function tick(t) {
      var p = Math.min(1, (t - t0) / dur);
      var eased = 1 - Math.pow(1 - p, 3);
      var v = Math.round(target * eased);
      el.textContent = pad && v < 10 ? '0' + v : String(v);
      if (p < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  }

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        en.target.classList.add('is-in');
        Array.prototype.forEach.call(en.target.querySelectorAll('[data-count]'), countUp);
        if (en.target.hasAttribute('data-count')) countUp(en.target);
        io.unobserve(en.target);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
    Array.prototype.forEach.call(revealTargets, function (el) { io.observe(el); });
    Array.prototype.forEach.call(doc.querySelectorAll('.counters'), function (el) { io.observe(el); });
  } else {
    Array.prototype.forEach.call(revealTargets, function (el) { el.classList.add('is-in'); });
  }

  /* ------------------------------------------------ 4-plane depth stage */
  (function () {
    var stage = doc.querySelector('[data-stage]');
    if (!stage) return;
    var inner = stage.querySelector('.stage__inner');
    var layers = Array.prototype.slice.call(stage.querySelectorAll('[data-depth]'));
    if (!inner || !layers.length) return;

    var TRAVEL = { '-180': 46, '-90': 24, '40': -58, '145': -104 };
    var SCALE = { '-180': 1.2, '-90': 1.1, '40': 1, '145': 1 };
    var px = 0, py = 0, cx = 0, cy = 0, scrollP = 0, stageTop = 0;
    var canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    var inView = true;

    function measure() {
      var r = stage.getBoundingClientRect();
      stageTop = r.top + window.pageYOffset;
    }
    measure();
    window.addEventListener('resize', measure);
    window.addEventListener('load', measure);

    if (canHover && !reduceMotion) {
      stage.addEventListener('pointermove', function (e) {
        var r = stage.getBoundingClientRect();
        px = (e.clientX - r.left) / r.width - 0.5;
        py = (e.clientY - r.top) / r.height - 0.5;
      });
      stage.addEventListener('pointerleave', function () { px = 0; py = 0; });
    }

    function frame() {
      if (inView) {
        var h = stage.offsetHeight || 1;
        scrollP = Math.max(-0.15, Math.min(1.15, (window.pageYOffset - stageTop + h * 0.25) / (h * 0.9)));
        cx += (px - cx) * 0.08;
        cy += (py - cy) * 0.08;

        if (!reduceMotion) {
          inner.style.transform = 'rotateX(' + (-cy * 2.4).toFixed(3) + 'deg) rotateY(' + (cx * 3.4).toFixed(3) + 'deg)';
          layers.forEach(function (l) {
            var z = l.getAttribute('data-depth');
            var travel = TRAVEL[z] !== undefined ? TRAVEL[z] : 0;
            var scale = SCALE[z] !== undefined ? SCALE[z] : 1;
            var tx = (cx * -z * 0.16).toFixed(2);
            var ty = (travel * scrollP + cy * -z * 0.06).toFixed(2);
            l.style.transform = 'translate3d(' + tx + 'px,' + ty + 'px,' + z + 'px) scale(' + scale + ')';
          });
        }
      }
      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);

    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) { inView = es[0].isIntersecting; }, { rootMargin: '120px' }).observe(stage);
    }
  })();

  /* expose the audio engine for page scripts */
  window.KomaSound = Sound;
})();
