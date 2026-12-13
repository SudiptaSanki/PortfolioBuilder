import { define } from '../_kit.js';

/* 17 — Ball drop progress rail
   The Times Square ball on its mast, driven by a progress rail. Drag it or run
   the drop; at the bottom the rail turns and the banner arrives. */

export const meta = {
  slug: 'ball-drop-progress-rail',
  name: 'Ball drop progress rail',
  group: 'New Year Countdown & Celebration',
  blurb: 'The midnight ball on a lit mast, driven by a rail you can scrub or drop. Ticks count the last sixty seconds; at the bottom the night turns over and the banner lands.',
  hint: 'scrub or drop'
};

const html = `
<div class="wf-bdr__copy">
  <p class="wf-bdr__eyebrow">ONE TIMES SQUARE / 23:59</p>
  <h3 class="wf-bdr__title">The ball<br /><em>comes down.</em></h3>
  <p class="wf-bdr__read" data-read>BALL 000% · T-60</p>
</div>
<div class="wf-bdr__rig" aria-hidden="true">
  <span class="wf-bdr__mast"></span>
  <span class="wf-bdr__track"></span>
  <span class="wf-bdr__ball" data-ball><i></i></span>
  <span class="wf-bdr__marks">
    <b>60</b><b>45</b><b>30</b><b>15</b><b>01</b>
  </span>
</div>
<p class="wf-bdr__banner" data-banner aria-hidden="true">HAPPY NEW YEAR</p>
<div class="wf-bdr__foot">
  <input class="wf-bdr__range" type="range" min="0" max="100" step="1" value="0" data-progress aria-label="Ball progress" />
  <button type="button" class="wf-bdr__btn" data-drop>Drop</button>
</div>
<div class="wf-bdr__hud">
  <span>BALL / RAIL 17</span>
  <span>SCENE · MIDTOWN</span>
</div>
`;

const css = `
.wf-bdr{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F3EFE4;
  background:radial-gradient(120% 100% at 20% 0%,#161A24 0%,#0C0F16 48%,#05070A 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.wf-bdr *,.wf-bdr *::before,.wf-bdr *::after{box-sizing:border-box}
.wf-bdr::before{content:'';position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(90deg,rgba(228,194,123,.04) 0 1px,transparent 1px 56px)}
.wf-bdr__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#6E7585;pointer-events:none}
.wf-bdr__copy{position:absolute;left:22px;top:52px;max-width:58%}
.wf-bdr__eyebrow{margin:0 0 8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.2em;color:#7E8598}
.wf-bdr__title{margin:0 0 12px;font-size:clamp(23px,3.7vw,31px);font-weight:500;line-height:.95;letter-spacing:-.045em}
.wf-bdr__title em{font-style:normal;font-weight:300;color:#E4C27B}
.wf-bdr__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.13em;
  color:#D9C68C;font-variant-numeric:tabular-nums}
.wf-bdr__rig{position:absolute;right:38px;top:38px;bottom:56px;width:76px}
.wf-bdr__mast{position:absolute;left:50%;top:0;width:3px;height:14px;margin-left:-1.5px;
  background:linear-gradient(180deg,#3B4250,#20252E)}
.wf-bdr__track{position:absolute;left:50%;top:14px;bottom:0;width:1px;margin-left:-.5px;
  background:repeating-linear-gradient(180deg,rgba(201,214,232,.36) 0 3px,transparent 3px 9px)}
.wf-bdr__ball{position:absolute;left:50%;top:14px;width:34px;height:34px;margin-left:-17px;border-radius:50%;
  background:radial-gradient(circle at 34% 28%,#FFF4D2,#F0C46A 42%,#B7862F 74%,#6B4A13);
  box-shadow:0 0 20px 6px rgba(240,196,106,.35),inset -4px -6px 10px rgba(0,0,0,.4);
  transform:translate3d(0,0,0);transition:transform .12s linear;z-index:2}
.wf-bdr__ball i{position:absolute;inset:6px;border-radius:50%;
  background:repeating-conic-gradient(from 0deg,rgba(255,255,255,.5) 0 6deg,transparent 6deg 14deg);opacity:.5}
.wf-bdr__marks{position:absolute;left:0;right:0;top:14px;bottom:0}
.wf-bdr__marks b{position:absolute;right:calc(50% + 24px);font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.08em;color:#6C7488;font-weight:400}
.wf-bdr__marks b:nth-child(1){top:0}
.wf-bdr__marks b:nth-child(2){top:25%}
.wf-bdr__marks b:nth-child(3){top:50%}
.wf-bdr__marks b:nth-child(4){top:75%}
.wf-bdr__marks b:nth-child(5){top:calc(100% - 9px)}
.wf-bdr__marks b::after{content:'';position:absolute;left:calc(100% + 5px);top:50%;width:7px;height:1px;
  background:rgba(201,214,232,.3)}
.wf-bdr__banner{position:absolute;left:0;right:0;top:38%;margin:0;text-align:center;
  font-size:clamp(20px,3.2vw,27px);font-weight:500;letter-spacing:.02em;color:#FFE9B8;
  text-shadow:0 0 22px rgba(228,194,123,.5);opacity:0;transform:translateY(10px);
  transition:opacity .6s,transform .6s;pointer-events:none}
.wf-bdr__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;gap:10px}
.wf-bdr__range{flex:1;appearance:none;-webkit-appearance:none;height:22px;background:transparent;cursor:pointer}
.wf-bdr__range::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,#3A4150,#E4C27B)}
.wf-bdr__range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:11px;height:11px;margin-top:-4.5px;
  border-radius:50%;background:#F3DFAC;box-shadow:0 0 9px rgba(228,194,123,.8)}
.wf-bdr__range::-moz-range-track{height:2px;background:#3A4150}
.wf-bdr__range::-moz-range-thumb{width:11px;height:11px;border:0;border-radius:50%;background:#F3DFAC}
.wf-bdr__range:focus-visible{outline:1px solid #E4C27B;outline-offset:3px}
.wf-bdr__btn{appearance:none;cursor:pointer;min-height:30px;padding:6px 12px;border:1px solid rgba(228,194,123,.4);
  background:rgba(8,10,14,.6);color:#E4C27B;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-bdr__btn:hover{background:#E4C27B;color:#171307}
.wf-bdr__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-bdr.is-midnight .wf-bdr__banner{opacity:1;transform:translateY(0)}
.wf-bdr.is-midnight .wf-bdr__track{background:rgba(228,194,123,.5)}
.wf-bdr.is-midnight .wf-bdr__ball{box-shadow:0 0 30px 12px rgba(240,196,106,.6)}
@media (max-width:520px){.wf-bdr__rig{right:20px;top:44px;bottom:52px;width:56px}.wf-bdr__copy{max-width:52%}
  .wf-bdr__marks b{right:calc(50% + 20px)}}
`;

