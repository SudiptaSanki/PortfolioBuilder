/* Nori & Co. — craft page
   Dye-bath matrix, ASCII knit chart, eyes that follow,
   the batch popover and the five-stage carousel. */
(function () {
  'use strict';

  /* ================= 01 · dye bath heat map ================= */
  var baths = [
    { name: 'Spruce tip', ph: '5.2', base: 22, step: 8,
      note: 'Spruce tips gathered above the studio in June, dried on the windowsill. Iron water from a jar of old nails moves the green toward olive.',
      vals: [18, 26, 34, 41, 48, 55, 62, 71, 78, 86] },
    { name: 'Madder', ph: '4.8', base: 30, step: 9,
      note: 'Root madder, eighteen months old. The reds go brick if the bath cools too fast; we wrap the pot in a blanket and leave it overnight.',
      vals: [22, 31, 40, 52, 61, 70, 76, 83, 88, 94] },
    { name: 'Cochineal', ph: '4.6', base: 40, step: 7,
      note: 'Dried cochineal with a little cream of tartar. The strongest red in the house, and the most expensive; six skeins from one small bag.',
      vals: [30, 40, 52, 60, 68, 74, 81, 87, 92, 96] },
    { name: 'Walnut', ph: '6.1', base: 18, step: 6,
      note: 'Hulls from the tree behind the church, collected in October. Slow, forgiving, and the only brown we use — walnut never goes orange.',
      vals: [12, 18, 24, 30, 38, 44, 52, 60, 68, 74] },
    { name: 'Weld', ph: '7.4', base: 24, step: 7,
      note: 'Weld grown in a box by the door. Needs an alkaline bath; the yellow is clean and slightly green, good under gold foil.',
      vals: [26, 34, 42, 49, 56, 63, 69, 74, 79, 84] },
    { name: 'Indigo', ph: '10.2', base: 35, step: 10,
      note: 'A cold vat, reduced with fructose. The wool comes out green and blues in the air over an hour, which never stops being strange to watch.',
      vals: [16, 22, 29, 36, 44, 52, 60, 66, 72, 78] }
  ];

  var stops = [[18, 58, 49], [47, 138, 112], [245, 158, 11], [225, 29, 72]];
  function ramp(t) {
    var s = Math.min(0.999, Math.max(0, t)) * (stops.length - 1);
    var i = Math.floor(s), f = s - i;
    var a = stops[i], b = stops[i + 1];
    return 'rgb(' + Math.round(a[0] + (b[0] - a[0]) * f) + ',' +
      Math.round(a[1] + (b[1] - a[1]) * f) + ',' +
      Math.round(a[2] + (b[2] - a[2]) * f) + ')';
  }

  var rowsHost = document.getElementById('heatRows');
  var colsHost = document.getElementById('heatCols');
  if (rowsHost) {
    var colHtml = '<span></span>';
    for (var c = 1; c <= 10; c++) colHtml += '<span class="heat__collab">' + c + '</span>';
    colsHost.innerHTML = colHtml;

    var html = '';
    baths.forEach(function (b) {
      html += '<div class="heat__row"><span class="heat__lab">' + b.name + '</span>';
      b.vals.forEach(function (v, i) {
        var dark = v > 62;
        html += '<button class="heat__cell" type="button" role="gridcell" tabindex="-1" data-r="' +
          baths.indexOf(b) + '" data-c="' + i + '" style="background:' + ramp(v / 100) +
          ';color:' + (dark ? 'rgba(4,17,13,.82)' : 'rgba(243,246,250,.9)') +
          '" aria-label="' + b.name + ', density ' + (i + 1) + ' of 10, take-up ' + v + ' percent">' + v + '</button>';
      });
      html += '</div>';
    });
    rowsHost.innerHTML = html;

    var cells = Array.prototype.slice.call(rowsHost.querySelectorAll('.heat__cell'));
    var readBath = document.getElementById('readBath');
    var readTitle = document.getElementById('readTitle');
    var readTake = document.getElementById('readTake');
    var readMin = document.getElementById('readMin');
    var readPh = document.getElementById('readPh');
    var readNeedle = document.getElementById('readNeedle');
    var readNote = document.getElementById('readNote');

    function read(cell) {
      var b = baths[Number(cell.dataset.r)];
      var i = Number(cell.dataset.c);
      var v = b.vals[i];
      cells.forEach(function (x) { x.classList.remove('is-lit'); });
      cell.classList.add('is-lit');
      readBath.textContent = b.name;
      readTitle.innerHTML = 'Density ' + (i + 1) + ' <small>of 10</small>';
      readTake.textContent = v + '%';
      readMin.textContent = (b.base + i * b.step) + ' min';
      readPh.textContent = b.ph;
      readNeedle.textContent = (980 + i * 240).toLocaleString('nb-NO').replace(/\u00a0/g, ' ');
      readNote.textContent = b.note;
    }

    cells.forEach(function (cell) {
      cell.addEventListener('click', function () { read(cell); });
      cell.addEventListener('focus', function () {
        cells.forEach(function (x) { x.tabIndex = -1; });
        cell.tabIndex = 0;
        read(cell);
      });
      cell.addEventListener('keydown', function (e) {
        var r = Number(cell.dataset.r), c = Number(cell.dataset.c), n = null;
        if (e.key === 'ArrowRight') n = [r, Math.min(9, c + 1)];
        else if (e.key === 'ArrowLeft') n = [r, Math.max(0, c - 1)];
        else if (e.key === 'ArrowDown') n = [Math.min(5, r + 1), c];
        else if (e.key === 'ArrowUp') n = [Math.max(0, r - 1), c];
        if (n) {
          e.preventDefault();
          var t = rowsHost.querySelector('.heat__cell[data-r="' + n[0] + '"][data-c="' + n[1] + '"]');
          if (t) t.focus();
        }
      });
    });

    cells[0].tabIndex = 0;
    read(cells[0]);
  }

  /* ================= 02 · ASCII knit chart ================= */
  var fullEl = document.getElementById('asciiFull');
  var draftEl = document.getElementById('asciiDraft');
  if (fullEl) {
    var W = 60, H = 28, cx = 29.5, cy = 13.5;
    var draft = [], worked = [];
    var map = { '·': '░', '|': '│', '-': '─', '/': '╱', '\\': '╲', 'o': '●', 'v': '◆', '.': '·' };
    for (var y = 0; y < H; y++) {
      var rowD = '', rowW = '';
      for (var x = 0; x < W; x++) {
        var dx = x - cx;
        var dy = (y - cy) * 1.9;
        var r = Math.sqrt(dx * dx + dy * dy);
        var ang = Math.atan2(dy, dx);
        var step = Math.PI / 3;
        var a = ((ang % step) + step) % step;
        a = Math.min(a, step - a);
        var armDist = a * r;
        var ch = '.';
        if (r < 1.6) {
          ch = 'o';
        } else if (r < 13 && armDist < 0.95) {
          ch = (Math.abs(r - 5.4) < 0.6 || Math.abs(r - 10.4) < 0.6) ? 'o' : '|';
        } else if (r < 13 && armDist < 2.4 && (Math.abs(r - 5.4) < 0.8 || Math.abs(r - 10.4) < 0.8)) {
          ch = 'v';
        } else if (Math.abs(r - 7.8) < 0.55 && armDist < 5.2) {
          ch = '/';
        } else if (Math.abs(r - 3.4) < 0.5 && armDist < 4.4) {
          ch = '-';
        }
        rowD += ch;
        rowW += (map[ch] || ch);
      }
      draft.push(rowD);
      worked.push(rowW);
    }
    var draftText = draft.join('\n');
    fullEl.textContent = worked.join('\n');
    draftEl.textContent = draftText;

    var range = document.getElementById('asciiRange');
    var clip = document.getElementById('asciiClip');
    var grain = document.getElementById('asciiGrain');
    var out = document.getElementById('asciiOut');
    var paper = document.getElementById('asciiPaper');

    function setReveal(v) {
      clip.style.clipPath = 'inset(0 ' + (100 - v) + '% 0 0)';
      var w = paper.clientWidth;
      grain.style.left = Math.min(w - 2, Math.max(0, (v / 100) * w)) + 'px';
      range.style.setProperty('--fill', v + '%');
      var row = Math.max(1, Math.ceil((v / 100) * H));
      out.textContent = v >= 100 ? 'All 28 rows' : 'Row ' + row;
    }
    range.addEventListener('input', function () { setReveal(Number(range.value)); });
    window.addEventListener('resize', function () { setReveal(Number(range.value)); });
    setReveal(Number(range.value));

    var replay = document.getElementById('replayChart');
    if (replay) replay.addEventListener('click', function () {
      var start = performance.now();
      range.value = 0;
      (function step(now) {
        var t = Math.min(1, (now - start) / 1300);
        var v = Math.round(t * 100);
        range.value = v;
        setReveal(v);
        if (t < 1) requestAnimationFrame(step);
      })(start);
    });

    var copy = document.getElementById('copyChart');
    if (copy) copy.addEventListener('click', function () {
      var text = draftText;
      function done() {
        window.noriToast('Chart copied', 'Sixty stitches by twenty-eight rows, symbols intact.', 'check');
      }
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(done).catch(fallback);
      } else fallback();
      function fallback() {
        var ta = document.createElement('textarea');
        ta.value = text;
        ta.style.position = 'fixed';
        ta.style.opacity = '0';
        document.body.appendChild(ta);
        ta.select();
        try { document.execCommand('copy'); done(); }
        catch (e) { window.noriToast('Could not copy', 'Select the chart by hand; the browser blocked the clipboard.', 'info'); }
        ta.remove();
      }
    });
  }

  /* ================= 03 · eyes that follow ================= */
  var stage = document.getElementById('eyesStage');
  var gazeL = document.getElementById('gazeL');
  var gazeR = document.getElementById('gazeR');
  var lids = document.getElementById('lids');
  if (stage && gazeL) {
    var ex = document.getElementById('eyeX');
    var ey = document.getElementById('eyeY');
    var eb = document.getElementById('eyeBlinks');
    var blinks = 0;
    var rx = 0, ry = 0, tx = 0, ty = 0;

    function aim(e) {
      var r = stage.getBoundingClientRect();
      var nx = ((e.clientX - r.left) / r.width) * 2 - 1;
      var ny = ((e.clientY - r.top) / r.height) * 2 - 1;
      tx = Math.max(-1, Math.min(1, nx));
      ty = Math.max(-1, Math.min(1, ny));
      ex.textContent = (tx * 9).toFixed(1);
      ey.textContent = (ty * 7).toFixed(1);
    }
    stage.addEventListener('pointermove', aim);
    stage.addEventListener('pointerleave', function () {
      tx = 0; ty = 0;
      ex.textContent = '0.0'; ey.textContent = '0.0';
    });

    (function loop() {
      rx += (tx - rx) * 0.13;
      ry += (ty - ry) * 0.13;
      gazeL.setAttribute('transform', 'translate(' + (rx * 9) + ' ' + (ry * 7) + ')');
      gazeR.setAttribute('transform', 'translate(' + (rx * 9) + ' ' + (ry * 7) + ')');
      requestAnimationFrame(loop);
    })();

    function blink() {
      lids.style.transition = 'opacity .08s';
      lids.style.opacity = '1';
      setTimeout(function () {
        lids.style.opacity = '0';
        blinks++;
        eb.textContent = String(blinks);
      }, 130);
    }
    var blinkBtn = document.getElementById('blinkBtn');
    if (blinkBtn) blinkBtn.addEventListener('click', blink);
    setInterval(function () {
      if (!document.hidden && Math.random() > 0.35) blink();
    }, 6200);
  }

  /* ================= 04 · batch popover ================= */
  var batchBtn = document.getElementById('batchBtn');
  var batchPop = document.getElementById('batchPop');
  if (batchBtn && batchPop) {
    function place() {
      var btn = batchBtn;
      var h = batchPop.offsetHeight;
      var top = btn.offsetTop - h - 10;
      if (top < 0) top = btn.offsetTop + btn.offsetHeight + 10;
      batchPop.style.top = top + 'px';
      batchPop.style.left = Math.max(0, Math.min(btn.offsetWidth + 20, btn.offsetWidth - batchPop.offsetWidth)) + 'px';
      if (batchPop.offsetWidth > btn.offsetWidth) {
        batchPop.style.left = Math.max(-20, btn.offsetWidth - batchPop.offsetWidth) + 'px';
      }
    }
    function open() {
      batchPop.classList.add('is-open');
      batchBtn.setAttribute('aria-expanded', 'true');
      place();
      document.getElementById('batchClose').focus({ preventScroll: true });
    }
    function close() {
      batchPop.classList.remove('is-open');
      batchBtn.setAttribute('aria-expanded', 'false');
    }
    batchBtn.addEventListener('click', function () {
      batchPop.classList.contains('is-open') ? close() : open();
    });
    document.getElementById('batchClose').addEventListener('click', close);
    document.addEventListener('click', function (e) {
      if (!batchPop.classList.contains('is-open')) return;
      if (e.target.closest('#batch')) return;
      close();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && batchPop.classList.contains('is-open')) close();
    });
    window.addEventListener('resize', function () {
      if (batchPop.classList.contains('is-open')) place();
    });
  }

  /* ================= 05 · carousel ================= */
  var car = document.getElementById('car');
  var track = document.getElementById('carTrack');
  if (car && track) {
    var slides = track.children.length;
    var idx = 0;
    var dots = document.getElementById('carDots');
    for (var i = 0; i < slides; i++) {
      var d = document.createElement('button');
      d.className = 'car__dot';
      d.type = 'button';
      d.setAttribute('role', 'tab');
      d.setAttribute('aria-label', 'Stage ' + (i + 1));
      d.dataset.i = i;
      dots.appendChild(d);
    }
    var dotEls = Array.prototype.slice.call(dots.children);
    var prog = document.getElementById('carProg');

    function go(n) {
      idx = (n + slides) % slides;
      track.style.transform = 'translateX(-' + idx * 100 + '%)';
      prog.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(slides).padStart(2, '0');
      dotEls.forEach(function (d, i) {
        if (i === idx) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
    }
    document.getElementById('carPrev').addEventListener('click', function () { go(idx - 1); });
    document.getElementById('carNext').addEventListener('click', function () { go(idx + 1); });
    dots.addEventListener('click', function (e) {
      var b = e.target.closest('.car__dot');
      if (b) go(Number(b.dataset.i));
    });
    car.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(idx + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(idx - 1); }
    });
    car.tabIndex = 0;

    var sx = null;
    car.addEventListener('pointerdown', function (e) { sx = e.clientX; });
    car.addEventListener('pointerup', function (e) {
      if (sx === null) return;
      var dx = e.clientX - sx;
      sx = null;
      if (Math.abs(dx) > 42) go(idx + (dx < 0 ? 1 : -1));
    });
    car.addEventListener('pointercancel', function () { sx = null; });
    go(0);
  }
})();
