/* Bramwell Clockworks — home page: staircase telemetry, tourbillon explode,
   pour-scroll power reserve, page HUD, preview cutouts. */
(function () {
  'use strict';
  var $ = window.Bramwell.$;
  var $$ = window.Bramwell.$$;
  var reduced = window.Bramwell.reduced;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };

  /* ================= escapement telemetry ================= */
  var ampEl = $('[data-tel-amp]');
  var rateEl = $('[data-tel-rate]');
  var reserveEl = $('[data-tel-reserve]');
  var sparkLine = $('[data-spark-line]');
  var sparkDot = $('[data-spark-dot]');
  var amp = 310.4, rate = 1.2, reserve = 41.8;
  var samples = [];
  for (var i = 0; i < 48; i++) samples.push(1.2 + (Math.sin(i * 0.42) * 0.34) + (Math.random() - 0.5) * 0.28);

  function drawSpark() {
    if (!sparkLine) return;
    var d = '';
    var n = samples.length;
    for (var i = 0; i < n; i++) {
      var x = (i / (n - 1)) * 200;
      var y = 26 - (samples[i] / 12) * 20;
      d += (i === 0 ? 'M' : 'L') + x.toFixed(1) + ' ' + clamp(y, 3, 49).toFixed(1);
    }
    sparkLine.setAttribute('d', d);
    if (sparkDot) {
      var ly = 26 - (samples[n - 1] / 12) * 20;
      sparkDot.setAttribute('cx', '200');
      sparkDot.setAttribute('cy', clamp(ly, 3, 49).toFixed(1));
    }
  }
  drawSpark();

  if (ampEl) {
    var beatTicks = 0;
    var telemetry = setInterval(function () {
      amp = clamp(amp + (Math.random() - 0.5) * 0.34, 309.2, 311.4);
      rate = clamp(rate + (Math.random() - 0.5) * 0.14, 0.9, 1.5);
      reserve = Math.max(0, reserve - 0.0025);
      samples.push(rate + (Math.random() - 0.5) * 0.22);
      samples.shift();
      ampEl.textContent = amp.toFixed(1);
      rateEl.textContent = (rate >= 0 ? '+' : '') + rate.toFixed(1);
      reserveEl.textContent = reserve.toFixed(1);
      drawSpark();
      beatTicks++;
    }, 900);
    window.addEventListener('pagehide', function () { clearInterval(telemetry); });
  }

  /* ================= tourbillon part paths ================= */
  var teethHost = $('[data-escape-teeth]');
  if (teethHost) {
    var teeth = '', cxx = 246, cyy = 348, count = 15;
    for (var t = 0; t < count; t++) {
      var a0 = (t / count) * Math.PI * 2;
      var a1 = a0 + (Math.PI * 2 / count) * 0.16;
      var a2 = a0 + (Math.PI * 2 / count) * 0.52;
      var a3 = a0 + (Math.PI * 2 / count) * 0.64;
      var p = [
        [cxx + Math.cos(a0) * 35, cyy + Math.sin(a0) * 35],
        [cxx + Math.cos(a1) * 44, cyy + Math.sin(a1) * 44],
        [cxx + Math.cos(a2) * 44, cyy + Math.sin(a2) * 44],
        [cxx + Math.cos(a3) * 35, cyy + Math.sin(a3) * 35]
      ];
      teeth += '<path d="M' + p[0].map(function (v) { return v.toFixed(1); }).join(' ') +
        'L' + p[1].map(function (v) { return v.toFixed(1); }).join(' ') +
        'L' + p[2].map(function (v) { return v.toFixed(1); }).join(' ') +
        'L' + p[3].map(function (v) { return v.toFixed(1); }).join(' ') + 'Z"/>';
    }
    teethHost.innerHTML = teeth;
  }

  function spiralPath(cx, cy, r0, r1, turns, steps, rot) {
    var out = '';
    for (var s = 0; s <= steps; s++) {
      var q = s / steps;
      var ang = q * turns * Math.PI * 2 + (rot || 0);
      var rad = r0 + (r1 - r0) * q;
      out += (s === 0 ? 'M' : 'L') + (cx + Math.cos(ang) * rad).toFixed(1) + ' ' + (cy + Math.sin(ang) * rad).toFixed(1);
    }
    return out;
  }
  var miniHair = $('[data-mini-hair]');
  if (miniHair) miniHair.setAttribute('d', spiralPath(150, 150, 14, 66, 3.6, 260, 0.6));

  var hairHost = $('[data-hairspring]');
  if (hairHost) {
    var pEl = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    pEl.setAttribute('d', spiralPath(300, 300, 10, 86, 4.2, 300, 0));
    hairHost.appendChild(pEl);
  }

  /* ================= scroll explode ================= */
  var section = $('[data-explode]');
  var wrap = $('[data-explode-wrap]');
  if (section && wrap && !reduced) {
    var parts = $$('.tb-part', section).map(function (el) {
      return {
        el: el,
        tx: parseFloat(el.getAttribute('data-tx')) || 0,
        ty: parseFloat(el.getAttribute('data-ty')) || 0,
        rot: parseFloat(el.getAttribute('data-rot')) || 0,
        cx: parseFloat(el.getAttribute('data-cx')) || 300,
        cy: parseFloat(el.getAttribute('data-cy')) || 300,
        sc: parseFloat(el.getAttribute('data-scale')) || 1
      };
    });
    var labels = $$('.tb-label', section);
    var pctEl = $('[data-explode-pct]', section);
    var barEl = $('[data-explode-bar]', section);
    var lastP = -1;

    var render = function () {
      var rect = wrap.getBoundingClientRect();
      var total = rect.height - window.innerHeight;
      var raw = total > 0 ? (-rect.top) / total : 0;
      var p = clamp(raw, 0, 1);
      var e = p < 0.1 ? 0 : clamp((p - 0.1) / 0.9, 0, 1);
      var ease = e * e * (3 - 2 * e);
      if (Math.abs(p - lastP) > 0.0008) {
        lastP = p;
        for (var i = 0; i < parts.length; i++) {
          var pt = parts[i];
          var sc = 1 + (pt.sc - 1) * ease;
          pt.el.setAttribute('transform',
            'translate(' + (pt.tx * ease).toFixed(2) + ' ' + (pt.ty * ease).toFixed(2) + ') ' +
            'translate(' + pt.cx + ' ' + pt.cy + ') ' +
            'rotate(' + (pt.rot * ease).toFixed(2) + ') ' +
            'scale(' + sc.toFixed(3) + ') translate(' + (-pt.cx) + ' ' + (-pt.cy) + ')');
        }
        var showLabels = ease > 0.52;
        labels.forEach(function (l) { l.classList.toggle('is-in', showLabels); });
        if (pctEl) pctEl.textContent = String(Math.round(ease * 100)).padStart(2, '0') + '%';
        if (barEl) barEl.style.transform = 'scaleX(' + ease.toFixed(3) + ')';
        section.classList.toggle('finished', p > 0.97);
      }
      ticking = false;
    };
    var ticking = false;
    var request = function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(render); }
    };
    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    render();
  }

  /* ================= power reserve pour ================= */
  var reserveWrap = $('[data-reserve]');
  if (reserveWrap) {
    var numEl = $('[data-reserve-num]');
    var fillEl = $('[data-reserve-fill]');
    var surfEl = $('[data-reserve-surface]');
    var stateEl = $('[data-reserve-state]');
    var pctEl2 = $('[data-reserve-pct]');
    var hudArc = $('[data-hud-arc]');
    var hudVal = $('[data-hud-val]');
    var HUD_C = 169.646;
    var lastHours = -1;

    var paint = function () {
      var rect = reserveWrap.getBoundingClientRect();
      var p = clamp((window.innerHeight * 0.92 - rect.top) / (rect.height + window.innerHeight * 0.72), 0, 1);
      var hours = Math.round(p * 72);
      if (hours !== lastHours) {
        lastHours = hours;
        if (numEl) numEl.textContent = String(hours).padStart(2, '0');
        if (fillEl) fillEl.setAttribute('width', (p * 556).toFixed(1));
        if (surfEl) surfEl.setAttribute('width', (p * 556).toFixed(1));
        if (pctEl2) pctEl2.textContent = Math.round(p * 100) + '%';
        if (stateEl) stateEl.textContent = hours < 1 ? 'At rest' : hours < 24 ? 'Winding' : hours < 48 ? 'First day in' : hours < 66 ? 'Second day in' : hours < 72 ? 'Third day in' : 'Full wind · 72 h';
      }
      if (hudArc) {
        var doc = document.documentElement;
        var max = doc.scrollHeight - window.innerHeight;
        var sp = max > 0 ? clamp(window.scrollY / max, 0, 1) : 0;
        hudArc.setAttribute('stroke-dashoffset', (HUD_C * (1 - sp)).toFixed(1));
        if (hudVal) hudVal.textContent = Math.round(sp * 72) + 'h';
      }
      reserveTicking = false;
    };
    var reserveTicking = false;
    var reserveReq = function () {
      if (!reserveTicking) { reserveTicking = true; window.requestAnimationFrame(paint); }
    };
    window.addEventListener('scroll', reserveReq, { passive: true });
    window.addEventListener('resize', reserveReq);
    paint();
  }

  /* barrel ticks */
  var tickGroup = $('.barrel .tick');
  if (tickGroup) {
    var tk = '';
    for (var i = 0; i <= 12; i++) {
      var tx = 42 + i * (556 / 12);
      var major = i % 3 === 0;
      tk += '<line x1="' + tx.toFixed(1) + '" y1="' + (major ? 144 : 148) + '" x2="' + tx.toFixed(1) + '" y2="' + (major ? 156 : 153) + '" stroke="rgba(15,20,27,' + (major ? '.55' : '.3') + ')" stroke-width="1"/>';
    }
    tickGroup.innerHTML = tk;
  }

  /* ================= preview cutouts ================= */
  if (window.BramwellCutouts) {
    var specs = {
      '0': { index: 0, shape: 'round', rotor: 'central', label: 'BW-04 Meridian automatic movement cutout', engrave: 'BW-04 · MERIDIAN', jewels: 17, beatLabel: '28,800 A/H' },
      '2': { index: 2, shape: 'cushion', rotor: 'none', label: 'BW-11 Vantage twin-barrel movement cutout', engrave: 'BW-11 · VANTAGE', jewels: 19, beatLabel: '28,800 A/H' },
      '3': { index: 3, shape: 'tonneau', rotor: 'none', label: 'BW-21 Anvil tourbillon movement cutout', engrave: 'BW-21 · ANVIL', jewels: 23, beatLabel: '21,600 A/H' }
    };
    $$('[data-cut]').forEach(function (host) {
      var spec = specs[host.getAttribute('data-cut')];
      if (spec) host.innerHTML = window.BramwellCutouts.build(spec);
    });
  }

  /* ================= reduced motion: settle the explode ================= */
  if (reduced && section) {
    var parts2 = $$('.tb-part', section);
    parts2.forEach(function (el) {
      el.setAttribute('transform', 'translate(' + el.getAttribute('data-tx') + ' ' + el.getAttribute('data-ty') + ') translate(' + el.getAttribute('data-cx') + ' ' + el.getAttribute('data-cy') + ') rotate(' + el.getAttribute('data-rot') + ') scale(' + el.getAttribute('data-scale') + ') translate(-' + el.getAttribute('data-cx') + ' -' + el.getAttribute('data-cy') + ')');
    });
    $$('.tb-label', section).forEach(function (l) { l.classList.add('is-in'); });
  }
})();
