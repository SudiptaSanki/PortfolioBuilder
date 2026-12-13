import { define } from '../_kit.js';

/* 04 — Breadcrumb morph trail
   Every crumb can be a full pill or a dot showing only its index. Choosing one
   collapses everything before it to dots, widens the chosen crumb and slides a
   hairline under it. */

export const meta = {
  slug: 'breadcrumb-morph-trail',
  name: 'Breadcrumb morph trail',
  group: 'Kinetic Navigation & Drawers',
  blurb: 'Crumbs morph between full pills and index dots as you move through the trail, with a hairline sliding under the chosen step.',
  hint: 'choose a crumb'
};

const crumbs = [
  ['Home', 'START'],
  ['Library', '12 SHEETS'],
  ['Series', '3 SERIES'],
  ['Volume', '7 VOLUMES'],
  ['Page', 'PAGE 04']
];

const html = `
<div class="gx-bmt__stage" data-stage>
  <div class="gx-bmt__top"><span>TRAIL / 04</span><span data-read>03 / 05 · SERIES</span></div>
  <div class="gx-bmt__mid">
    <nav class="gx-bmt__trail" data-trail aria-label="Breadcrumb">
${crumbs.map(([name], i) => `      <button class="gx-bmt__crumb" type="button" data-crumb data-name="${name.toUpperCase()}"><i>${String(i + 1).padStart(2, '0')}</i><span>${name}</span></button>${i < crumbs.length - 1 ? '<em aria-hidden="true">/</em>' : ''}`).join('\n')}
    </nav>
    <div class="gx-bmt__track" aria-hidden="true"><span class="gx-bmt__line" data-line></span></div>
  </div>
  <div class="gx-bmt__foot"><span data-caption>3 SERIES</span><span>CLICK TO MORPH</span></div>
</div>
`;

const css = `
.gx-bmt{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:linear-gradient(180deg,#121212 0%,#0E0E0E 55%,#0A0A0A 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-bmt *,.gx-bmt *::before,.gx-bmt *::after{box-sizing:border-box}
.gx-bmt__stage{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;padding:46px 20px 40px}
.gx-bmt__top,.gx-bmt__foot{position:absolute;left:20px;right:20px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.16em;color:#767771}
.gx-bmt__top{top:15px}
.gx-bmt__top [data-read]{color:#FF6A3D}
.gx-bmt__foot{bottom:15px}
.gx-bmt__foot [data-caption]{color:#A9E8C4}
.gx-bmt__mid{display:flex;flex-direction:column;gap:12px}
.gx-bmt__trail{display:flex;align-items:center;justify-content:center;gap:4px;flex-wrap:nowrap;min-width:0}
.gx-bmt__crumb{display:flex;align-items:center;gap:7px;height:32px;padding:0 12px;border:1px solid rgba(236,234,227,.14);
  border-radius:999px;background:rgba(20,20,20,.9);color:#8A8B85;font:inherit;font-size:12px;letter-spacing:-.01em;
  cursor:pointer;white-space:nowrap;overflow:hidden;flex:0 0 auto;max-width:132px;
  transition:max-width .55s cubic-bezier(.16,1,.3,1),padding .55s cubic-bezier(.16,1,.3,1),
             background .35s,color .35s,border-color .35s,transform .45s cubic-bezier(.16,1,.3,1)}
.gx-bmt__crumb i{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.1em;font-style:normal;color:#5F605B;
  transition:color .35s;flex:none}
.gx-bmt__crumb span{overflow:hidden;text-overflow:clip;transition:opacity .35s}
.gx-bmt__crumb:hover{border-color:rgba(236,234,227,.3);color:#ECEAE3;transform:translateY(-1px)}
.gx-bmt__crumb:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.4)}
.gx-bmt__crumb.is-dot{max-width:30px;padding:0;justify-content:center;gap:0;background:rgba(236,234,227,.04);
  border-color:rgba(236,234,227,.1);color:#767771}
.gx-bmt__crumb.is-dot span{opacity:0;width:0}
.gx-bmt__crumb.is-dot i{color:#8A8B85}
.gx-bmt__crumb.is-active{max-width:132px;background:#ECEAE3;border-color:#ECEAE3;color:#0E0E0E}
.gx-bmt__crumb.is-active i{color:#B4451F}
.gx-bmt__crumb.is-future{opacity:.55}
.gx-bmt__trail em{font-family:'Commit Mono',ui-monospace,monospace;font-size:10px;font-style:normal;color:#3E3F3B;flex:none;
  transition:opacity .3s}
.gx-bmt__trail em.is-muted{opacity:.2}
.gx-bmt__track{position:relative;height:1px;background:rgba(236,234,227,.08);overflow:hidden}
.gx-bmt__line{position:absolute;top:0;bottom:0;left:0;width:40px;background:#FF6A3D;
  box-shadow:0 0 12px rgba(255,106,61,.55);transition:transform .55s cubic-bezier(.16,1,.3,1),width .55s cubic-bezier(.16,1,.3,1)}
@media (max-width:520px){.gx-bmt__crumb{font-size:11px;padding:0 9px;gap:5px}.gx-bmt__trail{gap:3px}}
`;

