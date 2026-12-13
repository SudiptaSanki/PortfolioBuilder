import { define } from '../_kit.js';

/* 12 — Wax seal greeting card
   A cream card closed with a wax seal. Press the seal and it splits in two,
   the flap lifts and the note inside comes up. Reseal puts it back together. */

export const meta = {
  slug: 'wax-seal-greeting-card',
  name: 'Wax seal greeting card',
  group: 'Christmas & Advent Interactions',
  blurb: 'A cream card on a dark table, sealed in berry wax with an embossed initial. Press the seal: it cracks in two, the flap lifts and the message rises. Reseal closes it.',
  hint: 'break the seal'
};

const html = `
<span class="wf-wsc__table" aria-hidden="true"></span>
<div class="wf-wsc__card" data-card>
  <div class="wf-wsc__letter" data-letter>
    <span class="wf-wsc__stamp">DEC 24 · 2026</span>
    <p class="wf-wsc__salut">Dear friend,</p>
    <p class="wf-wsc__line">Warmest wishes for a quiet,<br />bright December.</p>
    <span class="wf-wsc__sign">— Muse</span>
  </div>
  <div class="wf-wsc__flap" aria-hidden="true"></div>
  <button type="button" class="wf-wsc__seal" data-seal aria-pressed="false" aria-label="Break the wax seal">
    <span class="wf-wsc__wax wf-wsc__wax--l" aria-hidden="true"></span>
    <span class="wf-wsc__wax wf-wsc__wax--r" aria-hidden="true"></span>
    <span class="wf-wsc__stamp-ring" aria-hidden="true"></span>
    <span class="wf-wsc__emboss" aria-hidden="true">M</span>
  </button>
</div>
<div class="wf-wsc__hud">
  <span>CARD / WAX SEAL 12</span>
  <span class="wf-wsc__read" data-read>SEALED · PRESS THE WAX</span>
</div>
<div class="wf-wsc__foot">
  <span class="wf-wsc__note">HAND-POURED · BERRY WAX · EMBOSSED M</span>
  <button type="button" class="wf-wsc__btn" data-reseal>Reseal</button>
</div>
`;

