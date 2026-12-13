import { define } from '../_kit.js';

/* 22 — Sky tear
   The night sky is a layer that can be pulled down by hand. Every
   pull point drags its neighbours with a falloff, so the opening
   edges are jagged instead of straight, and a faint rim light sits
   on the tear. */

export const meta = {
  slug: 'sky-tear',
  name: 'Sky tear',
  group: '10 Website Effects',
  blurb: 'Drag downward and the night sky peels open like paper, exposing a starfield and an aurora band underneath. Repair closes it again.',
  hint: 'drag down inside the frame, then repair'
};

const html = `
<div class="gx-sk2__stage" data-stage>
  <div class="gx-sk2__bar">
    <span class="gx-sk2__brand">NIGHT LAYER</span>
    <span class="gx-sk2__read" data-read>TEAR 0%</span>
    <button class="gx-sk2__repair" type="button" data-repair>Repair</button>
  </div>
  <div class="gx-sk2__frame" data-frame>
    <canvas class="gx-sk2__canvas" data-canvas></canvas>
    <p class="gx-sk2__hint" aria-hidden="true">pull down</p>
  </div>
</div>
`;

const css = `
.gx-sk2{position:relative;width:100%;height:100%;overflow:hidden;background:#07090E;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sk2 *,.gx-sk2 *::before,.gx-sk2 *::after{box-sizing:border-box}
.gx-sk2__stage{position:absolute;inset:0;display:flex;flex-direction:column}
.gx-sk2__bar{display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid rgba(226,238,250,.1)}
.gx-sk2__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.2em;color:#8593A3}
.gx-sk2__read{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:#9E8CFF}
.gx-sk2__repair{appearance:none;border:1px solid rgba(226,238,250,.18);background:transparent;color:#B6C2CF;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;text-transform:uppercase;
  padding:4px 8px;border-radius:2px;cursor:pointer}
.gx-sk2__repair:hover{border-color:rgba(53,224,208,.6);color:#8FF3E9}
.gx-sk2__frame{position:relative;flex:1;min-height:0;cursor:grab;touch-action:none;overflow:hidden}
.gx-sk2__frame:active{cursor:grabbing}
.gx-sk2__canvas{display:block;width:100%;height:100%}
.gx-sk2__hint{position:absolute;left:50%;bottom:9px;transform:translateX(-50%);margin:0;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.18em;text-transform:uppercase;
  color:rgba(233,239,246,.3);pointer-events:none}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col overflow-hidden bg-[#07090E] text-[#E9EFF6]" data-stage>
  <div class="flex items-center gap-2.5 border-b border-[rgba(226,238,250,0.1)] px-3.5 py-2.5">
    <span class="font-mono text-[8.5px] tracking-[0.2em] text-[#8593A3]">NIGHT LAYER</span>
    <span class="ml-auto font-mono text-[8px] tracking-[0.1em] text-[#9E8CFF]" data-read>TEAR 0%</span>
    <button class="rounded-sm border border-[rgba(226,238,250,0.18)] px-2 py-1 font-mono text-[7.5px] uppercase tracking-[0.1em] text-[#B6C2CF] hover:border-[rgba(53,224,208,0.6)]" type="button" data-repair>Repair</button>
  </div>
  <div class="relative min-h-0 flex-1 cursor-grab overflow-hidden" data-frame>
    <canvas class="block h-full w-full" data-canvas></canvas>
    <p class="pointer-events-none absolute bottom-2 left-1/2 m-0 -translate-x-1/2 font-mono text-[7px] uppercase tracking-[0.18em] text-[rgba(233,239,246,0.3)]" aria-hidden="true">pull down</p>
  </div>
</div>
`;

