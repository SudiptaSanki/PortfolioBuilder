import { define } from '../_kit.js';

/* 02 — Frost pane wipe reveal
   A frozen window over a cabin at night. Scratch the glass with the pointer to
   clear the ice; the percentage is measured from real canvas alpha, not guessed. */

export const meta = {
  slug: 'frost-pane-wipe-reveal',
  name: 'Frost pane wipe reveal',
  group: 'Snow, Frost & Winter Atmosphere',
  blurb: 'A frozen pane over a lit cabin. Wipe it with a finger or a mouse and the ice clears under the stroke; the readout counts genuinely cleared pixels. Re-freeze starts again.',
  hint: 'scratch the glass'
};

const html = `
<div class="wf-fpw__scene" aria-hidden="true">
  <span class="wf-fpw__moon"></span>
  <span class="wf-fpw__ridge"></span>
  <span class="wf-fpw__pines wf-fpw__pines--back"></span>
  <span class="wf-fpw__pines wf-fpw__pines--front"></span>
  <span class="wf-fpw__cabin">
    <i class="wf-fpw__warm wf-fpw__warm--a"></i>
    <i class="wf-fpw__warm wf-fpw__warm--b"></i>
    <i class="wf-fpw__warm wf-fpw__warm--c"></i>
  </span>
  <span class="wf-fpw__snowline"></span>
</div>
<canvas class="wf-fpw__canvas" data-canvas aria-label="Frosted pane to wipe"></canvas>
<p class="wf-fpw__hint" data-hint>SCRATCH THE GLASS</p>
<div class="wf-fpw__hud">
  <span>FROST / PANE 02</span>
  <span class="wf-fpw__read" data-read>CLEARED 000%</span>
</div>
<div class="wf-fpw__foot">
  <span class="wf-fpw__note">-8°C · ICE ON GLASS</span>
  <button type="button" class="wf-fpw__btn" data-refreeze>Re-freeze</button>
</div>
`;

const css = `
.wf-fpw{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#EDF3F5;
  background:#060A0E;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;touch-action:none}
.wf-fpw *,.wf-fpw *::before,.wf-fpw *::after{box-sizing:border-box}
.wf-fpw__scene{position:absolute;inset:0;overflow:hidden;background:linear-gradient(180deg,#08131E 0%,#0B1C29 42%,#112A30 66%,#0A1816 100%);filter:saturate(1.15) brightness(1.1)}
.wf-fpw__moon{position:absolute;right:23%;top:15%;width:44px;height:44px;border-radius:50%;
  background:radial-gradient(circle at 38% 34%,#FBF4DA,#E9DDAE 62%,#C9BE8C);
  box-shadow:0 0 34px 10px rgba(240,229,182,.28),0 0 90px 30px rgba(200,220,235,.1)}
.wf-fpw__ridge{position:absolute;left:-4%;right:-4%;bottom:30%;height:26%;background:#0C1E22;
  clip-path:polygon(0% 100%,0% 66%,12% 52%,24% 68%,38% 46%,52% 64%,66% 44%,80% 62%,92% 50%,100% 64%,100% 100%)}
.wf-fpw__pines{position:absolute;left:-2%;right:-2%;bottom:0;background:#08161A}
.wf-fpw__pines--back{bottom:20%;height:34%;opacity:.85;
  clip-path:polygon(0% 100%,0% 54%,6% 22%,11% 54%,16% 12%,22% 54%,28% 30%,33% 56%,39% 18%,45% 54%,51% 34%,57% 58%,63% 24%,69% 56%,75% 36%,81% 60%,87% 26%,93% 56%,100% 40%,100% 100%)}
.wf-fpw__pines--front{bottom:0;height:40%;
  clip-path:polygon(0% 100%,0% 62%,5% 40%,10% 64%,15% 34%,21% 62%,27% 44%,33% 66%,39% 38%,45% 62%,51% 46%,57% 68%,63% 40%,69% 62%,75% 48%,81% 68%,87% 42%,93% 64%,100% 50%,100% 100%)}
.wf-fpw__cabin{position:absolute;left:24%;bottom:16%;width:74px;height:46px;
  background:#141A18;border:1px solid rgba(200,220,228,.1);border-radius:1px}
.wf-fpw__cabin::before{content:'';position:absolute;left:-8px;right:-8px;top:-16px;height:18px;
  background:#0E1413;clip-path:polygon(50% 0,100% 100%,0 100%)}
.wf-fpw__warm{position:absolute;background:linear-gradient(180deg,#F0C073,#C88A3E);opacity:.92;
  box-shadow:0 0 16px 4px rgba(232,180,94,.32)}
.wf-fpw__warm--a{left:10px;top:12px;width:15px;height:14px}
.wf-fpw__warm--b{left:36px;top:12px;width:15px;height:14px}
.wf-fpw__warm--c{left:36px;top:31px;width:15px;height:9px;opacity:.55}
.wf-fpw__snowline{position:absolute;left:0;right:0;bottom:0;height:16%;
  background:linear-gradient(180deg,#DDE8EC 0%,#AFC4CB 60%,#8FA7B0 100%);opacity:.5}
.wf-fpw__canvas{position:absolute;inset:0;display:block;width:100%;height:100%;cursor:crosshair;touch-action:none}
.wf-fpw__hint{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);margin:0;pointer-events:none;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.24em;color:#0B1A22;
  opacity:.55;transition:opacity .4s}
.wf-fpw.is-wiped .wf-fpw__hint{opacity:0}
.wf-fpw__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#3C5561;pointer-events:none}
.wf-fpw__read{color:#1B303A}
.wf-fpw__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;
  justify-content:space-between;gap:12px;pointer-events:none}
.wf-fpw__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.14em;color:#2E4651}
.wf-fpw__btn{pointer-events:auto;appearance:none;cursor:pointer;min-height:30px;padding:7px 11px;
  border:1px solid rgba(201,220,228,.35);background:rgba(6,14,18,.62);color:#DCE9EE;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;text-transform:uppercase;
  transition:background .25s,color .25s,border-color .25s}
.wf-fpw__btn:hover{background:#E8F0F3;color:#0A1418;border-color:#E8F0F3}
.wf-fpw__btn:focus-visible{outline:1px solid #8FC7D8;outline-offset:2px}
@media (max-width:480px){.wf-fpw__cabin{left:18%;width:60px;height:38px}.wf-fpw__moon{width:34px;height:34px;top:18%}
  .wf-fpw__note{display:none}}
`;

