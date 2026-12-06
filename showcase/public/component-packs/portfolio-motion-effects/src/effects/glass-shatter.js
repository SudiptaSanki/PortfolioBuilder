/* ============================================================
   Glass shatter — Motion / 10
   Impact-point fracture: a frosted pane breaks into shared-edge
   shards, scatters with rotation, then reassembles. Canvas 2D.
   ============================================================ */

export const meta = {
  slug: 'glass-shatter',
  name: 'Glass shatter',
  blurb: 'Click the pane and it fractures from the impact point into shards that scatter, spin, and pull themselves back together.',
  hint: 'click to break',
  kind: 'Impact',
  render: 'canvas 2d',
  tags: ['glass', 'pointer'],
  root: 'fx-gs',
  tall: false,
};

export const html = `
  <div class="fx-gs" data-fx="glass-shatter" tabindex="0" role="button" aria-label="Glass pane: click or press enter to shatter it">
    <canvas class="fx-gs__canvas" aria-hidden="true"></canvas>
    <div class="fx-gs__meta" aria-hidden="true">
      <span>impact study</span>
      <span>01 — glass</span>
    </div>
  </div>
`;

export const css = `
.fx-gs{position:absolute;inset:0;display:block;overflow:hidden;background:#08120f;cursor:crosshair;outline:none;border-radius:inherit}
.fx-gs:focus-visible{box-shadow:inset 0 0 0 2px #d9ff52}
.fx-gs__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-gs__meta{position:absolute;left:14px;right:14px;top:12px;display:flex;justify-content:space-between;font:9px/1 "Commit Mono",monospace;letter-spacing:.14em;text-transform:uppercase;color:rgba(230,245,238,.5);pointer-events:none}
.fx-gs__meta span:last-child{color:rgba(217,255,82,.7)}
`;