const twCss = `
div[data-gx="sky-tear"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const frame = root.querySelector('[data-frame]');
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const signal = ac.signal;

  const POINTS = 44;
  const offsets = new Array(POINTS).fill(0);
  for (let i = 0; i < POINTS; i += 1) {
    offsets[i] = 0.05 + Math.abs(Math.sin(i * 0.55)) * 0.05 + (i % 7 === 0 ? 0.03 : 0);
  }
  let W = 0;
  let H = 0;
  let dpr = 1;
  let raf = 0;
  let alive = true;
  let tick = 0;
  let lastDraw = 0;
  let dragging = false;
  let repair = false;

  const stars = [];
  for (let i = 0; i < 90; i += 1) {
    stars.push({ x: Math.random(), y: Math.random(), r: Math.random() * 1.3 + 0.4, p: Math.random() * 6.28 });
  }

  function size() {
    const rect = frame.getBoundingClientRect();
    W = Math.max(1, Math.round(rect.width));
    H = Math.max(1, Math.round(rect.height));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function cosmic() {
    const g = ctx.createLinearGradient(0, 0, W * 0.6, H);
    g.addColorStop(0, '#120A2A');
    g.addColorStop(0.55, '#1A0F3A');
    g.addColorStop(1, '#071018');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    stars.forEach((star) => {
      const tw = 0.45 + 0.55 * Math.sin(tick * 0.024 + star.p);
      ctx.globalAlpha = 0.35 + tw * 0.5;
      ctx.fillStyle = '#DCE8FF';
      ctx.beginPath();
      ctx.arc(star.x * W, star.y * H, star.r, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.globalAlpha = 1;

    for (let band = 0; band < 2; band += 1) {
      ctx.beginPath();
      for (let x = 0; x <= W; x += 8) {
        const y = H * (0.3 + band * 0.22) + Math.sin(x * 0.014 + tick * 0.01 + band) * 16;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      const ag = ctx.createLinearGradient(0, H * 0.2, 0, H * 0.72);
      ag.addColorStop(0, 'rgba(53,224,208,0)');
      ag.addColorStop(0.5, band ? 'rgba(255,123,168,.30)' : 'rgba(53,224,208,.30)');
      ag.addColorStop(1, 'rgba(53,224,208,0)');
      ctx.strokeStyle = ag;
      ctx.lineWidth = band ? 10 : 16;
      ctx.stroke();
    }
  }

  function sky() {
    ctx.save();
    ctx.beginPath();
    ctx.moveTo(0, H);
    for (let i = 0; i < POINTS; i += 1) {
      const x = (i / (POINTS - 1)) * W;
      ctx.lineTo(x, offsets[i] * H);
    }
    ctx.lineTo(W, H);
    ctx.closePath();
    ctx.clip();

    const g = ctx.createLinearGradient(0, 0, W * 0.3, H);
    g.addColorStop(0, '#2C3F58');
    g.addColorStop(0.45, '#1C2C42');
    g.addColorStop(1, '#0F1B28');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);

    for (let i = 0; i < 7; i += 1) {
      const y = H * (0.18 + i * 0.11) + Math.sin(tick * 0.006 + i) * 4;
      const cg = ctx.createLinearGradient(0, y, W, y);
      cg.addColorStop(0, 'rgba(226,238,250,0)');
      cg.addColorStop(0.5, 'rgba(226,238,250,.09)');
      cg.addColorStop(1, 'rgba(226,238,250,0)');
      ctx.fillStyle = cg;
      ctx.fillRect(0, y, W, 7 + i);
    }

    for (let i = 0; i < 4; i += 1) {
      const cx = W * (0.16 + i * 0.24) + Math.sin(tick * 0.004 + i) * 9;
      const cy = H * (0.34 + i * 0.14);
      const r = 64 + i * 16;
      const pg = ctx.createRadialGradient(cx, cy, 0, cx, cy, r);
      pg.addColorStop(0, 'rgba(160,190,220,.17)');
      pg.addColorStop(1, 'rgba(160,190,220,0)');
      ctx.fillStyle = pg;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    const mx = W * 0.74;
    const my = H * 0.3;
    const mr = 13;
    const halo = ctx.createRadialGradient(mx, my, mr * 0.6, mx, my, mr * 4.2);
    halo.addColorStop(0, 'rgba(226,238,250,.3)');
    halo.addColorStop(1, 'rgba(226,238,250,0)');
    ctx.fillStyle = halo;
    ctx.beginPath();
    ctx.arc(mx, my, mr * 4.2, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(232,242,252,.88)';
    ctx.beginPath();
    ctx.arc(mx, my, mr, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = 'rgba(186,202,220,.38)';
    ctx.beginPath();
    ctx.arc(mx - 4, my - 3, mr * 0.3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(mx + 5, my + 4, mr * 0.2, 0, Math.PI * 2);
    ctx.fill();

    const hg = ctx.createLinearGradient(0, H * 0.72, 0, H);
    hg.addColorStop(0, 'rgba(53,224,208,0)');
    hg.addColorStop(1, 'rgba(53,224,208,.2)');
    ctx.fillStyle = hg;
    ctx.fillRect(0, H * 0.72, W, H * 0.28);
    ctx.restore();
  }

  function rim() {
    ctx.save();
    ctx.beginPath();
    for (let i = 0; i < POINTS; i += 1) {
      const x = (i / (POINTS - 1)) * W;
      const y = offsets[i] * H;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.strokeStyle = 'rgba(226,238,250,.7)';
    ctx.lineWidth = 1;
    ctx.stroke();
    ctx.strokeStyle = 'rgba(158,140,255,.28)';
    ctx.lineWidth = 6;
    ctx.stroke();
    ctx.restore();
  }

  function draw() {
    if (!alive) return;
    const now = performance.now();
    if (now - lastDraw < 28) { raf = window.requestAnimationFrame(draw); return; }
    lastDraw = now;
    tick += 1;

    if (repair) {
      let settled = true;
      for (let i = 0; i < POINTS; i += 1) {
        offsets[i] *= 0.86;
        if (offsets[i] < 0.004) offsets[i] = 0;
        else settled = false;
      }
      if (settled) repair = false;
    }

    const avg = offsets.reduce((sum, v) => sum + v, 0) / POINTS;
    const pct = Math.round(avg * 100);

    cosmic();
    sky();
    if (avg > 0.004) rim();

    read.textContent = 'TEAR ' + pct + '%';
    stage.dataset.reveal = String(pct);
    raf = window.requestAnimationFrame(draw);
  }

  function applyAt(event) {
    const rect = frame.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    const center = (x / rect.width) * (POINTS - 1);
    for (let i = 0; i < POINTS; i += 1) {
      const d = Math.abs(i - center);
      const fall = Math.max(0, 1 - d / 12);
      const pull = y * Math.sqrt(fall);
      if (pull > offsets[i]) offsets[i] = pull;
    }
  }

  frame.addEventListener('pointerdown', (event) => {
    dragging = true;
    repair = false;
    applyAt(event);
  }, { signal });

  frame.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    applyAt(event);
  }, { signal });

  document.addEventListener('pointerup', () => { dragging = false; }, { signal });

  root.querySelector('[data-repair]').addEventListener('click', () => {
    repair = true;
    read.textContent = 'REPAIRING';
  }, { signal });

  const observer = new ResizeObserver(size);
  observer.observe(frame);
  size();
  draw();

  return () => {
    alive = false;
    ac.abort();
    observer.disconnect();
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-sk2',
  componentName: 'SkyTear'
});

export const mount = component.mount;
export const code = component.code;
export default component;
