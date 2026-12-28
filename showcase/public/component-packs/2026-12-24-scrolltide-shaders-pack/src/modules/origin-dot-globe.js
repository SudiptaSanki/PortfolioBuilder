import { define } from '../_kit.js';

/* 24 — Origin dot globe
   A minimal rotating dot-matrix globe: 520 fibonacci-sphere dots drawn
   orthographically with depth-based size and alpha, four clickable city
   pins on little amber masts, and drag-to-spin with inertia. Select a
   city by clicking its pin on the globe or its pill button beneath. */

export const meta = {
  slug: 'origin-dot-globe',
  name: 'Origin dot globe',
  group: 'Surface & Signature Controls',
  blurb: 'A minimal rotating canvas dot-matrix globe built from 520 depth-shaded dots. Four amber city pins stand on short masts — click a pin on the globe or its pill below to set your origin; drag the globe to spin it with inertia and release. The selected city keeps a pulsing ring and its coordinates read out live.',
  hint: 'drag the globe to spin it · click a pin or a city pill to set your origin'
};

const html = `
<div class="fx-odg__inner" data-root>
  <div class="fx-odg__halo" aria-hidden="true"></div>

  <div class="fx-odg__hud">
    <span class="fx-odg__tag"><i aria-hidden="true"></i>ORIGIN · DOT GLOBE</span>
    <span class="fx-odg__read" data-read>ROT 000° · ORIGIN LISBON · 4 PINS</span>
  </div>

  <div class="fx-odg__center">
    <div class="fx-odg__stage">
      <canvas class="fx-odg__canvas" data-canvas aria-label="Rotating dot-matrix globe with clickable city pins"></canvas>
    </div>
    <p class="fx-odg__origin" data-origin>ORIGIN · LISBON — 38.7°N 9.1°W</p>
    <div class="fx-odg__pills" role="group" aria-label="Origin cities">
      <button class="fx-odg__pill" type="button" data-city="0" aria-pressed="true">LIS</button>
      <button class="fx-odg__pill" type="button" data-city="1" aria-pressed="false">TYO</button>
      <button class="fx-odg__pill" type="button" data-city="2" aria-pressed="false">NYC</button>
      <button class="fx-odg__pill" type="button" data-city="3" aria-pressed="false">CPT</button>
    </div>
  </div>

  <p class="fx-odg__hint">520 FIBONACCI DOTS · ORTHOGRAPHIC · DRAG TO SPIN · PIN HIT RADIUS 24 PX</p>
</div>
`;

const css = `
.fx-odg{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-odg,.fx-odg *,.fx-odg *::before,.fx-odg *::after{box-sizing:border-box}
.fx-odg__inner{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;background:radial-gradient(80% 70% at 50% 32%,#101C28 0%,#080B10 58%,#050608 100%)}
.fx-odg__halo{position:absolute;left:50%;top:44%;width:min(80%,360px);height:min(80%,360px);transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(closest-side,rgba(34,211,238,.16),rgba(34,211,238,.04) 54%,transparent 78%);pointer-events:none}
.fx-odg__hud{position:absolute;left:14px;right:14px;top:13px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-odg__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.34);background:rgba(8,9,12,.66);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-odg__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-odg__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-odg__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:10px;width:100%;padding:48px 14px 32px}
.fx-odg__stage{position:relative;width:min(100%,330px);aspect-ratio:1.28/1}
.fx-odg__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;cursor:grab;touch-action:none}
.fx-odg__canvas:active{cursor:grabbing}
.fx-odg__origin{margin:0;min-height:1.3em;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.14em;color:#F59E0B;text-transform:uppercase}
.fx-odg__pills{display:flex;gap:6px;flex-wrap:wrap;justify-content:center}
.fx-odg__pill{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:56px;padding:0 12px;border-radius:999px;border:1px solid rgba(244,244,241,.22);background:rgba(12,16,22,.84);color:#DDE3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;font-weight:700;letter-spacing:.12em;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-odg__pill:active{transform:scale(.95)}
.fx-odg__pill[aria-pressed="true"]{background:#F59E0B;border-color:transparent;color:#1A1002;box-shadow:0 8px 20px rgba(245,158,11,.26)}
.fx-odg__pill:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-odg__pill:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.6);background:rgba(18,32,42,.94);color:#F4F4F1}
  .fx-odg__pill[aria-pressed="true"]:hover{background:#FBBF24;color:#1A1002}
}
.fx-odg__hint{position:absolute;left:0;right:0;bottom:13px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.4px;letter-spacing:.12em;color:rgba(155,163,180,.6);pointer-events:none}
@container (max-width:440px){
  .fx-odg__hint,.fx-odg__read{display:none}
  .fx-odg__stage{width:min(100%,300px)}
}
@media (prefers-reduced-motion:reduce){
  .fx-odg__pill{transition:none !important}
}
`;

