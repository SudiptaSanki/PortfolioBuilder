import { define } from '../_kit.js';

/* 11 — Fireplace ember hearth
   A hearth with logs that takes a stoke setting. Heat drives the flame height
   and the ember rate; every extra log lifts the floor temperature. */

export const meta = {
  slug: 'fireplace-ember-hearth',
  name: 'Fireplace ember hearth',
  group: 'Christmas & Advent Interactions',
  blurb: 'A brick hearth that answers the stoke dial: flames stretch, the glow reaches further, and embers rise faster. Add a log and the whole fire holds more heat.',
  hint: 'set the stoke'
};

const html = `
<div class="wf-feh__glow" data-glow aria-hidden="true"></div>
<div class="wf-feh__fire" aria-hidden="true">
  <span class="wf-feh__flame wf-feh__flame--a"></span>
  <span class="wf-feh__flame wf-feh__flame--b"></span>
  <span class="wf-feh__flame wf-feh__flame--c"></span>
  <span class="wf-feh__spark"></span>
</div>
<canvas class="wf-feh__canvas" data-canvas aria-hidden="true"></canvas>
<div class="wf-feh__pile" data-logs aria-hidden="true">
  <span class="wf-feh__log"></span>
  <span class="wf-feh__log wf-feh__log--b"></span>
</div>
<span class="wf-feh__grate" aria-hidden="true"></span>
<div class="wf-feh__hud">
  <span>HEARTH / EMBER 11</span>
  <span class="wf-feh__read" data-read>HEARTH 64° · 2 LOGS</span>
</div>
<div class="wf-feh__foot">
  <span class="wf-feh__label">Stoke</span>
  <input class="wf-feh__range" type="range" min="10" max="100" step="1" value="64" data-heat aria-label="Stoke" />
  <button type="button" class="wf-feh__btn" data-add>Add log</button>
</div>
`;