const twHtml = `
<div class="gx-bmt relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 flex justify-between font-mono text-[8.5px] tracking-[0.16em] text-[#767771]">
    <span>TRAIL / 04</span><span class="text-[#FF6A3D]" data-read>03 / 05 · SERIES</span>
  </div>
  <div class="absolute inset-0 flex flex-col justify-center gap-3 px-5 py-12">
    <nav class="flex min-w-0 flex-nowrap items-center justify-center gap-1" data-trail aria-label="Breadcrumb">
      <button class="flex h-8 shrink-0 items-center gap-1.5 overflow-hidden rounded-full border border-[rgba(236,234,227,0.14)] bg-[#141414] px-3 text-xs text-[#8A8B85] transition-colors hover:text-[#ECEAE3]" type="button" data-crumb data-name="HOME"><i class="font-mono text-[7.5px] not-italic text-[#5F605B]">01</i><span>Home</span></button><em class="font-mono text-[10px] not-italic text-[#3E3F3B]">/</em>
      <button class="flex h-8 shrink-0 items-center gap-1.5 overflow-hidden rounded-full border border-[rgba(236,234,227,0.14)] bg-[#141414] px-3 text-xs text-[#8A8B85] transition-colors hover:text-[#ECEAE3]" type="button" data-crumb data-name="LIBRARY"><i class="font-mono text-[7.5px] not-italic text-[#5F605B]">02</i><span>Library</span></button><em class="font-mono text-[10px] not-italic text-[#3E3F3B]">/</em>
      <button class="flex h-8 shrink-0 items-center gap-1.5 overflow-hidden rounded-full border border-[rgba(236,234,227,0.14)] bg-[#141414] px-3 text-xs text-[#8A8B85] transition-colors hover:text-[#ECEAE3]" type="button" data-crumb data-name="SERIES"><i class="font-mono text-[7.5px] not-italic text-[#5F605B]">03</i><span>Series</span></button><em class="font-mono text-[10px] not-italic text-[#3E3F3B]">/</em>
      <button class="flex h-8 shrink-0 items-center gap-1.5 overflow-hidden rounded-full border border-[rgba(236,234,227,0.14)] bg-[#141414] px-3 text-xs text-[#8A8B85] transition-colors hover:text-[#ECEAE3]" type="button" data-crumb data-name="VOLUME"><i class="font-mono text-[7.5px] not-italic text-[#5F605B]">04</i><span>Volume</span></button><em class="font-mono text-[10px] not-italic text-[#3E3F3B]">/</em>
      <button class="flex h-8 shrink-0 items-center gap-1.5 overflow-hidden rounded-full border border-[rgba(236,234,227,0.14)] bg-[#141414] px-3 text-xs text-[#8A8B85] transition-colors hover:text-[#ECEAE3]" type="button" data-crumb data-name="PAGE"><i class="font-mono text-[7.5px] not-italic text-[#5F605B]">05</i><span>Page</span></button>
    </nav>
    <div class="relative h-px overflow-hidden bg-[rgba(236,234,227,0.08)]"><span class="absolute inset-y-0 left-0 w-10 bg-[#FF6A3D]" data-line></span></div>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-4 flex justify-between font-mono text-[8.5px] tracking-[0.16em] text-[#767771]">
    <span class="text-[#A9E8C4]" data-caption>3 SERIES</span><span>CLICK TO MORPH</span>
  </div>
</div>
`;