export function create(root, options = {}) {
  const canvas = root.querySelector('.fx-gs__canvas');
  const ctx = canvas.getContext('2d');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let W = 0, H = 0, dpr = 1;
  let texture = document.createElement('canvas');
  let shards = [];
  let impact = { x: 0, y: 0 };
  let anim = null;
  let raf = 0, visible = true, paused = false, dirty = true;
  let hits = 0;

  const rand = (a, b) => a + Math.random() * (b - a);
  const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
  const easeOut = (t) => 1 - Math.pow(1 - t, 3);
  const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  function paintTexture() {
    texture.width = Math.max(1, Math.round(W * dpr));
    texture.height = Math.max(1, Math.round(H * dpr));
    const t = texture.getContext('2d');
    t.setTransform(dpr, 0, 0, dpr, 0, 0);
    t.clearRect(0, 0, W, H);

    /* smoked glass body */
    const grad = t.createLinearGradient(0, 0, W, H);
    grad.addColorStop(0, '#1d3b33');
    grad.addColorStop(0.48, '#122520');
    grad.addColorStop(1, '#0a1714');
    t.fillStyle = grad;
    t.fillRect(0, 0, W, H);

    /* what is behind the glass — a warm plate that shows through the breaks */
    const glow = t.createRadialGradient(W * 0.78, H * 0.82, 0, W * 0.78, H * 0.82, Math.max(W, H) * 0.8);
    glow.addColorStop(0, 'rgba(255,179,92,.55)');
    glow.addColorStop(0.35, 'rgba(255,138,107,.22)');
    glow.addColorStop(1, 'rgba(255,138,107,0)');
    t.fillStyle = glow;
    t.fillRect(0, 0, W, H);

    /* frost bands */
    for (let i = 0; i < 7; i += 1) {
      const y = rand(0, H);
      const h = rand(6, 30);
      t.fillStyle = `rgba(226,255,246,${rand(0.012, 0.035)})`;
      t.fillRect(0, y, W, h);
    }

    /* hairline grid etched in the glass */
    t.strokeStyle = 'rgba(220,255,245,.055)';
    t.lineWidth = 1;
    for (let x = 24; x < W; x += 44) {
      t.beginPath(); t.moveTo(x, 0); t.lineTo(x, H); t.stroke();
    }
    for (let y = 24; y < H; y += 44) {
      t.beginPath(); t.moveTo(0, y); t.lineTo(W, y); t.stroke();
    }

    /* big etched word */
    const size = Math.min(W * 0.235, H * 0.42);
    t.fillStyle = 'rgba(238,255,248,.13)';
    t.font = `700 ${size}px Switzer, system-ui, sans-serif`;
    t.textAlign = 'center';
    t.textBaseline = 'middle';
    t.fillText('FRAGILE', W / 2, H * 0.5);
    t.strokeStyle = 'rgba(238,255,248,.28)';
    t.lineWidth = 1.2;
    t.strokeText('FRAGILE', W / 2, H * 0.5);

    /* spec type */
    t.textAlign = 'left';
    t.textBaseline = 'alphabetic';
    t.fillStyle = 'rgba(230,248,240,.55)';
    t.font = '500 10px "Commit Mono", monospace';
    t.fillText('N 51°30′26″ · W 0°07′39″', 16, H - 44);
    t.fillStyle = 'rgba(217,255,82,.8)';
    t.fillText('QUENCHED 04.2MM', 16, H - 26);
    t.textAlign = 'right';
    t.fillStyle = 'rgba(255,190,140,.75)';
    t.fillText('HANDLE WITH CARE', W - 16, H - 26);

    /* diagonal specular sweep */
    const band = t.createLinearGradient(0, 0, W, H);
    band.addColorStop(0, 'rgba(255,255,255,0)');
    band.addColorStop(0.42, 'rgba(255,255,255,0)');
    band.addColorStop(0.5, 'rgba(255,255,255,.10)');
    band.addColorStop(0.58, 'rgba(255,255,255,0)');
    band.addColorStop(1, 'rgba(255,255,255,0)');
    t.fillStyle = band;
    t.fillRect(0, 0, W, H);

    /* edge frame */
    t.strokeStyle = 'rgba(230,255,246,.18)';
    t.lineWidth = 1.5;
    t.strokeRect(8.5, 8.5, W - 17, H - 17);

    /* condensation speckle */
    for (let i = 0; i < Math.round((W * H) / 1400); i += 1) {
      t.fillStyle = `rgba(235,255,248,${rand(0.02, 0.07)})`;
      t.fillRect(rand(0, W), rand(0, H), rand(0.6, 1.6), rand(0.6, 1.6));
    }
  }

  function buildShards(x, y) {
    const R = Math.max(W, H) * 1.18;
    const count = 11;
    const radii = [0.045, 0.15, 0.34, 0.62, 1.15].map((f) => f * R);
    const angles = [];
    for (let i = 0; i < count; i += 1) angles.push((i / count) * Math.PI * 2 + rand(-0.16, 0.16));
    angles.sort((a, b) => a - b);

    /* shared vertices keep shards edge-to-edge — no seams, no overlaps */
    const rings = radii.map((r, ri) =>
      angles.map((a, ai) => {
        const jr = r * rand(0.94, 1.06);
        const ja = a + (ri % 2 ? rand(-0.05, 0.05) : 0);
        return [x + Math.cos(ja) * jr, y + Math.sin(ja) * jr];
      })
    );

    const list = [];
    for (let ai = 0; ai < count; ai += 1) {
      const an = (ai + 1) % count;
      /* core fan */
      list.push({ pts: [[x, y], rings[0][ai], rings[0][an]], d: 0 });
      for (let ri = 0; ri < rings.length - 1; ri += 1) {
        list.push({ pts: [rings[ri][ai], rings[ri + 1][ai], rings[ri + 1][an], rings[ri][an]], d: ri + 1 });
      }
    }

    for (const s of list) {
      let cx = 0, cy = 0;
      for (const p of s.pts) { cx += p[0]; cy += p[1]; }
      s.cx = cx / s.pts.length;
      s.cy = cy / s.pts.length;
      const dx = s.cx - x, dy = s.cy - y;
      const len = Math.hypot(dx, dy) || 1;
      const push = clamp(len / R, 0, 1);
      const speed = 16 + push * 96 + rand(-4, 18);
      s.vx = (dx / len) * speed + rand(-10, 10);
      s.vy = (dy / len) * speed + rand(-10, 10);
      s.rot = rand(-0.32, 0.32) * (0.35 + push);
      s.scale = 1 + rand(-0.03, 0.05);
      s.twist = rand(-0.12, 0.12);
    }
    shards = list;
  }

  function drawPlate() {
    const g = ctx.createLinearGradient(0, 0, W, H);
    g.addColorStop(0, '#07100d');
    g.addColorStop(1, '#0b1512');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    const glow = ctx.createRadialGradient(impact.x || W * 0.6, impact.y || H * 0.5, 0, impact.x || W * 0.6, impact.y || H * 0.5, Math.max(W, H) * 0.75);
    glow.addColorStop(0, 'rgba(255,170,90,.28)');
    glow.addColorStop(0.5, 'rgba(255,120,80,.08)');
    glow.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, W, H);
    /* the ghost of the pane before it broke */
    ctx.strokeStyle = 'rgba(230,255,246,.06)';
    ctx.lineWidth = 1;
    ctx.strokeRect(8.5, 8.5, W - 17, H - 17);
  }

  function shardOffset(s, now) {
    if (!anim) return { ox: 0, oy: 0, rot: 0, sc: 1 };
    const t = (now - anim.t0) / 1000;
    const out = 0.62, hold = 1.15, back = 1.15;
    let p = 0;
    if (t < out) p = easeOut(clamp(t / out, 0, 1));
    else if (t < out + hold) p = 1;
    else if (t < out + hold + back) p = 1 - easeInOut(clamp((t - out - hold) / back, 0, 1));
    else return { ox: 0, oy: 0, rot: 0, sc: 1 };
    return {
      ox: s.vx * p,
      oy: s.vy * p,
      rot: s.rot * p,
      sc: 1 + (s.scale - 1) * p * 6,
    };
  }

  function draw(now) {
    dirty = false;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, W, H);
    drawPlate();

    if (!shards.length) {
      /* the pane, intact */
      ctx.drawImage(texture, 0, 0, W, H);
    }

    for (const s of shards) {
      const o = shardOffset(s, now);
      ctx.save();
      ctx.translate(s.cx + o.ox, s.cy + o.oy);
      ctx.rotate(o.rot);
      ctx.scale(o.sc, o.sc);
      ctx.beginPath();
      for (let i = 0; i < s.pts.length; i += 1) {
        const px = s.pts[i][0] - s.cx;
        const py = s.pts[i][1] - s.cy;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.clip();
      ctx.drawImage(texture, -s.cx, -s.cy, W, H);
      /* edge catches the light as the shard turns */
      const edge = Math.min(0.42, Math.abs(o.rot) * 2.4 + Math.hypot(o.ox, o.oy) / 90);
      if (edge > 0.02) {
        ctx.strokeStyle = `rgba(225,255,246,${edge})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();
    }

    /* impact signature */
    if (anim) {
      const t = (now - anim.t0) / 1000;
      if (t < 0.55) {
        const p = easeOut(clamp(t / 0.55, 0, 1));
        ctx.strokeStyle = `rgba(217,255,82,${0.6 * (1 - p)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(impact.x, impact.y, 6 + p * Math.min(W, H) * 0.42, 0, Math.PI * 2);
        ctx.stroke();
      }
      if (t >= 0.62 + 1.15 + 1.15) anim = null;
      else dirty = true;
    }
    if (dirty) raf = requestAnimationFrame(draw);
    else raf = 0;
  }

  function request() {
    dirty = true;
    if (!raf && visible && !paused) raf = requestAnimationFrame(draw);
  }

  function shatter(px, py) {
    if (!W) return;
    hits += 1;
    root.dataset.shatters = String(hits);
    impact = { x: clamp(px, 4, W - 4), y: clamp(py, 4, H - 4) };
    buildShards(impact.x, impact.y);
    anim = { t0: performance.now() };
    if (reduced) {
      /* no travel: break, hold the cracks for a beat, heal */
      anim = { t0: performance.now() - 620 };
      setTimeout(() => { anim = null; shards = []; request(); }, 900);
      request();
      return;
    }
    request();
  }

  function resize() {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = rect.width;
    H = rect.height;
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    canvas.style.width = `${W}px`;
    canvas.style.height = `${H}px`;
    paintTexture();
    shards = [];
    anim = null;
    impact = { x: W * 0.6, y: H * 0.48 };
    request();
  }

  function onPointer(e) {
    const r = root.getBoundingClientRect();
    shatter(e.clientX - r.left, e.clientY - r.top);
  }

  function onKey(e) {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      shatter(W * 0.58, H * 0.5);
    }
  }

  root.addEventListener('pointerdown', onPointer);
  root.addEventListener('keydown', onKey);

  const ro = new ResizeObserver(resize);
  ro.observe(root);

  const io = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
      if (visible) request(); else if (raf) { cancelAnimationFrame(raf); raf = 0; }
    },
    { threshold: 0.02 }
  );
  io.observe(root);

  resize();

  return {
    reset() {
      shards = [];
      anim = null;
      impact = { x: W * 0.6, y: H * 0.48 };
      request();
    },
    pause() { paused = true; if (raf) { cancelAnimationFrame(raf); raf = 0; } },
    resume() { paused = false; request(); },
    destroy() {
      if (raf) cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      root.removeEventListener('pointerdown', onPointer);
      root.removeEventListener('keydown', onKey);
      root.innerHTML = '';
    },
  };
}

export function mount(container, options = {}) {
  if (!document.querySelector('style[data-fx-style="glass-shatter"]')) {
    const style = document.createElement('style');
    style.dataset.fxStyle = 'glass-shatter';
    style.textContent = css;
    document.head.appendChild(style);
  }
  container.innerHTML = html;
  const root = container.querySelector('.fx-gs');
  return create(root, options);
}
