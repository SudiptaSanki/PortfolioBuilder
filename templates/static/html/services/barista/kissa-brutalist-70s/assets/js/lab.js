/* Bar Kissa 77 — acoustics lab: crossover, tube bias, lighting presets, live response chart */
(function () {
  'use strict';

  var form = document.querySelector('[data-lab-form]');
  if (!form) return;
  var $ = function (s) { return document.querySelector(s); };
  var $$ = function (s) { return Array.prototype.slice.call(document.querySelectorAll(s)); };

  var PRESETS = {
    house:   { xover: 900,  slope: '12', trim: 0,    bias: 52, balance: 0, nf: false, lamp: 'closing' },
    late:    { xover: 700,  slope: '18', trim: -2,   bias: 46, balance: 0, nf: false, lamp: 'sideb' },
    horn:    { xover: 1400, slope: '12', trim: 1.5,  bias: 56, balance: 0, nf: false, lamp: 'closing' },
    archive: { xover: 900,  slope: '24', trim: 0,    bias: 58, balance: 0, nf: true,  lamp: 'house' }
  };
  var LAMPS = {
    closing:  { label: 'CLOSING TIME',  line: '2700 K pendants, amber tube over the horns.', verdict: 'The room reads closing time: amber, low, close.' },
    sideb:    { label: 'SIDE B',        line: 'Crimson shutters down — the room reads a side B mood.', verdict: 'Side B: crimson, quiet, one lamp.' },
    house:    { label: 'HOUSE LIGHTS',  line: 'All pendants up, ash light across the concrete.', verdict: 'House lights: ash across the concrete.' },
    daylight: { label: 'CLEANING DAY',  line: 'Shutters half open, ventilation on — record cleaning.', verdict: 'Cleaning day: shutters open, compressors back on.' }
  };

  var state = { xover: 900, slope: '12', trim: 0, bias: 52, balance: 0, nf: false, lamp: 'closing', preset: 'house' };

  var elX = $('[data-ctrl="xover"]'), elTrim = $('[data-ctrl="trim"]'),
      elBias = $('[data-ctrl="bias"]'), elBal = $('[data-ctrl="balance"]'), elNf = $('[data-ctrl="nf"]');
  var slopeBtns = $$('[data-seg="slope"] [data-value]');
  var lampBtns = $$('[data-lamp]');
  var presetBtns = $$('[data-preset]');
  var chartBody = $('[data-chart-body]');
  var chartDesc = $('[data-chart-desc]');

  function fmtHz(x) {
    if (x < 1000) return x + ' Hz';
    var k = x / 1000;
    return (k % 1 === 0 ? k.toFixed(0) : String(parseFloat(k.toFixed(2)))) + ' kHz';
  }
  function fmtDb(v, signed) {
    var s = (Math.abs(v)).toFixed(1);
    if (v < 0) return '−' + s + ' dB';
    if (signed && v > 0) return '+' + s + ' dB';
    return s + ' dB';
  }
  function fill(input) {
    if (!input) return;
    var min = +input.min, max = +input.max, v = +input.value;
    input.style.setProperty('--pct', (((v - min) / (max - min)) * 100).toFixed(1) + '%');
  }

  function lighten() {
    var rp = $('[data-roompreview]');
    if (rp) rp.className = 'roompreview light-' + state.lamp;
    lampBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-lamp') === state.lamp ? 'true' : 'false'); });
    var l = LAMPS[state.lamp];
    var lab = $('[data-lamp-label]'); if (lab) lab.textContent = l.label;
    var line = $('[data-preview-line]'); if (line) line.textContent = l.line;
  }

  function drawChart(fc, n, trimGain, xoverDb, sumDb) {
    if (!chartBody) return;
    var X0 = 42, X1 = 668, Y0 = 16, Y1 = 272;
    var TOP = 6, BOT = -30;
    function px(f) { return X0 + (Math.log10(f / 20) / 3) * (X1 - X0); }
    function py(db) { return Y0 + ((TOP - Math.max(BOT, Math.min(TOP, db))) / (TOP - BOT)) * (Y1 - Y0); }
    function curve(fn) {
      var d = '';
      for (var i = 0; i <= 160; i++) {
        var f = 20 * Math.pow(1000, i / 160);
        var db = 20 * Math.log10(Math.max(1e-6, fn(f)));
        d += (i ? 'L' : 'M') + px(f).toFixed(1) + ' ' + py(db).toFixed(1);
      }
      return d;
    }
    var lp = function (f) { return 1 / Math.sqrt(1 + Math.pow(f / fc, 2 * n)); };
    var hp = function (f) { return trimGain / Math.sqrt(1 + Math.pow(fc / f, 2 * n)); };
    var sm = function (f) { var a = lp(f), b = hp(f); return Math.sqrt(a * a + b * b); };

    var g = '';
    // horizontal grid
    [0, -10, -20, -30].forEach(function (db) {
      var y = py(db).toFixed(1);
      g += '<line class="gridline' + (db === 0 ? ' gridline--zero' : '') + '" x1="' + X0 + '" y1="' + y + '" x2="' + X1 + '" y2="' + y + '"/>';
      g += '<text class="gridlabel" x="' + (X0 - 6) + '" y="' + (+y + 3) + '" text-anchor="end">' + (db === 0 ? '0 dB' : db) + '</text>';
    });
    // vertical grid
    [[50, '50'], [100, '100'], [200, '200'], [500, '500'], [1000, '1k'], [2000, '2k'], [5000, '5k'], [10000, '10k']].forEach(function (t) {
      var x = px(t[0]).toFixed(1);
      g += '<line class="gridline" x1="' + x + '" y1="' + Y0 + '" x2="' + x + '" y2="' + Y1 + '"/>';
      g += '<text class="gridlabel" x="' + x + '" y="' + (Y1 + 14) + '" text-anchor="middle">' + t[1] + '</text>';
    });
    g += '<text class="gridlabel" x="' + X1 + '" y="' + (Y1 + 14) + '" text-anchor="end">Hz</text>';
    // curves
    g += '<path class="p-low" d="' + curve(lp) + '"/>';
    g += '<path class="p-high" d="' + curve(hp) + '"/>';
    g += '<path class="p-sum" d="' + curve(sm) + '"/>';
    // crossover marker
    var mx = px(fc).toFixed(1), my = py(sumDb).toFixed(1);
    g += '<line x1="' + mx + '" y1="' + Y0 + '" x2="' + mx + '" y2="' + Y1 + '" stroke="rgba(245,158,11,.35)" stroke-dasharray="2 4"/>';
    g += '<circle class="marker" cx="' + mx + '" cy="' + my + '" r="3.6"/>';
    g += '<text class="marker-text" x="' + (Math.min(+mx + 8, X1 - 92)) + '" y="' + Math.max(Y0 + 10, my - 8) + '">fc ' + fmtHz(fc) + ' · ' + (sumDb >= 0 ? '+' : '') + sumDb.toFixed(1) + ' dB</text>';
    chartBody.innerHTML = g;
    if (chartDesc) chartDesc.textContent = 'Summed response at a ' + fmtHz(fc) + ' crossover with a ' + state.slope + ' dB per octave slope and ' + fmtDb(state.trim, true) + ' horn trim. Combined level at the crossover is ' + sumDb.toFixed(1) + ' dB.';
  }

  function compute() {
    var fc = state.xover;
    var n = (+state.slope) / 6;
    var trimGain = Math.pow(10, state.trim / 20);
    // combined level at fc (incoherent sum avoids phase-cancellation at the handover)
    var half = 1 / Math.sqrt(2);
    var sumAmp = Math.sqrt(half * half + (half * trimGain) * (half * trimGain));
    var sumDb = 20 * Math.log10(sumAmp);

    // tube bias
    var P = state.bias * 0.52;                    // watts at the plate
    var pct = Math.round((P / 40) * 100);
    var biasClass = pct < 55 ? 'Cool bias' : (pct < 79 ? 'Sweet spot' : 'Hot bias');
    var biasNote = pct < 55 ? 'lean, quick' : (pct < 79 ? 'linear, even' : 'rich 2nd-harm');
    var headroom = 20 * Math.log10(Math.max(0.05, (40 - P) / 8));
    var h2 = 0.9 + (state.bias - 30) * 0.02;
    var h3 = Math.max(0.15, 1.6 - (state.bias - 30) * 0.035) * (state.nf ? 0.62 : 1);

    // outputs on controls
    var o = $('[data-out="xover"]'); if (o) o.textContent = fmtHz(fc);
    var ot = $('[data-out="trim"]'); if (ot) ot.textContent = fmtDb(state.trim, true);
    var ob = $('[data-out="bias"]'); if (ob) ob.textContent = state.bias + ' mV';
    var obl = $('[data-out="balance"]');
    var balText = state.balance === 0 ? 'Centre' : (state.balance > 0 ? 'R +' + state.balance.toFixed(1) + ' dB' : 'L +' + Math.abs(state.balance).toFixed(1) + ' dB');
    if (obl) obl.textContent = balText;

    // readout tiles
    var set = function (k, v) { var e = $('[data-readout="' + k + '"]'); if (e) e.textContent = v; };
    set('xover', fmtHz(fc)); set('slope', state.slope + ' dB/oct');
    set('trim', fmtDb(state.trim, true));
    set('bias', state.bias + ' mV'); set('bias-pct', pct + '% of 40 W');
    set('dissipation', P.toFixed(1) + ' W');
    set('class', biasClass); set('class-note', biasNote);
    set('headroom', fmtDb(headroom, false));
    set('balance', balText);
    set('harmonics', 'H2 ' + h2.toFixed(1) + '%');
    set('harmonics-note', 'H3 ' + h3.toFixed(1) + '% · ' + (h2 >= h3 ? 'even' : 'odd') + (state.nf ? ' · NF' : ''));

    // signal path tags
    var sx = $('[data-sp-xover]'); if (sx) sx.textContent = fmtHz(fc);
    var ss = $('[data-sp-slope]'); if (ss) ss.textContent = state.slope + ' dB/oct';

    // verdict
    var lead = fc < 600 ? 'Woofer-led and dark' : (fc < 1200 ? 'Warm and balanced' : (fc <= 2400 ? 'Presence-forward' : 'Horn-led and bright'));
    var classPhrase = pct < 55 ? 'a cool ' + P.toFixed(1) + ' W bias — lean and quick' : (pct < 79 ? 'the sweet spot pairs an even ' + P.toFixed(1) + ' W bias' : 'a hot ' + P.toFixed(1) + ' W bias — rich, but hard on the 300B');
    var trimDesc = state.trim === 0 ? 'a level horn' : (state.trim < 0 ? 'a horn trimmed ' + Math.abs(state.trim).toFixed(1) + ' dB' : 'a horn pushed ' + state.trim.toFixed(1) + ' dB');
    var verdict = lead + ' at <b>' + fmtHz(fc) + '</b> — ' + classPhrase + ' with ' + trimDesc + '. ' + LAMPS[state.lamp].verdict;
    var vEl = $('[data-verdict]'); if (vEl) vEl.innerHTML = verdict;

    drawChart(fc, n, trimGain, null, sumDb);
    lighten();
  }

  function syncControls() {
    if (elX) elX.value = state.xover;
    if (elTrim) elTrim.value = state.trim;
    if (elBias) elBias.value = state.bias;
    if (elBal) elBal.value = state.balance;
    if (elNf) elNf.checked = state.nf;
    slopeBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-value') === state.slope ? 'true' : 'false'); });
    [elX, elTrim, elBias, elBal].forEach(fill);
  }
  function markPreset(name) {
    state.preset = name;
    presetBtns.forEach(function (b) {
      var on = b.getAttribute('data-preset') === name;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  function applyPreset(name) {
    var p = PRESETS[name];
    if (!p) return;
    state.xover = p.xover; state.slope = p.slope; state.trim = p.trim; state.bias = p.bias;
    state.balance = p.balance; state.nf = p.nf; state.lamp = p.lamp;
    markPreset(name); syncControls(); compute();
  }

  function readControls() {
    state.xover = +elX.value; state.trim = +elTrim.value; state.bias = +elBias.value;
    state.balance = +elBal.value; state.nf = elNf.checked;
    fill(elX); fill(elTrim); fill(elBias); fill(elBal);
    markPreset(null); compute();
  }
  [elX, elTrim, elBias, elBal].forEach(function (el) { if (el) el.addEventListener('input', readControls); });
  if (elNf) elNf.addEventListener('change', readControls);
  slopeBtns.forEach(function (b) {
    b.addEventListener('click', function () { state.slope = b.getAttribute('data-value'); markPreset(null); syncControls(); compute(); });
  });
  lampBtns.forEach(function (b) {
    b.addEventListener('click', function () { state.lamp = b.getAttribute('data-lamp'); markPreset(null); compute(); });
  });
  presetBtns.forEach(function (b) { b.addEventListener('click', function () { applyPreset(b.getAttribute('data-preset')); }); });

  var resetBtn = $('[data-reset]');
  if (resetBtn) resetBtn.addEventListener('click', function () { applyPreset('house'); if (window.Kissa) window.Kissa.toast('Reset to house standard'); });

  function configText() {
    var P = state.bias * 0.52;
    return 'BAR KISSA 77 — ACOUSTICS LAB SETTING\n' +
      'Crossover: ' + fmtHz(state.xover) + ' · ' + state.slope + ' dB/oct · horn trim ' + fmtDb(state.trim, true) + '\n' +
      'Bias: ' + state.bias + ' mV · ' + P.toFixed(1) + ' W (' + Math.round((P / 40) * 100) + '% of 40 W) · ' + state.balance + ' balance\n' +
      'Global feedback: ' + (state.nf ? 'on (−6 dB)' : 'off') + '\n' +
      'Room lighting: ' + LAMPS[state.lamp].label.charAt(0) + LAMPS[state.lamp].label.slice(1).toLowerCase() + '\n';
  }
  var copyBtn = $('[data-copy]');
  if (copyBtn) {
    copyBtn.addEventListener('click', function () {
      var text = configText();
      var done = function () { if (window.Kissa) window.Kissa.toast('Configuration copied — ' + fmtHz(state.xover) + ' / ' + state.bias + ' mV / ' + LAMPS[state.lamp].label.toLowerCase()); };
      var fail = function () {
        try {
          var ta = document.createElement('textarea');
          ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
          document.body.appendChild(ta); ta.select(); document.execCommand('copy'); document.body.removeChild(ta);
          done();
        } catch (e) { if (window.Kissa) window.Kissa.toast('Copy failed — ' + fmtHz(state.xover) + ' / ' + state.bias + ' mV'); }
      };
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(fail);
      } else fail();
    });
  }

  window.KissaLab = {
    get: function () {
      var P = state.bias * 0.52;
      return { xover: state.xover, slope: state.slope, trim: state.trim, bias: state.bias, balance: state.balance, nf: state.nf, lamp: state.lamp, preset: state.preset, watts: P, pct: Math.round(P / 40 * 100) };
    }
  };

  syncControls();
  compute();
})();
