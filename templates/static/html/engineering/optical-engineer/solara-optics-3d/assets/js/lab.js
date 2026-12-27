/* Solara Optics — depth bench.
   One scene, drawn from the optics: a chart at 2 m, practicals from 8 to 34 m,
   and bokeh discs whose size comes out of f, N and the focus distance. */

const canvas = document.querySelector('[data-bench]');

if (canvas) {
  const ctx = canvas.getContext('2d');
  const $ = (sel) => document.querySelector(sel);

  const SENSORS = {
    s35: { w: 24.89, h: 18.66, name: 'SUPER 35', label: '24.89 × 18.66 mm' },
    ff: { w: 36, h: 24, name: 'FULL FRAME', label: '36.00 × 24.00 mm' },
    grand: { w: 36.7, h: 25.9, name: 'GRAND FORMAT', label: '36.70 × 25.90 mm' }
  };
  const STOPS = [1.4, 1.5, 1.8, 2, 2.3, 2.6, 2.8, 3.2, 4, 5.6, 8, 11, 16, 22];

  const PRESETS = {
    tungsten: {
      name: 'TUNGSTEN', temp: '3200 K · key 2:1',
      sky: ['#1B120A', '#0B0806'], wall: ['#2A1B0C', '#120C06'], floor: ['#1A1109', '#080605'],
      key: '#FFC078', core: '#FFE8C8', fill: '#3A2410',
      prac: ['#FFB05A', '#F59E0B', '#FF9A4A', '#E8A85C', '#FFD9A0'],
      haze: 'rgba(245,158,11,.10)'
    },
    hmi: {
      name: 'HMI', temp: '5600 K · key 3:1',
      sky: ['#0B1824', '#050A10'], wall: ['#0F2436', '#070E16'], floor: ['#0B1620', '#04080C'],
      key: '#DCEBFF', core: '#F4FAFF', fill: '#12314A',
      prac: ['#CFE6FF', '#8FC7FF', '#B7DCFF', '#6FB0E8', '#EAF4FF'],
      haze: 'rgba(6,182,212,.10)'
    },
    neon: {
      name: 'NEON MIX', temp: '4200 K · practicals',
      sky: ['#08161E', '#04080D'], wall: ['#0B2530', '#050D14'], floor: ['#07141B', '#03070A'],
      key: '#22D3EE', core: '#C9F6FF', fill: '#0E3440',
      prac: ['#22D3EE', '#F59E0B', '#67E8F9', '#FBBF24', '#A5F3FC'],
      haze: 'rgba(34,211,238,.12)'
    },
    moon: {
      name: 'MOONLIGHT', temp: '9000 K · key 4:1',
      sky: ['#080F1E', '#03060C'], wall: ['#0C1930', '#050A15'], floor: ['#08101C', '#03060B'],
      key: '#9FC0F0', core: '#E4EEFF', fill: '#16233C',
      prac: ['#7EA6E0', '#F59E0B', '#A8C7F2', '#D9A25E', '#8FB4EA'],
      haze: 'rgba(120,160,230,.10)'
    }
  };

  const PRACTICALS = [
    { x: 0.06, y: 0.32, d: 26, r: 7, c: 0 },
    { x: 0.14, y: 0.27, d: 31, r: 5, c: 2 },
    { x: 0.23, y: 0.36, d: 22, r: 9, c: 1 },
    { x: 0.33, y: 0.24, d: 34, r: 4, c: 3 },
    { x: 0.41, y: 0.39, d: 19, r: 8, c: 4 },
    { x: 0.72, y: 0.25, d: 28, r: 6, c: 0 },
    { x: 0.8, y: 0.35, d: 21, r: 10, c: 1 },
    { x: 0.88, y: 0.28, d: 33, r: 5, c: 2 },
    { x: 0.94, y: 0.4, d: 17, r: 7, c: 4 },
    { x: 0.66, y: 0.44, d: 14, r: 6, c: 3 },
    { x: 0.5, y: 0.3, d: 30, r: 4, c: 1 },
    { x: 0.03, y: 0.44, d: 12, r: 8, c: 2 },
    { x: 0.57, y: 0.19, d: 36, r: 3, c: 0 },
    { x: 0.85, y: 0.46, d: 9, r: 11, c: 4 }
  ];

  const state = {
    focal: 58,
    stopIndex: 3,
    focusT: 0.42,
    format: 's35',
    squeeze: false,
    preset: 'tungsten'
  };

  let w = 1;
  let h = 1;
  let grain = null;
  let supportsFilter = false;
  {
    const probe = document.createElement('canvas').getContext('2d');
    probe.filter = 'blur(1px)';
    supportsFilter = probe.filter === 'blur(1px)';
  }

  const focusDistance = () => {
    if (state.focusT >= 0.985) return Infinity;
    return 0.3 * Math.pow(60 / 0.3, state.focusT);
  };

  const optics = () => {
    const sensor = SENSORS[state.format];
    const f = state.focal;
    const N = STOPS[state.stopIndex];
    const s = focusDistance() * 1000; /* mm */
    const diag = Math.hypot(sensor.w, sensor.h);
    const coc = diag / 1500;
    const H = (f * f) / (N * coc) + f;
    let near;
    let far;
    if (!isFinite(s)) {
      near = H;
      far = Infinity;
    } else {
      near = (s * (H - f)) / (H + s - 2 * f);
      far = s < H ? (s * (H - f)) / (H - s) : Infinity;
    }
    const blurAt = (dmm) => {
      if (!isFinite(s)) return (f * f) / (N * dmm);
      return ((f * f) / N) * Math.abs(dmm - s) / (dmm * Math.abs(s - f));
    };
    const mag = isFinite(s) ? f / (s - f) : 0;
    const fovH = 2 * Math.atan(sensor.w / (2 * f)) * (180 / Math.PI);
    const fovV = 2 * Math.atan(sensor.h / (2 * f)) * (180 / Math.PI);
    return { sensor, f, N, s, coc, H, near, far, blurAt, mag, fovH, fovV };
  };

  const fmtM = (mm) => {
    if (!isFinite(mm)) return '∞';
    const m = mm / 1000;
    if (m < 1) return m.toFixed(2) + ' m';
    if (m < 10) return m.toFixed(2) + ' m';
    return m.toFixed(1) + ' m';
  };

  const roundRect = (c, x, y, rw, rh, r) => {
    c.beginPath();
    c.moveTo(x + r, y);
    c.lineTo(x + rw - r, y);
    c.quadraticCurveTo(x + rw, y, x + rw, y + r);
    c.lineTo(x + rw, y + rh - r);
    c.quadraticCurveTo(x + rw, y + rh, x + rw - r, y + rh);
    c.lineTo(x + r, y + rh);
    c.quadraticCurveTo(x, y + rh, x, y + rh - r);
    c.lineTo(x, y + r);
    c.quadraticCurveTo(x, y, x + r, y);
    c.closePath();
  };

  const makeGrain = () => {
    const g = document.createElement('canvas');
    g.width = 120;
    g.height = 120;
    const gc = g.getContext('2d');
    const data = gc.createImageData(120, 120);
    for (let i = 0; i < data.data.length; i += 4) {
      const v = 110 + Math.random() * 90;
      data.data[i] = v;
      data.data[i + 1] = v;
      data.data[i + 2] = v;
      data.data[i + 3] = 22;
    }
    gc.putImageData(data, 0, 0);
    grain = ctx.createPattern(g, 'repeat');
  };

  const drawChart = (o, preset, blurPx) => {
    const cw = Math.min(w * 0.2, 320);
    const chh = cw * 0.72;
    const cx = w * 0.56;
    const cy = h * 0.46;
    const x = cx - cw / 2;
    const y = cy - chh / 2;

    ctx.save();
    if (blurPx > 0.4 && supportsFilter) ctx.filter = 'blur(' + Math.min(blurPx, 42).toFixed(1) + 'px)';

    /* stand */
    ctx.fillStyle = 'rgba(4,7,11,.9)';
    ctx.fillRect(cx - 4, cy + chh / 2 - 2, 8, h * 0.62 - (cy + chh / 2));
    ctx.fillRect(cx - cw * 0.28, h * 0.62 - 6, cw * 0.56, 6);

    /* plate */
    ctx.fillStyle = '#E9EFF7';
    roundRect(ctx, x, y, cw, chh, 3);
    ctx.fill();

    /* key light falls on the chart from the left */
    const lit = ctx.createLinearGradient(x, y, x + cw, y + chh);
    lit.addColorStop(0, 'rgba(255,255,255,.35)');
    lit.addColorStop(0.55, 'rgba(255,255,255,0)');
    lit.addColorStop(1, 'rgba(20,26,34,.3)');
    ctx.fillStyle = lit;
    ctx.fillRect(x, y, cw, chh);

    /* siemens star */
    const sx = x + cw * 0.3;
    const sy = y + chh * 0.5;
    const sr = chh * 0.32;
    for (let i = 0; i < 24; i += 1) {
      const a1 = (i / 24) * Math.PI * 2;
      const a2 = ((i + 0.5) / 24) * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(sx, sy);
      ctx.arc(sx, sy, sr, a1, a2);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? '#101820' : '#F6F9FD';
      ctx.fill();
    }
    ctx.beginPath();
    ctx.arc(sx, sy, sr * 0.1, 0, Math.PI * 2);
    ctx.fillStyle = '#101820';
    ctx.fill();

    /* line pairs + type block */
    ctx.fillStyle = '#101820';
    for (let i = 0; i < 7; i += 1) {
      ctx.fillRect(x + cw * 0.58, y + chh * (0.24 + i * 0.045), cw * 0.3, chh * 0.012);
    }
    ctx.fillStyle = '#0E1620';
    ctx.font = '600 ' + Math.round(chh * 0.09) + 'px "IBM Plex Mono", monospace';
    ctx.fillText('SOLARA 2383 · 2 m', x + cw * 0.58, y + chh * 0.62);
    ctx.font = '400 ' + Math.round(chh * 0.06) + 'px "IBM Plex Mono", monospace';
    ctx.fillStyle = '#43505F';
    ctx.fillText('CHART 04 · 5 PT', x + cw * 0.58, y + chh * 0.74);

    /* the key's colour lands on the plate */
    ctx.globalCompositeOperation = 'multiply';
    ctx.globalAlpha = 0.22;
    ctx.fillStyle = preset.key;
    ctx.fillRect(x, y, cw, chh);
    ctx.globalCompositeOperation = 'source-over';
    ctx.globalAlpha = 0.5;
    ctx.fillStyle = preset.key;
    ctx.fillRect(x, y, cw * 0.03, chh);
    ctx.globalAlpha = 1;
    ctx.restore();
  };

  const draw = () => {
    if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const p = PRESETS[state.preset];
    const o = optics();
    const horizon = h * 0.62;

    /* room */
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, p.sky[0]);
    sky.addColorStop(1, p.sky[1]);
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, horizon);

    /* back wall */
    const wall = ctx.createLinearGradient(0, h * 0.1, 0, horizon);
    wall.addColorStop(0, p.wall[0]);
    wall.addColorStop(1, p.wall[1]);
    ctx.fillStyle = wall;
    ctx.fillRect(0, h * 0.1, w, horizon - h * 0.1);

    /* a window with the key behind it */
    const wx = w * 0.8;
    const wy = h * 0.2;
    const ww = w * 0.11;
    const wh = h * 0.22;
    const win = ctx.createRadialGradient(wx + ww / 2, wy + wh / 2, 0, wx + ww / 2, wy + wh / 2, ww * 1.05);
    win.addColorStop(0, hexA(p.core, 0.55));
    win.addColorStop(0.3, hexA(p.key, 0.3));
    win.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    ctx.fillStyle = win;
    ctx.fillRect(wx - ww * 1.2, wy - wh * 1.2, ww * 3.4, wh * 3.4);
    ctx.restore();
    ctx.fillStyle = p.key;
    ctx.globalAlpha = 0.62;
    ctx.fillRect(wx, wy, ww, wh);
    ctx.globalAlpha = 1;
    ctx.strokeStyle = 'rgba(4,8,12,.7)';
    ctx.lineWidth = 3;
    ctx.strokeRect(wx, wy, ww, wh);
    ctx.beginPath();
    ctx.moveTo(wx + ww / 2, wy);
    ctx.lineTo(wx + ww / 2, wy + wh);
    ctx.stroke();

    /* floor */
    const floor = ctx.createLinearGradient(0, horizon, 0, h);
    floor.addColorStop(0, p.floor[0]);
    floor.addColorStop(1, p.floor[1]);
    ctx.fillStyle = floor;
    ctx.fillRect(0, horizon, w, h - horizon);
    ctx.fillStyle = 'rgba(0,0,0,.35)';
    ctx.fillRect(0, horizon, w, 2);
    const lip = ctx.createLinearGradient(0, horizon - 2, 0, horizon + 3);
    lip.addColorStop(0, 'rgba(241,245,249,0)');
    lip.addColorStop(0.5, hexA(p.key, 0.16));
    lip.addColorStop(1, 'rgba(241,245,249,0)');
    ctx.fillStyle = lip;
    ctx.fillRect(0, horizon - 2, w, 5);

    /* haze */
    ctx.fillStyle = p.haze;
    ctx.fillRect(0, 0, w, horizon);

    /* practicals, each sized by its own defocus */
    const maxR = Math.min(w, h) * 0.14;
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    PRACTICALS.forEach((pl) => {
      const dmm = pl.d * 1000;
      const px = (o.blurAt(dmm) / o.sensor.w) * w;
      const r = Math.max(3, Math.min(maxR, px / 2));
      const x = pl.x * w;
      const y = pl.y * horizon;
      const color = p.prac[pl.c % p.prac.length];

      ctx.save();
      ctx.translate(x, y);
      if (state.squeeze) ctx.scale(1.9, 1);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, r);
      g.addColorStop(0, hexA(color, 0.5));
      g.addColorStop(0.55, hexA(color, 0.4));
      g.addColorStop(0.88, hexA(color, 0.64));
      g.addColorStop(1, hexA(color, 0));
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      /* the lamp body itself, blurred with the same circle */
      ctx.save();
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = '#04080C';
      ctx.beginPath();
      ctx.arc(x, y + r * 0.2, Math.max(2, r * 0.26), 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    ctx.restore();

    /* foreground: the barrel you are shooting through, far out of focus */
    const fgBlur = Math.min(56, (o.blurAt(650) / o.sensor.w) * w / 2);
    ctx.save();
    if (supportsFilter) ctx.filter = 'blur(' + fgBlur.toFixed(1) + 'px)';
    ctx.fillStyle = 'rgba(4,7,11,.94)';
    roundRect(ctx, -w * 0.03, h * 0.16, w * 0.14, h * 0.76, 26);
    ctx.fill();
    ctx.strokeStyle = 'rgba(6,182,212,.18)';
    ctx.lineWidth = 4;
    ctx.stroke();
    ctx.strokeStyle = hexA(p.key, 0.22);
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(w * 0.005, h * 0.2);
    ctx.lineTo(w * 0.005, h * 0.86);
    ctx.stroke();
    ctx.restore();

    /* the chart */
    const subjectBlur = (o.blurAt(2000) / o.sensor.w) * w / 2;
    drawChart(o, p, subjectBlur);

    /* floor reflections: what the practicals do to a dark floor */
    ctx.save();
    ctx.globalCompositeOperation = 'screen';
    PRACTICALS.slice(0, 8).forEach((pl) => {
      const x = pl.x * w;
      const rad = Math.max(14, Math.min(w * 0.09, (o.blurAt(pl.d * 1000) / o.sensor.w) * w * 0.5));
      ctx.save();
      ctx.translate(x, horizon);
      ctx.scale(1, 2.1);
      const refl = ctx.createRadialGradient(0, 0, 0, 0, 0, rad);
      refl.addColorStop(0, hexA(p.prac[pl.c % p.prac.length], 0.16));
      refl.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = refl;
      ctx.beginPath();
      ctx.arc(0, 0, rad, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
    ctx.restore();

    /* the bench in the foreground: one clean edge, well out of focus */
    const by = h * 0.855;
    ctx.save();
    if (supportsFilter) ctx.filter = 'blur(1.8px)';
    const bench = ctx.createLinearGradient(0, by, 0, h);
    bench.addColorStop(0, '#101924');
    bench.addColorStop(0.4, '#080E15');
    bench.addColorStop(1, '#03060A');
    ctx.fillStyle = bench;
    ctx.fillRect(0, by, w, h - by);
    ctx.strokeStyle = hexA(p.key, 0.26);
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, by);
    ctx.lineTo(w, by);
    ctx.stroke();
    ctx.restore();

    /* anamorphic flare off the window */
    if (state.squeeze) {
      ctx.save();
      ctx.globalCompositeOperation = 'screen';
      const fy = wy + wh / 2;
      const fl = ctx.createLinearGradient(0, fy, w, fy);
      fl.addColorStop(0, 'rgba(6,182,212,0)');
      fl.addColorStop(0.4, 'rgba(6,182,212,.1)');
      fl.addColorStop(0.78, hexA(p.key, 0.42));
      fl.addColorStop(1, 'rgba(6,182,212,0)');
      ctx.fillStyle = fl;
      ctx.fillRect(0, fy - 2, w, 4);
      ctx.filter = 'blur(2px)';
      ctx.fillRect(0, fy - 9, w, 18);
      ctx.restore();
    }

    /* vignette + film grain */
    const vig = ctx.createRadialGradient(w * 0.54, h * 0.46, Math.min(w, h) * 0.2, w * 0.5, h * 0.5, Math.max(w, h) * 0.78);
    vig.addColorStop(0, 'rgba(0,0,0,0)');
    vig.addColorStop(1, 'rgba(2,5,9,.62)');
    ctx.fillStyle = vig;
    ctx.fillRect(0, 0, w, h);

    if (!grain) makeGrain();
    if (grain) {
      ctx.save();
      ctx.globalCompositeOperation = 'overlay';
      ctx.globalAlpha = 0.5;
      ctx.fillStyle = grain;
      ctx.fillRect(0, 0, w, h);
      ctx.restore();
    }

    updateReadouts(o);
  };

  const hexA = (hex, a) => {
    const hx = hex.replace('#', '');
    const r = parseInt(hx.slice(0, 2), 16);
    const g = parseInt(hx.slice(2, 4), 16);
    const b = parseInt(hx.slice(4, 6), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  };

  const updateReadouts = (o) => {
    const focusM = o.s;
    const dofText = isFinite(o.far)
      ? fmtM(o.near) + ' – ' + fmtM(o.far)
      : fmtM(o.near) + ' – ∞';
    const depthText = isFinite(o.far) ? fmtM(o.far - o.near) : '∞';

    set('[data-r-fov]', o.fovH.toFixed(1) + '° × ' + o.fovV.toFixed(1) + '°');
    set('[data-r-dof]', dofText);
    set('[data-r-depth]', depthText);
    set('[data-r-hyper]', fmtM(o.H));
    set('[data-r-coc]', o.coc.toFixed(3) + ' mm');
    set('[data-r-bokeh]', o.blurAt(20000).toFixed(2) + ' mm', '<small>sensor</small>');
    set('[data-r-mag]', o.mag > 0 ? '1 : ' + Math.round(1 / o.mag) : '—');
    set('[data-r-iris]', state.squeeze ? '15 blades · 2×' : '11 blades');

    set('[data-v-focal]', String(state.focal));
    set('[data-v-stop]', 'T' + o.N.toFixed(1));
    set('[data-v-focus]', isFinite(focusM) ? (focusM / 1000).toFixed(2) : '∞');
    set('[data-v-format]', o.sensor.label);
    set('[data-v-preset]', PRESETS[state.preset].temp);

    set('[data-hud-focus]', isFinite(focusM) ? (focusM / 1000).toFixed(2) + ' m' : '∞');
    set('[data-hud-stop]', 'T' + o.N.toFixed(1));
    set('[data-hud-focal]', state.focal + ' mm');
    set('[data-hud-format]', o.sensor.name);
    set('[data-hud-preset]', PRESETS[state.preset].name);
    set('[data-hud-squeeze]', state.squeeze ? '2× ANAMORPHIC · 2.39' : 'SPHERICAL');
  };

  const set = (sel, text, extra) => {
    const el = $(sel);
    if (!el) return;
    if (extra) el.innerHTML = text + ' ' + extra;
    else el.textContent = text;
  };

  /* ------------------------------------------------------------- controls */
  const focalInput = $('[data-focal]');
  const stopInput = $('[data-stop]');
  const focusInput = $('[data-focus]');

  const sync = () => {
    if (focalInput) focalInput.setAttribute('aria-valuetext', state.focal + ' millimetres');
    if (stopInput) stopInput.setAttribute('aria-valuetext', 'T' + STOPS[state.stopIndex].toFixed(1));
    if (focusInput) {
      const d = focusDistance();
      focusInput.setAttribute('aria-valuetext', isFinite(d) ? d.toFixed(2) + ' metres' : 'infinity');
    }
  };

  focalInput?.addEventListener('input', () => {
    state.focal = Number(focalInput.value);
    sync();
    draw();
  });

  stopInput?.addEventListener('input', () => {
    state.stopIndex = Number(stopInput.value);
    sync();
    draw();
  });

  focusInput?.addEventListener('input', () => {
    state.focusT = Number(focusInput.value) / 100;
    sync();
    draw();
  });

  document.querySelectorAll('[data-format]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.format = btn.dataset.format;
      document.querySelectorAll('[data-format]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      draw();
    });
  });

  document.querySelectorAll('[data-preset]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.preset = btn.dataset.preset;
      document.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
      draw();
    });
  });

  const squeezeBtn = $('[data-squeeze]');
  squeezeBtn?.addEventListener('click', () => {
    state.squeeze = !state.squeeze;
    squeezeBtn.setAttribute('aria-pressed', String(state.squeeze));
    draw();
  });

  $('[data-reset-lab]')?.addEventListener('click', () => {
    state.focal = 58;
    state.stopIndex = 3;
    state.focusT = 0.42;
    state.format = 's35';
    state.squeeze = false;
    state.preset = 'tungsten';
    if (focalInput) focalInput.value = '58';
    if (stopInput) stopInput.value = '3';
    if (focusInput) focusInput.value = '42';
    squeezeBtn?.setAttribute('aria-pressed', 'false');
    document.querySelectorAll('[data-format]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.format === 's35')));
    document.querySelectorAll('[data-preset]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.preset === 'tungsten')));
    sync();
    draw();
  });

  const size = () => {
    const rect = canvas.getBoundingClientRect();
    w = Math.max(1, rect.width);
    h = Math.max(1, rect.height);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    draw();
  };

  if (window.ResizeObserver) {
    const ro = new ResizeObserver(size);
    ro.observe(canvas);
  } else {
    window.addEventListener('resize', size);
  }

  sync();
  size();
  window.SolaraBench = { state, optics, draw };
}
