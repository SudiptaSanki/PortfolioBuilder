/* ==========================================================================
   lab.js — Patch-Lab: rotary sliders (drag + keyboard), 24 dB response
   curve on canvas, four studio light presets, patch presets, copy + reset
   ========================================================================== */
(function () {
  'use strict';
  var d = document;
  var lab = d.querySelector('[data-lab]');
  if (!lab) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = { cutoff: 1240, resonance: 4.2, drive: 6, env: true, light: 'amber' };
  var LIGHTS = { amber: 'Amber Studio', emerald: 'Emerald Bench', day: 'Tageslicht', night: 'Nachtschicht' };
  var PATCHES = {
    glas: { cutoff: 1800, resonance: 6.4, drive: 4.5, env: true, label: 'Glas-Pad' },
    saege: { cutoff: 420, resonance: 8.6, drive: 12, env: false, label: 'Sägen-Bass' },
    band: { cutoff: 3200, resonance: 11.5, drive: 9, env: true, label: 'Band-Säge' },
    sub: { cutoff: 180, resonance: 2.2, drive: 3, env: true, label: 'Sub-Drone' }
  };

  function fmtHz(v) {
    if (v >= 1000) {
      var k = v / 1000;
      return (k >= 10 ? k.toFixed(1) : k.toFixed(2)) + ' kHz';
    }
    return Math.round(v) + ' Hz';
  }
  function fmtQ(v) { return 'Q ' + v.toFixed(1); }
  function fmtDb(v) { return (v >= 0 ? '+' : '−') + Math.abs(v).toFixed(1) + ' dB'; }

  var canvas = lab.querySelector('[data-curve]');
  var ctx2d = canvas ? canvas.getContext('2d') : null;
  var W = 0, H = 0, dpr = 1, raf = null;

  var readouts = {
    cutoff: lab.querySelector('[data-readout="cutoff"]'),
    resonance: lab.querySelector('[data-readout="resonance"]'),
    drive: lab.querySelector('[data-readout="drive"]'),
    output: lab.querySelector('[data-readout="output"]')
  };
  var curveNote = lab.querySelector('[data-curve-note]');
  var envBtn = lab.querySelector('[data-env]');
  var lightBtns = Array.prototype.slice.call(lab.querySelectorAll('[data-light-btn]'));
  var lightLive = lab.querySelector('[data-light-live]');
  var presetBtns = Array.prototype.slice.call(lab.querySelectorAll('[data-patch]'));

  /* ---------------- knob widgets ---------------- */
  var knobs = {};
  var controls = Array.prototype.slice.call(lab.querySelectorAll('[data-knob]'));

  controls.forEach(function (el) {
    var key = el.getAttribute('data-knob');
    var min = parseFloat(el.getAttribute('data-min'));
    var max = parseFloat(el.getAttribute('data-max'));
    var scale = el.getAttribute('data-scale') || 'lin';
    var step = parseFloat(el.getAttribute('data-step')) || 1;
    var value = parseFloat(el.getAttribute('data-value'));
    var knobEl = el.querySelector('.knob');
    var valEl = el.querySelector('[data-knob-value]');
    var drag = null;

    function norm(v) {
      if (scale === 'log') return Math.log(v / min) / Math.log(max / min);
      return (v - min) / (max - min);
    }
    function fromNorm(t) {
      t = Math.max(0, Math.min(1, t));
      if (scale === 'log') return min * Math.pow(max / min, t);
      return min + (max - min) * t;
    }
    function text(v) {
      if (key === 'cutoff') return fmtHz(v);
      if (key === 'resonance') return fmtQ(v);
      return fmtDb(v);
    }
    function paint() {
      var t = norm(value);
      if (knobEl) knobEl.style.setProperty('--ang', (-135 + t * 270).toFixed(1) + 'deg');
      el.setAttribute('aria-valuenow', key === 'cutoff' ? String(Math.round(value)) : value.toFixed(1));
      el.setAttribute('aria-valuetext', text(value));
      if (valEl) valEl.textContent = text(value);
    }
    function set(v, silent) {
      v = Math.max(min, Math.min(max, v));
      value = v;
      state[key] = key === 'cutoff' ? Math.round(v) : Math.round(v * 10) / 10;
      paint();
      if (!silent) sync(key);
    }

    el.addEventListener('pointerdown', function (e) {
      if (e.button !== undefined && e.button !== 0) return;
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: norm(value) };
      try { el.setPointerCapture(e.pointerId); } catch (err) {}
      el.classList.add('is-drag');
      e.preventDefault();
    });
    el.addEventListener('pointermove', function (e) {
      if (!drag || e.pointerId !== drag.id) return;
      var dy = drag.y - e.clientY;
      var dx = e.clientX - drag.x;
      var t = drag.t + (dy + dx * 0.45) / 200;
      set(fromNorm(t));
    });
    function endDrag(e) {
      if (!drag) return;
      if (e && e.pointerId !== undefined && e.pointerId !== drag.id) return;
      drag = null;
      el.classList.remove('is-drag');
    }
    el.addEventListener('pointerup', endDrag);
    el.addEventListener('pointercancel', endDrag);
    el.addEventListener('lostpointercapture', endDrag);

    el.addEventListener('keydown', function (e) {
      var k = e.key;
      var t = norm(value);
      var used = true;
      if (k === 'ArrowUp' || k === 'ArrowRight') set(fromNorm(t + 0.01));
      else if (k === 'ArrowDown' || k === 'ArrowLeft') set(fromNorm(t - 0.01));
      else if (k === 'PageUp') set(fromNorm(t + 0.1));
      else if (k === 'PageDown') set(fromNorm(t - 0.1));
      else if (k === 'Home') set(fromNorm(0));
      else if (k === 'End') set(fromNorm(1));
      else used = false;
      if (used) e.preventDefault();
    });

    knobs[key] = {
      el: el,
      setSilent: function (v) {
        v = Math.max(min, Math.min(max, v));
        value = v;
        state[key] = key === 'cutoff' ? Math.round(v) : Math.round(v * 10) / 10;
        paint();
      },
      get: function () { return value; },
      step: step
    };
    paint();
  });

  /* ---------------- curve canvas ---------------- */
  function magDb(f, fc, Q) {
    var r = f / fc;
    var m1 = 1 / Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(r / Q, 2));
    var m2 = 1 / Math.sqrt(Math.pow(1 - r * r, 2) + Math.pow(r / 0.7071, 2));
    var db = 20 * Math.log10(Math.max(1e-9, m1 * m2));
    return Math.max(-48, Math.min(20, db));
  }

  function draw() {
    if (!ctx2d || !W) return;
    var now = performance.now() / 1000;
    var fc = state.cutoff;
    if (state.env && !reduce) fc = state.cutoff * Math.pow(2, 0.45 * Math.sin(now * 0.9));
    fc = Math.max(20, Math.min(18000, fc));

    ctx2d.clearRect(0, 0, W, H);
    var padL = 8, padR = 8, padT = 12, padB = 8;
    var plotW = W - padL - padR, plotH = H - padT - padB;
    var dbTop = 18, dbBot = -48;
    function xOf(f) { return padL + (Math.log(f / 20) / Math.log(20000 / 20)) * plotW; }
    function yOf(db) { return padT + ((dbTop - db) / (dbTop - dbBot)) * plotH; }

    /* grid */
    ctx2d.lineWidth = 1;
    var freqs = [20, 50, 100, 200, 500, 1000, 2000, 5000, 10000, 20000];
    freqs.forEach(function (f) {
      var x = Math.round(xOf(f)) + 0.5;
      ctx2d.strokeStyle = 'rgba(52,211,153,.13)';
      ctx2d.beginPath(); ctx2d.moveTo(x, padT); ctx2d.lineTo(x, padT + plotH); ctx2d.stroke();
    });
    [12, 0, -12, -24, -36].forEach(function (db) {
      var y = Math.round(yOf(db)) + 0.5;
      ctx2d.strokeStyle = db === 0 ? 'rgba(52,211,153,.34)' : 'rgba(52,211,153,.12)';
      ctx2d.setLineDash(db === 0 ? [4, 4] : []);
      ctx2d.beginPath(); ctx2d.moveTo(padL, y); ctx2d.lineTo(padL + plotW, y); ctx2d.stroke();
    });
    ctx2d.setLineDash([]);

    /* axis captions */
    ctx2d.fillStyle = 'rgba(52,211,153,.55)';
    ctx2d.font = '9px "IBM Plex Mono", monospace';
    ctx2d.textAlign = 'left';
    ctx2d.textBaseline = 'bottom';
    ctx2d.fillText('+12', padL + 4, yOf(12) - 2);
    ctx2d.fillText('0 dB', padL + 4, yOf(0) - 2);
    ctx2d.fillText('−24', padL + 4, yOf(-24) - 2);
    ctx2d.textAlign = 'right';
    ctx2d.fillText('RES ' + state.resonance.toFixed(1), padL + plotW - 4, padT + 10);

    /* points */
    var N = 200, pts = [];
    for (var i = 0; i <= N; i++) {
      var t = i / N;
      var f = 20 * Math.pow(1000, t);
      var db = magDb(f, fc, state.resonance);
      pts.push([padL + t * plotW, yOf(db)]);
    }

    /* fill under curve */
    var grad = ctx2d.createLinearGradient(0, padT, 0, padT + plotH);
    grad.addColorStop(0, 'rgba(245,158,11,.32)');
    grad.addColorStop(0.55, 'rgba(245,158,11,.08)');
    grad.addColorStop(1, 'rgba(245,158,11,0)');
    ctx2d.beginPath();
    ctx2d.moveTo(pts[0][0], padT + plotH);
    pts.forEach(function (p) { ctx2d.lineTo(p[0], p[1]); });
    ctx2d.lineTo(pts[pts.length - 1][0], padT + plotH);
    ctx2d.closePath();
    ctx2d.fillStyle = grad;
    ctx2d.fill();

    /* curve stroke */
    ctx2d.beginPath();
    pts.forEach(function (p, idx) { if (idx === 0) ctx2d.moveTo(p[0], p[1]); else ctx2d.lineTo(p[0], p[1]); });
    ctx2d.strokeStyle = '#FBBF24';
    ctx2d.lineWidth = 2.4;
    ctx2d.lineJoin = 'round';
    ctx2d.shadowColor = 'rgba(245,158,11,.75)';
    ctx2d.shadowBlur = 10;
    ctx2d.stroke();
    ctx2d.shadowBlur = 0;

    /* cutoff marker */
    var mx = xOf(fc);
    var my = yOf(magDb(fc, fc, state.resonance));
    ctx2d.setLineDash([2, 4]);
    ctx2d.strokeStyle = 'rgba(52,211,153,.35)';
    ctx2d.beginPath(); ctx2d.moveTo(mx, padT); ctx2d.lineTo(mx, padT + plotH); ctx2d.stroke();
    ctx2d.setLineDash([]);
    ctx2d.beginPath(); ctx2d.arc(mx, my, 8.5, 0, Math.PI * 2);
    ctx2d.strokeStyle = 'rgba(52,211,153,.42)';
    ctx2d.lineWidth = 1;
    ctx2d.stroke();
    ctx2d.beginPath(); ctx2d.arc(mx, my, 4.5, 0, Math.PI * 2);
    ctx2d.fillStyle = '#34D399';
    ctx2d.shadowColor = 'rgba(16,185,129,.9)';
    ctx2d.shadowBlur = 12;
    ctx2d.fill();
    ctx2d.shadowBlur = 0;
  }

  function resize() {
    if (!canvas) return;
    var r = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    W = Math.max(200, r.width);
    H = Math.max(120, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx2d.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function startLoop() {
    if (reduce || !state.env) { stopLoop(); draw(); return; }
    if (raf) return;
    var lastFrame = 0;
    function frame(now) {
      if (!now || now - lastFrame >= 32) { lastFrame = now || 0; draw(); }
      raf = window.requestAnimationFrame(frame);
    }
    raf = window.requestAnimationFrame(frame);
    if (curveNote) curveNote.textContent = 'ENV-SWEEP · 0.14 Hz';
  }
  function stopLoop() {
    if (raf) { window.cancelAnimationFrame(raf); raf = null; }
    if (curveNote) curveNote.textContent = state.env ? 'ENV AN · STATISCH' : 'STATISCH';
  }

  /* ---------------- state sync ---------------- */
  function paintEnv() {
    if (!envBtn) return;
    envBtn.setAttribute('aria-checked', state.env ? 'true' : 'false');
    envBtn.classList.toggle('is-on', state.env);
  }
  function clearPresets() {
    presetBtns.forEach(function (b) {
      b.classList.remove('is-on');
      b.setAttribute('aria-pressed', 'false');
    });
  }
  function sync(changedKey) {
    if (readouts.cutoff) readouts.cutoff.textContent = fmtHz(state.cutoff);
    if (readouts.resonance) readouts.resonance.textContent = fmtQ(state.resonance);
    if (readouts.drive) readouts.drive.textContent = fmtDb(state.drive);
    if (readouts.output) readouts.output.textContent = fmtDb(-(state.drive * 0.5 + state.resonance * 0.3 + 3.2));
    paintEnv();
    if (window.KWaudio) window.KWaudio.setParams(state);
    if (changedKey) clearPresets();
    if (state.env && !reduce) startLoop(); else { stopLoop(); draw(); }
  }

  function applyAll(p) {
    Object.keys(knobs).forEach(function (k) {
      if (typeof p[k] === 'number') knobs[k].setSilent(p[k]);
    });
    if (typeof p.env === 'boolean') state.env = p.env;
    paintEnv();
    sync(null);
  }

  /* ---------------- initial paint ---------------- */
  Object.keys(knobs).forEach(function (k) { state[k] = knobs[k].get() === undefined ? state[k] : knobs[k].get(); });
  state.cutoff = Math.round(state.cutoff);
  sync(null);
  paintEnv();
  if (canvas) {
    resize();
    window.addEventListener('resize', function () {
      window.clearTimeout(resize._t);
      resize._t = window.setTimeout(resize, 120);
    });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { resize(); });
  }
  if (state.env && !reduce) startLoop();

  /* ---------------- env switch ---------------- */
  if (envBtn) {
    envBtn.addEventListener('click', function () {
      state.env = !state.env;
      clearPresets();
      sync(null);
    });
  }

  /* ---------------- patch presets ---------------- */
  presetBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var p = PATCHES[btn.getAttribute('data-patch')];
      if (!p) return;
      applyAll(p);
      presetBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      window.KWtoast('Patch „' + p.label + '“ geladen');
    });
  });

  /* ---------------- studio light presets ---------------- */
  lightBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var v = btn.getAttribute('data-light-btn') || 'amber';
      state.light = v;
      lab.setAttribute('data-light', v);
      lightBtns.forEach(function (b) {
        var on = b === btn;
        b.classList.toggle('is-on', on);
        b.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (lightLive) lightLive.textContent = LIGHTS[v] || v;
    });
  });

  /* ---------------- pad button ---------------- */
  var padBtn = lab.querySelector('[data-lab-pad]');
  var padLed = lab.querySelector('[data-pad-led]');
  var padLabel = lab.querySelector('[data-pad-label]');
  var labLed = lab.querySelector('[data-lab-led]');
  var labState = lab.querySelector('[data-lab-state]');
  function paintPad(on) {
    if (padBtn) padBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (padLabel) padLabel.textContent = on ? 'Pad stoppen' : 'Pad spielen';
    if (padLed) {
      padLed.classList.toggle('led--off', !on);
      padLed.classList.toggle('led--em', on);
    }
    if (labLed) {
      labLed.classList.toggle('led--off', !on);
      labLed.classList.toggle('led--em', on);
    }
    if (labState) labState.textContent = on ? 'PAD LÄUFT' : 'STANDBY';
  }
  if (padBtn) {
    padBtn.addEventListener('click', function () {
      if (window.KWaudio) window.KWaudio.toggle();
    });
  }
  if (window.KWaudio) window.KWaudio.onChange(paintPad);
  paintPad(window.KWaudio ? window.KWaudio.isOn() : false);

  /* ---------------- copy + reset ---------------- */
  var copyBtn = lab.querySelector('[data-copy-patch]');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = 'KLANGWERK 11 · PATCH-LAB\n' +
        'Cutoff: ' + fmtHz(state.cutoff) + ' · Resonanz: ' + fmtQ(state.resonance) +
        ' · Drive: ' + fmtDb(state.drive) + ' · ENV → Cutoff: ' + (state.env ? 'an' : 'aus') +
        ' · Licht: ' + (LIGHTS[state.light] || state.light);
      Promise.resolve(window.KWcopy ? window.KWcopy(text) : false).then(function (ok) {
        window.KWtoast(ok ? 'Patch in die Zwischenablage kopiert' : 'Kopieren nicht möglich');
      });
    });
  }
  var resetBtn = lab.querySelector('[data-reset-patch]');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      applyAll({ cutoff: 1240, resonance: 4.2, drive: 6, env: true });
      clearPresets();
      window.KWtoast('Regler zurückgesetzt');
    });
  }
})();
