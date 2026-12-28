import { define } from '../_kit.js';

/* 12 — Packing tag receipt
   A perforated despatch slip clipped to a brass clip with a live reference
   number. Cycle New ref to print the next order, press Mark packed to stamp a
   rotated Packed mark onto the paper, and Copy slip writes the whole receipt
   to the clipboard (with a legacy fallback) before flipping the button to
   Copied for a moment. */

export const meta = {
  slug: 'packing-tag-receipt',
  name: 'Packing tag receipt',
  group: 'Analog Print, Fabric & Lab Controls',
  use: 'Order confirmation summary',
  pairing: 'A compact order confirmation summary — reference, line items, total, packed stamp and one-press clipboard copy for support or fulfilment.',
  blurb: 'A perforated despatch slip on a brass clip with a live reference number. New ref prints the next order, Mark packed stamps the slip, and Copy slip writes the whole receipt to the clipboard with a textarea fallback.',
  hint: 'New ref · Mark packed · Copy slip',
  keyboard: 'All three actions are native buttons: Tab then Space / Enter. Copy uses navigator.clipboard with a textarea fallback and confirms in the live readout.',
  recipe: 'ORDERS in setup() holds the sample data — replace it with your order object and call paint(). The clipboard text is built in slipText(), so add or remove fields there.'
};

const ORDERS = [
  { ref: 'TS-26-0418', lines: [['01', 'Brass loupe 2.5×', '1', '£38.00'], ['02', 'Kiln wash 500 g', '2', '£14.40'], ['03', 'Wax sticks, oxblood', '1', '£9.50']], total: '£61.90' },
  { ref: 'TS-26-0427', lines: [['01', 'Safelight bulb 15 W', '1', '£12.00'], ['02', 'Fibre test strips', '6', '£18.00'], ['03', 'Twill tape, 10 mm', '2', '£6.80']], total: '£36.80' },
  { ref: 'TS-26-0432', lines: [['01', 'Tenmoku glaze 1 kg', '1', '£22.50'], ['02', 'Beeswax block', '2', '£11.00'], ['03', 'Glass loupe cloth', '1', '£4.20']], total: '£37.70' },
  { ref: 'TS-26-0451', lines: [['01', 'Riso drum cleaner', '1', '£16.40'], ['02', 'A6 cotton cards', '10', '£9.00'], ['03', 'Brass paper clips', '3', '£4.50']], total: '£29.90' }
];

const rowsHtml = ORDERS[0].lines.map(function (l) {
  return '<div class="fx-tspt__row"><span>' + l[0] + ' · ' + l[1] + '</span><em>×' + l[2] + '</em><b>' + l[3] + '</b></div>';
}).join('\n      ');

const html = `
<div class="fx-tspt__inner" data-root>
  <div class="fx-tspt__slip" data-slip>
    <span class="fx-tspt__clip" aria-hidden="true"></span>
    <div class="fx-tspt__perf" aria-hidden="true"></div>
    <div class="fx-tspt__head">
      <span class="fx-tspt__brand">Tactile Studio · Despatch</span>
      <span class="fx-tspt__ref" data-ref>TS-26-0418</span>
    </div>
    <div class="fx-tspt__rows" data-rows>
      ${rowsHtml}
    </div>
    <div class="fx-tspt__total"><span data-count>Total · 3 lines</span><b data-total>£61.90</b></div>
    <div class="fx-tspt__stamp" aria-hidden="true"><b>Packed</b><em>studio bench</em></div>
    <div class="fx-tspt__tear" aria-hidden="true"></div>
  </div>
  <p class="fx-tspt__read" data-read aria-live="polite">Slip TS-26-0418 · unpacked</p>
  <div class="fx-tspt__bar">
    <button class="fx-tspt__act" type="button" data-new>New ref</button>
    <button class="fx-tspt__act fx-tspt__act--copy" type="button" data-copy>Copy slip</button>
    <button class="fx-tspt__act fx-tspt__act--pack" type="button" data-pack aria-pressed="false">Mark packed</button>
  </div>
</div>
`;