const css = `
.wf-wsc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#EDE7D8;
  background:radial-gradient(120% 110% at 50% 0%,#1A1712 0%,#100D0A 52%,#070605 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.wf-wsc *,.wf-wsc *::before,.wf-wsc *::after{box-sizing:border-box}
.wf-wsc__table{position:absolute;inset:0;
  background:repeating-linear-gradient(90deg,rgba(228,194,123,.05) 0 1px,transparent 1px 42px),
  radial-gradient(70% 60% at 50% 40%,rgba(228,194,123,.06),transparent 70%)}
.wf-wsc__card{position:absolute;left:50%;top:50%;width:272px;height:168px;margin:-88px 0 0 -136px;
  background:linear-gradient(168deg,#EDE5D2,#DDD3BB);border:1px solid rgba(120,104,72,.4);
  box-shadow:0 24px 40px -18px rgba(0,0,0,.85);transform:rotate(-1.4deg)}
.wf-wsc__letter{position:absolute;left:12px;right:12px;top:12px;bottom:24px;padding:8px 10px;z-index:3;
  background:linear-gradient(174deg,#F6F0DF,#E9E0C9);border:1px solid rgba(120,104,72,.22);
  opacity:0;transform:translateY(16px);transition:opacity .5s .18s,transform .5s .18s;overflow:hidden}
.wf-wsc__stamp{display:inline-block;font-family:'Commit Mono',ui-monospace,monospace;font-size:6px;
  letter-spacing:.18em;color:#8C2C34;border-bottom:1px solid rgba(140,44,52,.35);padding-bottom:1px}
.wf-wsc__salut{margin:7px 0 2px;font-size:9px;color:#4A4335}
.wf-wsc__line{margin:0;font-size:13px;line-height:1.24;color:#2C2820;letter-spacing:-.01em}
.wf-wsc__sign{position:absolute;right:10px;bottom:6px;font-size:9px;font-style:italic;color:#7A6E56}
.wf-wsc__flap{position:absolute;left:0;right:0;bottom:0;height:78px;z-index:2;filter:drop-shadow(0 -1px 0 rgba(120,104,72,.28));
  background:linear-gradient(180deg,#E4DAC2,#D2C6AB);clip-path:polygon(0 0,50% 42%,100% 0,100% 100%,0 100%);
  transition:transform .55s cubic-bezier(.3,.9,.3,1),filter .55s;transform-origin:top center}
.wf-wsc__seal{position:absolute;left:50%;top:52%;width:64px;height:60px;margin:-30px 0 0 -32px;border:0;z-index:4;
  background:transparent;padding:0;cursor:pointer;transition:transform .3s}
.wf-wsc__seal:hover{transform:scale(1.05)}
.wf-wsc__seal:focus-visible{outline:1px solid #E4C27B;outline-offset:4px;border-radius:50%}
.wf-wsc__wax{position:absolute;inset:0;border-radius:47% 47% 49% 49% / 48% 48% 52% 52%;
  background:radial-gradient(circle at 34% 26%,#D05055,#A8232C 48%,#77161E 82%,#5A0F16);
  box-shadow:0 6px 12px -4px rgba(0,0,0,.7),inset -2px -3px 6px rgba(0,0,0,.4),inset 2px 2px 5px rgba(255,180,170,.25);
  transition:transform .55s cubic-bezier(.3,.9,.3,1),opacity .55s}
.wf-wsc__wax--l{clip-path:polygon(0 0,52% 0,45% 26%,56% 48%,43% 72%,51% 100%,0 100%)}
.wf-wsc__wax--r{clip-path:polygon(52% 0,100% 0,100% 100%,51% 100%,43% 72%,56% 48%,45% 26%)}
.wf-wsc__stamp-ring{position:absolute;left:50%;top:50%;width:44px;height:42px;margin:-21px 0 0 -22px;border-radius:50%;
  border:1px solid rgba(255,196,186,.42);box-shadow:inset 0 0 10px rgba(60,8,12,.45);transition:opacity .4s}
.wf-wsc__emboss{position:absolute;left:50%;top:50%;width:26px;height:26px;margin:-13px 0 0 -13px;
  border-radius:50%;border:1px solid rgba(255,190,180,.35);display:grid;place-items:center;
  font-family:'Switzer',ui-sans-serif,sans-serif;font-size:10px;font-weight:600;color:#F3D2CB;
  text-shadow:0 1px 0 rgba(70,10,16,.8),0 -1px 0 rgba(255,200,190,.35);transition:opacity .4s}
.wf-wsc.is-open .wf-wsc__flap{transform:scaleY(.24) translateY(4px);filter:brightness(.92)}
.wf-wsc.is-open .wf-wsc__letter{opacity:1;transform:translateY(0)}
.wf-wsc.is-open .wf-wsc__wax--l{transform:translate(-30px,22px) rotate(-26deg);opacity:.2}
.wf-wsc.is-open .wf-wsc__wax--r{transform:translate(32px,-6px) rotate(22deg);opacity:.2}
.wf-wsc.is-open .wf-wsc__emboss,.wf-wsc.is-open .wf-wsc__stamp-ring{opacity:0}
.wf-wsc.is-open .wf-wsc__seal{transform:scale(.9);z-index:1}
.wf-wsc__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#7F7565;pointer-events:none}
.wf-wsc__read{color:#C9A15C}
.wf-wsc__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;
  justify-content:space-between;gap:12px}
.wf-wsc__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#6E6555}
.wf-wsc__btn{appearance:none;cursor:pointer;min-height:28px;padding:5px 9px;border:1px solid rgba(201,161,92,.34);
  background:transparent;color:#C9A15C;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.13em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-wsc__btn:hover{background:#C9A15C;color:#171208}
.wf-wsc__btn:focus-visible{outline:1px solid #C9A15C;outline-offset:2px}
@media (max-width:480px){.wf-wsc__card{width:206px;height:134px;margin:-70px 0 0 -103px}
  .wf-wsc__note{display:none}}
`;

