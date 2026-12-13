import { define } from '../_kit.js';

/* 11 — Blueprint outline card
   A specification card drawn like a construction detail: dimension lines
   arrive on contact, corner ticks hold the frame, and the Construction
   switch reveals the set-out circles the drawing was built from. */

export const meta = {
  slug: 'blueprint-outline-card',
  name: 'Blueprint outline card',
  group: 'Architectural Index & Layout',
  blurb: 'A spec card drawn as a construction detail. Dimension lines arrive on contact, corner ticks hold the frame, and the Construction switch reveals the set-out geometry.',
  hint: 'hover · press construction'
};

const html = `
<div class="gx-bp__stage" data-stage>
  <div class="gx-bp__card" data-card>
    <div class="gx-bp__grid" aria-hidden="true"></div>
    <svg class="gx-bp__dims" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
      <g class="gx-bp__guides">
        <circle cx="200" cy="150" r="92" />
        <circle cx="200" cy="150" r="58" />
        <path d="M200 16 V284 M16 150 H384" />
      </g>
      <g class="gx-bp__dim">
        <path d="M64 40 H336 M64 34 V46 M336 34 V46" />
        <path d="M360 64 V236 M354 64 H366 M354 236 H366" />
        <path d="M64 64 V60 M336 64 V60" />
      </g>
      <text class="gx-bp__num" x="200" y="33" text-anchor="middle">4200</text>
      <text class="gx-bp__num gx-bp__num--v" x="352" y="154" text-anchor="middle">2800</text>
    </svg>
    <div class="gx-bp__content">
      <span class="gx-bp__eyebrow">DETAIL / 04 · REV C</span>
      <h3>Corner condition</h3>
      <p>Poured head, shadow gap, recessed reveal. The corner sets out from the structural grid, never from the finish.</p>
      <dl class="gx-bp__spec">
        <div><dt>Width</dt><dd>4200</dd></div>
        <div><dt>Height</dt><dd>2800</dd></div>
        <div><dt>Set-out</dt><dd>GRID B</dd></div>
      </dl>
    </div>
    <span class="gx-bp__tick gx-bp__tick--tl" aria-hidden="true"></span>
    <span class="gx-bp__tick gx-bp__tick--tr" aria-hidden="true"></span>
    <span class="gx-bp__tick gx-bp__tick--bl" aria-hidden="true"></span>
    <span class="gx-bp__tick gx-bp__tick--br" aria-hidden="true"></span>
    <button class="gx-bp__toggle" type="button" data-toggle aria-pressed="false"><i></i>Construction</button>
  </div>
  <div class="gx-bp__foot"><span>1:20 · 3 DIMENSIONS</span><span data-read>IDLE</span></div>
</div>
`;

