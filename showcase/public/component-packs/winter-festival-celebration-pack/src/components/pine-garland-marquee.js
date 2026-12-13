import { define } from '../_kit.js';

/* 10 — Pine garland marquee
   A hand-drawn pine garland with nine bulbs, over a marquee that runs with your
   pointer. Bulbs toggle one by one; the master switch takes them all dark. */

export const meta = {
  slug: 'pine-garland-marquee',
  name: 'Pine garland marquee',
  group: 'Christmas & Advent Interactions',
  blurb: 'A pine garland drawn needle by needle with nine bulbs you can switch one at a time, above a marquee whose speed follows your pointer. The master switch darkens the whole run.',
  hint: 'move · toggle bulbs'
};

const html = `
<canvas class="wf-pgm__canvas" data-canvas aria-hidden="true"></canvas>
<div class="wf-pgm__bulbs" data-bulbs aria-label="Garland bulbs"></div>
<div class="wf-pgm__band">
  <div class="wf-pgm__track" data-track>
    <span>EVERGREEN · MIDWINTER NIGHT · PINE AND CANDLE · WARM HANDS · SLOW FALLING SNOW · </span>
    <span>EVERGREEN · MIDWINTER NIGHT · PINE AND CANDLE · WARM HANDS · SLOW FALLING SNOW · </span>
  </div>
</div>
<div class="wf-pgm__hud">
  <span>GARLAND / MARQUEE 10</span>
  <span class="wf-pgm__read" data-read>LIGHTS ON · 09/09 · 1.0×</span>
</div>
<div class="wf-pgm__foot">
  <button type="button" class="wf-pgm__btn" data-chase aria-pressed="false">Chase</button>
  <button type="button" class="wf-pgm__btn wf-pgm__btn--ghost" data-lights>All dark</button>
</div>
`;

const css = `
.wf-pgm{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#EFEDE1;
  background:radial-gradient(120% 110% at 50% -10%,#131C17 0%,#0B100D 54%,#070907 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;touch-action:none}
.wf-pgm *,.wf-pgm *::before,.wf-pgm *::after{box-sizing:border-box}
.wf-pgm__canvas{position:absolute;left:0;right:0;top:0;width:100%;height:150px;display:block}
.wf-pgm__bulbs{position:absolute;left:0;right:0;top:0;height:150px}
.wf-pgm__bulb{position:absolute;width:11px;height:14px;margin-left:-5.5px;border:0;padding:0;cursor:pointer;
  border-radius:50% 50% 44% 44%;background:radial-gradient(circle at 38% 30%,#FFF3CE,#F0C161 46%,#8E6A28);
  box-shadow:0 0 12px 3px rgba(240,193,97,.42),0 0 26px 8px rgba(240,193,97,.16);
  transition:background .3s,box-shadow .3s,opacity .3s}
.wf-pgm__bulb::before{content:'';position:absolute;left:50%;top:-5px;width:2px;height:5px;margin-left:-1px;
  background:#5C5340}
.wf-pgm__bulb[aria-pressed="false"]{background:radial-gradient(circle at 38% 30%,#4A5148,#2B322C 60%,#1A1F1B);
  box-shadow:none;opacity:.75}
.wf-pgm__bulb:focus-visible{outline:1px solid #E4C27B;outline-offset:3px}
.wf-pgm__band{position:absolute;left:0;right:0;top:156px;overflow:hidden;
  border-top:1px solid rgba(228,194,123,.18);border-bottom:1px solid rgba(228,194,123,.18);
  padding:14px 0;background:linear-gradient(180deg,rgba(228,194,123,.05),rgba(228,194,123,0))}
.wf-pgm__track{display:flex;width:max-content;white-space:nowrap;will-change:transform}
.wf-pgm__track span{font-size:clamp(20px,3vw,26px);font-weight:300;letter-spacing:-.02em;
  color:#E7E2CF;padding-right:8px}
.wf-pgm__track span em{font-style:normal;color:#E4C27B}
.wf-pgm__hud{position:absolute;left:20px;right:20px;bottom:52px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#7F8578;pointer-events:none}
.wf-pgm__read{color:#E4C27B;font-variant-numeric:tabular-nums}
.wf-pgm__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;gap:7px;align-items:center}
.wf-pgm__btn{appearance:none;cursor:pointer;min-height:28px;padding:5px 10px;border:1px solid rgba(228,194,123,.38);
  background:rgba(8,12,9,.5);color:#E4C27B;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.14em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-pgm__btn:hover{background:#E4C27B;color:#171307}
.wf-pgm__btn[aria-pressed="true"]{background:#E4C27B;color:#171307}
.wf-pgm__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-pgm__btn--ghost{border-color:rgba(200,210,200,.24);color:#AEB4A9}
.wf-pgm.is-dark .wf-pgm__bulb{background:radial-gradient(circle at 38% 30%,#4A5148,#2B322C 60%,#1A1F1B);
  box-shadow:none;opacity:.6}
.wf-pgm.is-chase .wf-pgm__bulb[aria-pressed="true"]{animation:wf-pgm-chase 1.8s linear infinite}
.wf-pgm.is-chase .wf-pgm__bulb[aria-pressed="true"]:nth-child(3n){animation-delay:.2s}
.wf-pgm.is-chase .wf-pgm__bulb[aria-pressed="true"]:nth-child(3n + 2){animation-delay:.4s}
@keyframes wf-pgm-chase{0%,100%{box-shadow:0 0 10px 2px rgba(240,193,97,.3)}45%{box-shadow:0 0 22px 7px rgba(255,220,150,.75)}}
@media (max-width:480px){.wf-pgm__canvas,.wf-pgm__bulbs{height:128px}.wf-pgm__band{top:134px}
  .wf-pgm__hud{bottom:48px}.wf-pgm__track span{font-size:22px}}
`;

