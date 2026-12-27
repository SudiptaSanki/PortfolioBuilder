/* Bar Kissa 77 — shared interactions: drawer, opt-in Web Audio vinyl + jazz chords,
   reveal observer, 4-plane pointer/scroll parallax, toast. */
(function () {
  'use strict';

  var docEl = document.documentElement;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ——— toast ——— */
  var toastEl = null, toastTimer = 0;
  function toast(msg) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      toastEl.setAttribute('aria-live', 'polite');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('is-on');
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () { toastEl.classList.remove('is-on'); }, 2400);
  }
  window.Kissa = window.Kissa || {};
  window.Kissa.toast = toast;

  /* ——— mobile drawer ——— */
  var drawer = document.querySelector('[data-drawer]');
  var backdrop = document.querySelector('[data-drawer-backdrop]');
  var menuOpen = document.querySelector('[data-menu-open]');
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.hidden = false;
    if (backdrop) backdrop.hidden = false;
    drawer.inert = false;
    if (backdrop) backdrop.inert = false;
    requestAnimationFrame(function () {
      drawer.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
    });
    document.body.classList.add('is-locked');
    if (menuOpen) menuOpen.setAttribute('aria-expanded', 'true');
    var closeBtn = drawer.querySelector('[data-drawer-close]');
    if (closeBtn) closeBtn.focus({ preventScroll: true });
  }
  function closeDrawer() {
    if (!drawer || drawer.hidden) return;
    drawer.classList.remove('is-open');
    if (backdrop) backdrop.classList.remove('is-open');
    document.body.classList.remove('is-locked');
    if (menuOpen) menuOpen.setAttribute('aria-expanded', 'false');
    var delay = reduced ? 0 : 380;
    window.setTimeout(function () {
      if (!drawer.classList.contains('is-open')) {
        drawer.hidden = true;
        drawer.inert = true;
        if (backdrop) { backdrop.hidden = true; backdrop.inert = true; }
      }
    }, delay);
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus({ preventScroll: true });
  }
  window.Kissa.drawer = { open: openDrawer, close: closeDrawer };
  if (menuOpen && drawer) {
    menuOpen.addEventListener('click', openDrawer);
    if (backdrop) backdrop.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('[data-drawer-close], [data-drawer-link]').forEach(function (b) {
      b.addEventListener('click', closeDrawer);
    });
    document.addEventListener('keydown', function (e) {
      if (drawer.hidden) return;
      if (e.key === 'Escape') { e.preventDefault(); closeDrawer(); return; }
      if (e.key === 'Tab') {
        var focusables = drawer.querySelectorAll('a[href], button:not([disabled]), input, select, textarea');
        if (!focusables.length) return;
        var first = focusables[0], last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1060 && !drawer.hidden) closeDrawer();
    });
  }

  /* ——— opt-in Web Audio: warm vinyl crackle + slow jazz chords ——— */
  var audio = { on: false, ctx: null, master: null, padBus: null, crackle: null, timer: 0, chords: 0 };
  var CHORDS = [
    [38, 50, 53, 57, 60, 64],   // Dm9
    [43, 53, 55, 59, 64, 69],   // G13
    [36, 48, 52, 55, 59, 62],   // Cmaj9
    [45, 52, 55, 61, 65, 70]    // A7(b13)
  ];
  function midiHz(m) { return 440 * Math.pow(2, (m - 69) / 12); }

  function buildAudio() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    var ctx = new AC();
    var master = ctx.createGain();
    master.gain.value = 0.0001;
    master.connect(ctx.destination);

    // crackle: 3 s noise loop with sparse pops through a high-pass
    var len = Math.floor(ctx.sampleRate * 3.2);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.16;
    for (var p = 0; p < 90; p++) {
      var at = Math.floor(Math.random() * (len - 200));
      var amp = 0.35 + Math.random() * 0.55;
      for (var k = 0; k < 90; k++) d[at + k] += (Math.random() * 2 - 1) * amp * Math.exp(-k / 22);
    }
    var src = ctx.createBufferSource();
    src.buffer = buf; src.loop = true;
    var hp = ctx.createBiquadFilter(); hp.type = 'highpass'; hp.frequency.value = 1100;
    var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 5200;
    var cg = ctx.createGain(); cg.gain.value = 0.22;
    src.connect(hp); hp.connect(lp); lp.connect(cg); cg.connect(master);
    src.start();
    audio.crackle = src;

    // jazz pad bus
    var pad = ctx.createBiquadFilter(); pad.type = 'lowpass'; pad.frequency.value = 760; pad.Q.value = 0.4;
    var pg = ctx.createGain(); pg.gain.value = 0.075;
    pad.connect(pg); pg.connect(master);
    audio.padBus = pad;

    audio.ctx = ctx; audio.master = master;
    return true;
  }

  function playChord(t) {
    var ctx = audio.ctx;
    if (!ctx) return;
    var chord = CHORDS[audio.chords % CHORDS.length];
    audio.chords++;
    var dur = 4.6;
    chord.forEach(function (m, idx) {
      var f = midiHz(m);
      [0, 1].forEach(function (layer) {
        var o = ctx.createOscillator();
        o.type = layer === 0 ? 'sine' : 'triangle';
        o.frequency.value = f * (layer === 0 ? 1 : 1.002);
        var g = ctx.createGain();
        var peak = (idx === 0 ? 0.16 : (layer === 0 ? 0.085 : 0.028));
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(peak, t + 0.7);
        g.gain.setValueAtTime(peak, t + dur - 1.1);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        // gentle tape wobble
        var lfo = ctx.createOscillator(); lfo.frequency.value = 0.32 + idx * 0.04;
        var lg = ctx.createGain(); lg.gain.value = 4;
        lfo.connect(lg); lg.connect(o.detune);
        o.connect(g); g.connect(audio.padBus);
        o.start(t); o.stop(t + dur + 0.05);
        lfo.start(t); lfo.stop(t + dur + 0.05);
      });
    });
  }

  function startAudio() {
    if (!audio.ctx && !buildAudio()) { toast('Web Audio is not available in this browser'); return; }
    audio.ctx.resume();
    var t = audio.ctx.currentTime;
    audio.master.gain.cancelScheduledValues(t);
    audio.master.gain.setValueAtTime(Math.max(0.0001, audio.master.gain.value), t);
    audio.master.gain.linearRampToValueAtTime(0.9, t + 0.5);
    playChord(t + 0.1);
    window.clearInterval(audio.timer);
    audio.timer = window.setInterval(function () { playChord(audio.ctx.currentTime + 0.05); }, 4800);
    audio.on = true;
  }
  function stopAudio() {
    if (!audio.ctx) return;
    var t = audio.ctx.currentTime;
    audio.master.gain.cancelScheduledValues(t);
    audio.master.gain.setValueAtTime(audio.master.gain.value, t);
    audio.master.gain.linearRampToValueAtTime(0.0001, t + 0.3);
    window.clearInterval(audio.timer); audio.timer = 0;
    audio.on = false;
    window.setTimeout(function () { if (!audio.on && audio.ctx) audio.ctx.suspend(); }, 420);
  }
  function syncAudioButtons() {
    document.querySelectorAll('[data-audio-toggle]').forEach(function (btn) {
      btn.setAttribute('aria-pressed', audio.on ? 'true' : 'false');
      var label = btn.querySelector('[data-audio-label]');
      if (label) label.textContent = audio.on ? 'Vinyl on' : 'Vinyl off';
    });
    docEl.dataset.audio = audio.on ? 'on' : 'off';
  }
  document.querySelectorAll('[data-audio-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      if (audio.on) stopAudio(); else startAudio();
      syncAudioButtons();
      toast(audio.on ? 'Vinyl crackle + jazz chords — on' : 'Sound off');
    });
  });
  syncAudioButtons();
  window.Kissa.audio = function () {
    return { on: audio.on, state: audio.ctx ? audio.ctx.state : 'none', chords: audio.chords };
  };

  /* ——— 4-plane stage: pointer tilt + scroll parallax ——— */
  var stage = document.querySelector('[data-stage]');
  if (stage && !reduced) {
    var mx = 0, my = 0, raf = 0;
    function apply() {
      raf = 0;
      var rect = stage.getBoundingClientRect();
      var sy = Math.min(1.4, Math.max(-0.2, window.scrollY / Math.max(420, rect.height)));
      stage.style.setProperty('--mx', mx.toFixed(3));
      stage.style.setProperty('--my', my.toFixed(3));
      stage.style.setProperty('--sy', sy.toFixed(3));
    }
    function queue() { if (!raf) raf = requestAnimationFrame(apply); }
    stage.addEventListener('pointermove', function (e) {
      if (e.pointerType === 'touch') return;
      var rect = stage.getBoundingClientRect();
      mx = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / rect.width) * 2 - 1));
      my = Math.max(-1, Math.min(1, ((e.clientY - rect.top) / rect.height) * 2 - 1));
      queue();
    });
    stage.addEventListener('pointerleave', function () { mx = 0; my = 0; queue(); });
    window.addEventListener('scroll', queue, { passive: true });
    apply();
  }

  /* ——— footer year ——— */
  document.querySelectorAll('[data-year-now]').forEach(function (el) { el.textContent = String(new Date().getFullYear()); });
})();
