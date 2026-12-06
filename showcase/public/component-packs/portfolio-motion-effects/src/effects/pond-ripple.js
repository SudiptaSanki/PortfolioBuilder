/* ============================================================
   Pond ripple — Motion / 10
   A real height-field water simulation: every click drops a stone,
   the pointer leaves a wake, and the pond surface refracts the
   scene underneath it. Canvas 2D, no libraries.
   ============================================================ */

export const meta = {
  slug: 'pond-ripple',
  name: 'Pond ripple',
  blurb: 'Click to drop a stone, drag to leave a wake. A height-field simulation bends the water and the scene under it in real time.',
  hint: 'click or drag',
  kind: 'Pointer',
  render: 'canvas 2d',
  tags: ['pointer', 'water'],
  root: 'fx-pr',
  tall: false,
};

export const html = `
  <div class="fx-pr" data-fx="pond-ripple" tabindex="0" role="button" aria-label="Pond: click or press enter to drop a stone">
    <canvas class="fx-pr__canvas" aria-hidden="true"></canvas>
    <div class="fx-pr__meta" aria-hidden="true"><span>still water — 03</span><span>depth 1.8 m</span></div>
  </div>
`;

export const css = `
.fx-pr{position:absolute;inset:0;overflow:hidden;background:#08201f;cursor:crosshair;outline:none;touch-action:pan-y;border-radius:inherit}
.fx-pr:focus-visible{box-shadow:inset 0 0 0 2px #d9ff52}
.fx-pr__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-pr__meta{position:absolute;left:14px;right:14px;top:12px;display:flex;justify-content:space-between;font:9px/1 "Commit Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(230,247,242,.5);pointer-events:none}
.fx-pr__meta span:last-child{color:rgba(217,255,82,.66)}
`;