const twCss = `
.gx-bmt [data-crumb]{max-width:132px;transition:max-width .5s cubic-bezier(.16,1,.3,1),padding .5s,background .3s,color .3s}
.gx-bmt [data-crumb] span{transition:opacity .3s}
.gx-bmt [data-crumb].is-dot{max-width:30px;padding-left:0;padding-right:0;justify-content:center;gap:0;background:rgba(236,234,227,0.04);color:#767771}
.gx-bmt [data-crumb].is-dot span{opacity:0;width:0}
.gx-bmt [data-crumb].is-active{background:#ECEAE3;border-color:#ECEAE3;color:#0E0E0E}
.gx-bmt [data-crumb].is-active i{color:#B4451F}
.gx-bmt [data-crumb].is-future{opacity:.55}
.gx-bmt [data-line]{transition:transform .55s cubic-bezier(.16,1,.3,1),width .55s cubic-bezier(.16,1,.3,1);box-shadow:0 0 12px rgba(255,106,61,0.55)}
`;

function setup(root) {
  const trail = root.querySelector('[data-trail]');
  const crumbsEls = Array.from(root.querySelectorAll('[data-crumb]'));
  const seps = Array.from(root.querySelectorAll('[data-trail] em'));
  const line = root.querySelector('[data-line]');
  const read = root.querySelector('[data-read]');
  const caption = root.querySelector('[data-caption]');
  if (!trail || !crumbsEls.length) return () => {};
  const ac = new AbortController();
  const notes = ['START', '12 SHEETS', '3 SERIES', '7 VOLUMES', 'PAGE 04'];
  let active = 2;

  const place = () => {
    const crumb = crumbsEls[active];
    if (!crumb || !line) return;
    const trailRect = trail.getBoundingClientRect();
    const rect = crumb.getBoundingClientRect();
    line.style.width = rect.width + 'px';
    line.style.transform = 'translateX(' + (rect.left - trailRect.left) + 'px)';
  };

  const paint = () => {
    crumbsEls.forEach((crumb, index) => {
      crumb.classList.toggle('is-active', index === active);
      crumb.classList.toggle('is-dot', index < active);
      crumb.classList.toggle('is-future', index > active);
      crumb.setAttribute('aria-current', index === active ? 'step' : 'false');
    });
    seps.forEach((sep, index) => sep.classList.toggle('is-muted', index < active - 1));
    if (read) read.textContent = String(active + 1).padStart(2, '0') + ' / 05 · ' + crumbsEls[active].getAttribute('data-name');
    if (caption) caption.textContent = notes[active];
    place();
  };

  crumbsEls.forEach((crumb, index) => {
    crumb.addEventListener('click', () => { active = index; paint(); }, { signal: ac.signal });
  });

  const onResize = () => place();
  window.addEventListener('resize', onResize, { signal: ac.signal });

  requestAnimationFrame(paint);

  return () => {
    ac.abort();
    if (line) { line.style.width = ''; line.style.transform = ''; }
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-bmt',
  componentName: 'BreadcrumbMorphTrail'
});

export const mount = component.mount;
export const code = component.code;
export default component;
