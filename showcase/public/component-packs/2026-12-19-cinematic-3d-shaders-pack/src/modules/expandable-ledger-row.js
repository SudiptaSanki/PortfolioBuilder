import { define } from '../_kit.js';

/* 20 — Expandable ledger row
   A four-row production ledger with one row open at a time. Every row
   is a real button with aria-expanded and aria-controls; its detail
   panel opens on a 0fr → 1fr grid track, revealing line items and a
   share bar. Arrows move between rows, Enter or Space opens. */

export const meta = {
  slug: 'expandable-ledger-row',
  name: 'Expandable ledger row',
  group: 'Editorial & Telemetry Micro-UI',
  blurb: 'A production ledger of four departments where one row opens at a time. Each row is a real aria-expanded button whose detail panel unfolds on a 0fr → 1fr grid track with line items and a share bar; arrows walk the rows.',
  hint: 'click a row to unfold · arrows walk · Enter opens'
};

const ROWS = [
  { code: 'A-01', name: 'Camera package', amount: '$18,400', share: 40, lines: [['ARRI body · 12 days', '$9,600'], ['Prime set · 5 lenses', '$5,200'], ['Media & cards', '$3,600']], note: 'Booked with a backup body; media is returned or bought out at cost.' },
  { code: 'A-02', name: 'Lighting & grip', amount: '$9,250', share: 20, lines: [['HMI + tungsten kit', '$4,750'], ['Grip truck', '$3,100'], ['Consumables', '$1,400']], note: 'Two-night shoot; the truck stays parked on location for both calls.' },
  { code: 'A-03', name: 'Location & permits', amount: '$6,800', share: 15, lines: [['Harbour permit', '$2,900'], ['Insurance rider', '$1,900'], ['Site liaison', '$2,000']], note: 'Permit covers 18:00–02:00 with a noise cap after 22:00.' },
  { code: 'A-04', name: 'Post & grade', amount: '$12,100', share: 25, lines: [['Offline edit', '$4,400'], ['Conform & online', '$3,200'], ['Grade + print LUT', '$4,500']], note: 'Includes one supervised grade day and a 2.39:1 master.' }
];

function rowHtml(row, i) {
  const lines = row.lines.map((l) => '<span class="fx-lr__line"><b>' + l[0] + '</b><i>' + l[1] + '</i></span>').join('');
  return '<div class="fx-lr__item" data-item="' + i + '">' +
    '<button class="fx-lr__row" type="button" data-row aria-expanded="false" aria-controls="fx-lr-panel-' + i + '" id="fx-lr-row-' + i + '">' +
      '<span class="fx-lr__code">' + row.code + '</span>' +
      '<span class="fx-lr__name">' + row.name + '</span>' +
      '<span class="fx-lr__amount">' + row.amount + '</span>' +
      '<span class="fx-lr__chev" aria-hidden="true"></span>' +
    '</button>' +
    '<div class="fx-lr__panel" id="fx-lr-panel-' + i + '" role="region" aria-labelledby="fx-lr-row-' + i + '" data-panel>' +
      '<div class="fx-lr__inner">' +
        '<div class="fx-lr__lines">' + lines + '</div>' +
        '<div class="fx-lr__share"><span class="fx-lr__bar"><b data-share="' + row.share + '"></b></span><i>' + row.share + ' % of budget</i></div>' +
        '<p class="fx-lr__note">' + row.note + '</p>' +
      '</div>' +
    '</div>' +
  '</div>';
}

const html = `
<div class="fx-lr" data-root>
  <div class="fx-lr__sheet">
    <div class="fx-lr__top">
      <div>
        <p class="fx-lr__kicker">PRODUCTION LEDGER · NIGHT CAPTURE</p>
        <h3 class="fx-lr__title">Budget by department</h3>
      </div>
      <span class="fx-lr__total"><i>TOTAL</i><b>$46,550</b></span>
    </div>
    <div class="fx-lr__head" aria-hidden="true"><span>CODE</span><span>ITEM</span><span>AMOUNT</span><span></span></div>
    <div class="fx-lr__list" data-list>
      ${ROWS.map(rowHtml).join('')}
    </div>
    <div class="fx-lr__foot"><span data-foot>4 ROWS · 0 OPEN</span><span>USD · REV 3</span></div>
  </div>

  <div class="fx-lr__hud">
    <span class="fx-lr__tag"><i aria-hidden="true"></i>EXPANDABLE LEDGER · ARIA</span>
    <span class="fx-lr__read" data-read>CLOSED · ROW 0 / 4</span>
  </div>
</div>
`;

