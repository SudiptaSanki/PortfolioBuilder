import { define } from '../_kit.js';

/* 09 — Thumbnail flow strip
   Seven plates ride a sine path. The pointer's x position slides the whole
   strip against it, and the plate nearest the centre takes the caption. */

export const meta = {
  slug: 'thumbnail-flow-strip',
  name: 'Thumbnail flow strip',
  group: 'Architectural Index & Layout',
  blurb: 'Seven plates ride a sine path. Sliding across the frame pushes the strip against your pointer, and the plate nearest the centre keeps the caption.',
  hint: 'slide across the strip'
};

const thumbs = Array.from({ length: 7 }, (_, i) => `
      <button class="gx-tf__thumb" type="button" data-thumb>
        <span class="gx-tf__plate gx-tf__plate--${i + 1}"></span>
        <span class="gx-tf__n">${String(i + 1).padStart(2, '0')}</span>
      </button>`).join('');

const html = `
<div class="gx-tf__stage" data-stage>
  <div class="gx-tf__top"><span>FLOW / 09</span><span>7 PLATES · SINE PATH</span></div>
  <div class="gx-tf__viewport">
    <div class="gx-tf__strip" data-strip>${thumbs}
    </div>
  </div>
  <div class="gx-tf__cap">
    <span class="gx-tf__idx" data-idx>01</span>
    <span class="gx-tf__title" data-title>Roof plan</span>
    <span class="gx-tf__count" data-count>01 / 07</span>
  </div>
</div>
`;

const css = `
.gx-tf{position:relative;width:100%;height:100%;min-height:320px;overflow:hidden;color:#EDEBE6;
  background:radial-gradient(120% 130% at 20% 10%,#15181A 0%,#0E0F10 58%,#090A0A 100%);
  container-type:inline-size;font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-tf *,.gx-tf *::before,.gx-tf *::after{box-sizing:border-box}
.gx-tf__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;gap:14px}
.gx-tf__top{position:absolute;left:20px;right:20px;top:16px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#777873}
.gx-tf__viewport{overflow:hidden;padding:24px 0;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.gx-tf__strip{display:flex;align-items:center;gap:9px;padding:0 16px;will-change:transform}
.gx-tf__thumb{position:relative;flex:none;width:calc((100% - 86px) / 7);aspect-ratio:3/4;padding:0;border:1px solid rgba(237,235,230,.15);
  background:#101112;cursor:pointer;overflow:hidden;border-radius:2px;color:inherit;
  transition:transform .5s cubic-bezier(.16,1,.3,1),border-color .35s,opacity .35s;opacity:.62}
.gx-tf__thumb:nth-child(1){transform:translateY(-12px) rotate(-2.4deg)}
.gx-tf__thumb:nth-child(2){transform:translateY(6px) rotate(-1.2deg)}
.gx-tf__thumb:nth-child(3){transform:translateY(18px) rotate(.4deg)}
.gx-tf__thumb:nth-child(4){transform:translateY(4px) rotate(1.6deg)}
.gx-tf__thumb:nth-child(5){transform:translateY(-14px) rotate(2deg)}
.gx-tf__thumb:nth-child(6){transform:translateY(-4px) rotate(1deg)}
.gx-tf__thumb:nth-child(7){transform:translateY(12px) rotate(-1.4deg)}
.gx-tf__thumb:hover{opacity:1;border-color:rgba(237,235,230,.4)}
.gx-tf__thumb.is-on{opacity:1;border-color:#7FD8E8;box-shadow:0 0 0 1px rgba(127,216,232,.35)}
.gx-tf__thumb:focus-visible{outline:none;box-shadow:0 0 0 2px #7FD8E8}
.gx-tf__thumb.is-on:nth-child(odd){transform:translateY(-6px) scale(1.04) rotate(0deg)}
.gx-tf__thumb.is-on:nth-child(even){transform:translateY(6px) scale(1.04) rotate(0deg)}
.gx-tf__plate{position:absolute;inset:0;background-size:cover}
.gx-tf__plate--1{background:linear-gradient(150deg,#232A2C,#0E1112),repeating-linear-gradient(90deg,transparent 0 12px,rgba(237,235,230,.10) 12px 13px)}
.gx-tf__plate--1{background-image:linear-gradient(150deg,rgba(127,216,232,.28),rgba(14,17,18,.9)),repeating-linear-gradient(90deg,transparent 0 12px,rgba(237,235,230,.12) 12px 13px)}
.gx-tf__plate--2{background-image:linear-gradient(200deg,rgba(227,166,92,.30),rgba(12,14,15,.92)),repeating-linear-gradient(0deg,transparent 0 14px,rgba(237,235,230,.10) 14px 15px)}
.gx-tf__plate--3{background-image:linear-gradient(35deg,rgba(237,235,230,.20),rgba(10,12,13,.94)),repeating-linear-gradient(45deg,transparent 0 9px,rgba(237,235,230,.10) 9px 10px)}
.gx-tf__plate--4{background-image:linear-gradient(160deg,rgba(127,216,232,.18),rgba(8,11,12,.95)),repeating-radial-gradient(circle at 30% 20%,rgba(237,235,230,.12) 0 1px,transparent 1px 14px)}
.gx-tf__plate--5{background-image:linear-gradient(300deg,rgba(227,166,92,.22),rgba(12,13,14,.94)),repeating-linear-gradient(90deg,transparent 0 18px,rgba(237,235,230,.08) 18px 19px)}
.gx-tf__plate--6{background-image:linear-gradient(120deg,rgba(237,235,230,.24),rgba(8,10,11,.96)),repeating-linear-gradient(0deg,transparent 0 6px,rgba(237,235,230,.09) 6px 7px)}
.gx-tf__plate--7{background-image:linear-gradient(210deg,rgba(127,216,232,.24),rgba(10,12,13,.95)),repeating-linear-gradient(135deg,transparent 0 11px,rgba(237,235,230,.10) 11px 12px)}
.gx-tf__n{position:absolute;left:6px;bottom:5px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#EDEBE6;
  text-shadow:0 1px 6px #000}
.gx-tf__cap{display:flex;align-items:baseline;gap:10px;padding:0 22px;border-top:1px solid rgba(237,235,230,.12);padding-top:12px;margin:0 0 2px}
.gx-tf__idx{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.16em;color:#7FD8E8}
.gx-tf__title{flex:1;font-size:clamp(16px,5cqi,22px);font-weight:500;letter-spacing:-.02em}
.gx-tf__count{font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.14em;color:#777873}
`;