const twHtml = `
<div class="wf-wsc relative h-full min-h-[300px] w-full overflow-hidden bg-[#0A0806] font-sans text-[#EDE7D8]">
  <span class="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgba(228,194,123,0.05)_0_1px,transparent_1px_42px),radial-gradient(70%_60%_at_50%_40%,rgba(228,194,123,0.06),transparent_70%)]" aria-hidden="true"></span>
  <div class="wf-wsc__card absolute left-1/2 top-1/2 -ml-[136px] -mt-[88px] h-[168px] w-[272px] -rotate-[1.4deg] border border-[rgba(120,104,72,0.4)] bg-[linear-gradient(168deg,#EDE5D2,#DDD3BB)] shadow-[0_24px_40px_-18px_rgba(0,0,0,0.85)]" data-card>
    <div class="absolute inset-x-3 bottom-6 top-3 overflow-hidden border border-[rgba(120,104,72,0.22)] bg-[linear-gradient(174deg,#F6F0DF,#E9E0C9)] px-2.5 py-2 opacity-0" data-letter>
      <span class="inline-block border-b border-[rgba(140,44,52,0.35)] pb-px font-mono text-[6px] tracking-[0.18em] text-[#8C2C34]">DEC 24 · 2026</span>
      <p class="mb-0.5 mt-[7px] text-[9px] text-[#4A4335]">Dear friend,</p>
      <p class="m-0 text-[13px] leading-[1.24] tracking-[-0.01em] text-[#2C2820]">Warmest wishes for a quiet,<br />bright December.</p>
      <span class="absolute bottom-1.5 right-2.5 text-[9px] italic text-[#7A6E56]">— Muse</span>
    </div>
    <div class="wf-wsc__flap absolute inset-x-0 bottom-0 h-[78px]" aria-hidden="true"></div>
    <button type="button" class="wf-wsc__seal absolute left-1/2 top-[52%] -ml-8 -mt-[30px] h-[60px] w-16 cursor-pointer border-0 bg-transparent p-0" data-seal aria-pressed="false" aria-label="Break the wax seal">
      <span class="wf-wsc__wax wf-wsc__wax--l absolute inset-0" aria-hidden="true"></span>
      <span class="wf-wsc__wax wf-wsc__wax--r absolute inset-0" aria-hidden="true"></span>
      <span class="wf-wsc__stamp-ring absolute left-1/2 top-1/2 -ml-[22px] -mt-[21px] h-[42px] w-[44px] rounded-full border border-[rgba(255,196,186,0.42)]" aria-hidden="true"></span>
      <span class="wf-wsc__emboss absolute left-1/2 top-1/2 -ml-[13px] -mt-[13px] grid h-[26px] w-[26px] place-items-center rounded-full border border-[rgba(255,190,180,0.35)] text-[10px] font-semibold text-[#F3D2CB]" aria-hidden="true">M</span>
    </button>
  </div>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#7F7565]">
    <span>CARD / WAX SEAL 12</span><span class="text-[#C9A15C]" data-read>SEALED · PRESS THE WAX</span>
  </div>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center justify-between gap-3">
    <span class="hidden font-mono text-[7px] tracking-[0.14em] text-[#6E6555] sm:inline">HAND-POURED · BERRY WAX · EMBOSSED M</span>
    <button type="button" class="ml-auto min-h-[28px] cursor-pointer border border-[rgba(201,161,92,0.34)] bg-transparent px-[9px] py-[5px] font-mono text-[7.5px] uppercase tracking-[0.13em] text-[#C9A15C]" data-reseal>Reseal</button>
  </div>
</div>
`;

