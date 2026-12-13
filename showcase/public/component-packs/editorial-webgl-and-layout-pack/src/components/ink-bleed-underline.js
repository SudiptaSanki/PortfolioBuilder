import { define } from '../_kit.js';

/* 03 — Ink bleed underline
   A hand-drawn underline that floods in under the last word, with a
   blurred bleed layer that keeps creeping. Re-ink restarts the stroke and
   the wetness readout counts the passes. */

export const meta = {
  slug: 'ink-bleed-underline',
  name: 'Ink bleed underline',
  group: 'Editorial Typography & Masks',
  blurb: 'A drawn underline flooding in beneath the headline, with a blurred bleed layer that keeps creeping after the stroke lands. Re-ink restarts the flood and the readout counts passes.',
  hint: 'hover · click to re-ink'
};

const html = `
<div class="gx-ib__stage" data-stage>
  <div class="gx-ib__meta"><span>CRAFT / 03</span><span data-read>INK 00 / DRY</span></div>
  <div class="gx-ib__block">
    <p class="gx-ib__eyebrow">On paper, on screen</p>
    <h3 class="gx-ib__title">Ink that<br /><span class="gx-ib__word">won't sit still
      <svg class="gx-ib__svg" viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true">
        <path class="gx-ib__bleed" d="M3 16 C 46 6, 92 22, 140 13 S 236 5, 297 15" />
        <path class="gx-ib__stroke" data-stroke d="M3 16 C 46 6, 92 22, 140 13 S 236 5, 297 15" />
        <path class="gx-ib__dry" d="M4 20 L 60 19 M 92 21 L 150 19 M 186 20 L 258 18" />
      </svg>
    </span></h3>
  </div>
  <div class="gx-ib__foot">
    <span>STROKE 1.4 PT</span>
    <button class="gx-ib__btn" type="button" data-ink>RE-INK</button>
    <span class="gx-ib__count" data-count>00</span>
  </div>
</div>
`;

const css = `
.gx-ib{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#F2EFE9;
  background:linear-gradient(175deg,#121110,#0E0E0E 65%);container-type:inline-size;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-ib *,.gx-ib *::before,.gx-ib *::after{box-sizing:border-box}
.gx-ib__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:20px 24px 18px}
.gx-ib__meta{position:absolute;top:14px;left:24px;right:24px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.15em;color:#5D5E58}
.gx-ib__meta [data-read]{color:#FF5C39}
.gx-ib__block{padding-bottom:6px}
.gx-ib__eyebrow{margin:0 0 10px;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.18em;
  text-transform:uppercase;color:#8A8B84}
.gx-ib__title{margin:0;font-size:clamp(30px,10.6cqi,62px);font-weight:500;line-height:1.02;letter-spacing:-.04em}
.gx-ib__word{position:relative;display:inline-block;font-style:italic;color:#FF5C39;padding-bottom:.12em}
.gx-ib__svg{position:absolute;left:-1%;bottom:-.06em;width:102%;height:.32em;overflow:visible}
.gx-ib__stroke,.gx-ib__bleed{fill:none;stroke:#FF5C39;stroke-width:2.4;stroke-linecap:round;vector-effect:non-scaling-stroke}
.gx-ib__stroke{stroke-dasharray:420;stroke-dashoffset:420;transition:stroke-dashoffset 1.15s cubic-bezier(.22,1,.36,1)}
.gx-ib__bleed{stroke-width:5;opacity:0;filter:blur(4px);transition:opacity .6s}
.gx-ib__dry{fill:none;stroke:rgba(242,239,233,.18);stroke-width:1;stroke-dasharray:2 5}
.gx-ib__stow .gx-ib__stroke,.gx-ib.is-wet .gx-ib__stroke{stroke-dashoffset:0}
.gx-ib.is-wet .gx-ib__bleed{opacity:.55;animation:gx-ib-creep 3.4s ease-in-out infinite}
.gx-ib__foot{position:absolute;left:24px;right:24px;bottom:15px;display:flex;align-items:center;gap:12px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.15em;color:#5D5E58}
.gx-ib__foot:before{content:"";order:0;flex:1;height:1px;background:rgba(242,239,233,.1)}
.gx-ib__btn{appearance:none;order:1;border:1px solid rgba(255,92,57,.4);background:transparent;color:#FF5C39;
  font-family:inherit;font-size:9px;letter-spacing:.15em;padding:5px 9px;cursor:pointer;transition:.25s}
.gx-ib__btn:hover{background:#FF5C39;color:#1A0A06}
.gx-ib__btn:focus-visible{outline:none;box-shadow:0 0 0 1px #F2EFE9}
.gx-ib__count{order:2;color:#8A8B84;font-variant-numeric:tabular-nums}
@keyframes gx-ib-creep{0%,100%{transform:translateY(0) scaleX(1);opacity:.5}50%{transform:translateY(1px) scaleX(1.01);opacity:.72}}
@media (max-width:520px){.gx-ib__stage{padding:18px 16px 14px}.gx-ib__meta,.gx-ib__foot{left:16px;right:16px}}
@media (prefers-reduced-motion:reduce){.gx-ib.is-wet .gx-ib__bleed{animation:none}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden bg-[#0E0E0E] px-6 py-5 text-[#F2EFE9] [container-type:inline-size]" data-stage>
  <div class="absolute inset-x-6 top-3.5 flex justify-between font-mono text-[9px] tracking-[0.15em] text-[#5D5E58]">
    <span>CRAFT / 03</span><span class="text-[#FF5C39]" data-read>INK 00 / DRY</span>
  </div>
  <div class="pb-1.5">
    <p class="mb-2.5 font-mono text-[9px] uppercase tracking-[0.18em] text-[#8A8B84]">On paper, on screen</p>
    <h3 class="m-0 text-[clamp(30px,10.6cqi,62px)] font-medium leading-[1.02] tracking-[-0.04em]">Ink that<br />
      <span class="relative inline-block pb-[0.12em] italic text-[#FF5C39]">won't sit still
        <svg class="absolute -bottom-[0.06em] left-[-1%] h-[0.32em] w-[102%] overflow-visible" viewBox="0 0 300 26" preserveAspectRatio="none" aria-hidden="true">
          <path class="gx-ib__bleed" d="M3 16 C 46 6, 92 22, 140 13 S 236 5, 297 15" />
          <path class="gx-ib__stroke" data-stroke d="M3 16 C 46 6, 92 22, 140 13 S 236 5, 297 15" />
          <path class="gx-ib__dry" d="M4 20 L 60 19 M 92 21 L 150 19 M 186 20 L 258 18" />
        </svg>
      </span>
    </h3>
  </div>
  <div class="absolute inset-x-6 bottom-3.5 flex items-center gap-3 font-mono text-[9px] tracking-[0.15em] text-[#5D5E58]">
    <span class="h-px flex-1 bg-[rgba(242,239,233,0.1)]"></span>
    <span>STROKE 1.4 PT</span>
    <button class="border border-[rgba(255,92,57,0.4)] bg-transparent px-2 py-1 font-mono text-[9px] tracking-[0.15em] text-[#FF5C39] transition hover:bg-[#FF5C39] hover:text-[#1A0A06]" type="button" data-ink>RE-INK</button>
    <span class="tabular-nums text-[#8A8B84]" data-count>00</span>
  </div>
</div>
`;