const twHtml = `
<div class="wf-pgm relative h-full min-h-[300px] w-full touch-none overflow-hidden bg-[#0A0E0B] font-sans text-[#EFEDE1]">
  <canvas class="absolute inset-x-0 top-0 block h-[128px] w-full sm:h-[150px]" data-canvas aria-hidden="true"></canvas>
  <div class="absolute inset-x-0 top-0 h-[128px] sm:h-[150px]" data-bulbs aria-label="Garland bulbs"></div>
  <div class="absolute inset-x-0 top-[134px] overflow-hidden border-y border-[rgba(228,194,123,0.18)] bg-[linear-gradient(180deg,rgba(228,194,123,0.05),rgba(228,194,123,0))] py-3.5 sm:top-[156px]">
    <div class="flex w-max whitespace-nowrap will-change-transform" data-track>
      <span class="pr-2 text-[clamp(20px,3vw,26px)] font-light tracking-[-0.02em] text-[#E7E2CF]">EVERGREEN · MIDWINTER NIGHT · PINE AND CANDLE · WARM HANDS · SLOW FALLING SNOW · </span>
      <span class="pr-2 text-[clamp(20px,3vw,26px)] font-light tracking-[-0.02em] text-[#E7E2CF]">EVERGREEN · MIDWINTER NIGHT · PINE AND CANDLE · WARM HANDS · SLOW FALLING SNOW · </span>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-[52px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#7F8578]">
    <span>GARLAND / MARQUEE 10</span><span class="tabular-nums text-[#E4C27B]" data-read>LIGHTS ON · 09/09 · 1.0×</span>
  </div>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center gap-[7px]">
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(228,194,123,0.38)] bg-[rgba(8,12,9,0.5)] px-2.5 py-[5px] font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#E4C27B]" data-chase aria-pressed="false">Chase</button>
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(200,210,200,0.24)] bg-[rgba(8,12,9,0.5)] px-2.5 py-[5px] font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#AEB4A9]" data-lights>All dark</button>
  </div>
</div>
`;

