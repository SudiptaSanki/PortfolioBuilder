/* ============================================================
   Sora & Tape — synth.js
   8-step drum + bass sequencer on Web Audio, four lighting presets.
   Lookahead scheduler, swing, synthesised voices, no samples.
   ============================================================ */
(function () {
  'use strict';

  var rows = ['kick', 'snare', 'hat', 'bass'];
  var pads = {};
  rows.forEach(function (r) { pads[r] = new Array(8).fill(false); });

  var padEls = Array.prototype.slice.call(document.querySelectorAll('.pad'));
  var ruleEls = Array.prototype.slice.call(document.querySelectorAll('.seq__rule'));
  var rowLabels = {};
  Array.prototype.forEach.call(document.querySelectorAll('.seq__rowlabel[data-row]'), function (el) {
    rowLabels[el.getAttribute('data-row')] = el;
  });

  var playBtn = document.getElementById('play');
  var playLabel = document.getElementById('playLabel');
  var clearBtn = document.getElementById('clear');
  var randomBtn = document.getElementById('random');
  var tempo = document.getElementById('tempo');
  var swing = document.getElementById('swing');
  var level = document.getElementById('level');
  var tempoVal = document.getElementById('tempoVal');
  var swingVal = document.getElementById('swingVal');
  var levelVal = document.getElementById('levelVal');
  var lcdBpm = document.getElementById('lcdBpm');
  var lcdState = document.getElementById('lcdState');
  var lcdBar = document.getElementById('lcdBar');
  var lcdPattern = document.getElementById('lcdPattern');
  var lab = document.getElementById('lab');

  var state = { bpm: 138, swing: 18, level: 80, playing: false, pattern: '2-step A' };
  var BASS_OFFSETS = [0, 0, 3, 5, 3, 7, 10, 12];

  var presets = {
    twostep: {
      name: '2-step A', bpm: 138, swing: 18,
      kick:  [1, 0, 0, 1, 0, 0, 1, 0],
      snare: [0, 0, 1, 0, 0, 0, 1, 0],
      hat:   [1, 0, 1, 0, 1, 0, 1, 0],
      bass:  [1, 0, 0, 1, 0, 0, 1, 0]
    },
    garage: {
      name: 'Garage skip', bpm: 132, swing: 34,
      kick:  [1, 0, 0, 1, 0, 0, 1, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0],
      hat:   [1, 1, 0, 1, 1, 1, 0, 1],
      bass:  [0, 0, 0, 0, 1, 0, 0, 1]
    },
    down: {
      name: 'Downtempo', bpm: 96, swing: 8,
      kick:  [1, 0, 0, 0, 0, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0],
      hat:   [1, 0, 1, 0, 1, 0, 1, 0],
      bass:  [1, 0, 0, 1, 0, 0, 0, 1]
    },
    chrome: {
      name: 'Chrome pop', bpm: 124, swing: 12,
      kick:  [1, 0, 0, 0, 1, 0, 0, 0],
      snare: [0, 0, 0, 0, 1, 0, 0, 0],
      hat:   [1, 0, 1, 0, 1, 0, 1, 1],
      bass:  [1, 0, 1, 0, 1, 0, 1, 0]
    }
  };

  /* ---------- audio engine ---------- */
  var actx = null, master = null, timer = null, nextTime = 0, step = 0, barCount = 1;
  var queue = [], noiseCache = {};

  function ensureCtx() {
    if (actx) return actx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    actx = new AC();
    master = actx.createGain();
    master.gain.value = state.level / 100 * 0.9;
    var comp = actx.createDynamicsCompressor();
    master.connect(comp);
    comp.connect(actx.destination);
    return actx;
  }

  function noise(dur) {
    var key = String(dur);
    if (noiseCache[key]) return noiseCache[key];
    var len = Math.max(1, Math.floor(actx.sampleRate * dur));
    var buf = actx.createBuffer(1, len, actx.sampleRate);
    var d = buf.getChannelData(0);
    for (var i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    noiseCache[key] = buf;
    return buf;
  }

  function kick(t) {
    var o = actx.createOscillator(), g = actx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(122, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.1);
    g.gain.setValueAtTime(0.95, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
    o.connect(g); g.connect(master);
    o.start(t); o.stop(t + 0.36);
  }

  function snare(t) {
    var src = actx.createBufferSource(), bp = actx.createBiquadFilter(), g = actx.createGain();
    var body = actx.createOscillator(), bg = actx.createGain();
    src.buffer = noise(0.24);
    bp.type = 'bandpass'; bp.frequency.value = 1750; bp.Q.value = 0.7;
    g.gain.setValueAtTime(0.55, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.19);
    src.connect(bp); bp.connect(g); g.connect(master);
    src.start(t); src.stop(t + 0.24);
    body.type = 'triangle'; body.frequency.setValueAtTime(210, t);
    body.frequency.exponentialRampToValueAtTime(150, t + 0.08);
    bg.gain.setValueAtTime(0.25, t);
    bg.gain.exponentialRampToValueAtTime(0.001, t + 0.11);
    body.connect(bg); bg.connect(master);
    body.start(t); body.stop(t + 0.12);
  }

  function hat(t, open) {
    var src = actx.createBufferSource(), hp = actx.createBiquadFilter(), g = actx.createGain();
    src.buffer = noise(open ? 0.16 : 0.06);
    hp.type = 'highpass'; hp.frequency.value = 7400;
    var dur = open ? 0.15 : 0.045;
    g.gain.setValueAtTime(0.17, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(hp); hp.connect(g); g.connect(master);
    src.start(t); src.stop(t + dur + 0.01);
  }

  function bass(t, semis, dur) {
    var o = actx.createOscillator(), f = actx.createBiquadFilter(), g = actx.createGain();
    o.type = 'sawtooth';
    o.frequency.value = 55 * Math.pow(2, semis / 12);
    f.type = 'lowpass';
    f.frequency.setValueAtTime(1150, t);
    f.frequency.exponentialRampToValueAtTime(220, t + dur * 0.9);
    f.Q.value = 7;
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(0.3, t + 0.012);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(f); f.connect(g); g.connect(master);
    o.start(t); o.stop(t + dur + 0.02);
  }

  function playStep(i, t, stepDur) {
    if (pads.kick[i]) kick(t);
    if (pads.snare[i]) snare(t);
    if (pads.hat[i]) hat(t, i === 7);
    if (pads.bass[i]) bass(t, BASS_OFFSETS[i], stepDur * 1.7);
  }

  function schedule() {
    if (!actx) return;
    while (nextTime < actx.currentTime + 0.11) {
      var stepDur = 60 / state.bpm / 4;
      var when = nextTime + (step % 2 === 1 ? (state.swing / 100) * stepDur * 0.5 : 0);
      playStep(step % 8, when, stepDur);
      queue.push({ step: step % 8, at: when, bar: Math.floor(step / 8) + 1 });
      step++;
      nextTime += stepDur;
    }
  }

  /* ---------- playhead painting ---------- */
  function paintStep(col) {
    ruleEls.forEach(function (el) {
      el.classList.toggle('is-now', Number(el.getAttribute('data-step')) === col + 1);
    });
    padEls.forEach(function (el) {
      var on = Number(el.getAttribute('data-step')) === col + 1;
      el.classList.toggle('is-now', on);
      if (on && el.getAttribute('aria-pressed') === 'true') {
        el.classList.add('is-hit');
        window.setTimeout(function () { el.classList.remove('is-hit'); }, 200);
      }
    });
    rows.forEach(function (r) {
      if (rowLabels[r]) rowLabels[r].classList.toggle('is-live', Number(el_checked(r, col)) > 0);
    });
  }
  function el_checked(r, col) { return pads[r][col] ? 1 : 0; }

  function clearPlayhead() {
    ruleEls.forEach(function (el) { el.classList.remove('is-now'); });
    padEls.forEach(function (el) { el.classList.remove('is-now', 'is-hit'); });
    rows.forEach(function (r) { if (rowLabels[r]) rowLabels[r].classList.remove('is-live'); });
  }

  function visualLoop() {
    if (!actx) return;
    while (queue.length && queue[0].at <= actx.currentTime + 0.02) {
      var item = queue.shift();
      paintStep(item.step);
      if (lcdBar) lcdBar.textContent = 'Bar ' + item.bar;
      if (item.bar !== barCount) barCount = item.bar;
    }
    requestAnimationFrame(visualLoop);
  }

  /* ---------- controls ---------- */
  function setPlaying(on) {
    state.playing = on;
    if (playBtn) playBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (playLabel) playLabel.textContent = on ? 'Stop' : 'Play';
    if (lcdState) lcdState.textContent = on ? 'Running' : 'Stopped';

    if (on) {
      if (!ensureCtx()) {
        if (lcdState) lcdState.textContent = 'No Web Audio';
        state.playing = false;
        if (playBtn) playBtn.setAttribute('aria-pressed', 'false');
        if (playLabel) playLabel.textContent = 'Play';
        return;
      }
      if (actx.state === 'suspended') actx.resume();
      step = 0;
      queue = [];
      barCount = 1;
      nextTime = actx.currentTime + 0.06;
      master.gain.value = state.level / 100 * 0.9;
      timer = window.setInterval(schedule, 25);
      schedule();
      requestAnimationFrame(visualLoop);
    } else {
      if (timer) { window.clearInterval(timer); timer = null; }
      queue = [];
      clearPlayhead();
      if (lcdBar) lcdBar.textContent = 'Bar 1';
      if (actx && actx.state === 'running') actx.suspend();
    }
  }

  if (playBtn) {
    playBtn.addEventListener('click', function () { setPlaying(!state.playing); });
  }

  function syncPads() {
    padEls.forEach(function (el) {
      var r = el.getAttribute('data-row');
      var i = Number(el.getAttribute('data-step')) - 1;
      el.setAttribute('aria-pressed', pads[r][i] ? 'true' : 'false');
    });
  }

  padEls.forEach(function (el) {
    var r = el.getAttribute('data-row');
    var i = Number(el.getAttribute('data-step')) - 1;
    el.addEventListener('click', function () {
      pads[r][i] = !pads[r][i];
      el.setAttribute('aria-pressed', pads[r][i] ? 'true' : 'false');
      if (pads[r][i] && state.playing && actx) {
        var t = actx.currentTime + 0.01;
        if (r === 'kick') kick(t);
        else if (r === 'snare') snare(t);
        else if (r === 'hat') hat(t);
        else bass(t, BASS_OFFSETS[i], 0.22);
      }
    });
  });

  function loadPreset(key, silent) {
    var p = presets[key];
    if (!p) return;
    rows.forEach(function (r) { pads[r] = p[r].slice(); });
    state.bpm = p.bpm;
    state.swing = p.swing;
    state.pattern = p.name;
    if (tempo) tempo.value = String(p.bpm);
    if (swing) swing.value = String(p.swing);
    if (tempoVal) tempoVal.textContent = String(p.bpm);
    if (swingVal) swingVal.textContent = String(p.swing);
    if (lcdBpm) lcdBpm.textContent = String(p.bpm);
    if (lcdPattern) lcdPattern.textContent = 'Pattern · ' + p.name + ' · A minor';
    syncPads();
    Array.prototype.forEach.call(document.querySelectorAll('.preset'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-preset') === key ? 'true' : 'false');
    });
    if (!silent) clearPlayhead();
  }

  Array.prototype.forEach.call(document.querySelectorAll('.preset'), function (b) {
    b.addEventListener('click', function () { loadPreset(b.getAttribute('data-preset')); });
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      rows.forEach(function (r) { pads[r] = new Array(8).fill(false); });
      syncPads();
      state.pattern = 'Empty';
      if (lcdPattern) lcdPattern.textContent = 'Pattern · empty · A minor';
      Array.prototype.forEach.call(document.querySelectorAll('.preset'), function (b) {
        b.setAttribute('aria-pressed', 'false');
      });
    });
  }

  if (randomBtn) {
    randomBtn.addEventListener('click', function () {
      var density = { kick: 0.34, snare: 0.2, hat: 0.5, bass: 0.36 };
      rows.forEach(function (r) {
        for (var i = 0; i < 8; i++) pads[r][i] = Math.random() < density[r];
      });
      pads.kick[0] = true;
      syncPads();
      state.pattern = 'Scatter';
      if (lcdPattern) lcdPattern.textContent = 'Pattern · scatter · A minor';
      Array.prototype.forEach.call(document.querySelectorAll('.preset'), function (b) {
        b.setAttribute('aria-pressed', 'false');
      });
    });
  }

  function bindRange(input, out, apply) {
    if (!input) return;
    input.addEventListener('input', function () {
      var v = Number(input.value);
      if (out) out.textContent = String(v);
      apply(v);
    });
  }
  bindRange(tempo, tempoVal, function (v) {
    state.bpm = v;
    if (lcdBpm) lcdBpm.textContent = String(v);
    if (lcdPattern && state.pattern) lcdPattern.textContent = 'Pattern · ' + state.pattern + ' · A minor';
  });
  bindRange(swing, swingVal, function (v) { state.swing = v; });
  bindRange(level, levelVal, function (v) {
    state.level = v;
    if (master) master.gain.value = v / 100 * 0.9;
  });

  /* ---------- lighting presets ---------- */
  Array.prototype.forEach.call(document.querySelectorAll('.light'), function (b) {
    b.addEventListener('click', function () {
      var key = b.getAttribute('data-light');
      if (lab) lab.setAttribute('data-light', key);
      Array.prototype.forEach.call(document.querySelectorAll('.light'), function (o) {
        o.setAttribute('aria-pressed', o === b ? 'true' : 'false');
      });
    });
  });

  /* ---------- init ---------- */
  loadPreset('twostep', true);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden && state.playing) setPlaying(false);
  });
  window.addEventListener('pagehide', function () {
    if (state.playing) setPlaying(false);
  });
})();
