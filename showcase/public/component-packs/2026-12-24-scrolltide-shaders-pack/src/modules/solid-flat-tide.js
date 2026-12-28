import { define } from '../_kit.js';

/* 04 — Solid flat tide
   Six bold, flat ribbon strata rolling across a dark sea. Pointer height
   raises the swell; Calm, Swell and Storm presets change amplitude and
   tempo. A flat amber disc sits low behind the furthest wave. */

export const meta = {
  slug: 'solid-flat-tide',
  name: 'Solid flat tide',
  group: 'Glass & Elastic Backdrops',
  blurb: 'Bold layered ribbon strata rolling across a dark sea, drawn as flat solid bands with crisp crests. Pointer height raises the swell, and Calm, Swell and Storm presets change amplitude and tempo. A flat amber disc hangs behind the furthest wave.',
  hint: 'move the pointer up and down to raise the swell · try Calm, Swell or Storm'
};

const html = `
<div class="fx-sft__inner" data-root>
  <canvas class="fx-sft__canvas" data-canvas aria-label="Layered flat tide ribbons undulating across a dark sea"></canvas>
  <div class="fx-sft__grain" aria-hidden="true"></div>

  <div class="fx-sft__hud">
    <span class="fx-sft__tag"><i aria-hidden="true"></i>SOLID · FLAT TIDE</span>
    <span class="fx-sft__read" data-read>SWELL · AMP 1.00× · Y 50%</span>
  </div>

  <div class="fx-sft__controls" role="group" aria-label="Tide presets">
    <button class="fx-sft__btn" type="button" data-preset="calm" aria-pressed="false">Calm</button>
    <button class="fx-sft__btn" type="button" data-preset="swell" aria-pressed="true">Swell</button>
    <button class="fx-sft__btn" type="button" data-preset="storm" aria-pressed="false">Storm</button>
  </div>

  <p class="fx-sft__hint">FLAT FILL · NO GRADIENTS ON THE BANDS · ONE AMBER DISC BEHIND THE HORIZON</p>
</div>
`;

