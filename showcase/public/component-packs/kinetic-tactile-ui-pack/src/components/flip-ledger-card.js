import { define } from '../_kit.js';

/* 09 — Flip ledger card
   A statement card that turns over on press: the front lists the ledger, the
   back turns the same numbers into a breakdown. It leans with the pointer. */

export const meta = {
  slug: 'flip-ledger-card',
  name: 'Flip ledger card',
  group: '3D Tilt & Depth Cards',
  blurb: 'A statement that turns over on press — ledger on the front, breakdown on the back — and leans with the pointer while the mouse is on it.',
  hint: 'flip the card'
};

const rows = [
  ['Stripe payout', '3,120.00', '+'],
  ['Refunds', '402.00', '−'],
  ['Platform fees', '118.00', '−'],
  ['Adjustments', '1,618.00', '+']
];

const html = `
<div class="gx-flc__stage" data-stage>
  <div class="gx-flc__scene">
    <div class="gx-flc__tilt" data-tilt>
      <div class="gx-flc__card" data-card role="button" tabindex="0" aria-pressed="false" aria-label="Flip ledger card">
        <div class="gx-flc__face gx-flc__face--front">
          <div class="gx-flc__head"><span>LEDGER / 09</span><span data-read>FRONT</span></div>
          <div class="gx-flc__amount">$4,218<em>.00</em></div>
          <span class="gx-flc__sub">NET / NOVEMBER · 03 ENTRIES</span>
          <ul class="gx-flc__rows">
${rows.map(([name, value, sign]) => `            <li><span>${name}</span><i>${sign}</i><b>${value}</b></li>`).join('\n')}
          </ul>
          <div class="gx-flc__foot"><span>PRESS TO FLIP</span><span>03 + 1</span></div>
        </div>
        <div class="gx-flc__face gx-flc__face--back">
          <div class="gx-flc__head"><span>BREAKDOWN / 09</span><span>BACK</span></div>
          <h4 class="gx-flc__btitle">Where it<br />comes from.</h4>
          <div class="gx-flc__bars">
            <div><span>GROSS</span><i><b></b></i></div>
            <div><span>REFUNDS</span><i><b></b></i></div>
            <div><span>FEES</span><i><b></b></i></div>
          </div>
          <p class="gx-flc__note">Same four entries, read the other way round. Press again to return to the ledger.</p>
          <div class="gx-flc__foot"><span>PRESS TO RETURN</span><span>09 / 09</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
`;

const css = `
.gx-flc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(110% 110% at 30% 0%,#191919 0%,#101010 56%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-flc *,.gx-flc *::before,.gx-flc *::after{box-sizing:border-box}
.gx-flc__stage{position:absolute;inset:0;display:grid;place-items:center;padding:34px 22px 30px;perspective:1100px}
.gx-flc__scene{width:100%;max-width:330px}
.gx-flc__tilt{transform-style:preserve-3d;transition:transform .45s cubic-bezier(.16,1,.3,1)}
.gx-flc__card{position:relative;width:100%;height:232px;transform-style:preserve-3d;cursor:pointer;
  transition:transform .85s cubic-bezier(.64,.02,.24,1)}
.gx-flc__card.is-flipped{transform:rotateY(180deg)}
.gx-flc__card:focus-visible{outline:none}
.gx-flc__card:focus-visible .gx-flc__face{box-shadow:0 0 0 2px rgba(255,106,61,.6)}
.gx-flc__face{position:absolute;inset:0;display:flex;flex-direction:column;padding:15px;border-radius:10px;
  backface-visibility:hidden;-webkit-backface-visibility:hidden;overflow:hidden;
  border:1px solid rgba(236,234,227,.14);box-shadow:0 26px 55px rgba(0,0,0,.6)}
.gx-flc__face--front{background:linear-gradient(160deg,#1E1E1E,#141414 62%,#101010)}
.gx-flc__face--back{transform:rotateY(180deg);background:linear-gradient(160deg,#1A1715,#141312 60%,#0F0E0D)}
.gx-flc__head{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7.5px;letter-spacing:.16em;color:#767771}
.gx-flc__head [data-read]{color:#FF6A3D}
.gx-flc__amount{margin-top:10px;font-size:clamp(30px,8.4cqi,40px);font-weight:500;line-height:1;letter-spacing:-.055em;
  font-variant-numeric:tabular-nums}
.gx-flc__amount em{font-style:normal;font-size:.52em;color:#767771;letter-spacing:-.02em}
.gx-flc__sub{margin-top:5px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#767771}
.gx-flc__rows{list-style:none;margin:12px 0 0;padding:0;display:flex;flex-direction:column;gap:0;flex:1}
.gx-flc__rows li{display:flex;align-items:center;gap:8px;padding:5px 0;border-top:1px solid rgba(236,234,227,.08);
  font-size:11px;color:#B4B5AF}
.gx-flc__rows li i{font-style:normal;color:#5F605B;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px}
.gx-flc__rows li b{margin-left:auto;font-weight:400;color:#ECEAE3;font-variant-numeric:tabular-nums}
.gx-flc__foot{margin-top:auto;display:flex;justify-content:space-between;padding-top:8px;border-top:1px solid rgba(236,234,227,.12);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#5F605B}
.gx-flc__btitle{margin:12px 0 10px;font-size:clamp(19px,5cqi,24px);font-weight:500;line-height:1;letter-spacing:-.04em}
.gx-flc__bars{display:flex;flex-direction:column;gap:7px;flex:1}
.gx-flc__bars div{display:flex;align-items:center;gap:8px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.12em;color:#8A8B85}
.gx-flc__bars span{width:56px;flex:none}
.gx-flc__bars i{flex:1;height:6px;background:rgba(236,234,227,.08);position:relative;overflow:hidden;font-style:normal}
.gx-flc__bars i b{position:absolute;inset:0 auto 0 0;display:block;background:#FF6A3D}
.gx-flc__bars div:nth-child(2) i b{background:#A9E8C4;width:22%}
.gx-flc__bars div:nth-child(3) i b{background:#8A8B85;width:9%}
.gx-flc__bars div:nth-child(1) i b{width:100%}
.gx-flc__bars i b{font-size:0}
.gx-flc__note{margin:4px 0 0;font-size:10.5px;line-height:1.5;color:#8A8B85;max-width:30ch}
@media (max-width:480px){.gx-flc__card{height:220px}.gx-flc__face{padding:13px}}
`;

