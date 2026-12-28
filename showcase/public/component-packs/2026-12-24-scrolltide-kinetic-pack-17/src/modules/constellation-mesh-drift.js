import { define } from '../_kit.js';

/* 06 — Constellation mesh drift
   A drifting starfield of fine nodes that link into a constellation mesh
   whenever two fall within reach. Pointer movement bends nearby nodes
   toward the cursor (gravity), links the cursor into the mesh and a click
   sends an expanding pulse ring that pushes nodes outward. */

export const meta = {
  slug: 'constellation-mesh-drift',
  name: 'Constellation mesh drift',
  group: 'Liquid, Optics & Kinetic Shaders',
  blurb: 'A fine node-and-edge starfield that wires itself into a constellation mesh. Sixty-four drifting nodes link with violet hairlines whenever they fall within reach; the pointer pulls nearby nodes with gravity and joins the mesh in signal lime, and a click sends an expanding pulse ring that nudges nodes outward. Reach cycles short, medium and long; Add node grows the field.',
  hint: 'move the pointer to bend the mesh · click to send a pulse · cycle the link reach'
};

const html = `
<div class="fx-cmd__inner" data-root>
  <canvas class="fx-cmd__canvas" data-canvas aria-label="Node and edge starfield connecting nearby nodes under pointer gravity"></canvas>
  <div class="fx-cmd__vignette" aria-hidden="true"></div>

  <div class="fx-cmd__hud">
    <span class="fx-cmd__tag"><i aria-hidden="true"></i>CONSTELLATION · MESH DRIFT</span>
    <span class="fx-cmd__read" data-read>64 NODES · 0 LINKS · REACH 150</span>
  </div>

  <div class="fx-cmd__controls" role="group" aria-label="Constellation controls">
    <button class="fx-cmd__btn" type="button" data-reach>Reach · 195</button>
    <button class="fx-cmd__btn" type="button" data-add>Add node</button>
    <button class="fx-cmd__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-cmd__hint">PAIRWISE LINK TEST EACH FRAME · POINTER GRAVITY · CLICK PULSE RING</p>
</div>
`;

