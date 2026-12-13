import { define } from '../_kit.js';

/* 01 — Split-line clip reveal
   Three display lines sit behind a hard mask. Each rises and clips open
   on its own beat; the readout counts the lines as they land. */

export const meta = {
  slug: 'split-line-clip-reveal',
  name: 'Split-line clip reveal',
  group: 'Editorial Typography & Masks',
  blurb: 'A three-line masthead held behind a mask, released line by line with a clip and a lift. Replay restarts the beat and the counter reports how many lines have landed.',
  hint: 'click to replay'
};

const html = `
<div class="gx-slr__stage" data-stage>
  <div class="gx-slr__meta"><span>FEATURE / 01</span><span class="gx-slr__state" data-read>03 / 03</span></div>
  <div class="gx-slr__body" data-body>
    <span class="gx-slr__line"><span class="gx-slr__in" data-line>EDITORIAL</span></span>
    <span class="gx-slr__line"><span class="gx-slr__in" data-line>SYSTEMS</span></span>
    <span class="gx-slr__line gx-slr__line--accent"><span class="gx-slr__in" data-line>IN MOTION</span></span>
  </div>
  <div class="gx-slr__foot">
    <span class="gx-slr__rule" aria-hidden="true"></span>
    <span>MASKED / 3 LINES</span>
    <button class="gx-slr__btn" type="button" data-replay>REPLAY</button>
  </div>
  <span class="gx-slr__hint">CLICK THE STAGE</span>
</div>
`;

const css = `
.gx-slr{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:linear-gradient(160deg,#111111 0%,#0E0E0E 58%,#090909 100%);container-type:inline-size;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-slr *,.gx-slr *::before,.gx-slr *::after{box-sizing:border-box}
.gx-slr__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;
  gap:6px;padding:20px 22px 18px;cursor:pointer;outline:none}
.gx-slr__stage:focus-visible{box-shadow:inset 0 0 0 1px #FF5C39}
.gx-slr__meta{position:absolute;top:14px;left:22px;right:22px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#5D5E58}
.gx-slr__state{color:#FF5C39;font-variant-numeric:tabular-nums}
.gx-slr__body{display:flex;flex-direction:column;gap:2px;padding:10px 0 14px}
.gx-slr__line{display:block;overflow:hidden;padding:0 0 .04em}
.gx-slr__in{display:block;transform:translate3d(0,112%,0);clip-path:inset(0 0 108% 0);
  transition:transform .95s cubic-bezier(.16,1,.3,1),clip-path 1.05s cubic-bezier(.16,1,.3,1);
  font-size:clamp(34px,12.4cqi,84px);font-weight:500;line-height:.96;letter-spacing:-.045em;white-space:nowrap}
.gx-slr__line:nth-child(2) .gx-slr__in{transition-delay:.10s}
.gx-slr__line:nth-child(3) .gx-slr__in{transition-delay:.20s}
.gx-slr__line--accent .gx-slr__in{color:#FF5C39;font-style:italic;letter-spacing:-.055em}
.gx-slr__body.is-in .gx-slr__in{transform:none;clip-path:inset(0 0 -8% 0)}
.gx-slr__foot{position:absolute;left:22px;right:22px;bottom:14px;display:flex;align-items:center;gap:10px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#5D5E58}
.gx-slr__rule{flex:1;height:1px;background:linear-gradient(90deg,rgba(242,239,233,.22),transparent);transform-origin:left;
  transform:scaleX(0);transition:transform 1s cubic-bezier(.16,1,.3,1) .22s}
.gx-slr__body.is-in ~ .gx-slr__foot .gx-slr__rule{transform:scaleX(1)}
.gx-slr__btn{appearance:none;border:1px solid rgba(242,239,233,.2);background:transparent;color:#B7B6B0;
  font-family:inherit;font-size:9px;letter-spacing:.16em;padding:5px 8px;cursor:pointer;transition:.25s}
.gx-slr__btn:hover{color:#0E0E0E;background:#F2EFE9;border-color:#F2EFE9}
.gx-slr__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #FF5C39}
.gx-slr__hint{position:absolute;top:44px;right:22px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.2em;color:#3D3E39;transition:color .3s}
.gx-slr__stage:hover .gx-slr__hint{color:#FF5C39}
@media (max-width:520px){.gx-slr__stage{padding:18px 16px 14px}.gx-slr__meta,.gx-slr__foot{left:16px;right:16px}
  .gx-slr__hint{display:none}.gx-slr__in{letter-spacing:-.05em}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full cursor-pointer flex-col justify-center gap-1.5 overflow-hidden bg-[#0E0E0E] px-5 py-4 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-5 top-3.5 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#5D5E58]">
    <span>FEATURE / 01</span><span class="tabular-nums text-[#FF5C39]" data-read>03 / 03</span>
  </div>
  <div class="flex flex-col gap-0.5 py-2.5" data-body>
    <span class="block overflow-hidden pb-[0.04em]"><span class="block translate-y-[112%] text-[clamp(34px,12.4cqi,84px)] font-medium leading-[0.96] tracking-[-0.045em] whitespace-nowrap" data-line>EDITORIAL</span></span>
    <span class="block overflow-hidden pb-[0.04em]"><span class="block translate-y-[112%] text-[clamp(34px,12.4cqi,84px)] font-medium leading-[0.96] tracking-[-0.045em] whitespace-nowrap" data-line>SYSTEMS</span></span>
    <span class="block overflow-hidden pb-[0.04em]"><span class="block translate-y-[112%] text-[clamp(34px,12.4cqi,84px)] font-medium italic leading-[0.96] tracking-[-0.055em] whitespace-nowrap text-[#FF5C39]" data-line>IN MOTION</span></span>
  </div>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center gap-2.5 font-mono text-[9px] tracking-[0.16em] text-[#5D5E58]">
    <span class="h-px flex-1 bg-gradient-to-r from-[rgba(242,239,233,0.22)] to-transparent" aria-hidden="true"></span>
    <span>MASKED / 3 LINES</span>
    <button class="border border-[rgba(242,239,233,0.2)] bg-transparent px-2 py-1 font-mono text-[9px] tracking-[0.16em] text-[#B7B6B0] transition hover:border-[#F2EFE9] hover:bg-[#F2EFE9] hover:text-[#0E0E0E]" type="button" data-replay>REPLAY</button>
  </div>
  <span class="absolute right-5 top-11 font-mono text-[8px] tracking-[0.2em] text-[#3D3E39]">CLICK THE STAGE</span>
</div>
`;

