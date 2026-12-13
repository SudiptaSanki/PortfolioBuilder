import { define } from '../_kit.js';

/* 28 — Secret Santa shuffle card
   A draw box with six names. Shuffle deals you a recipient that is never you and
   never the same person twice in a row, and the card turns over as it lands. */

export const meta = {
  slug: 'secret-santa-shuffle-card',
  name: 'Secret Santa shuffle card',
  group: 'Seasonal Commerce & RSVP Micro-UI',
  blurb: 'Six names in a hat. Each shuffle deals you a recipient that is never yourself and never a repeat, turning the card as it lands. The draw counter keeps the history honest.',
  hint: 'shuffle the draw'
};

const html = `
<div class="wf-ssc__head">
  <span class="wf-ssc__brand">SECRET SANTA / DRAW 28</span>
  <span class="wf-ssc__read" data-read>DRAWS 00 · READY</span>
</div>
<div class="wf-ssc__card" data-card>
  <span class="wf-ssc__label">YOU DRAW</span>
  <p class="wf-ssc__name" data-name>· · ·</p>
  <span class="wf-ssc__budget">GIFT UNDER ₹800 · DEC 24</span>
  <span class="wf-ssc__stars" aria-hidden="true"></span>
</div>
<div class="wf-ssc__names" data-names aria-hidden="true">
  <span class="wf-ssc__chip is-you">You</span>
  <span class="wf-ssc__chip">Priya</span>
  <span class="wf-ssc__chip">Arun</span>
  <span class="wf-ssc__chip">Neha</span>
  <span class="wf-ssc__chip">Kabir</span>
  <span class="wf-ssc__chip">Meera</span>
</div>
<div class="wf-ssc__foot">
  <button type="button" class="wf-ssc__btn" data-shuffle>Shuffle</button>
  <span class="wf-ssc__note">YOURSELF EXCLUDED · NO REPEATS</span>
</div>
`;

const css = `
.wf-ssc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F3EEE3;
  background:radial-gradient(120% 110% at 50% -10%,#1C1A16 0%,#111010 50%,#070707 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;flex-direction:column;
  padding:13px 16px 12px}
.wf-ssc *,.wf-ssc *::before,.wf-ssc *::after{box-sizing:border-box}
.wf-ssc__head{display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding-bottom:9px;border-bottom:1px solid rgba(228,194,123,.16)}
.wf-ssc__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.18em;color:#B79A60}
.wf-ssc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.11em;color:#CFC9BA;
  font-variant-numeric:tabular-nums}
.wf-ssc__card{position:relative;flex:1;display:flex;flex-direction:column;justify-content:center;gap:4px;margin:11px 0 10px;padding:18px 20px;background:linear-gradient(168deg,#EDE4CE,#D9CDB1);
  border:1px solid rgba(120,100,64,.4);box-shadow:0 16px 26px -18px rgba(0,0,0,.9);
  transform-origin:center;overflow:hidden}
.wf-ssc__card::after{content:'';position:absolute;inset:5px;border:1px solid rgba(140,110,60,.28);pointer-events:none}
.wf-ssc__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.24em;color:#8C6A34}
.wf-ssc__name{margin:8px 0 6px;font-size:clamp(28px,4.4vw,38px);font-weight:500;line-height:1;letter-spacing:-.03em;
  color:#26221B;min-height:1em}
.wf-ssc__budget{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.14em;color:#6E6250}
.wf-ssc__stars{position:absolute;right:12px;top:11px;width:26px;height:26px;
  background:linear-gradient(180deg,#B08A42,#7E5E22);
  clip-path:polygon(50% 0,61% 35%,98% 35%,68% 57%,79% 93%,50% 71%,21% 93%,32% 57%,2% 35%,39% 35%);opacity:.75}
.wf-ssc__names{display:flex;flex-wrap:wrap;gap:4px;margin-bottom:auto}
.wf-ssc__chip{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:#A29C8C;
  border:1px solid rgba(210,200,178,.14);padding:3px 6px;transition:color .22s,border-color .22s,background .22s}
.wf-ssc__chip.is-you{color:#6E6A60;border-style:dashed}
.wf-ssc__chip.is-drawn{color:#171307;background:#E4C27B;border-color:#E4C27B}
.wf-ssc__foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:10px}
.wf-ssc__btn{appearance:none;cursor:pointer;min-height:30px;padding:6px 12px;border:1px solid rgba(228,194,123,.42);
  background:rgba(14,12,10,.6);color:#F0DCA4;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.14em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-ssc__btn:hover{background:#E4C27B;color:#171307}
.wf-ssc__btn:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-ssc__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:#6E6A60}
.wf-ssc__card.is-dealing{animation:wf-ssc-deal .6s cubic-bezier(.3,.9,.3,1)}
@keyframes wf-ssc-deal{
  0%{transform:rotateY(0deg) translateY(0)}
  40%{transform:rotateY(-76deg) translateY(-2px)}
  41%{transform:rotateY(74deg)}
  100%{transform:rotateY(0deg) translateY(0)}}
@media (max-width:480px){.wf-ssc{padding:11px 12px 10px}.wf-ssc__note{display:none}}
`;

