import { define } from '../_kit.js';

/* 24 — Festival ticket stub tear
   A printed ticket with a perforated seat stub. Pull the stub and the paper gives
   along the dots; past the notch it comes away in your hand. */

export const meta = {
  slug: 'festival-ticket-stub-tear',
  name: 'Festival ticket stub tear',
  group: 'Festival Lanterns & Cultural Lights',
  blurb: 'A letterpressed ticket with a perforated stub. Drag the stub to pull it along the dots; past the notch the paper parts and the seat comes away. Reprint issues a fresh one.',
  hint: 'pull the stub'
};

const html = `
<div class="wf-tst__table" aria-hidden="true"></div>
<div class="wf-tst__ticket" data-ticket>
  <div class="wf-tst__main">
    <span class="wf-tst__brand">NORTH MARKET · MIDWINTER</span>
    <p class="wf-tst__title">Night<br /><em>market.</em></p>
    <span class="wf-tst__meta">DEC 24 · 19:00 · GATE C · GENERAL</span>
    <span class="wf-tst__serial">NO. 004 218</span>
  </div>
  <span class="wf-tst__perf" aria-hidden="true"></span>
  <button type="button" class="wf-tst__stub" data-stub aria-label="Pull to tear the stub">
    <span class="wf-tst__seat">A-12</span>
    <span class="wf-tst__admit">ADMIT ONE</span>
    <em class="wf-tst__pull">PULL</em>
  </button>
</div>
<div class="wf-tst__hud">
  <span>TICKET / STUB 24</span>
  <span class="wf-tst__read" data-read>TEAR 000% · INTACT</span>
</div>
<div class="wf-tst__foot">
  <span class="wf-tst__note">PERFORATED · 14 DOTS PER CM</span>
  <button type="button" class="wf-tst__btn" data-reprint>Reprint</button>
</div>
`;

const css = `
.wf-tst{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F3EDE0;
  background:radial-gradient(120% 110% at 50% 0%,#1A1712 0%,#100D0A 52%,#070605 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;touch-action:none;--p:0}
.wf-tst *,.wf-tst *::before,.wf-tst *::after{box-sizing:border-box}
.wf-tst__table{position:absolute;inset:0;
  background:repeating-linear-gradient(90deg,rgba(228,194,123,.05) 0 1px,transparent 1px 46px)}
.wf-tst__ticket{position:absolute;left:50%;top:50%;width:min(84%,420px);height:150px;margin:-84px 0 0;
  transform:translateX(-50%) rotate(-1.2deg);display:flex;
  background:linear-gradient(168deg,#EFE7D4,#DFD5BD);border:1px solid rgba(120,104,72,.42);
  box-shadow:0 26px 40px -20px rgba(0,0,0,.9)}
.wf-tst__main{position:relative;flex:1;padding:13px 14px;min-width:0}
.wf-tst__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.18em;color:#8C6A34}
.wf-tst__title{margin:7px 0 6px;font-size:clamp(20px,3vw,25px);font-weight:500;line-height:.92;
  letter-spacing:-.04em;color:#26221B}
.wf-tst__title em{font-style:normal;font-weight:300;color:#8C6A34}
.wf-tst__meta{display:block;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.12em;color:#6A6252}
.wf-tst__serial{position:absolute;right:12px;bottom:11px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:5.5px;letter-spacing:.14em;color:#8E846E}
.wf-tst__perf{position:absolute;left:calc(100% - 96px);top:0;bottom:0;width:2px;
  background:repeating-linear-gradient(180deg,rgba(80,66,42,.5) 0 3px,transparent 3px 7px)}
.wf-tst__stub{position:absolute;right:0;top:0;bottom:0;width:96px;border:0;border-left:1px dashed rgba(80,66,42,.45);
  background:linear-gradient(168deg,#E9E0CA,#D8CDB2);cursor:grab;padding:0;
  display:flex;flex-direction:column;align-items:center;justify-content:center;gap:3px;touch-action:none;
  transform:translate3d(calc(var(--p) * 58px),calc(var(--p) * 4px),0) rotate(calc(var(--p) * 5deg));
  transition:transform .05s linear;box-shadow:-6px 0 12px -8px rgba(0,0,0,.5)}
.wf-tst__stub:active{cursor:grabbing}
.wf-tst__stub:focus-visible{outline:1px solid #8C6A34;outline-offset:-4px}
.wf-tst__seat{font-size:19px;font-weight:600;letter-spacing:.02em;color:#2A251C}
.wf-tst__admit{font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.16em;color:#6A6252}
.wf-tst__pull{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:5px;letter-spacing:.2em;
  color:#9A8E74;margin-top:4px}
.wf-tst.is-torn .wf-tst__stub{transform:translate3d(78px,42px,0) rotate(19deg);opacity:.94;cursor:default}
.wf-tst.is-torn .wf-tst__perf{opacity:.4}
.wf-tst__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#8A7C64;pointer-events:none}
.wf-tst__read{color:#E4C27B;font-variant-numeric:tabular-nums}
.wf-tst__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;
  justify-content:space-between;gap:12px}
.wf-tst__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;color:#6E6250}
.wf-tst__btn{appearance:none;cursor:pointer;min-height:28px;padding:5px 9px;border:1px solid rgba(228,194,123,.32);
  background:transparent;color:#C9B587;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.13em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-tst__btn:hover{background:#E4C27B;color:#171307}
.wf-tst__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
@media (max-width:480px){.wf-tst__ticket{height:136px;margin-top:-78px;width:86%}
  .wf-tst__perf{left:calc(100% - 84px)}.wf-tst__stub{width:84px}.wf-tst__note{display:none}}
`;

