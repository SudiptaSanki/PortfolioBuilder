import { define } from '../_kit.js';

/* 30 — Greeting stamp composer
   Build a line from word chips, then stamp the card: the postmark lands at an
   angle with a date, and the composer reports the word count and the state. */

export const meta = {
  slug: 'greeting-stamp-composer',
  name: 'Greeting stamp composer',
  group: 'Seasonal Commerce & RSVP Micro-UI',
  blurb: 'Assemble a greeting from word chips, then stamp it: a postmark lands at an angle with the date. Word count, stamp state and a reset are all on the card.',
  hint: 'build a line · stamp'
};

const html = `
<div class="wf-gsc__card" data-card>
  <div class="wf-gsc__head">
    <span class="wf-gsc__brand">MIDWINTER POST · NO. 30</span>
    <span class="wf-gsc__count" data-count>WORDS 00</span>
  </div>
  <p class="wf-gsc__line" data-line><em class="wf-gsc__empty" data-empty>choose words below</em></p>
  <div class="wf-gsc__chips" data-chips role="group" aria-label="Word chips">
    <button type="button" class="wf-gsc__chip" data-word="Warmest">Warmest</button>
    <button type="button" class="wf-gsc__chip" data-word="wishes">wishes</button>
    <button type="button" class="wf-gsc__chip" data-word="for">for</button>
    <button type="button" class="wf-gsc__chip" data-word="a">a</button>
    <button type="button" class="wf-gsc__chip" data-word="quiet">quiet</button>
    <button type="button" class="wf-gsc__chip" data-word="bright">bright</button>
    <button type="button" class="wf-gsc__chip" data-word="new">new</button>
    <button type="button" class="wf-gsc__chip" data-word="year">year</button>
    <button type="button" class="wf-gsc__chip" data-word="and">and</button>
    <button type="button" class="wf-gsc__chip" data-word="always">always</button>
  </div>
  <div class="wf-gsc__foot">
    <button type="button" class="wf-gsc__btn" data-stamp>Stamp it</button>
    <span class="wf-gsc__read" data-read>UNSTAMPED · 0 WORDS</span>
    <button type="button" class="wf-gsc__reset" data-reset>New card</button>
  </div>
  <span class="wf-gsc__postmark" data-postmark aria-hidden="true">
    <b>DEC 24</b>
    <i>NORTH POST</i>
  </span>
</div>
`;

