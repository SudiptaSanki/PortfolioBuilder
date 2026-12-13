import { define } from '../_kit.js';

/* 16 — Confetti cannon trigger
   Two brass cannons at the corners, aimed inward. Fire them at three strengths;
   paper petals fall, tumble and stack up the piece count. */

export const meta = {
  slug: 'confetti-cannon-trigger',
  name: 'Confetti cannon trigger',
  group: 'New Year Countdown & Celebration',
  blurb: 'A pair of brass cannons aimed across the room. Three strengths fire different paper loads; every piece tumbles with its own rotation and the tally keeps both shots and pieces.',
  hint: 'fire the cannons'
};

const html = `
<span class="wf-cft__floor" aria-hidden="true"></span>
<span class="wf-cft__litter" data-litter aria-hidden="true"></span>
<span class="wf-cft__cannon wf-cft__cannon--l" aria-hidden="true"><i></i></span>
<span class="wf-cft__cannon wf-cft__cannon--r" aria-hidden="true"><i></i></span>
<canvas class="wf-cft__canvas" data-canvas aria-label="Confetti"></canvas>
<div class="wf-cft__hud">
  <span>CONFETTI / CANNON 16</span>
  <span class="wf-cft__read" data-read>SHOTS 00 · 000 PIECES</span>
</div>
<p class="wf-cft__title">Paper<br /><em>everywhere.</em></p>
<div class="wf-cft__foot">
  <button type="button" class="wf-cft__btn" data-fire>Fire</button>
  <div class="wf-cft__modes" role="group" aria-label="Confetti strength">
    <button type="button" class="wf-cft__mode" data-mode="soft" aria-pressed="false">Soft</button>
    <button type="button" class="wf-cft__mode" data-mode="party" aria-pressed="true">Party</button>
    <button type="button" class="wf-cft__mode" data-mode="finale" aria-pressed="false">Finale</button>
  </div>
</div>
`;

const css = `
.wf-cft{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F4EFE3;
  background:radial-gradient(120% 100% at 50% -10%,#1A1720 0%,#100E14 46%,#070609 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.wf-cft *,.wf-cft *::before,.wf-cft *::after{box-sizing:border-box}
.wf-cft__floor{position:absolute;left:0;right:0;bottom:0;height:22%;
  background:linear-gradient(180deg,rgba(228,194,123,.08),rgba(10,8,12,.6) 60%,#080609);
  border-top:1px solid rgba(228,194,123,.12)}
.wf-cft__cannon{position:absolute;bottom:26px;width:64px;height:34px;border-radius:3px;
  background:linear-gradient(180deg,#8E7440,#5E4B24 46%,#3A2E15);
  box-shadow:0 10px 18px -8px rgba(0,0,0,.9),inset 0 1px 0 rgba(255,226,168,.4)}
.wf-cft__cannon i{position:absolute;top:-6px;width:22px;height:10px;border-radius:50%;
  background:radial-gradient(circle at 50% 40%,#1A1410,#0C0908)}
.wf-cft__cannon--l{left:14px;transform:rotate(-24deg)}
.wf-cft__cannon--l i{right:-4px}
.wf-cft__cannon--r{right:14px;transform:rotate(24deg)}
.wf-cft__cannon--r i{left:-4px}
.wf-cft__litter{position:absolute;left:0;right:0;bottom:0;height:56px;pointer-events:none}
.wf-cft__scrap{position:absolute;width:5px;height:8px;opacity:.8;box-shadow:0 1px 2px rgba(0,0,0,.6)}
.wf-cft__canvas{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none}
.wf-cft__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#807A87;pointer-events:none}
.wf-cft__read{color:#E8C48B;font-variant-numeric:tabular-nums}
.wf-cft__title{position:absolute;left:22px;bottom:66px;margin:0;font-size:clamp(23px,3.7vw,31px);font-weight:500;
  line-height:.95;letter-spacing:-.045em;pointer-events:none}
.wf-cft__title em{font-style:normal;font-weight:300;color:#E8C48B}
.wf-cft__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;gap:9px}
.wf-cft__btn{appearance:none;cursor:pointer;min-height:30px;padding:6px 14px;border:1px solid rgba(232,196,139,.44);
  background:linear-gradient(180deg,rgba(232,196,139,.18),rgba(232,196,139,.04));color:#F1DDB4;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase;
  transition:background .25s,color .25s}
.wf-cft__btn:hover{background:#E8C48B;color:#191307}
.wf-cft__btn:focus-visible{outline:1px solid #E8C48B;outline-offset:2px}
.wf-cft__modes{display:flex;margin-left:auto;border:1px solid rgba(210,200,220,.18)}
.wf-cft__mode{appearance:none;border:0;background:transparent;cursor:pointer;min-height:28px;padding:5px 8px;
  color:#8C8794;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;
  text-transform:uppercase;transition:color .2s,background .2s}
.wf-cft__mode[aria-pressed="true"]{background:#EDE6D6;color:#141019}
.wf-cft__mode:focus-visible{outline:1px solid #E8C48B;outline-offset:-1px}
@media (max-width:480px){.wf-cft__title{bottom:50px;font-size:22px}.wf-cft__mode{padding:5px 6px}}
`;

