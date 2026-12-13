/* Acoustics: partial heat map, Chladni ASCII sweep, following optics, strike carousel */
(function () {
  'use strict';

  /* ---------- tooltip ---------- */
  var tip = document.getElementById('tip');
  var tipTimer = null;
  function showTip(el) {
    var text = el.getAttribute('data-tip');
    if (!text || !tip) return;
    tip.textContent = text;
    tip.dataset.show = 'true';
    tip.setAttribute('aria-hidden', 'false');
    var r = el.getBoundingClientRect();
    tip.style.left = Math.max(90, Math.min(window.innerWidth - 90, r.left + r.width / 2)) + 'px';
    tip.style.top = r.top + 'px';
  }
  function hideTip() {
    if (!tip) return;
    tip.dataset.show = 'false';
    tip.setAttribute('aria-hidden', 'true');
  }
  document.addEventListener('pointerover', function (e) {
    var el = e.target.closest('[data-tip]');
    if (el) showTip(el);
  });
  document.addEventListener('pointerout', function (e) {
    if (e.target.closest('[data-tip]')) hideTip();
  });
  document.addEventListener('focusin', function (e) {
    var el = e.target.closest('[data-tip]');
    if (el) showTip(el);
  });
  document.addEventListener('focusout', function (e) {
    if (e.target.closest('[data-tip]')) hideTip();
  });
  window.addEventListener('scroll', hideTip, { passive: true });

  /* ---------- heat map ---------- */
  var BELLS = [
    { name: 'St. Katarina', note: 'A1', hz: 55 },
    { name: 'Trinity', note: 'G2', hz: 98 },
    { name: 'Vasa', note: 'D2', hz: 73.42 },
    { name: 'Kronborg', note: 'F2', hz: 87.31 },
    { name: 'Risør', note: 'C3', hz: 130.81 },
    { name: 'Aalto', note: 'C4', hz: 261.63 }
  ];
  var PARTIALS = [
    { name: 'Hum', ratio: 0.5, cents: [0, -2, 1, 2, -1, 1] },
    { name: 'Prime', ratio: 1, cents: [-1, 1, 0, 2, -3, 0] },
    { name: 'Tierce', ratio: 1.19, cents: [3, 4, 2, 6, -2, 5] },
    { name: 'Quint', ratio: 1.5, cents: [5, -3, 4, 8, 1, 6] },
    { name: 'Nominal', ratio: 2, cents: [0, 2, -1, 1, 0, -2] },
    { name: 'Twelfth', ratio: 3, cents: [7, 6, 5, 9, 4, 8] },
    { name: 'Upper octave', ratio: 4, cents: [9, 8, 7, 11, 6, 10] }
  ];

  function cellColor(c) {
    if (c <= -4) return '#0B6A82';
    if (c <= -2) return '#0E8FA8';
    if (c <= -1) return '#2DD4BF';
    if (c <= 1) return '#34D399';
    if (c <= 3) return '#B8D96A';
    if (c <= 5) return '#E9A61A';
    if (c <= 8) return '#F59E0B';
    return '#FBBF24';
  }
  function textColor(c) { return Math.abs(c) > 1 ? '#08120C' : '#04231A'; }
  function signed(c) { return (c > 0 ? '+' : c < 0 ? '−' : '±') + Math.abs(c); }

  var heat = document.getElementById('heat-map');
  if (heat) {
    var html = '<table><caption class="visually-hidden">Cents deviation from target for seven partials across six bells</caption><thead><tr><th scope="col" style="text-align:left">Partial</th>';
    BELLS.forEach(function (b) {
      html += '<th scope="col">' + b.name + '<br><small style="color:#8593A6;font-size:9.5px">' + b.note + '</small></th>';
    });
    html += '</tr></thead><tbody>';
    PARTIALS.forEach(function (p) {
      html += '<tr><th scope="row" class="rh">' + p.name + '<small>' + p.ratio.toFixed(2) + '×</small></th>';
      p.cents.forEach(function (c, i) {
        var b = BELLS[i];
        var hz = (b.hz * p.ratio * (1 + c / 1200)).toFixed(1);
        html += '<td><div class="heat-cell" tabindex="0" role="button" aria-label="' + b.name + ' ' + p.name + ', ' + signed(c) + ' cents, ' + hz + ' hertz" data-tip="' + b.name + ' ' + b.note + ' · ' + p.name + ' ' + signed(c) + ' cents · ' + hz + ' Hz" style="background:' + cellColor(c) + ';color:' + textColor(c) + '">' + signed(c) + '</div></td>';
      });
      html += '</tr>';
    });
    html += '</tbody></table>';
    heat.innerHTML = html;
  }

  /* ---------- popover ---------- */
  var methodBtn = document.getElementById('method-btn');
  var methodPop = document.getElementById('method-pop');
  if (methodBtn && methodPop) {
    methodBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = methodBtn.getAttribute('aria-expanded') === 'true';
      methodBtn.setAttribute('aria-expanded', open ? 'false' : 'true');
      methodPop.hidden = open;
      if (!open) methodPop.querySelector('h4').setAttribute('tabindex', '-1');
    });
    document.addEventListener('click', function (e) {
      if (methodPop.hidden) return;
      if (methodBtn.contains(e.target) || methodPop.contains(e.target)) return;
      methodPop.hidden = true;
      methodBtn.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !methodPop.hidden) {
        methodPop.hidden = true;
        methodBtn.setAttribute('aria-expanded', 'false');
        methodBtn.focus();
      }
    });
  }

  /* ---------- Chladni ASCII ---------- */
  var COLS = 68, ROWS = 30;
  var CHARS = [' ', ' ', '.', '·', ':', '-', '=', '+', '*', '#'];
  var pre = document.getElementById('chladni');
  var freqEl = document.getElementById('plot-freq');
  var linesEl = document.getElementById('plot-lines');
  var replayBtn = document.getElementById('plot-replay');
  var modeButtons = document.querySelectorAll('[data-mode]');
  var modeFreq = { '2,0': 411, '3,1': 512, '4,2': 698, '6,2': 1024 };
  var current = { n: 2, m: 0 };
  var rows = [];
  var reveal = 0;
  var raf = null;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function buildGrid(n, m) {
    var out = [];
    var aspect = (COLS * 0.58) / ROWS;
    for (var y = 0; y < ROWS; y++) {
      var line = '';
      for (var x = 0; x < COLS; x++) {
        var nx = ((x - (COLS - 1) / 2) / ((COLS - 1) / 2)) / aspect;
        var ny = (y - (ROWS - 1) / 2) / ((ROWS - 1) / 2);
        var r = Math.sqrt(nx * nx + ny * ny);
        if (r > 1.02) { line += ' '; continue; }
        if (r > 0.985) { line += '·'; continue; }
        var th = Math.atan2(ny, nx);
        var amp = Math.cos(n * th) * Math.cos(m * Math.PI * r);
        var k = Math.floor(Math.pow(1 - Math.abs(amp), 1.7) * (CHARS.length - 1));
        line += CHARS[Math.max(0, Math.min(CHARS.length - 1, k))];
      }
      out.push(line);
    }
    return out;
  }

  function paint() {
    if (!pre) return;
    pre.textContent = rows.slice(0, Math.floor(reveal)).join('\n');
  }
  function animate() {
    reveal += 0.85;
    paint();
    if (reveal < rows.length) raf = requestAnimationFrame(animate);
  }
  function startPlot(reset) {
    if (raf) cancelAnimationFrame(raf);
    if (reset) reveal = 0;
    if (reduce) { reveal = rows.length; paint(); return; }
    raf = requestAnimationFrame(animate);
  }
  function setMode(n, m) {
    current = { n: n, m: m };
    rows = buildGrid(n, m);
    var key = n + ',' + m;
    if (freqEl) freqEl.textContent = (modeFreq[key] || 0) + ' Hz';
    if (linesEl) linesEl.textContent = (m === 0 ? '0 circles' : m + (m === 1 ? ' circle' : ' circles')) + ' · ' + n + ' diameters';
    if (pre) pre.setAttribute('aria-label', 'Chladni nodal line plot, mode ' + key);
    reveal = 0;
    if (pre) pre.textContent = '';
    startPlot(false);
  }
  if (pre) {
    rows = buildGrid(2, 0);
    reveal = 0;
    startPlot(false);
    var seen = false;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (entries) {
        if (entries[0].isIntersecting && !seen) {
          seen = true;
          reveal = 0;
          startPlot(false);
        }
      }, { threshold: 0.2 }).observe(pre);
    }
  }
  for (var mi = 0; mi < modeButtons.length; mi++) {
    modeButtons[mi].addEventListener('click', function (e) {
      var btn = e.currentTarget;
      var parts = btn.getAttribute('data-mode').split(',');
      for (var j = 0; j < modeButtons.length; j++) modeButtons[j].setAttribute('aria-pressed', modeButtons[j] === btn ? 'true' : 'false');
      setMode(Number(parts[0]), Number(parts[1]));
    });
  }
  if (replayBtn) replayBtn.addEventListener('click', function () { reveal = 0; if (pre) pre.textContent = ''; startPlot(false); });

  /* ---------- following optics ---------- */
  var eyes = document.querySelectorAll('[data-eye]');
  var pupils = document.querySelectorAll('[data-pupil]');
  function lookAt(clientX, clientY) {
    for (var i = 0; i < eyes.length; i++) {
      var r = eyes[i].getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var cy = r.top + r.height * 0.36;
      var dx = clientX - cx;
      var dy = clientY - cy;
      var len = Math.sqrt(dx * dx + dy * dy) || 1;
      var reach = Math.min(24, len * 0.08);
      var ox = (dx / len) * reach;
      var oy = (dy / len) * reach;
      if (pupils[i]) pupils[i].setAttribute('transform', 'translate(' + ox.toFixed(1) + ' ' + oy.toFixed(1) + ')');
    }
  }
  function resetEyes() {
    for (var i = 0; i < pupils.length; i++) pupils[i].setAttribute('transform', 'translate(0 0)');
  }
  if (eyes.length) {
    window.addEventListener('pointermove', function (e) {
      lookAt(e.clientX, e.clientY);
    }, { passive: true });
    window.addEventListener('touchmove', function (e) {
      if (e.touches[0]) lookAt(e.touches[0].clientX, e.touches[0].clientY);
    }, { passive: true });
    document.addEventListener('mouseleave', resetEyes);
    window.addEventListener('touchend', resetEyes, { passive: true });
  }

  /* ---------- strike carousel ---------- */
  var SLIDES = [
    { bell: 'St. Katarina, Malmö', note: 'A1', mass: '3,140 kg', decay: '8.4 s', where: 'Bourdon · cast 2026', copy: 'The house bell. A hum at 27.5 Hz you feel in the tower floor, and a tierce four cents sharp of where the drawings put it.' },
    { bell: 'Trinity, Oslo', note: 'G2', mass: '1,320 kg', decay: '6.9 s', where: 'Swinging bell · 2023', copy: 'Tuned for a stone tower with a narrow louvre. The twelfth sits high, deliberately, because the louvre eats the upper partials.' },
    { bell: 'Vasa Chapel, Göteborg', note: 'D2', mass: '780 kg', decay: '5.2 s', where: 'Chapel bell · 2025', copy: 'A compact bell with a wide lip. Its strike point sits lower than usual so the clapper meets more mass on a short swing.' },
    { bell: 'Kronborg, Helsingør', note: 'F2', mass: '940 kg', decay: '5.8 s', where: 'Clock bell · 2022', copy: 'Struck twice an hour by a hammer, not a clapper. The soundbow is 6 mm thicker to take the repeated strike without going oval.' },
    { bell: 'Risør kirkegård', note: 'C3', mass: '410 kg', decay: '4.1 s', where: 'Church bell · 2021', copy: 'The smallest bell in the round. Cast with our first induction furnace, still in the tower with its original crown staple.' }
  ];
  var track = document.getElementById('car-track');
  var dots = document.getElementById('car-dots');
  var posEl = document.getElementById('car-pos');
  var car = document.getElementById('carousel');
  var idx = 0;

  function wave(seed) {
    var out = '';
    for (var i = 0; i < 40; i++) {
      var t = i / 40;
      var env = Math.pow(1 - t, 2.1);
      var v = Math.abs(Math.sin(i * 1.7 + seed) * Math.sin(i * 0.31 + seed * 2));
      var h = Math.max(6, Math.round((0.25 + v * 0.75) * env * 100));
      out += '<i class="' + (i > 6 && i < 12 ? 'hot' : '') + '" style="height:' + h + '%"></i>';
    }
    return out;
  }

  if (track) {
    SLIDES.forEach(function (s, i) {
      var el = document.createElement('article');
      el.className = 'slide';
      el.setAttribute('aria-hidden', i === 0 ? 'false' : 'true');
      el.innerHTML =
        '<div class="slide__main">' +
        '<h3>' + s.bell + '</h3>' +
        '<p>' + s.copy + '</p>' +
        '<div class="slide__specs"><span>strike note ' + s.note + '</span><span>' + s.mass + '</span><span>decay ' + s.decay + '</span><span>' + s.where + '</span></div>' +
        '<button class="btn btn--sm btn--ghost" type="button" data-strike data-note="' + s.note + '" data-toast="' + s.bell + ' struck" style="margin-top:16px"><svg aria-hidden="true"><use href="#i-play"/></svg> Strike this bell</button>' +
        '</div>' +
        '<div class="slide__wave" aria-hidden="true">' + wave(i + 1.3) + '</div>';
      track.appendChild(el);

      var dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', 'Strike ' + (i + 1) + ': ' + s.bell);
      if (i === 0) dot.setAttribute('aria-current', 'true');
      dot.innerHTML = '<i></i>';
      dot.addEventListener('click', function () { goSlide(i); });
      dots.appendChild(dot);
    });
  }
  function goSlide(n) {
    idx = (n + SLIDES.length) % SLIDES.length;
    track.style.transform = 'translateX(' + (-idx * 100) + '%)';
    var slides = track.children;
    for (var i = 0; i < slides.length; i++) slides[i].setAttribute('aria-hidden', i === idx ? 'false' : 'true');
    var d = dots.children;
    for (var j = 0; j < d.length; j++) {
      if (j === idx) d[j].setAttribute('aria-current', 'true');
      else d[j].removeAttribute('aria-current');
    }
    posEl.textContent = String(idx + 1);
  }
  document.getElementById('car-prev').addEventListener('click', function () { goSlide(idx - 1); });
  document.getElementById('car-next').addEventListener('click', function () { goSlide(idx + 1); });
  if (car) {
    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goSlide(idx + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goSlide(idx - 1); }
    });
    var startX = null;
    car.addEventListener('pointerdown', function (e) { startX = e.clientX; });
    car.addEventListener('pointerup', function (e) {
      if (startX === null) return;
      var dx = e.clientX - startX;
      startX = null;
      if (Math.abs(dx) > 40) goSlide(idx + (dx < 0 ? 1 : -1));
    });
    car.addEventListener('pointercancel', function () { startX = null; });
  }
})();
