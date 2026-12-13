/* Hesperia Geothermal — reservoir survey
   thermal matrix · ascii borehole reveal · pointer-following gauges · core carousel */
(function () {
  'use strict';

  var H = window.Hesperia || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var reduced = H.reduced || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================= thermal matrix ================= */
  var ROWS = 10, COLS = 14;
  var grid = $('[data-heat]');
  var yaxis = $('[data-yaxis]');
  var layer = 'temp';
  var selected = null;

  function hash(i) {
    var x = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return x - Math.floor(x);
  }

  function cellData(row, col) {
    var d = row / (ROWS - 1);
    var x = col / (COLS - 1);
    var hot = Math.exp(-(Math.pow(x - 0.62, 2) / 0.055 + Math.pow(d - 0.78, 2) / 0.5));
    var ridge = Math.exp(-(Math.pow(x - 0.2, 2) / 0.012 + Math.pow(d - 0.34, 2) / 0.16));
    var grain = (hash(row * 19 + col * 7) - 0.5) * 14;
    var temp = 76 + d * 176 + hot * 96 + ridge * 22 + grain * 0.6;
    var press = 9 + d * 104 + hot * 14 + ridge * 6;
    var perm = 2 + hot * 74 + ridge * 26 + Math.abs(grain) * 0.7;
    return {
      row: row, col: col,
      depth: row * 210 + 105,
      km: (x * 3.2).toFixed(2),
      temp: Math.round(temp),
      press: Math.round(press),
      perm: Math.round(perm)
    };
  }

  function mix(a, b, t) {
    var pa = [parseInt(a.slice(1, 3), 16), parseInt(a.slice(3, 5), 16), parseInt(a.slice(5, 7), 16)];
    var pb = [parseInt(b.slice(1, 3), 16), parseInt(b.slice(3, 5), 16), parseInt(b.slice(5, 7), 16)];
    var out = pa.map(function (v, i) { return Math.round(v + (pb[i] - v) * t); });
    return 'rgb(' + out.join(',') + ')';
  }
  function ramp(stops, t) {
    t = Math.max(0, Math.min(1, t));
    var seg = t * (stops.length - 1);
    var i = Math.min(stops.length - 2, Math.floor(seg));
    return mix(stops[i], stops[i + 1], seg - i);
  }

  var SCALES = {
    temp: { stops: ['#0C2C36', '#0E7490', '#22D3EE', '#EC4899', '#F9A8D4'], min: 80, max: 350, label: '°C' },
    perm: { stops: ['#0B1215', '#0B3F4B', '#0E7490', '#22D3EE'], min: 0, max: 90, label: 'mD' },
    press: { stops: ['#160D14', '#5B1230', '#9D174D', '#EC4899', '#F9A8D4'], min: 0, max: 140, label: 'bar' }
  };

  function valueFor(cell, key) {
    return key === 'temp' ? cell.temp : key === 'perm' ? cell.perm : cell.press;
  }

  function cellColor(cell, key) {
    var s = SCALES[key];
    var t = (valueFor(cell, key) - s.min) / (s.max - s.min);
    /* quantise so the field reads like contour bands, not a smear */
    t = Math.round(t * 11) / 11;
    return ramp(s.stops, t);
  }

  function buildMatrix() {
    if (!grid) return;
    var frag = document.createDocumentFragment();
    for (var row = 0; row < ROWS; row++) {
      for (var col = 0; col < COLS; col++) {
        var data = cellData(row, col);
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 'hcell';
        b.setAttribute('role', 'gridcell');
        b.dataset.row = String(row);
        b.dataset.col = String(col);
        b.tabIndex = row === 0 && col === 0 ? 0 : -1;
        b.style.background = cellColor(data, layer);
        b.setAttribute('aria-label', 'Block ' + blockName(row, col) + ', ' + data.depth + ' metres depth, ' + data.km + ' kilometres across, ' + data.temp + ' degrees, ' + data.press + ' bar, ' + data.perm + ' millidarcy');
        frag.appendChild(b);
      }
    }
    grid.appendChild(frag);

    var ya = '';
    for (var r = 0; r < ROWS; r++) ya += '<span>' + (r * 210 + 105) + '</span>';
    if (yaxis) yaxis.innerHTML = ya;

    grid.addEventListener('mouseover', function (e) {
      var cell = e.target.closest('.hcell');
      if (cell) showCell(cell);
    });
    grid.addEventListener('focusin', function (e) {
      var cell = e.target.closest('.hcell');
      if (cell) showCell(cell);
    });
    grid.addEventListener('click', function (e) {
      var cell = e.target.closest('.hcell');
      if (cell) showCell(cell, true);
    });
    grid.addEventListener('keydown', function (e) {
      var cell = e.target.closest('.hcell');
      if (!cell) return;
      var r = Number(cell.dataset.row), c = Number(cell.dataset.col);
      if (e.key === 'ArrowRight') c = Math.min(COLS - 1, c + 1);
      else if (e.key === 'ArrowLeft') c = Math.max(0, c - 1);
      else if (e.key === 'ArrowDown') r = Math.min(ROWS - 1, r + 1);
      else if (e.key === 'ArrowUp') r = Math.max(0, r - 1);
      else return;
      e.preventDefault();
      var next = grid.querySelector('.hcell[data-row="' + r + '"][data-col="' + c + '"]');
      if (next) { next.tabIndex = 0; cell.tabIndex = -1; next.focus(); showCell(next); }
    });
  }

  function blockName(row, col) {
    return String.fromCharCode(65 + row) + '—' + String(col + 1).padStart(2, '0');
  }

  function showCell(cell, select) {
    var r = Number(cell.dataset.row), c = Number(cell.dataset.col);
    var d = cellData(r, c);
    $('[data-r-block]').textContent = blockName(r, c) + ' · ' + d.depth.toLocaleString('en-US') + ' m';
    $('[data-r-temp]').textContent = String(d.temp);
    $('[data-r-press]').textContent = String(d.press);
    $('[data-r-perm]').textContent = String(d.perm);
    var verdict = d.temp > 260 && d.perm > 30 ? 'producible' : d.temp > 200 ? 'hot, tight' : 'cold';
    $('[data-r-verdict]').textContent = verdict;
    if (select) {
      if (selected) selected.removeAttribute('aria-pressed');
      selected = cell;
      cell.setAttribute('aria-pressed', 'true');
    }
  }

  function paintLayer(key) {
    layer = key;
    var s = SCALES[key];
    $$('.hcell', grid).forEach(function (b) {
      var r = Number(b.dataset.row), c = Number(b.dataset.col);
      b.style.background = cellColor(cellData(r, c), key);
    });
    $('[data-legend-min]').textContent = s.min + (key === 'perm' ? ' mD' : key === 'press' ? ' bar' : ' °C');
    $('[data-legend-max]').textContent = s.max + (key === 'perm' ? ' mD' : key === 'press' ? ' bar' : ' °C');
  }

  if (grid) {
    buildMatrix();
    $$('[data-layer]').forEach(function (chip) {
      chip.addEventListener('click', function () {
        $$('[data-layer]').forEach(function (c) { c.setAttribute('aria-pressed', c === chip ? 'true' : 'false'); });
        paintLayer(chip.dataset.layer);
      });
    });
    /* start on the hottest block so the readout is never empty */
    var startCell = grid.querySelector('.hcell[data-row="7"][data-col="9"]');
    if (startCell) {
      startCell.setAttribute('aria-pressed', 'true');
      selected = startCell;
      showCell(startCell);
    }
  }

  /* ================= ascii borehole log ================= */
  var pre = $('[data-ascii]');
  var stateEl = $('[data-ascii-state]');
  var replay = $('[data-replay]');
  var LITH = [
    ['BASALT', 0], ['BASALT', 1], ['TUFF', 2], ['HYALOCLASTITE', 3], ['DOLERITE', 4],
    ['BRECCIA', 5], ['BASALT', 6], ['RHYOLITE', 7], ['EPIDOTE ZONE', 8]
  ];
  var asciiLines = [];
  var typing = null;

  function buildLog() {
    var rows = [];
    rows.push('<span class="l-d">DEPTH      LITHOLOGY        GR    RES   TEMP   PERM   FLOW / VEIN</span>');
    rows.push('<span class="l-d">' + '─'.repeat(78) + '</span>');
    for (var i = 0; i < 43; i++) {
      var depth = i * 49;
      var band = Math.min(LITH.length - 1, Math.floor(depth / 240));
      var lith = LITH[band][0];
      var deep = depth / 2100;
      var gr = Math.round(38 + deep * 44 + hash(i) * 16);
      var res = Math.round(150 + deep * 90 + hash(i + 4) * 40);
      var temp = Math.round(38 + deep * 292 + hash(i + 9) * 6);
      var perm = Math.round(4 + Math.pow(deep, 2) * 62 + hash(i + 2) * 9);
      var feed = Math.abs(depth - 1847) < 60;
      var barLen = Math.max(2, Math.round(perm / 6));
      var bar = (feed ? '#' : '|').repeat(Math.min(22, barLen));
      var cls = feed ? 'l-h' : perm > 40 ? 'l-c' : 'l-d';
      var line = String(depth).padStart(4, '0') + ' m   ' + lith.padEnd(16, ' ') +
        String(gr).padStart(4) + '  ' + String(res).padStart(5) + '  ' + String(temp).padStart(5) + '  ' +
        String(perm).padStart(5) + '   <span class="' + cls + '">' + bar + '</span>';
      if (feed) line += '  <span class="l-h">FEED ZONE</span>';
      rows.push(line);
    }
    rows.push('<span class="l-d">' + '─'.repeat(78) + '</span>');
    rows.push('<span class="l-d">2,100 m   TOTAL DEPTH · TD reached 06:41 UTC · 6 strings surveyed</span>');
    return rows;
  }

  function playLog() {
    if (!pre) return;
    clearInterval(typing);
    if (!asciiLines.length) asciiLines = buildLog();
    var shown = 0;
    pre.innerHTML = '';
    if (stateEl) stateEl.textContent = 'writing…';
    if (reduced) {
      pre.innerHTML = asciiLines.map(function (l) { return l; }).join('\n');
      if (stateEl) stateEl.textContent = 'complete';
      return;
    }
    typing = setInterval(function () {
      if (shown >= asciiLines.length) {
        clearInterval(typing);
        if (stateEl) stateEl.textContent = 'complete';
        pre.innerHTML = asciiLines.join('\n');
        return;
      }
      pre.innerHTML = asciiLines.slice(0, shown + 1).join('\n') + '\n<span class="caret"></span>';
      pre.scrollTop = pre.scrollHeight;
      shown += 1;
    }, 34);
  }

  if (pre) {
    var played = false;
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (en) {
          if (en.isIntersecting && !played) { played = true; playLog(); }
        });
      }, { threshold: 0.25 });
      io.observe(pre);
    } else {
      playLog();
    }
    if (replay) replay.addEventListener('click', function () {
      playLog();
      H.toast('replay');
    });
  }

  /* ================= following gauges ================= */
  var eyes = $$('[data-eye]');
  function buildTicks(svg) {
    var g = svg.querySelector('[data-ticks]');
    if (!g) return;
    var out = '';
    for (var i = 0; i < 48; i++) {
      var a = (i / 48) * Math.PI * 2;
      var major = i % 4 === 0;
      var r1 = 106, r2 = major ? 96 : 101;
      var x1 = 120 + Math.cos(a) * r1, y1 = 120 + Math.sin(a) * r1;
      var x2 = 120 + Math.cos(a) * r2, y2 = 120 + Math.sin(a) * r2;
      out += '<line class="' + (major ? 'e-tickm' : 'e-tick') + '" x1="' + x1.toFixed(1) + '" y1="' + y1.toFixed(1) + '" x2="' + x2.toFixed(1) + '" y2="' + y2.toFixed(1) + '"/>';
    }
    g.innerHTML = out;
  }

  eyes.forEach(function (eye) {
    var svg = eye.querySelector('svg');
    buildTicks(svg);
    eye.__svg = svg;
    eye.__needle = eye.querySelector('[data-needle]');
    eye.__pupil = eye.querySelector('[data-pupil]');
  });

  var pointer = null;
  var lastMove = 0;
  var watch = $('[data-watch]');

  function aimEye(eye, angle, len) {
    var needle = eye.__needle, pupil = eye.__pupil;
    if (!needle) return;
    var x = 120 + Math.cos(angle) * 84;
    var y = 120 + Math.sin(angle) * 84;
    needle.setAttribute('x2', x.toFixed(1));
    needle.setAttribute('y2', y.toFixed(1));
    if (pupil) {
      var px = Math.cos(angle) * (len || 30);
      var py = Math.sin(angle) * (len || 30);
      pupil.setAttribute('transform', 'translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ')');
    }
  }

  var idling = false;
  function idle() {
    if (pointer || !eyes.length || idling) return;
    idling = true;
    var t = performance.now() / 2600;
    eyes.forEach(function (eye, i) {
      aimEye(eye, -Math.PI / 2 + Math.sin(t + i * 1.7) * 0.16, 22);
    });
    requestAnimationFrame(function loop() {
      if (pointer) { idling = false; return; }
      idleFrame();
      requestAnimationFrame(loop);
    });
  }

  function idleFrame() {
    var t = performance.now() / 2600;
    eyes.forEach(function (eye, i) {
      aimEye(eye, -Math.PI / 2 + Math.sin(t + i * 1.7) * 0.16, 22);
    });
  }

  function track(e) {
    pointer = { x: e.clientX, y: e.clientY };
    lastMove = performance.now();
    eyes.forEach(function (eye) {
      var r = eye.getBoundingClientRect();
      var cx = r.left + r.width / 2;
      var cy = r.top + r.height / 2;
      var a = Math.atan2(pointer.y - cy, pointer.x - cx);
      aimEye(eye, a, 30);
    });
  }

  if (watch) {
    watch.addEventListener('pointermove', track);
    watch.addEventListener('pointerleave', function () {
      pointer = null;
      if (!reduced) idle();
    });
    if (!reduced) idle();
    if (reduced) eyes.forEach(function (eye, i) { aimEye(eye, -Math.PI / 2 + (i ? 0.2 : -0.2), 24); });
  }

  /* ================= core carousel ================= */
  var CORES = [
    {
      depth: '0—120 m', name: 'Columnar basalt', rec: '96.4 %',
      desc: 'Six-sided columns, 40 cm across, with a chilled margin at the top. This is the cap that keeps the field sealed; the first 120 m hold almost no water.',
      perm: '0.4 mD', temp: '38 °C',
      layers: [['#2C333A', 22], ['#3A444C', 30], ['#232A30', 18], ['#404B54', 30]]
    },
    {
      depth: '420—560 m', name: 'Hyaloclastite breccia', rec: '88.1 %',
      desc: 'Glassy fragments in a clay matrix, laid down under ice. Soft, wet and stubbornly impermeable until a fault crosses it.',
      perm: '1.8 mD', temp: '96 °C',
      layers: [['#2A3540', 26], ['#384A57', 22], ['#22303A', 30], ['#455A66', 22]]
    },
    {
      depth: '980—1,120 m', name: 'Dolerite intrusion', rec: '94.7 %',
      desc: 'A 60 m sill that crossed the well at a shallow angle. The fracture at 1,047 m is mineralised and dead; the one below it is not.',
      perm: '3.2 mD', temp: '181 °C',
      layers: [['#1E2429', 34], ['#2E3A42', 16], ['#1A2024', 30], ['#323F47', 20]]
    },
    {
      depth: '1,640—1,780 m', name: 'Rhyolite / obsidian', rec: '92.0 %',
      desc: 'Black glass with flow banding. It rings when struck and gives up no water, but it carries the heat from below like a lid on a pot.',
      perm: '0.9 mD', temp: '268 °C',
      layers: [['#241C29', 28], ['#33243A', 24], ['#1C1520', 26], ['#3B2A44', 22]]
    },
    {
      depth: '1,960—2,100 m', name: 'Feed zone · epidote veins', rec: '81.6 %',
      desc: 'The bottom of the hole and the reason for the field. Epidote and quartz fill the older fractures; the open ones run at 118 bar and hand us 80 tonnes an hour.',
      perm: '64 mD', temp: '337 °C',
      layers: [['#3A2230', 22], ['#53243B', 18], ['#7A2B4C', 30], ['#3E2033', 30]]
    }
  ];

  var track = $('[data-core-track]');
  var dots = $('[data-core-dots]');
  var atEl = $('[data-core-at]');
  var recEl = $('[data-core-rec]');
  var coreView = $('[data-core-view]');
  var coreIndex = 0;

  function buildCores() {
    if (!track) return;
    track.innerHTML = CORES.map(function (core, i) {
      var strata = core.layers.map(function (layer, li) {
        var top = core.layers.slice(0, li).reduce(function (s, l) { return s + l[1]; }, 0);
        return '<i style="top:' + top + '%;height:' + layer[1] + '%;background:' + layer[0] + '"></i>';
      }).join('');
      return '<article class="core" aria-roledescription="slide" aria-label="' + (i + 1) + ' of 5: ' + core.name + '">' +
        '<div class="core__art"><div class="core__cyl" aria-hidden="true">' + strata + '</div></div>' +
        '<div class="core__body">' +
          '<p class="mono" style="color:var(--magenta-2)">Core ' + String(i + 1).padStart(2, '0') + ' · ' + core.depth + '</p>' +
          '<h3 style="margin-top:10px">' + core.name + '</h3>' +
          '<p>' + core.desc + '</p>' +
          '<dl class="core__kv">' +
            '<div><dt>Recovery</dt><dd>' + core.rec + '</dd></div>' +
            '<div><dt>Permeability</dt><dd>' + core.perm + '</dd></div>' +
            '<div><dt>Temperature</dt><dd>' + core.temp + '</dd></div>' +
          '</dl>' +
        '</div>' +
      '</article>';
    }).join('');
    dots.innerHTML = CORES.map(function (core, i) {
      return '<button type="button" role="tab" data-dot="' + i + '" aria-current="' + (i === 0 ? 'true' : 'false') + '" aria-label="Core ' + (i + 1) + ': ' + core.name + '"></button>';
    }).join('');
    $$('[data-dot]', dots).forEach(function (d) {
      d.addEventListener('click', function () { goCore(Number(d.dataset.dot)); });
    });
  }

  function goCore(i) {
    coreIndex = (i + CORES.length) % CORES.length;
    track.style.transform = 'translateX(-' + coreIndex * 100 + '%)';
    if (atEl) atEl.textContent = String(coreIndex + 1).padStart(2, '0');
    if (recEl) recEl.textContent = CORES[coreIndex].rec;
    $$('[data-dot]', dots).forEach(function (d, di) {
      d.setAttribute('aria-current', di === coreIndex ? 'true' : 'false');
    });
  }

  if (track) {
    buildCores();
    $('[data-core-prev]').addEventListener('click', function () { goCore(coreIndex - 1); });
    $('[data-core-next]').addEventListener('click', function () { goCore(coreIndex + 1); });
    coreView.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); goCore(coreIndex + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); goCore(coreIndex - 1); }
    });
    var sx = null;
    coreView.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    coreView.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx;
      sx = null;
      if (Math.abs(dx) > 44) goCore(coreIndex + (dx < 0 ? 1 : -1));
    });
  }

  /* ================= popover + tap tooltips ================= */
  var noteBtn = $('[data-note]');
  var notePop = $('[data-note-pop]');
  if (noteBtn && notePop) {
    var setNote = function (on) {
      notePop.classList.toggle('is-open', on);
      noteBtn.setAttribute('aria-expanded', on ? 'true' : 'false');
    };
    noteBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      setNote(!notePop.classList.contains('is-open'));
    });
    document.addEventListener('click', function (e) {
      if (!notePop.contains(e.target) && e.target !== noteBtn) setNote(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setNote(false);
    });
  }

  $$('.tip-host').forEach(function (host) {
    host.addEventListener('click', function () {
      var tip = host.querySelector('.tip');
      if (tip) tip.classList.toggle('is-on');
    });
    host.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        var tip = host.querySelector('.tip');
        if (tip) tip.classList.toggle('is-on');
      }
    });
  });
})();