const css = `
.fx-lr{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(76% 66% at 50% 40%,#18151A,#0A090C 78%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-lr,.fx-lr *,.fx-lr *::before,.fx-lr *::after{box-sizing:border-box}
.fx-lr [data-root]{position:absolute;inset:0}
.fx-lr__sheet{position:absolute;left:5%;right:5%;top:44px;bottom:14px;overflow:auto;padding:16px 16px 10px;
  border-radius:5px;background:linear-gradient(170deg,rgba(23,20,24,.94),rgba(11,10,12,.94));
  border:1px solid rgba(245,240,230,.15);box-shadow:0 24px 48px rgba(0,0,0,.55);
  scrollbar-width:thin;scrollbar-color:rgba(244,184,96,.4) transparent}
.fx-lr__top{display:flex;align-items:flex-start;justify-content:space-between;gap:12px;padding-bottom:12px}
.fx-lr__kicker{margin:0 0 5px;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.1em;color:#F4B860}
.fx-lr__title{margin:0;font-size:clamp(15px,2.5cqw,20px);letter-spacing:-.03em;font-weight:600}
.fx-lr__total{display:grid;justify-items:end;gap:1px;flex:none}
.fx-lr__total i{font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:5px;letter-spacing:.1em;color:rgba(245,240,230,.45)}
.fx-lr__total b{font-family:'Commit Mono',ui-monospace,monospace;font-size:14px;font-weight:500;color:#F4B860}
.fx-lr__head,.fx-lr__row{display:grid;grid-template-columns:42px minmax(0,1fr) auto 16px;align-items:center;gap:10px}
.fx-lr__head{padding:6px 8px;border-top:1px solid rgba(245,240,230,.14);border-bottom:1px solid rgba(245,240,230,.14);
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5px;letter-spacing:.1em;color:rgba(245,240,230,.42)}
.fx-lr__head span:last-child{width:16px}
.fx-lr__list{margin-top:2px}
.fx-lr__item{border-bottom:1px solid rgba(245,240,230,.09)}
.fx-lr__row{width:100%;appearance:none;border:0;background:transparent;cursor:pointer;text-align:left;
  padding:10px 8px;color:#F5F0E6;outline:none;border-radius:2px;
  transition:background .2s,box-shadow .2s}
.fx-lr__row:hover{background:rgba(244,184,96,.08);box-shadow:inset 2px 0 0 #F4B860}
.fx-lr__row:focus-visible{box-shadow:inset 0 0 0 2px #6FE3F2}
.fx-lr__item.is-open .fx-lr__row{background:rgba(244,184,96,.1);box-shadow:inset 2px 0 0 #F4B860}
.fx-lr__code{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:#F4B860}
.fx-lr__name{font-size:12px;font-weight:500;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-lr__amount{font-family:'Commit Mono',ui-monospace,monospace;font-size:12px;color:#F5F0E6;font-variant-numeric:tabular-nums}
.fx-lr__chev{position:relative;width:16px;height:16px;display:block;transition:transform .35s cubic-bezier(.22,1,.36,1)}
.fx-lr__chev::before,.fx-lr__chev::after{content:"";position:absolute;left:50%;top:50%;width:7px;height:1.5px;background:#F4B860;
  border-radius:1px;transition:transform .3s}
.fx-lr__chev::before{transform:translate(-50%,-50%) rotate(45deg) translateX(2px)}
.fx-lr__chev::after{transform:translate(-50%,-50%) rotate(-45deg) translateX(-2px)}
.fx-lr__item.is-open .fx-lr__chev{transform:rotate(90deg)}
.fx-lr__panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows .42s cubic-bezier(.22,1,.36,1)}
.fx-lr__item.is-open .fx-lr__panel{grid-template-rows:1fr}
.fx-lr__inner{overflow:hidden;min-height:0}
.fx-lr__item.is-open .fx-lr__inner{padding:2px 8px 12px 60px}
.fx-lr__lines{display:grid;gap:4px}
.fx-lr__line{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding-bottom:4px;
  border-bottom:1px dotted rgba(245,240,230,.14);font-size:10px;color:#BDB5A6}
.fx-lr__line b{font-weight:400}
.fx-lr__line i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;color:#F5F0E6}
.fx-lr__share{display:flex;align-items:center;gap:8px;margin-top:8px}
.fx-lr__bar{flex:1;height:3px;border-radius:2px;background:rgba(245,240,230,.12);overflow:hidden}
.fx-lr__bar b{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,#F4B860,#FFE2A8)}
.fx-lr__share i{font-style:normal;font-family:'Silkscreen',ui-monospace,monospace;font-size:5px;letter-spacing:.08em;color:rgba(245,240,230,.52)}
.fx-lr__note{margin:8px 0 0;font-size:9.5px;line-height:1.5;color:#A69F92}
.fx-lr__foot{display:flex;align-items:center;justify-content:space-between;padding:9px 8px 2px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5px;letter-spacing:.09em;color:rgba(245,240,230,.42)}
.fx-lr__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-lr__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2)}
.fx-lr__tag i{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0 0 7px #F4B860}
.fx-lr__read{margin-left:auto;color:#6FE3F2;font-variant-numeric:tabular-nums}
@container (max-width:460px){
  .fx-lr__sheet{left:3.5%;right:3.5%;top:38px;padding:12px 10px 8px}
  .fx-lr__head,.fx-lr__row{grid-template-columns:34px minmax(0,1fr) auto 14px;gap:6px}
  .fx-lr__item.is-open .fx-lr__inner{padding:2px 6px 10px 40px}
  .fx-lr__title{font-size:14px}
  .fx-lr__total b{font-size:12px}
}
@media (prefers-reduced-motion: reduce){
  .fx-lr__row,.fx-lr__panel,.fx-lr__chev{transition:none}
}
`;

