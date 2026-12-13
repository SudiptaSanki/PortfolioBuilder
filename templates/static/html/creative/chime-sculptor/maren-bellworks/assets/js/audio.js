/* Struck-bell additive synthesis + sound toggle, shared by every page */
(function () {
  'use strict';

  var ctx = null;
  var master = null;
  var on = false;
  var toggles = document.querySelectorAll('[data-sound-toggle]');
  var labels = document.querySelectorAll('[data-sound-label]');
  var NOTES = {
    'A1': 55, 'C2': 65.41, 'D2': 73.42, 'F2': 87.31, 'G2': 98,
    'A2': 110, 'C3': 130.81, 'C4': 261.63, 'G6': 1567.98
  };

  function paint() {
    for (var i = 0; i < toggles.length; i++) {
      toggles[i].setAttribute('aria-pressed', on ? 'true' : 'false');
      toggles[i].setAttribute('aria-label', on ? 'Bell resonance on, turn sound off' : 'Bell resonance off, turn sound on');
    }
    for (var j = 0; j < labels.length; j++) {
      labels[j].textContent = on ? 'Bell resonance · on' : 'Bell resonance · off';
    }
  }

  function ensure() {
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.72;
      var comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16;
      comp.ratio.value = 3;
      master.connect(comp);
      comp.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  function voice(freq, amp, decay, t0) {
    var osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.value = freq;
    var osc2 = ctx.createOscillator();
    osc2.type = 'sine';
    osc2.frequency.value = freq * 1.0018;
    var g = ctx.createGain();
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.linearRampToValueAtTime(amp, t0 + 0.006);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + decay);
    var g2 = ctx.createGain();
    g2.gain.value = 0.32;
    osc.connect(g);
    osc2.connect(g2);
    g2.connect(g);
    g.connect(master);
    osc.start(t0);
    osc2.start(t0);
    osc.stop(t0 + decay + 0.05);
    osc2.stop(t0 + decay + 0.05);
  }

  function strike(root) {
    if (!on) return;
    if (!ensure()) return;
    var t0 = ctx.currentTime + 0.01;
    var f = root || 55;
    /* hum, prime, tierce, quint, nominal, twelfth, upper octave */
    var parts = [
      [1.0, 0.20, 9.2],
      [2.0, 0.42, 7.4],
      [2.4, 0.30, 6.0],
      [3.0, 0.15, 5.2],
      [4.0, 0.36, 4.4],
      [6.0, 0.10, 3.2],
      [8.0, 0.06, 2.4]
    ];
    for (var i = 0; i < parts.length; i++) {
      voice(f * parts[i][0], parts[i][1], parts[i][2], t0 + i * 0.004);
    }
    /* strike transient */
    var len = Math.floor(ctx.sampleRate * 0.09);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    for (var n = 0; n < len; n++) {
      data[n] = (Math.random() * 2 - 1) * Math.pow(1 - n / len, 2.2);
    }
    var src = ctx.createBufferSource();
    src.buffer = buf;
    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 2900;
    bp.Q.value = 0.8;
    var ng = ctx.createGain();
    ng.gain.value = 0.30;
    src.connect(bp);
    bp.connect(ng);
    ng.connect(master);
    src.start(t0);
  }

  function fire(note, detail) {
    var root = NOTES[note] || 55;
    if (on) strike(root);
    window.dispatchEvent(new CustomEvent('mb:strike', { detail: { note: note || 'A1', root: root } }));
    if (window.MBToast) {
      window.MBToast(detail || 'Bell struck', (note || 'A1') + ' · nominal ' + Math.round(root * 2) + ' Hz · decay 8.4 s');
    }
  }

  for (var i = 0; i < toggles.length; i++) {
    toggles[i].addEventListener('click', function () {
      on = !on;
      if (on) ensure();
      paint();
      if (window.MBToast) {
        window.MBToast(on ? 'Resonance on' : 'Resonance off', on ? 'Strike a bell to hear its partials' : 'The foundry stays quiet');
      }
    });
  }
  paint();

  document.addEventListener('click', function (e) {
    var btn = e.target.closest('[data-strike]');
    if (!btn) return;
    fire(btn.dataset.note || 'A1', btn.dataset.toast || undefined);
  });

  window.MBBell = {
    fire: fire,
    isOn: function () { return on; },
    notes: NOTES
  };
})();