const twHtml = `
<div class="wf-cft relative h-full min-h-[300px] w-full overflow-hidden bg-[#0A0810] font-sans text-[#F4EFE3]">
  <span class="absolute inset-x-0 bottom-0 h-[22%] border-t border-[rgba(228,194,123,0.12)] bg-[linear-gradient(180deg,rgba(228,194,123,0.08),rgba(10,8,12,0.6)_60%,#080609)]" aria-hidden="true"></span>
  <span class="absolute inset-x-0 bottom-0 h-14 pointer-events-none" data-litter aria-hidden="true"></span>
  <span class="wf-cft__cannon wf-cft__cannon--l absolute bottom-[26px] left-3.5 h-[34px] w-16 -rotate-[24deg]" aria-hidden="true"><i></i></span>
  <span class="wf-cft__cannon wf-cft__cannon--r absolute bottom-[26px] right-3.5 h-[34px] w-16 rotate-[24deg]" aria-hidden="true"><i></i></span>
  <canvas class="pointer-events-none absolute inset-0 block h-full w-full" data-canvas aria-label="Confetti"></canvas>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#807A87]">
    <span>CONFETTI / CANNON 16</span><span class="tabular-nums text-[#E8C48B]" data-read>SHOTS 00 · 000 PIECES</span>
  </div>
  <p class="pointer-events-none absolute bottom-[66px] left-[22px] m-0 text-[clamp(23px,3.7vw,31px)] font-medium leading-[0.95] tracking-[-0.045em]">Paper<br /><em class="font-light not-italic text-[#E8C48B]">everywhere.</em></p>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center gap-2">
    <button type="button" class="min-h-[30px] cursor-pointer border border-[rgba(232,196,139,0.44)] bg-[linear-gradient(180deg,rgba(232,196,139,0.18),rgba(232,196,139,0.04))] px-3.5 py-1.5 font-mono text-[8px] uppercase tracking-[0.16em] text-[#F1DDB4]" data-fire>Fire</button>
    <div class="ml-auto flex border border-[rgba(210,200,220,0.18)]" role="group" aria-label="Confetti strength">
      <button type="button" class="wf-cft__mode min-h-[28px] cursor-pointer border-0 bg-transparent px-2 py-[5px] font-mono text-[7px] uppercase tracking-[0.12em] text-[#8C8794]" data-mode="soft" aria-pressed="false">Soft</button>
      <button type="button" class="wf-cft__mode min-h-[28px] cursor-pointer border-0 bg-transparent px-2 py-[5px] font-mono text-[7px] uppercase tracking-[0.12em] text-[#8C8794]" data-mode="party" aria-pressed="true">Party</button>
      <button type="button" class="wf-cft__mode min-h-[28px] cursor-pointer border-0 bg-transparent px-2 py-[5px] font-mono text-[7px] uppercase tracking-[0.12em] text-[#8C8794]" data-mode="finale" aria-pressed="false">Finale</button>
    </div>
  </div>
</div>
`;

const twCss = `
.wf-cft__cannon{background:linear-gradient(180deg,#8E7440,#5E4B24 46%,#3A2E15);box-shadow:0 10px 18px -8px rgba(0,0,0,0.9),inset 0 1px 0 rgba(255,226,168,0.4);border-radius:3px}
.wf-cft__cannon i{position:absolute;top:-6px;width:22px;height:10px;border-radius:50%;background:radial-gradient(circle at 50% 40%,#1A1410,#0C0908)}
.wf-cft__cannon--l i{right:-4px}
.wf-cft__cannon--r i{left:-4px}
.wf-cft__btn{transition:background .25s,color .25s}
.wf-cft__btn:hover{background:#E8C48B;color:#191307}
.wf-cft__btn:focus-visible{outline:1px solid #E8C48B;outline-offset:2px}
.wf-cft__scrap{position:absolute;width:5px;height:8px;opacity:.8;box-shadow:0 1px 2px rgba(0,0,0,0.6)}
.wf-cft__mode{transition:color .2s,background .2s}
.wf-cft__mode[aria-pressed="true"]{background:#EDE6D6;color:#141019}
.wf-cft__mode:focus-visible{outline:1px solid #E8C48B;outline-offset:-1px}
`;