const twHtml = `
<div class="relative flex h-full min-h-[320px] w-full flex-col justify-center gap-3.5 overflow-hidden bg-[#0E0E0E] text-[#EDEBE6]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[9px] tracking-[0.16em] text-[#777873]">
    <span>FLOW / 09</span><span>7 PLATES · SINE PATH</span>
  </div>
  <div class="overflow-hidden py-6 [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
    <div class="flex items-center gap-[9px] px-[22px] will-change-transform" data-strip>
      <button class="relative aspect-[3/4] w-[calc((100%-86px)/7)] flex-none -translate-y-3 -rotate-2 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.15)] bg-[#101112] p-0 opacity-60 transition-all duration-500 hover:opacity-100" type="button" data-thumb><span class="absolute inset-0 bg-[linear-gradient(150deg,rgba(127,216,232,0.28),rgba(14,17,18,0.9))]"></span><span class="absolute bottom-1.5 left-1.5 font-mono text-[8px] tracking-[0.14em] text-[#EDEBE6]">01</span></button>
      <button class="relative aspect-[3/4] w-[calc((100%-86px)/7)] flex-none translate-y-1.5 -rotate-1 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.15)] bg-[#101112] p-0 opacity-60 transition-all duration-500 hover:opacity-100" type="button" data-thumb><span class="absolute inset-0 bg-[linear-gradient(200deg,rgba(227,166,92,0.3),rgba(12,14,15,0.92))]"></span><span class="absolute bottom-1.5 left-1.5 font-mono text-[8px] tracking-[0.14em] text-[#EDEBE6]">02</span></button>
      <button class="relative aspect-[3/4] w-[calc((100%-86px)/7)] flex-none translate-y-[18px] rotate-[0.4deg] overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.15)] bg-[#101112] p-0 opacity-60 transition-all duration-500 hover:opacity-100" type="button" data-thumb><span class="absolute inset-0 bg-[linear-gradient(35deg,rgba(237,235,230,0.2),rgba(10,12,13,0.94))]"></span><span class="absolute bottom-1.5 left-1.5 font-mono text-[8px] tracking-[0.14em] text-[#EDEBE6]">03</span></button>
      <button class="relative aspect-[3/4] w-[calc((100%-86px)/7)] flex-none translate-y-1 rotate-[1.6deg] overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.15)] bg-[#101112] p-0 opacity-60 transition-all duration-500 hover:opacity-100" type="button" data-thumb><span class="absolute inset-0 bg-[linear-gradient(160deg,rgba(127,216,232,0.18),rgba(8,11,12,0.95))]"></span><span class="absolute bottom-1.5 left-1.5 font-mono text-[8px] tracking-[0.14em] text-[#EDEBE6]">04</span></button>
      <button class="relative aspect-[3/4] w-[calc((100%-86px)/7)] flex-none -translate-y-3.5 rotate-2 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.15)] bg-[#101112] p-0 opacity-60 transition-all duration-500 hover:opacity-100" type="button" data-thumb><span class="absolute inset-0 bg-[linear-gradient(300deg,rgba(227,166,92,0.22),rgba(12,13,14,0.94))]"></span><span class="absolute bottom-1.5 left-1.5 font-mono text-[8px] tracking-[0.14em] text-[#EDEBE6]">05</span></button>
      <button class="relative aspect-[3/4] w-[calc((100%-86px)/7)] flex-none -translate-y-1 rotate-1 overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.15)] bg-[#101112] p-0 opacity-60 transition-all duration-500 hover:opacity-100" type="button" data-thumb><span class="absolute inset-0 bg-[linear-gradient(120deg,rgba(237,235,230,0.24),rgba(8,10,11,0.96))]"></span><span class="absolute bottom-1.5 left-1.5 font-mono text-[8px] tracking-[0.14em] text-[#EDEBE6]">06</span></button>
      <button class="relative aspect-[3/4] w-[calc((100%-86px)/7)] flex-none translate-y-3 -rotate-[1.4deg] overflow-hidden rounded-[2px] border border-[rgba(237,235,230,0.15)] bg-[#101112] p-0 opacity-60 transition-all duration-500 hover:opacity-100" type="button" data-thumb><span class="absolute inset-0 bg-[linear-gradient(210deg,rgba(127,216,232,0.24),rgba(10,12,13,0.95))]"></span><span class="absolute bottom-1.5 left-1.5 font-mono text-[8px] tracking-[0.14em] text-[#EDEBE6]">07</span></button>
    </div>
  </div>
  <div class="mx-[22px] flex items-baseline gap-2.5 border-t border-[rgba(237,235,230,0.12)] pt-3">
    <span class="font-mono text-[9px] tracking-[0.16em] text-[#7FD8E8]" data-idx>01</span>
    <span class="flex-1 text-[clamp(16px,5cqi,22px)] font-medium tracking-[-0.02em]" data-title>Roof plan</span>
    <span class="font-mono text-[9px] tracking-[0.14em] text-[#777873]" data-count>01 / 07</span>
  </div>
</div>
`;