const twHtml = `
<div class="wf-bdr relative h-full min-h-[300px] w-full overflow-hidden bg-[#070A0F] font-sans text-[#F3EFE4]">
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#6E7585]">
    <span>BALL / RAIL 17</span><span>SCENE · MIDTOWN</span>
  </div>
  <div class="absolute left-[22px] top-[52px] max-w-[58%]">
    <p class="mb-2 mt-0 font-mono text-[7px] tracking-[0.2em] text-[#7E8598]">ONE TIMES SQUARE / 23:59</p>
    <h3 class="mb-3 mt-0 text-[clamp(23px,3.7vw,31px)] font-medium leading-[0.95] tracking-[-0.045em]">The ball<br /><em class="font-light not-italic text-[#E4C27B]">comes down.</em></h3>
    <p class="m-0 font-mono text-[8.5px] tabular-nums tracking-[0.13em] text-[#D9C68C]" data-read>BALL 000% · T-60</p>
  </div>
  <div class="absolute bottom-14 right-5 top-[44px] w-14 sm:right-[38px] sm:top-[38px] sm:w-[76px]" aria-hidden="true">
    <span class="absolute left-1/2 top-0 -ml-[1.5px] h-3.5 w-[3px] bg-[linear-gradient(180deg,#3B4250,#20252E)]"></span>
    <span class="absolute bottom-0 left-1/2 top-3.5 -ml-px w-px bg-[repeating-linear-gradient(180deg,rgba(201,214,232,0.36)_0_3px,transparent_3px_9px)]"></span>
    <span class="wf-bdr__ball absolute left-1/2 top-3.5 -ml-[17px] h-[34px] w-[34px] rounded-full" data-ball><i></i></span>
    <span class="absolute inset-x-0 bottom-0 top-3.5">
      <b class="absolute right-[calc(50%+20px)] top-0 font-mono text-[6.5px] font-normal tracking-[0.08em] text-[#6C7488]">60</b>
      <b class="absolute right-[calc(50%+20px)] top-1/4 font-mono text-[6.5px] font-normal tracking-[0.08em] text-[#6C7488]">45</b>
      <b class="absolute right-[calc(50%+20px)] top-1/2 font-mono text-[6.5px] font-normal tracking-[0.08em] text-[#6C7488]">30</b>
      <b class="absolute right-[calc(50%+20px)] top-3/4 font-mono text-[6.5px] font-normal tracking-[0.08em] text-[#6C7488]">15</b>
      <b class="absolute bottom-[9px] right-[calc(50%+20px)] font-mono text-[6.5px] font-normal tracking-[0.08em] text-[#6C7488]">01</b>
    </span>
  </div>
  <p class="pointer-events-none absolute inset-x-0 top-[38%] m-0 -translate-y-0 text-center text-[clamp(20px,3.2vw,27px)] font-medium tracking-[0.02em] text-[#FFE9B8] opacity-0" data-banner aria-hidden="true">HAPPY NEW YEAR</p>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center gap-2.5">
    <input class="h-[22px] flex-1 cursor-pointer appearance-none bg-transparent" type="range" min="0" max="100" step="1" value="0" data-progress aria-label="Ball progress" />
    <button type="button" class="min-h-[30px] cursor-pointer border border-[rgba(228,194,123,0.4)] bg-[rgba(8,10,14,0.6)] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.15em] text-[#E4C27B]" data-drop>Drop</button>
  </div>
</div>
`;