export function create(root, options = {}) {
  const canvas = root.querySelector('.fx-pr__canvas');
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const GW = 112, GH = 74;
  let W = 0, H = 0, dpr = 1;
  let sw = 1, sh = 1;
  let cur = new Float32Array(GW * GH);
  let prev = new Float32Array(GW * GH);
  let scene = document.createElement('canvas');
  let tex = null;
  let out = null;
  let small = document.createElement('canvas');
  let raf = 0, visible = true, paused = false;
  let last = 0, lastDrop = 0;
  let energy = 0;
  let pointer = { x: 0.5, y: 0.5, active: false };

  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const idx = (x, y) => y * GW + x;

  function paintScene() {
    scene.width = sw;
    scene.height = sh;
    const s = scene.getContext('2d');
    s.setTransform(1, 0, 0, 1, 0, 0);
    s.clearRect(0, 0, sw, sh);

    /* sky */
    const sky = s.createLinearGradient(0, 0, 0, sh);
    sky.addColorStop(0, '#cfeee6');
    sky.addColorStop(0.34, '#9fd8cb');
    sky.addColorStop(0.52, '#5fae9f');
    sky.addColorStop(1, '#123b38');
    s.fillStyle = sky;
    s.fillRect(0, 0, sw, sh);

    /* low sun */
    const sun = s.createRadialGradient(sw * 0.72, sh * 0.4, 0, sw * 0.72, sh * 0.4, sh * 0.34);
    sun.addColorStop(0, 'rgba(250,255,232,.95)');
    sun.addColorStop(0.28, 'rgba(250,255,232,.5)');
    sun.addColorStop(1, 'rgba(250,255,232,0)');
    s.fillStyle = sun;
    s.fillRect(0, 0, sw, sh);

    /* far hills */
    s.fillStyle = 'rgba(16,58,54,.55)';
    s.beginPath();
    s.moveTo(0, sh * 0.52);
    for (let x = 0; x <= sw; x += sw / 8) {
      s.lineTo(x, sh * (0.48 + Math.sin(x * 0.02) * 0.014 + Math.cos(x * 0.007) * 0.012));
    }
    s.lineTo(sw, sh); s.lineTo(0, sh); s.closePath(); s.fill();

    /* reeds */
    s.strokeStyle = 'rgba(6,28,26,.75)';
    for (let i = 0; i < 9; i += 1) {
      const x = sw * (0.04 + i * 0.028) + (i % 2) * 3;
      const h = sh * (0.2 + (i % 4) * 0.07);
      s.lineWidth = i % 3 === 0 ? 1.6 : 1;
      s.beginPath();
      s.moveTo(x, sh * 0.72);
      s.quadraticCurveTo(x + 4, sh * 0.72 - h * 0.6, x + 9, sh * 0.72 - h);
      s.stroke();
    }

    /* water body */
    const water = s.createLinearGradient(0, sh * 0.54, 0, sh);
    water.addColorStop(0, 'rgba(28,86,80,.92)');
    water.addColorStop(0.4, '#0c3433');
    water.addColorStop(1, '#061a1a');
    s.fillStyle = water;
    s.fillRect(0, sh * 0.54, sw, sh * 0.46);

    /* sun reflection on the water */
    const refl = s.createLinearGradient(0, sh * 0.55, 0, sh);
    refl.addColorStop(0, 'rgba(250,255,232,.34)');
    refl.addColorStop(0.55, 'rgba(250,255,232,.09)');
    refl.addColorStop(1, 'rgba(250,255,232,0)');
    s.fillStyle = refl;
    s.fillRect(sw * 0.66, sh * 0.54, sw * 0.13, sh * 0.46);
    s.strokeStyle = 'rgba(250,255,232,.24)';
    s.lineWidth = 1;
    for (let i = 0; i < 18; i += 1) {
      const yy = sh * (0.57 + i * 0.023);
      const ww = sw * (0.035 + Math.random() * 0.05);
      s.beginPath();
      s.moveTo(sw * 0.725 - ww / 2, yy);
      s.lineTo(sw * 0.725 + ww / 2, yy);
      s.stroke();
    }

    /* horizon line */
    s.strokeStyle = 'rgba(232,255,246,.4)';
    s.lineWidth = 1;
    s.beginPath();
    s.moveTo(0, sh * 0.545);
    s.lineTo(sw, sh * 0.545);
    s.stroke();

    /* type */
    s.fillStyle = 'rgba(240,255,249,.9)';
    s.font = `600 ${Math.round(sw * 0.085)}px Switzer, system-ui, sans-serif`;
    s.textAlign = 'left';
    s.textBaseline = 'alphabetic';
    s.fillText('STILL WATER', sw * 0.06, sh * 0.78);
    s.font = `500 ${Math.max(7, Math.round(sw * 0.02))}px "Commit Mono", monospace`;
    s.fillStyle = 'rgba(240,255,249,.62)';
    s.fillText('RIFFLE STUDY / 03 — 11:42', sw * 0.06, sh * 0.84);
    s.textAlign = 'right';
    s.fillStyle = 'rgba(217,255,82,.85)';
    s.fillText('NO WIND', sw * 0.94, sh * 0.84);
  }

  function resize() {
    const r = root.getBoundingClientRect();
    if (!r.width || !r.height) return;
    W = r.width; H = r.height;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    sw = Math.max(120, Math.round(W));
    sh = Math.max(80, Math.round(H));
    small.width = sw;
    small.height = sh;
    paintScene();
    const sg = scene.getContext('2d');
    tex = sg.getImageData(0, 0, sw, sh).data;
    out = small.getContext('2d').createImageData(sw, sh);
    cur.fill(0);
    prev.fill(0);
    energy = 0;
    kick();
  }

  function drop(nx, ny, strength, radius) {
    if (ny < 0.56) return;
    const cx = clamp(Math.round(nx * (GW - 1)), 1, GW - 2);
    const cy = clamp(Math.round(ny * (GH - 1)), 1, GH - 2);
    const r = radius || 2;
    for (let y = cy - r; y <= cy + r; y += 1) {
      for (let x = cx - r; x <= cx + r; x += 1) {
        if (x < 1 || y < 1 || x >= GW - 1 || y >= GH - 1) continue;
        const d = Math.hypot(x - cx, y - cy);
        if (d > r) continue;
        cur[idx(x, y)] += (strength * (1 - d / (r + 0.8))) / 2.4;
      }
    }
    energy = Math.min(2.4, energy + strength);
  }

  function step() {
    for (let y = 1; y < GH - 1; y += 1) {
      for (let x = 1; x < GW - 1; x += 1) {
        const i = idx(x, y);
        const v = (cur[i - 1] + cur[i + 1] + cur[i - GW] + cur[i + GW]) / 2 - prev[i];
        prev[i] = clamp(v * 0.972, -0.55, 0.55);
      }
    }
    const t = cur; cur = prev; prev = t;
  }

  function paint() {
    const data = out.data;
    const scaleX = (GW - 1) / sw;
    const scaleY = (GH - 1) / sh;
    const refract = Math.max(3, sw / 120);
    const shimmer = 1;
    let i = 0;
    for (let y = 0; y < sh; y += 1) {
      const gy = clamp(Math.round(y * scaleY), 1, GH - 2);
      for (let x = 0; x < sw; x += 1) {
        const gx = clamp(Math.round(x * scaleX), 1, GH - 2);
        const gi = idx(gx, gy);
        const inWater = y > sh * 0.545;
        const hl = inWater ? cur[gi - 1] : 0;
        const hr = inWater ? cur[gi + 1] : 0;
        const hu = inWater ? cur[gi - GW] : 0;
        const hd = inWater ? cur[gi + GW] : 0;
        const dx = (hr - hl) * refract;
        const dy = (hd - hu) * refract;
        let sx = clamp(Math.round(x + dx), 0, sw - 1);
        let sy = clamp(Math.round(y + dy), 0, sh - 1);
        const si = (sy * sw + sx) * 4;
        /* specular: the crests catch the low sun */
        const spec = clamp((hl + hr + hu + hd) / 4 - cur[gi], -0.1, 0.1) * shimmer;
        const glint = spec > 0 ? spec * 90 : spec * 24;
        data[i] = clamp(tex[si] + glint, 0, 255);
        data[i + 1] = clamp(tex[si + 1] + glint * 1.02, 0, 255);
        data[i + 2] = clamp(tex[si + 2] + glint * 0.92, 0, 255);
        data[i + 3] = 255;
        i += 4;
      }
    }
    small.getContext('2d').putImageData(out, 0, 0);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(small, 0, 0, W, H);
  }

  function loop(now) {
    raf = 0;
    if (!visible || paused) return;
    const due = reduced ? 180 : 33;
    if (now - last < due) { raf = requestAnimationFrame(loop); return; }
    last = now;
    step();
    /* fade energy so an idle pond settles */
    energy *= 0.994;
    paint();
    root.dataset.energy = energy.toFixed(3);

    /* keep simulating while there is motion, otherwise idle cheaply */
    if (energy > 0.004 || reduced) raf = requestAnimationFrame(loop);
    else {
      /* one last repaint already happened; wait for the next drop */
      raf = 0;
    }
  }

  function kick() {
    energy = Math.max(energy, 0.02);
    if (!raf && visible && !paused) {
      last = 0;
      raf = requestAnimationFrame(loop);
    }
  }

  function norm(e) {
    const r = root.getBoundingClientRect();
    return { x: clamp((e.clientX - r.left) / r.width, 0, 1), y: clamp((e.clientY - r.top) / r.height, 0, 1) };
  }

  function down(e) {
    const p = norm(e);
    pointer = { ...p, active: true };
    drop(p.x, p.y, 0.85, 4);
    root.setPointerCapture?.(e.pointerId);
    kick();
  }

  function move(e) {
    const p = norm(e);
    pointer = { ...p, active: true };
    const now = performance.now();
    if (now - lastDrop > 34) {
      lastDrop = now;
      drop(p.x, p.y, 0.26, 2);
      kick();
    }
  }

  function up() { pointer.active = false; }

  function onKey(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      drop(0.52, 0.68, 1.4, 6);
      kick();
    }
  }

  root.addEventListener('pointerdown', down);
  root.addEventListener('pointermove', move);
  root.addEventListener('pointerup', up);
  root.addEventListener('pointerleave', up);
  root.addEventListener('keydown', onKey);

  const ro = new ResizeObserver(resize);
  ro.observe(root);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) kick(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
  }, { threshold: 0.02 });
  io.observe(root);

  resize();
  setTimeout(() => { drop(0.44, 0.72, 1.0, 5); drop(0.72, 0.64, 0.7, 3); kick(); }, 350);

  return {
    reset() {
      cur.fill(0); prev.fill(0); energy = 0;
      paint();
      kick();
    },
    drop: (x, y) => { drop(x, y, 1, 4); kick(); },
    pause() { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() { paused = false; kick(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener('pointerdown', down);
      root.removeEventListener('pointermove', move);
      root.removeEventListener('keydown', onKey);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="pond-ripple"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'pond-ripple';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  return create(container.querySelector('.fx-pr'), options);
}