const css = `
.wf-gsc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F3EEE3;
  background:radial-gradient(120% 110% at 50% 0%,#191713 0%,#100E0C 50%,#070605 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;display:flex;align-items:center;justify-content:center;
  padding:22px 20px}
.wf-gsc *,.wf-gsc *::before,.wf-gsc *::after{box-sizing:border-box}
.wf-gsc__card{position:relative;width:100%;max-width:440px;padding:12px 14px 11px;
  background:linear-gradient(170deg,#F0E8D6,#DFD4BB);border:1px solid rgba(120,102,66,.42);
  box-shadow:0 20px 34px -20px rgba(0,0,0,.9)}
.wf-gsc__head{display:flex;align-items:center;justify-content:space-between;gap:10px;
  padding-bottom:7px;border-bottom:1px solid rgba(120,102,66,.3)}
.wf-gsc__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.2em;color:#8C6A34}
.wf-gsc__count{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:#6E6250;
  font-variant-numeric:tabular-nums}
.wf-gsc__line{position:relative;margin:9px 0 10px;min-height:44px;font-size:clamp(14px,2.3vw,18px);line-height:1.28;
  color:#2A261E;letter-spacing:-.01em;display:flex;flex-wrap:wrap;gap:0 5px;align-items:baseline}
.wf-gsc__word{display:inline-block;animation:wf-gsc-drop .28s ease-out}
@keyframes wf-gsc-drop{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}
.wf-gsc__empty{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.14em;color:#9A8E76}
.wf-gsc__chips{display:flex;flex-wrap:wrap;gap:4px}
.wf-gsc__chip{appearance:none;cursor:pointer;border:1px solid rgba(120,102,66,.34);background:transparent;
  padding:3px 7px;font-family:'Switzer',ui-sans-serif,sans-serif;font-size:9.5px;color:#4A4232;
  transition:background .2s,color .2s,border-color .2s}
.wf-gsc__chip:hover{background:#2A261E;color:#F0E8D6;border-color:#2A261E}
.wf-gsc__chip:focus-visible{outline:1px solid #8C6A34;outline-offset:2px}
.wf-gsc__chip:disabled{opacity:.35;cursor:default}
.wf-gsc__foot{display:flex;align-items:center;gap:8px;margin-top:10px;padding-top:8px;
  border-top:1px solid rgba(120,102,66,.26)}
.wf-gsc__btn{appearance:none;cursor:pointer;min-height:26px;padding:4px 9px;border:1px solid #8C2C34;
  background:#8C2C34;color:#F7EFE0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.13em;text-transform:uppercase;transition:background .22s,border-color .22s}
.wf-gsc__btn:hover{background:#6E1F26}
.wf-gsc__btn:focus-visible{outline:1px solid #6E1F26;outline-offset:2px}
.wf-gsc__btn:disabled{cursor:default;background:transparent;border-color:rgba(120,102,66,.35);color:#9A8E76}
.wf-gsc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.12em;color:#7A6E56;
  font-variant-numeric:tabular-nums}
.wf-gsc__reset{margin-left:auto;appearance:none;cursor:pointer;border:0;background:transparent;padding:2px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;letter-spacing:.12em;color:#8A7E66;
  text-decoration:underline;text-underline-offset:2px;transition:color .2s}
.wf-gsc__reset:hover{color:#2A261E}
.wf-gsc__reset:focus-visible{outline:1px solid #8C6A34;outline-offset:2px}
.wf-gsc__postmark{position:absolute;right:12px;top:8px;width:58px;height:58px;border:2px solid rgba(140,44,52,.55);
  border-radius:50%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;
  transform:rotate(-13deg) scale(1.6);opacity:0;pointer-events:none;
  transition:opacity .28s,transform .34s cubic-bezier(.2,1.4,.4,1)}
.wf-gsc__postmark b{font-size:8px;letter-spacing:.06em;color:#8C2C34}
.wf-gsc__postmark i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:4.5px;
  letter-spacing:.16em;color:#8C2C34}
.wf-gsc.is-stamped .wf-gsc__postmark{opacity:.85;transform:rotate(-13deg) scale(1)}
.wf-gsc.is-stamped .wf-gsc__line{color:#241F17}
@media (max-width:480px){.wf-gsc{padding:16px 12px}.wf-gsc__postmark{width:50px;height:50px}
  .wf-gsc__read{display:none}}
`;