const css = `
.fx-tspt{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0F1318;color:#E6EDF3;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-tspt,.fx-tspt *,.fx-tspt *::before,.fx-tspt *::after{box-sizing:border-box}
.fx-tspt__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;padding:14px 16px 12px;background:radial-gradient(86% 80% at 50% 36%,#1D242B 0%,#13171C 60%,#0B0E12 100%)}
.fx-tspt__slip{position:relative;width:min(100%,332px);flex:none;padding:16px 16px 12px;border-radius:5px;background:linear-gradient(170deg,#ECEAE2 0%,#DFDCD2 100%);color:#1F2926;box-shadow:0 22px 40px rgba(0,0,0,.5),inset 0 0 0 1px rgba(30,40,38,.14);transform:rotate(-.6deg);transition:transform .3s cubic-bezier(.2,1.4,.4,1)}
.fx-tspt__clip{position:absolute;left:50%;top:-9px;width:52px;height:16px;margin-left:-26px;border-radius:5px 5px 3px 3px;background:linear-gradient(180deg,#FBD3A8,#F4A261 46%,#9A5526);box-shadow:0 4px 8px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,244,228,.7)}
.fx-tspt__perf{height:8px;margin:-6px -16px 10px;background:radial-gradient(circle at 5px 4px,#1A2027 0 2.2px,transparent 2.6px);background-size:10px 8px;border-bottom:1px dashed rgba(30,40,38,.32)}
.fx-tspt__head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding-bottom:7px;border-bottom:1px solid rgba(30,40,38,.22)}
.fx-tspt__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.02em;color:#55615D}
.fx-tspt__ref{font-family:'Commit Mono',ui-monospace,monospace;font-size:12.5px;font-weight:700;letter-spacing:.02em;color:#8A3A12;font-variant-numeric:tabular-nums}
.fx-tspt__rows{display:flex;flex-direction:column;padding:7px 0 5px}
.fx-tspt__row{display:flex;align-items:baseline;gap:8px;padding:4px 0;border-bottom:1px dotted rgba(30,40,38,.2);font-size:10px;line-height:1.3}
.fx-tspt__row span{flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-tspt__row em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;color:#55615D;font-variant-numeric:tabular-nums}
.fx-tspt__row b{font-family:'Commit Mono',ui-monospace,monospace;font-size:9.5px;font-weight:700;font-variant-numeric:tabular-nums;color:#1F2926}
.fx-tspt__total{display:flex;align-items:baseline;justify-content:space-between;gap:8px;padding-top:3px}
.fx-tspt__total span{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.02em;color:#55615D}
.fx-tspt__total b{font-family:'Commit Mono',ui-monospace,monospace;font-size:19px;font-weight:700;letter-spacing:-.02em;color:#1F2926;font-variant-numeric:tabular-nums}
.fx-tspt__tear{height:9px;margin:10px -16px -12px;border-radius:0 0 5px 5px;background:radial-gradient(circle at 5px 9px,#15191E 0 2.4px,transparent 2.8px);background-size:10px 9px}
.fx-tspt__stamp{position:absolute;right:16px;top:66px;display:flex;flex-direction:column;align-items:center;gap:1px;padding:5px 10px 4px;border:3px double #A33A2A;border-radius:5px;color:#A33A2A;transform:rotate(-11deg) scale(1.6);opacity:0;pointer-events:none;transition:transform .42s cubic-bezier(.2,1.5,.35,1),opacity .14s}
.fx-tspt[data-packed="on"] .fx-tspt__stamp{opacity:.92;transform:rotate(-11deg) scale(1);transition:transform .42s cubic-bezier(.2,1.5,.35,1),opacity .12s}
.fx-tspt__stamp b{font-family:'Commit Mono',ui-monospace,monospace;font-size:13px;font-weight:700;letter-spacing:.04em;line-height:1}
.fx-tspt__stamp em{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;letter-spacing:.16em;}
.fx-tspt__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.07em;color:#2DD4BF;font-variant-numeric:tabular-nums;text-align:center}
.fx-tspt__bar{display:flex;justify-content:center;gap:7px;flex-wrap:wrap}
.fx-tspt__act{appearance:none;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(230,237,243,.18);background:rgba(230,237,243,.05);color:#D6DEE4;font-family:inherit;font-size:11.5px;font-weight:600;white-space:nowrap;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .28s cubic-bezier(.2,1.45,.4,1)}
.fx-tspt__act--copy{border-color:rgba(45,212,191,.5);background:rgba(45,212,191,.12);color:#9BF3E7}
.fx-tspt__act--pack{border-color:rgba(244,162,97,.5);background:rgba(244,162,97,.12);color:#FBD3A8}
.fx-tspt__act:focus-visible{outline:2px solid #2DD4BF;outline-offset:2px}
.fx-tspt__act:active{transform:scale(.95)}
@media (hover:hover){
  .fx-tspt__act:hover{transform:translateY(-1px);background:rgba(230,237,243,.12);color:#F4F7F8}
  .fx-tspt__act--copy:hover{background:#2DD4BF;border-color:#2DD4BF;color:#06201D}
  .fx-tspt__act--pack:hover{background:#F4A261;border-color:#F4A261;color:#26170B}
}
.fx-tspt__act.is-copied{background:#2DD4BF;border-color:#2DD4BF;color:#06201D}
.fx-tspt__act--pack[aria-pressed="true"]{background:rgba(230,237,243,.1);border-color:rgba(230,237,243,.34);color:#E6EDF3}
@container (max-width:390px){
  .fx-tspt__inner{padding:10px 10px 9px;gap:7px}
  .fx-tspt__slip{padding:14px 13px 11px}
  .fx-tspt__perf{margin:-5px -13px 8px}
  .fx-tspt__row{font-size:9px;padding:3px 0}
  .fx-tspt__total b{font-size:16px}
  .fx-tspt__tear{margin:8px -13px -11px}
  .fx-tspt__act{padding:0 11px;font-size:10.5px}
  .fx-tspt__read{font-size:7.5px}
}
@media (prefers-reduced-motion:reduce){
  .fx-tspt__slip,.fx-tspt__stamp,.fx-tspt[data-packed="on"] .fx-tspt__stamp,.fx-tspt__act{transition:none !important}
}
`;