const twHtml = `
<div class="wf-tst relative h-full min-h-[300px] w-full touch-none overflow-hidden bg-[#0A0806] font-sans text-[#F3EDE0]">
  <span class="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(228,194,123,0.05)_0_1px,transparent_1px_46px)]" aria-hidden="true"></span>
  <div class="absolute left-1/2 top-1/2 -ml-0 flex h-[136px] w-[86%] -translate-x-1/2 -rotate-[1.2deg] border border-[rgba(120,104,72,0.42)] bg-[linear-gradient(168deg,#EFE7D4,#DFD5BD)] shadow-[0_26px_40px_-20px_rgba(0,0,0,0.9)] sm:h-[150px] sm:w-[min(84%,420px)]" data-ticket>
    <div class="relative min-w-0 flex-1 px-3.5 py-[13px]">
      <span class="font-mono text-[6px] tracking-[0.18em] text-[#8C6A34]">NORTH MARKET · MIDWINTER</span>
      <p class="mb-1.5 mt-[7px] text-[clamp(20px,3vw,25px)] font-medium leading-[0.92] tracking-[-0.04em] text-[#26221B]">Night<br /><em class="font-light not-italic text-[#8C6A34]">market.</em></p>
      <span class="block font-mono text-[6px] tracking-[0.12em] text-[#6A6252]">DEC 24 · 19:00 · GATE C · GENERAL</span>
      <span class="absolute bottom-[11px] right-3 font-mono text-[5.5px] tracking-[0.14em] text-[#8E846E]">NO. 004 218</span>
    </div>
    <button type="button" class="wf-tst__stub absolute bottom-0 right-0 top-0 flex w-[84px] cursor-grab touch-none flex-col items-center justify-center gap-[3px] border-0 border-l border-dashed border-[rgba(80,66,42,0.45)] bg-[linear-gradient(168deg,#E9E0CA,#D8CDB2)] p-0 sm:w-24" data-stub aria-label="Pull to tear the stub">
      <span class="text-[19px] font-semibold tracking-[0.02em] text-[#2A251C]">A-12</span>
      <span class="font-mono text-[5.5px] tracking-[0.16em] text-[#6A6252]">ADMIT ONE</span>
      <em class="mt-1 font-mono text-[5px] not-italic tracking-[0.2em] text-[#9A8E74]">PULL</em>
    </button>
  </div>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#8A7C64]">
    <span>TICKET / STUB 24</span><span class="tabular-nums text-[#E4C27B]" data-read>TEAR 000% · INTACT</span>
  </div>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center justify-between gap-3">
    <span class="hidden font-mono text-[6.5px] tracking-[0.14em] text-[#6E6250] sm:inline">PERFORATED · 14 DOTS PER CM</span>
    <button type="button" class="ml-auto min-h-[28px] cursor-pointer border border-[rgba(228,194,123,0.32)] bg-transparent px-[9px] py-[5px] font-mono text-[7.5px] uppercase tracking-[0.13em] text-[#C9B587]" data-reprint>Reprint</button>
  </div>
</div>
`;