const twHtml = `
<div class="wf-gsc relative flex h-full min-h-[300px] w-full items-center justify-center overflow-hidden bg-[#080706] px-3 py-4 font-sans text-[#F3EEE3] sm:px-5">
  <div class="relative w-full max-w-[440px] border border-[rgba(120,102,66,0.42)] bg-[linear-gradient(170deg,#F0E8D6,#DFD4BB)] px-3.5 pb-[11px] pt-3 shadow-[0_20px_34px_-20px_rgba(0,0,0,0.9)]" data-card>
    <div class="flex items-center justify-between gap-2.5 border-b border-[rgba(120,102,66,0.3)] pb-[7px]">
      <span class="font-mono text-[6px] tracking-[0.2em] text-[#8C6A34]">MIDWINTER POST · NO. 30</span>
      <span class="font-mono text-[6.5px] tabular-nums tracking-[0.12em] text-[#6E6250]" data-count>WORDS 00</span>
    </div>
    <p class="mb-2.5 mt-2 flex min-h-[44px] flex-wrap items-baseline gap-x-[5px] text-[clamp(14px,2.3vw,18px)] leading-[1.28] tracking-[-0.01em] text-[#2A261E]" data-line><em class="font-mono text-[8px] not-italic tracking-[0.14em] text-[#9A8E76]" data-empty>choose words below</em></p>
    <div class="flex flex-wrap gap-1" data-chips role="group" aria-label="Word chips">
      <button type="button" class="wf-gsc__chip cursor-pointer border border-[rgba(120,102,66,0.34)] bg-transparent px-[7px] py-[3px] text-[9.5px] text-[#4A4232]" data-word="Warmest">Warmest</button>
      <button type="button" class="wf-gsc__chip cursor-pointer border border-[rgba(120,102,66,0.34)] bg-transparent px-[7px] py-[3px] text-[9.5px] text-[#4A4232]" data-word="wishes">wishes</button>
      <button type="button" class="wf-gsc__chip cursor-pointer border border-[rgba(120,102,66,0.34)] bg-transparent px-[7px] py-[3px] text-[9.5px] text-[#4A4232]" data-word="for">for</button>
      <button type="button" class="wf-gsc__chip cursor-pointer border border-[rgba(120,102,66,0.34)] bg-transparent px-[7px] py-[3px] text-[9.5px] text-[#4A4232]" data-word="a">a</button>
      <button type="button" class="wf-gsc__chip cursor-pointer border border-[rgba(120,102,66,0.34)] bg-transparent px-[7px] py-[3px] text-[9.5px] text-[#4A4232]" data-word="quiet">quiet</button>
      <button type="button" class="wf-gsc__chip cursor-pointer border border-[rgba(120,102,66,0.34)] bg-transparent px-[7px] py-[3px] text-[9.5px] text-[#4A4232]" data-word="bright">bright</button>
      <button type="button" class="wf-gsc__chip cursor-pointer border border-[rgba(120,102,66,0.34)] bg-transparent px-[7px] py-[3px] text-[9.5px] text-[#4A4232]" data-word="new">new</button>
      <button type="button" class="wf-gsc__chip cursor-pointer border border-[rgba(120,102,66,0.34)] bg-transparent px-[7px] py-[3px] text-[9.5px] text-[#4A4232]" data-word="year">year</button>
      <button type="button" class="wf-gsc__chip cursor-pointer border border-[rgba(120,102,66,0.34)] bg-transparent px-[7px] py-[3px] text-[9.5px] text-[#4A4232]" data-word="and">and</button>
      <button type="button" class="wf-gsc__chip cursor-pointer border border-[rgba(120,102,66,0.34)] bg-transparent px-[7px] py-[3px] text-[9.5px] text-[#4A4232]" data-word="always">always</button>
    </div>
    <div class="mt-2.5 flex items-center gap-2 border-t border-[rgba(120,102,66,0.26)] pt-2">
      <button type="button" class="min-h-[26px] cursor-pointer border border-[#8C2C34] bg-[#8C2C34] px-[9px] py-1 font-mono text-[6.5px] uppercase tracking-[0.13em] text-[#F7EFE0]" data-stamp>Stamp it</button>
      <span class="hidden font-mono text-[6px] tabular-nums tracking-[0.12em] text-[#7A6E56] sm:inline" data-read>UNSTAMPED · 0 WORDS</span>
      <button type="button" class="ml-auto cursor-pointer border-0 bg-transparent p-0.5 font-mono text-[6px] tracking-[0.12em] text-[#8A7E66] underline underline-offset-2" data-reset>New card</button>
    </div>
    <span class="wf-gsc__postmark absolute right-3 top-2 flex h-[50px] w-[50px] flex-col items-center justify-center gap-px rounded-full border-2 border-[rgba(140,44,52,0.55)] opacity-0 sm:h-[58px] sm:w-[58px]" data-postmark aria-hidden="true"><b class="text-[8px] tracking-[0.06em] text-[#8C2C34]">DEC 24</b><i class="font-mono text-[4.5px] not-italic tracking-[0.16em] text-[#8C2C34]">NORTH POST</i></span>
  </div>
</div>
`;