const twHtml = `
<div class="wf-ssc relative flex h-full min-h-[300px] w-full flex-col overflow-hidden bg-[#080807] px-3 pb-3 pt-3 font-sans text-[#F3EEE3] sm:px-4">
  <div class="flex items-center justify-between gap-2.5 border-b border-[rgba(228,194,123,0.16)] pb-2">
    <span class="font-mono text-[7.5px] tracking-[0.18em] text-[#B79A60]">SECRET SANTA / DRAW 28</span>
    <span class="font-mono text-[7.5px] tabular-nums tracking-[0.11em] text-[#CFC9BA]" data-read>DRAWS 00 · READY</span>
  </div>
  <div class="relative my-2.5 flex flex-1 flex-col justify-center overflow-hidden border border-[rgba(120,100,64,0.4)] bg-[linear-gradient(168deg,#EDE4CE,#D9CDB1)] px-4 py-3.5 shadow-[0_16px_26px_-18px_rgba(0,0,0,0.9)]" data-card>
    <span class="font-mono text-[6px] tracking-[0.24em] text-[#8C6A34]">YOU DRAW</span>
    <p class="mb-1 mt-1 min-h-[1em] text-[clamp(22px,3.6vw,29px)] font-medium leading-none tracking-[-0.03em] text-[#26221B]" data-name>· · ·</p>
    <span class="font-mono text-[6px] tracking-[0.14em] text-[#6E6250]">GIFT UNDER ₹800 · DEC 24</span>
  </div>
  <div class="mb-1 flex flex-wrap gap-1" data-names aria-hidden="true">
    <span class="wf-ssc__chip border border-dashed border-[rgba(210,200,178,0.14)] px-1.5 py-0.5 font-mono text-[6.5px] tracking-[0.1em] text-[#6E6A60]">You</span>
    <span class="wf-ssc__chip border border-[rgba(210,200,178,0.14)] px-1.5 py-0.5 font-mono text-[6.5px] tracking-[0.1em] text-[#A29C8C]">Priya</span>
    <span class="wf-ssc__chip border border-[rgba(210,200,178,0.14)] px-1.5 py-0.5 font-mono text-[6.5px] tracking-[0.1em] text-[#A29C8C]">Arun</span>
    <span class="wf-ssc__chip border border-[rgba(210,200,178,0.14)] px-1.5 py-0.5 font-mono text-[6.5px] tracking-[0.1em] text-[#A29C8C]">Neha</span>
    <span class="wf-ssc__chip border border-[rgba(210,200,178,0.14)] px-1.5 py-0.5 font-mono text-[6.5px] tracking-[0.1em] text-[#A29C8C]">Kabir</span>
    <span class="wf-ssc__chip border border-[rgba(210,200,178,0.14)] px-1.5 py-0.5 font-mono text-[6.5px] tracking-[0.1em] text-[#A29C8C]">Meera</span>
  </div>
  <div class="flex items-center justify-between gap-2.5 pt-1.5">
    <button type="button" class="min-h-[30px] cursor-pointer border border-[rgba(228,194,123,0.42)] bg-[rgba(14,12,10,0.6)] px-3 py-1.5 font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#F0DCA4]" data-shuffle>Shuffle</button>
    <span class="hidden font-mono text-[6.5px] tracking-[0.12em] text-[#6E6A60] sm:inline">YOURSELF EXCLUDED · NO REPEATS</span>
  </div>
</div>
`;

const twCss = `
[data-card]::after{content:'';position:absolute;inset:5px;border:1px solid rgba(140,110,60,0.28);pointer-events:none}
.wf-ssc__chip{transition:color .22s,border-color .22s,background .22s}
.wf-ssc__chip.is-drawn{color:#171307;background:#E4C27B;border-color:#E4C27B}
.wf-ssc__card.is-dealing{animation:wf-ssc-deal .6s cubic-bezier(.3,.9,.3,1)}
@keyframes wf-ssc-deal{
  0%{transform:rotateY(0deg) translateY(0)}
  40%{transform:rotateY(-76deg) translateY(-2px)}
  41%{transform:rotateY(74deg)}
  100%{transform:rotateY(0deg) translateY(0)}}
[data-shuffle]{transition:background .25s,color .25s}
[data-shuffle]:hover{background:#E4C27B;color:#171307}
[data-shuffle]:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
`;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const name = root.querySelector('[data-name]');
  const read = root.querySelector('[data-read]');
  const shuffle = root.querySelector('[data-shuffle]');
  const chips = Array.from(root.querySelectorAll('[data-names] .wf-ssc__chip'));
  if (!card || !shuffle) return () => {};
  const ac = new AbortController();
  const names = ['Priya', 'Arun', 'Neha', 'Kabir', 'Meera'];
  let draws = 0;
  let last = '';
  let dealt = 0;

  shuffle.addEventListener('click', () => {
    const pool = names.filter((item) => item !== last);
    const pick = pool[Math.floor(Math.random() * pool.length)] || names[0];
    last = pick;
    draws += 1;
    dealt += 1;
    card.classList.remove('is-dealing');
    void card.offsetWidth;
    card.classList.add('is-dealing');
    window.setTimeout(() => {
      if (name) name.textContent = pick;
    }, 240);
    chips.forEach((chip) => chip.classList.toggle('is-drawn', chip.textContent === pick));
    if (read) read.textContent = 'DRAWS ' + String(draws).padStart(2, '0') + ' · ' + pick.toUpperCase();
    root.dataset.draws = String(draws);
    root.dataset.recipient = pick;
  }, { signal: ac.signal });

  return () => {
    ac.abort();
    card.classList.remove('is-dealing');
    chips.forEach((chip) => chip.classList.remove('is-drawn'));
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-ssc',
  componentName: 'SecretSantaShuffleCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