const twHtml = `
<div class="gx-flc relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 grid place-items-center px-5 pb-8 pt-8 [perspective:1100px]">
    <div class="w-full max-w-[330px] [transform-style:preserve-3d]" data-tilt>
      <div class="relative h-[232px] w-full [transform-style:preserve-3d] transition-transform duration-700" data-card role="button" tabindex="0" aria-pressed="false" aria-label="Flip ledger card">
        <div class="absolute inset-0 flex flex-col overflow-hidden rounded-[10px] border border-[rgba(236,234,227,0.14)] bg-[linear-gradient(160deg,#1E1E1E,#141414_62%,#101010)] p-4 shadow-[0_26px_55px_rgba(0,0,0,0.6)] [backface-visibility:hidden]">
          <div class="flex justify-between font-mono text-[7.5px] tracking-[0.16em] text-[#767771]"><span>LEDGER / 09</span><span class="text-[#FF6A3D]" data-read>FRONT</span></div>
          <div class="mt-2.5 text-[clamp(30px,8.4cqi,40px)] font-medium leading-none tracking-[-0.055em] tabular-nums">$4,218<em class="text-[0.52em] not-italic text-[#767771]">.00</em></div>
          <span class="mt-1 font-mono text-[7px] tracking-[0.14em] text-[#767771]">NET / NOVEMBER · 03 ENTRIES</span>
          <ul class="m-0 flex flex-1 list-none flex-col p-0 pt-3">
            <li class="flex items-center gap-2 border-t border-[rgba(236,234,227,0.08)] py-1 text-[11px] text-[#B4B5AF]"><span>Stripe payout</span><i class="font-mono text-[9px] not-italic text-[#5F605B]">+</i><b class="ml-auto font-normal tabular-nums text-[#ECEAE3]">3,120.00</b></li>
            <li class="flex items-center gap-2 border-t border-[rgba(236,234,227,0.08)] py-1 text-[11px] text-[#B4B5AF]"><span>Refunds</span><i class="font-mono text-[9px] not-italic text-[#5F605B]">−</i><b class="ml-auto font-normal tabular-nums text-[#ECEAE3]">402.00</b></li>
            <li class="flex items-center gap-2 border-t border-[rgba(236,234,227,0.08)] py-1 text-[11px] text-[#B4B5AF]"><span>Platform fees</span><i class="font-mono text-[9px] not-italic text-[#5F605B]">−</i><b class="ml-auto font-normal tabular-nums text-[#ECEAE3]">118.00</b></li>
            <li class="flex items-center gap-2 border-t border-[rgba(236,234,227,0.08)] py-1 text-[11px] text-[#B4B5AF]"><span>Adjustments</span><i class="font-mono text-[9px] not-italic text-[#5F605B]">+</i><b class="ml-auto font-normal tabular-nums text-[#ECEAE3]">1,618.00</b></li>
          </ul>
          <div class="mt-auto flex justify-between border-t border-[rgba(236,234,227,0.12)] pt-2 font-mono text-[7px] tracking-[0.14em] text-[#5F605B]"><span>PRESS TO FLIP</span><span>03 + 1</span></div>
        </div>
        <div class="absolute inset-0 flex flex-col overflow-hidden rounded-[10px] border border-[rgba(236,234,227,0.14)] bg-[linear-gradient(160deg,#1A1715,#141312_60%,#0F0E0D)] p-4 shadow-[0_26px_55px_rgba(0,0,0,0.6)] [backface-visibility:hidden] [transform:rotateY(180deg)]">
          <div class="flex justify-between font-mono text-[7.5px] tracking-[0.16em] text-[#767771]"><span>BREAKDOWN / 09</span><span>BACK</span></div>
          <h4 class="mb-2.5 mt-3 text-[clamp(19px,5cqi,24px)] font-medium leading-none tracking-[-0.04em]">Where it<br />comes from.</h4>
          <div class="flex flex-1 flex-col gap-2">
            <div class="flex items-center gap-2 font-mono text-[7px] tracking-[0.12em] text-[#8A8B85]"><span class="w-14 flex-none">GROSS</span><i class="relative h-1.5 flex-1 overflow-hidden bg-[rgba(236,234,227,0.08)] not-italic"><b class="absolute inset-y-0 left-0 block w-full bg-[#FF6A3D]"></b></i></div>
            <div class="flex items-center gap-2 font-mono text-[7px] tracking-[0.12em] text-[#8A8B85]"><span class="w-14 flex-none">REFUNDS</span><i class="relative h-1.5 flex-1 overflow-hidden bg-[rgba(236,234,227,0.08)] not-italic"><b class="absolute inset-y-0 left-0 block w-[22%] bg-[#A9E8C4]"></b></i></div>
            <div class="flex items-center gap-2 font-mono text-[7px] tracking-[0.12em] text-[#8A8B85]"><span class="w-14 flex-none">FEES</span><i class="relative h-1.5 flex-1 overflow-hidden bg-[rgba(236,234,227,0.08)] not-italic"><b class="absolute inset-y-0 left-0 block w-[9%] bg-[#8A8B85]"></b></i></div>
          </div>
          <p class="m-0 mt-1 max-w-[30ch] text-[10.5px] leading-relaxed text-[#8A8B85]">Same four entries, read the other way round. Press again to return to the ledger.</p>
          <div class="mt-auto flex justify-between border-t border-[rgba(236,234,227,0.12)] pt-2 font-mono text-[7px] tracking-[0.14em] text-[#5F605B]"><span>PRESS TO RETURN</span><span>09 / 09</span></div>
        </div>
      </div>
    </div>
  </div>
</div>
`;

