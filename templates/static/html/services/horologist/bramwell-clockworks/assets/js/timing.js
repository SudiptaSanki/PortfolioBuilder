/* Bramwell Clockworks — timing page: 6-position heat map, ASCII gear-train
   reveal, pointer-following loupes, popover, tooltips, certificates carousel. */
(function () {
  'use strict';
  var $ = window.Bramwell.$;
  var $$ = window.Bramwell.$$;
  var reduced = window.Bramwell.reduced;
  var clamp = function (v, a, b) { return Math.max(a, Math.min(b, v)); };
  var round = function (v, d) { var p = Math.pow(10, d || 0); return Math.round(v * p) / p; };

  /* ================= heat map ================= */
  var MOVES = [
    { id: 'BW-04', name: 'Meridian', base: -1.2, amp: 298, beat: 0.10 },
    { id: 'BW-11', name: 'Vantage', base: 0.4, amp: 286, beat: 0.20 },
    { id: 'BW-18', name: 'Rook', base: -0.6, amp: 274, beat: 0.30 },
    { id: 'BW-21', name: 'Anvil', base: 1.8, amp: 281, beat: 0.10 },
    { id: 'BW-31', name: 'Hatch', base: -2.0, amp: 303, beat: 0.20 },
    { id: 'BW-42', name: 'Quarry', base: 0.9, amp: 289, beat: 0.30 }
  ];
  var POS = [
    { code: 'DU', name: 'Dial up', off: -0.3, amp: -6, beat: 0, note: 'Dial up is the position a watch spends its night in. It is also the position most owners never think about.' },
    { code: 'DD', name: 'Dial down', off: 2.1, amp: 4, beat: 0.1, note: 'Dial down loads the balance cock differently from dial up. A well-adjusted movement should barely notice.' },
    { code: 'CU', name: 'Crown up', off: 1.2, amp: 7, beat: -0.05, note: 'Crown up hangs the movement from its pendant. On a wrist this is the position it holds while walking.' },
    { code: 'CD', name: 'Crown down', off: -1.1, amp: -5, beat: 0.05, note: 'Crown down is the mirror of crown up. The gap between the two is where a hairspring reveals its habit.' },
    { code: 'CL', name: 'Crown left', off: 2.6, amp: 3, beat: 0.12, note: 'Crown left turns the movement onto its side, where the balance staff carries its full weight on one pivot.' },
    { code: 'CR', name: 'Crown right', off: -2.2, amp: -8, beat: -0.08, note: 'Crown right is the lowest amplitude of the six, and the last position a movement is signed off in.' }
  ];

  function valueFor(m, pos, metric) {
    var wob = Math.sin((m.base + 3) * 1.7 + pos.off * 2.3) * 0.55;
    if (metric === 'rate') return round(clamp(m.base + pos.off + wob, -6, 6), 1);
    if (metric === 'amp') return Math.round(clamp(m.amp + pos.amp + wob * 4, 240, 312));
    return round(clamp(m.beat + pos.beat + wob * 0.05, 0, 0.5), 2);
  }

  var STOPS = [[29, 78, 216], [59, 130, 246], [100, 116, 139], [245, 158, 11], [194, 65, 12]];
  function ramp(t) {
    t = clamp(t, 0, 1) * (STOPS.length - 1);
    var i = Math.min(STOPS.length - 2, Math.floor(t));
    var f = t - i;
    var a = STOPS[i], b = STOPS[i + 1];
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' + Math.round(a[1] + (b[1] - a[1]) * f) + ',' + Math.round(a[2] + (b[2] - a[2]) * f) + ')';
  }
  function colourFor(v, metric) {
    if (metric === 'rate') return ramp((v + 6) / 12);
    if (metric === 'amp') return ramp(1 - (v - 240) / 72);
    return ramp(v / 0.5);
  }
  var UNITS = { rate: 'seconds a day', amp: 'degrees', beat: 'milliseconds' };
  var LEGEND = {
    rate: { min: '−6 s/d · slow', max: 'fast · +6 s/d', css: 'linear-gradient(90deg,#1D4ED8,#3B82F6,#64748B,#F59E0B,#C2410C)' },
    amp: { min: '240° · low', max: '312° · high', css: 'linear-gradient(90deg,#C2410C,#F59E0B,#64748B,#3B82F6,#1D4ED8)' },
    beat: { min: '0.0 ms · even', max: '0.5 ms · limp', css: 'linear-gradient(90deg,#1D4ED8,#3B82F6,#64748B,#F59E0B,#C2410C)' }
  };

  var metric = 'rate';
  var selected = { r: 0, c: 0 };
  var grid = $('[data-heat-grid]');
  var panel = {
    title: $('[data-hp-title]'), pos: $('[data-hp-pos]'), value: $('[data-hp-value]'),
    unit: $('[data-hp-unit]'), rate: $('[data-hp-rate]'), amp: $('[data-hp-amp]'),
    beat: $('[data-hp-beat]'), note: $('[data-hp-note]')
  };

  function cellLabel(m, p, v) {
    var unit = metric === 'rate' ? ' seconds a day' : metric === 'amp' ? ' degrees' : ' milliseconds';
    return m.id + ' ' + m.name + ', ' + p.name + ': ' + v + unit;
  }

  function paintHeat() {
    if (!grid) return;
    var html = '<div class="h-corner">Position</div>';
    MOVES.forEach(function (m) { html += '<div class="h-col">' + m.id.replace('BW-', '') + '</div>'; });
    POS.forEach(function (p, pi) {
      html += '<div class="h-row"><i></i>' + p.code + '</div>';
      MOVES.forEach(function (m, mi) {
        var v = valueFor(m, p, metric);
        html += '<button class="cell" type="button" role="gridcell" data-r="' + pi + '" data-c="' + mi + '"' +
          ' style="background:' + colourFor(v, metric) + '"' +
          ' aria-pressed="' + (pi === selected.r && mi === selected.c ? 'true' : 'false') + '"' +
          ' aria-label="' + cellLabel(m, p, v) + '">' + (metric === 'rate' ? v.toFixed(1) : metric === 'beat' ? v.toFixed(2) : v) + '</button>';
      });
    });
    grid.innerHTML = html;
    var lmin = $('[data-legend-min]'), lmax = $('[data-legend-max]'), rampEl = $('.heat-scale .ramp');
    if (lmin) lmin.textContent = LEGEND[metric].min;
    if (lmax) lmax.textContent = LEGEND[metric].max;
    if (rampEl) rampEl.style.background = LEGEND[metric].css;
  }

  function selectCell(r, c) {
    selected = { r: r, c: c };
    $$('.cell', grid).forEach(function (b) {
      var br = +b.getAttribute('data-r'), bc = +b.getAttribute('data-c');
      b.setAttribute('aria-pressed', br === r && bc === c ? 'true' : 'false');
      b.classList.toggle('is-dim', br !== r && bc !== c);
    });
    var m = MOVES[c], p = POS[r];
    if (panel.title) panel.title.textContent = p.name + ' · ' + m.id;
    if (panel.pos) panel.pos.textContent = p.code;
    var v = valueFor(m, p, metric);
    if (panel.value) panel.value.textContent = metric === 'rate' ? v.toFixed(1) : metric === 'beat' ? v.toFixed(2) : v;
    if (panel.unit) panel.unit.textContent = UNITS[metric];
    if (panel.rate) panel.rate.textContent = valueFor(m, p, 'rate').toFixed(1) + ' s/d';
    if (panel.amp) panel.amp.textContent = valueFor(m, p, 'amp') + '°';
    if (panel.beat) panel.beat.textContent = valueFor(m, p, 'beat').toFixed(2) + ' ms';
    if (panel.note) panel.note.textContent = p.note;
  }

  if (grid) {
    paintHeat();
    selectCell(0, 0);
    grid.addEventListener('click', function (e) {
      var b = e.target.closest('.cell');
      if (!b) return;
      selectCell(+b.getAttribute('data-r'), +b.getAttribute('data-c'));
    });
    $$('[data-metric]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        metric = btn.getAttribute('data-metric');
        $$('[data-metric]').forEach(function (b) { b.setAttribute('aria-pressed', b === btn ? 'true' : 'false'); });
        paintHeat();
        $$('.cell', grid).forEach(function (b) {
          var br = +b.getAttribute('data-r'), bc = +b.getAttribute('data-c');
          b.classList.toggle('is-dim', br !== selected.r && bc !== selected.c);
        });
        /* keep the chosen cell readable after repaint */
        selectCell(selected.r, selected.c);
      });
    });
  }

  /* ================= ASCII reveal ================= */
  var ASCII_MARKUP = [
    '~BRAMWELL~ {BW-04} · GOING TRAIN',
    '──────────────────────────────────────',
    '{[BARREL]}    Ø 9.4 mm       reserve 72 h',
    '   │  8 : 1',
    '   ▼',
    '{[CENTRE]}    64 T           pinion 8',
    '   │  7.5 : 1',
    '   ▼',
    '{[THIRD]}     60 T           pinion 8',
    '   │  6 : 1',
    '   ▼',
    '{[FOURTH]}    70 T           seconds 1 rpm',
    '   │  5 : 1',
    '   ▼',
    '{[ESCAPE]}    15 T ──▶ {[PALLET]} ──▶ ◉ BALANCE',
    '                                    4 Hz · 28,800 A/H',
    '──────────────────────────────────────',
    'rate −1.2 s/d · amp 310° · beat 0.1 ms'
  ];

  function buildAscii() {
    var pre = $('[data-ascii]');
    if (!pre) return [];
    var chars = [];
    var html = '';
    ASCII_MARKUP.forEach(function (line, li) {
      var cls = '';
      for (var i = 0; i < line.length; i++) {
        var ch = line[i];
        if (ch === '{') { cls = 'hl'; continue; }
        if (ch === '}') { cls = ''; continue; }
        if (ch === '~') { cls = cls === 'dim2' ? '' : 'dim2'; continue; }
        var safe = ch === '&' ? '&amp;' : ch === '<' ? '&lt;' : ch === '>' ? '&gt;' : ch;
        html += '<span class="' + (cls ? cls : '') + '" data-ch>' + (safe === ' ' ? ' ' : safe) + '</span>';
        chars.push(1);
      }
      html += '\n';
    });
    pre.innerHTML = html + '<span class="ac-cursor" data-ascii-cursor></span>';
    return $$('[data-ch]', pre);
  }

  var asciiChars = buildAscii();
  var asciiTimer = null;
  function playAscii() {
    if (!asciiChars.length) return;
    clearTimeout(asciiTimer);
    asciiChars.forEach(function (s) { s.style.visibility = 'hidden'; });
    var cursor = $('[data-ascii-cursor]');
    if (cursor) cursor.style.visibility = 'visible';
    if (reduced) {
      asciiChars.forEach(function (s) { s.style.visibility = 'visible'; });
      if (cursor) cursor.style.visibility = 'hidden';
      return;
    }
    var i = 0;
    function step() {
      var n = 0;
      while (i < asciiChars.length && n < 5) { asciiChars[i].style.visibility = 'visible'; i++; n++; }
      if (i < asciiChars.length) asciiTimer = setTimeout(step, 16);
      else if (cursor) cursor.style.visibility = 'hidden';
    }
    step();
  }
  var asciiPlayed = false;
  var asciiCard = $('[data-ascii]');
  if (asciiCard && 'IntersectionObserver' in window && !reduced) {
    var asciiIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && !asciiPlayed) { asciiPlayed = true; playAscii(); asciiIO.disconnect(); }
      });
    }, { threshold: 0.25 });
    asciiIO.observe(asciiCard);
  } else if (!reduced) {
    playAscii();
  }
  $$('[data-ascii-replay]').forEach(function (b) {
    b.addEventListener('click', function () { asciiPlayed = true; playAscii(); });
  });

  /* ================= loupes follow ================= */
  var loupes = $$('[data-loupe]');
  var pointer = { x: 0, y: 0, has: false };
  var loupeFrame = null;
  function moveEyes() {
    loupes.forEach(function (l) {
      var eye = $('[data-eye]', l);
      if (!eye) return;
      var r = l.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = pointer.x - cx, dy = pointer.y - cy;
      var d = Math.sqrt(dx * dx + dy * dy) || 1;
      var k = Math.min(1, d / 260);
      var max = 10;
      eye.style.transform = 'translate(' + (dx / d * max * k).toFixed(1) + 'px,' + (dy / d * max * k).toFixed(1) + 'px)';
    });
    loupeFrame = null;
  }
  function queueEyes() {
    if (loupeFrame) return;
    loupeFrame = requestAnimationFrame(moveEyes);
  }
  if (loupes.length) {
    window.addEventListener('pointermove', function (e) {
      pointer.x = e.clientX; pointer.y = e.clientY; pointer.has = true;
      queueEyes();
    }, { passive: true });
    window.addEventListener('scroll', function () {
      if (pointer.has) queueEyes();
    }, { passive: true });
    window.addEventListener('pointerleave', function () { pointer.has = false; });
    if (!reduced) {
      /* idle drift so the loupes never look dead on touch or in a screenshot */
      var t0 = Date.now();
      setInterval(function () {
        if (pointer.has) return;
        var t = (Date.now() - t0) / 1000;
        loupes.forEach(function (l, i) {
          var eye = $('[data-eye]', l);
          if (eye) eye.style.transform = 'translate(' + (Math.sin(t * 0.7 + i * 1.4) * 8).toFixed(1) + 'px,' + (Math.cos(t * 0.55 + i) * 5).toFixed(1) + 'px)';
        });
      }, 90);
    }
  }

  /* ================= popover ================= */
  var popBtn = $('[data-popover-btn]');
  var pop = $('[data-popover]');
  function setPop(open) {
    if (!pop || !popBtn) return;
    pop.classList.toggle('is-on', open);
    popBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) {
      var close = $('[data-popover-close]', pop);
      if (close) close.focus({ preventScroll: true });
    } else {
      popBtn.focus({ preventScroll: true });
    }
  }
  if (popBtn && pop) {
    popBtn.addEventListener('click', function () { setPop(!pop.classList.contains('is-on')); });
    var popClose = $('[data-popover-close]', pop);
    if (popClose) popClose.addEventListener('click', function () { setPop(false); });
    document.addEventListener('click', function (e) {
      if (!pop.classList.contains('is-on')) return;
      if (pop.contains(e.target) || popBtn.contains(e.target)) return;
      pop.classList.remove('is-on');
      popBtn.setAttribute('aria-expanded', 'false');
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && pop.classList.contains('is-on')) { e.preventDefault(); setPop(false); }
    });
  }

  /* ================= tooltips ================= */
  var tip = $('[data-tooltip]');
  if (tip) {
    function showTip(term) {
      tip.textContent = term.getAttribute('data-tip') || '';
      tip.classList.add('is-on');
      tip.setAttribute('aria-hidden', 'false');
      var r = term.getBoundingClientRect();
      var tr = tip.getBoundingClientRect();
      var left = clamp(r.left + r.width / 2 - tr.width / 2, 12, window.innerWidth - tr.width - 12);
      var top = r.top - tr.height - 10;
      if (top < 70) top = r.bottom + 10;
      tip.style.left = left + 'px';
      tip.style.top = top + 'px';
    }
    function hideTip() {
      tip.classList.remove('is-on');
      tip.setAttribute('aria-hidden', 'true');
    }
    $$('[data-tip]').forEach(function (term) {
      term.addEventListener('mouseenter', function () { showTip(term); });
      term.addEventListener('focus', function () { showTip(term); });
      term.addEventListener('mouseleave', hideTip);
      term.addEventListener('blur', hideTip);
      term.addEventListener('click', function () { showTip(term); });
    });
    window.addEventListener('scroll', hideTip, { passive: true });
  }

  /* ================= carousel ================= */
  var car = $('[data-car]');
  if (car) {
    var track = $('[data-car-track]', car);
    var slides = $$('.car-slide', car);
    var dotsHost = $('[data-car-dots]', car);
    var prev = $('[data-car-prev]', car);
    var next = $('[data-car-next]', car);
    var index = 0;

    if (dotsHost) {
      slides.forEach(function (_, i) {
        var d = document.createElement('button');
        d.type = 'button';
        d.className = 'car-dot';
        d.setAttribute('aria-label', 'Certificate ' + (i + 1) + ' of ' + slides.length);
        d.setAttribute('aria-current', i === 0 ? 'true' : 'false');
        d.addEventListener('click', function () { go(i); });
        dotsHost.appendChild(d);
      });
    }
    function go(i) {
      index = clamp(i, 0, slides.length - 1);
      track.style.transform = 'translateX(' + (-index * 100) + '%)';
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index === slides.length - 1;
      $$('.car-dot', car).forEach(function (d, di) { d.setAttribute('aria-current', di === index ? 'true' : 'false'); });
      slides.forEach(function (s, si) { s.setAttribute('aria-hidden', si === index ? 'false' : 'true'); });
    }
    if (prev) prev.addEventListener('click', function () { go(index - 1); });
    if (next) next.addEventListener('click', function () { go(index + 1); });
    go(0);

    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
    });
    car.setAttribute('tabindex', '0');
    car.setAttribute('aria-roledescription', 'carousel');

    /* swipe */
    var sx = 0, sy = 0, dragging = false;
    var viewport = $('[data-car-viewport], .car-viewport', car);
    if (viewport) {
      viewport.addEventListener('pointerdown', function (e) { dragging = true; sx = e.clientX; sy = e.clientY; });
      viewport.addEventListener('pointerup', function (e) {
        if (!dragging) return;
        dragging = false;
        var dx = e.clientX - sx, dy = e.clientY - sy;
        if (Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) go(index + (dx < 0 ? 1 : -1));
      });
      viewport.addEventListener('pointercancel', function () { dragging = false; });
    }

    /* certificate art */
    if (window.BramwellCutouts) {
      $$('[data-car-art]').forEach(function (host) {
        var i = +host.getAttribute('data-car-art');
        var specs = {
          0: { index: 0, shape: 'round', rotor: 'central', engrave: 'BW-04 · MERIDIAN', jewels: 17, beatLabel: '28,800 A/H' },
          2: { index: 2, shape: 'cushion', rotor: 'none', engrave: 'BW-11 · VANTAGE', jewels: 19, beatLabel: '28,800 A/H' },
          6: { index: 6, shape: 'tonneau', rotor: 'none', engrave: 'BW-21 · ANVIL', jewels: 25, beatLabel: '21,600 A/H' }
        };
        host.innerHTML = window.BramwellCutouts.build(specs[i]);
      });
    }
  }
})();
