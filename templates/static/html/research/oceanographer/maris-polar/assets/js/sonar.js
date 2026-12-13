/* Maris Polar — sonar room: bathymetry, spectrogram, camera feed, buoys, decks */
(() => {
  'use strict';
  const MP = window.MP;

  /* ================= BATHYMETRY ================= */
  const bathy = document.querySelector('[data-bathy]');
  if (bathy) {
    const stage = bathy.querySelector('[data-bathy-stage]');
    const canvas = bathy.querySelector('[data-bathy-canvas]');
    const ctx = canvas.getContext('2d');
    const read = bathy.querySelector('[data-bathy-read]');
    const cross = bathy.querySelector('[data-bathy-cross]');
    const layerChips = [...bathy.querySelectorAll('[data-layer]')];
    const contours = bathy.querySelector('[data-contours]');
    const clearBtn = bathy.querySelector('[data-clear-marks]');
    const markCount = bathy.querySelector('[data-mark-count]');
    const legendMid = bathy.querySelector('[data-legend-mid]');
    const legendMax = bathy.querySelector('[data-legend-max]');

    let W = 1, H = 1, DPR = 1;
    let layer = 'floor';
    let marks = [];
    let hover = null;
    let base = document.createElement('canvas');

    const clamp = MP.clamp;
    const floorDepth = (u, v) => {
      const x = u * 7.4 - 3.7;
      const y = v * 5.6 - 2.8;
      let d = 2150
        + Math.sin(x * 0.72 + 0.4) * 560
        + Math.cos(y * 0.86 - 0.3) * 420
        + Math.sin(x * 1.9 + y * 1.15) * 260
        + Math.cos(x * 3.1 - y * 2.4) * 120
        + Math.sin(x * 4.3 + y * 3.9) * 70
        + Math.cos(x * 7.1 - y * 5.3) * 34;
      const ridge = Math.exp(-Math.pow((v - (0.22 + 0.14 * u)) * 6.2, 2)) * 1050;
      d -= ridge;
      const trench = Math.exp(-Math.pow((u - 0.62) * 4.4, 2) - Math.pow((v - 0.74) * 5.4, 2)) * 980;
      d += trench;
      return clamp(d, 60, 3200);
    };
    const iceDraft = (u, v) => {
      const x = u * 6 - 3;
      const y = v * 5 - 2.5;
      let d = 4.2 + Math.sin(x * 1.2 + 0.6) * 2.6 + Math.cos(y * 1.7) * 1.8 + Math.sin(x * 3.4 + y * 2.2) * 0.9;
      d += Math.exp(-Math.pow((u - 0.34) * 5, 2) - Math.pow((v - 0.4) * 5, 2)) * 4.4;
      return clamp(d, 0.2, 14);
    };
    const field = (u, v) => (layer === 'floor' ? floorDepth(u, v) : iceDraft(u, v));
    const maxDepth = () => (layer === 'floor' ? 3200 : 14);

    const ramp = layer === 'floor'
      ? [
          [0.00, [143, 211, 244]],
          [0.12, [56, 189, 248]],
          [0.30, [14, 134, 178]],
          [0.52, [9, 74, 100]],
          [0.74, [8, 42, 58]],
          [1.00, [4, 19, 29]],
        ]
      : [
          [0.00, [241, 245, 249]],
          [0.22, [186, 220, 236]],
          [0.5, [56, 145, 178]],
          [0.78, [12, 62, 84]],
          [1.00, [5, 22, 33]],
        ];

    function color(d) {
      const t = clamp(d / maxDepth(), 0, 1);
      for (let i = 1; i < ramp.length; i++) {
        if (t <= ramp[i][0]) {
          const [t0, c0] = ramp[i - 1];
          const [t1, c1] = ramp[i];
          const k = (t - t0) / (t1 - t0 || 1);
          return [
            Math.round(c0[0] + (c1[0] - c0[0]) * k),
            Math.round(c0[1] + (c1[1] - c0[1]) * k),
            Math.round(c0[2] + (c1[2] - c0[2]) * k),
          ];
        }
      }
      return ramp[ramp.length - 1][1];
    }

    function resize() {
      const fit = MP.fitCanvas(canvas);
      W = fit.w; H = fit.h; DPR = fit.dpr;
      buildBase();
      paint();
    }

    function buildBase() {
      base.width = Math.max(1, Math.round(W * DPR));
      base.height = Math.max(1, Math.round(H * DPR));
      const bx = base.getContext('2d');
      bx.setTransform(DPR, 0, 0, DPR, 0, 0);

      const gw = 240;
      const gh = Math.max(60, Math.round((gw * H) / Math.max(W, 1)));
      const small = document.createElement('canvas');
      small.width = gw;
      small.height = gh;
      const sx = small.getContext('2d');
      const img = sx.createImageData(gw, gh);
      const depths = new Float32Array(gw * gh);
      for (let y = 0; y < gh; y++) {
        for (let x = 0; x < gw; x++) {
          depths[y * gw + x] = field(x / (gw - 1), y / (gh - 1));
        }
      }
      for (let y = 0; y < gh; y++) {
        for (let x = 0; x < gw; x++) {
          const i0 = y * gw + x;
          const d = depths[i0];
          const l = depths[y * gw + Math.max(0, x - 2)];
          const rr = depths[y * gw + Math.min(gw - 1, x + 2)];
          const u = depths[Math.max(0, y - 2) * gw + x];
          const dn = depths[Math.min(gh - 1, y + 2) * gw + x];
          const shade = clamp(1 - (((rr - l) - (dn - u)) / maxDepth()) * 26, 0.9, 1.1);
          const band = Math.round((d / maxDepth()) * 12) / 12;
          const [r, g, b] = color(band * maxDepth());
          const i = i0 * 4;
          img.data[i] = Math.min(255, r * shade);
          img.data[i + 1] = Math.min(255, g * shade);
          img.data[i + 2] = Math.min(255, b * shade);
          img.data[i + 3] = 255;
        }
      }
      sx.putImageData(img, 0, 0);
      bx.imageSmoothingEnabled = true;
      bx.drawImage(small, 0, 0, W, H);

      /* graticule */
      bx.strokeStyle = 'rgba(248,250,252,0.12)';
      bx.lineWidth = 1;
      for (let i = 1; i < 8; i++) {
        const x = (W / 8) * i;
        bx.beginPath(); bx.moveTo(x, 0); bx.lineTo(x, H); bx.stroke();
      }
      for (let i = 1; i < 6; i++) {
        const y = (H / 6) * i;
        bx.beginPath(); bx.moveTo(0, y); bx.lineTo(W, y); bx.stroke();
      }

      /* contours — marching squares over a coarse grid, then smoothed by upscale */
      if (contours?.checked) {
        const nx = 170;
        const ny = 64;
        const gv = new Float32Array((nx + 1) * (ny + 1));
        for (let j = 0; j <= ny; j++) {
          for (let i = 0; i <= nx; i++) gv[j * (nx + 1) + i] = field(i / nx, j / ny);
        }
        const md = maxDepth();
        const levels = 12;
        bx.strokeStyle = 'rgba(226,242,250,0.30)';
        bx.lineWidth = 0.8;
        bx.beginPath();
        for (let L = 1; L < levels; L++) {
          const iso = (md * L) / levels;
          for (let j = 0; j < ny; j++) {
            for (let i = 0; i < nx; i++) {
              const x = (i / nx) * W;
              const y = (j / ny) * H;
              const cw = W / nx;
              const chH = H / ny;
              const v00 = gv[j * (nx + 1) + i];
              const v10 = gv[j * (nx + 1) + i + 1];
              const v01 = gv[(j + 1) * (nx + 1) + i];
              const v11 = gv[(j + 1) * (nx + 1) + i + 1];
              const pts = [];
              if ((v00 - iso) * (v10 - iso) < 0) pts.push([x + cw * ((iso - v00) / (v10 - v00)), y]);
              if ((v10 - iso) * (v11 - iso) < 0) pts.push([x + cw, y + chH * ((iso - v10) / (v11 - v10))]);
              if ((v01 - iso) * (v11 - iso) < 0) pts.push([x + cw * ((iso - v01) / (v11 - v01)), y + chH]);
              if ((v00 - iso) * (v01 - iso) < 0) pts.push([x, y + chH * ((iso - v00) / (v01 - v00))]);
              if (pts.length >= 2) {
                bx.moveTo(pts[0][0], pts[0][1]);
                bx.lineTo(pts[1][0], pts[1][1]);
                if (pts.length === 4) {
                  bx.moveTo(pts[2][0], pts[2][1]);
                  bx.lineTo(pts[3][0], pts[3][1]);
                }
              }
            }
          }
        }
        bx.stroke();
      }

      /* chart graticule labels */
      bx.font = "500 9px 'Commit Mono', monospace";
      bx.fillStyle = 'rgba(248,250,252,0.7)';
      bx.textBaseline = 'middle';
      bx.fillText('80°N', 8, 12);
      bx.fillText('79°N', 8, H / 2);
      bx.fillText('78°N', 8, H - 24);
      bx.textBaseline = 'alphabetic';
      bx.fillText('0°E', 44, H - 8);
      bx.fillText('4°E', W / 2, H - 6);
      bx.textAlign = 'right';
      bx.fillText('8°E', W - 8, H - 6);
      bx.textAlign = 'left';

      /* edge vignette */
      const vg = bx.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.3, W / 2, H / 2, Math.max(W, H) * 0.72);
      vg.addColorStop(0, 'rgba(0,0,0,0)');
      vg.addColorStop(1, 'rgba(2,9,14,0.5)');
      bx.fillStyle = vg;
      bx.fillRect(0, 0, W, H);
    }

    const latOf = (v) => 80 - v * 2;
    const lonOf = (u) => u * 8;
    const fmt = (n) => Math.round(n).toLocaleString('en-US').replace(/,/g, ' ');

    function paint() {
      ctx.clearRect(0, 0, W, H);
      ctx.drawImage(base, 0, 0, W, H);

      marks.forEach((m, i) => {
        const x = m.u * W;
        const y = m.v * H;
        ctx.strokeStyle = 'rgba(249,115,22,0.9)';
        ctx.lineWidth = 1.4;
        ctx.beginPath(); ctx.arc(x, y, 7, 0, Math.PI * 2); ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(x - 12, y); ctx.lineTo(x - 8, y);
        ctx.moveTo(x + 8, y); ctx.lineTo(x + 12, y);
        ctx.moveTo(x, y - 12); ctx.lineTo(x, y - 8);
        ctx.moveTo(x, y + 8); ctx.lineTo(x, y + 12);
        ctx.stroke();
        ctx.fillStyle = 'rgba(249,115,22,0.95)';
        ctx.font = "500 9px 'Commit Mono', monospace";
        ctx.fillText(String(i + 1).padStart(2, '0'), x + 10, y - 8);
      });

      if (hover) {
        const x = hover.u * W;
        const y = hover.v * H;
        ctx.strokeStyle = 'rgba(226,242,250,0.55)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, y); ctx.lineTo(W, y);
        ctx.moveTo(x, 0); ctx.lineTo(x, H);
        ctx.stroke();
        ctx.strokeStyle = 'rgba(249,115,22,0.9)';
        ctx.beginPath(); ctx.arc(x, y, 3.5, 0, Math.PI * 2); ctx.stroke();
      }
    }

    function updateRead(u, v) {
      const d = field(u, v);
      const unit = layer === 'floor' ? 'm' : 'm draft';
      read.textContent = `${latOf(v).toFixed(2)}°N ${lonOf(u).toFixed(2)}°E · ${fmt(d)} ${unit}`;
      stage.dataset.depth = String(Math.round(d * 10) / 10);
    }

    function setLayer(next) {
      layer = next;
      layerChips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.layer === next)));
      if (legendMid) legendMid.textContent = next === 'floor' ? '1 600' : '7';
      if (legendMax) legendMax.textContent = next === 'floor' ? '3 200 m' : '14 m';
      stage.dataset.layer = next;
      buildBase();
      paint();
    }

    canvas.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      hover = { u: clamp((e.clientX - r.left) / r.width, 0, 1), v: clamp((e.clientY - r.top) / r.height, 0, 1) };
      updateRead(hover.u, hover.v);
      paint();
    });
    canvas.addEventListener('pointerleave', () => {
      hover = null;
      paint();
    });
    canvas.addEventListener('click', (e) => {
      const r = canvas.getBoundingClientRect();
      const u = clamp((e.clientX - r.left) / r.width, 0, 1);
      const v = clamp((e.clientY - r.top) / r.height, 0, 1);
      if (marks.length >= 12) marks.shift();
      marks.push({ u, v });
      if (markCount) markCount.textContent = `${marks.length} mark${marks.length === 1 ? '' : 's'} dropped`;
      stage.dataset.marks = String(marks.length);
      paint();
    });

    layerChips.forEach((chip) => chip.addEventListener('click', () => setLayer(chip.dataset.layer)));
    contours?.addEventListener('change', () => { buildBase(); paint(); });
    clearBtn?.addEventListener('click', () => {
      marks = [];
      if (markCount) markCount.textContent = '0 marks dropped';
      stage.dataset.marks = '0';
      paint();
    });

    if ('ResizeObserver' in window) new ResizeObserver(resize).observe(stage);
    else window.addEventListener('resize', resize);
    resize();
    updateRead(0.5, 0.5);
    setLayer('floor');
  }

  /* ================= SPECTROGRAM ================= */
  const spec = document.querySelector('[data-spec]');
  if (spec) {
    const ROWS = 12;
    const CHARS = ' .:-=+*#%@';
    const wrap = spec.parentElement;
    const cursorLine = document.querySelector('[data-spec-cursor]');
    const timeOut = document.querySelector('[data-spec-time]');
    const freqOut = document.querySelector('[data-spec-freq]');
    const levelOut = document.querySelector('[data-spec-level]');
    let COLS = 84;
    let pinned = false;
    let cells = [];
    let builtCols = 0;

    const clamp01 = (n) => Math.max(0, Math.min(1, n));

    const valueAt = (c, r) => {
      let v = 0.03 + 0.05 * (0.5 + 0.5 * Math.sin(c * 0.7 + r * 1.3));
      if (r >= ROWS - 3) v += 0.26 + 0.08 * Math.sin(c * 0.9);
      if (r === ROWS - 1) v += 0.14;
      const u = c / Math.max(1, COLS - 1);
      /* first seal call, a rising arc */
      if (u > 0.10 && u < 0.42) {
        const arc = 0.18 + 0.58 * Math.sin(Math.PI * ((u - 0.10) / 0.32));
        const rr = Math.round((1 - arc) * (ROWS - 1));
        const dist = Math.abs(r - rr);
        if (dist === 0) v += 0.70;
        else if (dist === 1) v += 0.30;
      }
      /* second call, higher and shorter */
      if (u > 0.56 && u < 0.78) {
        const arc = 0.52 + 0.40 * Math.sin(Math.PI * ((u - 0.56) / 0.22));
        const rr = Math.round((1 - arc) * (ROWS - 1));
        const dist = Math.abs(r - rr);
        if (dist === 0) v += 0.62;
        else if (dist === 1) v += 0.24;
      }
      /* ice crack transient */
      if (c === Math.round(COLS * 0.87) || c === Math.round(COLS * 0.88)) v += r < 4 ? 0.3 : 0.14;
      return Math.min(1, v);
    };

    function build() {
      spec.textContent = '';
      cells = [];
      for (let r = 0; r < ROWS; r++) {
        const rowCells = [];
        for (let c = 0; c < COLS; c++) {
          const v = valueAt(c, r);
          const ch = CHARS[Math.min(CHARS.length - 1, Math.round(Math.pow(v, 0.82) * (CHARS.length - 1)))];
          const span = document.createElement('span');
          span.className = 'c' + (v > 0.62 ? ' hot' : '');
          span.textContent = ch;
          span.style.transitionDelay = `${Math.round((c / Math.max(1, COLS - 1)) * 820)}ms`;
          spec.appendChild(span);
          rowCells.push({ span, v });
        }
        cells.push(rowCells);
        if (r < ROWS - 1) spec.appendChild(document.createTextNode('\n'));
      }
      builtCols = COLS;
    }

    const reveal = () => spec.classList.add('is-on');

    function layout() {
      const inner = Math.max(240, wrap.clientWidth - 32);
      const fs = inner < 520 ? 8 : 13;
      spec.style.fontSize = `${fs}px`;
      const next = Math.max(36, Math.floor(inner / (fs * 0.63)));
      if (next !== builtCols) {
        COLS = next;
        build();
        if (pinned) spec.dataset.pinned = '0';
      }
      reveal();
    }

    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) { reveal(); io.disconnect(); }
      }, { threshold: 0.15 });
      io.observe(spec);
    }

    const geom = () => {
      const rect = spec.getBoundingClientRect();
      return { rect, cw: rect.width / COLS, ch: rect.height / ROWS };
    };

    function report(c, r, v) {
      const g = geom();
      const minutes = Math.round((c / Math.max(1, COLS - 1)) * 14 * 60);
      const hh = String(Math.floor(minutes / 60)).padStart(2, '0');
      const mm = String(minutes % 60).padStart(2, '0');
      const freq = Math.round(((ROWS - 1 - r) / (ROWS - 1)) * 2000);
      if (timeOut) timeOut.textContent = `${hh}:${mm}`;
      if (freqOut) freqOut.textContent = `${freq.toLocaleString('en-US').replace(/,/g, ' ')} Hz`;
      if (levelOut) levelOut.textContent = `−${Math.round(92 - v * 46)} dB`;
      if (cursorLine) {
        cursorLine.style.left = `${spec.offsetLeft + (c + 0.5) * g.cw}px`;
        cursorLine.classList.add('is-on');
      }
      spec.dataset.col = String(c);
      spec.dataset.row = String(r);
    }

    function cellFromEvent(e) {
      const rect = spec.getBoundingClientRect();
      const c = Math.floor(((e.clientX - rect.left) / rect.width) * COLS);
      const r = Math.floor(((e.clientY - rect.top) / rect.height) * ROWS);
      return { c: Math.max(0, Math.min(COLS - 1, c)), r: Math.max(0, Math.min(ROWS - 1, r)) };
    }

    let hoveredCell = null;
    spec.addEventListener('pointermove', (e) => {
      if (pinned) return;
      const { c, r } = cellFromEvent(e);
      const cell = cells[r]?.[c];
      if (!cell) return;
      if (hoveredCell && hoveredCell !== cell) hoveredCell.span.style.outline = '';
      hoveredCell = cell;
      cell.span.style.outline = '1px solid rgba(249,115,22,0.7)';
      report(c, r, cell.v);
    });
    spec.addEventListener('pointerleave', () => {
      if (pinned) return;
      if (hoveredCell) hoveredCell.span.style.outline = '';
      hoveredCell = null;
      if (cursorLine) cursorLine.classList.remove('is-on');
    });
    spec.addEventListener('click', (e) => {
      const { c, r } = cellFromEvent(e);
      const cell = cells[r]?.[c];
      if (!cell) return;
      pinned = !pinned;
      spec.dataset.pinned = pinned ? '1' : '0';
      if (pinned) report(c, r, cell.v);
      else if (cursorLine) cursorLine.classList.remove('is-on');
    });

    document.querySelector('[data-spec-replay]')?.addEventListener('click', () => {
      spec.classList.remove('is-on');
      cells.flat().forEach((c) => { c.span.style.transition = 'none'; });
      void spec.offsetWidth;
      cells.flat().forEach((c, i) => {
        c.span.style.transition = '';
        c.span.style.transitionDelay = `${Math.round((Math.floor(i / ROWS) / Math.max(1, COLS - 1)) * 820)}ms`;
      });
      requestAnimationFrame(() => reveal());
    });

    layout();
    let rz = 0;
    window.addEventListener('resize', () => {
      clearTimeout(rz);
      rz = setTimeout(layout, 180);
    });
  }

  /* ================= CAMERA BADGE ================= */
  const cam = document.querySelector('[data-cambadge]');
  if (cam) {
    const pupils = [...cam.querySelectorAll('.pupil')];
    const eyes = [...cam.querySelectorAll('.eye')];
    const feed = document.getElementById('feed');
    const feedCanvas = document.querySelector('[data-feed-canvas]');
    let feedOn = false;
    let feedRaf = 0;

    window.addEventListener('pointermove', (e) => {
      const r = cam.getBoundingClientRect();
      const cx = r.left + r.width / 2;
      const cy = r.top + r.height / 2;
      const dx = e.clientX - cx;
      const dy = e.clientY - cy;
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 260);
      const px = (dx / d) * 5 * k;
      const py = (dy / d) * 4 * k;
      pupils.forEach((p) => {
        p.style.setProperty('--px', `${px.toFixed(2)}px`);
        p.style.setProperty('--py', `${py.toFixed(2)}px`);
      });
    });

    const blink = () => {
      eyes.forEach((e) => e.style.setProperty('--lid', '1'));
      setTimeout(() => eyes.forEach((e) => e.style.setProperty('--lid', '0')), 110);
      setTimeout(blink, 2600 + Math.random() * 3800);
    };
    if (!MP.reduced) setTimeout(blink, 1800);

    let particles = [];
    function startFeed() {
      const canvas = feedCanvas;
      const ctx = canvas.getContext('2d');
      const fit = MP.fitCanvas(canvas);
      const W = fit.w, H = fit.h;
      particles = Array.from({ length: 90 }, () => ({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 0.6 + Math.random() * 1.8,
        v: 4 + Math.random() * 14,
        a: 0.1 + Math.random() * 0.5,
      }));
      const loop = () => {
        if (!feedOn) return;
        const bg = ctx.createLinearGradient(0, 0, 0, H);
        bg.addColorStop(0, '#04141F');
        bg.addColorStop(1, '#01080D');
        ctx.fillStyle = bg;
        ctx.fillRect(0, 0, W, H);

        const beam = ctx.createLinearGradient(0, 0, W * 0.7, H);
        beam.addColorStop(0, 'rgba(56,189,248,0.16)');
        beam.addColorStop(0.5, 'rgba(56,189,248,0.03)');
        beam.addColorStop(1, 'rgba(56,189,248,0)');
        ctx.fillStyle = beam;
        ctx.beginPath();
        ctx.moveTo(W * 0.1, 0);
        ctx.lineTo(W * 0.42, 0);
        ctx.lineTo(W * 0.72, H);
        ctx.lineTo(W * 0.2, H);
        ctx.closePath();
        ctx.fill();

        particles.forEach((p) => {
          p.y -= p.v * 0.016;
          p.x += Math.sin((p.y + p.r * 40) * 0.02) * 0.2;
          if (p.y < -4) { p.y = H + 4; p.x = Math.random() * W; }
          ctx.fillStyle = `rgba(214,235,247,${p.a})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        });

        ctx.fillStyle = 'rgba(5,15,23,0.55)';
        ctx.fillRect(0, 0, W, 16);
        ctx.fillStyle = '#38BDF8';
        ctx.font = "500 8px 'Commit Mono', monospace";
        ctx.fillText('CAM 03  −1 420 M', 8, 11);
        ctx.fillStyle = 'rgba(249,115,22,0.9)';
        ctx.beginPath(); ctx.arc(W - 12, 8, 2.5, 0, Math.PI * 2); ctx.fill();
        feedRaf = requestAnimationFrame(loop);
      };
      cancelAnimationFrame(feedRaf);
      loop();
    }

    cam.addEventListener('click', () => {
      feedOn = !feedOn;
      cam.setAttribute('aria-expanded', String(feedOn));
      feed.hidden = !feedOn;
      if (feedOn) startFeed();
      else cancelAnimationFrame(feedRaf);
      document.querySelector('[data-badge-panel]')?.setAttribute('data-feed', feedOn ? 'on' : 'off');
    });
  }

  /* ================= BUOYS ================= */
  const map = document.querySelector('[data-buoymap]');
  if (map) {
    const BUOYS = [
      { id: 'F-11', pos: '78.87°N 3.41°E', depth: '1 140 m', text: 'Recovered 14 February 2027 after fourteen months. Two of three releases answered; the third was cut by ROV and came up with the line intact.' },
      { id: 'F-12', pos: '79.06°N 2.60°E', depth: '1 320 m', text: 'Release delayed. Two codes went unanswered on the last attempt; a third is set for 06:10 UTC. The string is still on the bottom.' },
      { id: 'S-4', pos: '78.62°N 2.97°E', depth: '880 m', text: 'Redeployed 19 April 2026 on a new release, 300 m from the old position, to keep the current-meter line without fouling the abandoned anchor.' },
      { id: 'IC2', pos: '79.52°N 5.03°E', depth: '320 m', text: 'Ice camp two. Core MP-27-041 came up here. The floe moved 400 m overnight and the camp followed it in the morning.' },
    ];
    const pins = [...map.querySelectorAll('[data-buoy]')];
    const tip = map.querySelector('[data-buoytip]');
    const pop = map.querySelector('[data-buoypop]');
    const popId = map.querySelector('[data-pop-id]');
    const popText = map.querySelector('[data-pop-text]');
    const popPos = map.querySelector('[data-pop-pos]');
    const popDepth = map.querySelector('[data-pop-depth]');
    let active = -1;

    const placeAt = (el, pin, below) => {
      const left = parseFloat(pin.style.left);
      const top = parseFloat(pin.style.top);
      const clamped = Math.min(84, Math.max(16, left));
      el.style.left = `${clamped}%`;
      el.style.top = `${top}%`;
      el.classList.toggle('is-below', below || top < 34);
    };

    pins.forEach((pin, i) => {
      pin.addEventListener('pointerenter', () => {
        tip.textContent = '';
        const b = document.createElement('b');
        b.textContent = BUOYS[i].id;
        tip.append(b, document.createTextNode(` · ${BUOYS[i].depth}`));
        tip.style.left = `${parseFloat(pin.style.left)}%`;
        tip.style.top = `${parseFloat(pin.style.top)}%`;
        tip.classList.add('is-on');
      });
      pin.addEventListener('pointerleave', () => tip.classList.remove('is-on'));
      pin.addEventListener('focus', () => tip.classList.remove('is-on'));
      pin.addEventListener('click', (e) => {
        e.stopPropagation();
        const open = active === i;
        pins.forEach((p) => p.setAttribute('aria-expanded', 'false'));
        if (open) {
          pop.classList.remove('is-on');
          active = -1;
          map.dataset.open = '';
          return;
        }
        active = i;
        pin.setAttribute('aria-expanded', 'true');
        popId.textContent = BUOYS[i].id;
        popText.textContent = BUOYS[i].text;
        popPos.textContent = BUOYS[i].pos;
        popDepth.textContent = BUOYS[i].depth;
        placeAt(pop, pin);
        pop.classList.add('is-on');
        map.dataset.open = BUOYS[i].id;
        tip.classList.remove('is-on');
      });
    });

    const closePop = () => {
      pop.classList.remove('is-on');
      pins.forEach((p) => p.setAttribute('aria-expanded', 'false'));
      active = -1;
      map.dataset.open = '';
    };
    map.querySelector('[data-pop-close]')?.addEventListener('click', closePop);
    document.addEventListener('click', (e) => {
      if (!pop.contains(e.target) && !e.target.closest('[data-buoy]')) closePop();
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closePop(); });
  }

  /* ================= DECKS CAROUSEL ================= */
  const decks = document.querySelector('[data-decks]');
  if (decks) {
    const track = decks.querySelector('[data-track]');
    const slides = [...track.children];
    const dots = decks.querySelector('[data-dots]');
    const prev = decks.querySelector('[data-prev]');
    const next = decks.querySelector('[data-next]');
    let index = 0;
    let pv = 3;

    const perView = () => (window.innerWidth <= 720 ? 1 : window.innerWidth <= 1100 ? 2 : 3);
    const maxIndex = () => Math.max(0, slides.length - pv);

    function renderDots() {
      if (!dots) return;
      dots.textContent = '';
      const count = maxIndex() + 1;
      for (let i = 0; i < count; i++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'decks__dot';
        b.setAttribute('aria-label', `Go to deck position ${i + 1}`);
        if (i === index) b.setAttribute('aria-current', 'true');
        b.addEventListener('click', () => go(i));
        dots.appendChild(b);
      }
    }

    function apply(animate = true) {
      track.style.transition = animate && !MP.reduced ? '' : 'none';
      track.style.transform = `translateX(${-index * (100 / pv)}%)`;
      if (prev) prev.disabled = index <= 0;
      if (next) next.disabled = index >= maxIndex();
      [...dots.children].forEach((d, i) => d.setAttribute('aria-current', String(i === index)));
      decks.dataset.index = String(index);
    }

    function go(i, animate = true) {
      index = Math.max(0, Math.min(maxIndex(), i));
      apply(animate);
    }

    function measure() {
      pv = perView();
      decks.style.setProperty('--pv', String(pv));
      index = Math.min(index, maxIndex());
      renderDots();
      apply(false);
    }

    prev?.addEventListener('click', () => go(index - 1));
    next?.addEventListener('click', () => go(index + 1));

    /* drag / swipe */
    let dragging = false;
    let startX = 0;
    let startIndex = 0;
    let moved = 0;
    track.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      dragging = true;
      moved = 0;
      startX = e.clientX;
      startIndex = index;
      track.style.transition = 'none';
      track.setPointerCapture?.(e.pointerId);
    });
    track.addEventListener('pointermove', (e) => {
      if (!dragging) return;
      const dx = e.clientX - startX;
      moved = dx;
      const pct = (dx / track.clientWidth) * 100;
      track.style.transform = `translateX(${-startIndex * (100 / pv) + pct}%)`;
    });
    const endDrag = () => {
      if (!dragging) return;
      dragging = false;
      const threshold = Math.min(90, track.clientWidth * 0.12);
      if (moved < -threshold) go(startIndex + 1);
      else if (moved > threshold) go(startIndex - 1);
      else go(startIndex);
      moved = 0;
    };
    track.addEventListener('pointerup', endDrag);
    track.addEventListener('pointercancel', endDrag);
    track.addEventListener('pointerleave', (e) => { if (dragging && e.pointerType === 'mouse') endDrag(); });

    decks.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(index + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(index - 1); }
    });

    measure();
    window.addEventListener('resize', measure);
  }
})();
