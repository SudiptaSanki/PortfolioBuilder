/* Kintsugi Audio — acoustics: harmonic heat map, ASCII scope, following VU eyes, room carousel. */
(function () {
  'use strict';
  const { $, $$, clamp, reduced, toast } = window.KAUI;

  /* ================= heat map ================= */
  const BIAS = [30, 40, 50, 60, 70, 80, 90, 100];
  const HARM = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
  const STOP = [
    [0.00, [27, 19, 48]],
    [0.30, [76, 44, 122]],
    [0.56, [139, 92, 246]],
    [0.78, [245, 158, 11]],
    [1.00, [255, 227, 168]]
  ];
  function seed(a, b) {
    const s = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
    return s - Math.floor(s);
  }
  function distortion(bias, h, i, j) {
    return -40 - 2.55 * (h - 2) - 0.22 * (bias - 30) + (h % 2 === 0 ? 3.5 : -1.5) + (seed(i + 1, j + 1) - 0.5) * 4.2;
  }
  function color(v) {
    const t = clamp((v + 88) / 54, 0, 1);
    let a = STOP[0], b = STOP[STOP.length - 1];
    for (let k = 0; k < STOP.length - 1; k++) {
      if (t >= STOP[k][0] && t <= STOP[k + 1][0]) { a = STOP[k]; b = STOP[k + 1]; break; }
    }
    const f = (t - a[0]) / Math.max(0.0001, b[0] - a[0]);
    const rgb = a[1].map((c, i) => Math.round(c + (b[1][i] - c) * f));
    return { rgb, lum: (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255 };
  }

  const cells = [];
  const colsEl = $('#hm-cols');
  const rowsEl = $('#hm-rows');
  const tip = $('#tip');
  const readDb = $('#cell-db');
  const readWhere = $('#cell-where');

  if (colsEl && rowsEl) {
    colsEl.innerHTML = '<span>mA</span>' + HARM.map((h) => `<span>H${h}</span>`).join('');
    rowsEl.innerHTML = BIAS.map((b, i) => {
      const rowCells = HARM.map((h, j) => {
        const v = distortion(b, h, i, j);
        const c = color(v);
        const fg = c.lum > 0.55 ? '#0B0710' : '#EFEDF5';
        return `<button class="cell" type="button" role="gridcell"
          style="background:rgb(${c.rgb.join(',')});--cell-fg:${fg}"
          data-i="${i}" data-j="${j}" data-v="${v.toFixed(1)}" data-b="${b}" data-h="${h}"
          aria-label="Harmonic ${h} at ${b} milliamps bias: ${v.toFixed(1)} decibels">
          ${Math.round(v)}
        </button>`;
      }).join('');
      return `<div class="hm__row" role="row"><div class="hm__rowlabel" role="rowheader"><b>${b}</b> mA</div>${rowCells}</div>`;
    }).join('');
    $$('.cell', rowsEl).forEach((c) => cells.push(c));

    function select(cell, quiet) {
      cells.forEach((c) => c.classList.remove('is-picked'));
      cell.classList.add('is-picked');
      const v = cell.dataset.v.replace('-', '−');
      if (readDb) readDb.textContent = v + ' dB';
      if (readWhere) readWhere.textContent = `H${cell.dataset.h} · ${cell.dataset.b} mA · 50 W · 8 Ω`;
      if (!quiet) {
        const c = color(Number(cell.dataset.v));
        cell.style.color = c.lum > 0.55 ? '#0B0710' : '#EFEDF5';
        setTimeout(() => { cell.style.color = ''; }, 400);
      }
    }

    cells.forEach((cell) => {
      cell.addEventListener('click', () => select(cell));
      cell.addEventListener('mouseenter', () => {
        if (!tip) return;
        const r = cell.getBoundingClientRect();
        tip.textContent = `H${cell.dataset.h} · ${cell.dataset.b} mA · ${cell.dataset.v.replace('-', '−')} dB`;
        tip.style.left = clamp(r.left + r.width / 2, 80, window.innerWidth - 80) + 'px';
        tip.style.top = Math.max(64, r.top - 4) + 'px';
        tip.classList.add('is-on');
      });
      cell.addEventListener('mouseleave', () => { if (tip) tip.classList.remove('is-on'); });
      cell.addEventListener('focus', () => {
        if (!tip) return;
        const r = cell.getBoundingClientRect();
        tip.textContent = `H${cell.dataset.h} · ${cell.dataset.b} mA · ${cell.dataset.v.replace('-', '−')} dB`;
        tip.style.left = clamp(r.left + r.width / 2, 80, window.innerWidth - 80) + 'px';
        tip.style.top = Math.max(64, r.top - 4) + 'px';
        tip.classList.add('is-on');
      });
      cell.addEventListener('blur', () => { if (tip) tip.classList.remove('is-on'); });
    });
    select(cells[30], true);
  }

  /* popover */
  const pop = $('#hm-pop');
  const popBtn = $('#hm-info');
  function setPop(open) {
    if (!pop || !popBtn) return;
    pop.classList.toggle('is-open', open);
    popBtn.setAttribute('aria-expanded', String(open));
    if (open) {
      const r = popBtn.getBoundingClientRect();
      const w = Math.min(320, window.innerWidth - 32);
      pop.style.left = clamp(r.left - w + 80, 16, window.innerWidth - w - 16) + 'px';
      pop.style.top = Math.min(window.innerHeight - pop.offsetHeight - 16, r.bottom + 10) + 'px';
    }
  }
  if (popBtn) {
    popBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setPop(!pop.classList.contains('is-open'));
    });
    document.addEventListener('click', (e) => {
      if (pop && pop.classList.contains('is-open') && !e.target.closest('#hm-pop') && !e.target.closest('#hm-info')) setPop(false);
    });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') setPop(false); });
    window.addEventListener('resize', () => setPop(false));
  }

  /* ================= ASCII oscilloscope ================= */
  const pre = $('#ascii');
  const note = $('#ascii-note');
  const ROWS = 19;
  const colsFor = () => (window.innerWidth <= 560 ? 64 : window.innerWidth <= 900 ? 88 : 120);
  let COLS = colsFor();
  const RAMP = '.:-=+*#%@';
  const WAVES = {
    sine: { label: 'sine', fn: (x) => Math.sin(x) },
    triode: { label: 'triode, 2nd harmonic', fn: (x) => Math.tanh(1.9 * Math.sin(x) + 0.16) / Math.tanh(2.06) },
    square: { label: 'clipped, 3rd harmonic', fn: (x) => Math.sign(Math.sin(x)) * (0.62 + 0.34 * Math.abs(Math.sin(x * 2))) },
    bias: { label: 'bias shift, even order', fn: (x) => clamp(Math.sin(x) * 1.18 + 0.34, -1, 1) }
  };
  let asciiKind = 'sine';
  let asciiTimer = 0;

  function buildGrid(kind) {
    const fn = WAVES[kind].fn;
    const lines = Array.from({ length: ROWS }, () => new Array(COLS).fill(' '));
    let prevY = null;
    for (let c = 0; c < COLS; c++) {
      const t = c / (COLS - 1);
      const v = clamp(fn(t * Math.PI * 4), -1, 1);
      const y = Math.round((1 - (v + 1) / 2) * (ROWS - 1));
      const ch = RAMP[clamp(Math.floor(Math.abs(v) * (RAMP.length - 1)), 0, RAMP.length - 1)];
      if (prevY !== null && Math.abs(y - prevY) > 1) {
        const step = y > prevY ? 1 : -1;
        for (let yy = prevY + step; yy !== y; yy += step) {
          if (lines[yy][c] === ' ') lines[yy][c] = '|';
        }
      }
      if (lines[y][c] === ' ') lines[y][c] = ch;
      prevY = y;
    }
    const mid = Math.floor(ROWS / 2);
    for (let c = 0; c < COLS; c += 3) if (lines[mid][c] === ' ') lines[mid][c] = '·';
    return lines;
  }

  function drawAscii(kind, animate) {
    if (!pre) return;
    asciiKind = kind;
    clearInterval(asciiTimer);
    const lines = buildGrid(kind);
    if (note) note.textContent = `${COLS} × ${ROWS} · 2 cycles · ${WAVES[kind].label}`;
    if (!animate || reduced()) {
      pre.textContent = lines.map((l) => l.join('')).join('\n');
      return;
    }
    const shown = Array.from({ length: ROWS }, () => new Array(COLS).fill(' '));
    let col = 0;
    pre.textContent = shown.map((l) => l.join('')).join('\n');
    asciiTimer = setInterval(() => {
      for (let r = 0; r < ROWS; r++) shown[r][col] = lines[r][col];
      pre.textContent = shown.map((l) => l.join('')).join('\n');
      col += 1;
      if (col >= COLS) clearInterval(asciiTimer);
    }, 11);
  }

  function fitAscii() {
    if (!pre) return;
    const w = pre.clientWidth || pre.parentElement.clientWidth;
    const fs = Math.max(5, Math.min(18, w / (COLS * 0.6)));
    pre.style.fontSize = fs.toFixed(2) + 'px';
  }
  fitAscii();
  let rsTimer = 0;
  window.addEventListener('resize', () => {
    clearTimeout(rsTimer);
    rsTimer = setTimeout(() => {
      const next = colsFor();
      if (next !== COLS) { COLS = next; drawAscii(asciiKind, false); }
      fitAscii();
    }, 180);
  });

  $$('.wave-btn[data-wave]').forEach((b) => {
    b.addEventListener('click', () => {
      $$('.wave-btn[data-wave]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      drawAscii(b.dataset.wave, true);
    });
  });
  const replay = $('#replay');
  if (replay) replay.addEventListener('click', () => drawAscii(asciiKind, true));
  drawAscii('sine', true);

  /* pause the reveal when it scrolls away, restart on return */
  if (pre && 'IntersectionObserver' in window) {
    let seen = false;
    const io = new IntersectionObserver((en) => {
      en.forEach((e) => {
        if (e.isIntersecting && !seen) { seen = true; drawAscii(asciiKind, true); }
      });
    }, { threshold: 0.25 });
    io.observe(pre);
  }

  /* ================= twin VU eyes ================= */
  const rig = $('#eyes-rig');
  const eyes = [];
  function eyeSVG(i) {
    const ticks = [];
    for (let k = 0; k <= 20; k++) {
      const a = (Math.PI * (150 + (240 * k) / 20)) / 180;
      const major = k % 5 === 0;
      const r1 = major ? 104 : 110;
      ticks.push(`<line x1="${(150 + r1 * Math.cos(a)).toFixed(1)}" y1="${(150 + r1 * Math.sin(a)).toFixed(1)}" x2="${(150 + 118 * Math.cos(a)).toFixed(1)}" y2="${(150 + 118 * Math.sin(a)).toFixed(1)}" stroke="${major ? '#8B829E' : '#4A3F60'}" stroke-width="${major ? 1.4 : 0.8}"/>`);
    }
    return `<svg viewBox="0 0 300 300" role="presentation" aria-hidden="true">
      <defs>
        <radialGradient id="vg${i}" cx="0.5" cy="0.45" r="0.6">
          <stop offset="0" stop-color="#241733"/><stop offset="0.75" stop-color="#150E22"/><stop offset="1" stop-color="#0B0712"/>
        </radialGradient>
        <radialGradient id="vi${i}" cx="0.5" cy="0.5" r="0.5">
          <stop offset="0" stop-color="rgba(245,158,11,0.5)"/><stop offset="0.6" stop-color="rgba(245,158,11,0.16)"/><stop offset="1" stop-color="rgba(245,158,11,0)"/>
        </radialGradient>
      </defs>
      <circle cx="150" cy="150" r="142" fill="none" stroke="#3A2F4E" stroke-width="1"/>
      <circle cx="150" cy="150" r="134" fill="none" stroke="#6B6280" stroke-width="1.4"/>
      <circle cx="150" cy="150" r="126" fill="url(#vg${i})" stroke="#3A2F4E"/>
      ${ticks.join('')}
      <path d="M96 205 A92 92 0 0 1 204 205" fill="none" stroke="#F59E0B" stroke-width="1.6" opacity="0.35"/>
      <g font-family="'Commit Mono', monospace" font-size="7.5" fill="#6B6280" text-anchor="middle">
        <text x="67" y="199">−20</text><text x="150" y="56">0</text><text x="233" y="199">+3</text>
      </g>
      <text x="150" y="252" text-anchor="middle" font-family="'Commit Mono', monospace" font-size="9" letter-spacing="4" fill="#6B6280">VU ${i === 0 ? 'L' : 'R'}</text>
      <circle cx="150" cy="150" r="58" fill="url(#vi${i})"/>
      <g class="iris" data-eye="${i}">
        <circle cx="150" cy="150" r="64" fill="url(#vi${i})"/>
        <circle cx="150" cy="150" r="62" fill="none" stroke="#F59E0B" stroke-width="1.5" opacity="0.85"/>
        <g stroke="#8B5CF6" stroke-width="0.8" opacity="0.55">
          <path d="M150 96 v14 M150 190 v14 M96 150 h14 M190 150 h14 M112 112 l10 10 M188 112 l-10 10 M112 188 l10 -10 M188 188 l-10 -10"/>
        </g>
        <circle cx="150" cy="150" r="34" fill="none" stroke="#8B5CF6" stroke-width="0.9" opacity="0.6"/>
        <circle cx="150" cy="150" r="21" fill="#05030A"/>
        <circle cx="150" cy="150" r="21" fill="none" stroke="#FFC46B" stroke-width="0.7" opacity="0.55"/>
        <circle cx="143" cy="142" r="5.5" fill="rgba(255,255,255,0.82)"/>
        <circle cx="160" cy="163" r="2.6" fill="rgba(245,158,11,0.8)"/>
      </g>
      <circle cx="150" cy="150" r="52" fill="none" stroke="#F59E0B" stroke-width="0.6" opacity="0.35"/>
      <g class="needle" data-eye="${i}">
        <line x1="150" y1="150" x2="150" y2="40" stroke="#F59E0B" stroke-width="2.2"/>
        <line x1="150" y1="150" x2="150" y2="40" stroke="#FFC46B" stroke-width="0.7" opacity="0.8"/>
      </g>
      <circle cx="150" cy="150" r="9" fill="#241733" stroke="#8B829E" stroke-width="1"/>
      <circle cx="150" cy="150" r="3" fill="#F59E0B"/>
    </svg>`;
  }
  if (rig) {
    rig.innerHTML = `<div class="vu-eye">${eyeSVG(0)}</div><div class="vu-eye">${eyeSVG(1)}</div>`;
    $$('.vu-eye', rig).forEach((wrap, i) => eyes.push({
      wrap,
      iris: wrap.querySelector('.iris'),
      needle: wrap.querySelector('.needle'),
      x: 0, y: 0, tx: 0, ty: 0, angle: 0, target: 0.42
    }));
  }
  const vuL = $('#vu-l'), vuR = $('#vu-r'), vuPeak = $('#vu-peak');
  let pointerLevel = 0.42, pointerX = 0, pointerY = 0, hasPointer = false;

  document.addEventListener('pointermove', (e) => {
    hasPointer = true;
    pointerX = e.clientX; pointerY = e.clientY;
    pointerLevel = clamp(e.clientX / Math.max(1, window.innerWidth), 0, 1);
  }, { passive: true });
  document.addEventListener('pointerleave', () => { hasPointer = false; });

  let t0 = performance.now();
  function eyeLoop(now) {
    const t = (now - t0) / 1000;
    if (!hasPointer) pointerLevel = 0.42 + 0.28 * Math.sin(t * 0.55);
    const level = clamp(pointerLevel, 0, 1);
    eyes.forEach((eye, i) => {
      const r = eye.wrap.getBoundingClientRect();
      const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      let dx = 0, dy = 0;
      if (hasPointer) {
        const ddx = pointerX - cx, ddy = pointerY - cy;
        const len = Math.max(1, Math.hypot(ddx, ddy));
        const mag = Math.min(11, len / 18);
        dx = (ddx / len) * mag; dy = (ddy / len) * mag;
      }
      eye.tx = dx; eye.ty = dy;
      eye.x += (eye.tx - eye.x) * 0.12;
      eye.y += (eye.ty - eye.y) * 0.12;
      eye.iris.setAttribute('transform', `translate(${eye.x.toFixed(2)} ${eye.y.toFixed(2)})`);
      const targetAngle = -52 + level * 104 + (i === 0 ? -2 : 2);
      eye.angle += (targetAngle - eye.angle) * 0.1;
      eye.needle.setAttribute('transform', `rotate(${eye.angle.toFixed(2)} 150 150)`);
    });
    if (vuL) vuL.textContent = (level * 23 - 20).toFixed(1) + ' dB';
    if (vuR) vuR.textContent = (level * 23 - 19.4).toFixed(1) + ' dB';
    if (vuPeak) vuPeak.textContent = '+' + (level * 6 - 3).toFixed(1) + ' dB';
    if (!reduced()) requestAnimationFrame(eyeLoop);
  }
  if (eyes.length && !reduced()) requestAnimationFrame(eyeLoop);
  else if (eyes.length) {
    eyes.forEach((eye) => {
      eye.iris.setAttribute('transform', 'translate(0 0)');
      eye.needle.setAttribute('transform', 'rotate(0 150 150)');
    });
  }

  /* ================= room carousel ================= */
  const track = $('#track');
  const dots = $('#dots');
  const roomCount = $('#room-count');
  const rooms = window.KA.ROOMS;
  const roomModels = ['k101', 'k204', 'k505', 'k702'];
  let roomIndex = 0;

  if (track) {
    track.innerHTML = rooms.map((room, i) => {
      const m = window.KA.MODELS.find((x) => x.id === roomModels[i % roomModels.length]);
      return `<div class="slide" role="group" aria-roledescription="slide" aria-label="${i + 1} of ${rooms.length}: ${room.name}" ${i === 0 ? '' : 'aria-hidden="true"'}>
        <div class="slide__no" aria-hidden="true">0${i + 1}</div>
        <div class="slide__body">
          <span class="slide__city">${room.city}</span>
          <h3>${room.name}</h3>
          <p class="slide__desc">${room.desc}</p>
          <div class="slide__specs">${room.specs.map(([k, v]) => `<div>${k}<b>${v}</b></div>`).join('')}</div>
        </div>
        <div class="slide__fig">${window.AmpArt.amp(m, { aria: m.code + ' ' + m.name + ' cutout' })}</div>
      </div>`;
    }).join('');
    if (dots) dots.innerHTML = rooms.map((r, i) => `<button class="dot-btn" type="button" data-room="${i}" aria-label="Room ${i + 1}: ${r.name}" ${i === 0 ? 'aria-current="true"' : ''}></button>`).join('');

    function go(i) {
      roomIndex = (i + rooms.length) % rooms.length;
      track.style.transform = `translateX(-${roomIndex * 100}%)`;
      $$('.slide', track).forEach((s, k) => {
        s.setAttribute('aria-hidden', String(k !== roomIndex));
      });
      $$('.dot-btn', dots).forEach((d, k) => d.setAttribute('aria-current', String(k === roomIndex)));
      if (roomCount) roomCount.textContent = `0${roomIndex + 1} / 0${rooms.length}`;
    }
    $('#prev-room').addEventListener('click', () => go(roomIndex - 1));
    $('#next-room').addEventListener('click', () => go(roomIndex + 1));
    if (dots) dots.addEventListener('click', (e) => {
      const b = e.target.closest('[data-room]');
      if (b) go(Number(b.dataset.room));
    });
    const carousel = $('#carousel');
    if (carousel) {
      carousel.addEventListener('keydown', (e) => {
        if (e.key === 'ArrowRight') { e.preventDefault(); go(roomIndex + 1); }
        if (e.key === 'ArrowLeft') { e.preventDefault(); go(roomIndex - 1); }
      });
      let sx = 0, swiping = false;
      carousel.addEventListener('pointerdown', (e) => { sx = e.clientX; swiping = true; });
      carousel.addEventListener('pointerup', (e) => {
        if (!swiping) return;
        const dx = e.clientX - sx;
        if (Math.abs(dx) > 44) go(roomIndex + (dx < 0 ? 1 : -1));
        swiping = false;
      });
      carousel.addEventListener('pointercancel', () => { swiping = false; });
    }
    go(0);
  }
})();
