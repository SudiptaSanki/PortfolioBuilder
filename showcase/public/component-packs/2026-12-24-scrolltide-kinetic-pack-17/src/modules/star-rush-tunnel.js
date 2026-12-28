import { define } from '../_kit.js';

/* 10 — Star rush tunnel
   330 stars fly down a hexagonal tunnel toward the camera. Each star is
   projected from its 3D position and drawn as a streak from its previous
   depth to its new one, so Warp stretches the streaks while Cruise keeps
   them short. Six aperture rings rush outward; pointer movement steers the
   vanishing point. */

export const meta = {
  slug: 'star-rush-tunnel',
  name: 'Star rush tunnel',
  group: 'Paper, Pixel & Depth Surfaces',
  blurb: 'A warp-speed radial star-streak tunnel built from 330 depth-projected stars and six rushing hexagonal aperture rings. Every star draws a streak between its previous and current depth, so Warp stretches the streaks and heats them lime while Cruise keeps them cool violet. Pointer movement steers the vanishing point; Tunnel rings can be toggled off for pure starfield.',
  hint: 'move the pointer to steer the vanishing point · toggle Cruise / Warp · pause'
};

const html = `
<div class="fx-srt__inner" data-root>
  <canvas class="fx-srt__canvas" data-canvas aria-label="Warp-speed radial star-streak tunnel with hexagonal aperture rings"></canvas>
  <div class="fx-srt__flare" aria-hidden="true"></div>

  <div class="fx-srt__hud">
    <span class="fx-srt__tag"><i aria-hidden="true"></i>STAR RUSH · TUNNEL</span>
    <span class="fx-srt__read" data-read>330 STARS · CRUISE · Z 0.00</span>
  </div>

  <div class="fx-srt__controls" role="group" aria-label="Tunnel controls">
    <button class="fx-srt__btn" type="button" data-warp aria-pressed="false">Warp speed</button>
    <button class="fx-srt__btn" type="button" data-rings aria-pressed="false">Rings off</button>
    <button class="fx-srt__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-srt__hint">Z-PROJECTED STREAKS · 6 APERTURE RINGS · POINTER STEERS THE VANISHING POINT</p>
</div>
`;

