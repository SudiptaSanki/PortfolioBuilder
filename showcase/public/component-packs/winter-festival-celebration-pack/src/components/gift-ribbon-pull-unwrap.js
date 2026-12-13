import { define } from '../_kit.js';

/* 08 — Gift ribbon pull unwrap
   A wrapped box with a ribbon tail. Pull the tail far enough and the bow
   gives, the lid lifts and the card inside rises. The pull is measured in pixels. */

export const meta = {
  slug: 'gift-ribbon-pull-unwrap',
  name: 'Gift ribbon pull unwrap',
  group: 'Christmas & Advent Interactions',
  blurb: 'Pull the ribbon tail across the stage and the knot gives way: bow drops, lid lifts, and the card inside rises. The readout tracks the pull in percent, and Wrap again resets it.',
  hint: 'drag the ribbon'
};

const html = `
<div class="wf-grp__stage" data-stage>
  <div class="wf-grp__box">
    <div class="wf-grp__gift" data-gift>
      <span class="wf-grp__tag">FOR YOU</span>
      <p>a small thing,<br />wrapped slowly.</p>
      <span class="wf-grp__sign">— M.</span>
    </div>
    <div class="wf-grp__base">
      <span class="wf-grp__vribbon" aria-hidden="true"></span>
    </div>
    <div class="wf-grp__lid" data-lid>
      <span class="wf-grp__vribbon" aria-hidden="true"></span>
      <span class="wf-grp__knot"></span>
      <span class="wf-grp__bow" aria-hidden="true"><i></i><i></i></span>
    </div>
    <span class="wf-grp__tail" data-tail role="slider" tabindex="0" aria-label="Pull the ribbon" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
      <em>PULL</em>
    </span>
  </div>
</div>
<div class="wf-grp__hud">
  <span>GIFT / RIBBON 08</span>
  <span class="wf-grp__read" data-read>PULL 000%</span>
</div>
<div class="wf-grp__foot">
  <p class="wf-grp__note">DRAG THE TAIL TO THE RIGHT · 170PX</p>
  <button type="button" class="wf-grp__btn" data-reset>Wrap again</button>
</div>
`;

