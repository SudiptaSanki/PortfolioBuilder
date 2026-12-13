/* Vespera NYE — the pyro console.
   A 2D rehearsal of the harbour show: altitude, calibre, colour mix, wind,
   and a heat map of where the sky is getting crowded. */

import { initPage, showToast } from './site.js';

initPage();

const c = document.getElementById('sky');
if (c) {
  const ctx = c.getContext('2d');
  const W = c.width;
  const H = c.height;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const palette = { gold: [250, 204, 21], cyan: [56, 189, 248], magenta: [236, 72, 153] };

  const state = {
    pattern: 'single',
    cal: 6,
    alt: 240,
    gold: 40,
    cyan: 30,
    magenta: 30,
    wind: 2,
    auto: false,
    heat: false,
    fired: 0,
  };

  const shells = [];
  const bursts = [];
  const timers = new Set();
  const gridW = 26;
  const gridH = 13;
  const density = new Float32Array(gridW * gridH);

  /* ------------------------------------------------------------ readouts */
  const $ = (s) => document.querySelector(s);
  const readAlt = $('[data-read-alt]');
  const readCal = $('[data-read-cal]');
  const readWind = $('[data-read-wind]');
  const readFired = $('[data-read-fired]');
  const modeReadout = $('[data-mode-readout]');
  const mixReadout = $('[data-mix-readout]');
  const mixBars = { gold: $('[data-mix="gold"]'), cyan: $('[data-mix="cyan"]'), magenta: $('[data-mix="magenta"]') };
  const patternHint = $('[data-pattern-hint]');
  const calHint = $('[data-cal-hint]');
  const heatCanvas = document.getElementById('heat');
  const heatWrap = $('[data-heatmap]');
  const heatBtn = $('[data-heat-toggle]');
  const autoBtn = $('[data-auto]');

  function mixWeights() {
    const raw = { gold: state.gold, cyan: state.cyan, magenta: state.magenta };
    let total = raw.gold + raw.cyan + raw.magenta;
    if (total < 1) { raw.gold = 100; total = 100; }
    return { gold: raw.gold / total, cyan: raw.cyan / total, magenta: raw.magenta / total };
  }

  function paintMix() {
    const m = mixWeights();
    const g = Math.round(m.gold * 100);
    const cy = Math.round(m.cyan * 100);
    const mg = 100 - g - cy;
    mixBars.gold.style.width = `${g}%`;
    mixBars.cyan.style.width = `${cy}%`;
    mixBars.magenta.style.width = `${mg}%`;
    mixReadout.textContent = `G ${state.gold} · C ${state.cyan} · M ${state.magenta}`;
  }

  function paintRanges() {
    document.querySelectorAll('input[type="range"]').forEach((input) => {
      const min = Number(input.min);
      const max = Number(input.max);
      const p = ((Number(input.value) - min) / (max - min)) * 100;
      input.style.setProperty('--p', `${p}%`);
    });
  }

  function paintStats() {
    readAlt.textContent = `${state.alt} m`;
    readCal.textContent = `${state.cal} in`;
    readWind.textContent = `${state.wind > 0 ? '+' : ''}${state.wind} m/s`;
    readFired.textContent = String(state.fired).padStart(3, '0');
    modeReadout.textContent = `Pattern / ${state.pattern}`;
  }

  const patternCopy = {
    single: 'One shell, called by hand. The console fires when you do.',
    salvo: 'Five shells, one second apart, walking east with the wind.',
    finale: 'Twelve shells in six seconds, then eight seconds of nothing. Ask first.',
  };
  const calCopy = {
    3: 'Three inch: tight and high. Good for filling the middle of a phrase.',
    6: 'Six inch: the house standard. Wide enough to read from the far side of the harbour.',
    9: 'Nine inch: a room-filling burst. We only carry sixty of them.',
    12: 'Twelve inch: the largest legal shell on the water. One per minute, no exceptions.',
  };

  /* -------------------------------------------------------------- engine */
  function colorsFor() {
    const m = mixWeights();
    const pool = [];
    const push = (key) => {
      const n = Math.round(m[key] * 20);
      for (let i = 0; i < n; i++) pool.push(palette[key]);
    };
    push('gold'); push('cyan'); push('magenta');
    if (!pool.length) pool.push(palette.gold);
    return pool;
  }

  function altitudeY(alt) {
    return 640 - (alt / 460) * 540;
  }

  function spawnShell(startX, delay = 0) {
    const id = setTimeout(() => {
      timers.delete(id);
      const drift = state.wind * 5;
      const x = Math.max(140, Math.min(W - 140, startX + drift * 4));
      const y = altitudeY(state.alt);
      shells.push({
        x,
        y,
        fromX: startX,
        fromY: 646,
        t: 0,
        dur: 0.55 + (state.alt / 460) * 0.35,
        drift,
      });
      state.fired++;
      paintStats();
    }, delay);
    timers.add(id);
  }

  function burstAt(x, y) {
    const m = mixWeights();
    const cal = state.cal;
    const count = Math.round((38 + cal * 13) * 1.1);
    const radius = 2.2 + cal * 0.9;
    const pool = colorsFor();
    const parts = [];
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const speed = radius * (0.38 + Math.random() * 1.15) * 22;
      parts.push({
        x, y,
        vx: Math.cos(a) * speed,
        vy: Math.sin(a) * speed,
        life: 1,
        col: pool[Math.floor(Math.random() * pool.length)],
      });
    }
    bursts.push({ parts, age: 0, life: 1.9 + Math.random() * 0.7, x, y });

    const gx = Math.max(0, Math.min(gridW - 1, Math.floor((x / W) * gridW)));
    const gy = Math.max(0, Math.min(gridH - 1, Math.floor((y / H) * gridH)));
    density[gy * gridW + gx] += 0.5 + cal / 12;
    if (gx > 0) density[gy * gridW + gx - 1] += 0.18;
    if (gx < gridW - 1) density[gy * gridW + gx + 1] += 0.18;
    if (gy > 0) density[(gy - 1) * gridW + gx] += 0.18;
    if (gy < gridH - 1) density[(gy + 1) * gridW + gx] += 0.18;
    if (state.heat) drawHeat();
  }

  function fire() {
    const base = W * 0.42 + Math.random() * 180;
    if (state.pattern === 'single') spawnShell(base);
    else if (state.pattern === 'salvo') {
      for (let i = 0; i < 5; i++) spawnShell(base - 120 + i * 60, i * 260);
    } else {
      for (let i = 0; i < 12; i++) spawnShell(base - 210 + (i % 4) * 120 + Math.random() * 40, i * 170);
      const id = setTimeout(() => showToast('Finale pattern fired — twelve shells, six seconds.', { tone: 'ok' }), 1400);
      timers.add(id);
    }
  }

  /* ----------------------------------------------------------------- draw */
  let starsFixed = null;
  function makeStars() {
    const arr = [];
    for (let i = 0; i < 160; i++) {
      arr.push({ x: Math.random() * W, y: Math.random() * H * 0.72, r: Math.random() * 1.3 + 0.3, a: Math.random() * 0.5 + 0.15 });
    }
    return arr;
  }

  function drawSkyBase() {
    const g = ctx.createLinearGradient(0, 0, 0, H);
    g.addColorStop(0, '#070A18');
    g.addColorStop(0.45, '#0A0E24');
    g.addColorStop(0.78, '#121838');
    g.addColorStop(1, '#1A2148');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    const haze = ctx.createRadialGradient(W * 0.55, H * 0.95, 20, W * 0.55, H * 0.95, W * 0.7);
    haze.addColorStop(0, 'rgba(236,72,153,.18)');
    haze.addColorStop(0.4, 'rgba(56,189,248,.07)');
    haze.addColorStop(1, 'rgba(9,11,26,0)');
    ctx.fillStyle = haze;
    ctx.fillRect(0, 0, W, H);

    if (!starsFixed) starsFixed = makeStars();
    starsFixed.forEach((s) => {
      ctx.fillStyle = `rgba(226,232,240,${s.a})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fill();
    });

    /* horizon + city */
    const horizon = 646;
    ctx.fillStyle = '#060913';
    let x = -20;
    let seed = 41;
    while (x < W) {
      seed = (seed * 9301 + 49297) % 233280;
      const bw = 34 + (seed / 233280) * 78;
      seed = (seed * 9301 + 49297) % 233280;
      const bh = 26 + Math.pow(seed / 233280, 1.5) * 150;
      ctx.fillRect(x, horizon - bh, bw - 4, bh);
      ctx.fillStyle = 'rgba(250,204,21,.4)';
      for (let wy = horizon - bh + 8; wy < horizon - 8; wy += 15) {
        for (let wx = x + 7; wx < x + bw - 12; wx += 13) {
          if ((wx * 5 + wy * 3) % 17 < 4) ctx.fillRect(wx, wy, 3, 4);
        }
      }
      ctx.fillStyle = '#060913';
      x += bw;
    }
    ctx.fillStyle = 'rgba(56,189,248,.10)';
    ctx.fillRect(0, horizon - 1, W, 2);
  }

  function drawHeat() {
    const hctx = heatCanvas.getContext('2d');
    const cw = heatCanvas.width;
    const chh = heatCanvas.height;
    hctx.clearRect(0, 0, cw, chh);
    let max = 0.0001;
    density.forEach((v) => { if (v > max) max = v; });
    const cellW = cw / gridW;
    const cellH = chh / gridH;
    for (let y = 0; y < gridH; y++) {
      for (let x = 0; x < gridW; x++) {
        const v = density[y * gridW + x];
        if (v < 0.02) continue;
        const k = Math.min(1, v / Math.max(1.4, max * 0.75));
        const col = k < 0.5
          ? `rgba(56,189,248,${0.06 + k * 0.32})`
          : k < 0.8
            ? `rgba(250,204,21,${0.1 + k * 0.4})`
            : `rgba(236,72,153,${0.16 + k * 0.5})`;
        hctx.fillStyle = col;
        hctx.fillRect(x * cellW + 1, y * cellH + 1, cellW - 2, cellH - 2);
      }
    }
    hctx.strokeStyle = 'rgba(148,163,184,.12)';
    hctx.lineWidth = 1;
    for (let x = 0; x <= gridW; x++) { hctx.beginPath(); hctx.moveTo(x * cellW, 0); hctx.lineTo(x * cellW, chh); hctx.stroke(); }
    for (let y = 0; y <= gridH; y++) { hctx.beginPath(); hctx.moveTo(0, y * cellH); hctx.lineTo(cw, y * cellH); hctx.stroke(); }
  }

  let last = 0;
  function frame(t) {
    requestAnimationFrame(frame);
    if (document.hidden) return;
    const dt = Math.min(0.05, (t - last) / 1000 || 0.016);
    last = t;

    if (!reduced) {
      drawSkyBase();
    } else if (!starsFixed) {
      drawSkyBase();
    }

    /* rockets */
    for (let i = shells.length - 1; i >= 0; i--) {
      const s = shells[i];
      s.t += dt;
      const k = Math.min(1, s.t / s.dur);
      const x = s.fromX + (s.x - s.fromX) * k;
      const y = s.fromY + (s.y - s.fromY) * (k * k * (3 - 2 * k));
      ctx.fillStyle = 'rgba(253,230,138,.95)';
      ctx.fillRect(x - 1, y - 5, 2.5, 10);
      ctx.fillStyle = 'rgba(253,230,138,.28)';
      ctx.fillRect(x - 1.2, y + 6, 2, 14);
      if (k >= 1) {
        burstAt(s.x, s.y);
        shells.splice(i, 1);
      }
    }

    /* bursts */
    for (let i = bursts.length - 1; i >= 0; i--) {
      const b = bursts[i];
      b.age += dt;
      const fade = Math.max(0, 1 - b.age / b.life);
      b.parts.forEach((p) => {
        p.vy += 210 * dt;
        const damp = Math.pow(0.984, dt * 60);
        p.vx *= damp;
        p.vy *= damp;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        ctx.fillStyle = `rgba(${p.col[0]},${p.col[1]},${p.col[2]},${fade})`;
        ctx.fillRect(p.x, p.y, 2.4, 2.4);
      });
      if (b.age > b.life) bursts.splice(i, 1);
    }

    if (!reduced) {
      /* soft moon glow + grid ticks */
      ctx.fillStyle = 'rgba(226,232,240,.8)';
      ctx.beginPath();
      ctx.arc(1010, 118, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(147,197,253,.05)';
      ctx.beginPath();
      ctx.arc(1010, 118, 60, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  /* -------------------------------------------------------------- controls */
  document.querySelectorAll('[data-segmented] input').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      state.pattern = input.value;
      const group = input.closest('[data-segmented]');
      const idx = [...group.querySelectorAll('input')].indexOf(input);
      group.dataset.active = String(idx);
      patternHint.textContent = patternCopy[state.pattern];
      paintStats();
      if (state.pattern !== 'single') showToast(`Pattern set to ${state.pattern}. Press fire when you are ready.`, { tone: 'note', time: 3200 });
    });
  });
  const segInit = document.querySelector('[data-segmented] input:checked');
  if (segInit) segInit.closest('[data-segmented]').dataset.active = '0';

  document.querySelectorAll('[data-chips] input').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      state.cal = Number(input.value);
      calHint.textContent = calCopy[state.cal];
      paintStats();
    });
  });

  document.querySelectorAll('input[type="range"]').forEach((input) => {
    const key = input.dataset.range;
    const out = document.querySelector(`[data-out="${key}"]`);
    const sync = () => {
      const v = Number(input.value);
      state[key] = v;
      if (out) out.textContent = key === 'wind' ? `${v > 0 ? '+' : ''}${v}` : String(v);
      paintRanges();
      if (key === 'gold' || key === 'cyan' || key === 'magenta') paintMix();
      paintStats();
    };
    input.addEventListener('input', sync);
    sync();
  });

  $('[data-fire]')?.addEventListener('click', fire);
  $('[data-fire-big]')?.addEventListener('click', fire);

  heatBtn?.addEventListener('click', () => {
    state.heat = !state.heat;
    heatWrap.hidden = !state.heat;
    heatBtn.setAttribute('aria-pressed', String(state.heat));
    heatBtn.textContent = state.heat ? 'Hide heat map' : 'Heat map';
    if (state.heat) { drawHeat(); showToast('Heat map on — brighter cells are where the sky is busiest.', { tone: 'ok', time: 3600 }); }
  });

  autoBtn?.addEventListener('click', () => {
    state.auto = !state.auto;
    autoBtn.setAttribute('aria-pressed', String(state.auto));
    autoBtn.textContent = `Auto-fire · ${state.auto ? 'on' : 'off'}`;
    autoBtn.classList.toggle('btn--gold', state.auto);
    autoBtn.classList.toggle('btn--ghost', !state.auto);
  });

  $('[data-clear]')?.addEventListener('click', () => {
    bursts.length = 0;
    shells.length = 0;
    density.fill(0);
    state.fired = 0;
    paintStats();
    if (state.heat) drawHeat();
    showToast('Sky cleared. Density reset.', { tone: 'note' });
  });

  let autoClock = 0;
  let idleClock = 0;
  let idleGap = 3600;
  const autoTick = (t) => {
    requestAnimationFrame(autoTick);
    if (reduced || document.hidden) return;
    if (state.auto) {
      if (t - autoClock > 2100) {
        autoClock = t;
        spawnShell(W * 0.35 + Math.random() * 260);
      }
      return;
    }
    if (t - idleClock > idleGap) {
      idleClock = t;
      idleGap = 3200 + Math.random() * 2800;
      spawnShell(W * (0.28 + Math.random() * 0.52));
    }
  };
  requestAnimationFrame(autoTick);

  /* ------------------------------------------------------------ galaxy */
  const galaxy = document.querySelector('[data-galaxy]');
  let galaxyStarsDrawn = false;
  function drawGalaxyStars() {
    const g = document.getElementById('galaxy-stars');
    if (!g || galaxyStarsDrawn) return;
    galaxyStarsDrawn = true;
    const gx = g.getContext('2d');
    const gw = g.width;
    const gh = g.height;
    gx.clearRect(0, 0, gw, gh);
    const neb = gx.createRadialGradient(gw * 0.72, gh * 0.3, 20, gw * 0.72, gh * 0.3, gw * 0.55);
    neb.addColorStop(0, 'rgba(236,72,153,.16)');
    neb.addColorStop(0.45, 'rgba(56,189,248,.08)');
    neb.addColorStop(1, 'rgba(9,11,26,0)');
    gx.fillStyle = neb;
    gx.fillRect(0, 0, gw, gh);

    /* soft nebula, no hard edges */
    gx.save();
    gx.translate(gw * 0.55, gh * 0.45);
    gx.rotate(-0.28);
    gx.scale(1, 0.38);
    const neb2 = gx.createRadialGradient(0, 0, 10, 0, 0, gw * 0.42);
    neb2.addColorStop(0, 'rgba(196,208,235,.10)');
    neb2.addColorStop(0.5, 'rgba(148,163,184,.05)');
    neb2.addColorStop(1, 'rgba(148,163,184,0)');
    gx.fillStyle = neb2;
    gx.beginPath();
    gx.arc(0, 0, gw * 0.42, 0, Math.PI * 2);
    gx.fill();
    gx.restore();

    for (let i = 0; i < 900; i++) {
      const x = Math.random() * gw;
      const y = Math.random() * gh;
      const r = Math.random() * 1.45 + 0.25;
      const a = Math.random() * 0.8 + 0.15;
      const tint = Math.random();
      gx.fillStyle = tint < 0.08
        ? `rgba(250,204,21,${a * 0.8})`
        : tint < 0.16
          ? `rgba(125,211,252,${a * 0.8})`
          : `rgba(${225 + Math.random() * 30},${228 + Math.random() * 25},255,${a})`;
      gx.beginPath();
      gx.arc(x, y, r, 0, Math.PI * 2);
      gx.fill();
    }

    /* harbour haze along the bottom */
    const haze = gx.createLinearGradient(0, gh * 0.78, 0, gh);
    haze.addColorStop(0, 'rgba(9,11,26,0)');
    haze.addColorStop(1, 'rgba(236,72,153,.10)');
    gx.fillStyle = haze;
    gx.fillRect(0, gh * 0.78, gw, gh * 0.22);
  }
  if (galaxy) {
    drawGalaxyStars();
    const setPoint = (e) => {
      const r = galaxy.getBoundingClientRect();
      galaxy.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
      galaxy.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
    };
    galaxy.addEventListener('pointermove', setPoint);
    galaxy.addEventListener('pointerdown', (e) => {
      setPoint(e);
      galaxy.classList.add('is-revealed');
    });
    galaxy.addEventListener('focus', () => galaxy.classList.add('is-revealed'));
    galaxy.addEventListener('blur', () => galaxy.classList.remove('is-revealed'));
    galaxy.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        galaxy.classList.toggle('is-revealed');
        galaxy.style.setProperty('--mx', '52%');
        galaxy.style.setProperty('--my', '45%');
      }
    });
  }

  /* --------------------------------------------------------------- start */
  paintRanges();
  paintMix();
  paintStats();
  requestAnimationFrame(frame);

  if (!reduced) {
    setTimeout(() => spawnShell(W * 0.5), 900);
    setTimeout(() => spawnShell(W * 0.68), 2600);
  }

  addEventListener('beforeunload', () => timers.forEach(clearTimeout));
}
