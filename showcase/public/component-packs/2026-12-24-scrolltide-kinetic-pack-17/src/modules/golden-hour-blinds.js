import { define } from '../_kit.js';

/* 04 — Golden hour blinds
   Diagonal Venetian-blind sunlight slats slide across a stucco wall.
   The wall texture is baked once per resize (plaster noise + trowel arcs);
   the slats are a single multi-stop linear gradient rotated to the sun
   angle, with soft penumbra, warm additive light bands and drifting dust. */

export const meta = {
  slug: 'golden-hour-blinds',
  name: 'Golden hour blinds',
  group: 'Liquid, Optics & Kinetic Shaders',
  blurb: 'Warm diagonal Venetian-blind sunlight slats sliding across a textured stucco wall. The wall is baked once per resize with plaster speckle and trowel arcs, then swept by a multi-stop shadow gradient and additive golden light bands with drifting dust motes. Pointer movement shifts the slats and leans their angle; Angle cycles three sun heights and Dusk warms the light to rose.',
  hint: 'move the pointer to tilt the slats · cycle the sun angle · switch golden to dusk'
};

const html = `
<div class="fx-ghb__inner" data-root>
  <canvas class="fx-ghb__canvas" data-canvas aria-label="Diagonal Venetian blind sunlight slats moving across a textured wall"></canvas>
  <div class="fx-ghb__frame" aria-hidden="true"></div>

  <div class="fx-ghb__hud">
    <span class="fx-ghb__tag"><i aria-hidden="true"></i>GOLDEN HOUR · BLINDS</span>
    <span class="fx-ghb__read" data-read>9 SLATS · 32° · GOLDEN</span>
  </div>

  <div class="fx-ghb__controls" role="group" aria-label="Blinds controls">
    <button class="fx-ghb__btn" type="button" data-angle>Angle · 18°</button>
    <button class="fx-ghb__btn" type="button" data-tone aria-pressed="false">Dusk light</button>
    <button class="fx-ghb__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-ghb__hint">SHADOW + WARM ADDITIVE GRADIENT · BAKED STUCCO TEXTURE · DUST IN THE LIGHT</p>
</div>
`;

