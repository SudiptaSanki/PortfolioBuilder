import { define } from '../_kit.js';

/* 06 — Splash gate curtain
   A two-panel curtain holds a poster behind it. Enter splits the panels
   from the seam; the poster settles in and a corner control brings the
   gate back. Escape does the same. */

export const meta = {
  slug: 'splash-gate-curtain',
  name: 'Splash gate curtain',
  group: 'Hero & Framing',
  blurb: 'A two-panel entry curtain that splits from the seam to unveil the poster, with a corner control to re-close it.',
  hint: 'press Enter the festival, then bring the gate back'
};

const html = `
<div class="fx-gt">
  <div class="fx-gt__poster" data-poster>
    <div class="fx-gt__posterTop">
      <p class="fx-gt__posterKicker">THE RIVERSIDE FESTIVAL</p>
      <p class="fx-gt__posterDates">12 — 16 DEC</p>
    </div>
    <h2 class="fx-gt__posterTitle">NOCTURNE<em>twenty-six</em></h2>
    <div class="fx-gt__posterFoot">
      <span>48 acts</span><span>3 stages</span><span>5 nights</span>
    </div>
    <svg class="fx-gt__posterArt" viewBox="0 0 420 340" aria-hidden="true">
      <g fill="none" stroke="rgba(200,255,0,.18)" stroke-width="1">
        <circle cx="334" cy="66" r="40"/><circle cx="334" cy="66" r="62"/><circle cx="334" cy="66" r="86"/>
      </g>
      <g fill="none" stroke="rgba(236,72,153,.2)" stroke-width="1">
        <circle cx="70" cy="286" r="34"/><circle cx="70" cy="286" r="58"/>
      </g>
    </svg>
  </div>

  <div class="fx-gt__panel fx-gt__panel--l" aria-hidden="true">
    <svg class="fx-gt__rays" viewBox="0 0 210 340" preserveAspectRatio="none">
      <g stroke="rgba(233,239,246,.07)" fill="none">
        <path d="M0 340 210 0M0 280 210 -60M0 400 210 60M0 220 210 -120M0 160 210 -180"/>
      </g>
    </svg>
  </div>
  <div class="fx-gt__panel fx-gt__panel--r" aria-hidden="true">
    <svg class="fx-gt__rays" viewBox="0 0 210 340" preserveAspectRatio="none">
      <g stroke="rgba(233,239,246,.07)" fill="none">
        <path d="M210 340 0 0M210 280 0 -60M210 400 0 60M210 220 0 -120M210 160 0 -180"/>
      </g>
    </svg>
  </div>
  <span class="fx-gt__seam" aria-hidden="true"></span>

  <div class="fx-gt__gate" data-gate>
    <p class="fx-gt__admit">ADMIT ONE</p>
    <p class="fx-gt__gateTitle">NOCTURNE<span>26</span></p>
    <p class="fx-gt__gateCopy">Five nights on the river.<br/>Doors at 17:00, last act 23:30.</p>
    <button class="fx-gt__enter" type="button" data-enter aria-expanded="false" aria-controls="fx-gt-poster">Enter the festival</button>
    <p class="fx-gt__note">Sound on · shoes off · no glass</p>
  </div>

  <button class="fx-gt__back" type="button" data-back hidden>Re-close gate</button>
</div>
`;

