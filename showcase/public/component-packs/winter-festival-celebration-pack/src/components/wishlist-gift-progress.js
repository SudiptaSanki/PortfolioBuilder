import { define } from '../_kit.js';

/* 25 — Wishlist gift progress
   Three wished-for things with the money already pledged. Each chip-in adds a
   fixed amount, fills the bar and, at the price, marks the gift fully funded. */

export const meta = {
  slug: 'wishlist-gift-progress',
  name: 'Wishlist gift progress',
  group: 'Seasonal Commerce & RSVP Micro-UI',
  blurb: 'A shared wishlist where every gift shows what has been pledged. One chip-in adds a fixed amount per gift, fills its bar and funds it at the price. The footer totals the whole list.',
  hint: 'chip in'
};

const html = `
<div class="wf-wgp__head">
  <span class="wf-wgp__brand">WISHLIST / WINTER</span>
  <span class="wf-wgp__count" data-count>1 OF 3 FUNDED</span>
</div>
<div class="wf-wgp__list">
  <div class="wf-wgp__row" data-item data-price="2400" data-pledged="1600">
    <div class="wf-wgp__line">
      <span class="wf-wgp__name">Wool throw, charcoal</span>
      <span class="wf-wgp__amt" data-amt>₹1,600 / ₹2,400</span>
    </div>
    <div class="wf-wgp__track"><span class="wf-wgp__fill" data-fill></span></div>
    <button type="button" class="wf-wgp__chip" data-chip>+ ₹500</button>
  </div>
  <div class="wf-wgp__row" data-item data-price="3200" data-pledged="800">
    <div class="wf-wgp__line">
      <span class="wf-wgp__name">Copper kettle, 1L</span>
      <span class="wf-wgp__amt" data-amt>₹800 / ₹3,200</span>
    </div>
    <div class="wf-wgp__track"><span class="wf-wgp__fill" data-fill></span></div>
    <button type="button" class="wf-wgp__chip" data-chip>+ ₹500</button>
  </div>
  <div class="wf-wgp__row is-funded" data-item data-price="1600" data-pledged="1600">
    <div class="wf-wgp__line">
      <span class="wf-wgp__name">Field notes, set of three</span>
      <span class="wf-wgp__amt" data-amt>₹1,600 / ₹1,600</span>
    </div>
    <div class="wf-wgp__track"><span class="wf-wgp__fill" data-fill></span></div>
    <button type="button" class="wf-wgp__chip" data-chip disabled>Funded</button>
  </div>
</div>
<div class="wf-wgp__foot">
  <div class="wf-wgp__total">
    <span class="wf-wgp__raised" data-read>RAISED ₹4,000 OF ₹7,200</span>
    <div class="wf-wgp__track wf-wgp__track--total"><span class="wf-wgp__fill wf-wgp__fill--total" data-total></span></div>
  </div>
  <span class="wf-wgp__note">ONE CHIP · ₹500</span>
</div>
`;

const css = `
.wf-wgp{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F1EDE4;
  background:radial-gradient(120% 110% at 10% 0%,#171A18 0%,#0E1110 48%,#070808 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.wf-wgp *,.wf-wgp *::before,.wf-wgp *::after{box-sizing:border-box}
.wf-wgp__head{display:flex;align-items:center;justify-content:space-between;gap:10px;padding:14px 18px 10px;
  border-bottom:1px solid rgba(228,194,123,.18)}
.wf-wgp__brand{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.2em;color:#B79A60}
.wf-wgp__count{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.13em;color:#7E8478}
.wf-wgp__list{flex:1;display:flex;flex-direction:column;justify-content:center;gap:14px;padding:10px 18px 54px}
.wf-wgp__row{position:relative;padding:9px 0 3px;border-bottom:1px solid rgba(220,226,214,.08)}
.wf-wgp__row:last-child{border-bottom:0}
.wf-wgp__line{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:7px;padding-right:58px}
.wf-wgp__name{font-size:11.5px;letter-spacing:-.01em;color:#E8E3D6;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.wf-wgp__amt{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.06em;color:#8E9488;
  font-variant-numeric:tabular-nums;white-space:nowrap}
.wf-wgp__track{position:relative;height:3px;background:rgba(220,226,214,.1);overflow:hidden}
.wf-wgp__fill{position:absolute;left:0;top:0;bottom:0;width:0;background:linear-gradient(90deg,#8C6A34,#E4C27B);
  transition:width .6s cubic-bezier(.2,.9,.2,1)}
.wf-wgp__row.is-funded .wf-wgp__fill{background:linear-gradient(90deg,#3F6B4C,#9FD8B4)}
.wf-wgp__row.is-funded .wf-wgp__amt{color:#9FD8B4}
.wf-wgp__chip{position:absolute;right:0;top:4px;appearance:none;cursor:pointer;min-height:22px;padding:2px 7px;
  border:1px solid rgba(228,194,123,.3);background:transparent;color:#D8BE84;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;
  transition:background .22s,color .22s,border-color .22s}
.wf-wgp__chip:hover{background:#E4C27B;color:#171307}
.wf-wgp__chip:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-wgp__chip:disabled{cursor:default;border-color:rgba(159,216,180,.35);color:#9FD8B4;background:transparent}
.wf-wgp__foot{position:absolute;left:18px;right:18px;bottom:12px;display:flex;align-items:flex-end;
  justify-content:space-between;gap:12px}
.wf-wgp__total{flex:1;min-width:0}
.wf-wgp__raised{display:block;margin-bottom:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.12em;color:#E4C27B;font-variant-numeric:tabular-nums}
.wf-wgp__track--total{height:4px;background:rgba(228,194,123,.14)}
.wf-wgp__fill--total{background:linear-gradient(90deg,#B79A60,#F0DCA4)}
.wf-wgp__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.14em;color:#6E7568;
  white-space:nowrap}
.wf-wgp.is-complete .wf-wgp__raised{color:#9FD8B4}
@media (max-width:480px){.wf-wgp__name{max-width:58%}.wf-wgp__note{display:none}
  .wf-wgp__list{padding:10px 14px 0}.wf-wgp__head{padding:12px 14px 9px}.wf-wgp__foot{left:14px;right:14px}}
`;

