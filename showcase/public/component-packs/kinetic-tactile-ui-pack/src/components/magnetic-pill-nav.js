import { define } from '../_kit.js';

/* 01 — Magnetic pill nav
   The indicator is a ring that leaves its seat and follows the pointer across
   the rail, stretching as it travels; the item under it leans in a few pixels. */

export const meta = {
  slug: 'magnetic-pill-nav',
  name: 'Magnetic pill nav',
  group: 'Kinetic Navigation & Drawers',
  blurb: 'A ring indicator that leaves its seat and tracks the pointer across the rail, stretching as it travels while the items lean toward it.',
  hint: 'move across the rail'
};

const items = [
  ['Work', '01'],
  ['Studio', '02'],
  ['Process', '03'],
  ['Archive', '04'],
  ['Contact', '05']
];

const html = `
<div class="gx-mpn__stage" data-stage>
  <div class="gx-mpn__top"><span>NAV / 01</span><span>MAGNETIC RAIL</span></div>
  <div class="gx-mpn__mid">
    <nav class="gx-mpn__nav" data-nav aria-label="Magnetic navigation">
      <span class="gx-mpn__pill" data-pill aria-hidden="true"></span>
${items.map(([label, n], i) => `      <button class="gx-mpn__item${i === 0 ? ' is-on' : ''}" type="button" data-item aria-current="${i === 0 ? 'true' : 'false'}"><i>${n}</i><span>${label}</span></button>`).join('\n')}
    </nav>
  </div>
  <div class="gx-mpn__foot"><span data-read>01 / 05 · WORK</span><span>DISTANCE → WIDTH</span></div>
</div>
`;

const css = `
.gx-mpn{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(120% 130% at 50% 110%,#161616 0%,#0E0E0E 62%,#0A0A0A 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-mpn *,.gx-mpn *::before,.gx-mpn *::after{box-sizing:border-box}
.gx-mpn__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:26px;padding:44px 20px 38px}
.gx-mpn__top,.gx-mpn__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.16em;color:#767771}
.gx-mpn__top{top:15px}
.gx-mpn__foot{bottom:15px}
.gx-mpn__foot [data-read]{color:#FF6A3D}
.gx-mpn__mid{display:flex;justify-content:center}
.gx-mpn__nav{position:relative;display:flex;align-items:center;gap:2px;padding:7px;border:1px solid rgba(236,234,227,.13);
  border-radius:999px;background:rgba(20,20,20,.9);box-shadow:0 22px 50px rgba(0,0,0,.5),inset 0 1px 0 rgba(236,234,227,.05);
  max-width:100%}
.gx-mpn__pill{position:absolute;top:7px;bottom:7px;left:7px;width:74px;border-radius:999px;
  border:1px solid rgba(255,106,61,.8);background:rgba(255,106,61,.11);
  box-shadow:0 0 22px rgba(255,106,61,.18);pointer-events:none;
  transition:transform .55s cubic-bezier(.16,1,.3,1),width .55s cubic-bezier(.16,1,.3,1),opacity .3s}
.gx-mpn__item{position:relative;display:flex;align-items:center;gap:6px;padding:10px 13px;border:0;background:transparent;
  color:#9B9C96;font:inherit;font-size:13px;letter-spacing:-.01em;cursor:pointer;border-radius:999px;
  transition:color .3s,transform .45s cubic-bezier(.16,1,.3,1);will-change:transform}
.gx-mpn__item i{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:#5F605B;font-style:normal;transition:color .3s}
.gx-mpn__item:hover{color:#ECEAE3}
.gx-mpn__item.is-on{color:#ECEAE3}
.gx-mpn__item.is-on i{color:#FF6A3D}
.gx-mpn__item:focus-visible{outline:none;box-shadow:0 0 0 1px rgba(255,106,61,.65)}
@media (max-width:520px){.gx-mpn__item{padding:9px 8px;font-size:11.5px}.gx-mpn__item i{display:none}}
`;