const css = `
.wf-feh{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F5EBDC;
  background:radial-gradient(120% 110% at 50% 108%,#2A1A12 0%,#150E0A 46%,#080605 82%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;--heat:64}
.wf-feh *,.wf-feh *::before,.wf-feh *::after{box-sizing:border-box}
.wf-feh__glow{position:absolute;left:50%;bottom:22px;width:70%;height:62%;transform:translateX(-50%);
  background:radial-gradient(50% 60% at 50% 88%,rgba(255,158,62,.5),rgba(255,110,30,.16) 46%,transparent 72%);
  filter:blur(14px);opacity:calc(.2 + var(--heat) * .007);transition:opacity .5s}
.wf-feh__fire{position:absolute;left:50%;bottom:44px;width:190px;height:150px;transform:translateX(-50%);
  transform-origin:bottom center;scale:calc(.72 + var(--heat) * .0045);transition:scale .5s cubic-bezier(.2,.9,.2,1)}
.wf-feh__flame{position:absolute;bottom:0;border-radius:50% 50% 46% 46% / 62% 62% 38% 38%;
  background:radial-gradient(60% 70% at 50% 78%,#FFF0BF 0%,#FFC24F 34%,#FF8B2C 62%,rgba(214,70,18,.2) 100%);
  filter:blur(2px);transform-origin:bottom center;animation:wf-feh-flicker 2.2s ease-in-out infinite alternate}
.wf-feh__flame--a{left:40px;width:74px;height:132px;opacity:.92;animation-delay:-.4s}
.wf-feh__flame--b{left:86px;width:58px;height:104px;opacity:.82;animation-delay:-1.1s;animation-duration:1.7s}
.wf-feh__flame--c{left:16px;width:46px;height:86px;opacity:.7;animation-delay:-.7s;animation-duration:1.4s}
.wf-feh__spark{position:absolute;left:47%;bottom:26px;width:52px;height:60px;border-radius:50%;
  background:radial-gradient(circle,#FFE7A8,rgba(255,170,60,.4) 52%,transparent 72%);filter:blur(4px);
  animation:wf-feh-pulse 2.6s ease-in-out infinite}
@keyframes wf-feh-flicker{
  0%{transform:scale(1,1) translateX(0) skewX(0deg)}
  38%{transform:scale(.94,1.08) translateX(-3px) skewX(2deg)}
  70%{transform:scale(1.06,.95) translateX(2px) skewX(-2.5deg)}
  100%{transform:scale(.97,1.03) translateX(0) skewX(1deg)}}
@keyframes wf-feh-pulse{0%,100%{opacity:.55;transform:scale(.94)}50%{opacity:.9;transform:scale(1.06)}}
.wf-feh__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.wf-feh__pile{position:absolute;left:50%;bottom:30px;width:186px;height:44px;transform:translateX(-50%)}
.wf-feh__log{position:absolute;left:8px;bottom:0;width:132px;height:20px;border-radius:10px;
  background:linear-gradient(180deg,#5A3B24,#3A2415 60%,#24150C);
  box-shadow:inset 0 3px 6px rgba(255,150,70,.22),0 6px 12px rgba(0,0,0,.6)}
.wf-feh__log--b{left:34px;bottom:16px;width:118px;height:18px;transform:rotate(-5deg);opacity:.95}
.wf-feh__log::after{content:'';position:absolute;left:10px;right:10px;top:5px;height:2px;border-radius:2px;
  background:linear-gradient(90deg,rgba(255,190,110,.7),rgba(255,120,40,.15))}
.wf-feh__grate{position:absolute;left:50%;bottom:14px;width:230px;height:10px;transform:translateX(-50%);
  background:linear-gradient(180deg,#2A2118,#120D09);border-top:1px solid rgba(255,170,90,.22)}
.wf-feh__grate::before,.wf-feh__grate::after{content:'';position:absolute;bottom:-14px;width:2px;height:16px;
  background:#1A1310}
.wf-feh__grate::before{left:24px}.wf-feh__grate::after{right:24px}
.wf-feh__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#9A7B62;pointer-events:none}
.wf-feh__read{color:#FFC98A;font-variant-numeric:tabular-nums}
.wf-feh__foot{position:absolute;left:20px;right:20px;bottom:0;display:flex;align-items:center;gap:10px;padding-bottom:2px}
.wf-feh__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;
  color:#9A7B62;text-transform:uppercase}
.wf-feh__range{flex:1;appearance:none;-webkit-appearance:none;height:22px;background:transparent;cursor:pointer}
.wf-feh__range::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,#6B3B1E,#FFB05E)}
.wf-feh__range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:10px;height:10px;margin-top:-4px;
  border-radius:50%;background:#FFD79A;box-shadow:0 0 10px rgba(255,160,70,.8)}
.wf-feh__range::-moz-range-track{height:2px;background:#6B3B1E}
.wf-feh__range::-moz-range-thumb{width:10px;height:10px;border:0;border-radius:50%;background:#FFD79A}
.wf-feh__range:focus-visible{outline:1px solid #FFB05E;outline-offset:3px}
.wf-feh__btn{appearance:none;cursor:pointer;min-height:28px;padding:5px 9px;border:1px solid rgba(255,176,94,.36);
  background:rgba(20,12,8,.6);color:#FFC98A;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.13em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-feh__btn:hover{background:#FFC98A;color:#20120A}
.wf-feh__btn:focus-visible{outline:1px solid #FFC98A;outline-offset:2px}
.wf-feh.is-stoked .wf-feh__glow{opacity:1}
@media (max-width:480px){.wf-feh__fire{width:160px;bottom:42px}.wf-feh__pile{width:160px}}
`;