const twHtml = `
<div class="wf-wgp relative h-full min-h-[300px] w-full overflow-hidden bg-[#080A09] font-sans text-[#F1EDE4]">
  <div class="flex items-center justify-between gap-2.5 border-b border-[rgba(228,194,123,0.18)] px-3.5 pb-2.5 pt-3 sm:px-[18px]">
    <span class="font-mono text-[7.5px] tracking-[0.2em] text-[#B79A60]">WISHLIST / WINTER</span>
    <span class="font-mono text-[7.5px] tracking-[0.13em] text-[#7E8478]" data-count>1 OF 3 FUNDED</span>
  </div>
  <div class="flex flex-1 flex-col justify-center gap-3.5 px-3.5 pb-14 pt-2.5 sm:px-[18px]">
    <div class="relative border-b border-[rgba(220,226,214,0.08)] pb-[3px] pt-2" data-item data-price="2400" data-pledged="1600">
      <div class="mb-[7px] flex items-baseline justify-between gap-2 pr-14">
        <span class="overflow-hidden text-ellipsis whitespace-nowrap text-[11.5px] tracking-[-0.01em] text-[#E8E3D6]">Wool throw, charcoal</span>
        <span class="whitespace-nowrap font-mono text-[7px] tabular-nums tracking-[0.06em] text-[#8E9488]" data-amt>₹1,600 / ₹2,400</span>
      </div>
      <div class="relative h-[3px] overflow-hidden bg-[rgba(220,226,214,0.1)]"><span class="absolute inset-y-0 left-0 w-0 bg-[linear-gradient(90deg,#8C6A34,#E4C27B)]" data-fill></span></div>
      <button type="button" class="absolute right-0 top-1 min-h-[22px] cursor-pointer border border-[rgba(228,194,123,0.3)] bg-transparent px-[7px] py-0.5 font-mono text-[6.5px] tracking-[0.1em] text-[#D8BE84]" data-chip>+ ₹500</button>
    </div>
    <div class="relative border-b border-[rgba(220,226,214,0.08)] pb-[3px] pt-2" data-item data-price="3200" data-pledged="800">
      <div class="mb-[7px] flex items-baseline justify-between gap-2 pr-14">
        <span class="overflow-hidden text-ellipsis whitespace-nowrap text-[11.5px] tracking-[-0.01em] text-[#E8E3D6]">Copper kettle, 1L</span>
        <span class="whitespace-nowrap font-mono text-[7px] tabular-nums tracking-[0.06em] text-[#8E9488]" data-amt>₹800 / ₹3,200</span>
      </div>
      <div class="relative h-[3px] overflow-hidden bg-[rgba(220,226,214,0.1)]"><span class="absolute inset-y-0 left-0 w-0 bg-[linear-gradient(90deg,#8C6A34,#E4C27B)]" data-fill></span></div>
      <button type="button" class="absolute right-0 top-1 min-h-[22px] cursor-pointer border border-[rgba(228,194,123,0.3)] bg-transparent px-[7px] py-0.5 font-mono text-[6.5px] tracking-[0.1em] text-[#D8BE84]" data-chip>+ ₹500</button>
    </div>
    <div class="wf-wgp__row is-funded relative pb-[3px] pt-2" data-item data-price="1600" data-pledged="1600">
      <div class="mb-[7px] flex items-baseline justify-between gap-2 pr-14">
        <span class="overflow-hidden text-ellipsis whitespace-nowrap text-[11.5px] tracking-[-0.01em] text-[#E8E3D6]">Field notes, set of three</span>
        <span class="whitespace-nowrap font-mono text-[7px] tabular-nums tracking-[0.06em] text-[#8E9488]" data-amt>₹1,600 / ₹1,600</span>
      </div>
      <div class="relative h-[3px] overflow-hidden bg-[rgba(220,226,214,0.1)]"><span class="absolute inset-y-0 left-0 w-0 bg-[linear-gradient(90deg,#3F6B4C,#9FD8B4)]" data-fill></span></div>
      <button type="button" class="absolute right-0 top-1 min-h-[22px] cursor-default border border-[rgba(159,216,180,0.35)] bg-transparent px-[7px] py-0.5 font-mono text-[6.5px] tracking-[0.1em] text-[#9FD8B4]" data-chip disabled>Funded</button>
    </div>
  </div>
  <div class="absolute inset-x-3.5 bottom-3 flex items-end justify-between gap-3 sm:inset-x-[18px]">
    <div class="min-w-0 flex-1">
      <span class="mb-[7px] block font-mono text-[8px] tabular-nums tracking-[0.12em] text-[#E4C27B]" data-read>RAISED ₹4,000 OF ₹7,200</span>
      <div class="relative h-1 overflow-hidden bg-[rgba(228,194,123,0.14)]"><span class="absolute inset-y-0 left-0 w-0 bg-[linear-gradient(90deg,#B79A60,#F0DCA4)]" data-total></span></div>
    </div>
    <span class="hidden whitespace-nowrap font-mono text-[6.5px] tracking-[0.14em] text-[#6E7568] sm:inline">ONE CHIP · ₹500</span>
  </div>
</div>
`;

