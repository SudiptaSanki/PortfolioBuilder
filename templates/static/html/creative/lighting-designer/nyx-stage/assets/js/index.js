/* Nyx Stage — home: accordion bands, beam lab, pour gauge, cue stack */
(function () {
  'use strict';

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var DPR = Math.min(window.devicePixelRatio || 1, 2);

  /* ======================================================================
     1. Horizontal accordion bands
     ====================================================================== */
  var bands = Array.prototype.slice.call(document.querySelectorAll('[data-band]'));

  function setActive(index) {
    bands.forEach(function (b, i) {
      var on = i === index;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
  }

  bands.forEach(function (band, i) {
    band.addEventListener('mouseenter', function () { setActive(i); });
    band.addEventListener('focus', function () { setActive(i); });
    band.addEventListener('click', function (e) {
      if (e.target.closest('a')) return;
      setActive(i);
    });
    band.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown') {
        e.preventDefault();
        var n = (i + 1) % bands.length;
        setActive(n);
        bands[n].focus();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
        e.preventDefault();
        var p = (i - 1 + bands.length) % bands.length;
        setActive(p);
        bands[p].focus();
      } else if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        setActive(i);
      }
    });
  });

  if (bands.length) {
    document.documentElement.classList.add('boot');
    setActive(0);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { document.documentElement.classList.remove('boot'); });
    });
  }

  /* ---------- band beam previews ---------- */
  var bandCanvases = bands.map(function (b) { return b.querySelector('.band-canvas'); });

  function fitCanvas(c) {
    if (!c) return { w: 0, h: 0 };
    var r = c.getBoundingClientRect();
    var w = Math.max(1, Math.round(r.width * DPR));
    var h = Math.max(1, Math.round(r.height * DPR));
    if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
    return { w: w, h: h };
  }

  var beamState = bands.map(function () { return { phase: Math.random() * 6.28 }; });

  function drawBand(c, idx, t) {
    if (!c) return;
    var s = fitCanvas(c);
    if (!s.w || !s.h) return;
    var ctx = c.getContext('2d');
    var W = s.w, H = s.h;
    ctx.clearRect(0, 0, W, H);

    var trussY = H * 0.2;
    var heads = 3;
    var colors = [
      ['rgba(139,92,246,', 'rgba(6,182,212,'],
      ['rgba(6,182,212,', 'rgba(139,92,246,'],
      ['rgba(167,139,250,', 'rgba(6,182,212,'],
      ['rgba(139,92,246,', 'rgba(248,250,252,']
    ][idx];

    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    for (var i = 0; i < heads; i++) {
      var x = W * (0.2 + i * 0.3);
      var sway = Math.sin(t * 0.00045 + i * 1.4 + idx) * (idx === 2 ? 0.22 : 0.09);
      var tx = x + W * sway + (idx === 3 ? (i - 1) * W * 0.16 : 0);
      var ty = H * (idx === 1 ? 1.06 : 0.92);
      var endW = idx === 1 ? W * 0.4 : W * (idx === 3 ? 0.14 : 0.2);
      var alpha = idx === 1 ? 0.1 : 0.16;

      var g = ctx.createLinearGradient(x, trussY, tx, ty);
      g.addColorStop(0, colors[i % 2] + alpha + ')');
      g.addColorStop(0.55, colors[i % 2] + (alpha * 0.5) + ')');
      g.addColorStop(1, colors[i % 2] + '0)');

      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.moveTo(x - 2 * DPR, trussY);
      ctx.lineTo(x + 2 * DPR, trussY);
      ctx.lineTo(tx + endW / 2, ty);
      ctx.lineTo(tx - endW / 2, ty);
      ctx.closePath();
      ctx.fill();

      // lens
      ctx.fillStyle = 'rgba(248,250,252,0.55)';
      ctx.beginPath();
      ctx.arc(x, trussY, 1.7 * DPR, 0, Math.PI * 2);
      ctx.fill();
    }

    // haze bloom near the bottom
    var bloom = ctx.createRadialGradient(W * 0.5, H * 0.95, 0, W * 0.5, H * 0.95, W * 0.7);
    bloom.addColorStop(0, idx === 1 ? 'rgba(6,182,212,0.08)' : 'rgba(139,92,246,0.09)');
    bloom.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(0, H * 0.5, W, H * 0.5);
    ctx.restore();
  }

  var bandsVisible = true;
  if ('IntersectionObserver' in window) {
    var heroIo = new IntersectionObserver(function (es) {
      bandsVisible = es.some(function (e) { return e.isIntersecting; });
    }, { threshold: 0.02 });
    var hero = document.querySelector('.hero');
    if (hero) heroIo.observe(hero);
  }

  function bandLoop(now) {
    if (!document.hidden && bandsVisible) {
      for (var i = 0; i < bandCanvases.length; i++) drawBand(bandCanvases[i], i, now);
    }
    requestAnimationFrame(bandLoop);
  }
  requestAnimationFrame(bandLoop);
  window.addEventListener('resize', function () {
    bandCanvases.forEach(function (c, i) { drawBand(c, i, performance.now()); });
  });

  /* ======================================================================
     2. Beam lab
     ====================================================================== */
  var lab = document.getElementById('labCanvas');
  if (lab) {
    var lctx = lab.getContext('2d');
    var labStage = lab.parentElement;
    var target = { x: 0.5, y: 0.62 };
    var mode = 'converge';
    var haze = 0.42;
    var cue = 'verse';
    var dragging = false;
    var dims = { w: 0, h: 0 };

    var cueName = document.querySelector('[data-lab-cue-name]');
    var panOut = document.querySelector('[data-lab-pan]');
    var tiltOut = document.querySelector('[data-lab-tilt]');
    var targetOut = document.querySelector('[data-lab-target]');
    var headsOut = document.querySelector('[data-lab-heads]');
    var dmxOut = document.querySelector('[data-lab-dmx]');
    var hazeOut = document.querySelector('[data-haze-out]');
    var hazeRange = document.querySelector('[data-haze-range]');

    var cues = {
      verse: { name: 'Cue 04 · Verse', target: { x: 0.5, y: 0.62 }, mode: 'converge', haze: 0.42, active: 8 },
      drop: { name: 'Cue 12 · Drop', target: { x: 0.52, y: 0.8 }, mode: 'fan', haze: 0.72, active: 8 },
      outro: { name: 'Cue 21 · Outro', target: { x: 0.3, y: 0.54 }, mode: 'converge', haze: 0.24, active: 5 }
    };

    function fitLab() {
      if (!lab) return;
      var r = labStage.getBoundingClientRect();
      dims.w = Math.max(1, Math.round(r.width * DPR));
      dims.h = Math.max(1, Math.round(r.height * DPR));
      if (lab.width !== dims.w || lab.height !== dims.h) { lab.width = dims.w; lab.height = dims.h; }
    }

    function updateReadout() {
      var dx = (target.x - 0.5) * 2;
      var dy = (target.y - 0.5) * 2;
      var pan = Math.atan2(dx, 1) * 57.2958;
      var tilt = Math.atan2(dy, 1) * 57.2958;
      if (panOut) panOut.textContent = 'pan ' + pan.toFixed(1) + '°';
      if (tiltOut) tiltOut.textContent = 'tilt ' + tilt.toFixed(1) + '°';
      if (targetOut) targetOut.textContent = target.x.toFixed(2) + ', ' + target.y.toFixed(2);
      if (headsOut) headsOut.textContent = String(cues[cue].active);
      if (dmxOut) dmxOut.textContent = (cues[cue].active * 12) + ' ch';
    }

    function drawLab(t) {
      fitLab();
      var W = dims.w, H = dims.h;
      if (!W || !H) return;
      var ctx = lctx;
      ctx.clearRect(0, 0, W, H);

      // room floor + back line
      ctx.fillStyle = '#060609';
      ctx.fillRect(0, 0, W, H);
      var floorY = H * 0.88;
      var fg = ctx.createLinearGradient(0, floorY, 0, H);
      fg.addColorStop(0, 'rgba(248,250,252,0.04)');
      fg.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = fg;
      ctx.fillRect(0, floorY, W, H - floorY);

      // haze glow
      var hz = ctx.createRadialGradient(W * 0.5, H * 0.55, 0, W * 0.5, H * 0.55, W * 0.62);
      hz.addColorStop(0, 'rgba(139,92,246,' + (0.05 + haze * 0.1).toFixed(3) + ')');
      hz.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = hz;
      ctx.fillRect(0, 0, W, H);

      // truss
      var trussY = H * 0.14;
      ctx.strokeStyle = 'rgba(248,250,252,0.28)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(W * 0.04, trussY);
      ctx.lineTo(W * 0.96, trussY);
      ctx.stroke();
      for (var k = 0; k < 13; k++) {
        var px = W * (0.04 + k * (0.92 / 12));
        ctx.beginPath();
        ctx.moveTo(px, trussY - 3 * DPR);
        ctx.lineTo(px, trussY + 3 * DPR);
        ctx.strokeStyle = 'rgba(248,250,252,0.13)';
        ctx.stroke();
      }

      var heads = 8;
      var active = cues[cue].active;
      var tx = W * target.x, ty = H * target.y;

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (var i = 0; i < heads; i++) {
        var hx = W * (0.1 + i * (0.8 / (heads - 1)));
        var hy = trussY + 8 * DPR;
        var on = i < active;

        // aim point
        var ax = tx, ay = ty;
        if (mode === 'fan' && on) {
          var spread = (i - (heads - 1) / 2) / ((heads - 1) / 2);
          ax = tx + spread * W * 0.26;
          ay = ty + Math.abs(spread) * H * 0.03;
        }
        if (!on) { ax = hx; ay = H * 0.99; }

        var colA = i % 2 === 0 ? '139,92,246' : '6,182,212';
        var baseA = on ? 0.1 + haze * 0.24 : 0.03;
        var g = ctx.createLinearGradient(hx, hy, ax, ay);
        g.addColorStop(0, 'rgba(' + colA + ',' + baseA.toFixed(3) + ')');
        g.addColorStop(0.6, 'rgba(' + colA + ',' + (baseA * 0.42).toFixed(3) + ')');
        g.addColorStop(1, 'rgba(' + colA + ',0)');

        var spreadW = on ? (mode === 'fan' ? W * 0.1 : W * 0.055) : W * 0.02;
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.moveTo(hx - 1.5 * DPR, hy);
        ctx.lineTo(hx + 1.5 * DPR, hy);
        ctx.lineTo(ax + spreadW, ay);
        ctx.lineTo(ax - spreadW, ay);
        ctx.closePath();
        ctx.fill();

        // fixture body
        ctx.fillStyle = 'rgba(20,20,28,1)';
        ctx.fillRect(hx - 5 * DPR, hy - 2 * DPR, 10 * DPR, 7 * DPR);
        ctx.fillStyle = on ? 'rgba(248,250,252,0.85)' : 'rgba(248,250,252,0.2)';
        ctx.beginPath();
        ctx.arc(hx, hy + 5 * DPR, 1.6 * DPR, 0, Math.PI * 2);
        ctx.fill();
      }

      // target pool
      var pool = ctx.createRadialGradient(tx, ty, 0, tx, ty, W * 0.16);
      pool.addColorStop(0, 'rgba(139,92,246,' + (0.18 + haze * 0.22).toFixed(3) + ')');
      pool.addColorStop(0.5, 'rgba(6,182,212,' + (0.05 + haze * 0.08).toFixed(3) + ')');
      pool.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = pool;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();

      // target reticle
      ctx.strokeStyle = 'rgba(6,182,212,0.55)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(tx, ty, 7 * DPR, 0, Math.PI * 2);
      ctx.moveTo(tx - 12 * DPR, ty); ctx.lineTo(tx - 9 * DPR, ty);
      ctx.moveTo(tx + 9 * DPR, ty); ctx.lineTo(tx + 12 * DPR, ty);
      ctx.moveTo(tx, ty - 12 * DPR); ctx.lineTo(tx, ty - 9 * DPR);
      ctx.moveTo(tx, ty + 9 * DPR); ctx.lineTo(tx, ty + 12 * DPR);
      ctx.stroke();

      // floor label
      ctx.fillStyle = 'rgba(248,250,252,0.18)';
      ctx.font = (9 * DPR) + 'px "Commit Mono", monospace';
      ctx.fillText('STAGE FLOOR · 12 m TRIM', 14 * DPR, H - 54 * DPR);

      if (reduce) return;
    }

    var labVisible = true;
    if ('IntersectionObserver' in window) {
      new IntersectionObserver(function (es) {
        labVisible = es.some(function (e) { return e.isIntersecting; });
      }, { threshold: 0.02 }).observe(labStage);
    }
    function labLoop(now) {
      if (!document.hidden && labVisible) drawLab(now);
      requestAnimationFrame(labLoop);
    }
    requestAnimationFrame(labLoop);

    function point(e) {
      var r = lab.getBoundingClientRect();
      var x = (e.clientX - r.left) / r.width;
      var y = (e.clientY - r.top) / r.height;
      target.x = Math.min(0.9, Math.max(0.1, x));
      target.y = Math.min(0.86, Math.max(0.3, y));
      updateReadout();
    }
    lab.addEventListener('pointerdown', function (e) {
      dragging = true;
      lab.setPointerCapture && lab.setPointerCapture(e.pointerId);
      point(e);
    });
    lab.addEventListener('pointermove', function (e) {
      if (dragging) point(e);
    });
    window.addEventListener('pointerup', function () { dragging = false; });
    lab.addEventListener('pointerleave', function () { dragging = false; });

    document.querySelectorAll('[data-lab-cue]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        cue = btn.getAttribute('data-lab-cue');
        var c = cues[cue];
        target.x = c.target.x; target.y = c.target.y;
        mode = c.mode; haze = c.haze;
        if (hazeRange) hazeRange.value = Math.round(haze * 100);
        if (hazeOut) hazeOut.textContent = Math.round(haze * 100) + '%';
        if (cueName) cueName.textContent = c.name;
        document.querySelectorAll('[data-lab-cue]').forEach(function (b) {
          b.setAttribute('data-on', b === btn ? 'true' : 'false');
        });
        document.querySelectorAll('[data-lab-mode]').forEach(function (b) {
          b.setAttribute('data-on', b.getAttribute('data-lab-mode') === mode ? 'true' : 'false');
        });
        updateReadout();
      });
    });

    document.querySelectorAll('[data-lab-mode]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        mode = btn.getAttribute('data-lab-mode');
        document.querySelectorAll('[data-lab-mode]').forEach(function (b) {
          b.setAttribute('data-on', b === btn ? 'true' : 'false');
        });
      });
    });

    if (hazeRange) {
      hazeRange.addEventListener('input', function () {
        haze = Number(hazeRange.value) / 100;
        if (hazeOut) hazeOut.textContent = hazeRange.value + '%';
      });
    }

    var push = document.querySelector('[data-cue-push]');
    if (push) {
      push.addEventListener('click', function () {
        push.disabled = true;
        var msgs = [
          ['Cue stack loaded', 'CO-2026-DROP · 27 cues · 96 heads'],
          ['Universes 1–3 patched', 'sACN · 1,536 channels · backup following'],
          ['Console ready', 'Haze at ' + Math.round(haze * 100) + '% · target ' + target.x.toFixed(2) + ', ' + target.y.toFixed(2)]
        ];
        msgs.forEach(function (m, i) {
          window.setTimeout(function () {
            if (window.NyxToast) window.NyxToast(m[0], m[1]);
          }, i * 700);
        });
        window.setTimeout(function () {
          push.disabled = false;
          if (window.NyxToast) window.NyxToast('Stack pushed to the desk', 'Op has control at 00:04:23:12');
        }, 2200);
      });
    }

    updateReadout();
  }

  /* ======================================================================
     3. Pour scroll — lumen reservoir
     ====================================================================== */
  var pour = document.querySelector('[data-pour]');
  if (pour) {
    var fill = pour.querySelector('[data-pour-fill]');
    var marker = pour.querySelector('[data-pour-marker]');
    var pctOut = pour.querySelector('[data-pour-pct]');
    var lumenOut = pour.querySelector('[data-lumen]');
    var channels = Array.prototype.slice.call(pour.querySelectorAll('[data-pour-channels] i'));
    var lastLumen = -1;

    function ease(t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; }

    function pourUpdate() {
      var rect = pour.getBoundingClientRect();
      var vh = window.innerHeight;
      var total = rect.height - vh;
      var raw = total > 0 ? (-rect.top) / total : 0;
      var p = Math.min(1, Math.max(0, raw));
      var e = ease(p);
      var lumen = Math.round(e * 148000);

      if (fill) fill.style.height = (e * 100).toFixed(2) + '%';
      if (marker) marker.style.bottom = (e * 100).toFixed(2) + '%';
      if (pctOut) pctOut.textContent = Math.round(e * 100) + '%';
      if (lumenOut && lumen !== lastLumen) {
        lumenOut.textContent = lumen.toLocaleString('en-GB');
        lastLumen = lumen;
      }
      channels.forEach(function (c, i) {
        var h = Math.max(4, Math.min(100, e * 100 * (0.55 + ((i * 37) % 45) / 100) + (i < e * 12 ? 6 : 0)));
        c.style.height = h.toFixed(1) + '%';
        c.classList.toggle('hot', h > 52);
      });
    }

    var pourTick = false;
    function onPourScroll() {
      if (pourTick) return;
      pourTick = true;
      requestAnimationFrame(function () { pourUpdate(); pourTick = false; });
    }
    window.addEventListener('scroll', onPourScroll, { passive: true });
    window.addEventListener('resize', pourUpdate);
    pourUpdate();
    // falling snow of lumen? no — keep the gauge the only mover.
  }
})();
