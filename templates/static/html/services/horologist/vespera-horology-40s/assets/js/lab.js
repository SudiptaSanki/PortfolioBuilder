/* ==========================================================================
   VESPERA CHRONO — lab.js
   Beat rate, amplitude, rate deviation and four atmospheric light presets,
   driving the stage and the balance scope.
   ========================================================================== */
(function () {
  'use strict';
  var stage = document.getElementById('stageLab');
  if (!stage) return;
  var reduce = window.VSP.reduce;

  var LIGHTS = {
    overcast: 'Overcast field',
    glare: 'Altitude glare',
    dusk: 'Trench dusk',
    radium: 'Radium night'
  };
  var state = { vph: 18000, amp: 282, rate: 2, light: 'overcast' };

  var beatBtns = [].slice.call(document.querySelectorAll('#beats button'));
  var lightBtns = [].slice.call(document.querySelectorAll('#lights button'));
  var presetBtns = [].slice.call(document.querySelectorAll('#presets button'));
  var amp = document.getElementById('amp');
  var rate = document.getElementById('rate');

  var out = {
    beat: document.getElementById('beatOut'),
    amp: document.getElementById('ampOut'),
    rate: document.getElementById('rateOut'),
    light: document.getElementById('lightOut'),
    stageLight: document.getElementById('stageLight'),
    bps: document.getElementById('bps'),
    swing: document.getElementById('swing'),
    rBeat: document.getElementById('rBeat'),
    rBeatUnit: document.getElementById('rBeatUnit'),
    rAmp: document.getElementById('rAmp'),
    rAmpState: document.getElementById('rAmpState'),
    rRate: document.getElementById('rRate'),
    rRateState: document.getElementById('rRateState'),
    rReserve: document.getElementById('rReserve'),
    ampFlag: document.getElementById('ampFlag'),
    rateFlag: document.getElementById('rateFlag')
  };

  function fmt(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' '); }
  function signed(n) { return (n > 0 ? '+' : n < 0 ? '−' : '±') + Math.abs(n); }

  function ampState(a) {
    if (a < 240) return { label: 'low', alert: true, note: 'low · isochronism risk' };
    if (a > 310) return { label: 'high', alert: true, note: 'high · rebanking risk' };
    return { label: 'in spec', alert: false, note: 'In spec · 240–310°' };
  }
  function rateState(r) {
    var a = Math.abs(r);
    if (a <= 4) return { label: 'within tolerance', alert: false, note: 'Within ±4 s/day' };
    if (a <= 20) return { label: 'needs regulation', alert: true, note: 'Outside ±4 s/day' };
    return { label: 'out of tolerance', alert: true, note: 'Well outside tolerance' };
  }
  function reserveEstimate() {
    var r = 40 - ((state.vph - 18000) / 4800) * 2.5 - (Math.abs(state.rate) / 60);
    return Math.max(26, Math.min(46, Math.round(r)));
  }

  function render() {
    var bps = state.vph / 3600;
    var as = ampState(state.amp), rs = rateState(state.rate);

    if (out.beat) out.beat.textContent = fmt(state.vph) + ' vph';
    if (out.amp) out.amp.textContent = state.amp + '°';
    if (out.rate) out.rate.textContent = signed(state.rate) + ' s/day';
    if (out.light) out.light.textContent = LIGHTS[state.light];
    if (out.stageLight) out.stageLight.textContent = LIGHTS[state.light];
    if (out.bps) out.bps.textContent = bps.toFixed(2);
    if (out.swing) out.swing.textContent = state.amp + '°';

    if (out.rBeat) out.rBeat.textContent = fmt(state.vph);
    if (out.rBeatUnit) out.rBeatUnit.textContent = 'vph · ' + (bps % 1 === 0 ? bps.toFixed(0) : bps.toFixed(1)) + ' beats/s';
    if (out.rAmp) out.rAmp.textContent = state.amp + '°';
    if (out.rAmpState) out.rAmpState.textContent = as.label;
    if (out.rRate) out.rRate.textContent = signed(state.rate) + ' s';
    if (out.rRateState) out.rRateState.textContent = rs.label;
    if (out.rReserve) out.rReserve.textContent = reserveEstimate() + ' h';

    if (out.ampFlag) { out.ampFlag.textContent = as.note; out.ampFlag.dataset.alert = as.alert ? '1' : '0'; }
    if (out.rateFlag) { out.rateFlag.textContent = rs.note; out.rateFlag.dataset.alert = rs.alert ? '1' : '0'; }

    beatBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(Number(b.dataset.vph) === state.vph)); });
    lightBtns.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.light === state.light)); });
    if (amp) amp.value = state.amp;
    if (rate) rate.value = state.rate;
    stage.dataset.light = state.light;
    presetBtns.forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
  }

  beatBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.vph = Number(b.dataset.vph);
      render();
      window.VSP.toast('Beat rate set to ' + fmt(state.vph) + ' vph · ' + (state.vph / 3600).toFixed(1).replace('.0', '') + ' beats a second');
    });
  });
  lightBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      state.light = b.dataset.light;
      render();
      window.VSP.toast('Stage light: ' + LIGHTS[state.light].toLowerCase());
    });
  });
  if (amp) amp.addEventListener('input', function () { state.amp = Number(amp.value); render(); });
  if (rate) rate.addEventListener('input', function () { state.rate = Number(rate.value); render(); });

  var PRESETS = {
    issue: { vph: 18000, amp: 282, rate: 2, light: 'overcast' },
    altitude: { vph: 21600, amp: 258, rate: 6, light: 'glare' },
    night: { vph: 19800, amp: 296, rate: -3, light: 'radium' },
    zero: { vph: 28800, amp: 310, rate: 0, light: 'dusk' }
  };
  presetBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      var p = PRESETS[b.dataset.preset];
      state = { vph: p.vph, amp: p.amp, rate: p.rate, light: p.light };
      render();
      window.VSP.toast('Preset loaded: ' + b.querySelector('b').textContent);
    });
  });

  var reset = document.getElementById('resetLab');
  if (reset) reset.addEventListener('click', function () {
    state = { vph: 18000, amp: 282, rate: 2, light: 'overcast' };
    render();
    window.VSP.toast('Bench reset · VC-44/01 Feld at issue settings');
  });

  var copy = document.getElementById('copyCard');
  if (copy) copy.addEventListener('click', function () {
    var text = [
      'VESPERA CHRONO — BENCH CARD',
      'Movement   VC-44/01 Feld, 1944, 11.5 ligne, 15 jewels',
      'Beat rate  ' + fmt(state.vph) + ' vph (' + (state.vph / 3600).toFixed(2) + ' beats/s)',
      'Amplitude  ' + state.amp + '° — ' + ampState(state.amp).label,
      'Rate       ' + signed(state.rate) + ' s/day — ' + rateState(state.rate).label,
      'Light      ' + LIGHTS[state.light],
      'Reserve    ' + reserveEstimate() + ' h estimated',
      'Atelier 44, rue des Remparts, Besançon'
    ].join('\n');
    window.VSP.copy(text, 'Bench card copied — paste it into a note');
  });

  /* ---------------------------------------------------------- the scope */
  var cv = document.getElementById('scope');
  if (cv) {
    var ctx = cv.getContext('2d');
    var dpr = Math.min(2, window.devicePixelRatio || 1);
    var W = 640, H = 148;
    cv.width = W * dpr; cv.height = H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    var t0 = performance.now();

    function drawScope(now) {
      var t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);
      var cy = H / 2;

      /* baseline + grid */
      ctx.strokeStyle = 'rgba(238,242,240,.10)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(0, cy + .5); ctx.lineTo(W, cy + .5); ctx.stroke();
      for (var gx = 0; gx <= W; gx += 40) {
        ctx.beginPath(); ctx.moveTo(gx + .5, 8); ctx.lineTo(gx + .5, H - 8); ctx.stroke();
      }

      var ampPx = (state.amp / 330) * (H * 0.38);
      var bps = state.vph / 3600;
      var cycles = bps * 2.2;
      var speed = t * (bps / 5) * 2.4;

      /* beat marks */
      var period = W / (cycles * 2);
      var drift = (t * (bps / 5) * 46) % period;
      for (var x = W - drift; x > -period; x -= period) {
        var fade = Math.max(0, Math.min(1, (x - 24) / (W - 24)));
        ctx.strokeStyle = 'rgba(242,166,59,' + (0.45 * fade).toFixed(2) + ')';
        ctx.beginPath(); ctx.moveTo(x + .5, cy - 7); ctx.lineTo(x + .5, cy + 7); ctx.stroke();
      }

      /* the balance wave */
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(242,166,59,.92)';
      ctx.lineWidth = 1.5;
      for (var wx = 0; wx <= W; wx += 3) {
        var ph = (wx / W) * Math.PI * 2 * cycles - speed * Math.PI * 2;
        var wy = cy - Math.sin(ph) * ampPx;
        wx === 0 ? ctx.moveTo(wx, wy) : ctx.lineTo(wx, wy);
      }
      ctx.stroke();

      /* rate deviation tilts the trace, like a slow drift on the machine */
      var tilt = (state.rate / 120) * 16;
      ctx.beginPath();
      ctx.strokeStyle = 'rgba(220,38,38,.55)';
      ctx.lineWidth = 1;
      ctx.moveTo(0, cy - tilt + 0.5);
      ctx.lineTo(W, cy + tilt + 0.5);
      ctx.stroke();

      ctx.font = '9px "Vespera Mono", monospace';
      ctx.fillStyle = 'rgba(147,162,155,.8)';
      ctx.fillText('BALANCE', 8, 16);
      ctx.fillText(signed(state.rate) + ' s/d', W - 58, 16);
      ctx.fillText(state.amp + '°', W - 58, H - 8);

      if (!reduce.matches) requestAnimationFrame(drawScope);
    }
    if (reduce.matches) drawScope(performance.now());
    else requestAnimationFrame(drawScope);
  }

  render();
})();
