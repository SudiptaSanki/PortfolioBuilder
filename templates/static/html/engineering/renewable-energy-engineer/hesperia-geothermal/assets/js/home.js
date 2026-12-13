/* Hesperia Geothermal — field page
   oversized band · scroll-explode cutaway · enthalpy pour gauge · shift log */
(function () {
  'use strict';

  var H = window.Hesperia || {};
  var reduced = H.reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var clamp = H.clamp || function (v, a, b) { return Math.min(b, Math.max(a, v)); };
  var lerp = H.lerp || function (a, b, t) { return a + (b - a) * t; };

  /* ---------- wordmark: fit the band exactly ---------- */
  var mark = $('.wordmark');
  var markSpans = $$('.wordmark span');
  function fitWordmark() {
    if (!mark || !markSpans.length) return;
    mark.style.fontSize = '100px';
    var total = markSpans.reduce(function (sum, el) { return sum + el.getBoundingClientRect().width; }, 0);
    var avail = mark.clientWidth - 10;
    if (total > 0 && avail > 0) {
      mark.style.fontSize = (avail / total * 100 * 0.998).toFixed(2) + 'px';
    }
  }
  fitWordmark();
  window.addEventListener('resize', function () { requestAnimationFrame(fitWordmark); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitWordmark);
  if (mark) requestAnimationFrame(function () { mark.classList.add('is-in'); });

  /* ---------- scroll explode ---------- */
  var section = $('[data-explode]');
  var stage = $('[data-stage]');
  var svg = $('.unit');
  var root = $('#unitRoot');
  var pctEl = $('[data-explode-pct]');
  var parts = {
    well: { el: $('[data-part="well"]'), dx: -26, dy: 58, side: 'left', ax: 240, ay: 900 },
    shaft: { el: $('[data-part="shaft"]'), dx: 0, dy: 14, side: 'right', ax: 642, ay: 726 },
    rotor: { el: $('[data-part="rotor"]'), dx: -152, dy: 6, side: 'left', ax: 604, ay: 468 },
    case: { el: $('[data-part="case"]'), dx: 44, dy: -128, side: 'right', ax: 700, ay: 424 },
    cond: { el: $('[data-part="cond"]'), dx: 118, dy: -58, side: 'left', ax: 604, ay: 158 },
    reinj: { el: $('[data-part="reinj"]'), dx: 56, dy: 16, side: 'right', ax: 848, ay: 700 }
  };
  var delays = { well: 0.02, shaft: 0, rotor: 0.12, case: 0.05, cond: 0.16, reinj: 0.19 };
  var labels = {};
  $$('[data-label]').forEach(function (el) { labels[el.getAttribute('data-label')] = el; });
  var liMap = {};
  $$('[data-part-li]').forEach(function (el) { liMap[el.getAttribute('data-part-li')] = el; });

  var pScale = 1;
  var stageW = 0, stageH = 0;

  function measureStage() {
    if (!stage || !svg) return;
    var r = stage.getBoundingClientRect();
    stageW = r.width;
    stageH = r.height;
    var ctm = svg.getScreenCTM();
    pScale = ctm ? ctm.a : 1;
  }

  function easeOut(t) { return 1 - Math.pow(1 - t, 3); }

  function explodeAt(t) {
    if (!section || !stage) return;
    var s = 1 - 0.05 * t;
    root.setAttribute('transform', 'translate(617 540) scale(' + s.toFixed(4) + ') translate(-617 -540)');

    Object.keys(parts).forEach(function (key) {
      var p = parts[key];
      var f = easeOut(clamp((t - (delays[key] || 0)) / 0.62, 0, 1));
      if (p.el) p.el.setAttribute('transform', 'translate(' + (p.dx * f).toFixed(2) + ' ' + (p.dy * f).toFixed(2) + ')');
      var lab = labels[key];
      if (lab) {
        lab.classList.toggle('is-on', f > 0.42);
        lab.classList.toggle('plabel--left', p.side === 'left');
        lab.classList.toggle('plabel--right', p.side !== 'left');
        var pt = svg.createSVGPoint();
        pt.x = p.ax; pt.y = p.ay;
        var sc = pt.matrixTransform(svg.getScreenCTM());
        var rect = stage.getBoundingClientRect();
        var x = sc.x - rect.left + p.dx * f * pScale;
        var y = sc.y - rect.top + p.dy * f * pScale;
        var w = lab.offsetWidth || 120;
        var left = p.side === 'left' ? x - 16 - w : x + 16;
        if (left < 4) left = x + 16;
        if (left + w > stageW - 4) left = x - 16 - w;
        lab.style.left = left.toFixed(1) + 'px';
        lab.style.top = y.toFixed(1) + 'px';
        lab.style.transform = 'translateY(-50%)';
      }
      if (liMap[key]) liMap[key].classList.toggle('is-live', f > 0.22);
    });

    if (pctEl) pctEl.textContent = String(Math.round(t * 100)).padStart(2, '0');
    section.style.setProperty('--p', t.toFixed(3));
  }

  function explodeProgress() {
    if (!section) return 0;
    var rect = section.getBoundingClientRect();
    var travel = section.offsetHeight - window.innerHeight;
    if (travel <= 0) return 1;
    return clamp(-rect.top / travel, 0, 1);
  }

  /* ---------- enthalpy ---------- */
  var enth = $('[data-enth]');
  var arc = $('[data-arc]');
  var dot = $('[data-arc-dot]');
  var gaugeNum = $('[data-gauge-num]');
  var mwe = $('[data-mwe]');
  var bar = $('[data-bar]');
  var enthVal = $('[data-enth-val]');
  var flow = $('[data-flow]');
  var quality = $('[data-quality]');
  var well = $('[data-well]');
  var depth = $('[data-depth]');
  var ticks = $('[data-ticks]');
  var ARC = Math.PI * 170;
  var lastE = -1;

  if (ticks) {
    var html = '';
    for (var i = 0; i <= 10; i++) {
      var v = i * 2;
      var a = Math.PI - (v / 20) * Math.PI;
      var x1 = 210 + Math.cos(a) * 152;
      var y1 = 210 - Math.sin(a) * 152;
      var x2 = 210 + Math.cos(a) * (i % 5 === 0 ? 138 : 145);
      var y2 = 210 - Math.sin(a) * (i % 5 === 0 ? 138 : 145);
      html += '<path class="' + (i % 5 === 0 ? 'g-tickm' : 'g-tick') + '" d="M' + x1.toFixed(1) + ' ' + y1.toFixed(1) + 'L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/>';
    }
    ticks.innerHTML = html;
  }

  function enthProgress() {
    if (!enth) return 0;
    var rect = enth.getBoundingClientRect();
    var travel = enth.offsetHeight - window.innerHeight;
    if (travel <= 0) return 1;
    return clamp(-rect.top / travel, 0, 1);
  }

  function paintEnthalpy(e) {
    if (Math.abs(e - lastE) < 0.0008) return;
    lastE = e;
    var m = 18.4 * e;
    var b = 96 + 46 * e;
    var k = 940 + 344 * e;
    var fl = 42 + 38 * e;
    var q = 0.31 + 0.07 * e;

    if (mwe) mwe.textContent = m.toFixed(1);
    if (gaugeNum) gaugeNum.textContent = m.toFixed(1);
    if (bar) bar.textContent = String(Math.round(b));
    if (enthVal) enthVal.textContent = String(Math.round(k));
    if (flow) flow.textContent = String(Math.round(fl));
    if (quality) quality.textContent = q.toFixed(2);
    if (depth) depth.textContent = Math.round(2100 * e) + ' m';
    if (well) well.style.setProperty('--fill', e.toFixed(3));
    if (arc) arc.setAttribute('stroke-dashoffset', String((ARC * (1 - 0.92 * e)).toFixed(1)));
    if (dot) {
      var a = Math.PI - Math.PI * 0.92 * e;
      dot.setAttribute('cx', (210 + Math.cos(a) * 170).toFixed(1));
      dot.setAttribute('cy', (210 - Math.sin(a) * 170).toFixed(1));
    }
  }

  /* ---------- single rAF loop ---------- */
  var queued = false;
  function frame() {
    queued = false;
    if (section) explodeAt(explodeProgress());
    if (enth) paintEnthalpy(enthProgress());
  }
  function requestFrame() {
    if (queued) return;
    queued = true;
    requestAnimationFrame(frame);
  }
  window.addEventListener('scroll', requestFrame, { passive: true });
  window.addEventListener('resize', function () { measureStage(); requestFrame(); });
  window.addEventListener('load', function () { measureStage(); requestFrame(); });

  measureStage();
  if (reduced) {
    /* keep the drawing assembled but readable; labels revealed once */
    explodeAt(0.42);
  } else {
    requestFrame();
  }
  paintEnthalpy(reduced ? 0.92 : enthProgress());

  /* re-anchor labels after fonts settle */
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measureStage(); requestFrame(); });
  setTimeout(function () { measureStage(); requestFrame(); }, 600);

  /* ---------- shift log ---------- */
  var logList = $('[data-log-list]');
  var logCount = $('[data-log-count]');
  var LOG_LINES = {
    sample: 'Enthalpy sample logged for HE-09, 1,286 kJ/kg.',
    sync: 'Grid sync requested — ramp to 18.4 MWe.',
    page: 'Night operator paged on channel 3.',
    audio: 'Steam valve toggled from the public page.',
    hold: 'Dispatch slot held for 20 minutes.'
  };
  var entries = logList ? logList.children.length : 0;

  function stamp() {
    var d = new Date();
    return String(d.getUTCHours()).padStart(2, '0') + ':' + String(d.getUTCMinutes()).padStart(2, '0');
  }

  $$('[data-action]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var key = btn.getAttribute('data-action');
      if (key === 'audio') {
        H.audio.toggle();
        key = 'audio';
      }
      if (!logList) return;
      var li = document.createElement('li');
      li.className = 'new';
      li.innerHTML = '<span>' + stamp() + '</span><span></span>';
      li.lastElementChild.textContent = LOG_LINES[key] || 'Action recorded.';
      logList.appendChild(li);
      logList.scrollTop = logList.scrollHeight;
      entries += 1;
      if (logCount) logCount.textContent = entries + ' entries';
      setTimeout(function () { li.classList.remove('new'); }, 1200);
    });
  });
})();
