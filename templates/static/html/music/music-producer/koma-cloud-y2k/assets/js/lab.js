/* ==========================================================================
   KOMA & CLOUD — lab.js
   Patch bay with real cable geometry, four routing destinations, four
   Frutiger lighting presets and an oscillator voice card with a scope.
   ========================================================================== */
(function () {
  'use strict';
  var bay = document.getElementById('bay');
  var patch = document.getElementById('patch');
  if (!patch) return;
  var wires = document.getElementById('wires');
  var statusEl = document.getElementById('patchStatus');
  var clearBtn = document.getElementById('patchClear');
  var NS = 'http://www.w3.org/2000/svg';

  var SRC_LABEL = { 'osc-a': 'OSC A', 'osc-b': 'OSC B', noise: 'NOISE', lfo: 'LFO' };
  var DST_LABEL = { lpf: 'LPF', vca: 'VCA', ring: 'RING', delay: 'DELAY' };
  var ORDER = ['lpf', 'vca', 'ring', 'delay'];
  var state = { lpf: null, vca: null, ring: null, delay: null };
  var selected = null;

  var srcJacks = Array.prototype.slice.call(patch.querySelectorAll('[data-src]'));
  var dstJacks = Array.prototype.slice.call(patch.querySelectorAll('[data-dst]'));

  function setPressed(el, on) {
    el.setAttribute('aria-pressed', on ? 'true' : 'false');
    el.classList.toggle('is-on', on);
  }
  function label(dst) {
    var s = state[dst];
    return s ? SRC_LABEL[s] + ' → ' + DST_LABEL[dst] : '';
  }

  function drawWires() {
    var box = patch.getBoundingClientRect();
    if (!box.width) return;
    wires.setAttribute('viewBox', '0 0 ' + box.width + ' ' + box.height);
    wires.setAttribute('width', box.width);
    wires.setAttribute('height', box.height);
    while (wires.firstChild) wires.removeChild(wires.firstChild);

    ORDER.forEach(function (dst, i) {
      var src = state[dst];
      if (!src) return;
      var a = patch.querySelector('[data-src="' + src + '"] .jack__hole');
      var b = patch.querySelector('[data-dst="' + dst + '"] .jack__hole');
      if (!a || !b) return;
      var ra = a.getBoundingClientRect();
      var rb = b.getBoundingClientRect();
      var x1 = ra.left + ra.width / 2 - box.left, y1 = ra.top + ra.height / 2 - box.top;
      var x2 = rb.left + rb.width / 2 - box.left, y2 = rb.top + rb.height / 2 - box.top;
      var sag = Math.max(26, Math.abs(y2 - y1) * 0.34 + Math.abs(x2 - x1) * 0.07);
      var d = 'M' + x1.toFixed(1) + ' ' + y1.toFixed(1) +
              ' C' + (x1 + (x2 - x1) * 0.24).toFixed(1) + ' ' + (y1 + sag).toFixed(1) +
              ' ' + (x1 + (x2 - x1) * 0.76).toFixed(1) + ' ' + (y2 + sag).toFixed(1) +
              ' ' + x2.toFixed(1) + ' ' + y2.toFixed(1);
      var glow = document.createElementNS(NS, 'path');
      glow.setAttribute('d', d);
      glow.setAttribute('class', 'wire wire--glow');
      var cab = document.createElementNS(NS, 'path');
      cab.setAttribute('d', d);
      cab.setAttribute('class', 'wire wire--' + (i % 3));
      wires.appendChild(glow);
      wires.appendChild(cab);

      [[x1, y1], [x2, y2]].forEach(function (p) {
        var plug = document.createElementNS(NS, 'circle');
        plug.setAttribute('cx', p[0].toFixed(1));
        plug.setAttribute('cy', p[1].toFixed(1));
        plug.setAttribute('r', 4.5);
        plug.setAttribute('class', 'plug');
        wires.appendChild(plug);
      });
    });
  }

  function render(announce) {
    ORDER.forEach(function (dst) {
      var btn = patch.querySelector('[data-dst="' + dst + '"]');
      if (!btn) return;
      var em = btn.querySelector('em');
      if (!btn.dataset.base) btn.dataset.base = em ? em.textContent : '';
      btn.classList.toggle('is-patched', !!state[dst]);
      btn.setAttribute('aria-pressed', state[dst] ? 'true' : 'false');
      if (em) em.textContent = state[dst] ? SRC_LABEL[state[dst]] : btn.dataset.base;
      btn.setAttribute('aria-label', DST_LABEL[dst] + ' input' + (state[dst] ? ', patched from ' + SRC_LABEL[state[dst]] : ', empty'));
    });
    srcJacks.forEach(function (s) {
      var key = s.getAttribute('data-src');
      var used = ORDER.some(function (d) { return state[d] === key; });
      s.classList.toggle('is-used', used);
      s.setAttribute('data-used', used ? 'patching' : '');
    }, 0);
    drawWires();
    if (window.KomaSound) window.KomaSound.setPatch(state);
    if (!statusEl) return;
    var list = ORDER.filter(function (d) { return state[d]; }).map(function (d) { return label(d); });
    statusEl.textContent = list.length
      ? 'Patched: ' + list.join(' · ') + (selected ? ' — ' + SRC_LABEL[selected] + ' still held' : '')
      : (selected ? SRC_LABEL[selected] + ' held. Choose a destination.' : 'No cables. Pick a source, then a destination.');
  }

  srcJacks.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var k = btn.getAttribute('data-src');
      selected = selected === k ? null : k;
      srcJacks.forEach(function (b) { setPressed(b, b.getAttribute('data-src') === selected); });
      if (selected && window.KomaSound) window.KomaSound.chime(1.2);
      render();
    });
  });

  dstJacks.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var k = btn.getAttribute('data-dst');
      if (state[k]) {
        state[k] = null;
        if (window.KomaSound) window.KomaSound.chime(0.75);
      } else if (selected) {
        state[k] = selected;
        if (window.KomaSound) window.KomaSound.chime(1.6);
      } else {
        if (statusEl) statusEl.textContent = 'Hold a source first: OSC A, OSC B, NOISE or LFO.';
        btn.classList.add('jack--nudge');
        window.setTimeout(function () { btn.classList.remove('jack--nudge'); }, 480);
        return;
      }
      render();
    });
  });

  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape' || !selected) return;
    selected = null;
    srcJacks.forEach(function (b) { setPressed(b, false); });
    render();
  });

  if (clearBtn) {
    clearBtn.addEventListener('click', function () {
      ORDER.forEach(function (d) { state[d] = null; });
      selected = null;
      srcJacks.forEach(function (b) { setPressed(b, false); });
      render();
      document.querySelectorAll('[data-preset]').forEach(function (p) {
        p.classList.remove('is-on');
        p.setAttribute('aria-pressed', 'false');
      });
    });
  }

  /* --- presets */
  var PRESETS = {
    chime: { lpf: 'osc-a', vca: 'osc-a', ring: null, delay: 'lfo' },
    bass: { lpf: 'osc-b', vca: 'osc-b', ring: 'osc-b', delay: null },
    pulse: { lpf: 'osc-a', vca: 'lfo', ring: 'osc-a', delay: 'osc-a' }
  };
  document.querySelectorAll('[data-preset]').forEach(function (btn) {
    btn.setAttribute('aria-pressed', 'false');
    btn.addEventListener('click', function () {
      var p = PRESETS[btn.getAttribute('data-preset')];
      if (!p) return;
      ORDER.forEach(function (d) { state[d] = p[d] || null; });
      selected = null;
      srcJacks.forEach(function (b) { setPressed(b, false); });
      document.querySelectorAll('[data-preset]').forEach(function (o) {
        var on = o === btn;
        o.classList.toggle('is-on', on);
        o.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      render();
      if (window.KomaSound) window.KomaSound.chime(2);
    });
  });

  /* --- Frutiger lighting presets */
  var lighting = document.getElementById('lighting');
  if (lighting) {
    var lights = Array.prototype.slice.call(lighting.querySelectorAll('[data-light]'));
    lights.forEach(function (b) {
      b.addEventListener('click', function () {
        var key = b.getAttribute('data-light');
        bay.setAttribute('data-light', key);
        lights.forEach(function (o) {
          var on = o === b;
          o.classList.toggle('is-on', on);
          o.setAttribute('aria-pressed', on ? 'true' : 'false');
        });
        document.querySelectorAll('.swatches__sw').forEach(function (sw) {
          sw.classList.toggle('is-on', sw.getAttribute('data-sw') === key);
        });
        if (window.KomaSound) window.KomaSound.chime(1.4);
      });
    });
  }

  /* --- oscillator voice card */
  var scope = document.getElementById('scope');
  var ctx2d = scope ? scope.getContext('2d') : null;
  var wave = 'triangle';
  var cutoff = 4200, q = 1, decay = 340;
  var phase = 0;

  function shape(type, p) {
    var x = p % 1;
    switch (type) {
      case 'sine': return Math.sin(x * Math.PI * 2);
      case 'sawtooth': return 2 * x - 1;
      case 'square': return x < 0.5 ? 1 : -1;
      default: return x < 0.5 ? (4 * x - 1) : (3 - 4 * x);
    }
  }

  function drawScope() {
    if (!ctx2d) return;
    var w = scope.width, h = scope.height;
    ctx2d.clearRect(0, 0, w, h);
    ctx2d.fillStyle = '#061020';
    ctx2d.fillRect(0, 0, w, h);
    ctx2d.strokeStyle = 'rgba(232,244,248,.10)';
    ctx2d.lineWidth = 1;
    for (var gx = 0; gx <= w; gx += w / 16) {
      ctx2d.beginPath(); ctx2d.moveTo(gx, 0); ctx2d.lineTo(gx, h); ctx2d.stroke();
    }
    for (var gy = 0; gy <= h; gy += h / 6) {
      ctx2d.beginPath(); ctx2d.moveTo(0, gy); ctx2d.lineTo(w, gy); ctx2d.stroke();
    }

    var n = 260, samples = [], amp = h * 0.34;
    for (var i = 0; i < n; i++) samples.push(shape(wave, i / n * 3 + phase));
    var norm = (cutoff - 200) / 7800;
    var radius = Math.round((1 - norm) * 7);
    if (radius > 0) {
      var sm = samples.slice();
      for (var k = 0; k < n; k++) {
        var acc = 0, c = 0;
        for (var o = -radius; o <= radius; o++) {
          var idx = k + o;
          if (idx < 0 || idx >= n) continue;
          acc += samples[idx]; c++;
        }
        sm[k] = acc / c;
      }
      samples = sm;
    }
    ctx2d.beginPath();
    for (var s = 0; s < n; s++) {
      var X = s / (n - 1) * w;
      var Y = h / 2 - samples[s] * amp;
      if (s === 0) ctx2d.moveTo(X, Y); else ctx2d.lineTo(X, Y);
    }
    var grad = ctx2d.createLinearGradient(0, 0, w, 0);
    grad.addColorStop(0, '#84CC16');
    grad.addColorStop(0.55, '#7FD4F0');
    grad.addColorStop(1, '#0284C7');
    ctx2d.strokeStyle = grad;
    ctx2d.lineWidth = 2.4;
    ctx2d.shadowColor = 'rgba(132,204,22,.55)';
    ctx2d.shadowBlur = 12;
    ctx2d.stroke();
    ctx2d.shadowBlur = 0;
  }

  function animate() {
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var on = window.KomaSound && window.KomaSound.isOn();
    if (on && !reduce) { phase += 0.022; drawScope(); }
    requestAnimationFrame(animate);
  }

  var waveBtns = Array.prototype.slice.call(document.querySelectorAll('[data-wave]'));
  waveBtns.forEach(function (b) {
    b.addEventListener('click', function () {
      wave = b.getAttribute('data-wave');
      waveBtns.forEach(function (o) {
        var on = o === b;
        o.classList.toggle('is-on', on);
        o.setAttribute('aria-pressed', on ? 'true' : 'false');
      });
      if (window.KomaSound) { window.KomaSound.setTone({ wave: wave }); window.KomaSound.chime(1.8); }
      phase = 0;
      drawScope();
    });
  });

  var cutoffEl = document.getElementById('cutoff');
  var resEl = document.getElementById('res');
  var decayEl = document.getElementById('decay');
  var cutoffOut = document.getElementById('cutoffOut');
  var resOut = document.getElementById('resOut');
  var decayOut = document.getElementById('decayOut');

  function readSliders() {
    cutoff = Number(cutoffEl.value);
    q = Number(resEl.value);
    decay = Number(decayEl.value);
    if (cutoffOut) cutoffOut.textContent = (cutoff / 1000).toFixed(2) + ' kHz';
    if (resOut) resOut.textContent = q.toFixed(1);
    if (decayOut) decayOut.textContent = decay + ' ms';
    if (window.KomaSound) window.KomaSound.setTone({ cutoff: cutoff, q: q, decay: decay });
    drawScope();
  }
  [cutoffEl, resEl, decayEl].forEach(function (el) { if (el) el.addEventListener('input', readSliders); });

  /* paint cable rails behind the range thumbs */
  function paintRails() {
    [cutoffEl, resEl, decayEl].forEach(function (el) {
      if (!el) return;
      var rail = el.parentElement.querySelector('.slider__rail');
      if (!rail) return;
      var pct = (el.value - el.min) / (el.max - el.min) * 100;
      rail.style.setProperty('--pct', pct.toFixed(1) + '%');
    });
  }
  [cutoffEl, resEl, decayEl].forEach(function (el) { if (el) el.addEventListener('input', paintRails); });

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(drawWires, 120);
  });
  if ('ResizeObserver' in window) new ResizeObserver(drawWires).observe(patch);
  window.addEventListener('load', function () { drawWires(); });

  readSliders();
  paintRails();
  drawScope();
  render();
  requestAnimationFrame(animate);
})();