const css = `
.fx-gt{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.fx-gt *,.fx-gt *::before,.fx-gt *::after{box-sizing:border-box}
.fx-gt__poster{position:absolute;inset:0;padding:26px 24px;display:flex;flex-direction:column;
  background:radial-gradient(circle at 78% 18%,rgba(236,72,153,.16),transparent 55%),#0D1117;
  overflow:hidden}
.fx-gt__posterTop{display:flex;justify-content:space-between;align-items:baseline;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;color:#8492A2}
.fx-gt__posterKicker,.fx-gt__posterDates{margin:0}
.fx-gt__posterDates{color:#C8FF00}
.fx-gt__posterTitle{margin:auto 0;font-size:52px;line-height:.82;letter-spacing:-.06em;font-weight:500;
  transform:translateY(14px);opacity:0;transition:transform .9s cubic-bezier(.16,1,.3,1) .25s,opacity .7s .25s}
.fx-gt__posterTitle em{display:block;font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:9px;letter-spacing:.4em;color:#EC4899;margin-top:10px;text-transform:uppercase}
.fx-gt__posterFoot{display:flex;gap:14px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.16em;color:#8492A2;transform:translateY(10px);opacity:0;
  transition:transform .9s cubic-bezier(.16,1,.3,1) .35s,opacity .7s .35s}
.fx-gt__posterArt{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.fx-gt__panel{position:absolute;top:0;bottom:0;width:50.5%;z-index:2;background:#141B24;
  transition:transform 1.05s cubic-bezier(.76,0,.24,1);will-change:transform;
  box-shadow:0 0 40px rgba(0,0,0,.5)}
.fx-gt__panel--l{left:0;border-right:1px solid rgba(200,255,0,.22)}
.fx-gt__panel--r{right:0;border-left:1px solid rgba(200,255,0,.22)}
.fx-gt__panel--r .fx-gt__rays{transform:scaleX(-1)}
.fx-gt__rays{position:absolute;inset:0;width:100%;height:100%}
.fx-gt__seam{position:absolute;left:50%;top:0;bottom:0;width:1px;z-index:3;background:#C8FF00;
  box-shadow:0 0 14px rgba(200,255,0,.5);transform:translateX(-.5px);
  transition:opacity .5s;opacity:.85}
.fx-gt__gate{position:absolute;inset:0;z-index:4;display:flex;flex-direction:column;
  align-items:center;justify-content:center;text-align:center;padding:24px;
  transition:opacity .35s,transform .5s cubic-bezier(.2,.7,.2,1)}
.fx-gt__admit{margin:0 0 14px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.34em;color:#EC4899;border:1px dashed rgba(236,72,153,.5);border-radius:2px;
  padding:5px 10px;position:relative}
.fx-gt__gateTitle{margin:0;font-size:42px;line-height:.9;letter-spacing:-.05em;font-weight:500}
.fx-gt__gateTitle span{display:block;font-family:'Commit Mono',ui-monospace,monospace;font-size:11px;
  letter-spacing:.4em;color:#C8FF00;margin-top:8px}
.fx-gt__gateCopy{margin:14px 0 18px;font-size:11px;line-height:1.65;color:#8492A2}
.fx-gt__enter{appearance:none;border:1px solid #C8FF00;background:#C8FF00;color:#0D1117;cursor:pointer;
  border-radius:999px;padding:11px 20px;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;
  letter-spacing:.12em;font-weight:600;transition:transform .2s,filter .2s}
.fx-gt__enter:hover{filter:brightness(1.08);transform:translateY(-1px)}
.fx-gt__enter:focus-visible{outline:2px solid #E9EFF6;outline-offset:4px}
.fx-gt__note{margin:16px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.16em;color:#5B6878}
.fx-gt__back{position:absolute;right:14px;top:14px;z-index:6;appearance:none;cursor:pointer;
  border:1px solid rgba(233,239,246,.22);background:rgba(13,17,23,.75);color:#C7D3E0;border-radius:999px;
  padding:6px 11px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;
  backdrop-filter:blur(6px);transition:opacity .3s,border-color .2s,color .2s}
.fx-gt__back:hover{border-color:#EC4899;color:#EC4899}
.fx-gt__back:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-gt.is-open .fx-gt__panel--l{transform:translateX(-101%)}
.fx-gt.is-open .fx-gt__panel--r{transform:translateX(101%)}
.fx-gt.is-open .fx-gt__seam{opacity:0}
.fx-gt.is-open .fx-gt__gate{opacity:0;transform:scale(.97);pointer-events:none}
.fx-gt.is-open .fx-gt__posterTitle,
.fx-gt.is-open .fx-gt__posterFoot{transform:none;opacity:1}
@media (prefers-reduced-motion:reduce){
  .fx-gt__panel,.fx-gt__gate,.fx-gt__posterTitle,.fx-gt__posterFoot{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <div class="fx-gt__poster absolute inset-0 flex flex-col overflow-hidden bg-[radial-gradient(circle_at_78%_18%,rgba(236,72,153,0.16),transparent_55%)] px-6 py-6" data-poster>
    <div class="flex items-baseline justify-between font-mono text-[7.5px] tracking-[0.18em] text-[#8492A2]">
      <p class="m-0">THE RIVERSIDE FESTIVAL</p>
      <p class="m-0 text-[#C8FF00]">12 — 16 DEC</p>
    </div>
    <h2 class="fx-gt__posterTitle my-auto text-[52px] font-medium leading-[0.82] tracking-[-0.06em]">NOCTURNE<em class="mt-2.5 block font-mono text-[9px] not-italic uppercase tracking-[0.4em] text-[#EC4899]">twenty-six</em></h2>
    <div class="fx-gt__posterFoot flex gap-3.5 font-mono text-[7.5px] tracking-[0.16em] text-[#8492A2]">
      <span>48 acts</span><span>3 stages</span><span>5 nights</span>
    </div>
    <svg class="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 420 340" aria-hidden="true">
      <g fill="none" stroke="rgba(200,255,0,0.18)" stroke-width="1"><circle cx="334" cy="66" r="40"/><circle cx="334" cy="66" r="62"/><circle cx="334" cy="66" r="86"/></g>
      <g fill="none" stroke="rgba(236,72,153,0.2)" stroke-width="1"><circle cx="70" cy="286" r="34"/><circle cx="70" cy="286" r="58"/></g>
    </svg>
  </div>

  <div class="fx-gt__panel fx-gt__panel--l absolute bottom-0 left-0 top-0 z-[2] w-[50.5%] border-r border-[rgba(200,255,0,0.22)] bg-[#141B24]" aria-hidden="true">
    <svg class="absolute inset-0 h-full w-full" viewBox="0 0 210 340" preserveAspectRatio="none"><g stroke="rgba(233,239,246,0.07)" fill="none"><path d="M0 340 210 0M0 280 210 -60M0 400 210 60M0 220 210 -120M0 160 210 -180"/></g></svg>
  </div>
  <div class="fx-gt__panel fx-gt__panel--r absolute bottom-0 right-0 top-0 z-[2] w-[50.5%] border-l border-[rgba(200,255,0,0.22)] bg-[#141B24]" aria-hidden="true">
    <svg class="absolute inset-0 h-full w-full -scale-x-100" viewBox="0 0 210 340" preserveAspectRatio="none"><g stroke="rgba(233,239,246,0.07)" fill="none"><path d="M0 340 210 0M0 280 210 -60M0 400 210 60M0 220 210 -120M0 160 210 -180"/></g></svg>
  </div>
  <span class="fx-gt__seam absolute bottom-0 left-1/2 top-0 z-[3] w-px -translate-x-px bg-[#C8FF00] opacity-[0.85]" aria-hidden="true"></span>

  <div class="fx-gt__gate absolute inset-0 z-[4] flex flex-col items-center justify-center px-6 py-6 text-center" data-gate>
    <p class="mb-3.5 rounded-sm border border-dashed border-[rgba(236,72,153,0.5)] px-2.5 py-[5px] font-mono text-[7.5px] tracking-[0.34em] text-[#EC4899]">ADMIT ONE</p>
    <p class="m-0 text-[42px] font-medium leading-[0.9] tracking-[-0.05em]">NOCTURNE<span class="mt-2 block font-mono text-[11px] tracking-[0.4em] text-[#C8FF00]">26</span></p>
    <p class="mb-[18px] mt-3.5 text-[11px] leading-relaxed text-[#8492A2]">Five nights on the river.<br/>Doors at 17:00, last act 23:30.</p>
    <button class="cursor-pointer appearance-none rounded-full border border-[#C8FF00] bg-[#C8FF00] px-5 py-[11px] font-mono text-[9px] font-semibold tracking-[0.12em] text-[#0D1117] hover:brightness-110" type="button" data-enter aria-expanded="false">Enter the festival</button>
    <p class="mb-0 mt-4 font-mono text-[7px] tracking-[0.16em] text-[#5B6878]">Sound on · shoes off · no glass</p>
  </div>

  <button class="absolute right-3.5 top-3.5 z-[6] cursor-pointer appearance-none rounded-full border border-[rgba(233,239,246,0.22)] bg-[rgba(13,17,23,0.75)] px-[11px] py-1.5 font-mono text-[8px] tracking-[0.1em] text-[#C7D3E0] backdrop-blur-sm hover:border-[#EC4899] hover:text-[#EC4899]" type="button" data-back hidden>Re-close gate</button>
</div>
`;