const twCss = `
.wf-wsc__card{transform:rotate(-1.4deg)}
.wf-wsc__letter{transition:opacity .5s .18s,transform .5s .18s;transform:translateY(16px);z-index:3}
.wf-wsc__stamp-ring{box-shadow:inset 0 0 10px rgba(60,8,12,0.45);transition:opacity .4s}
.wf-wsc.is-open .wf-wsc__stamp-ring{opacity:0}
.wf-wsc__flap{filter:drop-shadow(0 -1px 0 rgba(120,104,72,0.28));z-index:2;background:linear-gradient(180deg,#E4DAC2,#D2C6AB);clip-path:polygon(0 0,50% 42%,100% 0,100% 100%,0 100%);transition:transform .55s cubic-bezier(.3,.9,.3,1),filter .55s;transform-origin:top center}
.wf-wsc__seal{transition:transform .3s;z-index:4}
.wf-wsc__seal:hover{transform:scale(1.05)}
.wf-wsc__seal:focus-visible{outline:1px solid #E4C27B;outline-offset:4px;border-radius:50%}
.wf-wsc__wax{background:radial-gradient(circle at 34% 26%,#D05055,#A8232C 48%,#77161E 82%,#5A0F16);box-shadow:0 6px 12px -4px rgba(0,0,0,0.7),inset -2px -3px 6px rgba(0,0,0,0.4),inset 2px 2px 5px rgba(255,180,170,0.25);border-radius:47% 47% 49% 49% / 48% 48% 52% 52%;transition:transform .55s cubic-bezier(.3,.9,.3,1),opacity .55s}
.wf-wsc__wax--l{clip-path:polygon(0 0,52% 0,45% 26%,56% 48%,43% 72%,51% 100%,0 100%)}
.wf-wsc__wax--r{clip-path:polygon(52% 0,100% 0,100% 100%,51% 100%,43% 72%,56% 48%,45% 26%)}
.wf-wsc__emboss{text-shadow:0 1px 0 rgba(70,10,16,0.8),0 -1px 0 rgba(255,200,190,0.35);transition:opacity .4s}
.wf-wsc.is-open .wf-wsc__flap{transform:scaleY(.24) translateY(4px);filter:brightness(.92)}
.wf-wsc.is-open .wf-wsc__letter{opacity:1;transform:translateY(0)}
.wf-wsc.is-open .wf-wsc__wax--l{transform:translate(-30px,22px) rotate(-26deg);opacity:.2}
.wf-wsc.is-open .wf-wsc__wax--r{transform:translate(32px,-6px) rotate(22deg);opacity:.2}
.wf-wsc.is-open .wf-wsc__emboss,.wf-wsc.is-open .wf-wsc__stamp-ring{opacity:0}
.wf-wsc.is-open .wf-wsc__seal{transform:scale(.9);z-index:1}
.wf-wsc__btn{transition:background .25s,color .25s}
.wf-wsc__btn:hover{background:#C9A15C;color:#171208}
.wf-wsc__btn:focus-visible{outline:1px solid #C9A15C;outline-offset:2px}
`;

function setup(root) {
  const seal = root.querySelector('[data-seal]');
  const letter = root.querySelector('[data-letter]');
  const read = root.querySelector('[data-read]');
  const reseal = root.querySelector('[data-reseal]');
  if (!seal) return () => {};
  const ac = new AbortController();
  let open = false;

  const apply = () => {
    root.classList.toggle('is-open', open);
    seal.setAttribute('aria-pressed', open ? 'true' : 'false');
    if (letter) letter.style.opacity = open ? '1' : '0';
    if (read) read.textContent = open ? 'BROKEN · SEAL 12' : 'SEALED · PRESS THE WAX';
  };

  seal.addEventListener('click', () => {
    open = true;
    apply();
  }, { signal: ac.signal });

  if (reseal) {
    reseal.addEventListener('click', () => {
      open = false;
      apply();
    }, { signal: ac.signal });
  }

  apply();

  return () => {
    ac.abort();
    open = false;
    root.classList.remove('is-open');
    if (letter) letter.style.opacity = '';
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-wsc',
  componentName: 'WaxSealGreetingCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