const twCss = `
.wf-gsc__word{display:inline-block;animation:wf-gsc-drop .28s ease-out}
@keyframes wf-gsc-drop{from{opacity:0;transform:translateY(-5px)}to{opacity:1;transform:none}}
.wf-gsc__chip{transition:background .2s,color .2s,border-color .2s}
.wf-gsc__chip:hover{background:#2A261E;color:#F0E8D6;border-color:#2A261E}
.wf-gsc__chip:focus-visible{outline:1px solid #8C6A34;outline-offset:2px}
.wf-gsc__chip:disabled{opacity:.35;cursor:default}
[data-stamp]{transition:background .22s,border-color .22s}
[data-stamp]:hover{background:#6E1F26}
[data-stamp]:focus-visible{outline:1px solid #6E1F26;outline-offset:2px}
[data-stamp]:disabled{cursor:default;background:transparent;border-color:rgba(120,102,66,0.35);color:#9A8E76}
[data-reset]{transition:color .2s}
[data-reset]:hover{color:#2A261E}
[data-reset]:focus-visible{outline:1px solid #8C6A34;outline-offset:2px}
[data-postmark]{transform:rotate(-13deg) scale(1.6);transition:opacity .28s,transform .34s cubic-bezier(.2,1.4,.4,1)}
.wf-gsc.is-stamped [data-postmark]{opacity:.85;transform:rotate(-13deg) scale(1)}
.wf-gsc.is-stamped [data-line]{color:#241F17}
`;

function setup(root) {
  const line = root.querySelector('[data-line]');
  const empty = root.querySelector('[data-empty]');
  const count = root.querySelector('[data-count]');
  const read = root.querySelector('[data-read]');
  const stamp = root.querySelector('[data-stamp]');
  const reset = root.querySelector('[data-reset]');
  const chips = Array.from(root.querySelectorAll('[data-word]'));
  if (!line || !stamp) return () => {};
  const ac = new AbortController();
  let words = [];

  const paint = () => {
    const size = words.length;
    if (count) count.textContent = 'WORDS ' + String(size).padStart(2, '0');
    if (read) read.textContent = (root.classList.contains('is-stamped') ? 'STAMPED' : 'UNSTAMPED') + ' · ' + size + (size === 1 ? ' WORD' : ' WORDS');
    if (empty) empty.hidden = size > 0;
    stamp.disabled = size === 0;
    root.dataset.words = String(size);
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      if (words.length >= 7) return;
      const word = chip.dataset.word;
      words.push(word);
      const node = document.createElement('span');
      node.className = 'wf-gsc__word';
      node.textContent = word;
      line.appendChild(node);
      chip.disabled = true;
      root.classList.remove('is-stamped');
      paint();
    }, { signal: ac.signal });
  });

  stamp.addEventListener('click', () => {
    if (!words.length) return;
    root.classList.add('is-stamped');
    paint();
  }, { signal: ac.signal });

  if (reset) {
    reset.addEventListener('click', () => {
      words = [];
      line.querySelectorAll('.wf-gsc__word').forEach((node) => node.remove());
      chips.forEach((chip) => { chip.disabled = false; });
      root.classList.remove('is-stamped');
      paint();
    }, { signal: ac.signal });
  }

  paint();

  return () => {
    ac.abort();
    line.querySelectorAll('.wf-gsc__word').forEach((node) => node.remove());
    chips.forEach((chip) => { chip.disabled = false; });
    words = [];
    root.classList.remove('is-stamped');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-gsc',
  componentName: 'GreetingStampComposer'
});

export const mount = component.mount;
export const code = component.code;
export default component;
