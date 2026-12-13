/* Vellum Watch — home page: escapement stage, bridge zoom, power reserve pour. */

(function () {
  'use strict';
  const V = window.VELLUM || {};
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* =========================================================
     1. Escapement stage
     ========================================================= */
  const canvas = document.getElementById('escapement');
  if (canvas && canvas.getContext) {
    const ctx = canvas.getContext('2d');
    let W = 0, H = 0, dpr = 1;
    let raf = 0, running = true;
    let t = 0, last = 0;
    let rate = 0;            // seconds per day, drives amplitude
    let rateTest = 0;        // 1 while a rate test is running
    let handBoost = 1;
    let pointer = { x: 0, y: 0, tx: 0, ty: 0 };
    let paused = reduce.matches;

    const dock = document.querySelector('[data-dock]');
    function syncDock() {
      const h = dock ? Math.round(dock.getBoundingClientRect().height) : 0;
      document.documentElement.style.setProperty('--dock-h', h + 'px');
    }

    function size() {
      syncDock();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      W = canvas.clientWidth;
      H = canvas.clientHeight;
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function geo() {
      const narrow = W < 680;
      return {
        cx: W * 0.5 + pointer.x * 8,
        cy: H * 0.5 + pointer.y * 6,
        R: narrow
          ? Math.min(W * 0.37, H * 0.44, 190)
          : Math.min(W * 0.315, H * 0.36, 350)
      };
    }

    function line(x1, y1, x2, y2, color, width, dash) {
      ctx.beginPath();
      ctx.setLineDash(dash || []);
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.setLineDash([]);
    }

    function spiral(cx, cy, r0, r1, turns, phase, color, width) {
      ctx.beginPath();
      const steps = 220;
      for (let i = 0; i <= steps; i++) {
        const k = i / steps;
        const a = phase + k * turns * Math.PI * 2;
        const r = r0 + (r1 - r0) * k;
        const x = cx + Math.cos(a) * r;
        const y = cy + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.stroke();
    }

    function escapeWheel(cx, cy, r, rot, color) {
      const teeth = 15;
      const pitch = (Math.PI * 2) / teeth;
      ctx.beginPath();
      for (let i = 0; i < teeth; i++) {
        const a = rot + i * pitch;
        const p1 = a + pitch * 0.12, p2 = a + pitch * 0.20, p3 = a + pitch * 0.56, p4 = a + pitch * 0.64;
        const x1 = cx + Math.cos(p1) * r * 0.76, y1 = cy + Math.sin(p1) * r * 0.76;
        const x2 = cx + Math.cos(p2) * r, y2 = cy + Math.sin(p2) * r;
        const x3 = cx + Math.cos(p3) * r, y3 = cy + Math.sin(p3) * r;
        const x4 = cx + Math.cos(p4) * r * 0.76, y4 = cy + Math.sin(p4) * r * 0.76;
        if (i === 0) ctx.moveTo(x1, y1); else ctx.lineTo(x1, y1);
        ctx.lineTo(x2, y2);
        ctx.lineTo(x3, y3);
        ctx.lineTo(x4, y4);
      }
      ctx.closePath();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.28, 0, Math.PI * 2);
      ctx.stroke();
      for (let i = 0; i < 4; i++) {
        const a = rot * 0.2 + i * Math.PI / 2 + 0.2;
        line(cx, cy, cx + Math.cos(a) * r * 0.76, cy + Math.sin(a) * r * 0.76, color, 0.9 + 0.4);
      }
      ctx.beginPath();
      ctx.arc(cx, cy, r * 0.09, 0, Math.PI * 2);
      ctx.fillStyle = '#0B132B';
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.stroke();
    }

    function draw(now) {
      if (!running) return;
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 0.016;
      last = now;
      if (!paused) t += dt;

      ctx.clearRect(0, 0, W, H);
      const g = geo();
      const { cx, cy, R } = g;

      // pointer easing
      pointer.x += (pointer.tx - pointer.x) * 0.06;
      pointer.y += (pointer.ty - pointer.y) * 0.06;

      const sky = '#38BDF8';
      const lineCol = '#2C4270';
      const faint = '#1F3056';
      const crimson = '#E11D48';
      const titan = '#B8C6DC';

      /* blueprint guides */
      line(cx - R * 1.24, cy, cx + R * 1.24, cy, faint, 1, [3, 7]);
      line(cx, cy - R * 1.24, cx, cy + R * 1.24, faint, 1, [3, 7]);
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.1, 0, Math.PI * 2);
      ctx.strokeStyle = faint;
      ctx.lineWidth = 1;
      ctx.setLineDash([2, 6]);
      ctx.stroke();
      ctx.setLineDash([]);

      // movement plate and bridges
      ctx.beginPath();
      ctx.arc(cx, cy, R * 1.0, 0, Math.PI * 2);
      ctx.strokeStyle = '#33497A';
      ctx.lineWidth = 1.1;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.86, Math.PI * 1.02, Math.PI * 1.52);
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 3.5;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(cx, cy, R * 0.86, Math.PI * 1.62, Math.PI * 1.98);
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 3.5;
      ctx.stroke();
      [[cx + R * 0.72, cy - R * 0.62], [cx - R * 0.55, cy - R * 0.78], [cx + R * 0.92, cy + R * 0.22]].forEach(([sx, sy]) => {
        ctx.beginPath();
        ctx.arc(sx, sy, 5, 0, Math.PI * 2);
        ctx.strokeStyle = '#33497A';
        ctx.lineWidth = 1;
        ctx.stroke();
        line(sx - 4, sy, sx + 4, sy, '#33497A', 0.8);
      });

      // minute track around the plate
      for (let i = 0; i < 60; i++) {
        const a = (i / 60) * Math.PI * 2;
        const major = i % 5 === 0;
        const r1 = R * 0.995;
        const r2 = R * (major ? 0.955 : 0.974);
        line(cx + Math.cos(a) * r1, cy + Math.sin(a) * r1,
             cx + Math.cos(a) * r2, cy + Math.sin(a) * r2,
             major ? '#33497A' : faint, major ? 1 : 0.7);
      }

      // barrel and ratchet wheel, lower right
      const bx = cx + R * 0.58, by = cy + R * 0.46, barrelR = R * 0.235;
      ctx.beginPath();
      ctx.arc(bx, by, barrelR, 0, Math.PI * 2);
      ctx.strokeStyle = '#33497A';
      ctx.lineWidth = 1.2;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(bx, by, barrelR * 0.84, 0, Math.PI * 2);
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 1;
      ctx.stroke();
      for (let i = 0; i < 24; i++) {
        const a = (i / 24) * Math.PI * 2 + 0.1;
        line(bx + Math.cos(a) * barrelR * 0.97, by + Math.sin(a) * barrelR * 0.97,
             bx + Math.cos(a) * barrelR * 0.86, by + Math.sin(a) * barrelR * 0.86, '#2C4270', 1);
      }
      ctx.beginPath();
      ctx.arc(bx, by, barrelR * 0.22, 0, Math.PI * 2);
      ctx.strokeStyle = sky;
      ctx.lineWidth = 1;
      ctx.stroke();
      line(bx - barrelR * 0.16, by, bx + barrelR * 0.16, by, sky, 0.9);
      line(bx, by - barrelR * 0.16, bx, by + barrelR * 0.16, sky, 0.9);

      // crop marks
      const c0 = R * 1.16, c1 = R * 1.26;
      [[-1, 0], [1, 0], [0, -1], [0, 1]].forEach(([dx, dy]) => {
        line(cx + dx * c0, cy + dy * c0, cx + dx * c1, cy + dy * c1, lineCol, 1);
      });

      /* balance wheel */
      const amp = 0.42 + (rate === 0 ? 0 : 0.02);
      const theta = Math.sin(t * Math.PI * 2 * 0.92) * amp;
      const br = R * 0.54;

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(theta);

      ctx.beginPath();
      ctx.arc(0, 0, br, 0, Math.PI * 2);
      ctx.strokeStyle = titan;
      ctx.lineWidth = 2.4;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, br * 0.94, 0, Math.PI * 2);
      ctx.strokeStyle = lineCol;
      ctx.lineWidth = 0.8;
      ctx.stroke();

      for (let i = 0; i < 3; i++) {
        const a = (i / 3) * Math.PI * 2;
        line(0, 0, Math.cos(a) * br * 0.94, Math.sin(a) * br * 0.94, titan, 1.6);
      }

      // timing screws
      for (let i = 0; i < 4; i++) {
        const a = (i / 4) * Math.PI * 2 + Math.PI / 4;
        const sx = Math.cos(a) * br * 0.80, sy = Math.sin(a) * br * 0.80;
        ctx.beginPath();
        ctx.arc(sx, sy, 3.4, 0, Math.PI * 2);
        ctx.strokeStyle = sky;
        ctx.lineWidth = 1;
        ctx.stroke();
        line(sx - 4, sy, sx + 4, sy, sky, 0.8);
      }
      ctx.restore();

      /* hairspring */
      ctx.save();
      ctx.translate(cx, cy);
      spiral(0, 0, R * 0.07, br * 0.76, 7.5, theta * 0.55, sky, 0.9);
      ctx.restore();

      /* escape wheel, lower left */
      const ex = cx - R * 0.66, ey = cy + R * 0.52;
      const tick = Math.floor(t * 6) / 6;
      escapeWheel(ex, ey, R * 0.235, tick * (Math.PI * 2 / 15), sky);
      ctx.beginPath();
      ctx.arc(ex, ey, R * 0.045, 0, Math.PI * 2);
      ctx.fillStyle = crimson;
      ctx.fill();

      /* pallet fork between balance and escape wheel */
      const fx = cx - R * 0.30, fy = cy + R * 0.30;
      const forkAngle = Math.sin(t * Math.PI * 2 * 0.92 + 1.2) * 0.16;
      ctx.save();
      ctx.translate(fx, fy);
      ctx.rotate(forkAngle + Math.PI * 0.78);
      ctx.beginPath();
      ctx.moveTo(-R * 0.14, 0);
      ctx.lineTo(R * 0.10, -R * 0.055);
      ctx.moveTo(-R * 0.14, 0);
      ctx.lineTo(R * 0.10, R * 0.055);
      ctx.strokeStyle = titan;
      ctx.lineWidth = 1.3;
      ctx.stroke();
      ctx.beginPath();
      ctx.arc(R * 0.10, -R * 0.055, 2.2, 0, Math.PI * 2);
      ctx.arc(R * 0.10, R * 0.055, 2.2, 0, Math.PI * 2);
      ctx.strokeStyle = sky;
      ctx.stroke();
      ctx.fillStyle = crimson;
      ctx.fillRect(R * 0.095, -R * 0.075, 3.2, 7);
      ctx.fillRect(R * 0.095, R * 0.020, 3.2, 7);
      ctx.restore();
      line(fx, fy, fx + R * 0.16, fy + R * 0.14, faint, 1);

      /* jewels and screws on the plate */
      [[cx + R * 0.52, cy - R * 0.58], [cx + R * 0.70, cy + R * 0.30], [cx - R * 0.78, cy - R * 0.36]].forEach(([jx, jy]) => {
        ctx.beginPath();
        ctx.arc(jx, jy, 7, 0, Math.PI * 2);
        ctx.strokeStyle = lineCol;
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(jx, jy, 2.4, 0, Math.PI * 2);
        ctx.fillStyle = crimson;
        ctx.fill();
      });

      /* seconds hand */
      const seconds = (t * (handBoost || 1)) % 60;
      const sa = (seconds / 60) * Math.PI * 2 - Math.PI / 2;
      const tipR = R * 1.02;
      line(cx, cy, cx + Math.cos(sa) * tipR, cy + Math.sin(sa) * tipR, '#F8FAFC', 1.3);
      line(cx + Math.cos(sa) * tipR * 0.86, cy + Math.sin(sa) * tipR * 0.86, cx + Math.cos(sa) * tipR, cy + Math.sin(sa) * tipR, crimson, 2.2);
      line(cx, cy, cx - Math.cos(sa) * R * 0.12, cy - Math.sin(sa) * R * 0.12, '#F8FAFC', 1.3);
      ctx.beginPath();
      ctx.arc(cx, cy, 4.2, 0, Math.PI * 2);
      ctx.fillStyle = crimson;
      ctx.fill();
      ctx.beginPath();
      ctx.arc(cx, cy, 1.6, 0, Math.PI * 2);
      ctx.fillStyle = '#0B132B';
      ctx.fill();

      /* annotations */
      ctx.font = '10px "Commit Mono", monospace';
      ctx.fillStyle = sky;
      ctx.textAlign = 'left';
      ctx.fillText('BALANCE Ø 14.0', cx + R * 0.58, cy - R * 0.74);
      ctx.fillStyle = titan;
      ctx.fillText('ESCAPEMENT 15T', ex - R * 0.22, ey + R * 0.33);
      ctx.fillStyle = '#A9B6CC';
      ctx.fillText('BARREL · 72 H', bx - R * 0.14, by + R * 0.40);

      // dimension ticks
      line(cx + R * 0.86, cy - R * 0.62, cx + R * 1.10, cy - R * 0.62, lineCol, 1);
      line(cx + R * 0.86, cy - R * 0.70, cx + R * 0.86, cy - R * 0.54, lineCol, 1);
      line(cx + R * 1.10, cy - R * 0.70, cx + R * 1.10, cy - R * 0.54, lineCol, 1);

      if (!paused) raf = requestAnimationFrame(draw);
      else { raf = 0; }
    }

    function start() { if (!raf) { last = 0; raf = requestAnimationFrame(draw); } }
    function stop() { if (raf) cancelAnimationFrame(raf); raf = 0; }

    size();
    start();

    window.addEventListener('resize', () => { size(); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { size(); });
    window.addEventListener('load', () => { size(); });
    window.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.tx = ((e.clientX - r.left) / r.width - 0.5) * 2;
      pointer.ty = ((e.clientY - r.top) / r.height - 0.5) * 2;
    }, { passive: true });
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stop(); else if (!paused) start();
    });

    /* stage controls */
    const pauseBtn = document.querySelector('[data-pause-motion]');
    if (pauseBtn) {
      const sync = () => {
        pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
        pauseBtn.querySelector('[data-label]').textContent = paused ? 'Resume' : 'Pause';
        pauseBtn.querySelector('[data-ic-pause]').style.display = paused ? 'none' : '';
        pauseBtn.querySelector('[data-ic-play]').style.display = paused ? '' : 'none';
      };
      sync();
      pauseBtn.addEventListener('click', () => {
        paused = !paused;
        if (paused) stop(); else start();
        sync();
      });
    }

    const testBtn = document.querySelector('[data-rate-test]');
    const rateOut = document.querySelector('[data-rate-out]');
    if (testBtn) {
      let busy = false;
      const readings = [
        { rate: '+4.2', label: '+4.2 s/d', verdict: 'running fast' },
        { rate: '+0.6', label: '+0.6 s/d', verdict: 'inside tolerance' },
        { rate: '−3.4', label: '−3.4 s/d', verdict: 'running slow' }
      ];
      let round = 1;
      testBtn.addEventListener('click', () => {
        if (busy) return;
        busy = true;
        const read = readings[(round - 1) % readings.length];
        round++;
        rate = parseFloat(read.rate.replace('−', '-'));
        const label = testBtn.querySelector('[data-label]');
        label.textContent = 'Testing';
        testBtn.setAttribute('aria-disabled', 'true');
        handBoost = 26;

        if (paused) { paused = false; start(); }
        setTimeout(() => {
          handBoost = 1;
          label.textContent = 'Rate test';
          testBtn.removeAttribute('aria-disabled');
          busy = false;
          if (rateOut) rateOut.textContent = read.label;
          if (V.toast) {
            V.toast({
              title: 'Rate test complete',
              text: 'Calibre V.01 · ' + read.label + ' · ' + read.verdict + ' · amplitude ' + (rate > 0 ? '286' : '274') + '° · beat error 0.2 ms'
            });
          }
        }, 3000);
        if (rateOut) rateOut.textContent = 'measuring…';
      });
    }

    reduce.addEventListener('change', () => {
      paused = reduce.matches;
      if (paused) {
        stop();
        drawStatic();
      } else start();
      if (pauseBtn) pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    });

    function drawStatic() {
      // one still frame for reduced motion
      running = true; paused = true;
      draw(performance.now());
      running = true;
    }
  }

  /* =========================================================
     2. Bridge zoom (scroll-linked)
     ========================================================= */
  const zoom = document.querySelector('[data-zoom]');
  if (zoom) {
    const callouts = Array.from(zoom.querySelectorAll('.zoom-callout'));
    const fig = zoom.querySelector('[data-zoom-fig]');
    let target = 0, current = 0, ticking = false, active = false;

    const compute = () => {
      const r = zoom.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      target = p;
      active = r.top < window.innerHeight * 0.9 && r.bottom > window.innerHeight * 0.1;
      ticking = false;
    };

    const apply = () => {
      current += (target - current) * (reduce.matches ? 1 : 0.14);
      zoom.style.setProperty('--z', current.toFixed(4));
      if (fig) fig.style.setProperty('--z', current.toFixed(4));
      callouts.forEach((c, i) => {
        const at = [0.16, 0.42, 0.68][i] || 0.5;
        c.dataset.on = (reduce.matches || current >= at) ? 'true' : 'false';
      });
      if (Math.abs(target - current) > 0.001) requestAnimationFrame(apply);
      else requestAnimationFrame(loop);
    };

    const loop = () => {
      if (!active) return;
      requestAnimationFrame(apply);
    };

    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(() => { compute(); if (active) loop(); }); }
    }, { passive: true });
    window.addEventListener('resize', compute);
    compute();
    if (reduce.matches) {
      current = 0.34;
      zoom.style.setProperty('--z', '0.34');
      callouts.forEach(c => { c.dataset.on = 'true'; });
    }
  }

  /* =========================================================
     3. Power reserve pour (scroll-linked)
     ========================================================= */
  const pour = document.querySelector('[data-pour]');
  if (pour) {
    const hoursOut = pour.querySelector('[data-hours]');
    const fill = pour.querySelector('.pour-fill');
    const barrel = pour.querySelector('.pour-barrel');
    const steps = Array.from(pour.querySelectorAll('.pour-step'));
    let current = 0, target = 0, ticking = false, raf = 0;

    const compute = () => {
      const r = pour.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      target = span > 0 ? Math.min(1, Math.max(0, -r.top / span)) : 0;
      ticking = false;
    };

    const apply = () => {
      raf = 0;
      current += (target - current) * (reduce.matches ? 1 : 0.12);
      if (Math.abs(target - current) < 0.0015) current = target;
      pour.style.setProperty('--p', current.toFixed(4));
      const hours = Math.round(current * 72);
      if (hoursOut) hoursOut.textContent = String(hours).padStart(2, '0');
      if (barrel) barrel.style.transform = 'rotate(' + (current * 1080).toFixed(1) + 'deg)';
      steps.forEach((s) => {
        const at = Number(s.dataset.at || 0);
        s.dataset.on = hours >= at ? 'true' : 'false';
      });
      if (Math.abs(target - current) > 0.0005) raf = requestAnimationFrame(apply);
    };

    const kick = () => { if (!raf) raf = requestAnimationFrame(apply); };
    window.addEventListener('scroll', () => {
      if (!ticking) { ticking = true; requestAnimationFrame(compute); }
      kick();
    }, { passive: true });
    window.addEventListener('resize', () => { compute(); kick(); });
    compute(); current = target; apply();
  }

  /* =========================================================
     4. Home preview dials
     ========================================================= */
  const ew = document.getElementById('ewTeeth');
  if (ew) {
    const n = 15, r = 52;
    let d = '';
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      const a2 = a + (Math.PI * 2 / n) * 0.5;
      d += 'M' + (Math.cos(a) * r).toFixed(2) + ' ' + (Math.sin(a) * r).toFixed(2) +
           'L' + (Math.cos(a2) * r * 0.72).toFixed(2) + ' ' + (Math.sin(a2) * r * 0.72).toFixed(2) + ' ';
    }
    ew.innerHTML = '<path d="' + d + '" fill="none"/>';
  }
  document.querySelectorAll('[data-preview-dial]').forEach((el) => {
    const id = el.getAttribute('data-preview-dial');
    const c = (V.CALIBERS || []).find(x => x.id === id);
    if (c && V.dialSVG) el.innerHTML = V.dialSVG(c, { uid: 'home' });
  });
})();
