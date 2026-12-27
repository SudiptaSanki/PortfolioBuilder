/* ==========================================================================
   VESPERA CHRONO — home.js
   Hero depth (scroll + pointer), the movement ledger, the timing trace.
   ========================================================================== */
(function () {
  'use strict';
  var reduce = window.VSP.reduce;

  /* ------------------------------------------------------- hero depth */
  var stage = document.getElementById('stage');
  var world = document.getElementById('stageWorld');
  var pano = document.querySelector('.hero__pano');
  if (stage && world) {
    var p1 = world.querySelector('.plate--photo');
    var p2 = world.querySelector('.plate--reticle');
    var p3 = world.querySelector('.plate--word');
    var p4 = world.querySelector('.plate--cutout');
    window.VSP.tilt(stage, world, function (tx) {
      if (!p4) return;
      var r = (p4.style.getPropertyValue('--cutR') || '-3.2');
      p4.style.setProperty('transform',
        'translate3d(0,var(--p4,0px),145px) rotate(' + (-3.2 + tx * 2.6).toFixed(2) + 'deg)');
    });
    window.VSP.parallax(pano || stage, [
      { el: p1, varName: '--p1', factor: -46 },
      { el: p2, varName: '--p2', factor: -22 },
      { el: p3, varName: '--p3', factor: 14 },
      { el: p4, varName: '--p4', factor: 54 }
    ]);
  }

  /* ------------------------------------------------------ the ledger */
  var table = document.getElementById('ledgerTable');
  if (table) {
    var items = [].slice.call(table.querySelectorAll('.ledger__item'));
    var chips = [].slice.call(document.querySelectorAll('.ledger-filters .chip'));
    var count = document.getElementById('ledgerCount');
    var empty = document.getElementById('ledgerEmpty');
    var total = items.length;

    function applyFilter(key) {
      var shown = 0;
      items.forEach(function (it) {
        var on = key === 'all' || it.dataset.status === key;
        it.hidden = !on;
        if (on) shown++;
        if (!on && it.dataset.open === '1') {
          it.dataset.open = '0';
          var b = it.querySelector('.ledger__btn');
          if (b) b.setAttribute('aria-expanded', 'false');
        }
      });
      chips.forEach(function (c) { c.setAttribute('aria-pressed', String(c.dataset.filter === key)); });
      if (count) count.textContent = shown + ' of ' + total + ' lines' + (key === 'all' ? '' : ' · ' + key.replace('issue', 'in issue').replace('reserve', 'bench reserve'));
      if (empty) empty.dataset.show = shown === 0 ? '1' : '0';
    }

    chips.forEach(function (c) {
      c.addEventListener('click', function () { applyFilter(c.dataset.filter); });
    });

    items.forEach(function (it) {
      var btn = it.querySelector('.ledger__btn');
      btn.addEventListener('click', function () {
        var open = it.dataset.open === '1';
        // close siblings so only one line reads at a time
        items.forEach(function (o) {
          if (o !== it && o.dataset.open === '1') {
            o.dataset.open = '0';
            o.querySelector('.ledger__btn').setAttribute('aria-expanded', 'false');
          }
        });
        it.dataset.open = open ? '0' : '1';
        btn.setAttribute('aria-expanded', open ? 'false' : 'true');
      });
    });

    applyFilter('all');
  }

  /* ------------------------------------------------- timing machine */
  var cv = document.getElementById('trace');
  if (cv) {
    var ctx = cv.getContext('2d');
    var hold = document.getElementById('traceHold');
    var read = document.getElementById('traceRead');
    var paused = false;
    var W = 720, H = 420, dpr = Math.min(2, window.devicePixelRatio || 1);
    function size() {
      W = 720; H = 420;
      cv.width = W * dpr; cv.height = H * dpr;
      cv.style.aspectRatio = W + '/' + H;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    size();

    var WAVE = 7.5;         /* beats per second on trace */
    var t0 = performance.now();
    var staticT = 0;

    function draw(now) {
      var t = (now - t0) / 1000;
      ctx.clearRect(0, 0, W, H);

      /* grid */
      ctx.lineWidth = 1;
      ctx.strokeStyle = 'rgba(238,242,240,.055)';
      for (var x = 0; x <= W; x += 48) {
        ctx.beginPath(); ctx.moveTo(x + 0.5, 0); ctx.lineTo(x + 0.5, H); ctx.stroke();
      }
      for (var y = 0; y <= H; y += 70) {
        ctx.beginPath(); ctx.moveTo(0, y + 0.5); ctx.lineTo(W, y + 0.5); ctx.stroke();
      }

      /* a timing machine prints two rows of paired beat marks.
         Rate deviation tilts the rows; the pair gap is the beat error. */
      var rows = [148, 300];
      var gap = 30;                     /* one beat pair */
      var tilt = (2.4 / 60) * 26;       /* s/day -> px across the window */
      var drift = (t * 26) % gap;
      var pairGap = 9 + 3 * Math.sin(t * 0.7);  /* beat error breathes a little */

      rows.forEach(function (by, row) {
        ctx.strokeStyle = 'rgba(238,242,240,.14)';
        ctx.beginPath();
        ctx.moveTo(0, by - 16 + tilt * -1 + 0.5);
        ctx.lineTo(W, by - 16 + tilt + 0.5);
        ctx.moveTo(0, by + 16 - tilt + 0.5);
        ctx.lineTo(W, by + 16 + tilt + 0.5);
        ctx.stroke();

        for (var bx = W + gap - drift, i = 0; bx > -gap; bx -= gap, i++) {
          var fade = Math.max(0.06, Math.min(1, (bx - 26) / (W - 26)));
          var yOff = (bx / W - 0.5) * tilt * 2;
          var y1 = by + yOff + (row === 0 ? 0 : 0);
          /* first beat of the pair */
          ctx.strokeStyle = 'rgba(242,166,59,' + (0.92 * fade).toFixed(2) + ')';
          ctx.lineWidth = 2;
          ctx.beginPath(); ctx.moveTo(bx, y1 - 7); ctx.lineTo(bx, y1 + 7); ctx.stroke();
          /* second beat, the pair partner */
          ctx.strokeStyle = 'rgba(238,242,240,' + (0.66 * fade).toFixed(2) + ')';
          ctx.lineWidth = 1.2;
          ctx.beginPath(); ctx.moveTo(bx + pairGap, y1 - 5); ctx.lineTo(bx + pairGap, y1 + 5); ctx.stroke();
          /* the thin trace that connects the pair */
          ctx.strokeStyle = 'rgba(217,119,6,' + (0.30 * fade).toFixed(2) + ')';
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(bx, y1); ctx.lineTo(bx + pairGap, y1); ctx.stroke();
        }
      });

      /* read head */
      ctx.strokeStyle = 'rgba(220,38,38,.7)';
      ctx.lineWidth = 1;
      ctx.beginPath(); ctx.moveTo(W - 18.5, 0); ctx.lineTo(W - 18.5, H); ctx.stroke();
      ctx.fillStyle = 'rgba(220,38,38,.9)';
      ctx.fillRect(W - 24, 0, 12, 3);

      /* captions */
      ctx.font = '9px "Vespera Mono", monospace';
      ctx.fillStyle = 'rgba(147,162,155,.8)';
      ctx.fillText('TRACE A', 12, 26);
      ctx.fillText('TRACE B', 12, 178);
      ctx.fillText('NOW', W - 62, 20);
      ctx.fillStyle = 'rgba(147,162,155,.6)';
      ctx.fillText('+2.4 s/d', W - 62, H - 10);
      ctx.fillText('1 s', 12, H - 10);

      if (!paused && !reduce.matches) requestAnimationFrame(draw);
    }

    if (reduce.matches) {
      staticT = 0;
      draw(performance.now());
    } else {
      requestAnimationFrame(draw);
    }

    if (hold) {
      hold.addEventListener('click', function () {
        paused = !paused;
        hold.setAttribute('aria-pressed', String(paused));
        hold.textContent = paused ? 'Resume trace' : 'Hold trace';
        if (!paused) { t0 = performance.now(); requestAnimationFrame(draw); }
        if (read) read.textContent = paused ? 'held · 18 000 vph · +2.4 s/d' : '18 000 vph · +2.4 s/d';
      });
    }
  }
})();
