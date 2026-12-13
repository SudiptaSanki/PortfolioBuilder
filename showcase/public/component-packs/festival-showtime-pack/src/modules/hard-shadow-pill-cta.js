import { define } from '../_kit.js';

/* 05 — Hard-shadow pill CTA
   A pill with an unblurred offset shadow that leans toward the pointer,
   presses flat on click, and stamps a counter. No gradients, no blur. */

export const meta = {
  slug: 'hard-shadow-pill-cta',
  name: 'Hard-shadow pill CTA',
  group: 'Hero & Framing',
  blurb: 'Offset hard-shadow pill with a magnetic lean, a flat press state, and a stamp counter that answers each click.',
  hint: 'move over the pill, then press it'
};

const html = `
<div class="fx-hs">
  <div class="fx-hs__top">
    <p class="fx-hs__kicker">WRISTBANDS · TIER 2</p>
    <p class="fx-hs__price"><span>$39</span> for five nights</p>
  </div>

  <div class="fx-hs__row">
    <div class="fx-hs__magnet" data-magnet>
      <button class="fx-hs__pill" type="button" data-buy>
        <span>Get passes</span>
        <span class="fx-hs__arrow" aria-hidden="true">→</span>
      </button>
      <span class="fx-hs__ghost" aria-hidden="true"></span>
    </div>
    <button class="fx-hs__quiet" type="button" data-lineup>Line-up</button>
  </div>

  <p class="fx-hs__foot" data-read>5 nights · 48 acts · free re-entry</p>
  <span class="fx-hs__stamp" data-stamp aria-live="polite"></span>
</div>
`;

const css = `
.fx-hs{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  justify-content:center;padding:26px 24px}
.fx-hs *,.fx-hs *::before,.fx-hs *::after{box-sizing:border-box}
.fx-hs__top{margin-bottom:22px}
.fx-hs__kicker{margin:0 0 8px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.26em;color:#8492A2}
.fx-hs__price{margin:0;font-size:13px;color:#8492A2;letter-spacing:-.01em}
.fx-hs__price span{font-size:34px;color:#E9EFF6;letter-spacing:-.05em;font-weight:500;margin-right:4px}
.fx-hs__row{display:flex;align-items:center;gap:14px;flex-wrap:wrap}
.fx-hs__magnet{position:relative;display:inline-block;transition:transform .18s ease-out}
.fx-hs__pill{appearance:none;border:0;background:#C8FF00;color:#0D1117;cursor:pointer;
  border-radius:999px;padding:14px 24px;display:inline-flex;align-items:center;gap:14px;
  font-size:15px;font-weight:600;letter-spacing:-.01em;
  box-shadow:4px 5px 0 #EC4899;transition:box-shadow .16s,transform .16s,background .2s;
  position:relative;z-index:1}
.fx-hs__pill:hover{background:#D4FF3D}
.fx-hs__pill:focus-visible{outline:2px solid #E9EFF6;outline-offset:4px}
.fx-hs__pill.is-press{transform:translate(4px,5px);box-shadow:0 0 0 #EC4899}
.fx-hs__arrow{font-family:'Commit Mono',ui-monospace,monospace;font-size:13px;transition:transform .2s}
.fx-hs__pill:hover .fx-hs__arrow{transform:translateX(3px)}
.fx-hs__ghost{position:absolute;inset:0;border-radius:999px;border:1px dashed rgba(236,72,153,.45);
  transform:translate(9px,10px);pointer-events:none;z-index:0}
.fx-hs__quiet{appearance:none;background:transparent;border:1px solid rgba(233,239,246,.22);
  color:#C7D3E0;border-radius:999px;padding:12px 18px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:9px;letter-spacing:.1em;cursor:pointer;transition:border-color .2s,color .2s}
.fx-hs__quiet:hover{border-color:#C8FF00;color:#C8FF00}
.fx-hs__quiet:focus-visible{outline:2px solid #C8FF00;outline-offset:3px}
.fx-hs__foot{margin:24px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.14em;color:#5B6878;transition:color .2s}
.fx-hs__foot.is-on{color:#C8FF00}
.fx-hs__stamp{position:absolute;right:22px;top:22px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.14em;color:#0D1117;background:#EC4899;padding:5px 9px;border-radius:2px;
  transform:rotate(6deg) scale(.6);opacity:0;transition:transform .3s cubic-bezier(.2,1.6,.4,1),opacity .2s;
  pointer-events:none}
.fx-hs__stamp.is-on{opacity:1;transform:rotate(6deg) scale(1)}
@media (prefers-reduced-motion:reduce){
  .fx-hs__magnet,.fx-hs__pill,.fx-hs__arrow,.fx-hs__ghost,.fx-hs__stamp{transition:none}
}
`;