const css = `
.fx-cmd{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-cmd,.fx-cmd *,.fx-cmd *::before,.fx-cmd *::after{box-sizing:border-box}
.fx-cmd__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(100% 90% at 50% 42%,#0F1024 0%,#08090C 56%,#05060A 100%)}
.fx-cmd__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:crosshair}
.fx-cmd__vignette{position:absolute;inset:0;pointer-events:none;background:radial-gradient(112% 100% at 50% 46%,transparent 56%,rgba(4,5,9,.7) 100%),linear-gradient(180deg,rgba(4,5,9,.4),transparent 18%,transparent 78%,rgba(4,5,9,.52))}
.fx-cmd__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-cmd__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-cmd__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-cmd__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-cmd__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;flex-wrap:wrap;gap:8px}
.fx-cmd__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.72);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-cmd__btn:active{transform:scale(.95)}
.fx-cmd__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24;box-shadow:0 8px 22px rgba(167,139,250,.26)}
.fx-cmd__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-cmd__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(24,22,38,.88);color:#F4F4F1}
  .fx-cmd__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-cmd__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-cmd__hint,.fx-cmd__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-cmd__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-cmd__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-cmd__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Node and edge starfield connecting nearby nodes under pointer gravity"></canvas>
  <div class="fx-cmd__vignette pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-cmd__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-cmd__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>CONSTELLATION · MESH DRIFT</span>
    <span class="fx-cmd__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>64 NODES · 0 LINKS · REACH 150</span>
  </div>

  <div class="fx-cmd__controls absolute bottom-3.5 left-3.5 z-[5] flex flex-wrap gap-2" role="group" aria-label="Constellation controls">
    <button class="fx-cmd__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-reach>Reach · 195</button>
    <button class="fx-cmd__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-add>Add node</button>
    <button class="fx-cmd__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-cmd__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">PAIRWISE LINK TEST EACH FRAME · POINTER GRAVITY · CLICK PULSE RING</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const reachBtn = root.querySelector('[data-reach]');
  const addBtn = root.querySelector('[data-add]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const REACHES = [110, 150, 195];
  let reachIdx = 1;
  let W = 1, H = 1, dpr = 1;
  let paused = false, visible = true;
  let nodes = [];
  let pulses = [];
  let pointer = null;
  let clock = 0.6, raf = 0, last = 0, alive = true;
  let linkCount = 0;

  function seed(n) {
    const list = [];
    for (let i = 0; i < n; i += 1) {
      const a = i * 2.39996;
      list.push({
        x: ((i * 733 + 191) % 1000) / 1000,
        y: ((i * 389 + 83) % 1000) / 1000,
        vx: Math.cos(a) * (6 + (i % 5) * 2.2),
        vy: Math.sin(a) * (6 + (i % 4) * 2.4),
        r: 1.3 + (i % 4) * 0.42,
        tw: i * 1.71
      });
    }
    return list;
  }

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!nodes.length) nodes = seed(64);
    draw(clock, 0);
  }

  function draw(t, dt) {
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0C0D20');
    bg.addColorStop(0.55, '#08090C');
    bg.addColorStop(1, '#05060A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* deep background dust */
    for (let s = 0; s < 70; s += 1) {
      const sx = ((s * 977 + 61) % 1000) / 1000 * W;
      const sy = ((s * 443 + 29) % 1000) / 1000 * H;
      const tw = 0.25 + 0.2 * Math.sin(t * 0.8 + s * 1.3);
      ctx.fillStyle = 'rgba(196,181,253,' + Math.max(0.04, tw).toFixed(3) + ')';
      ctx.fillRect(sx, sy, 1, 1);
    }

    const reach = REACHES[reachIdx];
    const reach2 = reach * reach;

    /* integrate node motion */
    if (dt > 0) {
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        /* slow pseudo-noise wander */
        const nx = Math.sin(t * 0.31 + n.tw) * 5 + Math.sin(t * 0.17 + n.tw * 2.1) * 3;
        const ny = Math.cos(t * 0.27 + n.tw * 1.3) * 5 + Math.cos(t * 0.19 + n.tw * 0.7) * 3;
        n.vx += nx * dt * 2.2;
        n.vy += ny * dt * 2.2;

        if (pointer) {
          const dx = pointer.x - n.x * W;
          const dy = pointer.y - n.y * H;
          const d2 = dx * dx + dy * dy;
          const rad = 170;
          if (d2 < rad * rad) {
            const d = Math.sqrt(d2) + 0.001;
            const f = (1 - d / rad) * 360;
            n.vx += (dx / d) * f * dt;
            n.vy += (dy / d) * f * dt;
          }
        }
        for (let p = 0; p < pulses.length; p += 1) {
          const pu = pulses[p];
          const dx = n.x * W - pu.x;
          const dy = n.y * H - pu.y;
          const d = Math.sqrt(dx * dx + dy * dy) + 0.001;
          const band = Math.abs(d - pu.r);
          if (band < 26) {
            const f = (1 - band / 26) * 320;
            n.vx += (dx / d) * f * dt;
            n.vy += (dy / d) * f * dt;
          }
        }

        const drag = Math.pow(0.55, dt);
        n.vx *= drag;
        n.vy *= drag;
        const sp = Math.hypot(n.vx, n.vy);
        if (sp < 7) { n.vx += Math.cos(n.tw + t * 0.2) * 6 * dt; n.vy += Math.sin(n.tw + t * 0.2) * 6 * dt; }

        n.x += (n.vx * dt) / W;
        n.y += (n.vy * dt) / H;
        if (n.x < 0.02) { n.x = 0.02; n.vx = Math.abs(n.vx); }
        if (n.x > 0.98) { n.x = 0.98; n.vx = -Math.abs(n.vx); }
        if (n.y < 0.04) { n.y = 0.04; n.vy = Math.abs(n.vy); }
        if (n.y > 0.96) { n.y = 0.96; n.vy = -Math.abs(n.vy); }
      }
      /* advance pulses */
      pulses.forEach(function (pu) { pu.r += 240 * dt; pu.life -= dt * 0.85; });
      pulses = pulses.filter(function (pu) { return pu.life > 0; });
    }

    /* edges */
    linkCount = 0;
    for (let i = 0; i < nodes.length; i += 1) {
      const a = nodes[i];
      const ax = a.x * W, ay = a.y * H;
      for (let j = i + 1; j < nodes.length; j += 1) {
        const b = nodes[j];
        const dx = a.x * W - b.x * W;
        const dy = a.y * H - b.y * H;
        const d2 = dx * dx + dy * dy;
        if (d2 > reach2) continue;
        const d = Math.sqrt(d2);
        const k = 1 - d / reach;
        linkCount += 1;
        ctx.strokeStyle = 'rgba(167,139,250,' + (k * k * 0.46).toFixed(3) + ')';
        ctx.lineWidth = 0.6 + k * 0.9;
        ctx.beginPath();
        ctx.moveTo(ax, ay);
        ctx.lineTo(b.x * W, b.y * H);
        ctx.stroke();
      }
    }

    /* pointer edges in lime */
    if (pointer) {
      for (let i = 0; i < nodes.length; i += 1) {
        const n = nodes[i];
        const dx = pointer.x - n.x * W;
        const dy = pointer.y - n.y * H;
        const d = Math.sqrt(dx * dx + dy * dy);
        if (d > reach * 1.15) continue;
        const k = 1 - d / (reach * 1.15);
        ctx.strokeStyle = 'rgba(163,230,53,' + (k * 0.62).toFixed(3) + ')';
        ctx.lineWidth = 0.7 + k;
        ctx.beginPath();
        ctx.moveTo(pointer.x, pointer.y);
        ctx.lineTo(n.x * W, n.y * H);
        ctx.stroke();
      }
    }

    /* pulse rings */
    pulses.forEach(function (pu) {
      ctx.strokeStyle = 'rgba(163,230,53,' + (0.5 * pu.life).toFixed(3) + ')';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.arc(pu.x, pu.y, pu.r, 0, Math.PI * 2);
      ctx.stroke();
    });

    /* nodes */
    for (let i = 0; i < nodes.length; i += 1) {
      const n = nodes[i];
      const x = n.x * W, y = n.y * H;
      const near = pointer ? Math.max(0, 1 - Math.hypot(pointer.x - x, pointer.y - y) / 130) : 0;
      const tw = 0.62 + 0.38 * Math.sin(t * 1.6 + n.tw);
      const r = n.r * (1 + near * 0.9);
      const glow = ctx.createRadialGradient(x, y, 0, x, y, r * 6.5);
      glow.addColorStop(0, near > 0.25 ? 'rgba(163,230,53,.5)' : 'rgba(167,139,250,.45)');
      glow.addColorStop(1, 'rgba(167,139,250,0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y, r * 6.5, 0, Math.PI * 2);
      ctx.fill();

      ctx.fillStyle = near > 0.25 ? 'rgba(236,252,203,' + (0.6 + 0.4 * tw).toFixed(2) + ')' : 'rgba(237,233,254,' + (0.45 + 0.5 * tw).toFixed(2) + ')';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (pointer) {
      ctx.strokeStyle = 'rgba(163,230,53,.8)';
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 5, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  function paintRead() {
    readEl.textContent = nodes.length + ' NODES · ' + linkCount + ' LINKS · REACH ' + REACHES[reachIdx];
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    draw(clock, dt);
    paintRead();
    if (!paused && visible) raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || paused || !visible || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onMove(e) {
    const rect = root.getBoundingClientRect();
    pointer = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    if (reduce) { draw(clock, 0); paintRead(); } else start();
  }
  function onLeave() { pointer = null; }
  function onClick(e) {
    const rect = root.getBoundingClientRect();
    pulses.push({ x: e.clientX - rect.left, y: e.clientY - rect.top, r: 4, life: 1 });
    if (pulses.length > 4) pulses.shift();
    if (reduce) { draw(clock, 0); paintRead(); } else start();
  }
  function onReach() {
    reachIdx = (reachIdx + 1) % REACHES.length;
    reachBtn.textContent = 'Reach · ' + REACHES[(reachIdx + 1) % REACHES.length];
    draw(clock, 0);
    paintRead();
    if (!reduce) start();
  }
  function onAdd() {
    if (nodes.length >= 120) nodes = seed(64);
    else {
      const i = nodes.length;
      nodes.push({
        x: 0.3 + 0.4 * ((i * 37) % 10) / 10,
        y: 0.3 + 0.4 * ((i * 53) % 10) / 10,
        vx: 14, vy: -9, r: 1.4 + (i % 3) * 0.4, tw: i * 1.71
      });
    }
    draw(clock, 0);
    paintRead();
    if (!reduce) start();
  }
  function onPause() {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    if (paused) stop(); else start();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  canvas.addEventListener('click', onClick);
  reachBtn.addEventListener('click', onReach);
  addBtn.addEventListener('click', onAdd);
  pauseBtn.addEventListener('click', onPause);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) { if (!paused) start(); } else stop();
      });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  measure();
  paintRead();
  if (!reduce) start();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
    canvas.removeEventListener('click', onClick);
    reachBtn.removeEventListener('click', onReach);
    addBtn.removeEventListener('click', onAdd);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cmd',
  componentName: 'ConstellationMeshDrift'
});

export const mount = component.mount;
export const code = component.code;
export default component;
