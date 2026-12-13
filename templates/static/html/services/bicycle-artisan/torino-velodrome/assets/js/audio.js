/* Torino Velodrome — Web Audio: coasting freewheel and wind tunnel.
   Nothing is created or started until the visitor turns sound on. */
(function () {
  'use strict';

  var ctx = null, master = null;
  var hubGain = null, windGain = null, windFilter = null, windSrc = null;
  var tickTimer = null, tickOn = false, mode = 0, muted = true;

  function noiseBuffer(seconds, brown) {
    var len = Math.floor(ctx.sampleRate * seconds);
    var buf = ctx.createBuffer(1, len, ctx.sampleRate);
    var data = buf.getChannelData(0);
    var last = 0;
    for (var i = 0; i < len; i++) {
      var white = Math.random() * 2 - 1;
      if (brown) { last = (last + 0.02 * white) / 1.02; data[i] = last * 3.2; }
      else data[i] = white;
    }
    return buf;
  }

  function build() {
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain();
    master.gain.value = 0.9;
    master.connect(ctx.destination);

    /* ---- freewheel: a taut hub with a fast ratchet */
    hubGain = ctx.createGain();
    hubGain.gain.value = 0;
    hubGain.connect(master);

    var hubBody = ctx.createOscillator();
    hubBody.type = 'triangle';
    hubBody.frequency.value = 96;
    var bodyGain = ctx.createGain();
    bodyGain.gain.value = 0.05;
    hubBody.connect(bodyGain); bodyGain.connect(hubGain);
    hubBody.start();

    var hubAir = ctx.createBufferSource();
    hubAir.buffer = noiseBuffer(2, false);
    hubAir.loop = true;
    var bp = ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.frequency.value = 3400; bp.Q.value = 1.6;
    var airGain = ctx.createGain(); airGain.gain.value = 0.05;
    hubAir.connect(bp); bp.connect(airGain); airGain.connect(hubGain);
    hubAir.start();

    var tickBuf = ctx.createBuffer(1, Math.floor(ctx.sampleRate * 0.012), ctx.sampleRate);
    var td = tickBuf.getChannelData(0);
    for (var i = 0; i < td.length; i++) {
      var env = Math.pow(1 - i / td.length, 7);
      td[i] = (Math.random() * 2 - 1) * env;
    }
    function tick() {
      if (!tickOn) return;
      var s = ctx.createBufferSource();
      s.buffer = tickBuf;
      var hp = ctx.createBiquadFilter();
      hp.type = 'highpass'; hp.frequency.value = 2600;
      var g = ctx.createGain(); g.gain.value = 0.5;
      s.connect(hp); hp.connect(g); g.connect(hubGain);
      s.start();
      tickTimer = window.setTimeout(tick, 46 + Math.random() * 14);
    }
    window.tvTick = tick;

    /* ---- wind tunnel: brown noise through a breathing low-pass */
    windGain = ctx.createGain();
    windGain.gain.value = 0;
    windGain.connect(master);
    windSrc = ctx.createBufferSource();
    windSrc.buffer = noiseBuffer(4, true);
    windSrc.loop = true;
    windFilter = ctx.createBiquadFilter();
    windFilter.type = 'lowpass'; windFilter.frequency.value = 620; windFilter.Q.value = 0.7;
    var wg = ctx.createGain(); wg.gain.value = 0.55;
    windSrc.connect(windFilter); windFilter.connect(wg); wg.connect(windGain);
    windSrc.start();

    var lfo = ctx.createOscillator();
    lfo.frequency.value = 0.09;
    var lfoGain = ctx.createGain(); lfoGain.gain.value = 190;
    lfo.connect(lfoGain); lfoGain.connect(windFilter.frequency);
    lfo.start();
  }

  function ramp(node, to, sec) {
    if (!node) return;
    var t = ctx.currentTime;
    node.gain.cancelScheduledValues(t);
    node.gain.setValueAtTime(node.gain.value, t);
    node.gain.linearRampToValueAtTime(to, t + (sec || 0.5));
  }

  function apply() {
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume();
    var on = !muted;
    ramp(hubGain, on && mode === 1 ? 0.5 : 0, 0.4);
    ramp(windGain, on && mode === 2 ? 0.32 : 0, 0.6);
    var wantTick = on && mode === 1;
    if (wantTick && !tickOn) { tickOn = true; window.tvTick(); }
    if (!wantTick) { tickOn = false; clearTimeout(tickTimer); }
  }

  window.tvAudio = {
    set: function (next) {
      if (!ctx) build();
      mode = next;
      muted = next === 0;
      apply();
    },
    mute: function (m) {
      muted = !!m;
      apply();
    }
  };
})();