const twHtml = `
<div class="relative flex h-full w-full flex-col justify-center overflow-hidden bg-[#0D1117] px-6 py-6 text-[#E9EFF6] font-sans">
  <div class="mb-[22px]">
    <p class="mb-2 font-mono text-[8px] tracking-[0.26em] text-[#8492A2]">WRISTBANDS · TIER 2</p>
    <p class="m-0 text-[13px] tracking-[-0.01em] text-[#8492A2]"><span class="mr-1 text-[34px] font-medium tracking-[-0.05em] text-[#E9EFF6]">$39</span>for five nights</p>
  </div>

  <div class="flex flex-wrap items-center gap-3.5">
    <div class="fx-hs__magnet relative inline-block" data-magnet>
      <button class="fx-hs__pill relative z-[1] inline-flex cursor-pointer appearance-none items-center gap-3.5 rounded-full border-0 bg-[#C8FF00] px-6 py-3.5 text-[15px] font-semibold tracking-[-0.01em] text-[#0D1117] shadow-[4px_5px_0_#EC4899] hover:bg-[#D4FF3D]" type="button" data-buy>
        <span>Get passes</span>
        <span class="fx-hs__arrow font-mono text-[13px]" aria-hidden="true">→</span>
      </button>
      <span class="pointer-events-none absolute inset-0 z-0 translate-x-[9px] translate-y-[10px] rounded-full border border-dashed border-[rgba(236,72,153,0.45)]" aria-hidden="true"></span>
    </div>
    <button class="cursor-pointer appearance-none rounded-full border border-[rgba(233,239,246,0.22)] bg-transparent px-[18px] py-3 font-mono text-[9px] tracking-[0.1em] text-[#C7D3E0] hover:border-[#C8FF00] hover:text-[#C8FF00]" type="button" data-lineup>Line-up</button>
  </div>

  <p class="mt-6 font-mono text-[8px] tracking-[0.14em] text-[#5B6878]" data-read>5 nights · 48 acts · free re-entry</p>
  <span class="absolute right-[22px] top-[22px] rotate-6 scale-[0.6] rounded-sm bg-[#EC4899] px-2 py-[5px] font-mono text-[8px] tracking-[0.14em] text-[#0D1117] opacity-0" data-stamp aria-live="polite"></span>
</div>
`;

const twCss = `
.fx-hs__magnet{transition:transform .18s ease-out}
.fx-hs__pill{transition:box-shadow .16s,transform .16s,background .2s}
.fx-hs__pill.is-press{transform:translate(4px,5px);box-shadow:0 0 0 #EC4899}
.fx-hs__pill:focus-visible{outline:2px solid #E9EFF6;outline-offset:4px}
.fx-hs__arrow{transition:transform .2s}
.fx-hs__pill:hover .fx-hs__arrow{transform:translateX(3px)}
.fx-hs__stamp{transition:transform .3s cubic-bezier(.2,1.6,.4,1),opacity .2s}
.fx-hs__stamp.is-on{opacity:1;transform:rotate(6deg) scale(1)}
.fx-hs__foot.is-on{color:#C8FF00}
@media (prefers-reduced-motion:reduce){.fx-hs__magnet,.fx-hs__pill,.fx-hs__arrow,.fx-hs__stamp{transition:none}}
`;

function setup(root) {
  const magnet = root.querySelector('[data-magnet]');
  const buy = root.querySelector('[data-buy]');
  const read = root.querySelector('[data-read]');
  const stamp = root.querySelector('[data-stamp]');
  const quiet = root.querySelector('[data-lineup]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ac = new AbortController();
  const signal = ac.signal;
  let count = 0;
  let pressTimer = 0;
  let readTimer = 0;

  if (!reduce) {
    magnet.addEventListener('pointermove', (event) => {
      const box = magnet.getBoundingClientRect();
      const dx = (event.clientX - (box.left + box.width / 2)) / box.width;
      const dy = (event.clientY - (box.top + box.height / 2)) / box.height;
      magnet.style.transform = 'translate(' + (dx * 9).toFixed(2) + 'px,' + (dy * 7).toFixed(2) + 'px)';
    }, { signal });
    magnet.addEventListener('pointerleave', () => {
      magnet.style.transform = '';
    }, { signal });
  }

  buy.addEventListener('click', () => {
    count += 1;
    buy.classList.add('is-press');
    window.clearTimeout(pressTimer);
    pressTimer = window.setTimeout(() => buy.classList.remove('is-press'), 180);
    stamp.textContent = count + ' IN THE BAG';
    stamp.classList.add('is-on');
    read.textContent = count === 1 ? 'Added — checkout opens 1 Nov' : count + ' passes held for 10 minutes';
    read.classList.add('is-on');
    window.clearTimeout(readTimer);
    readTimer = window.setTimeout(() => {
      stamp.classList.remove('is-on');
      read.classList.remove('is-on');
    }, 2200);
  }, { signal });

  quiet.addEventListener('click', () => {
    read.textContent = '48 acts · three stages · 17:00 gates';
    read.classList.add('is-on');
    window.clearTimeout(readTimer);
    readTimer = window.setTimeout(() => read.classList.remove('is-on'), 1800);
  }, { signal });

  return () => {
    ac.abort();
    window.clearTimeout(pressTimer);
    window.clearTimeout(readTimer);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-hs',
  componentName: 'HardShadowPillCta'
});

export const mount = component.mount;
export const code = component.code;
export default component;
