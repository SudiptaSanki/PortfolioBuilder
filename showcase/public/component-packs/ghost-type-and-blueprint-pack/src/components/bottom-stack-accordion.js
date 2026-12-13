import { define } from '../_kit.js';

/* 08 — Bottom stack accordion
   Panels sit on the floor of the frame and open upward. Each head is a fixed
   strip; the body grows from 0fr to 1fr so the stack pushes up rather than
   the content jumping in. */

export const meta = {
  slug: 'bottom-stack-accordion',
  name: 'Bottom stack accordion',
  group: 'Architectural Index & Layout',
  blurb: 'Panels sit on the frame\u2019s floor and open upward. The body grows from 0fr to 1fr, so the whole stack rises instead of the content jumping in.',
  hint: 'open the stack'
};

const panel = (n, title, copy, meta2, open) => `
    <section class="gx-bs__panel${open ? ' is-open' : ''}" data-panel>
      <button class="gx-bs__head" type="button" data-head aria-expanded="${open ? 'true' : 'false'}">
        <span class="gx-bs__num">${n}</span>
        <span class="gx-bs__title">${title}</span>
        <span class="gx-bs__sign" aria-hidden="true"></span>
      </button>
      <div class="gx-bs__body">
        <div class="gx-bs__inner">
          <p>${copy}</p>
          <span class="gx-bs__meta">${meta2}</span>
        </div>
      </div>
    </section>`;

const html = `
<div class="gx-bs__stage">
  <div class="gx-bs__top"><span>STACK / 08</span><span>OPENS UPWARD</span></div>
  <div class="gx-bs__stack" data-stack>${panel('01', 'Brief', 'A quiet archive for an architecture practice: eight sections, one index, no ornament that cannot be drawn.', 'SCOPE · 4 WEEKS', true)}${panel('02', 'Structure', 'Two storeys of poured concrete, a timber mezzanine and a stair that doubles as the archive wall.', 'AREA · 420 M2', false)}${panel('03', 'Material', 'Board-marked concrete, blackened steel, ash. Nothing painted that could be left raw.', 'SAMPLES · 6', false)}${panel('04', 'Handover', 'Drawing set, model and a printed index. The digital twin ships on the same day.', 'DRAWINGS · 42', false)}
  </div>
  <div class="gx-bs__foot"><span>4 PANELS</span><span data-read>01 / 04</span></div>
</div>
`;