const twHtml = `
<div class="wf-feh relative h-full min-h-[300px] w-full overflow-hidden bg-[#0A0705] font-sans text-[#F5EBDC]">
  <div class="wf-feh__glow absolute bottom-[22px] left-1/2 h-[62%] w-[70%] -translate-x-1/2" data-glow aria-hidden="true"></div>
  <div class="wf-feh__fire absolute bottom-11 left-1/2 h-[150px] w-[190px] -translate-x-1/2" aria-hidden="true">
    <span class="wf-feh__flame wf-feh__flame--a absolute bottom-0 left-10 h-[132px] w-[74px] opacity-90"></span>
    <span class="wf-feh__flame wf-feh__flame--b absolute bottom-0 left-[86px] h-[104px] w-[58px] opacity-80"></span>
    <span class="wf-feh__flame wf-feh__flame--c absolute bottom-0 left-4 h-[86px] w-[46px] opacity-70"></span>
    <span class="wf-feh__spark absolute bottom-[26px] left-[47%] h-[60px] w-[52px] rounded-full"></span>
  </div>
  <canvas class="pointer-events-none absolute inset-0 block h-full w-full" data-canvas aria-hidden="true"></canvas>
  <div class="absolute bottom-[30px] left-1/2 h-11 w-[186px] -translate-x-1/2" data-logs aria-hidden="true">
    <span class="wf-feh__log absolute bottom-0 left-2 h-5 w-[132px] rounded-[10px]"></span>
    <span class="wf-feh__log wf-feh__log--b absolute bottom-4 left-[34px] h-[18px] w-[118px] -rotate-[5deg] opacity-95"></span>
  </div>
  <span class="wf-feh__grate absolute bottom-3.5 left-1/2 h-2.5 w-[230px] -translate-x-1/2" aria-hidden="true"></span>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#9A7B62]">
    <span>HEARTH / EMBER 11</span><span class="tabular-nums text-[#FFC98A]" data-read>HEARTH 64° · 2 LOGS</span>
  </div>
  <div class="absolute inset-x-5 bottom-0 flex items-center gap-2.5 pb-0.5">
    <span class="font-mono text-[7.5px] uppercase tracking-[0.18em] text-[#9A7B62]">Stoke</span>
    <input class="h-[22px] flex-1 cursor-pointer appearance-none bg-transparent" type="range" min="10" max="100" step="1" value="64" data-heat aria-label="Stoke" />
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(255,176,94,0.36)] bg-[rgba(20,12,8,0.6)] px-[9px] py-[5px] font-mono text-[7.5px] uppercase tracking-[0.13em] text-[#FFC98A]" data-add>Add log</button>
  </div>
</div>
`;