const css = `
.wf-grp{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F1ECE2;
  background:radial-gradient(110% 100% at 50% 0%,#1A1712 0%,#100E0B 52%,#080706 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;touch-action:none}
.wf-grp *,.wf-grp *::before,.wf-grp *::after{box-sizing:border-box}
.wf-grp__stage{position:absolute;inset:0;display:grid;place-items:center;padding-bottom:22px}
.wf-grp__box{position:relative;width:170px;height:142px;margin-left:-24px}
.wf-grp__base{position:absolute;left:0;right:0;bottom:0;height:96px;border-radius:2px;z-index:1;
  background:linear-gradient(165deg,#243B31 0%,#1A2C25 58%,#12201A 100%);
  border:1px solid rgba(228,194,123,.18);box-shadow:0 22px 34px -18px rgba(0,0,0,.9)}
.wf-grp__lid{position:absolute;left:-6px;right:-6px;top:24px;height:34px;border-radius:2px;z-index:3;
  background:linear-gradient(180deg,#2B463A,#1C3128);border:1px solid rgba(228,194,123,.22);
  box-shadow:0 10px 18px -10px rgba(0,0,0,.9);
  transform:translate3d(calc(var(--p,0) * 8px),calc(var(--p,0) * -76px),0) rotate(calc(var(--p,0) * -9deg));
  transition:transform .12s linear}
.wf-grp__vribbon{position:absolute;left:50%;top:0;bottom:0;width:18px;margin-left:-9px;
  background:linear-gradient(90deg,#9E2E36,#C7444C 42%,#8E262E);opacity:.92}
.wf-grp__base .wf-grp__vribbon{opacity:.8}
.wf-grp__knot{position:absolute;left:50%;top:-10px;width:24px;height:22px;margin-left:-12px;border-radius:45%;z-index:2;
  background:linear-gradient(150deg,#D0555B,#9A2A31);transform:rotate(calc(var(--p,0) * 18deg))}
.wf-grp__bow{position:absolute;left:50%;top:-24px;width:52px;height:30px;margin-left:-26px;
  transform:scale(calc(1 - var(--p,0) * .78)) rotate(calc(var(--p,0) * 30deg));
  opacity:calc(1 - var(--p,0) * .92);transform-origin:center bottom}
.wf-grp__bow i{position:absolute;top:3px;width:30px;height:22px;border-radius:52% 52% 46% 46% / 62% 62% 38% 38%;
  background:linear-gradient(160deg,#D45A60,#A02C33);border:1px solid rgba(0,0,0,.15)}
.wf-grp__bow i:first-child{left:0;transform:rotate(-24deg)}
.wf-grp__bow i:last-child{right:0;transform:rotate(24deg)}.wf-grp__box::after{content:'';position:absolute;left:6px;right:6px;bottom:-12px;height:16px;border-radius:50%;
  background:radial-gradient(50% 50% at 50% 50%,rgba(0,0,0,.65),transparent 72%);filter:blur(3px);z-index:0}
.wf-grp__gift{position:absolute;left:16px;right:16px;top:10px;bottom:38px;padding:9px 11px;z-index:2;
  background:linear-gradient(170deg,#F2EDDF,#E2DAC6);border:1px solid rgba(0,0,0,.1);
  box-shadow:0 12px 24px -14px rgba(0,0,0,.8);
  opacity:clamp(0,calc((var(--p,0) - .4) * 2.6),1);
  transform:translate3d(0,calc((1 - var(--p,0)) * 26px),0) rotate(calc(var(--p,0) * -2deg))}
.wf-grp__tag{display:inline-block;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.18em;color:#8A2C32;border-bottom:1px solid rgba(138,44,50,.4);padding-bottom:2px;margin-bottom:6px}
.wf-grp__gift p{margin:0;font-size:13px;line-height:1.18;color:#2A2A22;letter-spacing:-.01em}
.wf-grp__sign{display:block;margin-top:5px;font-size:9px;font-style:italic;color:#6B6350}
.wf-grp__tail{position:absolute;right:-92px;top:44px;width:100px;height:20px;cursor:grab;touch-action:none;
  background:linear-gradient(180deg,#C7444C,#8E262E);border:1px solid rgba(0,0,0,.2);
  display:flex;align-items:center;justify-content:flex-end;padding-right:8px;
  clip-path:polygon(0 0,92% 0,100% 50%,92% 100%,0 100%);
  transform:translate3d(calc(var(--p,0) * 122px),calc(var(--p,0) * 14px),0) rotate(calc(var(--p,0) * 9deg));
  transition:transform .06s linear;box-shadow:0 8px 16px -8px rgba(0,0,0,.7)}
.wf-grp__tail em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.16em;color:#F6DCD6}
.wf-grp__tail:focus-visible{outline:1px solid #E4C27B;outline-offset:3px}
.wf-grp__tail:active{cursor:grabbing}
.wf-grp.is-open .wf-grp__tail{opacity:.5}
.wf-grp__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#7F766A;pointer-events:none}
.wf-grp__read{color:#E4C27B}
.wf-grp__foot{position:absolute;left:20px;right:20px;bottom:13px;display:flex;align-items:center;
  justify-content:space-between;gap:12px}
.wf-grp__note{position:absolute;left:20px;bottom:-2px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.14em;color:#6E665B}
.wf-grp__btn{margin-left:auto;appearance:none;cursor:pointer;min-height:28px;padding:5px 9px;
  border:1px solid rgba(228,194,123,.32);background:rgba(10,8,6,.55);color:#C9BE9F;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.13em;text-transform:uppercase;
  transition:background .25s,color .25s}
.wf-grp__btn:hover{background:#E4C27B;color:#171307}
.wf-grp__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
@media (max-width:480px){.wf-grp__box{transform:scale(.9);margin-left:-30px}.wf-grp__note{display:none}}
`;