const twHtml = `
<div class="fx-odg__inner absolute inset-0 grid place-items-center overflow-hidden" data-root>
  <div class="fx-odg__halo pointer-events-none absolute left-1/2 top-[44%] size-[min(80%,360px)] -translate-x-1/2 -translate-y-1/2 rounded-full" aria-hidden="true"></div>

  <div class="fx-odg__hud pointer-events-none absolute inset-x-3.5 top-3 z-[6] flex items-center justify-between gap-2">
    <span class="fx-odg__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>ORIGIN · DOT GLOBE</span>
    <span class="fx-odg__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>ROT 000° · ORIGIN LISBON · 4 PINS</span>
  </div>

  <div class="fx-odg__center relative z-[3] flex w-full flex-col items-center gap-2.5">
    <div class="fx-odg__stage relative aspect-[1.28/1] w-[min(100%,330px)]">
      <canvas class="fx-odg__canvas absolute inset-0 block h-full w-full touch-none" data-canvas aria-label="Rotating dot-matrix globe with clickable city pins"></canvas>
    </div>
    <p class="fx-odg__origin m-0 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.14em]" data-origin>ORIGIN · LISBON — 38.7°N 9.1°W</p>
    <div class="fx-odg__pills flex flex-wrap justify-center gap-1.5" role="group" aria-label="Origin cities">
      <button class="fx-odg__pill inline-flex min-h-11 min-w-[56px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-3 font-bold" type="button" data-city="0" aria-pressed="true">LIS</button>
      <button class="fx-odg__pill inline-flex min-h-11 min-w-[56px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-3 font-bold" type="button" data-city="1" aria-pressed="false">TYO</button>
      <button class="fx-odg__pill inline-flex min-h-11 min-w-[56px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-3 font-bold" type="button" data-city="2" aria-pressed="false">NYC</button>
      <button class="fx-odg__pill inline-flex min-h-11 min-w-[56px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-3 font-bold" type="button" data-city="3" aria-pressed="false">CPT</button>
    </div>
  </div>

  <p class="fx-odg__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.4px] tracking-[0.12em]">520 FIBONACCI DOTS · ORTHOGRAPHIC · DRAG TO SPIN · PIN HIT RADIUS 24 PX</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const pills = Array.from(root.querySelectorAll('[data-city]'));
  const originEl = root.querySelector('[data-origin]');
  const readEl = root.querySelector('[data-read]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const CITIES = [
    { code: 'LIS', name: 'Lisbon', lat: 38.7, lon: -9.1, label: '38.7°N 9.1°W' },
    { code: 'TYO', name: 'Tokyo', lat: 35.7, lon: 139.7, label: '35.7°N 139.7°E' },
    { code: 'NYC', name: 'New York', lat: 40.7, lon: -74.0, label: '40.7°N 74.0°W' },
    { code: 'CPT', name: 'Cape Town', lat: -33.9, lon: 18.4, label: '33.9°S 18.4°E' }
  ];

  /* 520 fibonacci sphere dots */
  const DOTS = [];
  (function () {
    const N = 520;
    const gold = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < N; i += 1) {
      const y = 1 - (i / (N - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const th = gold * i;
      DOTS.push({ x: Math.cos(th) * r, y: y, z: Math.sin(th) * r, big: i % 9 === 0 });
    }
  })();

  function toVec(lat, lon) {
    const la = lat * Math.PI / 180, lo = lon * Math.PI / 180;
    return { x: Math.cos(la) * Math.sin(lo), y: Math.sin(la), z: Math.cos(la) * Math.cos(lo) };
  }
  CITIES.forEach(function (c) { c.vec = toVec(c.lat, c.lon); });

  let W = 1, H = 1, dpr = 1;
  let rot = 0.4, tilt = -0.34, spinV = 0;
  let selected = 0, visible = true, paused = false;
  let dragging = false, dragX = 0, dragY = 0, dragStartRot = 0, dragStartTilt = 0, moved = 0, downTime = 0;
  let clock = 1.2, raf = 0, last = 0, alive = true, acc = 0, lastPaint = 0;
  let pinHits = [];

  function measure() {
    const r = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(80, r.width);
    H = Math.max(80, r.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function project(v, R, cx, cy) {
    const ca = Math.cos(rot), sa = Math.sin(rot);
    const x1 = v.x * ca + v.z * sa;
    const z1 = -v.x * sa + v.z * ca;
    const ct = Math.cos(tilt), st = Math.sin(tilt);
    const y2 = v.y * ct - z1 * st;
    const z2 = v.y * st + z1 * ct;
    return { x: cx + x1 * R, y: cy - y2 * R, z: z2 };
  }

  function draw() {
    ctx.clearRect(0, 0, W, H);
    const R = Math.min(W, H) * 0.4;
    const cx = W / 2, cy = H / 2 + 4;

    /* limb ring */
    ctx.strokeStyle = 'rgba(244,244,241,.14)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(cx, cy, R + 8, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([2, 6]);
    ctx.strokeStyle = 'rgba(34,211,238,.24)';
    ctx.beginPath();
    ctx.arc(cx, cy, R + 15, 0, Math.PI * 2);
    ctx.stroke();
    ctx.setLineDash([]);

    /* globe dots */
    for (let i = 0; i < DOTS.length; i += 1) {
      const d = DOTS[i];
      const p = project(d, R, cx, cy);
      if (p.z < -0.06) continue;
      const depth = (p.z + 1) / 2;
      const r = (d.big ? 1.5 : 0.9) + depth * 1.1 + (d.big ? depth * 0.4 : 0);
      const a = 0.1 + depth * 0.78;
      ctx.fillStyle = d.big ? 'rgba(165,243,252,' + (a * 0.95).toFixed(3) + ')' : 'rgba(244,244,241,' + a.toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(p.x, p.y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    /* city pins */
    pinHits = [];
    const order = CITIES.map(function (c, i) { return { c: c, i: i, p: project(c.vec, R, cx, cy) }; })
      .sort(function (a, b) { return a.p.z - b.p.z; });

    order.forEach(function (item) {
      if (item.p.z < 0.02) return;
      const isSel = item.i === selected;
      const depth = (item.p.z + 1) / 2;
      const baseX = item.p.x, baseY = item.p.y;
      const mast = 16 + depth * 10;
      const headX = baseX + 8 * depth, headY = baseY - mast;

      ctx.strokeStyle = isSel ? 'rgba(245,158,11,.92)' : 'rgba(244,244,241,.5)';
      ctx.lineWidth = isSel ? 1.6 : 1;
      ctx.beginPath();
      ctx.moveTo(baseX, baseY);
      ctx.lineTo(headX, headY);
      ctx.stroke();

      ctx.fillStyle = isSel ? '#FDE68A' : '#F59E0B';
      ctx.beginPath();
      ctx.arc(baseX, baseY, isSel ? 3.2 : 2.2, 0, Math.PI * 2);
      ctx.fill();

      if (isSel) {
        const pulse = (clock * 0.9) % 1;
        ctx.strokeStyle = 'rgba(245,158,11,' + (0.75 * (1 - pulse)).toFixed(3) + ')';
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(headX, headY, 7 + pulse * 14, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = isSel ? '#FFF3D0' : '#F59E0B';
      ctx.beginPath();
      ctx.arc(headX, headY, isSel ? 5.4 : 3.8, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(8,9,12,.8)';
      ctx.lineWidth = 1.2;
      ctx.stroke();

      /* city label */
      ctx.font = '700 8px "Commit Mono", ui-monospace, monospace';
      ctx.textAlign = headX > cx ? 'right' : 'left';
      ctx.textBaseline = 'middle';
      ctx.fillStyle = isSel ? '#FFF3D0' : 'rgba(244,244,241,.72)';
      const lx = headX + (headX > cx ? -10 : 10);
      ctx.fillText(item.c.code, lx, headY - 2);

      pinHits.push({ index: item.i, x: headX, y: headY, front: true });
    });
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';

    readEl.textContent = 'ROT ' + String(Math.round((((rot * 180 / Math.PI) % 360) + 360) % 360)).padStart(3, '0') + '° · ORIGIN ' + CITIES[selected].name.toUpperCase() + ' · 4 PINS';
  }

  function paintOrigin() {
    originEl.textContent = 'ORIGIN · ' + CITIES[selected].name.toUpperCase() + ' — ' + CITIES[selected].label;
    pills.forEach(function (p, i) { p.setAttribute('aria-pressed', i === selected ? 'true' : 'false'); });
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    if (!dragging) {
      rot += (0.32 + spinV) * dt;
      spinV *= Math.pow(0.05, dt);
      if (Math.abs(spinV) < 0.02) spinV = 0;
    }
    acc += dt;
    if (acc > 0.033) { acc = 0; draw(); }
    if (clock - lastPaint > 0.3) { lastPaint = clock; }
    if (visible && !paused) raf = window.requestAnimationFrame(loop);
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

  function onDown(e) {
    dragging = true;
    moved = 0;
    downTime = performance.now();
    dragX = e.clientX; dragY = e.clientY;
    dragStartRot = rot; dragStartTilt = tilt;
    try { canvas.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  }
  function onMove(e) {
    if (!dragging) return;
    const dx = e.clientX - dragX, dy = e.clientY - dragY;
    moved = Math.max(moved, Math.hypot(dx, dy));
    rot = dragStartRot + dx * 0.0085;
    tilt = Math.max(-1.05, Math.min(1.05, dragStartTilt + dy * 0.006));
    if (reduce) draw();
  }
  function onUp(e) {
    if (!dragging) return;
    dragging = false;
    try { canvas.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    const dx = e.clientX - dragX;
    if (moved < 6 && performance.now() - downTime < 500) {
      /* treat as a click: hit-test pins */
      const r = canvas.getBoundingClientRect();
      const px = e.clientX - r.left, py = e.clientY - r.top;
      let best = -1, bestD = 26;
      pinHits.forEach(function (hit) {
        const d = Math.hypot(hit.x - px, hit.y - py);
        if (d < bestD) { bestD = d; best = hit.index; }
      });
      if (best >= 0) selectCity(best);
    } else {
      spinV = Math.max(-3.2, Math.min(3.2, dx * 0.02));
    }
  }

  function selectCity(i) {
    selected = Math.max(0, Math.min(CITIES.length - 1, i));
    paintOrigin();
    draw();
  }

  pills.forEach(function (pill, i) {
    pill.addEventListener('click', function () { selectCity(i); });
  });

  canvas.addEventListener('pointerdown', onDown);
  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('pointerup', onUp);
  canvas.addEventListener('pointercancel', onUp);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(canvas); }
  else window.addEventListener('resize', measure);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  measure();
  paintOrigin();
  draw();
  if (!reduce) start();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    canvas.removeEventListener('pointerdown', onDown);
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('pointerup', onUp);
    canvas.removeEventListener('pointercancel', onUp);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-odg',
  componentName: 'OriginDotGlobe'
});

export const mount = component.mount;
export const code = component.code;
export default component;