const twCss = `
.wf-feh__glow{background:radial-gradient(50% 60% at 50% 88%,rgba(255,158,62,0.5),rgba(255,110,30,0.16) 46%,transparent 72%);filter:blur(14px);opacity:calc(.2 + var(--heat,64) * .007);transition:opacity .5s}
.wf-feh__fire{transform-origin:bottom center;scale:calc(.72 + var(--heat,64) * .0045);transition:scale .5s cubic-bezier(.2,.9,.2,1)}
.wf-feh__flame{border-radius:50% 50% 46% 46% / 62% 62% 38% 38%;background:radial-gradient(60% 70% at 50% 78%,#FFF0BF 0%,#FFC24F 34%,#FF8B2C 62%,rgba(214,70,18,0.2) 100%);filter:blur(2px);transform-origin:bottom center;animation:wf-feh-flicker 2.2s ease-in-out infinite alternate}
.wf-feh__flame--a{animation-delay:-.4s}
.wf-feh__flame--b{animation-delay:-1.1s;animation-duration:1.7s}
.wf-feh__flame--c{animation-delay:-.7s;animation-duration:1.4s}
.wf-feh__spark{background:radial-gradient(circle,#FFE7A8,rgba(255,170,60,0.4) 52%,transparent 72%);filter:blur(4px);animation:wf-feh-pulse 2.6s ease-in-out infinite}
.wf-feh__log{background:linear-gradient(180deg,#5A3B24,#3A2415 60%,#24150C);box-shadow:inset 0 3px 6px rgba(255,150,70,0.22),0 6px 12px rgba(0,0,0,0.6)}
.wf-feh__log::after{content:'';position:absolute;left:10px;right:10px;top:5px;height:2px;border-radius:2px;background:linear-gradient(90deg,rgba(255,190,110,0.7),rgba(255,120,40,0.15))}
.wf-feh__grate{background:linear-gradient(180deg,#2A2118,#120D09);border-top:1px solid rgba(255,170,90,0.22)}
.wf-feh__grate::before,.wf-feh__grate::after{content:'';position:absolute;bottom:-14px;width:2px;height:16px;background:#1A1310}
.wf-feh__grate::before{left:24px}.wf-feh__grate::after{right:24px}
.wf-feh__range::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,#6B3B1E,#FFB05E)}
.wf-feh__range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:10px;height:10px;margin-top:-4px;border-radius:50%;background:#FFD79A;box-shadow:0 0 10px rgba(255,160,70,0.8)}
.wf-feh__range::-moz-range-track{height:2px;background:#6B3B1E}
.wf-feh__range::-moz-range-thumb{width:10px;height:10px;border:0;border-radius:50%;background:#FFD79A}
.wf-feh__range:focus-visible{outline:1px solid #FFB05E;outline-offset:3px}
.wf-feh__btn{transition:background .25s,color .25s}
.wf-feh__btn:hover{background:#FFC98A;color:#20120A}
.wf-feh__btn:focus-visible{outline:1px solid #FFC98A;outline-offset:2px}
.wf-feh.is-stoked .wf-feh__glow{opacity:1}
@keyframes wf-feh-flicker{
  0%{transform:scale(1,1) translateX(0) skewX(0deg)}
  38%{transform:scale(.94,1.08) translateX(-3px) skewX(2deg)}
  70%{transform:scale(1.06,.95) translateX(2px) skewX(-2.5deg)}
  100%{transform:scale(.97,1.03) translateX(0) skewX(1deg)}}
@keyframes wf-feh-pulse{0%,100%{opacity:.55;transform:scale(.94)}50%{opacity:.9;transform:scale(1.06)}}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const range = root.querySelector('[data-heat]');
  const read = root.querySelector('[data-read]');
  const add = root.querySelector('[data-add]');
  const pile = root.querySelector('[data-logs]');
  if (!canvas || !canvas.getContext) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  let width = 0;
  let height = 0;
  let heat = 64;
  let logs = 2;
  let raf = 0;
  let embers = [];
  let acc = 0;

  const resize = () => {
    const rect = root.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  };

  const paintRead = () => {
    if (read) read.textContent = 'HEARTH ' + heat + '° · ' + logs + (logs === 1 ? ' LOG' : ' LOGS');
  };

  const apply = () => {
    root.style.setProperty('--heat', String(heat));
    root.classList.toggle('is-stoked', heat > 82);
    paintRead();
  };

  const frame = () => {
    ctx.clearRect(0, 0, width, height);
    const rate = 0.12 + (heat / 100) * 0.85;
    acc += rate;
    while (acc >= 1) {
      acc -= 1;
      const spread = 46 + heat * 0.6;
      embers.push({
        x: width / 2 + (Math.random() - 0.5) * spread,
        y: height - 58 - Math.random() * 26,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -(0.4 + Math.random() * 0.9) * (0.6 + heat / 120),
        r: 0.6 + Math.random() * 1.5,
        life: 1,
        flick: Math.random() * 6.28
      });
    }
    for (let i = embers.length - 1; i >= 0; i -= 1) {
      const e = embers[i];
      e.x += e.vx + Math.sin(e.flick + e.y * 0.05) * 0.28;
      e.y += e.vy;
      e.life -= 0.008;
      if (e.life <= 0) {
        embers.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = Math.max(0, e.life) * (0.55 + 0.45 * Math.sin(e.flick + e.y * 0.08));
      ctx.fillStyle = e.life > 0.55 ? '#FFD48A' : '#FF8A3C';
      ctx.beginPath();
      ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    raf = requestAnimationFrame(frame);
  };

  if (range) {
    range.addEventListener('input', () => {
      heat = Number(range.value);
      apply();
    }, { signal: ac.signal });
  }

  if (add && pile) {
    add.addEventListener('click', () => {
      if (logs >= 3) {
        heat = Math.min(100, heat + 8);
        apply();
        return;
      }
      logs += 1;
      const log = document.createElement('span');
      log.className = 'wf-feh__log';
      log.style.left = '18px';
      log.style.bottom = '28px';
      log.style.width = '104px';
      log.style.transform = 'rotate(7deg)';
      pile.appendChild(log);
      heat = Math.min(100, heat + 12);
      apply();
    }, { signal: ac.signal });
  }

  const observer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(root);
  window.addEventListener('resize', resize, { signal: ac.signal });

  resize();
  apply();
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    ac.abort();
    if (observer) observer.disconnect();
    embers = [];
    root.classList.remove('is-stoked');
    root.style.removeProperty('--heat');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-feh',
  componentName: 'FireplaceEmberHearth'
});

export const mount = component.mount;
export const code = component.code;
export default component;