const css = `
.gx-bs{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:linear-gradient(175deg,#121415 0%,#0E0F10 52%,#090A0A 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bs *,.gx-bs *::before,.gx-bs *::after{box-sizing:border-box}
.gx-bs__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:flex-end;padding:48px 16px 36px}
.gx-bs__top,.gx-bs__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-bs__top{top:16px}
.gx-bs__foot{bottom:16px}
.gx-bs__foot [data-read]{color:#7FD8E8}
.gx-bs__stack{display:flex;flex-direction:column;gap:6px;width:100%}
.gx-bs__panel{border:1px solid rgba(237,235,230,.14);background:rgba(237,235,230,.02);border-radius:2px;overflow:hidden;
  transition:background .4s,border-color .4s}
.gx-bs__panel.is-open{border-color:rgba(127,216,232,.45);background:rgba(127,216,232,.045)}
.gx-bs__head{display:flex;align-items:center;gap:12px;width:100%;padding:10px 13px;background:transparent;border:0;
  color:#EDEBE6;font:inherit;text-align:left;cursor:pointer;min-height:44px}
.gx-bs__head:focus-visible{outline:none;box-shadow:0 0 0 1px #7FD8E8 inset}
.gx-bs__num{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.14em;color:#777873;width:20px}
.gx-bs__panel.is-open .gx-bs__num{color:#7FD8E8}
.gx-bs__title{flex:1;font-size:clamp(15px,4.4cqi,19px);font-weight:500;letter-spacing:-.02em}
.gx-bs__sign{position:relative;width:11px;height:11px;flex:none}
.gx-bs__sign::before,.gx-bs__sign::after{content:"";position:absolute;background:#8C8D87;transition:transform .4s cubic-bezier(.16,1,.3,1),background .3s}
.gx-bs__sign::before{left:0;top:5px;width:11px;height:1px}
.gx-bs__sign::after{left:5px;top:0;width:1px;height:11px}
.gx-bs__panel.is-open .gx-bs__sign::after{transform:scaleY(0)}
.gx-bs__panel.is-open .gx-bs__sign::before{background:#7FD8E8}
.gx-bs__body{display:grid;grid-template-rows:0fr;transition:grid-template-rows .58s cubic-bezier(.16,1,.3,1)}
.gx-bs__panel.is-open .gx-bs__body{grid-template-rows:1fr}
.gx-bs__inner{overflow:hidden;min-height:0;padding:0 13px}
.gx-bs__inner p{margin:0 0 7px;max-width:46ch;font-size:11px;line-height:1.5;color:#A9AAA4}
.gx-bs__meta{display:inline-block;margin-bottom:10px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.16em;color:#6E6F6A;border-top:1px solid rgba(237,235,230,.12);padding-top:6px}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-end overflow-hidden bg-[#0E0E0E] px-4 pt-9 pb-9 text-[#EDEBE6]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>STACK / 08</span><span>OPENS UPWARD</span>
  </div>
  <div class="flex w-full flex-col gap-1.5" data-stack>
    <section class="overflow-hidden rounded-[2px] border border-[rgba(127,216,232,0.45)] bg-[rgba(127,216,232,0.045)]" data-panel>
      <button class="flex min-h-[44px] w-full items-center gap-3 bg-transparent px-3.5 py-3 text-left font-[inherit] text-[#EDEBE6] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7FD8E8]" type="button" data-head aria-expanded="true">
        <span class="w-5 font-mono text-[9px] tracking-[0.14em] text-[#7FD8E8]">01</span>
        <span class="flex-1 text-[clamp(15px,4.4cqi,19px)] font-medium tracking-[-0.02em]">Brief</span>
        <span class="relative h-[11px] w-[11px]"><i class="absolute left-0 top-[5px] h-px w-full bg-[#7FD8E8]"></i></span>
      </button>
      <div class="grid grid-rows-[1fr] transition-[grid-template-rows] duration-[580ms] ease-[cubic-bezier(.16,1,.3,1)]">
        <div class="min-h-0 overflow-hidden px-3.5">
          <p class="mb-2 max-w-[46ch] text-[11.5px] leading-[1.55] text-[#A9AAA4]">A quiet archive for an architecture practice: eight sections, one index, no ornament that cannot be drawn.</p>
          <span class="mb-3 inline-block border-t border-[rgba(237,235,230,0.12)] pt-1.5 font-mono text-[8px] tracking-[0.16em] text-[#6E6F6A]">SCOPE · 4 WEEKS</span>
        </div>
      </div>
    </section>
    <section class="overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.14)] bg-[rgba(237,235,230,0.02)]" data-panel>
      <button class="flex min-h-[44px] w-full items-center gap-3 bg-transparent px-3.5 py-3 text-left font-[inherit] text-[#EDEBE6] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7FD8E8]" type="button" data-head aria-expanded="false">
        <span class="w-5 font-mono text-[9px] tracking-[0.14em] text-[#777873]">02</span>
        <span class="flex-1 text-[clamp(15px,4.4cqi,19px)] font-medium tracking-[-0.02em]">Structure</span>
        <span class="relative h-[11px] w-[11px]"><i class="absolute left-0 top-[5px] h-px w-full bg-[#8C8D87]"></i><i class="absolute left-[5px] top-0 h-full w-px bg-[#8C8D87]"></i></span>
      </button>
      <div class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-[580ms] ease-[cubic-bezier(.16,1,.3,1)]">
        <div class="min-h-0 overflow-hidden px-3.5">
          <p class="mb-2 max-w-[46ch] text-[11.5px] leading-[1.55] text-[#A9AAA4]">Two storeys of poured concrete, a timber mezzanine and a stair that doubles as the archive wall.</p>
          <span class="mb-3 inline-block border-t border-[rgba(237,235,230,0.12)] pt-1.5 font-mono text-[8px] tracking-[0.16em] text-[#6E6F6A]">AREA · 420 M2</span>
        </div>
      </div>
    </section>
    <section class="overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.14)] bg-[rgba(237,235,230,0.02)]" data-panel>
      <button class="flex min-h-[44px] w-full items-center gap-3 bg-transparent px-3.5 py-3 text-left font-[inherit] text-[#EDEBE6] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7FD8E8]" type="button" data-head aria-expanded="false">
        <span class="w-5 font-mono text-[9px] tracking-[0.14em] text-[#777873]">03</span>
        <span class="flex-1 text-[clamp(15px,4.4cqi,19px)] font-medium tracking-[-0.02em]">Material</span>
        <span class="relative h-[11px] w-[11px]"><i class="absolute left-0 top-[5px] h-px w-full bg-[#8C8D87]"></i><i class="absolute left-[5px] top-0 h-full w-px bg-[#8C8D87]"></i></span>
      </button>
      <div class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-[580ms] ease-[cubic-bezier(.16,1,.3,1)]">
        <div class="min-h-0 overflow-hidden px-3.5">
          <p class="mb-2 max-w-[46ch] text-[11.5px] leading-[1.55] text-[#A9AAA4]">Board-marked concrete, blackened steel, ash. Nothing painted that could be left raw.</p>
          <span class="mb-3 inline-block border-t border-[rgba(237,235,230,0.12)] pt-1.5 font-mono text-[8px] tracking-[0.16em] text-[#6E6F6A]">SAMPLES · 6</span>
        </div>
      </div>
    </section>
    <section class="overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.14)] bg-[rgba(237,235,230,0.02)]" data-panel>
      <button class="flex min-h-[44px] w-full items-center gap-3 bg-transparent px-3.5 py-3 text-left font-[inherit] text-[#EDEBE6] focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-inset focus-visible:ring-[#7FD8E8]" type="button" data-head aria-expanded="false">
        <span class="w-5 font-mono text-[9px] tracking-[0.14em] text-[#777873]">04</span>
        <span class="flex-1 text-[clamp(15px,4.4cqi,19px)] font-medium tracking-[-0.02em]">Handover</span>
        <span class="relative h-[11px] w-[11px]"><i class="absolute left-0 top-[5px] h-px w-full bg-[#8C8D87]"></i><i class="absolute left-[5px] top-0 h-full w-px bg-[#8C8D87]"></i></span>
      </button>
      <div class="grid grid-rows-[0fr] transition-[grid-template-rows] duration-[580ms] ease-[cubic-bezier(.16,1,.3,1)]">
        <div class="min-h-0 overflow-hidden px-3.5">
          <p class="mb-2 max-w-[46ch] text-[11.5px] leading-[1.55] text-[#A9AAA4]">Drawing set, model and a printed index. The digital twin ships on the same day.</p>
          <span class="mb-3 inline-block border-t border-[rgba(237,235,230,0.12)] pt-1.5 font-mono text-[8px] tracking-[0.16em] text-[#6E6F6A]">DRAWINGS · 42</span>
        </div>
      </div>
    </section>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>4 PANELS</span><span class="text-[#7FD8E8]" data-read>01 / 04</span>
  </div>
</div>
`;