const css = `
.gx-bp{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(120% 140% at 100% 0%,#15181A 0%,#0E0F10 55%,#080909 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bp *,.gx-bp *::before,.gx-bp *::after{box-sizing:border-box}
.gx-bp__stage{position:absolute;inset:0;padding:16px}
.gx-bp__card{position:absolute;inset:16px;border:1px solid rgba(237,235,230,.18);border-radius:2px;overflow:hidden;
  background:rgba(237,235,230,.012);transition:border-color .4s;isolation:isolate}
.gx-bp__card:hover{border-color:rgba(127,216,232,.45)}
.gx-bp__grid{position:absolute;inset:0;opacity:.5;
  background-image:linear-gradient(rgba(237,235,230,.055) 1px,transparent 1px),linear-gradient(90deg,rgba(237,235,230,.055) 1px,transparent 1px);
  background-size:22px 22px;mask-image:radial-gradient(80% 80% at 30% 20%,#000,transparent)}
.gx-bp__dims{position:absolute;inset:0;width:100%;height:100%}
.gx-bp__dim path{fill:none;stroke:rgba(237,235,230,.20);stroke-width:1;vector-effect:non-scaling-stroke;transition:stroke .45s}
.gx-bp__card:hover .gx-bp__dim path{stroke:#7FD8E8}
.gx-bp__num{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;fill:#8C8D87;opacity:.55;transition:fill .4s,opacity .4s;letter-spacing:.08em}
.gx-bp__card:hover .gx-bp__num{fill:#7FD8E8;opacity:.95}
.gx-bp__num--v{transform-box:fill-box;transform-origin:center;transform:rotate(90deg)}
.gx-bp__guides{opacity:0;transition:opacity .5s}
.gx-bp__card.is-build .gx-bp__guides{opacity:1}
.gx-bp__guides circle{fill:none;stroke:rgba(237,235,230,.22);stroke-width:1;stroke-dasharray:3 5;vector-effect:non-scaling-stroke}
.gx-bp__guides path{fill:none;stroke:rgba(237,235,230,.16);stroke-width:1;stroke-dasharray:7 6;vector-effect:non-scaling-stroke}
.gx-bp__content{position:relative;z-index:2;padding:26px 22px;max-width:74%}
.gx-bp__eyebrow{font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.18em;color:#7FD8E8}
.gx-bp__content h3{margin:8px 0 9px;font-size:clamp(21px,6.4cqi,30px);font-weight:500;letter-spacing:-.035em;line-height:1.02}
.gx-bp__content p{margin:0 0 14px;font-size:11px;line-height:1.55;color:#A3A49E;max-width:34ch}
.gx-bp__spec{display:flex;gap:16px;margin:0;padding-top:10px;border-top:1px solid rgba(237,235,230,.13)}
.gx-bp__spec div{display:flex;flex-direction:column;gap:2px}
.gx-bp__spec dt{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.14em;color:#6E6F6A}
.gx-bp__spec dd{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;color:#C9CAC4}
.gx-bp__tick{position:absolute;width:12px;height:12px;border:0 solid #7FD8E8;z-index:3}
.gx-bp__tick--tl{top:7px;left:7px;border-top-width:1px;border-left-width:1px}
.gx-bp__tick--tr{top:7px;right:7px;border-top-width:1px;border-right-width:1px}
.gx-bp__tick--bl{bottom:7px;left:7px;border-bottom-width:1px;border-left-width:1px}
.gx-bp__tick--br{bottom:7px;right:7px;border-bottom-width:1px;border-right-width:1px}
.gx-bp__toggle{position:absolute;right:12px;bottom:12px;z-index:4;display:inline-flex;align-items:center;gap:7px;
  min-height:34px;padding:8px 11px;border:1px solid rgba(237,235,230,.22);background:rgba(14,14,14,.72);color:#C9CAC4;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;border-radius:2px;
  transition:background .3s,color .3s,border-color .3s}
.gx-bp__toggle i{width:7px;height:7px;border:1px solid currentColor;border-radius:50%;transition:background .3s}
.gx-bp__toggle:hover{color:#EDEBE6;border-color:#EDEBE6}
.gx-bp__toggle[aria-pressed="true"]{background:#7FD8E8;border-color:#7FD8E8;color:#0B1416}
.gx-bp__toggle[aria-pressed="true"] i{background:#0B1416}
.gx-bp__toggle:focus-visible{outline:none;box-shadow:0 0 0 1px #7FD8E8}
.gx-bp__foot{position:absolute;left:22px;right:22px;bottom:0;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#6E6F6A;pointer-events:none}
.gx-bp__foot [data-read]{color:#7FD8E8}
@media (max-width:520px){.gx-bp__content{max-width:88%;padding:22px 18px}}
`;