const twCss = `
div[data-gx="ink-bleed-underline"]{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
div[data-gx="ink-bleed-underline"] .gx-ib__stroke{fill:none;stroke:#FF5C39;stroke-width:2.4;stroke-linecap:round;vector-effect:non-scaling-stroke;stroke-dasharray:420;stroke-dashoffset:420;transition:stroke-dashoffset 1.15s cubic-bezier(.22,1,.36,1)}
div[data-gx="ink-bleed-underline"] .gx-ib__bleed{fill:none;stroke:#FF5C39;stroke-width:5;stroke-linecap:round;vector-effect:non-scaling-stroke;filter:blur(4px);opacity:0;transition:opacity .6s}
div[data-gx="ink-bleed-underline"] .gx-ib__dry{fill:none;stroke:rgba(242,239,233,0.18);stroke-width:1;stroke-dasharray:2 5}
div[data-gx="ink-bleed-underline"].is-wet .gx-ib__stroke{stroke-dashoffset:0}
div[data-gx="ink-bleed-underline"].is-wet .gx-ib__bleed{opacity:.55;animation:gx-ib-creep 3.4s ease-in-out infinite}
@keyframes gx-ib-creep{0%,100%{transform:translateY(0) scaleX(1);opacity:.5}50%{transform:translateY(1px) scaleX(1.01);opacity:.72}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const read = root.querySelector('[data-read]');
  const count = root.querySelector('[data-count]');
  const button = root.querySelector('[data-ink]');
  if (!stage) return () => {};
  const ac = new AbortController();
  let passes = 0;
  let timer = 0;

  const ink = () => {
    passes += 1;
    root.classList.remove('is-wet');
    stage.classList.remove('is-wet');
    void root.offsetWidth;
    root.classList.add('is-wet');
    stage.classList.add('is-wet');
    read.textContent = 'INK 0' + Math.min(9, passes) + ' / WET';
    count.textContent = String(passes).padStart(2, '0');
    clearTimeout(timer);
    timer = setTimeout(() => {
      read.textContent = 'INK 0' + Math.min(9, passes) + ' / DRY';
      stage.classList.remove('is-wet');
    }, 2600);
  };

  button.addEventListener('click', (event) => { event.stopPropagation(); ink(); }, { signal: ac.signal });
  stage.addEventListener('pointerenter', ink, { signal: ac.signal });
  stage.addEventListener('click', ink, { signal: ac.signal });

  timer = setTimeout(ink, 620);

  return () => {
    ac.abort();
    clearTimeout(timer);
    root.classList.remove('is-wet');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-ib',
  componentName: 'InkBleedUnderline'
});

export const mount = component.mount;
export const code = component.code;
export default component;