const twCss = `
.gx-bs{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bs [data-panel].is-open{border-color:rgba(127,216,232,.45);background:rgba(127,216,232,.045)}
.gx-bs [data-panel].is-open > div{grid-template-rows:1fr}
`;

function setup(root) {
  const panels = Array.from(root.querySelectorAll('[data-panel]'));
  const read = root.querySelector('[data-read]');
  if (!panels.length) return () => {};
  const ac = new AbortController();

  const open = (panel) => {
    panels.forEach((item) => {
      const on = item === panel;
      item.classList.toggle('is-open', on);
      const head = item.querySelector('[data-head]');
      if (head) head.setAttribute('aria-expanded', on ? 'true' : 'false');
    });
    if (read) {
      const index = panels.indexOf(panel) + 1;
      read.textContent = String(index).padStart(2, '0') + ' / ' + String(panels.length).padStart(2, '0');
    }
  };

  panels.forEach((panel) => {
    const head = panel.querySelector('[data-head]');
    if (head) head.addEventListener('click', () => open(panel), { signal: ac.signal });
    panel.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && panel.classList.contains('is-open')) {
        panel.classList.remove('is-open');
        const button = panel.querySelector('[data-head]');
        if (button) { button.setAttribute('aria-expanded', 'false'); button.focus(); }
      }
    }, { signal: ac.signal });
  });

  const current = panels.find((panel) => panel.classList.contains('is-open')) || panels[0];
  open(current);

  return () => {
    ac.abort();
    panels.forEach((panel) => panel.classList.remove('is-open'));
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-bs',
  componentName: 'BottomStackAccordion'
});

export const mount = component.mount;
export const code = component.code;
export default component;