const twHtml = `
<div class="wf-grp relative h-full min-h-[300px] w-full touch-none overflow-hidden bg-[#0B0908] font-sans text-[#F1ECE2]">
  <div class="absolute inset-0 grid place-items-center pb-5" data-stage>
    <div class="relative -ml-6 h-[142px] w-[170px] max-[480px]:scale-90">
      <div class="absolute inset-x-4 bottom-11 top-1.5 z-[2] rotate-[-1deg] border border-black/10 bg-[linear-gradient(170deg,#F2EDDF,#E2DAC6)] px-[11px] py-2.5" data-gift>
        <span class="mb-1.5 inline-block border-b border-[rgba(138,44,50,0.4)] pb-0.5 font-mono text-[6.5px] tracking-[0.18em] text-[#8A2C32]">FOR YOU</span>
        <p class="m-0 text-[13px] leading-[1.18] tracking-[-0.01em] text-[#2A2A22]">a small thing,<br />wrapped slowly.</p>
        <span class="mt-1 block text-[9px] italic text-[#6B6350]">— M.</span>
      </div>
      <div class="absolute inset-x-0 bottom-0 z-[1] h-24 rounded-sm border border-[rgba(228,194,123,0.18)] bg-[linear-gradient(165deg,#243B31_0%,#1A2C25_58%,#12201A_100%)] shadow-[0_22px_34px_-18px_rgba(0,0,0,0.9)]">
        <span class="wf-grp__vribbon absolute inset-y-0 left-1/2 -ml-[9px] w-[18px] opacity-80"></span>
      </div>
      <div class="wf-grp__lid absolute -inset-x-1.5 top-6 z-[3] h-[34px] rounded-sm border border-[rgba(228,194,123,0.22)] bg-[linear-gradient(180deg,#2B463A,#1C3128)] shadow-[0_10px_18px_-10px_rgba(0,0,0,0.9)]" data-lid>
        <span class="wf-grp__vribbon absolute inset-y-0 left-1/2 -ml-[9px] w-[18px]"></span>
        <span class="wf-grp__knot absolute -top-[9px] left-1/2 -ml-[11px] h-5 w-[22px] rounded-sm"></span>
        <span class="wf-grp__bow absolute -top-6 left-1/2 -ml-[26px] h-[30px] w-[52px]" aria-hidden="true"><i></i><i></i></span>
      </div>
      <span class="wf-grp__tail absolute -right-[92px] top-11 flex h-5 w-[100px] cursor-grab touch-none items-center justify-end pr-2" data-tail role="slider" tabindex="0" aria-label="Pull the ribbon" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><em class="font-mono text-[6.5px] not-italic tracking-[0.16em] text-[#F6DCD6]">PULL</em></span>
    </div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#7F766A]">
    <span>GIFT / RIBBON 08</span><span class="text-[#E4C27B]" data-read>PULL 000%</span>
  </div>
  <div class="absolute inset-x-5 bottom-[13px] flex items-center justify-between gap-3">
    <span class="hidden font-mono text-[7px] tracking-[0.14em] text-[#6E665B] sm:inline">DRAG THE TAIL TO THE RIGHT · 170PX</span>
    <button type="button" class="ml-auto min-h-[28px] cursor-pointer border border-[rgba(228,194,123,0.32)] bg-[rgba(10,8,6,0.55)] px-[9px] py-[5px] font-mono text-[7.5px] uppercase tracking-[0.13em] text-[#C9BE9F]" data-reset>Wrap again</button>
  </div>
</div>
`;

