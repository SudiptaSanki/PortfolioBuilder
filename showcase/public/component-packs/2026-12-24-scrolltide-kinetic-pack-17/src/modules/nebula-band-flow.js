import { define } from '../_kit.js';

/* 01 — Nebula band flow
   Five stacked aurora ribbons drift across dark space above a field of
   twinkling stars. Each ribbon is a sine-warped gradient band with a bright
   crest thread; pointer X skews the ribbons while the readout tracks drift. */

export const meta = {
  slug: 'nebula-band-flow',
  name: 'Nebula band flow',
  group: 'Liquid, Optics & Kinetic Shaders',
  blurb: 'Five layered aurora ribbons drift across a starfield. Every band is a sine-warped gradient sheet with a bright crest thread, each travelling at its own tempo; pointer movement skews the stack and a palette switch swaps violet aurora for signal lime.',
  hint: 'move the pointer to skew the ribbons · shift the palette · pause the drift'
};

const html = `
<div class="fx-nbf__inner" data-root>
  <canvas class="fx-nbf__canvas" data-canvas aria-label="Layered aurora ribbon bands drifting across a starfield"></canvas>
  <div class="fx-nbf__grain" aria-hidden="true"></div>

  <div class="fx-nbf__hud">
    <span class="fx-nbf__tag"><i aria-hidden="true"></i>NEBULA · BAND FLOW</span>
    <span class="fx-nbf__read" data-read>5 BANDS · VIOLET · DRIFT +0.0°</span>
  </div>

  <div class="fx-nbf__controls" role="group" aria-label="Nebula controls">
    <button class="fx-nbf__btn" type="button" data-tone aria-pressed="false">Lime aurora</button>
    <button class="fx-nbf__btn" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-nbf__hint">RIBBONS TRAVEL AT DIFFERENT TEMPOS · CRESTS CATCH THE POINTER SKEW</p>
</div>
`;

const css = `
.fx-nbf{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-nbf,.fx-nbf *,.fx-nbf *::before,.fx-nbf *::after{box-sizing:border-box}
.fx-nbf__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(120% 90% at 50% 0%,#0D1020 0%,#08090C 58%,#05060A 100%)}
.fx-nbf__canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.fx-nbf__grain{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(5,6,10,.4),transparent 18%,transparent 80%,rgba(5,6,10,.55)),radial-gradient(108% 96% at 50% 48%,transparent 56%,rgba(4,5,9,.66) 100%)}
.fx-nbf__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-nbf__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-nbf__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-nbf__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-nbf__controls{position:absolute;left:14px;bottom:14px;z-index:5;display:flex;gap:8px}
.fx-nbf__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.72);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-nbf__btn:active{transform:scale(.95)}
.fx-nbf__btn[aria-pressed="true"]{background:#A78BFA;border-color:transparent;color:#120A24;box-shadow:0 8px 22px rgba(167,139,250,.26)}
.fx-nbf__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-nbf__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(24,22,38,.88);color:#F4F4F1}
  .fx-nbf__btn[aria-pressed="true"]:hover{background:#C4B5FD;color:#120A24}
}
.fx-nbf__hint{position:absolute;right:14px;bottom:24px;margin:0;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.66);pointer-events:none;text-align:right}
@container (max-width:420px){
  .fx-nbf__hint,.fx-nbf__read{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-nbf__btn{transition:none !important}
}
`;

const twHtml = `
<div class="fx-nbf__inner absolute inset-0 overflow-hidden" data-root>
  <canvas class="fx-nbf__canvas absolute inset-0 block h-full w-full" data-canvas aria-label="Layered aurora ribbon bands drifting across a starfield"></canvas>
  <div class="fx-nbf__grain pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-nbf__hud pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center justify-between gap-2">
    <span class="fx-nbf__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>NEBULA · BAND FLOW</span>
    <span class="fx-nbf__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>5 BANDS · VIOLET · DRIFT +0.0°</span>
  </div>

  <div class="fx-nbf__controls absolute bottom-3.5 left-3.5 z-[5] flex gap-2" role="group" aria-label="Nebula controls">
    <button class="fx-nbf__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-tone aria-pressed="false">Lime aurora</button>
    <button class="fx-nbf__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-pause aria-pressed="false">Pause</button>
  </div>

  <p class="fx-nbf__hint pointer-events-none absolute bottom-6 right-3.5 z-[4] m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">RIBBONS TRAVEL AT DIFFERENT TEMPOS · CRESTS CATCH THE POINTER SKEW</p>
</div>
`;