const twHtml = `
<div class="fx-lr relative h-full w-full overflow-hidden bg-[radial-gradient(76%_66%_at_50%_40%,#18151A,#0A090C_78%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="fx-lr__sheet absolute inset-x-[5%] bottom-3.5 top-11 overflow-auto rounded-[5px] border border-white/15 bg-[linear-gradient(170deg,rgba(23,20,24,0.94),rgba(11,10,12,0.94))] px-4 pb-2.5 pt-4 shadow-[0_24px_48px_rgba(0,0,0,0.55)]">
    <div class="flex items-start justify-between gap-3 pb-3">
      <div>
        <p class="m-0 mb-[5px] font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.1em] text-[#F4B860]">PRODUCTION LEDGER · NIGHT CAPTURE</p>
        <h3 class="m-0 text-[clamp(15px,2.5cqw,20px)] font-semibold tracking-[-0.03em]">Budget by department</h3>
      </div>
      <span class="grid flex-none justify-items-end gap-px"><i class="font-[Silkscreen,ui-monospace,monospace] text-[5px] not-italic tracking-[0.1em] text-white/45">TOTAL</i><b class="font-[Commit_Mono,ui-monospace,monospace] text-[14px] font-medium text-[#F4B860]">$46,550</b></span>
    </div>
    <div class="fx-lr__head" aria-hidden="true"><span>CODE</span><span>ITEM</span><span>AMOUNT</span><span></span></div>
    <div class="fx-lr__list mt-0.5" data-list>
      ${ROWS.map(rowHtml).join('')}
    </div>
    <div class="flex items-center justify-between px-2 pb-0.5 pt-[9px] font-[Silkscreen,ui-monospace,monospace] text-[5px] tracking-[0.09em] text-white/40"><span data-foot>4 ROWS · 0 OPEN</span><span>USD · REV 3</span></div>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#F4B860] shadow-[0_0_7px_#F4B860]" aria-hidden="true"></i>EXPANDABLE LEDGER · ARIA</span>
    <span class="ml-auto tabular-nums text-[#6FE3F2]" data-read>CLOSED · ROW 0 / 4</span>
  </div>
</div>
`;