const css = `
.fx-sft{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-sft,.fx-sft *,.fx-sft *::before,.fx-sft *::after{box-sizing:border-box}
.fx-sft__inner{position:absolute;inset:0;overflow:hidden;background:#07131C}
.fx-sft__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-sft__grain{position:absolute;inset:0;pointer-events:none;opacity:.5;background:radial-gradient(120% 100% at 50% 30%,transparent 58%,rgba(3,5,8,.7) 100%),linear-gradient(180deg,rgba(4,6,10,.28),transparent 16%,transparent 82%,rgba(4,6,10,.6))}
.fx-sft__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-sft__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(34,211,238,.32);background:rgba(8,9,12,.58);color:#22D3EE;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-sft__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 9px #22D3EE}
.fx-sft__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#A9DCE6;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-sft__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:6px}
.fx-sft__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:60px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.22);background:rgba(8,15,21,.76);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-sft__btn:active{transform:scale(.95)}
.fx-sft__btn[aria-pressed="true"]{background:#F59E0B;border-color:transparent;color:#1A1002;box-shadow:0 8px 22px rgba(245,158,11,.28)}
.fx-sft__btn:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-sft__btn:hover{transform:translateY(-2px);border-color:rgba(34,211,238,.6);background:rgba(14,32,42,.92);color:#F4F4F1}
  .fx-sft__btn[aria-pressed="true"]:hover{background:#FBBF24;color:#1A1002}
}
.fx-sft__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(169,220,230,.68);pointer-events:none;text-align:right}
@container (max-width:440px){
  .fx-sft__hint,.fx-sft__read{display:none}
  .fx-sft__btn{padding:0 11px;min-width:52px;font-size:11px}
}
@media (prefers-reduced-motion:reduce){
  .fx-sft__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-sft__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-sft__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Layered flat tide ribbons undulating across a dark sea"></canvas>
  <div class="fx-sft__grain pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-sft__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-sft__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SOLID · FLAT TIDE</span>
    <span class="fx-sft__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>SWELL · AMP 1.00× · Y 50%</span>
  </div>

  <div class="fx-sft__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-1.5" role="group" aria-label="Tide presets">
    <button class="fx-sft__btn inline-flex min-h-11 min-w-[60px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-preset="calm" aria-pressed="false">Calm</button>
    <button class="fx-sft__btn inline-flex min-h-11 min-w-[60px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-preset="swell" aria-pressed="true">Swell</button>
    <button class="fx-sft__btn inline-flex min-h-11 min-w-[60px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-preset="storm" aria-pressed="false">Storm</button>
  </div>

  <p class="fx-sft__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">FLAT FILL · NO GRADIENTS ON THE BANDS · ONE AMBER DISC BEHIND THE HORIZON</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const presetBtns = Array.from(root.querySelectorAll('[data-preset]'));
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const PRESETS = {
    calm: { amp: 0.55, speed: 0.6 },
    swell: { amp: 1, speed: 1 },
    storm: { amp: 1.7, speed: 1.85 }
  };
  const BANDS = [
    { base: 0.42, amp: 26, freq: 0.0125, speed: 0.55, phase: 0.4, fill: '#0B2B3A' },
    { base: 0.5, amp: 30, freq: 0.0108, speed: 0.72, phase: 1.6, fill: '#0E4C5C' },
    { base: 0.58, amp: 34, freq: 0.0132, speed: 0.9, phase: 2.5, fill: '#117A8C' },
    { base: 0.67, amp: 30, freq: 0.0118, speed: 1.05, phase: 3.4, fill: '#F4F4F1' },
    { base: 0.76, amp: 36, freq: 0.014, speed: 1.22, phase: 4.2, fill: '#22D3EE' },
    { base: 0.86, amp: 28, freq: 0.0122, speed: 1.4, phase: 5.1, fill: '#F59E0B' }
  ];

  let W = 1, H = 1, dpr = 1;
  let preset = 'swell', visible = true;
  let lift = 0.5, liftTarget = 0.5;
  let clock = 0.8, raf = 0, last = 0, alive = true;

  function measure() {
    const rect = root.getBoundingClientRect();
    dpr = Math.min(2, window.devicePixelRatio || 1);
    W = Math.max(60, rect.width);
    H = Math.max(60, rect.height);
    canvas.width = Math.round(W * dpr);
    canvas.height = Math.round(H * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw(clock);
  }

  function draw(t) {
    const P = PRESETS[preset];
    const swell = 0.45 + lift * 1.1;
    const ampK = P.amp * swell;

    /* sky */
    const sky = ctx.createLinearGradient(0, 0, 0, H * 0.6);
    sky.addColorStop(0, '#07141C');
    sky.addColorStop(1, '#0C2A36');
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    /* flat amber disc with slice lines */
    const discX = W * 0.72 + (lift - 0.5) * W * 0.1;
    const discY = H * (0.34 - lift * 0.08);
    const discR = Math.min(W, H) * 0.145;
    ctx.fillStyle = '#F59E0B';
    ctx.beginPath();
    ctx.arc(discX, discY, discR, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#07141C';
    for (let s = 0; s < 4; s += 1) {
      const sy = discY + discR * (0.12 + s * 0.26);
      ctx.fillRect(discX - discR, sy, discR * 2, 2 + s * 2.4);
    }
    ctx.fillStyle = 'rgba(253,230,138,.35)';
    ctx.beginPath();
    ctx.arc(discX - discR * 0.24, discY - discR * 0.26, discR * 0.2, 0, Math.PI * 2);
    ctx.fill();

    /* distant birds as two tiny strokes */
    ctx.strokeStyle = 'rgba(244,244,241,.55)';
    ctx.lineWidth = 1.4;
    ctx.lineCap = 'round';
    for (let b = 0; b < 3; b += 1) {
      const bx = W * (0.2 + b * 0.07) + Math.sin(t * 0.6 + b) * 6;
      const by = H * (0.2 + b * 0.035);
      ctx.beginPath();
      ctx.moveTo(bx - 5, by);
      ctx.quadraticCurveTo(bx - 2, by - 3, bx, by);
      ctx.quadraticCurveTo(bx + 2, by - 3, bx + 5, by);
      ctx.stroke();
    }

    /* ribbon strata, back to front */
    BANDS.forEach(function (band, k) {
      const baseY = H * band.base;
      const amp = band.amp * ampK * (band.amp / 30);
      const speed = band.speed * P.speed;

      ctx.beginPath();
      ctx.moveTo(-4, H + 4);
      for (let x = -4; x <= W + 4; x += 5) {
        const y = baseY
          + Math.sin(x * band.freq * 2.2 + t * speed + band.phase) * amp
          + Math.sin(x * band.freq * 4.6 - t * speed * 0.62 + band.phase * 1.7) * amp * 0.36
          + Math.sin(x * band.freq * 0.8 + t * speed * 0.3 + band.phase) * amp * 0.4;
        ctx.lineTo(x, y);
      }
      ctx.lineTo(W + 4, H + 4);
      ctx.closePath();
      ctx.fillStyle = band.fill;
      ctx.fill();

      /* crisp crest line */
      ctx.lineWidth = band.fill === '#F4F4F1' ? 1.6 : 1.1;
      ctx.strokeStyle = band.fill === '#F4F4F1' ? 'rgba(8,12,16,.55)' : 'rgba(244,244,241,.34)';
      ctx.beginPath();
      for (let x = -4; x <= W + 4; x += 5) {
        const y = baseY
          + Math.sin(x * band.freq * 2.2 + t * speed + band.phase) * amp
          + Math.sin(x * band.freq * 4.6 - t * speed * 0.62 + band.phase * 1.7) * amp * 0.36
          + Math.sin(x * band.freq * 0.8 + t * speed * 0.3 + band.phase) * amp * 0.4;
        if (x === -4) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.stroke();

      /* small foam caps on the amber and cyan crests */
      if (k === 5 || k === 4) {
        for (let m = 0; m < 6; m += 1) {
          const fx = ((m * 0.17 + 0.08) * W + Math.sin(t * speed * 0.5 + m) * 14 + W) % W;
          const fy = baseY
            + Math.sin(fx * band.freq * 2.2 + t * speed + band.phase) * amp
            + Math.sin(fx * band.freq * 4.6 - t * speed * 0.62 + band.phase * 1.7) * amp * 0.36
            + Math.sin(fx * band.freq * 0.8 + t * speed * 0.3 + band.phase) * amp * 0.4;
          ctx.fillStyle = k === 5 ? 'rgba(8,9,12,.55)' : 'rgba(244,244,241,.82)';
          ctx.beginPath();
          ctx.ellipse(fx, fy + 3, 12 + (m % 3) * 5, 2.1, 0, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    });

    readEl.textContent = preset.toUpperCase() + ' · AMP ' + ampK.toFixed(2) + '× · Y ' + Math.round(lift * 100) + '%';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    lift += (liftTarget - lift) * Math.min(1, dt * 5);
    draw(clock);
    if (visible) raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || !visible || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onMove(e) {
    const rect = root.getBoundingClientRect();
    liftTarget = 1 - Math.max(0, Math.min(1, (e.clientY - rect.top) / Math.max(1, rect.height)));
    if (reduce) { lift = liftTarget; draw(clock); }
    else start();
  }
  function onLeave() { liftTarget = 0.5; }

  presetBtns.forEach(function (btn) {
    btn.addEventListener('click', function () {
      preset = btn.dataset.preset;
      presetBtns.forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.preset === preset ? 'true' : 'false'); });
      draw(clock);
    });
  });

  root.addEventListener('pointermove', onMove);
  root.addEventListener('pointerleave', onLeave);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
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
  if (!reduce) start();

  return function () {
    alive = false;
    stop();
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', measure);
    root.removeEventListener('pointermove', onMove);
    root.removeEventListener('pointerleave', onLeave);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sft',
  componentName: 'SolidFlatTide'
});

export const mount = component.mount;
export const code = component.code;
export default component;