const twCss = `
.fx-gt__poster{background:radial-gradient(circle at 78% 18%,rgba(236,72,153,0.16),transparent 55%),#0D1117}
.fx-gt__panel{transition:transform 1.05s cubic-bezier(.76,0,.24,1);will-change:transform;box-shadow:0 0 40px rgba(0,0,0,0.5)}
.fx-gt__seam{box-shadow:0 0 14px rgba(200,255,0,0.5);transition:opacity .5s}
.fx-gt__gate{transition:opacity .35s,transform .5s cubic-bezier(.2,.7,.2,1)}
.fx-gt__posterTitle{transform:translateY(14px);opacity:0;transition:transform .9s cubic-bezier(.16,1,.3,1) .25s,opacity .7s .25s}
.fx-gt__posterFoot{transform:translateY(10px);opacity:0;transition:transform .9s cubic-bezier(.16,1,.3,1) .35s,opacity .7s .35s}
.fx-gt.is-open .fx-gt__panel--l{transform:translateX(-101%)}
.fx-gt.is-open .fx-gt__panel--r{transform:translateX(101%)}
.fx-gt.is-open .fx-gt__seam{opacity:0}
.fx-gt.is-open .fx-gt__gate{opacity:0;transform:scale(.97);pointer-events:none}
.fx-gt.is-open .fx-gt__posterTitle,.fx-gt.is-open .fx-gt__posterFoot{transform:none;opacity:1}
@media (prefers-reduced-motion:reduce){.fx-gt__panel,.fx-gt__gate,.fx-gt__posterTitle,.fx-gt__posterFoot{transition:none}}
`;

function setup(root) {
  const enter = root.querySelector('[data-enter]');
  const back = root.querySelector('[data-back]');
  const gate = root.querySelector('[data-gate]');
  const ac = new AbortController();
  const signal = ac.signal;

  function open() {
    root.classList.add('is-open');
    enter.setAttribute('aria-expanded', 'true');
    back.hidden = false;
    window.setTimeout(() => { if (back.hidden === false) back.focus(); }, 700);
  }

  function close() {
    root.classList.remove('is-open');
    enter.setAttribute('aria-expanded', 'false');
    back.hidden = true;
    gate.removeAttribute('aria-hidden');
    window.setTimeout(() => enter.focus(), 60);
  }

  enter.addEventListener('click', open, { signal });
  back.addEventListener('click', close, { signal });
  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && root.classList.contains('is-open')) close();
  }, { signal });

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gt',
  componentName: 'SplashGateCurtain'
});

export const mount = component.mount;
export const code = component.code;
export default component;