const twHtml = `
<div class="wf-fpw relative h-full min-h-[300px] w-full touch-none overflow-hidden bg-[#060A0E] font-sans text-[#EDF3F5]">
  <div class="wf-fpw__scene absolute inset-0 overflow-hidden" aria-hidden="true">
    <span class="wf-fpw__moon absolute right-[23%] top-[15%] h-11 w-11 rounded-full"></span>
    <span class="wf-fpw__ridge absolute inset-x-[-4%] bottom-[30%] h-[26%]"></span>
    <span class="wf-fpw__pines wf-fpw__pines--back absolute inset-x-[-2%] bottom-[20%] h-[34%] opacity-85"></span>
    <span class="wf-fpw__pines wf-fpw__pines--front absolute inset-x-[-2%] bottom-0 h-[40%]"></span>
    <span class="wf-fpw__cabin absolute bottom-[16%] left-[24%] h-[46px] w-[74px] rounded-sm border border-[rgba(200,220,228,0.1)]">
      <i class="wf-fpw__warm wf-fpw__warm--a absolute left-[10px] top-3 h-3.5 w-[15px]"></i>
      <i class="wf-fpw__warm wf-fpw__warm--b absolute left-9 top-3 h-3.5 w-[15px]"></i>
      <i class="wf-fpw__warm wf-fpw__warm--c absolute left-9 top-[31px] h-[9px] w-[15px] opacity-55"></i>
    </span>
    <span class="wf-fpw__snowline absolute inset-x-0 bottom-0 h-[16%] opacity-50"></span>
  </div>
  <canvas class="absolute inset-0 block h-full w-full cursor-crosshair touch-none" data-canvas aria-label="Frosted pane to wipe"></canvas>
  <p class="wf-fpw__hint pointer-events-none absolute left-1/2 top-1/2 m-0 -translate-x-1/2 -translate-y-1/2 font-mono text-[8px] tracking-[0.24em] text-[#0B1A22] opacity-55" data-hint>SCRATCH THE GLASS</p>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#3C5561]">
    <span>FROST / PANE 02</span><span class="text-[#1B303A]" data-read>CLEARED 000%</span>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-3.5 flex items-center justify-between gap-3">
    <span class="hidden font-mono text-[7.5px] tracking-[0.14em] text-[#2E4651] sm:inline">-8°C · ICE ON GLASS</span>
    <button type="button" class="pointer-events-auto min-h-[30px] cursor-pointer border border-[rgba(201,220,228,0.35)] bg-[rgba(6,14,18,0.62)] px-[11px] py-[7px] font-mono text-[8px] uppercase tracking-[0.14em] text-[#DCE9EE]" data-refreeze>Re-freeze</button>
  </div>
</div>
`;

