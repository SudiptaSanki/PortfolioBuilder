/* ============================================================
   Silk page — Motion / 10
   A weighted silk sheet hangs over an editorial page. Drag it
   and the fabric gathers, ripples and slides aside; let go and
   it stays where you put it. Canvas 2D mesh with analytic shading.
   ============================================================ */

export const meta = {
  slug: 'silk-page',
  name: 'Silk page',
  blurb: 'A weighted silk sheet covers the page. Drag it sideways, watch the fabric ripple and gather, and the work underneath is revealed.',
  hint: 'drag the silk',
  kind: 'Transition',
  render: 'canvas mesh',
  tags: ['reveal', 'pointer'],
  root: 'fx-sp',
  tall: false,
};

export const html = `
  <div class="fx-sp" data-fx="silk-page" tabindex="0" role="application" aria-label="Silk sheet over a page: drag left or right to reveal it">
    <canvas class="fx-sp__canvas" aria-hidden="true"></canvas>
    <div class="fx-sp__meta" aria-hidden="true">
      <span class="fx-sp__name">Aurel — selected work</span>
      <span class="fx-sp__cue"><i></i>drag ↔</span>
    </div>
  </div>
`;

export const css = `
.fx-sp{position:absolute;inset:0;display:block;overflow:hidden;background:#0d0f14;cursor:grab;touch-action:pan-y;outline:none;border-radius:inherit}
.fx-sp.is-drag{cursor:grabbing}
.fx-sp:focus-visible{box-shadow:inset 0 0 0 2px #d9ff52}
.fx-sp__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-sp__meta{position:absolute;inset:auto 14px 12px 14px;display:flex;align-items:center;justify-content:space-between;pointer-events:none;font:9px/1 "Commit Mono",monospace;letter-spacing:.13em;text-transform:uppercase}
.fx-sp__name{color:#0d0f14;background:rgba(244,236,222,.9);padding:5px 8px;border-radius:3px}
.fx-sp.is-covered .fx-sp__name{color:rgba(22,20,26,.75);background:rgba(255,255,255,.5)}
.fx-sp.is-covered .fx-sp__cue{color:rgba(255,255,255,.8)}
.fx-sp__cue{display:inline-flex;align-items:center;gap:7px;color:#0d0f14;background:rgba(244,236,222,.9);padding:5px 8px;border-radius:3px}
.fx-sp__cue i{width:5px;height:5px;border-radius:50%;background:#e0502e;box-shadow:0 0 0 3px rgba(224,80,46,.18)}
@media (hover:hover){.fx-sp.is-dragging .fx-sp__cue{opacity:.3}}
`;

