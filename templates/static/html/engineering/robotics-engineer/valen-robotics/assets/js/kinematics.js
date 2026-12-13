/* Valen Robotics — kinematics lab.
   Torque / thermal heat map, a real two-link inverse-kinematics solve printed
   as ASCII, a stereo head that follows the pointer, a popover, tool tips and
   a four-envelope carousel. */

(() => {
  const { clamp, toast, reduceMotion } = window.Valen;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));

  /* ================================================== heat map */
  const PEAK = [2400, 3100, 1450, 420, 260, 120];
  const NAMES = ['J1', 'J2', 'J3', 'J4', 'J5', 'J6'];
  /* cool ramp up to the duty limit, then a hard switch to amber: no muddy
     green halfway, and the limit is legible at a glance. */
  const COOL_LO = [11, 36, 48];
  const COOL_HI = [34, 211, 238];
  const HOT_LO = [245, 158, 11];
  const HOT_HI = [251, 191, 36];

  function mix(a, b, t) {
    return `rgb(${Math.round(a[0] + (b[0] - a[0]) * t)},${Math.round(a[1] + (b[1] - a[1]) * t)},${Math.round(a[2] + (b[2] - a[2]) * t)})`;
  }
  function scale(t) {
    const x = clamp(t, 0, 1);
    if (x >= 0.86) return mix(HOT_LO, HOT_HI, (x - 0.86) / 0.14);
    return mix(COOL_LO, COOL_HI, x / 0.86);
  }

  /* deterministic cycle: each joint peaks at a different phase */
  function torqueAt(j, p) {
    const phase = (p / 12) * Math.PI * 2;
    const offset = [0.2, 1.5, 2.4, 3.6, 0.9, 2.9][j];
    const lift = Math.sin(phase + offset) * 0.5 + 0.5;
    const spike = Math.pow(Math.max(0, Math.sin(phase * 2 + offset)), 6) * 0.35;
    const base = [0.34, 0.28, 0.22, 0.18, 0.14, 0.12][j];
    return clamp(base + lift * 0.58 + spike, 0.05, 1) * PEAK[j];
  }
  function heatAt(j, p) {
    const f = torqueAt(j, p) / PEAK[j];
    return 34 + Math.pow(f, 1.7) * 108; /* °C winding */
  }

  function buildHeat() {
    const host = $('[data-heat]');
    if (!host) return;
    const rows = [];
    for (let j = 0; j < 6; j++) {
      const row = document.createElement('div');
      row.className = 'heat-row';
      row.setAttribute('role', 'row');
      for (let p = 0; p < 12; p++) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'heat-cell';
        b.dataset.j = String(j);
        b.dataset.p = String(p);
        b.setAttribute('role', 'gridcell');
        b.tabIndex = j === 0 && p === 0 ? 0 : -1;
        b.setAttribute('aria-label', `${NAMES[j]} phase ${p + 1}`);
        row.appendChild(b);
      }
      rows.push(row);
      host.appendChild(row);
    }
  }

  function initHeat() {
    const host = $('[data-heat]');
    if (!host) return;
    buildHeat();
    const cells = $$('.heat-cell', host);
    const valueEl = $('[data-heat-value]');
    const unitEl = $('[data-heat-unit]');
    const subEl = $('[data-heat-sub]');
    const modeButtons = $$('[data-heat-mode]');
    let mode = 'torque';
    let active = { j: 1, p: 6 };

    function paint() {
      cells.forEach((c) => {
        const j = Number(c.dataset.j);
        const p = Number(c.dataset.p);
        const t = mode === 'torque' ? torqueAt(j, p) / PEAK[j] : (heatAt(j, p) - 34) / 108;
        c.style.background = scale(t);
        c.style.opacity = mode === 'torque' ? String(0.45 + t * 0.55) : String(0.4 + t * 0.6);
        const tor = Math.round(torqueAt(j, p) / 10) * 10;
        const temp = Math.round(heatAt(j, p));
        c.setAttribute('aria-label', `${NAMES[j]} phase ${String(p + 1).padStart(2, '0')}: ${tor.toLocaleString('en-GB')} newton metres, ${temp} degrees`);
      });
      show(active.j, active.p);
    }

    function show(j, p) {
      active = { j, p };
      cells.forEach((c) => c.classList.toggle('is-on', Number(c.dataset.j) === j && Number(c.dataset.p) === p));
      const tor = Math.round(torqueAt(j, p) / 10) * 10;
      const temp = Math.round(heatAt(j, p));
      const share = Math.round((torqueAt(j, p) / PEAK[j]) * 100);
      if (mode === 'torque') {
        valueEl.textContent = tor.toLocaleString('en-GB');
        unitEl.textContent = `N·m at ${NAMES[j]}`;
        subEl.textContent = `Phase ${String(p + 1).padStart(2, '0')} · ${share}% of ${PEAK[j].toLocaleString('en-GB')} N·m · ${temp} °C winding · ${share > 88 ? 'peak — derate 15% for continuous duty' : 'inside continuous duty'}`;
      } else {
        valueEl.textContent = String(temp);
        unitEl.textContent = `°C at ${NAMES[j]}`;
        const margin = Math.max(0, 155 - temp);
        subEl.textContent = `Phase ${String(p + 1).padStart(2, '0')} · ${Math.round((temp / 155) * 100)}% of the 155 °C limit · ${margin} °C margin · ${margin < 20 ? 'fan on, monitor' : 'passive cooling enough'}`;
      }
    }

    cells.forEach((c) => {
      c.addEventListener('mouseenter', () => show(Number(c.dataset.j), Number(c.dataset.p)));
      c.addEventListener('focus', () => show(Number(c.dataset.j), Number(c.dataset.p)));
      c.addEventListener('keydown', (e) => {
        const j = Number(c.dataset.j);
        const p = Number(c.dataset.p);
        let nj = j;
        let np = p;
        if (e.key === 'ArrowRight') np = (p + 1) % 12;
        else if (e.key === 'ArrowLeft') np = (p + 11) % 12;
        else if (e.key === 'ArrowDown') nj = (j + 1) % 6;
        else if (e.key === 'ArrowUp') nj = (j + 5) % 6;
        else return;
        e.preventDefault();
        const target = cells.find((x) => Number(x.dataset.j) === nj && Number(x.dataset.p) === np);
        cells.forEach((x) => { x.tabIndex = -1; });
        target.tabIndex = 0;
        target.focus();
      });
    });

    modeButtons.forEach((b) => {
      b.addEventListener('click', () => {
        mode = b.dataset.heatMode;
        modeButtons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
        paint();
      });
    });

    paint();
  }

  /* ================================================== ASCII IK */
  const L1 = 1.24, L2 = 1.01;

  function roundedRect(cx, cz, w, h, r, dist) {
    const sw = w - r, sh = h - r;
    const arc = (Math.PI * r) / 2;
    const laps = [
      { len: 2 * sw, from: () => [cx - sw, cz + h], to: () => [cx + sw, cz + h] },
      { len: arc, arc: [cx + sw, cz + sh, r, -Math.PI / 2, 0] },
      { len: 2 * sh, from: () => [cx + sw, cz + sh], to: () => [cx + sw, cz - sh] },
      { len: arc, arc: [cx + sw, cz - sh, r, 0, Math.PI / 2] },
      { len: 2 * sw, from: () => [cx + sw, cz - sh], to: () => [cx - sw, cz - sh] },
      { len: arc, arc: [cx - sw, cz - sh, r, Math.PI / 2, Math.PI] },
      { len: 2 * sh, from: () => [cx - sw, cz - sh], to: () => [cx - sw, cz + sh] },
      { len: arc, arc: [cx - sw, cz + sh, r, Math.PI, Math.PI * 1.5] }
    ];
    for (const seg of laps) {
      if (dist <= seg.len) {
        const u = dist / seg.len;
        if (seg.arc) {
          const [ax, az, rr, a0, a1] = seg.arc;
          const a = a0 + (a1 - a0) * u;
          return [ax + Math.cos(a) * rr, az + Math.sin(a) * rr];
        }
        const [x0, z0] = seg.from();
        const [x1, z1] = seg.to();
        return [x0 + (x1 - x0) * u, z0 + (z1 - z0) * u];
      }
      dist -= seg.len;
    }
    return [cx - sw, cz + h];
  }

  function solve(y, z) {
    const r = Math.hypot(y, z);
    const c2 = (r * r - L1 * L1 - L2 * L2) / (2 * L1 * L2);
    if (c2 > 1 || c2 < -1 || r < 1e-4) return null;
    const q2 = Math.acos(c2);            /* elbow, 0 = folded */
    const q1 = Math.atan2(z, y) - Math.atan2(L2 * Math.sin(q2), L1 + L2 * Math.cos(q2));
    const ey = L1 * Math.cos(q1);
    const ez = L1 * Math.sin(q1);
    const ty = ey + L2 * Math.cos(q1 + q2);
    const tz = ez + L2 * Math.sin(q1 + q2);
    return { ey, ez, ty, tz, err: Math.hypot(ty - y, tz - z) };
  }

  function makePlot() {
    const cols = window.innerWidth >= 1200 ? 196 : window.innerWidth >= 900 ? 132 : window.innerWidth >= 620 ? 92 : 64;
    const rows = window.innerWidth >= 900 ? 25 : window.innerWidth >= 620 ? 21 : 16;
    const gw = cols - 2;
    const gh = rows - 2;
    const yMin = 0.05, yMax = 1.85, zMin = 0.02, zMax = 1.62;
    const gridN = gw * gh;
    const plot = Array.from({ length: rows }, () => new Array(cols).fill(' '));
    const set = (gy, gz, ch) => {
      const cx = Math.round(((gy - yMin) / (yMax - yMin)) * (gw - 1)) + 1;
      const cy = Math.round((1 - (gz - zMin) / (zMax - zMin)) * (gh - 1));
      if (cy < 0 || cy >= rows || cx < 0 || cx >= cols) return;
      const cur = plot[cy][cx];
      plot[cy][cx] = cur === ' ' || cur === '·' ? ch : cur;
    };

    /* frame + ticks */
    for (let c = 0; c < cols; c++) { plot[rows - 1][c] = plot[rows - 1][c] === ' ' ? '─' : plot[rows - 1][c]; }
    for (let r = 0; r < rows; r++) { plot[r][0] = plot[r][0] === ' ' ? '│' : plot[r][0]; }
    plot[rows - 1][0] = '└';
    for (let gy = 0.25; gy <= 1.75; gy += 0.25) set(gy, zMin, '┬');
    for (let gz = 0.25; gz <= 1.5; gz += 0.25) set(yMin, gz, '┤');

    let dropped = 0;
    let maxErr = 0;
    const samples = 140;
    for (let i = 0; i < samples; i++) {
      const t = i / samples;
      const [y, z] = roundedRect(0.95, 0.72, 0.8, 0.45, 0.2, t * (4 * (0.8 - 0.2) + 4 * (0.45 - 0.2) + 2 * Math.PI * 0.2));
      const s = solve(y, z);
      if (!s) { dropped += 1; continue; }
      maxErr = Math.max(maxErr, s.err);
      set(y, z, i % 10 === 0 ? '◆' : '•');
      set(s.ey, s.ez, '·');
    }

    const lines = plot.map((row) => row.join('').replace(/\s+$/, ''));
    return { text: lines.join('\n'), cols, rows, dropped, err: maxErr * 1000, samples };
  }

  function initAscii() {
    const pre = $('[data-ascii]');
    if (!pre) return;
    const stateEl = $('[data-ascii-state]');
    const residual = $('[data-ascii-residual]');
    const gridEl = $('[data-ascii-grid]');
    const replay = $('[data-ascii-replay]');
    const copy = $('[data-ascii-copy]');
    let plot = makePlot();
    let timer = null;
    let started = false;

    function paintAll() {
      pre.textContent = plot.text;
      if (gridEl) gridEl.textContent = `${plot.cols} × ${plot.rows}`;
      if (stateEl) stateEl.textContent = 'solved';
      if (residual) residual.textContent = `${plot.err.toFixed(1)} mm`;
    }

    function play() {
      clearInterval(timer);
      if (gridEl) gridEl.textContent = `${plot.cols} × ${plot.rows}`;
      const lines = plot.text.split('\n');
      pre.textContent = '';
      if (reduceMotion.matches) { paintAll(); return; }
      let i = 0;
      if (stateEl) stateEl.textContent = 'solving';
      timer = setInterval(() => {
        i += 1;
        pre.textContent = lines.slice(0, i).join('\n');
        if (i >= lines.length) {
          clearInterval(timer);
          if (stateEl) stateEl.textContent = 'solved';
        }
      }, 55);
    }

    const io = new IntersectionObserver((entries) => {
      entries.forEach((en) => {
        if (en.isIntersecting && !started) { started = true; play(); io.disconnect(); }
      });
    }, { threshold: 0.25 });
    io.observe(pre);
    /* fail open */
    setTimeout(() => { if (!started) { started = true; paintAll(); } }, 4000);

    replay.addEventListener('click', play);
    copy.addEventListener('click', async () => {
      const ok = await window.Valen.copyText(plot.text);
      toast({ title: ok ? 'Plot copied' : 'Copy blocked', body: ok ? 'Paste the ASCII field into a notebook or a commit.' : 'Select the plot with the pointer and copy it.', code: `IK · ${plot.samples} SAMPLES`, tone: ok ? 'cyan' : 'amber' });
    });

    let rt = null;
    window.addEventListener('resize', () => {
      clearTimeout(rt);
      rt = setTimeout(() => {
        const next = makePlot();
        if (next.cols !== plot.cols || next.rows !== plot.rows) {
          plot = next;
          started = true;
          paintAll();
        }
      }, 220);
    });
  }

  /* ================================================== stereo eyes */
  function initEyes() {
    const camera = $('[data-camera]');
    if (!camera) return;
    const pupil = $('[data-pupil]');
    const xEl = $('[data-eye-x]');
    const zEl = $('[data-eye-z]');
    let raf = 0;
    let target = { x: 0, y: 0 };

    function apply() {
      raf = 0;
      const dx = target.x * 9;
      const dy = target.y * 5;
      pupil.setAttribute('transform', `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`);
      xEl.textContent = (target.x * 1.25).toFixed(2);
      zEl.textContent = (1.2 - target.y * 0.22).toFixed(2);
    }

    window.addEventListener('pointermove', (e) => {
      const r = camera.getBoundingClientRect();
      const nx = clamp((e.clientX - (r.left + r.width / 2)) / (r.width / 2), -1, 1);
      const ny = clamp((e.clientY - (r.top + r.height / 2)) / (r.height / 2), -1, 1);
      target = { x: nx, y: ny };
      if (!raf) raf = requestAnimationFrame(apply);
    }, { passive: true });

    function blink() {
      camera.classList.add('is-blinking');
      setTimeout(() => camera.classList.remove('is-blinking'), 120);
      setTimeout(blink, 3200 + Math.random() * 3600);
    }
    setTimeout(blink, 2200);
  }

  /* ================================================== popover + tips */
  function initPop() {
    const open = $('[data-pop-open]');
    const pop = $('[data-pop]');
    if (!open || !pop) return;
    const close = $('[data-pop-close]');

    function set(show) {
      pop.hidden = !show;
      open.setAttribute('aria-expanded', String(show));
      if (show) close.focus();
    }
    open.addEventListener('click', () => set(pop.hidden));
    close.addEventListener('click', () => { set(false); open.focus(); });
    document.addEventListener('click', (e) => {
      if (!pop.hidden && !pop.contains(e.target) && !open.contains(e.target)) set(false);
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !pop.hidden) { set(false); open.focus(); }
    });
  }

  function initTips() {
    const tip = $('[data-tooltip]');
    if (!tip) return;
    const items = $$('[data-tip]');
    items.forEach((el) => {
      const show = () => {
        tip.textContent = el.dataset.tip;
        tip.classList.add('is-on');
        const r = el.getBoundingClientRect();
        tip.style.left = `${clamp(r.left, 10, window.innerWidth - 270)}px`;
        tip.style.top = `${r.bottom + 8}px`;
      };
      const hide = () => tip.classList.remove('is-on');
      el.addEventListener('mouseenter', show);
      el.addEventListener('mouseleave', hide);
      el.addEventListener('focus', show);
      el.addEventListener('blur', hide);
      el.setAttribute('tabindex', '0');
    });
  }

  /* ================================================== carousel */
  function initCarousel() {
    const car = $('[data-carousel]');
    if (!car) return;
    const track = $('[data-car-track]', car);
    const slides = $$('[data-slide]', car);
    const dots = $$('[data-car-dot]', car);
    const count = $('[data-car-count]', car);
    const prev = $('[data-car-prev]', car);
    const next = $('[data-car-next]', car);
    let i = 0;

    function go(n) {
      i = (n + slides.length) % slides.length;
      track.style.transform = `translateX(-${i * 100}%)`;
      slides.forEach((s, k) => {
        s.setAttribute('aria-hidden', String(k !== i));
        $$('a, button', s).forEach((el) => { el.tabIndex = k === i ? 0 : -1; });
      });
      dots.forEach((d, k) => d.setAttribute('aria-current', String(k === i)));
      count.textContent = `${String(i + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    }

    prev.addEventListener('click', () => go(i - 1));
    next.addEventListener('click', () => go(i + 1));
    dots.forEach((d) => d.addEventListener('click', () => go(Number(d.dataset.carDot))));
    car.setAttribute('tabindex', '0');
    car.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowRight') { e.preventDefault(); go(i + 1); }
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(i - 1); }
    });

    /* pointer swipe */
    let sx = null;
    car.addEventListener('pointerdown', (e) => { sx = e.clientX; });
    car.addEventListener('pointerup', (e) => {
      if (sx === null) return;
      const dx = e.clientX - sx;
      if (Math.abs(dx) > 44) go(i + (dx < 0 ? 1 : -1));
      sx = null;
    });

    go(0);
  }

  function boot() {
    initHeat();
    initAscii();
    initEyes();
    initPop();
    initTips();
    initCarousel();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', boot);
  else boot();
})();