const twCss = `
.wf-fpw__scene{background:linear-gradient(180deg,#0A1622 0%,#0D1F2C 42%,#132A30 66%,#0C1A18 100%)}
.wf-fpw__moon{background:radial-gradient(circle at 38% 34%,#FBF4DA,#E9DDAE 62%,#C9BE8C);box-shadow:0 0 34px 10px rgba(240,229,182,0.28),0 0 90px 30px rgba(200,220,235,0.1)}
.wf-fpw__ridge{background:#0C1E22;clip-path:polygon(0% 100%,0% 66%,12% 52%,24% 68%,38% 46%,52% 64%,66% 44%,80% 62%,92% 50%,100% 64%,100% 100%)}
.wf-fpw__pines{background:#08161A}
.wf-fpw__pines--back{clip-path:polygon(0% 100%,0% 54%,6% 22%,11% 54%,16% 12%,22% 54%,28% 30%,33% 56%,39% 18%,45% 54%,51% 34%,57% 58%,63% 24%,69% 56%,75% 36%,81% 60%,87% 26%,93% 56%,100% 40%,100% 100%)}
.wf-fpw__pines--front{clip-path:polygon(0% 100%,0% 62%,5% 40%,10% 64%,15% 34%,21% 62%,27% 44%,33% 66%,39% 38%,45% 62%,51% 46%,57% 68%,63% 40%,69% 62%,75% 48%,81% 68%,87% 42%,93% 64%,100% 50%,100% 100%)}
.wf-fpw__cabin{background:#141A18}
.wf-fpw__cabin::before{content:'';position:absolute;left:-8px;right:-8px;top:-16px;height:18px;background:#0E1413;clip-path:polygon(50% 0,100% 100%,0 100%)}
.wf-fpw__warm{background:linear-gradient(180deg,#F0C073,#C88A3E);box-shadow:0 0 16px 4px rgba(232,180,94,0.32)}
.wf-fpw__snowline{background:linear-gradient(180deg,#DDE8EC 0%,#AFC4CB 60%,#8FA7B0 100%)}
.wf-fpw__hint{transition:opacity .4s}
.wf-fpw.is-wiped .wf-fpw__hint{opacity:0}
.wf-fpw__btn{transition:background .25s,color .25s,border-color .25s}
.wf-fpw__btn:hover{background:#E8F0F3;color:#0A1418;border-color:#E8F0F3}
.wf-fpw__btn:focus-visible{outline:1px solid #8FC7D8;outline-offset:2px}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const refreeze = root.querySelector('[data-refreeze]');
  if (!canvas || !canvas.getContext) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  let width = 0;
  let height = 0;
  let dpr = 1;
  let drawing = false;
  let lastX = 0;
  let lastY = 0;
  let percent = 0;
  let lastSample = 0;

  const paint = () => {
    ctx.globalCompositeOperation = 'source-over';
    ctx.clearRect(0, 0, width, height);
    const base = ctx.createLinearGradient(0, 0, width * 0.4, height);
    base.addColorStop(0, 'rgba(228,240,245,.62)');
    base.addColorStop(0.55, 'rgba(205,226,235,.54)');
    base.addColorStop(1, 'rgba(186,213,224,.64)');
    ctx.fillStyle = base;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < 150; i += 1) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = 6 + Math.random() * 34;
      const g = ctx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, 'rgba(255,255,255,.5)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    ctx.strokeStyle = 'rgba(255,255,255,.42)';
    ctx.lineWidth = 0.7;
    for (let i = 0; i < 40; i += 1) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const len = 5 + Math.random() * 22;
      const angle = Math.random() * Math.PI * 2;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    for (let i = 0; i < 320; i += 1) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = Math.random() * 1.4;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    const warm = ctx.createRadialGradient(width * 0.3, height * 0.78, 2, width * 0.3, height * 0.78, Math.max(width, height) * 0.3);
    warm.addColorStop(0, 'rgba(255,186,104,.55)');
    warm.addColorStop(0.5, 'rgba(255,170,90,.2)');
    warm.addColorStop(1, 'rgba(255,170,90,0)');
    ctx.fillStyle = warm;
    ctx.fillRect(0, 0, width, height);
    const moon = ctx.createRadialGradient(width * 0.73, height * 0.24, 2, width * 0.73, height * 0.24, Math.max(width, height) * 0.2);
    moon.addColorStop(0, 'rgba(246,242,220,.5)');
    moon.addColorStop(1, 'rgba(246,242,220,0)');
    ctx.fillStyle = moon;
    ctx.fillRect(0, 0, width, height);

    const edge = ctx.createLinearGradient(0, 0, 0, height);
    edge.addColorStop(0, 'rgba(236,246,250,.62)');
    edge.addColorStop(0.28, 'rgba(236,246,250,0)');
    edge.addColorStop(0.78, 'rgba(236,246,250,0)');
    edge.addColorStop(1, 'rgba(236,246,250,.56)');
    ctx.fillStyle = edge;
    ctx.fillRect(0, 0, width, height);
  };

  const sample = () => {
    if (!width || !height) return;
    let data;
    try {
      data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    } catch (error) {
      return;
    }
    let clear = 0;
    let total = 0;
    for (let i = 3; i < data.length; i += 40) {
      total += 1;
      if (data[i] < 24) clear += 1;
    }
    percent = total ? Math.round((clear / total) * 100) : 0;
    if (read) read.textContent = 'CLEARED ' + String(percent).padStart(3, '0') + '%';
    root.classList.toggle('is-wiped', percent > 3);
  };

  const resize = () => {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    dpr = Math.min(2, window.devicePixelRatio || 1);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    paint();
    sample();
  };

  const erase = (x, y) => {
    const r = Math.max(18, Math.min(34, width * 0.05));
    ctx.globalCompositeOperation = 'destination-out';
    const g = ctx.createRadialGradient(x, y, r * 0.2, x, y, r);
    g.addColorStop(0, 'rgba(0,0,0,1)');
    g.addColorStop(0.72, 'rgba(0,0,0,.9)');
    g.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';
  };

  const local = (event) => {
    const rect = canvas.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  canvas.addEventListener('pointerdown', (event) => {
    drawing = true;
    try { canvas.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    const p = local(event);
    lastX = p.x;
    lastY = p.y;
    erase(p.x, p.y);
    sample();
  }, { signal: ac.signal });

  canvas.addEventListener('pointermove', (event) => {
    if (!drawing) return;
    const p = local(event);
    const dx = p.x - lastX;
    const dy = p.y - lastY;
    const steps = Math.max(1, Math.ceil(Math.hypot(dx, dy) / 8));
    for (let i = 1; i <= steps; i += 1) erase(lastX + (dx * i) / steps, lastY + (dy * i) / steps);
    lastX = p.x;
    lastY = p.y;
    const now = performance.now();
    if (now - lastSample > 140) {
      lastSample = now;
      sample();
    }
  }, { signal: ac.signal });

  const stop = () => {
    if (!drawing) return;
    drawing = false;
    sample();
  };
  canvas.addEventListener('pointerup', stop, { signal: ac.signal });
  canvas.addEventListener('pointercancel', stop, { signal: ac.signal });
  canvas.addEventListener('pointerleave', stop, { signal: ac.signal });

  if (refreeze) {
    refreeze.addEventListener('click', () => {
      paint();
      percent = 0;
      root.classList.remove('is-wiped');
      if (read) read.textContent = 'CLEARED 000%';
      sample();
    }, { signal: ac.signal });
  }

  const observer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(root);
  resize();

  return () => {
    ac.abort();
    if (observer) observer.disconnect();
    drawing = false;
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-fpw',
  componentName: 'FrostPaneWipeReveal'
});

export const mount = component.mount;
export const code = component.code;
export default component;