const twCss = `
.gx-flc [data-card]{transition:transform .85s cubic-bezier(.64,.02,.24,1)}
.gx-flc [data-card].is-flipped{transform:rotateY(180deg)}
.gx-flc [data-tilt]{transition:transform .45s cubic-bezier(.16,1,.3,1)}
.gx-flc [data-card]:focus-visible{outline:2px solid rgba(255,106,61,0.6);outline-offset:2px}
`;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const tilt = root.querySelector('[data-tilt]');
  const stage = root.querySelector('[data-stage]');
  const read = root.querySelector('[data-read]');
  if (!card) return () => {};
  const ac = new AbortController();
  let flipped = false;

  const flip = () => {
    flipped = !flipped;
    card.classList.toggle('is-flipped', flipped);
    card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
    if (read) read.textContent = flipped ? 'BACK' : 'FRONT';
  };

  card.addEventListener('click', flip, { signal: ac.signal });
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); flip(); }
  }, { signal: ac.signal });

  if (tilt && stage) {
    stage.addEventListener('pointermove', (event) => {
      const rect = card.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      tilt.style.transform = 'rotateX(' + (-y * 8).toFixed(2) + 'deg) rotateY(' + (x * 10).toFixed(2) + 'deg)';
    }, { signal: ac.signal });
    stage.addEventListener('pointerleave', () => {
      tilt.style.transform = '';
    }, { signal: ac.signal });
  }

  return () => {
    ac.abort();
    card.classList.remove('is-flipped');
    if (tilt) tilt.style.transform = '';
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-flc',
  componentName: 'FlipLedgerCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