const twCss = `
.fx-lr__head,.fx-lr__row{display:grid;grid-template-columns:42px_minmax(0,1fr)_auto_16px;align-items:center;gap:10px}
.fx-lr__head{padding:6px_8px;border-top:1px_solid_rgba(245,240,230,0.14);border-bottom:1px_solid_rgba(245,240,230,0.14);font-family:'Silkscreen',ui-monospace,monospace;font-size:5px;letter-spacing:0.1em;color:rgba(245,240,230,0.42)}
.fx-lr__item{border-bottom:1px_solid_rgba(245,240,230,0.09)}
.fx-lr__row{width:100%;appearance:none;border:0;background:transparent;cursor:pointer;text-align:left;padding:10px_8px;color:#F5F0E6;outline:none;border-radius:2px;transition:background_0.2s,box-shadow_0.2s}
.fx-lr__row:hover{background:rgba(244,184,96,0.08);box-shadow:inset_2px_0_0_#F4B860}
.fx-lr__row:focus-visible{box-shadow:inset_0_0_0_2px_#6FE3F2}
.fx-lr__item.is-open .fx-lr__row{background:rgba(244,184,96,0.1);box-shadow:inset_2px_0_0_#F4B860}
.fx-lr__code{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:0.08em;color:#F4B860}
.fx-lr__name{font-size:12px;font-weight:500;letter-spacing:-0.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-lr__amount{font-family:'Commit Mono',ui-monospace,monospace;font-size:12px;font-variant-numeric:tabular-nums}
.fx-lr__chev{position:relative;width:16px;height:16px;display:block;transition:transform_0.35s_cubic-bezier(0.22,1,0.36,1)}
.fx-lr__chev::before,.fx-lr__chev::after{content:"";position:absolute;left:50%;top:50%;width:7px;height:1.5px;background:#F4B860;border-radius:1px}
.fx-lr__chev::before{transform:translate(-50%,-50%)_rotate(45deg)_translateX(2px)}
.fx-lr__chev::after{transform:translate(-50%,-50%)_rotate(-45deg)_translateX(-2px)}
.fx-lr__item.is-open .fx-lr__chev{transform:rotate(90deg)}
.fx-lr__panel{display:grid;grid-template-rows:0fr;transition:grid-template-rows_0.42s_cubic-bezier(0.22,1,0.36,1)}
.fx-lr__item.is-open .fx-lr__panel{grid-template-rows:1fr}
.fx-lr__inner{overflow:hidden;min-height:0}
.fx-lr__item.is-open .fx-lr__inner{padding:2px_8px_12px_60px}
.fx-lr__lines{display:grid;gap:4px}
.fx-lr__line{display:flex;align-items:baseline;justify-content:space-between;gap:10px;padding-bottom:4px;border-bottom:1px_dotted_rgba(245,240,230,0.14);font-size:10px;color:#BDB5A6}
.fx-lr__line i{font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;color:#F5F0E6}
.fx-lr__share{display:flex;align-items:center;gap:8px;margin-top:8px}
.fx-lr__bar{flex:1;height:3px;border-radius:2px;background:rgba(245,240,230,0.12);overflow:hidden}
.fx-lr__bar b{display:block;height:100%;border-radius:2px;background:linear-gradient(90deg,#F4B860,#FFE2A8)}
.fx-lr__note{margin:8px_0_0;font-size:9.5px;line-height:1.5;color:#A69F92}
@media (prefers-reduced-motion: reduce){.fx-lr__row,.fx-lr__panel,.fx-lr__chev{transition:none}}
`;

function setup(root) {
  const items = Array.from(root.querySelectorAll('[data-item]'));
  const rows = items.map((item) => item.querySelector('[data-row]'));
  const read = root.querySelector('[data-read]');
  const foot = root.querySelector('[data-foot]');
  let open = -1;

  function paint(focusIndex) {
    Array.from(root.querySelectorAll('[data-share]')).forEach((bar) => {
      bar.style.width = bar.dataset.share + '%';
    });
    items.forEach((item, i) => {
      const isOpen = i === open;
      item.classList.toggle('is-open', isOpen);
      rows[i].setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      rows[i].tabIndex = focusIndex === undefined || focusIndex === i ? 0 : -1;
    });
    const re = root.querySelector('[data-read]');
    const ft = root.querySelector('[data-foot]');
    re.textContent = (open < 0 ? 'CLOSED' : 'OPEN ' + rows[open].querySelector('.fx-lr__code').textContent) + ' · ROW ' + (open < 0 ? 0 : open + 1) + ' / 4';
    ft.textContent = '4 ROWS · ' + (open < 0 ? 0 : 1) + ' OPEN';
  }

  function select(index) {
    open = open === index ? -1 : index;
    paint();
  }

  rows.forEach((row, i) => {
    row.addEventListener('click', () => select(i));
    row.addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') {
        event.preventDefault();
        const next = rows[(i + 1) % rows.length];
        paint((i + 1) % rows.length);
        next.focus();
      } else if (event.key === 'ArrowUp') {
        event.preventDefault();
        const prev = rows[(i - 1 + rows.length) % rows.length];
        paint((i - 1 + rows.length) % rows.length);
        prev.focus();
      } else if (event.key === 'Home') {
        event.preventDefault();
        paint(0);
        rows[0].focus();
      } else if (event.key === 'End') {
        event.preventDefault();
        paint(rows.length - 1);
        rows[rows.length - 1].focus();
      }
    });
  });

  paint();
  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-lr',
  componentName: 'ExpandableLedgerRow'
});

export const mount = component.mount;
export const code = component.code;
export default component;