const twCss = css;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const readEl = root.querySelector('[data-read]');
  const toneBtn = root.querySelector('[data-tone]');
  const pauseBtn = root.querySelector('[data-pause]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const ctx = canvas.getContext('2d');

  const VIOLET = { a: '#7C3AED', b: '#A78BFA', c: '#DDD6FE', glow: 'rgba(167,139,250,' };
  const LIME = { a: '#4D7C0F', b: '#A3E635', c: '#ECFCCB', glow: 'rgba(163,230,53,' };

  let W = 1, H = 1, dpr = 1;
  let lime = false, paused = false, visible = true;
  let skew = 0, skewTarget = 0;
  let clock = 2.2, raf = 0, last = 0, alive = true;
  const BANDS = 5;

  function palette() { return lime ? LIME : VIOLET; }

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
    const P = palette();
    ctx.clearRect(0, 0, W, H);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#0B0D1A');
    bg.addColorStop(0.55, '#08090C');
    bg.addColorStop(1, '#05060A');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* stars */
    for (let s = 0; s < 90; s += 1) {
      const sx = ((s * 977 + 131) % 1000) / 1000 * W;
      const sy = ((s * 383 + 47) % 1000) / 1000 * H * 0.92;
      const tw = 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * (0.6 + (s % 5) * 0.21) + s * 1.7));
      const r = 0.5 + (s % 4) * 0.34;
      ctx.fillStyle = s % 7 === 0 ? 'rgba(221,214,254,' + (0.5 * tw).toFixed(3) + ')' : 'rgba(244,244,241,' + (0.42 * tw).toFixed(3) + ')';
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < BANDS; i += 1) {
      const base = H * (0.4 + i * 0.105);
      const amp = H * (0.085 + (i % 3) * 0.028);
      const k1 = 0.0042 + i * 0.0011;
      const k2 = 0.0105 - i * 0.0007;
      const speed = 0.24 + i * 0.11;
      const thick = H * (0.058 + (i % 2) * 0.03);
      const phase = i * 1.37;
      const tiltY = skew * (i - (BANDS - 1) / 2) * 9;

      function topY(x) {
        return base + tiltY
          + Math.sin(x * k1 + t * speed + phase) * amp
          + Math.sin(x * k2 - t * speed * 0.62 + i * 2.1) * amp * 0.36
          + Math.sin(x * k1 * 0.45 + t * 0.17 + i) * amp * 0.55;
      }

      ctx.beginPath();
      ctx.moveTo(0, H);
      for (let x = 0; x <= W; x += 10) ctx.lineTo(x, topY(x));
      for (let x = W; x >= 0; x -= 10) {
        const lift = thick * (0.62 + 0.38 * Math.sin(x * k1 * 1.4 + t * speed * 0.8 + i * 0.9));
        ctx.lineTo(x, topY(x) + lift);
      }
      ctx.closePath();
      const fill = ctx.createLinearGradient(0, base - amp, W, base + thick + amp);
      fill.addColorStop(0, 'rgba(8,9,12,0)');
      fill.addColorStop(0.16, P.glow + '0.26)');
      fill.addColorStop(0.5, P.glow + '0.46)');
      fill.addColorStop(0.72, P.c + '55');
      fill.addColorStop(1, 'rgba(8,9,12,0)');
      ctx.fillStyle = fill;
      ctx.fill();

      /* soft secondary veil above the band */
      ctx.beginPath();
      for (let x = 0; x <= W; x += 12) {
        const y = topY(x) - thick * 0.42 - Math.sin(x * 0.012 + t * 0.5 + i) * 6;
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.lineWidth = thick * 0.34;
      ctx.lineCap = 'round';
      ctx.strokeStyle = P.glow + '0.12)';
      ctx.stroke();

      /* bright crest thread */
      ctx.beginPath();
      for (let x = 0; x <= W; x += 8) {
        const y = topY(x);
        if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
      }
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = P.c + 'AA';
      ctx.stroke();

      /* sparkle flecks riding the crest */
      for (let f = 0; f < 6; f += 1) {
        const fx = ((f * 211 + i * 97 + t * (9 + i * 3)) % (W + 20)) - 10;
        const fy = topY(fx) + Math.sin(t * 2 + f) * 1.5;
        const fa = 0.35 + 0.4 * Math.sin(t * 1.7 + f * 2.1 + i);
        if (fa <= 0) continue;
        ctx.fillStyle = P.c + Math.round(fa * 180).toString(16).padStart(2, '0');
        ctx.beginPath();
        ctx.arc(fx, fy, 1.5, 0, Math.PI * 2);
        ctx.fill();
      }
    }
    ctx.globalCompositeOperation = 'source-over';
  }

  function paintRead() {
    const deg = skew * 18;
    readEl.textContent = BANDS + ' BANDS · ' + (lime ? 'LIME' : 'VIOLET') + ' · DRIFT ' + (deg >= 0 ? '+' : '') + deg.toFixed(1) + '°';
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    skew += (skewTarget - skew) * Math.min(1, dt * 5);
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
    skewTarget = Math.max(-1, Math.min(1, ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2));
    if (reduce) { skew = skewTarget; draw(clock); paintRead(); } else start();
  }
  function onLeave() { skewTarget = 0; }
  function onTone() {
    lime = !lime;
    toneBtn.setAttribute('aria-pressed', lime ? 'true' : 'false');
    toneBtn.textContent = lime ? 'Violet aurora' : 'Lime aurora';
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
    toneBtn.removeEventListener('click', onTone);
    pauseBtn.removeEventListener('click', onPause);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-nbf',
  componentName: 'NebulaBandFlow'
});

export const mount = component.mount;
export const code = component.code;
export default component;
