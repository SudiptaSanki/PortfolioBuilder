import { define } from '../_kit.js';

/* 04 — Negative stagger menu
   A menu that answers by inverting: the light block wipes in from the left,
   each row 45ms after the one above it. Contact on one row pulls the whole
   column a few pixels toward the pointer. */

export const meta = {
  slug: 'negative-stagger-menu',
  name: 'Negative stagger menu',
  group: 'Ghost Type & Kinetic Text',
  blurb: 'Rows invert to bone white on contact, each wipe 45ms behind the last, so the menu reads as one descending gesture rather than four hover states.',
  hint: 'hover the rows'
};

const html = `
<div class="gx-nm__stage" data-stage>
  <div class="gx-nm__top"><span>INDEX / 04</span><span>INVERT ON CONTACT</span></div>
  <nav class="gx-nm__list" data-list aria-label="Negative stagger menu">
    <button class="gx-nm__row" type="button" data-row><span class="gx-nm__num">01</span><span class="gx-nm__label">Work</span><span class="gx-nm__go">&#8599;</span></button>
    <button class="gx-nm__row" type="button" data-row><span class="gx-nm__num">02</span><span class="gx-nm__label">Studio</span><span class="gx-nm__go">&#8599;</span></button>
    <button class="gx-nm__row" type="button" data-row><span class="gx-nm__num">03</span><span class="gx-nm__label">Archive</span><span class="gx-nm__go">&#8599;</span></button>
    <button class="gx-nm__row" type="button" data-row><span class="gx-nm__num">04</span><span class="gx-nm__label">Contact</span><span class="gx-nm__go">&#8599;</span></button>
  </nav>
  <div class="gx-nm__foot"><span>4 ROWS · 45MS STAGGER</span><span data-read>IDLE</span></div>
</div>
`;