const css = `
.fx-ghb{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-ghb,.fx-ghb *,.fx-ghb *::before,.fx-ghb *::after{box-sizing:border-box}
.fx-ghb__inner{position:absolute;inset:0;overflow:hidden;background:#1A120C}
.fx-ghb__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-ghb__frame{position:absolute;inset:0;pointer-events:none;background:radial-gradient(112% 100% at 50% 46%,transparent 52%,rgba(20,10,8,.62) 100%),linear-gradient(180deg,rgba(20,10,8,.34),transparent 18%,transparent 78%,rgba(20,10,8,.5))}
.fx-ghb__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-ghb__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(255,214,140,.44);background:rgba(26,16,10,.62);color:#FFD58A;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-ghb__tag i{width:5px;height:5px;border-radius:50%;background:#FFD58A;box-shadow:0 0 9px #FFD58A}
.fx-ghb__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#F3DFC0;opacity:.82;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-ghb__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;flex-wrap:wrap;gap:8px}
.fx-ghb__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(255,236,210,.34);background:rgba(30,20,14,.74);color:#FBEFD9;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-ghb__btn:active{transform:scale(.95)}
.fx-ghb__btn[aria-pressed="true"]{background:#FFD58A;border-color:transparent;color:#2A1706;box-shadow:0 8px 22px rgba(255,213,138,.28)}
.fx-ghb__btn:focus-visible{outline:2px solid #FFE9C2;outline-offset:3px}
@media (hover:hover){
  .fx-ghb__btn:hover{transform:translateY(-2px);border-color:rgba(255,214,140,.72);background:rgba(56,36,20,.9);color:#FFF6E6}
  .fx-ghb__btn[aria-pressed="true"]:hover{background:#FFE4AE;color:#2A1706}
}
.fx-ghb__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(255,236,210,.62);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-ghb__hint,.fx-ghb__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-ghb__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-ghb__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-ghb__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Diagonal Venetian blind sunlight slats moving across a textured wall"></canvas>
  <div class="fx-ghb__frame pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-ghb__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-ghb__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>GOLDEN HOUR · BLINDS</span>
    <span class="fx-ghb__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>9 SLATS · 32° · GOLDEN</span>
  </div>

  <div class="fx-ghb__controls absolute bottom-3.5 left-3.5 z-[5] flex flex-wrap gap-2" role="group" aria-label="Blinds controls">
    <button class="fx-ghb__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-angle>Angle · 18°</button>
    <button class="fx-ghb__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-tone aria-pressed="false">Dusk light</button>
    <button class="fx-ghb__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-ghb__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">SHADOW + WARM ADDITIVE GRADIENT · BAKED STUCCO TEXTURE · DUST IN THE LIGHT</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const angleBtn = root.querySelector('[data-angle]');
  const toneBtn = root.querySelector('[data-tone]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const wall = document.createElement('canvas');
  const wctx = wall.getContext('2d');

  const ANGLES = [32, 18, 44];
  const MOODS = {
    golden: { light: [255, 214, 140], shadow: 'rgba(42, 22, 28,', wallA: '#E2C391', wallB: '#B98A5A', wallC: '#EAD3AC', dust: 'rgba(255,240,205,' },
    dusk: { light: [255, 150, 120], shadow: 'rgba(40, 14, 48,', wallA: '#C9A394', wallB: '#8E6072', wallC: '#DDBBA6', dust: 'rgba(255,214,196,' }
  };

  let W = 1, H = 1, dpr = 1;
  let angleIdx = 0;
  let dusk = false, paused = false, visible = true;
  let shift = 0, shiftTarget = 0, lean = 0, leanTarget = 0;
  let clock = 1.3, raf = 0, last = 0, alive = true;
  let periods = 9;

  function paintWall() {
    wall.width = Math.round(W * dpr);
    wall.height = Math.round(H * dpr);
    wctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const base = wctx.createLinearGradient(0, 0, W, H);
    base.addColorStop(0, '#E2C391');
    base.addColorStop(0.55, '#CFA878');
    base.addColorStop(1, '#B5895A');
    wctx.fillStyle = base;
    wctx.fillRect(0, 0, W, H);

    /* trowel arcs */
    wctx.lineCap = 'round';
    for (let i = 0; i < 46; i += 1) {
      const cx = ((i * 757 + 91) % 1000) / 1000 * W;
      const cy = ((i * 419 + 37) % 1000) / 1000 * H;
      const r = 24 + (i % 5) * 22;
      wctx.beginPath();
      wctx.arc(cx, cy, r, (i % 7) * 0.3, (i % 7) * 0.3 + 1.1 + (i % 3) * 0.3);
      wctx.strokeStyle = i % 2 ? 'rgba(255,240,214,.13)' : 'rgba(96,62,34,.10)';
      wctx.lineWidth = 2 + (i % 3) * 2.5;
      wctx.stroke();
    }
    /* plaster speckle */
    for (let s = 0; s < 1500; s += 1) {
      const sx = ((s * 733 + 17) % 1000) / 1000 * W;
      const sy = ((s * 389 + 53) % 1000) / 1000 * H;
      const a = 0.03 + ((s % 7) / 7) * 0.08;
      wctx.fillStyle = s % 3 === 0 ? 'rgba(255,246,226,' + a.toFixed(3) + ')' : 'rgba(74,46,24,' + a.toFixed(3) + ')';
      wctx.fillRect(sx, sy, 1 + (s % 2), 1 + (s % 2));
    }
    /* two soft vertical window-frame shadows */
    const m1 = wctx.createLinearGradient(W * 0.14, 0, W * 0.24, 0);
    m1.addColorStop(0, 'rgba(40,22,28,0)');
    m1.addColorStop(0.5, 'rgba(40,22,28,.42)');
    m1.addColorStop(1, 'rgba(40,22,28,0)');
    wctx.fillStyle = m1;
    wctx.fillRect(W * 0.14, 0, W * 0.1, H);
  }

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    periods = Math.max(5, Math.round(Math.min(W, H) / 46));
    paintWall();
    draw(clock);
  }

  function draw(t) {
    const M = dusk ? MOODS.dusk : MOODS.golden;
    ctx.clearRect(0, 0, W, H);
    ctx.drawImage(wall, 0, 0, W, H);

    const ang = (ANGLES[angleIdx] * Math.PI) / 180 + lean * 0.12;
    const D = Math.hypot(W, H);
    const P = D / (periods * 0.92);
    const phase = ((t * 26 + shift * P) % P + P) % P;

    ctx.save();
    ctx.translate(W / 2, H / 2);
    ctx.rotate(ang);
    const x0 = -D * 0.62;
    const x1 = D * 0.62;

    /* shadow gradient: deep umber bands with soft penumbra */
    const sh = ctx.createLinearGradient(x0, 0, x1, 0);
    const n = Math.ceil((x1 - x0) / P) + 1;
    for (let i = 0; i < n; i += 1) {
      const start = x0 + i * P - phase;
      const at = function (f) { return Math.max(0, Math.min(1, (start + P * f - x0) / (x1 - x0))); };
      sh.addColorStop(at(0), M.shadow + '0.56)');
      sh.addColorStop(at(0.2), M.shadow + '0.56)');
      sh.addColorStop(at(0.32), M.shadow + '0)');
      sh.addColorStop(at(0.58), M.shadow + '0)');
      sh.addColorStop(at(0.7), M.shadow + '0.56)');
      sh.addColorStop(at(1), M.shadow + '0.56)');
    }
    ctx.fillStyle = sh;
    ctx.fillRect(x0, -D * 0.62, x1 - x0, D * 1.24);

    /* warm additive light bands */
    ctx.globalCompositeOperation = 'lighter';
    const lt = ctx.createLinearGradient(x0, 0, x1, 0);
    const L = M.light;
    for (let i = 0; i < n; i += 1) {
      const start = x0 + i * P - phase;
      const at = function (f) { return Math.max(0, Math.min(1, (start + P * f - x0) / (x1 - x0))); };
      lt.addColorStop(at(0), 'rgba(' + L[0] + ',' + L[1] + ',' + L[2] + ',0)');
      lt.addColorStop(at(0.26), 'rgba(' + L[0] + ',' + L[1] + ',' + L[2] + ',0)');
      lt.addColorStop(at(0.4), 'rgba(' + L[0] + ',' + L[1] + ',' + L[2] + ',0.46)');
      lt.addColorStop(at(0.5), 'rgba(' + L[0] + ',' + L[1] + ',' + L[2] + ',0.56)');
      lt.addColorStop(at(0.62), 'rgba(' + L[0] + ',' + L[1] + ',' + L[2] + ',0)');
      lt.addColorStop(at(1), 'rgba(' + L[0] + ',' + L[1] + ',' + L[2] + ',0)');
    }
    ctx.fillStyle = lt;
    ctx.fillRect(x0, -D * 0.62, x1 - x0, D * 1.24);
    ctx.globalCompositeOperation = 'source-over';
    ctx.restore();

    /* dust motes drifting in the lit slats */
    const c = Math.cos(ang), s = Math.sin(ang);
    for (let m = 0; m < 44; m += 1) {
      const bx = ((m * 431 + 83) % 1000) / 1000 * W;
      const by = ((m * 577 + 149) % 1000) / 1000 * H;
      const mx = bx + Math.sin(t * (0.24 + (m % 4) * 0.08) + m * 1.3) * 16;
      const my = by - ((t * (5 + (m % 5) * 1.4) + m * 37) % (H + 40)) + 20;
      const u = (mx - W / 2) * c + (my - H / 2) * s;
      const uu = (((u + phase) % P) + P) % P / P;
      const lit = uu > 0.3 && uu < 0.6 ? Math.min(1, Math.min(uu - 0.28, 0.62 - uu) * 9) : 0;
      if (lit <= 0.02) continue;
      const tw = 0.55 + 0.45 * Math.sin(t * 1.6 + m * 2.2);
      ctx.fillStyle = M.dust + (0.42 * lit * tw).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(mx, my, 0.9 + (m % 3) * 0.7, 0, Math.PI * 2);
      ctx.fill();
    }

    /* overall warm bloom at the top-left sun side */
    const bloom = ctx.createRadialGradient(W * 0.2, H * 0.08, 0, W * 0.2, H * 0.08, W * 0.6);
    bloom.addColorStop(0, dusk ? 'rgba(255,150,120,.2)' : 'rgba(255,214,140,.22)');
    bloom.addColorStop(1, 'rgba(255,214,140,0)');
    ctx.fillStyle = bloom;
    ctx.fillRect(0, 0, W, H);
  }

  function paintRead() {
    readEl.textContent = periods + ' SLATS · ' + ANGLES[angleIdx] + '° · ' + (dusk ? 'DUSK' : 'GOLDEN');
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    shift += (shiftTarget - shift) * Math.min(1, dt * 4.5);
    lean += (leanTarget - lean) * Math.min(1, dt * 4.5);
    draw(clock);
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
    const px = (e.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
    const py = (e.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
    shiftTarget = px * 0.9;
    leanTarget = py * 2;
    if (reduce) { shift = shiftTarget; lean = leanTarget; draw(clock); paintRead(); } else start();
  }
  function onLeave() { shiftTarget = 0; leanTarget = 0; }
  function onAngle() {
    angleIdx = (angleIdx + 1) % ANGLES.length;
    angleBtn.textContent = 'Angle · ' + ANGLES[(angleIdx + 1) % ANGLES.length] + '°';
    draw(clock);
    paintRead();
  }
  function onTone() {
    dusk = !dusk;
    toneBtn.setAttribute('aria-pressed', dusk ? 'true' : 'false');
    toneBtn.textContent = dusk ? 'Golden light' : 'Dusk light';
    draw(clock);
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
  angleBtn.addEventListener('click', onAngle);
  toneBtn.addEventListener('click', onTone);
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
    angleBtn.removeEventListener('click', onAngle);
    toneBtn.removeEventListener('click', onTone);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ghb',
  componentName: 'GoldenHourBlinds'
});

export const mount = component.mount;
export const code = component.code;
export default component;