const twCss = `
div[data-gx="split-line-clip-reveal"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="split-line-clip-reveal"] [data-body].is-in [data-line]{transform:none;clip-path:inset(0 0 -8% 0)}
div[data-gx="split-line-clip-reveal"] [data-line]{clip-path:inset(0 0 108% 0);transition:transform .95s cubic-bezier(.16,1,.3,1),clip-path 1.05s cubic-bezier(.16,1,.3,1)}
div[data-gx="split-line-clip-reveal"] [data-line]:nth-child(1){transition-delay:0s}
div[data-gx="split-line-clip-reveal"] span:nth-child(2) [data-line]{transition-delay:.10s}
div[data-gx="split-line-clip-reveal"] span:nth-child(3) [data-line]{transition-delay:.20s}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const body = root.querySelector('[data-body]');
  const lines = Array.from(root.querySelectorAll('[data-line]'));
  const read = root.querySelector('[data-read]');
  const replay = root.querySelector('[data-replay]');
  if (!stage || !body || !lines.length) return () => {};
  const timers = [];
  let count = 0;

  const play = () => {
    timers.forEach((id) => clearTimeout(id));
    timers.length = 0;
    body.classList.remove('is-in');
    count = 0;
    read.textContent = '00 / 0' + lines.length;
    // force a style flush so the masked start position is painted again
    void body.offsetWidth;
    timers.push(setTimeout(() => {
      body.classList.add('is-in');
      lines.forEach((line, index) => {
        timers.push(setTimeout(() => {
          count = index + 1;
          read.textContent = '0' + count + ' / 0' + lines.length;
        }, 120 + index * 150));
      });
    }, 90));
  };

  const ac = new AbortController();
  replay.addEventListener('click', (event) => { event.stopPropagation(); play(); }, { signal: ac.signal });
  stage.addEventListener('click', play, { signal: ac.signal });
  stage.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); play(); }
  }, { signal: ac.signal });
  stage.tabIndex = 0;

  play();

  return () => {
    ac.abort();
    timers.forEach((id) => clearTimeout(id));
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-slr',
  componentName: 'SplitLineClipReveal'
});

export const mount = component.mount;
export const code = component.code;
export default component;