const twCss = `
.wf-wgp__row.is-funded [data-fill]{background:linear-gradient(90deg,#3F6B4C,#9FD8B4)}
.wf-wgp__row.is-funded [data-amt]{color:#9FD8B4}
[data-fill],[data-total]{transition:width .6s cubic-bezier(.2,.9,.2,1)}
[data-chip]{transition:background .22s,color .22s,border-color .22s}
[data-chip]:hover{background:#E4C27B;color:#171307}
[data-chip]:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
[data-chip]:disabled{cursor:default;border-color:rgba(159,216,180,0.35);color:#9FD8B4;background:transparent}
.wf-wgp.is-complete [data-read]{color:#9FD8B4}
.wf-wgp [data-item]{border-bottom:1px solid rgba(220,226,214,0.08)}
.wf-wgp [data-item]:last-of-type{border-bottom:0}
`;

function setup(root) {
  const items = Array.from(root.querySelectorAll('[data-item]'));
  const read = root.querySelector('[data-read]');
  const total = root.querySelector('[data-total]');
  const count = root.querySelector('[data-count]');
  if (!items.length) return () => {};
  const ac = new AbortController();

  const paint = () => {
    let raised = 0;
    let goal = 0;
    let funded = 0;
    items.forEach((item) => {
      const price = Number(item.dataset.price);
      const pledged = Number(item.dataset.pledged);
      raised += pledged;
      goal += price;
      const percent = Math.min(100, Math.round((pledged / price) * 100));
      const fill = item.querySelector('[data-fill]');
      const amt = item.querySelector('[data-amt]');
      const chip = item.querySelector('[data-chip]');
      if (fill) fill.style.width = percent + '%';
      if (amt) amt.textContent = '₹' + pledged.toLocaleString('en-IN') + ' / ₹' + price.toLocaleString('en-IN');
      const done = pledged >= price;
      item.classList.toggle('is-funded', done);
      if (done) funded += 1;
      if (chip) {
        chip.disabled = done;
        chip.textContent = done ? 'Funded' : '+ ₹500';
      }
    });
    if (read) read.textContent = 'RAISED ₹' + raised.toLocaleString('en-IN') + ' OF ₹' + goal.toLocaleString('en-IN');
    if (total) total.style.width = Math.min(100, Math.round((raised / goal) * 100)) + '%';
    if (count) count.textContent = funded + ' OF ' + items.length + ' FUNDED';
    root.dataset.raised = String(raised);
    root.classList.toggle('is-complete', raised >= goal);
  };

  items.forEach((item) => {
    const chip = item.querySelector('[data-chip]');
    if (!chip) return;
    chip.addEventListener('click', () => {
      const price = Number(item.dataset.price);
      const pledged = Number(item.dataset.pledged);
      if (pledged >= price) return;
      item.dataset.pledged = String(Math.min(price, pledged + 500));
      paint();
    }, { signal: ac.signal });
  });

  paint();

  return () => {
    ac.abort();
    items.forEach((item) => {
      if (item.dataset.price) item.dataset.pledged = item.dataset.price === '1600' ? '1600' : item.dataset.pledged;
    });
    root.classList.remove('is-complete');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-wgp',
  componentName: 'WishlistGiftProgress'
});

export const mount = component.mount;
export const code = component.code;
export default component;