const twCss = `
.wf-bdr__ball{background:radial-gradient(circle at 34% 28%,#FFF4D2,#F0C46A 42%,#B7862F 74%,#6B4A13);box-shadow:0 0 20px 6px rgba(240,196,106,0.35),inset -4px -6px 10px rgba(0,0,0,0.4);transform:translate3d(0,0,0);transition:transform .12s linear;z-index:2}
.wf-bdr__ball i{position:absolute;inset:6px;border-radius:50%;background:repeating-conic-gradient(from 0deg,rgba(255,255,255,0.5) 0 6deg,transparent 6deg 14deg);opacity:.5}
[data-banner]{transition:opacity .6s,transform .6s;transform:translateY(10px)}
.wf-bdr.is-midnight [data-banner]{opacity:1;transform:translateY(0)}
.wf-bdr.is-midnight .wf-bdr__ball{box-shadow:0 0 30px 12px rgba(240,196,106,0.6)}
.wf-bdr__range::-webkit-slider-runnable-track{height:2px;background:linear-gradient(90deg,#3A4150,#E4C27B)}
.wf-bdr__range::-webkit-slider-thumb{appearance:none;-webkit-appearance:none;width:11px;height:11px;margin-top:-4.5px;border-radius:50%;background:#F3DFAC;box-shadow:0 0 9px rgba(228,194,123,0.8)}
.wf-bdr__range::-moz-range-track{height:2px;background:#3A4150}
.wf-bdr__range::-moz-range-thumb{width:11px;height:11px;border:0;border-radius:50%;background:#F3DFAC}
.wf-bdr__range:focus-visible{outline:1px solid #E4C27B;outline-offset:3px}
.wf-bdr__btn{transition:background .25s,color .25s}
.wf-bdr__btn:hover{background:#E4C27B;color:#171307}
.wf-bdr__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
`;

function setup(root) {
  const ball = root.querySelector('[data-ball]');
  const range = root.querySelector('[data-progress]');
  const drop = root.querySelector('[data-drop]');
  const read = root.querySelector('[data-read]');
  const rig = ball ? ball.parentElement : null;
  if (!ball || !range) return () => {};
  const ac = new AbortController();
  let raf = 0;
  let value = 0;
  let dropping = false;

  const travel = () => {
    if (!rig) return 140;
    return Math.max(40, rig.clientHeight - 48);
  };

  const apply = (next) => {
    value = Math.max(0, Math.min(100, next));
    ball.style.transform = 'translate3d(0,' + ((value / 100) * travel()).toFixed(1) + 'px,0)';
    range.value = String(Math.round(value));
    const seconds = Math.max(0, Math.round(60 * (1 - value / 100)));
    if (read) read.textContent = 'BALL ' + String(Math.round(value)).padStart(3, '0') + '% · T-' + String(seconds).padStart(2, '0');
    root.dataset.ballProgress = String(Math.round(value));
    const done = value >= 100;
    root.classList.toggle('is-midnight', done);
    if (done && read) read.textContent = 'BALL 100% · MIDNIGHT';
  };

  range.addEventListener('input', () => {
    dropping = false;
    apply(Number(range.value));
  }, { signal: ac.signal });

  if (drop) {
    drop.addEventListener('click', () => {
      dropping = true;
      const start = performance.now();
      const from = value;
      const step = (now) => {
        if (!dropping) return;
        const t = Math.min(1, (now - start) / 2200);
        const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        apply(from + (100 - from) * eased);
        if (t < 1) raf = requestAnimationFrame(step);
        else { apply(100); dropping = false; }
      };
      raf = requestAnimationFrame(step);
    }, { signal: ac.signal });
  }

  const observer = 'ResizeObserver' in window ? new ResizeObserver(() => apply(value)) : null;
  if (observer && rig) observer.observe(rig);

  apply(0);

  return () => {
    cancelAnimationFrame(raf);
    ac.abort();
    dropping = false;
    if (observer) observer.disconnect();
    ball.style.transform = '';
    root.classList.remove('is-midnight');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-bdr',
  componentName: 'BallDropProgressRail'
});

export const mount = component.mount;
export const code = component.code;
export default component;