const twCss = `
.gx-tf{font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
@media (max-width:520px){
  .gx-tf [data-thumb]{width:calc((100% - 50px) / 5)}
  .gx-tf [data-thumb]:nth-child(n+6){display:none}
}
.gx-tf [data-thumb].is-on{opacity:1;border-color:#7FD8E8;box-shadow:0 0 0 1px rgba(127,216,232,.35)}
`;

function setup(root) {
  const titles = ['Roof plan', 'Section cut', 'Stair detail', 'Courtyard', 'Bay window', 'Archive wall', 'Threshold'];
  const stage = root.querySelector('[data-stage]');
  const strip = root.querySelector('[data-strip]');
  const thumbs = Array.from(root.querySelectorAll('[data-thumb]'));
  const idx = root.querySelector('[data-idx]');
  const title = root.querySelector('[data-title]');
  const count = root.querySelector('[data-count]');
  if (!stage || !strip || !thumbs.length) return () => {};
  const ac = new AbortController();
  let goal = 0;
  let shift = 0;
  let raf = 0;

  const move = (event) => {
    const rect = stage.getBoundingClientRect();
    goal = (0.5 - (event.clientX - rect.left) / rect.width) * 96;
  };
  stage.addEventListener('pointermove', move, { signal: ac.signal });
  stage.addEventListener('pointerleave', () => { goal = 0; }, { signal: ac.signal });

  const select = (thumb) => {
    thumbs.forEach((item) => item.classList.toggle('is-on', item === thumb));
    const index = thumbs.indexOf(thumb);
    if (idx) idx.textContent = String(index + 1).padStart(2, '0');
    if (title) title.textContent = titles[index] || 'Plate';
    if (count) count.textContent = String(index + 1).padStart(2, '0') + ' / ' + String(thumbs.length).padStart(2, '0');
  };

  thumbs.forEach((thumb, index) => {
    thumb.addEventListener('click', () => select(thumb), { signal: ac.signal });
    thumb.addEventListener('focus', () => select(thumb), { signal: ac.signal });
    thumb.addEventListener('keydown', (event) => {
      if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
      event.preventDefault();
      const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + thumbs.length) % thumbs.length;
      thumbs[next].focus();
    }, { signal: ac.signal });
  });

  const frame = () => {
    shift += (goal - shift) * 0.07;
    strip.style.transform = 'translate3d(' + shift.toFixed(2) + 'px,0,0)';
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);
  select(thumbs[0]);

  return () => {
    ac.abort();
    cancelAnimationFrame(raf);
    strip.style.transform = '';
    thumbs.forEach((thumb) => thumb.classList.remove('is-on'));
  };
}

export const component = define({
  meta,
  html,
  css,
  twHtml,
  twCss,
  setup,
  rootClass: 'gx-tf',
  componentName: 'ThumbnailFlowStrip'
});

export const mount = component.mount;
export const code = component.code;
export default component;