const twHtml = `
<div class="relative h-full min-h-[320px] w-full overflow-hidden bg-[#0E0E0E] p-4 text-[#EDEBE6]" data-stage>
  <div class="absolute inset-4 overflow-hidden rounded-[2px] border border-[rgba(127,216,232,0.35)] bg-[rgba(237,235,230,0.012)]" data-card>
    <div class="absolute inset-0 bg-[linear-gradient(rgba(237,235,230,0.055)_1px,transparent_1px),linear-gradient(90deg,rgba(237,235,230,0.055)_1px,transparent_1px)] bg-[size:22px_22px] opacity-50" aria-hidden="true"></div>
    <svg class="absolute inset-0 h-full w-full" viewBox="0 0 400 300" preserveAspectRatio="none" aria-hidden="true">
      <g class="opacity-0 transition-opacity duration-500 [.is-build_&]:opacity-100" data-guides>
        <circle cx="200" cy="150" r="92" fill="none" stroke="rgba(237,235,230,0.22)" stroke-width="1" stroke-dasharray="3 5" stroke-dashoffset="0" vector-effect="non-scaling-stroke" />
        <circle cx="200" cy="150" r="58" fill="none" stroke="rgba(237,235,230,0.22)" stroke-width="1" stroke-dasharray="3 5" vector-effect="non-scaling-stroke" />
        <path d="M200 16 V284 M16 150 H384" fill="none" stroke="rgba(237,235,230,0.16)" stroke-width="1" stroke-dasharray="7 6" vector-effect="non-scaling-stroke" />
      </g>
      <g data-dims>
        <path d="M64 40 H336 M64 34 V46 M336 34 V46" fill="none" stroke="rgba(237,235,230,0.2)" stroke-width="1" vector-effect="non-scaling-stroke" />
        <path d="M360 64 V236 M354 64 H366 M354 236 H366" fill="none" stroke="rgba(237,235,230,0.2)" stroke-width="1" vector-effect="non-scaling-stroke" />
      </g>
      <text x="200" y="33" text-anchor="middle" fill="#8C8D87" font-size="8" letter-spacing="0.08em">4200</text>
      <text x="352" y="154" text-anchor="middle" fill="#8C8D87" font-size="8" letter-spacing="0.08em" transform="rotate(90 352 154)">2800</text>
    </svg>
    <span class="absolute left-[7px] top-[7px] z-[3] h-3 w-3 border-l border-t border-[#7FD8E8]"></span>
    <span class="absolute right-[7px] top-[7px] z-[3] h-3 w-3 border-r border-t border-[#7FD8E8]"></span>
    <span class="absolute bottom-[7px] left-[7px] z-[3] h-3 w-3 border-b border-l border-[#7FD8E8]"></span>
    <span class="absolute bottom-[7px] right-[7px] z-[3] h-3 w-3 border-b border-r border-[#7FD8E8]"></span>
    <div class="relative z-[2] max-w-[88%] p-5">
      <span class="font-mono text-[8px] tracking-[0.18em] text-[#7FD8E8]">DETAIL / 04 · REV C</span>
      <h3 class="mb-2 mt-2 text-[clamp(21px,6.4cqi,30px)] font-medium leading-[1.02] tracking-[-0.035em]">Corner condition</h3>
      <p class="mb-3.5 max-w-[34ch] text-[11px] leading-[1.55] text-[#A3A49E]">Poured head, shadow gap, recessed reveal. The corner sets out from the structural grid, never from the finish.</p>
      <dl class="flex gap-4 border-t border-[rgba(237,235,230,0.13)] pt-2.5">
        <div class="flex flex-col gap-0.5"><dt class="font-mono text-[7.5px] tracking-[0.14em] text-[#6E6F6A]">Width</dt><dd class="m-0 font-mono text-[10px] text-[#C9CAC4]">4200</dd></div>
        <div class="flex flex-col gap-0.5"><dt class="font-mono text-[7.5px] tracking-[0.14em] text-[#6E6F6A]">Height</dt><dd class="m-0 font-mono text-[10px] text-[#C9CAC4]">2800</dd></div>
        <div class="flex flex-col gap-0.5"><dt class="font-mono text-[7.5px] tracking-[0.14em] text-[#6E6F6A]">Set-out</dt><dd class="m-0 font-mono text-[10px] text-[#C9CAC4]">GRID B</dd></div>
      </dl>
    </div>
    <button class="absolute bottom-3 right-3 z-[4] inline-flex min-h-[34px] items-center gap-[7px] rounded-[2px] border border-[rgba(237,235,230,0.22)] bg-[rgba(14,14,14,0.72)] px-2.5 py-2 font-mono text-[8px] uppercase tracking-[0.14em] text-[#C9CAC4]" type="button" data-toggle aria-pressed="false"><i class="h-[7px] w-[7px] rounded-full border border-current"></i>Construction</button>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-0 flex justify-between font-mono text-[8px] tracking-[0.16em] text-[#6E6F6A]">
    <span>1:20 · 3 DIMENSIONS</span><span class="text-[#7FD8E8]" data-read>IDLE</span>
  </div>
</div>
`;

const twCss = `
.gx-bp{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bp [data-toggle][aria-pressed="true"]{background:#7FD8E8;border-color:#7FD8E8;color:#0B1416}
.gx-bp [data-card].is-build [data-guides]{opacity:1}
.gx-bp [data-card]:hover [data-dims] path{stroke:#7FD8E8}
`;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const toggle = root.querySelector('[data-toggle]');
  const read = root.querySelector('[data-read]');
  if (!card || !toggle) return () => {};
  const ac = new AbortController();

  const press = () => {
    const on = card.classList.toggle('is-build');
    toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    if (read) read.textContent = on ? 'CONSTRUCTION ON' : 'CONSTRUCTION OFF';
  };

  toggle.addEventListener('click', press, { signal: ac.signal });
  card.addEventListener('pointerenter', () => { if (read) read.textContent = 'DIMENSIONS'; }, { signal: ac.signal });
  card.addEventListener('pointerleave', () => {
    if (read) read.textContent = card.classList.contains('is-build') ? 'CONSTRUCTION ON' : 'IDLE';
  }, { signal: ac.signal });

  return () => {
    ac.abort();
    card.classList.remove('is-build');
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-bp',
  componentName: 'BlueprintOutlineCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