const css = `
.fx-srt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-srt,.fx-srt *,.fx-srt *::before,.fx-srt *::after{box-sizing:border-box}
.fx-srt__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(80% 80% at 50% 50%,#14112B 0%,#08090C 55%,#04050A 100%)}
.fx-srt__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-srt__flare{position:absolute;inset:0;pointer-events:none;background:radial-gradient(38% 38% at 50% 50%,rgba(196,181,253,.14),transparent 70%),radial-gradient(112% 100% at 50% 46%,transparent 52%,rgba(4,5,9,.74) 100%)}
.fx-srt__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-srt__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-srt__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-srt__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-srt__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;flex-wrap:wrap;gap:8px}
.fx-srt__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.72);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-srt__btn:active{transform:scale(.95)}
.fx-srt__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24;box-shadow:0 8px 22px rgba(167,139,250,.26)}
.fx-srt__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-srt__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(24,22,38,.88);color:#F4F4F1}
  .fx-srt__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-srt__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-srt__hint,.fx-srt__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-srt__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-srt__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-srt__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Warp-speed radial star-streak tunnel with hexagonal aperture rings"></canvas>
  <div class="fx-srt__flare pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-srt__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-srt__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>STAR RUSH · TUNNEL</span>
    <span class="fx-srt__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>330 STARS · CRUISE · Z 0.00</span>
  </div>

  <div class="fx-srt__controls absolute bottom-3.5 left-3.5 z-[5] flex flex-wrap gap-2" role="group" aria-label="Tunnel controls">
    <button class="fx-srt__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-warp aria-pressed="false">Warp speed</button>
    <button class="fx-srt__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-rings aria-pressed="false">Rings off</button>
    <button class="fx-srt__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-srt__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">Z-PROJECTED STREAKS · 6 APERTURE RINGS · POINTER STEERS THE VANISHING POINT</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const warpBtn = root.querySelector('[data-warp]');
  const ringsBtn = root.querySelector('[data-rings]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const COUNT = 330;
  let stars = [];
  let W = 1, H = 1, dpr = 1;
  let warp = false, ringsOn = true, paused = false, visible = true;
  let steer = { x: 0, y: 0 }, steerTarget = { x: 0, y: 0 };
  let clock = 0.8, raf = 0, last = 0, alive = true;
  let ringPhase = 0, nearestZ = 1;

  function seed() {
    const list = [];
    for (let i = 0; i < COUNT; i += 1) {
      const a = i * 2.39996 + (i % 7) * 0.13;
      const r = 0.16 + (((i * 37) % 100) / 100) * 0.95;
      list.push({
        x: Math.cos(a) * r,
        y: Math.sin(a) * r,
        z: 0.06 + (((i * 53 + 11) % 1000) / 1000) * 0.94,
        z0: 0.06,
        hue: i % 5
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
    if (!stars.length) { stars = seed(); stars.forEach(function (s) { s.z0 = s.z; }); }
    draw(clock, 0);
  }

  function draw(t, dt) {
    ctx.clearRect(0, 0, W, H);
    const bg = ctx.createRadialGradient(W * 0.5, H * 0.5, 0, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
    bg.addColorStop(0, '#161130');
    bg.addColorStop(0.42, '#0A0916');
    bg.addColorStop(1, '#04050A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    const cx = W * 0.5 + steer.x * W * 0.2;
    const cy = H * 0.5 + steer.y * H * 0.2;
    const base = Math.min(W, H) * 0.68;
    const speed = warp ? 1.5 : 0.5;

    nearestZ = 1;
    ctx.lineCap = 'round';

    /* central glow of the tunnel mouth (behind the stars) */
    const mouth = ctx.createRadialGradient(cx, cy, 0, cx, cy, base * 0.22);
    mouth.addColorStop(0, warp ? 'rgba(236,252,203,.6)' : 'rgba(196,181,253,.46)');
    mouth.addColorStop(0.5, 'rgba(167,139,250,.12)');
    mouth.addColorStop(1, 'rgba(167,139,250,0)');
    ctx.fillStyle = mouth;
    ctx.fillRect(cx - base * 0.26, cy - base * 0.26, base * 0.52, base * 0.52);

    /* hexagonal aperture rings rushing out */
    if (ringsOn) {
      ringPhase = (ringPhase + dt * speed * 0.9) % 1;
      for (let k = 0; k < 6; k += 1) {
        const zz = ((k / 6 + ringPhase) % 1);
        const z = 1.06 - zz;
        if (z <= 0.04) continue;
        const rad = (base * 0.62) / Math.max(0.04, z);
        const a = Math.max(0, Math.min(1, (zz * 2.4))) * Math.max(0, 1 - zz * 0.7);
        ctx.strokeStyle = k % 2 === 0 ? 'rgba(167,139,250,' + (a * 0.72).toFixed(3) + ')' : 'rgba(163,230,53,' + (a * 0.58).toFixed(3) + ')';
        ctx.lineWidth = Math.max(0.9, 3.2 - zz * 2.2);
        ctx.beginPath();
        for (let v = 0; v <= 6; v += 1) {
          const va = (v / 6) * Math.PI * 2 + t * 0.22 + k * 0.4;
          const vx = cx + Math.cos(va) * rad;
          const vy = cy + Math.sin(va) * rad;
          if (v === 0) ctx.moveTo(vx, vy); else ctx.lineTo(vx, vy);
        }
        ctx.stroke();
      }
    }

    /* stars */
    for (let i = 0; i < stars.length; i += 1) {
      const s = stars[i];
      if (dt > 0) {
        s.z0 = s.z;
        s.z -= speed * dt * (0.55 + (s.hue % 3) * 0.22);
        if (s.z <= 0.045) {
          const a = Math.random() * Math.PI * 2;
          const r = 0.12 + Math.random() * 0.95;
          s.x = Math.cos(a) * r;
          s.y = Math.sin(a) * r;
          s.z = 1.0 + Math.random() * 0.12;
          s.z0 = s.z;
        }
      }
      if (s.z < nearestZ) nearestZ = s.z;
      const tail = warp ? 0.16 : 0.052;
      const zA = Math.max(0.035, s.z + tail);
      const zB = Math.max(0.035, s.z);
      if (zA > 1.25 && zB > 1.25) continue;
      const p0 = base / zA;
      const p1 = base / zB;
      const x0 = cx + s.x * p0;
      const y0 = cy + s.y * p0;
      const x1 = cx + s.x * p1;
      const y1 = cy + s.y * p1;
      const depthFade = Math.max(0, Math.min(1, (1.08 - zB) * 1.8));
      if (depthFade <= 0.01) continue;
      const hot = zB < 0.32 || warp;
      const alpha = Math.min(1, (0.42 + (1 - zB) * 0.75) * depthFade);
      if (s.hue === 0 || (hot && s.hue < 3)) {
        ctx.strokeStyle = 'rgba(236,252,203,' + (alpha * 0.85).toFixed(3) + ')';
      } else if (s.hue === 1) {
        ctx.strokeStyle = 'rgba(196,181,253,' + alpha.toFixed(3) + ')';
      } else {
        ctx.strokeStyle = 'rgba(167,139,250,' + (alpha * 0.82).toFixed(3) + ')';
      }
      ctx.lineWidth = Math.max(0.9, (1.2 - zB) * (warp ? 3.4 : 2.7));
      ctx.beginPath();
      ctx.moveTo(x0, y0);
      ctx.lineTo(x1, y1);
      ctx.stroke();
    }

  }

  function paintRead() {
    readEl.textContent = COUNT + ' STARS · ' + (warp ? 'WARP' : 'CRUISE') + ' · Z ' + nearestZ.toFixed(2);
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    steer.x += (steerTarget.x - steer.x) * Math.min(1, dt * 5);
    steer.y += (steerTarget.y - steer.y) * Math.min(1, dt * 5);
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
    steerTarget = {
      x: Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2)),
      y: Math.max(-1, Math.min(1, ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2))
    };
    if (reduce) { steer.x = steerTarget.x; steer.y = steerTarget.y; draw(clock, 0); paintRead(); } else start();
  }
  function onLeave() { steerTarget = { x: 0, y: 0 }; }
  function onWarp() {
    warp = !warp;
    warpBtn.setAttribute('aria-pressed', warp ? 'true' : 'false');
    warpBtn.textContent = warp ? 'Cruise speed' : 'Warp speed';
    draw(clock, 0);
    paintRead();
  }
  function onRings() {
    ringsOn = !ringsOn;
    ringsBtn.setAttribute('aria-pressed', ringsOn ? 'false' : 'true');
    ringsBtn.textContent = ringsOn ? 'Rings off' : 'Rings on';
    draw(clock, 0);
    paintRead();
  }
  function onPause() {
    paused = !paused;
    pauseBtn.setAttribute('aria-pressed', paused ? 'true' : 'false');
    pauseBtn.textContent = paused ? 'Resume' : 'Pause';
    if (paused) stop(); else start();
  }

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);
  warpBtn.addEventListener('click', onWarp);
  ringsBtn.addEventListener('click', onRings);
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
    warpBtn.removeEventListener('click', onWarp);
    ringsBtn.removeEventListener('click', onRings);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-srt',
  componentName: 'StarRushTunnel'
});

export const mount = component.mount;
export const code = component.code;
export default component;