const twCss = `
.wf-tst{--p:0}
.wf-tst__stub{transform:translate3d(calc(var(--p) * 58px),calc(var(--p) * 4px),0) rotate(calc(var(--p) * 5deg));transition:transform .05s linear;box-shadow:-6px 0 12px -8px rgba(0,0,0,0.5);border-left:1px dashed rgba(80,66,42,0.45)}
.wf-tst__stub:active{cursor:grabbing}
.wf-tst__stub:focus-visible{outline:1px solid #8C6A34;outline-offset:-4px}
.wf-tst.is-torn .wf-tst__stub{transform:translate3d(78px,42px,0) rotate(19deg);opacity:.94;cursor:default}
.wf-tst__btn{transition:background .25s,color .25s}
.wf-tst__btn:hover{background:#E4C27B;color:#171307}
.wf-tst__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
`;

function setup(root) {
  const stub = root.querySelector('[data-stub]');
  const read = root.querySelector('[data-read]');
  const reprint = root.querySelector('[data-reprint]');
  if (!stub) return () => {};
  const ac = new AbortController();
  let progress = 0;
  let dragging = false;
  let startX = 0;
  let startP = 0;

  const apply = (next, snap) => {
    progress = Math.max(0, Math.min(1, next));
    root.style.setProperty('--p', (snap ? 1 : progress).toFixed(3));
    const percent = Math.round(progress * 100);
    const torn = Boolean(progress >= 0.9 || snap);
    root.classList.toggle('is-torn', torn);
    root.dataset.tear = String(percent);
    if (read) read.textContent = torn ? 'TORN · SEAT A-12 · ADMIT ONE' : 'TEAR ' + String(percent).padStart(3, '0') + '% · INTACT';
  };

  stub.addEventListener('pointerdown', (event) => {
    if (root.classList.contains('is-torn')) return;
    dragging = true;
    startX = event.clientX;
    startP = progress;
    try { stub.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    event.preventDefault();
  }, { signal: ac.signal });

  stub.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    apply(startP + (event.clientX - startX) / 110);
  }, { signal: ac.signal });

  const end = () => {
    if (!dragging) return;
    dragging = false;
    if (progress > 0.55) apply(1, true);
    else apply(0);
  };
  stub.addEventListener('pointerup', end, { signal: ac.signal });
  stub.addEventListener('pointercancel', end, { signal: ac.signal });

  stub.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowRight') { apply(progress + 0.15); if (progress >= 0.9) apply(1, true); }
    if (event.key === 'Enter') apply(1, true);
  }, { signal: ac.signal });

  if (reprint) {
    reprint.addEventListener('click', () => {
      root.classList.remove('is-torn');
      apply(0);
    }, { signal: ac.signal });
  }

  apply(0);

  return () => {
    ac.abort();
    dragging = false;
    root.style.removeProperty('--p');
    root.classList.remove('is-torn');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-tst',
  componentName: 'FestivalTicketStubTear'
});

export const mount = component.mount;
export const code = component.code;
export default component;