const twHtml = `
<div class="fx-tspt__inner absolute inset-0 flex flex-col items-center justify-center gap-2 px-4 pb-3 pt-3.5" data-root>
  <div class="fx-tspt__slip relative w-full max-w-[332px] flex-none rounded-[5px] px-4 pb-3 pt-4" data-slip>
    <span class="fx-tspt__clip absolute" aria-hidden="true"></span>
    <div class="fx-tspt__perf" aria-hidden="true"></div>
    <div class="fx-tspt__head flex items-baseline justify-between gap-2 pb-[7px]">
      <span class="fx-tspt__brand font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.02em]">Tactile Studio · Despatch</span>
      <span class="fx-tspt__ref font-[Commit_Mono,ui-monospace,monospace] text-[12.5px] font-bold tracking-[0.02em]" data-ref>TS-26-0418</span>
    </div>
    <div class="fx-tspt__rows flex flex-col" data-rows>
      ${rowsHtml}
    </div>
    <div class="fx-tspt__total flex items-baseline justify-between gap-2 pt-0.5"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.02em]" data-count>Total · 3 lines</span><b class="font-[Commit_Mono,ui-monospace,monospace] text-[19px] font-bold" data-total>£61.90</b></div>
    <div class="fx-tspt__stamp absolute flex flex-col items-center gap-px rounded-[5px] px-2.5 py-1" aria-hidden="true"><b class="font-[Commit_Mono,ui-monospace,monospace] text-[13px] font-bold leading-none tracking-[0.04em]">Packed</b><em class="font-[Commit_Mono,ui-monospace,monospace] text-[5.5px] not-italic tracking-[0.16em]">studio bench</em></div>
    <div class="fx-tspt__tear" aria-hidden="true"></div>
  </div>
  <p class="fx-tspt__read m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.07em]" data-read aria-live="polite">Slip TS-26-0418 · unpacked</p>
  <div class="fx-tspt__bar flex flex-wrap justify-center gap-[7px]">
    <button class="fx-tspt__act min-h-11 cursor-pointer touch-manipulation whitespace-nowrap rounded-full px-4 text-[11.5px] font-semibold" type="button" data-new>New ref</button>
    <button class="fx-tspt__act fx-tspt__act--copy min-h-11 cursor-pointer touch-manipulation whitespace-nowrap rounded-full px-4 text-[11.5px] font-semibold" type="button" data-copy>Copy slip</button>
    <button class="fx-tspt__act fx-tspt__act--pack min-h-11 cursor-pointer touch-manipulation whitespace-nowrap rounded-full px-4 text-[11.5px] font-semibold" type="button" data-pack aria-pressed="false">Mark packed</button>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
const ORDERS = [
    { ref: 'TS-26-0418', lines: [['01', 'Brass loupe 2.5×', '1', '£38.00'], ['02', 'Kiln wash 500 g', '2', '£14.40'], ['03', 'Wax sticks, oxblood', '1', '£9.50']], total: '£61.90' },
    { ref: 'TS-26-0427', lines: [['01', 'Safelight bulb 15 W', '1', '£12.00'], ['02', 'Fibre test strips', '6', '£18.00'], ['03', 'Twill tape, 10 mm', '2', '£6.80']], total: '£36.80' },
    { ref: 'TS-26-0432', lines: [['01', 'Tenmoku glaze 1 kg', '1', '£22.50'], ['02', 'Beeswax block', '2', '£11.00'], ['03', 'Glass loupe cloth', '1', '£4.20']], total: '£37.70' },
    { ref: 'TS-26-0451', lines: [['01', 'Riso drum cleaner', '1', '£16.40'], ['02', 'A6 cotton cards', '10', '£9.00'], ['03', 'Brass paper clips', '3', '£4.50']], total: '£29.90' }
  ];

  const refEl = root.querySelector('[data-ref]');
  const rowsEl = root.querySelector('[data-rows]');
  const totalEl = root.querySelector('[data-total]');
  const countEl = root.querySelector('[data-count]');
  const readEl = root.querySelector('[data-read]');
  const newBtn = root.querySelector('[data-new]');
  const copyBtn = root.querySelector('[data-copy]');
  const packBtn = root.querySelector('[data-pack]');
  let idx = 0;
  let packed = false;
  let copyTimer = 0;

  function order() { return ORDERS[idx]; }
  function paint() {
    const o = order();
    refEl.textContent = o.ref;
    rowsEl.innerHTML = o.lines.map(function (l) {
      return '<div class="fx-tspt__row"><span>' + l[0] + ' · ' + l[1] + '</span><em>×' + l[2] + '</em><b>' + l[3] + '</b></div>';
    }).join('');
    totalEl.textContent = o.total;
    countEl.textContent = 'Total · ' + o.lines.length + ' lines';
    root.setAttribute('data-packed', packed ? 'on' : 'off');
    packBtn.setAttribute('aria-pressed', packed ? 'true' : 'false');
    packBtn.textContent = packed ? 'Unpack' : 'Mark packed';
    readEl.textContent = 'Slip ' + o.ref + ' · ' + (packed ? 'packed' : 'unpacked');
  }
  function slipText() {
    const o = order();
    const lines = o.lines.map(function (l) { return l[0] + ' ' + l[1] + ' x' + l[2] + ' ' + l[3]; });
    return ['Tactile Studio — despatch slip ' + o.ref].concat(lines, ['Total ' + o.total, packed ? 'Status: PACKED' : 'Status: unpacked']).join('\n');
  }
  function onNew() { idx = (idx + 1) % ORDERS.length; packed = false; paint(); }
  function onPack() { packed = !packed; paint(); }
  function onCopy() {
    const text = slipText();
    let ok = false;
    function done(success) {
      ok = success;
      copyBtn.textContent = ok ? 'Copied' : 'Select text';
      copyBtn.classList.toggle('is-copied', ok);
      readEl.textContent = ok ? 'Copied · ' + order().ref + ' · ' + (packed ? 'packed' : 'unpacked') : 'Copy blocked · select the slip';
      if (copyTimer) window.clearTimeout(copyTimer);
      copyTimer = window.setTimeout(function () {
        copyBtn.textContent = 'Copy slip';
        copyBtn.classList.remove('is-copied');
        paint();
      }, 1700);
    }
    function legacy() {
      let success = false;
      try {
        const area = document.createElement('textarea');
        area.value = text;
        area.setAttribute('readonly', '');
        area.style.position = 'fixed';
        area.style.top = '-9999px';
        root.appendChild(area);
        area.select();
        success = document.execCommand('copy');
        area.remove();
      } catch (error) { success = false; }
      done(success);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, legacy);
    } else {
      legacy();
    }
  }

  newBtn.addEventListener('click', onNew);
  packBtn.addEventListener('click', onPack);
  copyBtn.addEventListener('click', onCopy);
  paint();

  return function () {
    if (copyTimer) window.clearTimeout(copyTimer);
    newBtn.removeEventListener('click', onNew);
    packBtn.removeEventListener('click', onPack);
    copyBtn.removeEventListener('click', onCopy);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-tspt',
  componentName: 'PackingTagReceipt'
});

export const mount = component.mount;
export const code = component.code;
export default component;