const twCss = `
.wf-grp__vribbon{background:linear-gradient(90deg,#9E2E36,#C7444C 42%,#8E262E);opacity:.92}
.wf-grp__knot{background:linear-gradient(150deg,#D0555B,#9A2A31);border-radius:45%;transform:rotate(calc(var(--p,0) * 18deg))}
.wf-grp__bow{transform:scale(calc(1 - var(--p,0) * .78)) rotate(calc(var(--p,0) * 30deg));opacity:calc(1 - var(--p,0) * .92);transform-origin:center bottom}
.wf-grp__bow i{position:absolute;top:3px;width:30px;height:22px;border-radius:52% 52% 46% 46% / 62% 62% 38% 38%;background:linear-gradient(160deg,#D45A60,#A02C33);border:1px solid rgba(0,0,0,0.15)}
.wf-grp__bow i:first-child{left:0;transform:rotate(-24deg)}
.wf-grp__bow i:last-child{right:0;transform:rotate(24deg)}
[data-gift]{opacity:clamp(0,calc((var(--p,0) - .4) * 2.6),1);transform:translate3d(0,calc((1 - var(--p,0)) * 26px),0) rotate(calc(var(--p,0) * -2deg))}
.wf-grp__lid{transform:translate3d(calc(var(--p,0) * 8px),calc(var(--p,0) * -76px),0) rotate(calc(var(--p,0) * -9deg));transition:transform .12s linear}
.wf-grp__tail{background:linear-gradient(180deg,#C7444C,#8E262E);clip-path:polygon(0 0,92% 0,100% 50%,92% 100%,0 100%);transform:translate3d(calc(var(--p,0) * 122px),calc(var(--p,0) * 14px),0) rotate(calc(var(--p,0) * 9deg));transition:transform .06s linear;box-shadow:0 8px 16px -8px rgba(0,0,0,0.7)}
.wf-grp__tail:active{cursor:grabbing}
.wf-grp.is-open .wf-grp__tail{opacity:.5}
.wf-grp__btn{transition:background .25s,color .25s}
.wf-grp__btn:hover{background:#E4C27B;color:#171307}
.wf-grp__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
`;

function setup(root) {
  const tail = root.querySelector('[data-tail]');
  const read = root.querySelector('[data-read]');
  const reset = root.querySelector('[data-reset]');
  if (!tail) return () => {};
  const ac = new AbortController();
  let value = 0;
  let startX = 0;
  let startValue = 0;
  let dragging = false;

  const apply = (next) => {
    value = Math.max(0, Math.min(1, next));
    root.style.setProperty('--p', value.toFixed(3));
    const percent = Math.round(value * 100);
    if (read) read.textContent = value >= 0.99 ? 'UNWRAPPED · 01 GIFT' : 'PULL ' + String(percent).padStart(3, '0') + '%';
    tail.setAttribute('aria-valuenow', String(percent));
    root.classList.toggle('is-open', value >= 0.99);
  };

  const begin = (clientX) => {
    dragging = true;
    startX = clientX;
    startValue = value;
  };
  const move = (clientX) => {
    if (!dragging) return;
    apply(startValue + (clientX - startX) / 170);
  };
  const end = () => {
    if (!dragging) return;
    dragging = false;
    apply(value > 0.82 ? 1 : Math.min(value, 0.55));
  };

  tail.addEventListener('pointerdown', (event) => {
    try { tail.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    begin(event.clientX);
    event.preventDefault();
  }, { signal: ac.signal });
  tail.addEventListener('pointermove', (event) => move(event.clientX), { signal: ac.signal });
  tail.addEventListener('pointerup', end, { signal: ac.signal });
  tail.addEventListener('pointercancel', end, { signal: ac.signal });

  tail.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { event.preventDefault(); apply(value + 0.12); }
    if (event.key === 'ArrowLeft') { event.preventDefault(); apply(value - 0.12); }
    if (event.key === 'Enter') { event.preventDefault(); apply(value >= 0.99 ? 0 : 1); }
  }, { signal: ac.signal });

  if (reset) {
    reset.addEventListener('click', () => apply(0), { signal: ac.signal });
  }

  apply(0);

  return () => {
    ac.abort();
    dragging = false;
    root.style.removeProperty('--p');
    root.classList.remove('is-open');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-grp',
  componentName: 'GiftRibbonPullUnwrap'
});

export const mount = component.mount;
export const code = component.code;
export default component;
