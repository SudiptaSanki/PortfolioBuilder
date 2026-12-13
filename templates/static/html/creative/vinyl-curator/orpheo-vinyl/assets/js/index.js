/* ORPHEO VINYL — cutting room (index): plate deck, lathe cutout, pour gauge, Web Audio bench, toasts */
(function () {
  'use strict';

  var reduce = window.Orpheo && window.Orpheo.reduce;
  var raf = window.requestAnimationFrame || function (f) { return setTimeout(f, 16); };
  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  /* ===================================================== plate deck + lathe */
  var deck = document.getElementById('deck');
  var stage = document.getElementById('deckStage');
  var plates = Array.prototype.slice.call(document.querySelectorAll('.plate'));
  var lathe = document.getElementById('lathe');
  var rail = document.getElementById('deckRail');
  var cue = document.getElementById('deckCue');
  var numEl = document.getElementById('deckNum');
  var fillEl = document.getElementById('deckFill');
  var markEl = document.getElementById('deckMark');
  var cutArc = document.getElementById('cutArc');
  var radiusOut = document.getElementById('latheRadius');
  var pitchOut = document.getElementById('lathePitch');
  var N = plates.length;
  var ARC = 1508;
  var deckActive = -1;

  function deckFrame() {
    if (!deck || !stage) return;
    var rect = deck.getBoundingClientRect();
    var sh = stage.offsetHeight;
    var total = deck.offsetHeight - sh;
    var p = total > 0 ? clamp(-rect.top / total, 0, 1) : 0;
    var active = 0;

    for (var i = 1; i < N; i++) {
      var seg = p * N - (i - 1);
      var w = clamp((seg - 0.52) / 0.44, 0, 1);
      var e = smooth(w);
      plates[i].style.setProperty('--wipe', ((1 - e) * 100).toFixed(2) + '%');
      var bottom = plates[i].querySelector('.plate__bottom');
      if (bottom) bottom.style.setProperty('--shift', ((1 - e) * 22).toFixed(1));
      if (w > 0.5) active = i;
    }

    /* ink follows the plate under the machine */
    var tone = plates[active].getAttribute('data-tone');
    var light = tone === 'light';
    if (lathe) lathe.classList.toggle('is-light', light);
    if (rail) rail.classList.toggle('is-light', light);
    if (cue) cue.classList.toggle('is-light', light);

    /* plate state for reduced-motion fallback */
    plates.forEach(function (pl, idx) {
      pl.classList.toggle('is-on', idx === active);
      if (idx === 0) return;
      pl.style.clipPath = '';
    });
    if (active !== deckActive) {
      deckActive = active;
      if (lathe) lathe.setAttribute('data-plate', String(active));
    }

    if (numEl) numEl.textContent = pad(active + 1) + ' / ' + pad(N);
    if (fillEl) fillEl.style.width = (p * 100).toFixed(2) + '%';
    if (markEl) markEl.style.left = (p * 100).toFixed(2) + '%';

    /* the lathe reacts: arm swings, plate is cut, then the stack separates */
    var q = p;
    var reach = clamp(q / 0.1, 0, 1);
    var track = clamp((q - 0.1) / 0.66, 0, 1);
    var arm = -34 + reach * 24 + track * 32;
    var ex = smooth(clamp((q - 0.7) / 0.28, 0, 1));
    if (lathe) {
      lathe.style.setProperty('--p', q.toFixed(4));
      lathe.style.setProperty('--arm', arm.toFixed(2) + 'deg');
      lathe.style.setProperty('--ex', ex.toFixed(3));
      lathe.style.setProperty('--gain', (0.55 + track * 0.45).toFixed(3));
    }
    if (cutArc) cutArc.setAttribute('stroke-dashoffset', String(ARC * (1 - track * 0.62)));
    if (radiusOut) radiusOut.textContent = 'RADIUS ' + (240 - track * 108).toFixed(1) + ' mm';
    if (pitchOut) pitchOut.textContent = 'PITCH ' + (2.4 - track * 0.9).toFixed(1) + ' µm';
  }

  /* ================================================================ pour gauge */
  var pourBlock = document.getElementById('pourBlock');
  var gauge = document.getElementById('gauge');
  var gaugeVal = document.getElementById('gaugeVal');
  var infoDepth = document.getElementById('infoDepth');
  var infoPitch = document.getElementById('infoPitch');
  var infoPass = document.getElementById('infoPass');
  var infoLoad = document.getElementById('infoLoad');
  var gaugeHint = document.getElementById('gaugeHint');
  var pourRows = Array.prototype.slice.call(document.querySelectorAll('.pour__row'));
  var PASSAGES = [
    [24, 'Ambient'], [38, 'Vocal'], [55, 'Mid band'], [68, 'Kick'], [75, 'Sub · limit']
  ];

  function pourFrame() {
    if (!pourBlock || !gauge) return;
    var rect = pourBlock.getBoundingClientRect();
    var vh = window.innerHeight;
    var t = clamp((vh * 0.86 - rect.top) / (rect.height * 0.82), 0, 1);
    t = smooth(t);
    var depth = t * 75;
    gauge.style.setProperty('--pour', (t * 0.94).toFixed(4));
    if (gaugeVal) gaugeVal.textContent = depth.toFixed(0);
    if (infoDepth) infoDepth.textContent = depth.toFixed(1) + ' µm';
    if (infoPitch) infoPitch.textContent = (2.4 - t * 1.1).toFixed(2) + ' µm';
    if (infoLoad) infoLoad.textContent = (0.32 + t * 1.52).toFixed(2) + ' N';
    if (infoPass) {
      var name = PASSAGES[PASSAGES.length - 1][1];
      for (var i = 0; i < PASSAGES.length; i++) { if (depth <= PASSAGES[i][0]) { name = PASSAGES[i][1]; break; } }
      infoPass.textContent = name;
    }
    if (gaugeHint) gaugeHint.textContent = depth.toFixed(0) + ' / 75 µm';
    pourRows.forEach(function (row) {
      var d = Number(row.getAttribute('data-depth'));
      row.classList.toggle('is-hot', depth >= d - 0.5);
    });
  }

  /* ================================================================ Web Audio */
  var player = document.getElementById('player');
  var playBtn = document.getElementById('playBtn');
  var playLabel = document.getElementById('playLabel');
  var stateOut = document.getElementById('playerState');
  var rpmOut = document.getElementById('rpmOut');
  var hzOut = document.getElementById('hzOut');
  var dbOut = document.getElementById('dbOut');
  var scope = document.getElementById('scopeCanvas');
  var scopeTag = document.getElementById('scopeTag');
  var sc = scope ? scope.getContext('2d') : null;

  var bench = {
    ctx: null, master: null, analyser: null, freqData: null, timeData: null,
    noise: null, noiseGain: null, noiseFilter: null,
    rumble: null, rumbleGain: null,
    playing: false, rpm: 33.333, plate: 'a',
    timer: null, nextTime: 0, step: 0, peaks: [], raf: 0
  };

  var PLATE_A = [55, 55, 65.41, 55, 49, 55, 73.42, 65.41];
  var PLATE_B = [220, 261.63, 329.63, 196, 220, 293.66, 329.63, 261.63];

  function makeNoise(ctx, seconds) {
    var len = Math.floor(ctx.sampleRate * seconds);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var d = buf.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var w = Math.random() * 2 - 1;
      last = (last + 0.03 * w) / 1.03;
      d[i] = last * 3.2 + w * 0.12;
      if (Math.random() < 0.00045) d[i] += (Math.random() * 2 - 1) * 0.9;
    }
    return buf;
  }

  function ensureCtx() {
    if (bench.ctx) return bench.ctx;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    var ctx = new AC();
    var master = ctx.createGain();
    master.gain.value = 0.0001;
    var analyser = ctx.createAnalyser();
    analyser.fftSize = 2048;
    analyser.smoothingTimeConstant = 0.72;
    master.connect(analyser);
    analyser.connect(ctx.destination);

    /* surface noise + crackle, looped */
    var noise = ctx.createBufferSource();
    noise.buffer = makeNoise(ctx, 3.2);
    noise.loop = true;
    var nf = ctx.createBiquadFilter();
    nf.type = 'bandpass';
    nf.frequency.value = 2600;
    nf.Q.value = 0.6;
    var ng = ctx.createGain();
    ng.gain.value = 0.9;
    noise.connect(nf); nf.connect(ng); ng.connect(master);
    noise.start();

    /* platter rumble */
    var rumble = ctx.createOscillator();
    rumble.type = 'sine';
    rumble.frequency.value = 27;
    var rg = ctx.createGain();
    rg.gain.value = 0.028;
    rumble.connect(rg); rg.connect(master);
    rumble.start();

    bench.ctx = ctx;
    bench.master = master;
    bench.analyser = analyser;
    bench.timeData = new Uint8Array(analyser.fftSize);
    bench.freqData = new Uint8Array(analyser.frequencyBinCount);
    bench.noiseGain = ng;
    bench.noiseFilter = nf;
    bench.rumbleGain = rg;
    return ctx;
  }

  function stepDur() { return bench.rpm > 40 ? 0.31 : 0.46; }

  function playStep(i, at) {
    var ctx = bench.ctx;
    var notes = bench.plate === 'a' ? PLATE_A : PLATE_B;
    var f = notes[i % notes.length];

    if (bench.plate === 'a') {
      var osc = ctx.createOscillator();
      var g = ctx.createGain();
      var lp = ctx.createBiquadFilter();
      osc.type = 'triangle';
      osc.frequency.value = f;
      lp.type = 'lowpass';
      lp.frequency.setValueAtTime(520, at);
      lp.frequency.exponentialRampToValueAtTime(180, at + 0.34);
      g.gain.setValueAtTime(0.0001, at);
      g.gain.exponentialRampToValueAtTime(0.13, at + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, at + 0.4);
      osc.connect(lp); lp.connect(g); g.connect(bench.master);
      osc.start(at); osc.stop(at + 0.46);
      if (i % 4 === 0) {
        var k = ctx.createOscillator();
        var kg = ctx.createGain();
        k.type = 'sine';
        k.frequency.setValueAtTime(96, at);
        k.frequency.exponentialRampToValueAtTime(44, at + 0.18);
        kg.gain.setValueAtTime(0.09, at);
        kg.gain.exponentialRampToValueAtTime(0.0001, at + 0.3);
        k.connect(kg); kg.connect(bench.master);
        k.start(at); k.stop(at + 0.32);
      }
    } else {
      var osc2 = ctx.createOscillator();
      var g2 = ctx.createGain();
      var lp2 = ctx.createBiquadFilter();
      osc2.type = 'sine';
      osc2.frequency.value = f;
      lp2.type = 'lowpass';
      lp2.frequency.value = 1900;
      g2.gain.setValueAtTime(0.0001, at);
      g2.gain.linearRampToValueAtTime(0.055, at + 0.12);
      g2.gain.exponentialRampToValueAtTime(0.0001, at + 1.15);
      osc2.connect(lp2); lp2.connect(g2); g2.connect(bench.master);
      osc2.start(at); osc2.stop(at + 1.2);

      var osc3 = ctx.createOscillator();
      var g3 = ctx.createGain();
      osc3.type = 'sine';
      osc3.frequency.value = f * 1.005;
      g3.gain.setValueAtTime(0.0001, at);
      g3.gain.linearRampToValueAtTime(0.03, at + 0.14);
      g3.gain.exponentialRampToValueAtTime(0.0001, at + 1.0);
      osc3.connect(g3); g3.connect(bench.master);
      osc3.start(at); osc3.stop(at + 1.05);
    }
  }

  function scheduler() {
    if (!bench.ctx || !bench.playing) return;
    var ctx = bench.ctx;
    while (bench.nextTime < ctx.currentTime + 0.24) {
      playStep(bench.step, bench.nextTime);
      bench.nextTime += stepDur();
      bench.step++;
    }
  }

  function peakLevel() {
    if (!bench.analyser) return -100;
    bench.analyser.getByteTimeDomainData(bench.timeData);
    var sum = 0;
    for (var i = 0; i < bench.timeData.length; i++) {
      var v = (bench.timeData[i] - 128) / 128;
      sum += v * v;
    }
    var rms = Math.sqrt(sum / bench.timeData.length);
    return 20 * Math.log10(Math.max(rms, 0.00001));
  }

  function drawScope() {
    if (!sc || !scope) return;
    var w = scope.width, h = scope.height;
    sc.clearRect(0, 0, w, h);

    sc.strokeStyle = 'rgba(232,236,244,0.07)';
    sc.lineWidth = 1;
    for (var x = 0; x <= w; x += w / 8) {
      sc.beginPath(); sc.moveTo(x, 0); sc.lineTo(x, h); sc.stroke();
    }
    for (var y = 0; y <= h; y += h / 4) {
      sc.beginPath(); sc.moveTo(0, y); sc.lineTo(w, y); sc.stroke();
    }

    if (bench.analyser && bench.playing) {
      bench.analyser.getByteTimeDomainData(bench.timeData);
      var d = bench.timeData;
      sc.beginPath();
      for (var i = 0; i < w; i++) {
        var idx = Math.floor((i / w) * d.length);
        var v = (d[idx] - 128) / 128;
        var yy = h / 2 + v * (h * 0.42);
        if (i === 0) sc.moveTo(i, yy); else sc.lineTo(i, yy);
      }
      sc.strokeStyle = '#E11D48';
      sc.lineWidth = 1.6;
      sc.stroke();
      sc.lineTo(w, h / 2); sc.lineTo(0, h / 2);
      sc.fillStyle = 'rgba(225,29,72,0.10)';
      sc.fill();

      /* real peak hold */
      var peak = 0;
      for (var j = 0; j < d.length; j++) peak = Math.max(peak, Math.abs((d[j] - 128) / 128));
      bench.peaks.push(peak);
      if (bench.peaks.length > 12) bench.peaks.shift();
      var hold = Math.max.apply(null, bench.peaks);
      sc.strokeStyle = 'rgba(37,99,235,0.85)';
      sc.lineWidth = 1;
      sc.beginPath();
      sc.moveTo(0, h / 2 - hold * (h * 0.42));
      sc.lineTo(w, h / 2 - hold * (h * 0.42));
      sc.stroke();
    } else {
      sc.strokeStyle = 'rgba(232,236,244,0.28)';
      sc.lineWidth = 1;
      sc.beginPath();
      sc.moveTo(0, h / 2); sc.lineTo(w, h / 2); sc.stroke();
    }
  }

  function loop() {
    bench.raf = 0;
    if (!bench.playing) return;
    var db = peakLevel();
    if (dbOut) dbOut.textContent = (db > -90 ? db.toFixed(1) : '—') + ' dB';
    drawScope();
    scheduler();
    bench.raf = raf(loop);
  }

  function startAudio() {
    var ctx = ensureCtx();
    if (!ctx) {
      window.Orpheo.toast({ title: 'No audio device', tag: 'ERR', msg: 'This browser did not expose a Web Audio context.', tone: 'cobalt' });
      return;
    }
    if (ctx.state === 'suspended') ctx.resume();
    bench.playing = true;
    bench.step = 0;
    bench.nextTime = ctx.currentTime + 0.06;
    bench.peaks = [];
    bench.master.gain.cancelScheduledValues(ctx.currentTime);
    bench.master.gain.setValueAtTime(Math.max(bench.master.gain.value, 0.0001), ctx.currentTime);
    bench.master.gain.exponentialRampToValueAtTime(0.85, ctx.currentTime + 0.35);
    bench.timer = window.setInterval(scheduler, 40);
    scheduler();
    if (player) player.classList.add('is-live');
    if (playBtn) { playBtn.setAttribute('aria-pressed', 'true'); }
    if (playLabel) playLabel.textContent = 'Stop';
    if (stateOut) stateOut.textContent = 'Cutting';
    if (scopeTag) scopeTag.textContent = 'GROOVE SIGNAL · LIVE';
    applyRpm(bench.rpm);
    loop();
  }

  function stopAudio() {
    if (!bench.ctx) return;
    var ctx = bench.ctx;
    bench.playing = false;
    clearInterval(bench.timer);
    bench.timer = null;
    cancelAnimationFrame(bench.raf);
    bench.master.gain.cancelScheduledValues(ctx.currentTime);
    bench.master.gain.setValueAtTime(Math.max(bench.master.gain.value, 0.0001), ctx.currentTime);
    bench.master.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + 0.22);
    if (player) player.classList.remove('is-live');
    if (playBtn) playBtn.setAttribute('aria-pressed', 'false');
    if (playLabel) playLabel.textContent = 'Play test cut';
    if (stateOut) stateOut.textContent = 'Standby';
    if (scopeTag) scopeTag.textContent = 'GROOVE SIGNAL · IDLE';
    if (dbOut) dbOut.textContent = '—';
    if (hzOut) hzOut.textContent = '—';
    window.setTimeout(function () { if (!bench.playing) drawScope(); }, 260);
  }

  function applyRpm(v) {
    bench.rpm = v;
    if (player) {
      player.setAttribute('data-rpm', v > 40 ? '45' : '33');
    }
    if (rpmOut) rpmOut.textContent = v > 40 ? '45.00' : '33.33';
    if (bench.ctx) {
      var t = bench.ctx.currentTime;
      bench.noiseFilter.frequency.setTargetAtTime(v > 40 ? 3400 : 2600, t, 0.12);
      bench.noiseGain.gain.setTargetAtTime(v > 40 ? 1.15 : 0.9, t, 0.12);
    }
    if (bench.playing && hzOut) hzOut.textContent = (bench.plate === 'a' ? 55 : 220) + ' Hz';
  }

  if (playBtn) {
    playBtn.addEventListener('click', function () {
      if (bench.playing) stopAudio(); else startAudio();
    });
  }
  var rpm33 = document.getElementById('rpm33');
  var rpm45 = document.getElementById('rpm45');
  if (rpm33) rpm33.addEventListener('click', function () {
    rpm33.setAttribute('aria-pressed', 'true');
    rpm45.setAttribute('aria-pressed', 'false');
    applyRpm(33.333);
    if (bench.playing) window.Orpheo.toast({ title: 'Platter 33⅓', tag: 'SPEED', msg: 'Groove wall speed 0.46 m/s. Surface noise drops to 33 RPM level.', tone: 'ok', life: 4200 });
  });
  if (rpm45) rpm45.addEventListener('click', function () {
    rpm45.setAttribute('aria-pressed', 'true');
    rpm33.setAttribute('aria-pressed', 'false');
    applyRpm(45);
    if (bench.playing) window.Orpheo.toast({ title: 'Platter 45', tag: 'SPEED', msg: 'Groove wall speed 0.62 m/s. Brighter, and the plate wears faster.', tone: 'cobalt', life: 4200 });
  });

  document.querySelectorAll('.vinyl-pick .chip-btn').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.vinyl-pick .chip-btn').forEach(function (o) { o.setAttribute('aria-pressed', 'false'); });
      b.setAttribute('aria-pressed', 'true');
      bench.plate = b.getAttribute('data-plate');
      bench.step = 0;
      if (hzOut) hzOut.textContent = bench.playing ? (bench.plate === 'a' ? '55 Hz' : '220 Hz') : '—';
      if (bench.playing) window.Orpheo.toast({
        title: bench.plate === 'a' ? 'Plate A · bass' : 'Plate B · strings',
        tag: 'SOURCE',
        msg: bench.plate === 'a' ? 'Low-passed triangle at 55 Hz, kick on every fourth step.' : 'Two detuned sines, 220 Hz root, long release.',
        tone: 'cobalt', life: 4200
      });
    });
  });

  document.addEventListener('visibilitychange', function () {
    if (document.hidden && bench.playing) stopAudio();
  });

  /* ================================================================== toasts */
  var alertCount = document.getElementById('alertCount');
  var fired = 0;
  document.addEventListener('orpheo:toastcount', function (e) {
    if (alertCount) alertCount.textContent = e.detail + (e.detail === 1 ? ' alert' : ' alerts');
  });

  var TOASTS = {
    heat: { title: 'Head temp 41.8 °C', tag: 'WARN', tone: '', msg: 'Above the 40 °C ceiling. The bench is cooling the head — hold the cut for 90 s.' },
    stylus: { title: 'Stylus 42 h 06 m', tag: 'SERVICE', tone: 'cobalt', msg: 'Two hours before the 44 h change interval. Book a swap after this plate.' },
    chip: { title: 'Chip vacuum 1.4 kPa', tag: 'HOLD', tone: '', msg: 'Swarf is not clearing the groove. Lift the head and clear the chip tray before side B.' },
    room: { title: 'Room logged', tag: 'OK', tone: 'ok', msg: '21.4 °C · 48 % RH · written to cut log 0x4F.' }
  };

  document.querySelectorAll('[data-toast]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-toast');
      var cfg = TOASTS[key];
      if (!cfg) return;
      fired++;
      window.Orpheo.toast(cfg);
    });
  });

  /* ============================================================ scroll loop */
  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    raf(function () {
      deckFrame();
      pourFrame();
      ticking = false;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', function () { deckFrame(); pourFrame(); });
  deckFrame();
  pourFrame();
  drawScope();

  /* knob: keep a gentle idle redraw of the scope when stopped */
  window.setTimeout(function () { if (!bench.playing) drawScope(); }, 300);
})();