const css = `
.gx-nm{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(140% 100% at 100% 0%,#17191A 0%,#0E0F10 60%,#090A0A 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-nm *,.gx-nm *::before,.gx-nm *::after{box-sizing:border-box}
.gx-nm__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:0 20px}
.gx-nm__top,.gx-nm__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-nm__top{top:16px}
.gx-nm__foot{bottom:16px}
.gx-nm__foot [data-read]{color:#7FD8E8}
.gx-nm__list{display:flex;flex-direction:column;gap:6px;will-change:transform}
.gx-nm__row{position:relative;display:flex;align-items:center;gap:14px;width:100%;padding:13px 14px;border:1px solid rgba(237,235,230,.13);
  background:transparent;color:#EDEBE6;font:inherit;text-align:left;cursor:pointer;overflow:hidden;isolation:isolate;
  transition:color .35s ease,border-color .35s ease;border-radius:2px}
.gx-nm__row::before{content:"";position:absolute;inset:0;z-index:-1;background:#EDEBE6;transform:scaleX(0);transform-origin:left center;
  transition:transform .58s cubic-bezier(.16,1,.3,1)}
.gx-nm__row:hover::before,.gx-nm__row:focus-visible::before,.gx-nm__row.is-on::before{transform:scaleX(1)}
.gx-nm__row:hover,.gx-nm__row:focus-visible,.gx-nm__row.is-on{color:#0E0E0E;border-color:#EDEBE6}
.gx-nm__row:focus-visible{outline:none;box-shadow:0 0 0 1px #0E0E0E inset}
.gx-nm__row:nth-child(2)::before{transition-delay:45ms}
.gx-nm__row:nth-child(3)::before{transition-delay:90ms}
.gx-nm__row:nth-child(4)::before{transition-delay:135ms}
.gx-nm__num{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.14em;opacity:.55;width:22px}
.gx-nm__label{flex:1;font-size:clamp(22px,7.4cqi,34px);font-weight:500;letter-spacing:-.03em;line-height:1}
.gx-nm__go{font-size:13px;opacity:.4;transition:transform .45s cubic-bezier(.16,1,.3,1),opacity .3s}
.gx-nm__row:hover .gx-nm__go{transform:translate(2px,-2px);opacity:1}
@media (max-width:420px){.gx-nm__row{padding:11px 12px}.gx-nm__label{font-size:24px}}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center overflow-hidden bg-[#0E0E0E] px-5 text-[#EDEBE6]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>INDEX / 04</span><span>INVERT ON CONTACT</span>
  </div>
  <nav class="flex flex-col gap-1.5" data-list aria-label="Negative stagger menu">
    <button class="group relative flex w-full items-center gap-3.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] px-3.5 py-3 text-left font-[inherit] text-[#EDEBE6] transition-colors duration-300 hover:border-[#EDEBE6] hover:text-[#0E0E0E] focus-visible:border-[#EDEBE6] focus-visible:text-[#0E0E0E] focus-visible:outline-none" type="button" data-row>
      <span class="absolute inset-0 origin-left scale-x-0 bg-[#EDEBE6] transition-transform duration-[580ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"></span>
      <span class="relative w-[22px] font-mono text-[9px] tracking-[0.14em] opacity-55">01</span>
      <span class="relative flex-1 text-[clamp(22px,7.4cqi,34px)] font-medium leading-none tracking-[-0.03em]">Work</span>
      <span class="relative text-[13px] opacity-40 transition-all duration-[450ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">&#8599;</span>
    </button>
    <button class="group relative flex w-full items-center gap-3.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] px-3.5 py-3 text-left font-[inherit] text-[#EDEBE6] transition-colors duration-300 hover:border-[#EDEBE6] hover:text-[#0E0E0E] focus-visible:border-[#EDEBE6] focus-visible:text-[#0E0E0E] focus-visible:outline-none" type="button" data-row>
      <span class="absolute inset-0 origin-left scale-x-0 bg-[#EDEBE6] transition-transform delay-[45ms] duration-[580ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"></span>
      <span class="relative w-[22px] font-mono text-[9px] tracking-[0.14em] opacity-55">02</span>
      <span class="relative flex-1 text-[clamp(22px,7.4cqi,34px)] font-medium leading-none tracking-[-0.03em]">Studio</span>
      <span class="relative text-[13px] opacity-40 transition-all duration-[450ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">&#8599;</span>
    </button>
    <button class="group relative flex w-full items-center gap-3.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] px-3.5 py-3 text-left font-[inherit] text-[#EDEBE6] transition-colors duration-300 hover:border-[#EDEBE6] hover:text-[#0E0E0E] focus-visible:border-[#EDEBE6] focus-visible:text-[#0E0E0E] focus-visible:outline-none" type="button" data-row>
      <span class="absolute inset-0 origin-left scale-x-0 bg-[#EDEBE6] transition-transform delay-[90ms] duration-[580ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"></span>
      <span class="relative w-[22px] font-mono text-[9px] tracking-[0.14em] opacity-55">03</span>
      <span class="relative flex-1 text-[clamp(22px,7.4cqi,34px)] font-medium leading-none tracking-[-0.03em]">Archive</span>
      <span class="relative text-[13px] opacity-40 transition-all duration-[450ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">&#8599;</span>
    </button>
    <button class="group relative flex w-full items-center gap-3.5 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.13)] px-3.5 py-3 text-left font-[inherit] text-[#EDEBE6] transition-colors duration-300 hover:border-[#EDEBE6] hover:text-[#0E0E0E] focus-visible:border-[#EDEBE6] focus-visible:text-[#0E0E0E] focus-visible:outline-none" type="button" data-row>
      <span class="absolute inset-0 origin-left scale-x-0 bg-[#EDEBE6] transition-transform delay-[135ms] duration-[580ms] ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100 group-focus-visible:scale-x-100"></span>
      <span class="relative w-[22px] font-mono text-[9px] tracking-[0.14em] opacity-55">04</span>
      <span class="relative flex-1 text-[clamp(22px,7.4cqi,34px)] font-medium leading-none tracking-[-0.03em]">Contact</span>
      <span class="relative text-[13px] opacity-40 transition-all duration-[450ms] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100">&#8599;</span>
    </button>
  </nav>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>4 ROWS · 45MS STAGGER</span><span class="text-[#7FD8E8]" data-read>IDLE</span>
  </div>
</div>
`;

const twCss = `
.gx-nm{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const list = root.querySelector('[data-list]');
  const rows = Array.from(root.querySelectorAll('[data-row]'));
  const read = root.querySelector('[data-read]');
  if (!stage || !rows.length) return () => {};
  const ac = new AbortController();
  let shift = 0;
  let goal = 0;
  let raf = 0;

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    goal = y * -10;
  };
  const leave = () => { goal = 0; if (read) read.textContent = 'IDLE'; };

  const enter = (event) => {
    const row = event.currentTarget;
    const index = rows.indexOf(row);
    rows.forEach((item, i) => item.classList.toggle('is-on', i === index));
    if (read) read.textContent = String(index + 1).padStart(2, '0') + ' / 04';
  };
  const out = () => rows.forEach((item) => item.classList.remove('is-on'));

  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', leave, { signal: ac.signal });
  rows.forEach((row) => {
    row.addEventListener('pointerenter', enter, { signal: ac.signal });
    row.addEventListener('focus', enter, { signal: ac.signal });
    row.addEventListener('pointerleave', out, { signal: ac.signal });
    row.addEventListener('blur', out, { signal: ac.signal });
  });

  const frame = () => {
    shift += (goal - shift) * 0.08;
    if (list) list.style.transform = 'translate3d(0,' + shift.toFixed(2) + 'px,0)';
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    rows.forEach((row) => row.classList.remove('is-on'));
    if (list) list.style.transform = '';
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-nm',
  componentName: 'NegativeStaggerMenu'
});

export const mount = component.mount;
export const code = component.code;
export default component;
