/* ============================================================
   Nori & Co. — site chrome
   Drawer, toasts, scroll reveals, and the atelier music box.
   The audio is off until a hand asks for it; nothing autoplays.
   ============================================================ */
(function () {
  'use strict';

  /* ---------------- toasts ---------------- */
  var host = document.getElementById('toasts');
  var icons = {
    check: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 10.5l4 4 8-9"/></svg>',
    note: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M7 15V5l8-2v10"/><circle cx="5.5" cy="15" r="2"/><circle cx="13.5" cy="13" r="2"/></svg>',
    info: '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8"><circle cx="10" cy="10" r="7"/><path d="M10 9v5M10 6.4v.2"/></svg>'
  };
  function toast(title, msg, kind) {
    if (!host) return;
    while (host.children.length > 2) host.removeChild(host.firstChild);
    var el = document.createElement('div');
    el.className = 'toast';
    el.innerHTML =
      '<span class="toast__ic">' + (icons[kind] || icons.check) + '</span>' +
      '<div class="toast__body"><p class="toast__t"></p><p class="toast__m"></p></div>' +
      '<button class="toast__x" type="button" aria-label="Dismiss">' +
      '<svg width="12" height="12" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 3l10 10M13 3L3 13"/></svg></button>';
    el.querySelector('.toast__t').textContent = title;
    var m = el.querySelector('.toast__m');
    if (msg) m.textContent = msg; else m.remove();
    host.appendChild(el);
    requestAnimationFrame(function () { el.classList.add('is-in'); });
    var t = setTimeout(close, 4600);
    function close() {
      clearTimeout(t);
      el.classList.remove('is-in');
      setTimeout(function () { el.remove(); }, 340);
    }
    el.querySelector('.toast__x').addEventListener('click', close);
    return el;
  }
  window.noriToast = toast;

  /* ---------------- drawer ---------------- */
  var burger = document.getElementById('burger');
  var drawer = document.getElementById('drawer');
  var lastFocus = null;

  function openDrawer() {
    if (!drawer) return;
    lastFocus = document.activeElement;
    drawer.classList.add('is-open');
    burger.setAttribute('aria-expanded', 'true');
    burger.setAttribute('aria-label', 'Close menu');
    document.body.classList.add('is-locked');
    var first = drawer.querySelector('.drawer__link');
    if (first) setTimeout(function () { first.focus({ preventScroll: true }); }, 320);
  }
  function closeDrawer() {
    if (!drawer || !drawer.classList.contains('is-open')) return;
    drawer.classList.remove('is-open');
    burger.setAttribute('aria-expanded', 'false');
    burger.setAttribute('aria-label', 'Open menu');
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  if (burger) {
    burger.addEventListener('click', function () {
      drawer.classList.contains('is-open') ? closeDrawer() : openDrawer();
    });
  }
  if (drawer) {
    drawer.addEventListener('click', function (e) {
      var a = e.target.closest('a');
      if (a) closeDrawer();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
      if (e.key === 'Tab' && drawer.classList.contains('is-open')) {
        var f = drawer.querySelectorAll('a[href],button:not([disabled])');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1080) closeDrawer();
    });
  }

  /* ---------------- scroll reveal ---------------- */
  var reveals = document.querySelectorAll('.rv');
  if (reveals.length) {
    if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      reveals.forEach(function (el) { el.classList.add('is-in'); });
    } else {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
        });
      }, { rootMargin: '0px 0px -8% 0px', threshold: 0.12 });
      reveals.forEach(function (el) { io.observe(el); });
    }
  }

  /* ---------------- years ---------------- */
  document.querySelectorAll('[data-year]').forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  /* ---------------- the atelier music box ----------------
     A 6/8 lullaby on a celesta, with sleigh bells on the turn.
     Synthesised, not sampled: nothing loads, nothing autoplays. */
  var AudioBox = (function () {
    var ctx = null, master = null, delay = null, noiseBuf = null;
    var playing = false, timer = null, nextNote = 0, step = 0;
    var tempo = 84;               // dotted-quarter bpm
    var beat = 60 / tempo;        // one 8th of a 6/8 bar = beat/1.5? keep simple: eighth = 60/bpm/1.5
    var eighth = beat / 1.5;

    // D major, a small tune that could be hummed while working
    var melody = [
      ['D5', 0, 2], ['F#5', 2, 1], ['A5', 3, 3], ['G5', 6, 2], ['F#5', 8, 4],
      ['E5', 12, 2], ['D5', 14, 1], ['E5', 15, 3], ['F#5', 18, 2], ['A5', 20, 4],
      ['B5', 24, 2], ['A5', 26, 2], ['F#5', 28, 2], ['E5', 30, 6],
      ['D5', 36, 2], ['E5', 38, 2], ['F#5', 40, 3], ['D5', 44, 4]
    ];
    var bells = [0, 6, 12, 18, 24, 30, 36, 42];
    var loopLen = 48;
    var freq = { D4: 293.66, E4: 329.63, Fs4: 369.99, A4: 440.0, B4: 493.88,
                 D5: 587.33, E5: 659.25, 'F#5': 739.99, G5: 783.99, A5: 880.0, B5: 987.77 };
    var bellNotes = [1318.5, 1760, 2349.3];

    function init() {
      if (ctx) return true;
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0;
      var comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -18; comp.knee.value = 12; comp.ratio.value = 3;
      delay = ctx.createDelay(1.2);
      delay.delayTime.value = 0.34;
      var fb = ctx.createGain(); fb.gain.value = 0.24;
      var wet = ctx.createGain(); wet.gain.value = 0.3;
      var lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 3600;
      delay.connect(fb); fb.connect(delay);
      delay.connect(lp); lp.connect(wet); wet.connect(master);
      master.connect(comp); comp.connect(ctx.destination);

      // a short noise buffer for the bells
      var len = Math.floor(ctx.sampleRate * 0.5);
      noiseBuf = ctx.createBuffer(1, len, ctx.sampleRate);
      var data = noiseBuf.getChannelData(0);
      for (var i = 0; i < len; i++) data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 2.4);
      return true;
    }

    function note(freqHz, t, dur, vel) {
      var g = ctx.createGain();
      g.gain.setValueAtTime(0, t);
      g.gain.linearRampToValueAtTime(vel, t + 0.008);
      g.gain.exponentialRampToValueAtTime(0.0006, t + Math.max(0.5, dur * 1.7));
      var filt = ctx.createBiquadFilter();
      filt.type = 'lowpass';
      filt.frequency.setValueAtTime(4200, t);
      filt.frequency.exponentialRampToValueAtTime(1500, t + dur);
      var o1 = ctx.createOscillator(); o1.type = 'triangle'; o1.frequency.value = freqHz;
      var o2 = ctx.createOscillator(); o2.type = 'sine'; o2.frequency.value = freqHz * 2.002;
      var g2 = ctx.createGain(); g2.gain.value = 0.28;
      var o3 = ctx.createOscillator(); o3.type = 'sine'; o3.frequency.value = freqHz * 4.01;
      var g3 = ctx.createGain(); g3.gain.value = 0.06;
      o1.connect(filt); o2.connect(g2); g2.connect(filt); o3.connect(g3); g3.connect(filt);
      filt.connect(g); g.connect(master); g.connect(delay);
      o1.start(t); o2.start(t); o3.start(t);
      o1.stop(t + dur * 2 + 0.6); o2.stop(t + dur * 2 + 0.6); o3.stop(t + dur * 2 + 0.6);
    }

    function bell(t, vel) {
      if (!noiseBuf) return;
      var src = ctx.createBufferSource(); src.buffer = noiseBuf;
      var bp = ctx.createBiquadFilter(); bp.type = 'bandpass';
      bp.frequency.value = bellNotes[Math.floor(Math.random() * bellNotes.length)];
      bp.Q.value = 2.2;
      var g = ctx.createGain();
      g.gain.setValueAtTime(vel, t);
      g.gain.exponentialRampToValueAtTime(0.0005, t + 0.26);
      src.connect(bp); bp.connect(g); g.connect(master); g.connect(delay);
      src.start(t); src.stop(t + 0.5);
    }

    function schedule() {
      if (!playing) return;
      while (nextNote < ctx.currentTime + 0.45) {
        var s = step % loopLen;
        for (var i = 0; i < melody.length; i++) {
          if (melody[i][1] === s) {
            var n = melody[i];
            note(freq[n[0]] || 587.33, nextNote, n[2] * eighth * 1.15, 0.11);
          }
        }
        if (bells.indexOf(s) > -1) bell(nextNote, s % 12 === 0 ? 0.05 : 0.03);
        step++;
        nextNote += eighth;
        if (s === loopLen - 1) { /* loop */ }
      }
    }

    function start() {
      if (!init()) return false;
      if (ctx.state === 'suspended') ctx.resume();
      if (playing) return true;
      playing = true;
      nextNote = ctx.currentTime + 0.08;
      master.gain.cancelScheduledValues(ctx.currentTime);
      master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
      master.gain.linearRampToValueAtTime(0.85, ctx.currentTime + 1.4);
      timer = setInterval(schedule, 90);
      schedule();
      return true;
    }
    function stop() {
      if (!playing) return;
      playing = false;
      if (timer) { clearInterval(timer); timer = null; }
      if (ctx && master) {
        master.gain.cancelScheduledValues(ctx.currentTime);
        master.gain.setValueAtTime(master.gain.value, ctx.currentTime);
        master.gain.linearRampToValueAtTime(0, ctx.currentTime + 0.5);
      }
    }
    function chime() {
      if (!init()) return;
      if (ctx.state === 'suspended') ctx.resume();
      var t = ctx.currentTime + 0.02;
      note(880, t, 0.5, 0.14);
      note(1174.66, t + 0.09, 0.6, 0.1);
      bell(t + 0.02, 0.04);
    }
    return {
      toggle: function () { return playing ? (stop(), false) : (start(), true); },
      isOn: function () { return playing; },
      chime: chime
    };
  })();

  /* ---------------- audio buttons ---------------- */
  var audioBtns = [document.getElementById('audioToggle'), document.getElementById('stageAudio')].filter(Boolean);
  function paintAudio(on) {
    audioBtns.forEach(function (b) {
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.querySelectorAll('[data-audio-label]').forEach(function (l) { l.textContent = on ? 'Sound on' : (l.closest('.audio-btn') ? 'Sound off' : 'Music box'); });
    });
  }
  audioBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var on = AudioBox.toggle();
      paintAudio(on);
      if (on) toast('Music box on', 'A small lullaby, synthesised in the studio. Press again to hush it.', 'note');
    });
  });
  window.NoriAudio = { chime: AudioBox.chime, isOn: AudioBox.isOn };
})();