const twCss = `
.wf-pgm__bulb{position:absolute;width:11px;height:14px;margin-left:-5.5px;border:0;padding:0;cursor:pointer;border-radius:50% 50% 44% 44%;background:radial-gradient(circle at 38% 30%,#FFF3CE,#F0C161 46%,#8E6A28);box-shadow:0 0 12px 3px rgba(240,193,97,0.42),0 0 26px 8px rgba(240,193,97,0.16);transition:background .3s,box-shadow .3s,opacity .3s}
.wf-pgm__bulb::before{content:'';position:absolute;left:50%;top:-5px;width:2px;height:5px;margin-left:-1px;background:#5C5340}
.wf-pgm__bulb[aria-pressed="false"]{background:radial-gradient(circle at 38% 30%,#4A5148,#2B322C 60%,#1A1F1B);box-shadow:none;opacity:.75}
.wf-pgm__bulb:focus-visible{outline:1px solid #E4C27B;outline-offset:3px}
.wf-pgm.is-dark .wf-pgm__bulb{background:radial-gradient(circle at 38% 30%,#4A5148,#2B322C 60%,#1A1F1B);box-shadow:none;opacity:.6}
.wf-pgm.is-chase .wf-pgm__bulb[aria-pressed="true"]{animation:wf-pgm-chase 1.8s linear infinite}
.wf-pgm.is-chase .wf-pgm__bulb[aria-pressed="true"]:nth-child(3n){animation-delay:.2s}
.wf-pgm.is-chase .wf-pgm__bulb[aria-pressed="true"]:nth-child(3n + 2){animation-delay:.4s}
@keyframes wf-pgm-chase{0%,100%{box-shadow:0 0 10px 2px rgba(240,193,97,0.3)}45%{box-shadow:0 0 22px 7px rgba(255,220,150,0.75)}}
.wf-pgm__btn{transition:background .25s,color .25s}
.wf-pgm__btn:hover{background:#E4C27B;color:#171307}
.wf-pgm__btn[aria-pressed="true"]{background:#E4C27B;color:#171307}
.wf-pgm__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const holder = root.querySelector('[data-bulbs]');
  const track = root.querySelector('[data-track]');
  const read = root.querySelector('[data-read]');
  const chase = root.querySelector('[data-chase]');
  const lights = root.querySelector('[data-lights]');
  if (!holder || !track || !canvas) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const COUNT = 9;
  const bulbs = [];
  let lit = COUNT;
  let dark = false;
  let raf = 0;
  let offset = 0;
  let speed = 1;
  let speedTarget = 1;
  let lastX = 0;
  let lastT = 0;

  const ropeY = (t, h) => 22 + Math.sin(Math.PI * Math.min(1, Math.max(0, t))) * (h * 0.34);

  const paintGarland = () => {
    const w = holder.clientWidth;
    const h = holder.clientHeight;
    if (!w || !h) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(116,96,60,.85)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    for (let x = -10; x <= w + 10; x += 8) {
      const y = ropeY(x / w, h);
      if (x === -10) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const greens = ['#1B3527', '#24452F', '#14291C', '#2C5138'];
    for (let x = -6; x <= w + 6; x += 4.5) {
      const t = x / w;
      const y = ropeY(t, h);
      const slope = Math.cos(Math.PI * Math.min(1, Math.max(0, t))) * 0.32;
      const base = Math.atan2(slope, 1);
      const count = 7;
      for (let k = 0; k < count; k += 1) {
        const spread = -0.95 + (k / (count - 1)) * 1.9;
        const angle = base + Math.PI / 2 + spread * 0.72 + Math.sin(x * 0.7 + k) * 0.06;
        const len = 6 + ((k * 7 + x) % 11);
        ctx.strokeStyle = greens[(k + Math.round(x)) % greens.length];
        ctx.lineWidth = 0.9 + (k % 3) * 0.25;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x + Math.cos(angle) * len, y + Math.sin(angle) * len * 0.9);
        ctx.stroke();
      }
      if (Math.round(x) % 27 === 0) {
        const len = 13;
        ctx.strokeStyle = '#31573C';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - Math.cos(base) * len * 0.4, y + len);
        ctx.stroke();
      }
    }
  };

  const buildBulbs = () => {
    holder.innerHTML = '';
    bulbs.length = 0;
    const w = holder.clientWidth;
    const h = holder.clientHeight;
    for (let i = 0; i < COUNT; i += 1) {
      const t = 0.07 + (i / (COUNT - 1)) * 0.86;
      const bulb = document.createElement('button');
      bulb.type = 'button';
      bulb.className = 'wf-pgm__bulb';
      bulb.dataset.bulb = String(i + 1);
      bulb.setAttribute('aria-pressed', 'true');
      bulb.setAttribute('aria-label', 'Bulb ' + (i + 1));
      bulb.style.left = (t * w).toFixed(1) + 'px';
      bulb.style.top = (ropeY(t, h) + 5).toFixed(1) + 'px';
      bulb.addEventListener('click', () => {
        if (dark) return;
        const next = bulb.getAttribute('aria-pressed') !== 'true';
        bulb.setAttribute('aria-pressed', next ? 'true' : 'false');
        lit += next ? 1 : -1;
        paintRead();
      }, { signal: ac.signal });
      holder.appendChild(bulb);
      bulbs.push(bulb);
    }
  };

  const paintRead = () => {
    if (!read) return;
    if (dark) {
      read.textContent = 'LIGHTS OFF · 00/0' + COUNT + ' · ' + speed.toFixed(1) + '×';
      return;
    }
    read.textContent = 'LIGHTS ON · ' + String(lit).padStart(2, '0') + '/0' + COUNT + ' · ' + speed.toFixed(1) + '×';
  };

  const loop = () => {
    speed += (speedTarget - speed) * 0.05;
    speedTarget += (1 - speedTarget) * 0.02;
    offset += speed * 0.55;
    const half = track.scrollWidth / 2 || 1;
    if (offset >= half) offset -= half;
    track.style.transform = 'translate3d(' + (-offset).toFixed(1) + 'px,0,0)';
    if (read) paintRead();
    raf = requestAnimationFrame(loop);
  };

  root.addEventListener('pointermove', (event) => {
    const now = performance.now();
    const dt = Math.max(10, now - lastT);
    const dx = Math.abs(event.clientX - lastX);
    lastX = event.clientX;
    lastT = now;
    if (lastT) speedTarget = Math.min(3.4, 0.7 + (dx / dt) * 14);
  }, { signal: ac.signal });

  if (chase) {
    chase.addEventListener('click', () => {
      const on = !root.classList.contains('is-chase');
      root.classList.toggle('is-chase', on);
      chase.setAttribute('aria-pressed', on ? 'true' : 'false');
    }, { signal: ac.signal });
  }

  if (lights) {
    lights.addEventListener('click', () => {
      dark = !dark;
      root.classList.toggle('is-dark', dark);
      bulbs.forEach((bulb) => bulb.setAttribute('aria-pressed', 'false'));
      lit = 0;
      lights.textContent = dark ? 'All lit' : 'All dark';
      if (!dark) {
        bulbs.forEach((bulb) => bulb.setAttribute('aria-pressed', 'true'));
        lit = COUNT;
      }
      paintRead();
    }, { signal: ac.signal });
  }

  const resize = () => {
    paintGarland();
    buildBulbs();
  };
  const observer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(holder);
  window.addEventListener('resize', resize, { signal: ac.signal });

  paintGarland();
  buildBulbs();
  paintRead();
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    ac.abort();
    if (observer) observer.disconnect();
    holder.innerHTML = '';
    bulbs.length = 0;
    track.style.transform = '';
    root.classList.remove('is-dark', 'is-chase');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-pgm',
  componentName: 'PineGarlandMarquee'
});

export const mount = component.mount;
export const code = component.code;
export default component;