function setup(root) {
  const canvas = root.querySelector('[data-canvas]');
  const read = root.querySelector('[data-read]');
  const fire = root.querySelector('[data-fire]');
  const modes = Array.from(root.querySelectorAll('[data-mode]'));
  if (!canvas || !canvas.getContext) return () => {};
  const ctx = canvas.getContext('2d');
  const ac = new AbortController();
  const COLORS = ['#F0C46A', '#E86A72', '#8FD6C6', '#F4EFE3', '#B79CE0', '#E89A4E'];
  const LOAD = { soft: 44, party: 90, finale: 160 };
  let width = 0;
  let height = 0;
  let raf = 0;
  let shots = 0;
  let pieces = [];
  let mode = 'party';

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
    if (read) read.textContent = 'SHOTS ' + String(shots).padStart(2, '0') + ' · ' + String(pieces.length).padStart(3, '0') + ' PIECES';
    root.dataset.shots = String(shots);
    root.dataset.pieces = String(pieces.length);
  };

  const fireOne = (side) => {
    const total = LOAD[mode];
    const perCannon = Math.max(8, Math.round(total / 2));
    const originX = side === 'l' ? width * 0.06 : width * 0.94;
    const originY = height - 46;
    const dirX = side === 'l' ? 1 : -1;
    for (let i = 0; i < perCannon; i += 1) {
      const spread = (Math.random() - 0.5) * 0.9;
      const speed = 6 + Math.random() * 7;
      pieces.push({
        x: originX,
        y: originY,
        vx: dirX * speed * Math.cos(spread) * (0.6 + Math.random() * 0.6),
        vy: -speed * (0.8 + Math.random() * 0.5),
        w: 3 + Math.random() * 5,
        h: 5 + Math.random() * 7,
        rot: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.34,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        life: 1
      });
    }
  };

  const go = () => {
    shots += 1;
    fireOne('l');
    fireOne('r');
    paintRead();
  };

  const frame = () => {
    ctx.clearRect(0, 0, width, height);
    for (let i = pieces.length - 1; i >= 0; i -= 1) {
      const p = pieces[i];
      p.vy += 0.2;
      p.vx *= 0.995;
      p.x += p.vx;
      p.y += p.vy;
      p.rot += p.spin;
      if (p.y > height + 30) {
        pieces.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 0.92;
      const squash = Math.abs(Math.cos(p.rot * 1.4));
      ctx.fillRect(-p.w / 2, (-p.h * squash) / 2, p.w, Math.max(1.4, p.h * squash));
      ctx.restore();
    }
    ctx.globalAlpha = 1;
    if (pieces.length % 9 === 0) paintRead();
    raf = requestAnimationFrame(frame);
  };

  fire.addEventListener('click', go, { signal: ac.signal });

  modes.forEach((button) => {
    button.addEventListener('click', () => {
      mode = button.dataset.mode;
      modes.forEach((item) => item.setAttribute('aria-pressed', item === button ? 'true' : 'false'));
    }, { signal: ac.signal });
  });

  const litter = root.querySelector('[data-litter]');
  if (litter) {
    for (let i = 0; i < 16; i += 1) {
      const scrap = document.createElement('span');
      scrap.className = 'wf-cft__scrap';
      scrap.style.left = (4 + Math.random() * 92).toFixed(1) + '%';
      scrap.style.bottom = (2 + Math.random() * 26).toFixed(1) + 'px';
      scrap.style.background = COLORS[i % COLORS.length];
      scrap.style.transform = 'rotate(' + (Math.random() * 180 - 90).toFixed(0) + 'deg)';
      scrap.style.opacity = (0.45 + Math.random() * 0.4).toFixed(2);
      litter.appendChild(scrap);
    }
  }

  const observer = 'ResizeObserver' in window ? new ResizeObserver(resize) : null;
  if (observer) observer.observe(root);
  window.addEventListener('resize', resize, { signal: ac.signal });

  resize();
  paintRead();
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    ac.abort();
    if (observer) observer.disconnect();
    pieces = [];
    ctx.clearRect(0, 0, canvas.width, canvas.height);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-cft',
  componentName: 'ConfettiCannonTrigger'
});

export const mount = component.mount;
export const code = component.code;
export default component;