export function create(root, options = {}) {
  const canvas = root.querySelector('.fx-sp__canvas');
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const COLS = 48, ROWS = 36;
  let W = 0, H = 0, dpr = 1;
  let poster = document.createElement('canvas');
  let c = 0, target = 0, vel = 0;
  let drag = null;
  let px = -999, py = -999, pvx = 0, pvy = 0;
  let hover = 0, hoverTarget = 0;
  let waveT = 0;
  let raf = 0, visible = true, paused = false, running = true;
  let last = performance.now();

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const lerp = (a, b, t) => a + (b - a) * t;

  function paintPoster() {
    poster.width = Math.max(1, Math.round(W * dpr));
    poster.height = Math.max(1, Math.round(H * dpr));
    const p = poster.getContext('2d');
    p.setTransform(dpr, 0, 0, dpr, 0, 0);

    const g = p.createLinearGradient(0, 0, W * 0.7, H);
    g.addColorStop(0, '#2438e0');
    g.addColorStop(0.55, '#1a24b4');
    g.addColorStop(1, '#0d1466');
    p.fillStyle = g;
    p.fillRect(0, 0, W, H);

    /* lime disc, left of the headline */
    p.fillStyle = '#d9ff52';
    p.beginPath();
    p.arc(W * 0.2, H * 0.37, Math.min(W, H) * 0.14, 0, Math.PI * 2);
    p.fill();

    /* cut-paper bars */
    p.fillStyle = 'rgba(255,255,255,.1)';
    p.fillRect(W * 0.06, H * 0.2, W * 0.36, H * 0.012);
    p.fillRect(W * 0.06, H * 0.235, W * 0.22, H * 0.012);

    /* big type, right aligned — the sheet peels away to reveal it */
    p.fillStyle = '#f6f4ee';
    p.font = `600 ${Math.min(W * 0.26, H * 0.46)}px Switzer, system-ui, sans-serif`;
    p.textAlign = 'right';
    p.textBaseline = 'alphabetic';
    p.fillText('AUREL', W * 0.945, H * 0.79);
    p.fillStyle = '#d9ff52';
    p.fillRect(W * 0.802, H * 0.83, W * 0.14, 3);

    /* spec block — type scales with the plate so it never collides */
    const fs = Math.max(6.5, Math.min(10, H * 0.027));
    p.font = `500 ${fs.toFixed(1)}px "Commit Mono", monospace`;
    p.fillStyle = 'rgba(246,244,238,.82)';
    p.textAlign = 'right';
    p.fillText('SELECTED WORK', W * 0.94, H * 0.135);
    p.fillStyle = 'rgba(246,244,238,.55)';
    p.fillText('BRAND SYSTEMS / 2024—26', W * 0.94, H * 0.135 + fs * 1.6);
    p.fillStyle = 'rgba(246,244,238,.7)';
    p.fillText('FOL. 01', W * 0.94, H * 0.9);

    /* edge grid */
    p.strokeStyle = 'rgba(246,244,238,.16)';
    p.lineWidth = 1;
    p.strokeRect(10.5, 10.5, W - 21, H - 21);
  }



  function project(u, v, t) {
    /* base grid, slightly wider than the frame so no edge peeks through */
    let x = -W * 0.04 + u * W * 1.08;
    let y = -H * 0.02 + v * H * 1.04;

    /* the sheet slides off to the left as it is pulled */
    x -= c * (W * 1.16);

    const edge = u; /* free edge sits at u = 1 */
    let z =
      Math.sin(v * 5.2 + t * 1.15 + u * 1.4) * 7 * (0.5 + edge * 0.7) +
      Math.sin(v * 2.1 - t * 0.7 + u * 2.2) * 5 +
      Math.sin(u * 9.5 + t * 0.9) * 3 * edge;

    /* gathered folds near the free edge once the sheet has moved */
    z += Math.sin(v * 16 - u * 7 + t * 0.6) * 16 * Math.min(1, c * 2.2) * edge;

    /* pointer pull — fabric lifts toward the hand */
    const dx = x - px, dy = y - py;
    const dist = Math.hypot(dx, dy);
    const reach = Math.min(W, H) * 0.42;
    if (dist < reach) {
      const pull = (1 - dist / reach) ** 2;
      z += pull * 26 * (0.35 + hover * 0.65);
      x += (dx / (dist || 1)) * pull * 6;
      y += (dy / (dist || 1)) * pull * 6;
    }

    /* the free edge flutters out of the rectangle */
    if (u > 0.98) {
      x += 10 + Math.sin(v * 13 + t * 1.7) * 7;
      y += Math.sin(v * 9 - t * 1.2) * 4;
    }
    return { x, y, z };
  }

  function render(now) {
    const dt = Math.min(60, now - last);
    last = now;
    running = true;
    waveT += reduced ? 0 : dt / 1000;

    /* spring the reveal target */
    const stiff = target > c ? 9 : 11;
    const acc = (target - c) * stiff - vel * 1.9;
    vel += acc * (dt / 1000);
    c = clamp(c + vel * (dt / 1000), -0.04, 1.02);
    hover += (hoverTarget - hover) * 0.08;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(poster, 0, 0, W, H);

    /* shadow the cloth casts on the page, just right of the free edge */
    if (c > 0.015) {
      const rx = -W * 0.04 + W * 1.08 - c * W * 1.16;
      if (rx < W - 4) {
        const shadow = ctx.createLinearGradient(rx - 6, 0, rx + 54, 0);
        shadow.addColorStop(0, `rgba(4,6,20,${0.26 + Math.min(0.22, hover * 0.2)})`);
        shadow.addColorStop(1, 'rgba(4,6,20,0)');
        ctx.fillStyle = shadow;
        ctx.fillRect(Math.max(0, rx - 6), 0, 60, H);
      }
    }

    /* the mesh */
    const grid = [];
    for (let j = 0; j <= ROWS; j += 1) {
      const row = [];
      for (let i = 0; i <= COLS; i += 1) row.push(project(i / COLS, j / ROWS, waveT));
      grid.push(row);
    }

    /* one silk sheen across the whole sheet — no per-quad banding */
    const sheen = ctx.createLinearGradient(-W * 0.1, -H * 0.2, W * 1.05, H * 1.1);
    sheen.addColorStop(0, '#4a3542');
    sheen.addColorStop(0.18, '#b3a0a4');
    sheen.addColorStop(0.36, '#f3e9d8');
    sheen.addColorStop(0.48, '#fff9ef');
    sheen.addColorStop(0.62, '#d9c6bd');
    sheen.addColorStop(0.8, '#7d6270');
    sheen.addColorStop(1, '#3b2a36');

    for (let j = 0; j < ROWS; j += 1) {
      for (let i = 0; i < COLS; i += 1) {
        const a = grid[j][i], b = grid[j][i + 1], cc = grid[j + 1][i + 1], d = grid[j + 1][i];
        if (Math.min(a.x, b.x, cc.x, d.x) > W + 40) continue;
        const u = (i + 0.5) / COLS, v = (j + 0.5) / ROWS;
        ctx.fillStyle = sheen;
        /* inflate each quad a hair so the anti-aliased seams cannot show */
        const cx0 = (a.x + b.x + cc.x + d.x) / 4;
        const cy0 = (a.y + b.y + cc.y + d.y) / 4;
        const puff = (p) => {
          const dx = p.x - cx0, dy = p.y - cy0;
          const len = Math.hypot(dx, dy) || 1;
          return [p.x + (dx / len) * 0.85, p.y + (dy / len) * 0.85];
        };
        const pa = puff(a), pb = puff(b), pc = puff(cc), pd = puff(d);
        ctx.beginPath();
        ctx.moveTo(pa[0], pa[1] + a.z * 0.12);
        ctx.lineTo(pb[0], pb[1] + b.z * 0.12);
        ctx.lineTo(pc[0], pc[1] + cc.z * 0.12);
        ctx.lineTo(pd[0], pd[1] + d.z * 0.12);
        ctx.closePath();
        ctx.fill();

        /* a travelling specular fold, tied to the wave, not to the grid */
        const fold = Math.sin(v * 2.4 + u * 1.2 + waveT * 1.1) * 0.5 + 0.5;
        const spec = Math.pow(fold, 4) * 0.14;
        if (spec > 0.01) {
          ctx.fillStyle = `rgba(255,249,240,${spec.toFixed(3)})`;
          ctx.fill();
        }
        /* the shadowed side of the drape */
        const dark = Math.pow(1 - fold, 4) * 0.12 * (0.4 + Math.min(1, c * 1.6));
        if (dark > 0.01) {
          ctx.fillStyle = `rgba(38,22,34,${dark.toFixed(3)})`;
          ctx.fill();
        }
      }
    }

    /* a fine hem line on the free edge */
    ctx.beginPath();
    for (let j = 0; j <= ROWS; j += 1) {
      const p = grid[j][COLS];
      if (j === 0) ctx.moveTo(p.x, p.y + p.z * 0.12); else ctx.lineTo(p.x, p.y + p.z * 0.12);
    }
    ctx.strokeStyle = 'rgba(58,30,48,.55)';
    ctx.lineWidth = 1.4;
    ctx.stroke();

    root.classList.toggle('is-covered', c < 0.55);
    root.dataset.reveal = c.toFixed(3);
    root.dataset.target = target.toFixed(3);

    const settled =
      Math.abs(target - c) < 0.0015 &&
      Math.abs(vel) < 0.0015 &&
      Math.abs(hoverTarget - hover) < 0.01 &&
      !drag;
    if (settled) {
      running = false;
    }
    raf = running && visible && !paused ? requestAnimationFrame(render) : 0;
  }

  function kick() {
    last = performance.now();
    if (!raf && visible && !paused) raf = requestAnimationFrame(render);
  }

  function pointAt(e) {
    const r = root.getBoundingClientRect();
    return { x: e.clientX - r.left, y: e.clientY - r.top };
  }

  function down(e) {
    const p = pointAt(e);
    drag = { x0: p.x, c0: c, id: e.pointerId };
    px = p.x; py = p.y;
    hoverTarget = 1;
    root.classList.add('is-drag');
    root.setPointerCapture?.(e.pointerId);
    kick();
  }

  function move(e) {
    const p = pointAt(e);
    px = p.x; py = p.y;
    hoverTarget = 1;
    if (drag) {
      const dx = p.x - drag.x0;
      target = clamp(drag.c0 - dx / (W * 0.72), 0, 1);
      drag.reveal = target;
      c = clamp(c, -0.04, 1.02);
    }
    kick();
  }

  function up(e) {
    if (!drag) return;
    const desired = drag.reveal === undefined ? c : drag.reveal;
    target = desired > 0.16 ? 1 : 0;
    if (e && e.type === 'pointercancel') target = 0;
    drag = null;
    hoverTarget = 0;
    root.classList.remove('is-drag');
    kick();
  }

  function onKey(e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { target = Math.min(1, Math.round(c * 10 + 1) / 10); e.preventDefault(); kick(); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { target = Math.max(0, Math.round(c * 10 - 1) / 10); e.preventDefault(); kick(); }
    if (e.key === 'Enter' || e.key === ' ') { target = target > 0.5 ? 0 : 1; e.preventDefault(); kick(); }
  }

  root.addEventListener('pointerdown', down);
  root.addEventListener('pointermove', move);
  root.addEventListener('pointerup', up);
  root.addEventListener('pointercancel', up);
  root.addEventListener('pointerleave', () => { hoverTarget = 0; if (!drag) kick(); });
  root.addEventListener('keydown', onKey);

  const ro = new ResizeObserver(() => {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = rect.width; H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    paintPoster();
    kick();
  });
  ro.observe(root);

  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { threshold: 0.02 });
  io.observe(root);

  return {
    reset() {
      target = 0; c = 0; vel = 0; drag = null; px = py = -999; hoverTarget = 0;
      root.dataset.reveal = '0.000';
      root.dataset.target = '0.000';
      root.classList.remove('is-drag');
      kick();
    },
    reveal() { target = 1; kick(); },
    pause() { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() { paused = false; kick(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener('pointerdown', down);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('pointerup', up);
      root.removeEventListener('pointercancel', up);
      root.removeEventListener('keydown', onKey);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="silk-page"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'silk-page';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-sp'), options);
}
