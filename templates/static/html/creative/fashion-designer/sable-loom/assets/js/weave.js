/* Sable & Loom — weave lab: density map, ASCII card, loupe, carousel */
(() => {
  'use strict';
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

  /* ================= 01 density map ================= */
  const COLS = 68, ROWS = 36;
  const canvas = document.getElementById('density-canvas');
  const ctx = canvas.getContext('2d');
  const tip = document.getElementById('density-tip');
  const endsEl = document.getElementById('cell-ends');
  const picksEl = document.getElementById('cell-picks');
  const coverEl = document.getElementById('cell-cover');
  const warpEl = document.getElementById('cell-warp');

  const STOPS = [
    [0.0, [15, 20, 46]],
    [0.3, [26, 32, 70]],
    [0.55, [50, 33, 86]],
    [0.75, [92, 28, 76]],
    [0.9, [132, 26, 62]],
    [1.0, [166, 26, 60]]
  ];
  function ramp(t) {
    t = clamp(t, 0, 1);
    for (let i = 1; i < STOPS.length; i++) {
      if (t <= STOPS[i][0]) {
        const [a, ca] = STOPS[i - 1];
        const [b, cb] = STOPS[i];
        const k = (t - a) / (b - a);
        return `rgb(${Math.round(ca[0] + (cb[0] - ca[0]) * k)},${Math.round(ca[1] + (cb[1] - ca[1]) * k)},${Math.round(ca[2] + (cb[2] - ca[2]) * k)})`;
      }
    }
    return 'rgb(225,29,72)';
  }

  const WEAVES = {
    twill: (c, r) => {
      const t = ((c - r * 2) % 4 + 4) % 4;
      const base = t < 2 ? 0.8 : 0.34;
      return base + 0.18 * (((c * 7 + r * 13) % 11) / 10) + (t < 2 ? 0.04 : 0);
    },
    plain: (c, r) => 0.46 + 0.22 * (((c % 2) === (r % 2)) ? 1 : 0.35) + 0.06 * ((c * 3 + r * 5) % 5) / 4,
    herring: (c, r) => {
      const cc = r < ROWS / 2 ? c : COLS - 1 - c;
      const t = ((cc + r * 2) % 6 + 6) % 6;
      return t < 3 ? 0.78 + 0.12 * ((c + r) % 3) / 2 : 0.32 + 0.18 * ((c * 7) % 4) / 3;
    },
    double: (c, r) => {
      const pocket = (r % 6 === 0 || r % 6 === 5) ? 0.2 : 0;
      return clamp(0.6 + 0.26 * Math.sin(c * 0.55 + r * 0.9) + pocket, 0.12, 0.97);
    }
  };
  let weave = 'twill';

  function draw() {
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const w = canvas.clientWidth || 1224;
    const cw = Math.round(w * dpr);
    const ch = Math.round((w * (ROWS / COLS)) * dpr);
    if (canvas.width !== cw || canvas.height !== ch) { canvas.width = cw; canvas.height = ch; }
    const cellW = cw / COLS;
    const cellH = ch / ROWS;
    ctx.clearRect(0, 0, cw, ch);
    ctx.fillStyle = '#090C1C';
    ctx.fillRect(0, 0, cw, ch);
    const fn = WEAVES[weave];
    for (let r = 0; r < ROWS; r++) {
      for (let c = 0; c < COLS; c++) {
        const v = clamp(fn(c, r), 0, 1);
        ctx.fillStyle = ramp(v);
        ctx.fillRect(c * cellW + 0.6, r * cellH + 0.6, cellW - 1.2, cellH - 1.2);
      }
    }
  }

  function cellInfo(c, r) {
    const v = clamp(WEAVES[weave](c, r), 0, 1);
    return {
      ends: Math.round(48 + v * 48),
      picks: Math.round(18 + v * 34),
      cover: Math.round(58 + v * 40),
      v
    };
  }

  function showCell(c, r, clientX, clientY) {
    const info = cellInfo(c, r);
    warpEl.textContent = `X ${c + 1} · Y ${r + 1}`;
    endsEl.textContent = String(info.ends);
    picksEl.textContent = String(info.picks);
    coverEl.textContent = info.cover + '%';
    if (tip) {
      tip.textContent = `cell ${String(c + 1).padStart(2, '0')}·${String(r + 1).padStart(2, '0')} · ${info.ends} ends · ${info.picks} picks`;
      tip.hidden = false;
      const tw = tip.offsetWidth || 240;
      tip.style.left = Math.min(window.innerWidth - tw - 8, clientX + 14) + 'px';
      tip.style.top = Math.max(8, clientY - 34) + 'px';
    }
  }

  canvas.addEventListener('pointermove', (e) => {
    const rect = canvas.getBoundingClientRect();
    const c = clamp(Math.floor(((e.clientX - rect.left) / rect.width) * COLS), 0, COLS - 1);
    const r = clamp(Math.floor(((e.clientY - rect.top) / rect.height) * ROWS), 0, ROWS - 1);
    showCell(c, r, e.clientX, e.clientY);
  });
  canvas.addEventListener('pointerleave', () => { if (tip) tip.hidden = true; });

  document.querySelectorAll('[data-weave]').forEach((b) => {
    b.addEventListener('click', () => {
      weave = b.dataset.weave;
      document.querySelectorAll('[data-weave]').forEach((x) => {
        x.classList.toggle('is-on', x === b);
        x.setAttribute('aria-pressed', String(x === b));
      });
      draw();
      window.SL.audio.clack(0.3);
    });
  });

  if (canvas) {
    draw();
    let rz;
    window.addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(draw, 120); });
  }

  /* ================= 02 ASCII reveal ================= */
  const pre = document.getElementById('ascii-card');
  const pctEl = document.querySelector('[data-ascii-pct]');
  const ACOLS = 58, AROWS = 18;
  const CHARS = [' ', '·', ':', '+', '#', '@'];
  if (pre) {
    const lines = [];
    for (let r = 0; r < AROWS; r++) {
      let line = '';
      for (let c = 0; c < ACOLS; c++) {
        const u = c % 29;
        const mirror = u > 14 ? 28 - u : u;
        const wave = Math.sin(mirror * 0.62 + r * 0.34) + Math.sin((mirror + r) * 0.47) + Math.sin(r * 0.9) * 0.6;
        let idx = 0;
        if (wave > 1.9) idx = 5;
        else if (wave > 1.3) idx = 4;
        else if (wave > 0.7) idx = 3;
        else if (wave > 0.1) idx = 2;
        else if (wave > -0.5) idx = 1;
        if (r === 0 || r === AROWS - 1) idx = Math.min(idx, 1);
        line += CHARS[idx] || ' ';
      }
      lines.push(line);
    }
    pre.textContent = lines.join('\n');
  }

  const asciiStage = document.querySelector('.ascii__card');
  function drawAscii() {
    if (!pre || !asciiStage) return;
    const rect = asciiStage.getBoundingClientRect();
    const vh = window.innerHeight;
    const p = clamp((vh * 0.86 - rect.top) / (rect.height + vh * 0.45), 0, 1);
    pre.style.setProperty('--rev', (p * 112).toFixed(1) + '%');
    if (pctEl) pctEl.textContent = String(Math.round(p * 100)).padStart(2, '0') + '%';
  }

  /* ================= 03 loupe ================= */
  const stage = document.getElementById('loupe-stage');
  const loupe = document.getElementById('loupe');
  const inner = document.getElementById('loupe-inner');
  const innerSvg = inner ? inner.querySelector('svg') : null;
  const coord = document.getElementById('loupe-coord');
  const pupils = document.querySelectorAll('#eyes .eye-g');
  let zoom = 2;
  let lx = 0.5, ly = 0.5;

  function applyLoupe() {
    if (!stage || !loupe || !innerSvg) return;
    const w = stage.clientWidth;
    const h = stage.clientHeight;
    if (!w || !h) return;
    const size = loupe.offsetWidth;
    const r = size / 2;
    const px = clamp(lx * w, r, w - r);
    const py = clamp(ly * h, r, h - r);
    loupe.style.left = px + 'px';
    loupe.style.top = py + 'px';
    innerSvg.style.width = w + 'px';
    innerSvg.style.height = h + 'px';
    innerSvg.style.transform = `translate(${(r - px * zoom).toFixed(1)}px, ${(r - py * zoom).toFixed(1)}px) scale(${zoom})`;
    if (coord) coord.textContent = `X ${((px / w) * 34).toFixed(1)} · Y ${((py / h) * 18).toFixed(1)} cm`;
    pupils.forEach((p) => {
      const dx = (lx - 0.5) * 7;
      const dy = (ly - 0.5) * 4;
      p.setAttribute('transform', `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
    });
  }

  window.__applyLoupe = applyLoupe;
  if (stage) {
    stage.addEventListener('pointermove', (e) => {
      const rect = stage.getBoundingClientRect();
      lx = clamp((e.clientX - rect.left) / rect.width, 0.03, 0.97);
      ly = clamp((e.clientY - rect.top) / rect.height, 0.03, 0.97);
      applyLoupe();
    });
    stage.addEventListener('keydown', (e) => {
      const step = 0.04;
      if (e.key === 'ArrowLeft') { lx = clamp(lx - step, 0.03, 0.97); applyLoupe(); e.preventDefault(); }
      if (e.key === 'ArrowRight') { lx = clamp(lx + step, 0.03, 0.97); applyLoupe(); e.preventDefault(); }
      if (e.key === 'ArrowUp') { ly = clamp(ly - step, 0.03, 0.97); applyLoupe(); e.preventDefault(); }
      if (e.key === 'ArrowDown') { ly = clamp(ly + step, 0.03, 0.97); applyLoupe(); e.preventDefault(); }
      if (e.key === 'Enter') {
        zoom = zoom === 2 ? 4 : 2;
        document.querySelectorAll('[data-zoom]').forEach((b) => {
          const on = Number(b.dataset.zoom) === zoom;
          b.classList.toggle('is-on', on);
          b.setAttribute('aria-pressed', String(on));
        });
        applyLoupe();
      }
    });
    document.querySelectorAll('[data-zoom]').forEach((b) => {
      b.addEventListener('click', () => {
        zoom = Number(b.dataset.zoom);
        document.querySelectorAll('[data-zoom]').forEach((x) => {
          const on = x === b;
          x.classList.toggle('is-on', on);
          x.setAttribute('aria-pressed', String(on));
        });
        applyLoupe();
      });
    });
    if (document.readyState === 'complete') requestAnimationFrame(applyLoupe);
    else window.addEventListener('load', () => requestAnimationFrame(applyLoupe));
    window.addEventListener('resize', () => setTimeout(applyLoupe, 80));
  }

  /* ================= 04 carousel ================= */
  const track = document.getElementById('carousel-track');
  const viewport = document.getElementById('carousel-viewport');
  const dotsHost = document.getElementById('carousel-dots');
  const nowEl = document.getElementById('slide-now');
  let index = 0;

  if (track) {
    const slides = Array.from(track.children);
    const n = slides.length;

    slides.forEach((s, i) => {
      const dot = document.createElement('button');
      dot.type = 'button';
      dot.setAttribute('aria-label', `Look ${i + 1}: ${s.querySelector('h3').textContent}`);
      if (i === 0) { dot.classList.add('is-on'); dot.setAttribute('aria-current', 'true'); }
      dot.addEventListener('click', () => go(i));
      dotsHost.appendChild(dot);
    });
    const dots = Array.from(dotsHost.children);

    function go(i) {
      index = ((i % n) + n) % n;
      track.style.transform = `translateX(-${index * 100}%)`;
      if (nowEl) nowEl.textContent = String(index + 1).padStart(2, '0');
      dots.forEach((d, j) => {
        d.classList.toggle('is-on', j === index);
        if (j === index) d.setAttribute('aria-current', 'true');
        else d.removeAttribute('aria-current');
      });
      slides.forEach((s, j) => s.setAttribute('aria-hidden', String(j !== index)));
      window.SL.audio.clack(0.25);
    }
    document.getElementById('prev-slide').addEventListener('click', () => go(index - 1));
    document.getElementById('next-slide').addEventListener('click', () => go(index + 1));
    viewport.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { go(index + 1); e.preventDefault(); }
      if (e.key === 'ArrowLeft') { go(index - 1); e.preventDefault(); }
    });
    let sx = null;
    viewport.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    viewport.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
      sx = null;
    });
    go(0);
    window.__weave = { go, draw, get weave() { return weave; } };
  }

  /* ================= shared scroll ================= */
  let tick = false;
  function onScroll() {
    if (!tick) {
      tick = true;
      requestAnimationFrame(() => { tick = false; drawAscii(); });
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  drawAscii();
})();