const twHtml = `
<div class="gx-mpn relative flex h-full min-h-[300px] w-full flex-col justify-center gap-6 overflow-hidden bg-[#0E0E0E] px-5 pb-10 pt-11 text-[#ECEAE3]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[8.5px] tracking-[0.16em] text-[#767771]">
    <span>NAV / 01</span><span>MAGNETIC RAIL</span>
  </div>
  <div class="flex justify-center">
    <nav class="relative flex max-w-full items-center gap-0.5 rounded-full border border-[rgba(236,234,227,0.13)] bg-[#141414] p-[7px] shadow-[0_22px_50px_rgba(0,0,0,0.5)]" data-nav aria-label="Magnetic navigation">
      <span class="absolute inset-y-[7px] left-[7px] w-[74px] rounded-full border border-[rgba(255,106,61,0.8)] bg-[rgba(255,106,61,0.11)] shadow-[0_0_22px_rgba(255,106,61,0.18)] transition-[transform,width] duration-500 ease-[cubic-bezier(.16,1,.3,1)]" data-pill aria-hidden="true"></span>
      <button class="relative flex items-center gap-1.5 rounded-full border-0 bg-transparent px-3 py-2.5 text-[13px] text-[#ECEAE3] transition-transform duration-500" type="button" data-item aria-current="true"><i class="font-mono text-[7.5px] not-italic tracking-[0.12em] text-[#FF6A3D]">01</i><span>Work</span></button>
      <button class="relative flex items-center gap-1.5 rounded-full border-0 bg-transparent px-3 py-2.5 text-[13px] text-[#9B9C96] transition-transform duration-500 hover:text-[#ECEAE3]" type="button" data-item aria-current="false"><i class="font-mono text-[7.5px] not-italic tracking-[0.12em] text-[#5F605B]">02</i><span>Studio</span></button>
      <button class="relative flex items-center gap-1.5 rounded-full border-0 bg-transparent px-3 py-2.5 text-[13px] text-[#9B9C96] transition-transform duration-500 hover:text-[#ECEAE3]" type="button" data-item aria-current="false"><i class="font-mono text-[7.5px] not-italic tracking-[0.12em] text-[#5F605B]">03</i><span>Process</span></button>
      <button class="relative flex items-center gap-1.5 rounded-full border-0 bg-transparent px-3 py-2.5 text-[13px] text-[#9B9C96] transition-transform duration-500 hover:text-[#ECEAE3]" type="button" data-item aria-current="false"><i class="font-mono text-[7.5px] not-italic tracking-[0.12em] text-[#5F605B]">04</i><span>Archive</span></button>
      <button class="relative flex items-center gap-1.5 rounded-full border-0 bg-transparent px-3 py-2.5 text-[13px] text-[#9B9C96] transition-transform duration-500 hover:text-[#ECEAE3]" type="button" data-item aria-current="false"><i class="font-mono text-[7.5px] not-italic tracking-[0.12em] text-[#5F605B]">05</i><span>Contact</span></button>
    </nav>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[8.5px] tracking-[0.16em] text-[#767771]">
    <span class="text-[#FF6A3D]" data-read>01 / 05 · WORK</span><span>DISTANCE → WIDTH</span>
  </div>
</div>
`;

const twCss = `
.gx-mpn [data-item].is-on{color:#ECEAE3}
.gx-mpn [data-item].is-on i{color:#FF6A3D}
.gx-mpn [data-item]:focus-visible{outline:none;box-shadow:0 0 0 1px rgba(255,106,61,0.65)}
`;

function setup(root) {
  const nav = root.querySelector('[data-nav]');
  const pill = root.querySelector('[data-pill]');
  const items = Array.from(root.querySelectorAll('[data-item]'));
  const read = root.querySelector('[data-read]');
  const stage = root.querySelector('[data-stage]');
  if (!nav || !pill || !items.length) return () => {};
  const ac = new AbortController();
  const names = ['WORK', 'STUDIO', 'PROCESS', 'ARCHIVE', 'CONTACT'];
  let active = 0;
  let frame = 0;
  let hovering = false;

  const seat = (index, animate) => {
    const item = items[index];
    const navRect = nav.getBoundingClientRect();
    const rect = item.getBoundingClientRect();
    if (animate) pill.style.transition = 'transform .55s cubic-bezier(.16,1,.3,1), width .55s cubic-bezier(.16,1,.3,1)';
    pill.style.width = rect.width + 'px';
    pill.style.transform = 'translateX(' + (rect.left - navRect.left - 7) + 'px)';
  };

  const label = (index) => {
    const n = String(index + 1).padStart(2, '0');
    read.textContent = n + ' / 05 · ' + names[index];
  };

  const reset = () => {
    items.forEach((item) => { item.style.transform = ''; });
    seat(active, true);
    label(active);
  };

  const track = (event) => {
    const navRect = nav.getBoundingClientRect();
    const x = event.clientX - navRect.left;
    const pointer = Math.max(8, Math.min(navRect.width - 8, x));
    let nearest = active;
    let best = Infinity;
    items.forEach((item, index) => {
      const rect = item.getBoundingClientRect();
      const center = rect.left - navRect.left + rect.width / 2;
      const distance = Math.abs(center - pointer);
      if (distance < best) { best = distance; nearest = index; }
      const lean = Math.max(-5, Math.min(5, (pointer - center) * 0.05));
      item.style.transform = 'translateX(' + lean.toFixed(2) + 'px)';
    });
    pill.style.transition = 'transform .16s linear, width .16s linear';
    const span = Math.max(34, Math.min(navRect.width - 14, 58 + best * 1.1));
    pill.style.width = span + 'px';
    const left = Math.max(0, Math.min(navRect.width - span, pointer - span / 2));
    pill.style.transform = 'translateX(' + Math.round(left) + 'px)';
    label(nearest);
    hovering = true;
  };

  nav.addEventListener('pointermove', track, { signal: ac.signal });
  nav.addEventListener('pointerleave', reset, { signal: ac.signal });
  items.forEach((item, index) => {
    item.addEventListener('click', () => {
      items[active].classList.remove('is-on');
      items[active].setAttribute('aria-current', 'false');
      active = index;
      item.classList.add('is-on');
      item.setAttribute('aria-current', 'true');
      if (!hovering) { seat(active, true); label(active); }
    }, { signal: ac.signal });
    item.addEventListener('focus', () => { label(index); }, { signal: ac.signal });
  });

  if (stage) {
    stage.addEventListener('pointerleave', () => { hovering = false; reset(); }, { signal: ac.signal });
  }

  const onResize = () => { if (!hovering) seat(active, false); };
  window.addEventListener('resize', onResize, { signal: ac.signal });

  requestAnimationFrame(() => { seat(active, false); });

  return () => {
    cancelAnimationFrame(frame);
    ac.abort();
    pill.style.transition = 'none';
    pill.style.transform = '';
    pill.style.width = '';
    items.forEach((item) => { item.style.transform = ''; });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-mpn',
  componentName: 'MagneticPillNav'
});

export const mount = component.mount;
export const code = component.code;
export default component;
