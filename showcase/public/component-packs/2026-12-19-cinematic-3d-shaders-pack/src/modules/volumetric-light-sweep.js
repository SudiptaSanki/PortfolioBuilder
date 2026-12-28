import { define } from '../_kit.js';

/* 10 — Volumetric light sweep
   A canyon plate under seven angled volumetric shafts, all driven by
   two CSS custom properties: the pointer tips the angle and pushes the
   shafts, and SWEEP runs a full pass left to right with drifting dust. */

export const meta = {
  slug: 'volumetric-light-sweep',
  name: 'Volumetric light sweep',
  group: 'Voronoi & Shader Transitions',
  blurb: 'Seven angled volumetric shafts screened over a canyon plate, tipped and pushed by the pointer. SWEEP runs a full pass across the frame while dust motes drift through the beams.',
  hint: 'move pointer to tip beams · click Sweep'
};

const IMG = 'https://images.pexels.com/photos/3225517/pexels-photo-3225517.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1200&amp;h=800&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-vl" data-root>
  <div class="fx-vl__scene" data-scene tabindex="0" role="application" aria-label="Volumetric light sweep — move pointer to tip beams, click Sweep">
    <figure class="fx-vl__plate"><img src="${IMG}" alt="A river running through an autumn canyon" loading="lazy" decoding="async" /></figure>
    <span class="fx-vl__grade" aria-hidden="true"></span>

    <div class="fx-vl__beams" aria-hidden="true">
      <span class="fx-vl__beam" data-beam="0"></span>
      <span class="fx-vl__beam" data-beam="1"></span>
      <span class="fx-vl__beam" data-beam="2"></span>
      <span class="fx-vl__beam" data-beam="3"></span>
      <span class="fx-vl__beam" data-beam="4"></span>
      <span class="fx-vl__beam" data-beam="5"></span>
      <span class="fx-vl__beam" data-beam="6"></span>
    </div>

    <span class="fx-vl__leak" aria-hidden="true"></span>
    <span class="fx-vl__motes" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
    <span class="fx-vl__fog" aria-hidden="true"></span>
    <span class="fx-vl__bars" aria-hidden="true"><i></i><i></i></span>
  </div>

  <div class="fx-vl__hud">
    <span class="fx-vl__tag"><i aria-hidden="true"></i>VOLUMETRIC · 7 SHAFTS</span>
    <span class="fx-vl__read" data-read>BEAM 62% · ANGLE 24°</span>
  </div>

  <div class="fx-vl__keys">
    <button class="fx-vl__key" type="button" data-sweep>Sweep beam</button>
    <button class="fx-vl__key" type="button" data-fog aria-pressed="true">Atmosphere</button>
    <span class="fx-vl__note" data-note>7 SHAFTS · SCREEN BLEND</span>
  </div>
</div>
`;

const css = `
.fx-vl{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A090C;color:#F5F0E6;font-family:'Archivo','Segoe UI',system-ui,sans-serif;touch-action:none}
.fx-vl,.fx-vl *,.fx-vl *::before,.fx-vl *::after{box-sizing:border-box}
.fx-vl [data-root]{position:absolute;inset:0}
.fx-vl__scene{position:absolute;inset:0;overflow:hidden;cursor:crosshair;outline:none}
.fx-vl__scene:focus-visible{box-shadow:inset 0 0 0 2px #6FE3F2}
.fx-vl__plate{position:absolute;inset:-3%;margin:0;transition:transform .9s cubic-bezier(.22,1,.36,1)}
.fx-vl__plate img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.92) contrast(1.08) brightness(.72)}
.fx-vl:hover .fx-vl__plate{transform:scale(1.035)}
.fx-vl__grade{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(72% 66% at 40% 34%,transparent 24%,rgba(10,9,12,.7) 100%),
    linear-gradient(180deg,rgba(10,9,12,.46),transparent 30%,transparent 52%,rgba(10,9,12,.86))}
.fx-vl__beams{position:absolute;inset:-10%;pointer-events:none;mix-blend-mode:screen;
  transform:rotate(var(--tip,0deg)) translateX(var(--push,0%));transition:transform .35s ease-out}
.fx-vl__beam{position:absolute;top:-8%;height:120%;display:block;
  background:linear-gradient(180deg,rgba(255,236,196,.92),rgba(244,184,96,.38) 48%,rgba(244,184,96,0) 86%);
  filter:blur(7px);opacity:var(--beam,0.6);transform-origin:50% 0;animation:fx-vl-breathe 7s ease-in-out infinite}
.fx-vl__beam:nth-child(1){left:8%;width:7%;transform:skewX(-18deg);animation-delay:-1s}
.fx-vl__beam:nth-child(2){left:19%;width:11%;transform:skewX(-16deg);animation-delay:-3s;opacity:calc(var(--beam,0.6) * .8)}
.fx-vl__beam:nth-child(3){left:32%;width:5%;transform:skewX(-21deg);animation-delay:-5s}
.fx-vl__beam:nth-child(4){left:43%;width:13%;transform:skewX(-15deg);animation-delay:-2s;opacity:calc(var(--beam,0.6) * .72)}
.fx-vl__beam:nth-child(5){left:58%;width:6%;transform:skewX(-19deg);animation-delay:-6s}
.fx-vl__beam:nth-child(6){left:70%;width:10%;transform:skewX(-17deg);animation-delay:-4s;opacity:calc(var(--beam,0.6) * .8)}
.fx-vl__beam:nth-child(7){left:83%;width:6%;transform:skewX(-20deg);animation-delay:-2.6s}
.fx-vl.is-sweeping .fx-vl__beams{animation:fx-vl-sweep 2.2s cubic-bezier(.32,.72,.24,1)}
.fx-vl.is-sweeping .fx-vl__beam{filter:blur(4px)}
.fx-vl__leak{position:absolute;left:50%;top:50%;width:44%;aspect-ratio:1;transform:translate(-50%,-50%);
  pointer-events:none;border-radius:50%;mix-blend-mode:screen;transition:opacity .4s;
  background:radial-gradient(closest-side,rgba(255,238,200,.42),rgba(244,184,96,.12) 46%,transparent 72%);
  left:var(--lx,36%);top:var(--ly,26%);opacity:var(--beam,0.6)}
.fx-vl__fog{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:.5;
  background:radial-gradient(60% 40% at 40% 62%,rgba(255,220,170,.16),transparent 72%),
    linear-gradient(180deg,transparent 40%,rgba(244,184,96,.1) 78%,transparent)}
.fx-vl.is-clear .fx-vl__beams,.fx-vl.is-clear .fx-vl__fog,.fx-vl.is-clear .fx-vl__motes,.fx-vl.is-clear .fx-vl__leak{opacity:0}
.fx-vl__motes{position:absolute;inset:0;pointer-events:none;transition:opacity .4s}
.fx-vl__motes i{position:absolute;width:3px;height:3px;border-radius:50%;background:rgba(255,240,206,.9);
  box-shadow:0 0 8px rgba(255,226,160,.9);animation:fx-vl-drift 8s ease-in-out infinite}
.fx-vl__motes i:nth-child(1){left:16%;top:26%;animation-delay:-1s}
.fx-vl__motes i:nth-child(2){left:34%;top:18%;animation-delay:-3s;width:2px;height:2px}
.fx-vl__motes i:nth-child(3){left:48%;top:42%;animation-delay:-5s}
.fx-vl__motes i:nth-child(4){left:62%;top:30%;animation-delay:-2s;width:2px;height:2px}
.fx-vl__motes i:nth-child(5){left:74%;top:56%;animation-delay:-6s}
.fx-vl__motes i:nth-child(6){left:28%;top:64%;animation-delay:-4s}
.fx-vl__motes i:nth-child(7){left:56%;top:72%;animation-delay:-7s;width:2px;height:2px}
.fx-vl__motes i:nth-child(8){left:84%;top:24%;animation-delay:-2.4s}
.fx-vl__bars{position:absolute;inset:0;pointer-events:none}
.fx-vl__bars i{position:absolute;left:0;right:0;height:8%;background:#050407}
.fx-vl__bars i:first-child{top:0;border-bottom:1px solid rgba(245,240,230,.12)}
.fx-vl__bars i:last-child{bottom:0;border-top:1px solid rgba(245,240,230,.12)}
.fx-vl__hud{position:absolute;left:14px;right:14px;top:12px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-vl__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.6);border:1px solid rgba(245,240,230,.2);backdrop-filter:blur(6px)}
.fx-vl__tag i{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0 0 7px #F4B860}
.fx-vl__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
.fx-vl__keys{position:absolute;left:14px;bottom:26px;z-index:4;display:flex;align-items:center;gap:8px}
.fx-vl__key{appearance:none;cursor:pointer;padding:6px 11px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.26);background:rgba(10,9,12,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-vl__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12);transform:translateY(-1px)}
.fx-vl__key[aria-pressed="true"]{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.14)}
.fx-vl__note{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.54)}
@keyframes fx-vl-breathe{0%,100%{opacity:calc(var(--beam,0.6) * .72)}50%{opacity:var(--beam,0.6)}}
@keyframes fx-vl-sweep{0%{transform:rotate(var(--tip,0deg)) translateX(-46%)}100%{transform:rotate(var(--tip,0deg)) translateX(46%)}}
@keyframes fx-vl-drift{0%,100%{transform:translate3d(0,0,0);opacity:.35}50%{transform:translate3d(10px,-16px,0);opacity:.95}}
@container (max-width:460px){
  .fx-vl__note{display:none}
  .fx-vl__keys{bottom:24px}
}
@media (prefers-reduced-motion: reduce){
  .fx-vl__beam,.fx-vl__motes i,.fx-vl.is-sweeping .fx-vl__beams{animation:none}
}
`;

const twHtml = `
<div class="fx-vl relative h-full w-full touch-none overflow-hidden bg-[#0A090C] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="fx-vl__scene absolute inset-0 cursor-crosshair overflow-hidden outline-none" data-scene tabindex="0" role="application" aria-label="Volumetric light sweep — move pointer to tip beams, click Sweep">
    <figure class="fx-vl__plate absolute -inset-[3%] m-0"><img class="block size-full object-cover brightness-[0.72] contrast-[1.08] saturate-[0.92]" src="${IMG}" alt="A river running through an autumn canyon" loading="lazy" decoding="async" /></figure>
    <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(72%_66%_at_40%_34%,transparent_24%,rgba(10,9,12,0.7)_100%),linear-gradient(180deg,rgba(10,9,12,0.46),transparent_30%,transparent_52%,rgba(10,9,12,0.86))]" aria-hidden="true"></span>

    <div class="fx-vl__beams pointer-events-none absolute -inset-[10%] mix-blend-screen" aria-hidden="true">
      <span class="fx-vl__beam absolute -top-[8%] left-[8%] block h-[120%] w-[7%] -skew-x-[18deg] bg-[linear-gradient(180deg,rgba(255,236,196,0.92),rgba(244,184,96,0.38)_48%,transparent_86%)] blur-[7px]"></span>
      <span class="fx-vl__beam absolute -top-[8%] left-[19%] block h-[120%] w-[11%] -skew-x-[16deg] bg-[linear-gradient(180deg,rgba(255,236,196,0.92),rgba(244,184,96,0.38)_48%,transparent_86%)] opacity-80 blur-[7px]"></span>
      <span class="fx-vl__beam absolute -top-[8%] left-[32%] block h-[120%] w-[5%] -skew-x-[21deg] bg-[linear-gradient(180deg,rgba(255,236,196,0.92),rgba(244,184,96,0.38)_48%,transparent_86%)] blur-[7px]"></span>
      <span class="fx-vl__beam absolute -top-[8%] left-[43%] block h-[120%] w-[13%] -skew-x-[15deg] bg-[linear-gradient(180deg,rgba(255,236,196,0.92),rgba(244,184,96,0.38)_48%,transparent_86%)] opacity-70 blur-[7px]"></span>
      <span class="fx-vl__beam absolute -top-[8%] left-[58%] block h-[120%] w-[6%] -skew-x-[19deg] bg-[linear-gradient(180deg,rgba(255,236,196,0.92),rgba(244,184,96,0.38)_48%,transparent_86%)] blur-[7px]"></span>
      <span class="fx-vl__beam absolute -top-[8%] left-[70%] block h-[120%] w-[10%] -skew-x-[17deg] bg-[linear-gradient(180deg,rgba(255,236,196,0.92),rgba(244,184,96,0.38)_48%,transparent_86%)] opacity-80 blur-[7px]"></span>
      <span class="fx-vl__beam absolute -top-[8%] left-[83%] block h-[120%] w-[6%] -skew-x-[20deg] bg-[linear-gradient(180deg,rgba(255,236,196,0.92),rgba(244,184,96,0.38)_48%,transparent_86%)] blur-[7px]"></span>
    </div>

    <span class="fx-vl__leak pointer-events-none absolute aspect-square w-[44%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(255,238,200,0.42),rgba(244,184,96,0.12)_46%,transparent_72%)] mix-blend-screen" aria-hidden="true"></span>
    <span class="fx-vl__fog pointer-events-none absolute inset-0 bg-[radial-gradient(60%_40%_at_40%_62%,rgba(255,220,170,0.16),transparent_72%)] opacity-50 mix-blend-screen" aria-hidden="true"></span>
    <span class="pointer-events-none absolute inset-x-0 top-0 h-[8%] border-b border-white/10 bg-[#050407]" aria-hidden="true"></span>
    <span class="pointer-events-none absolute inset-x-0 bottom-0 h-[8%] border-t border-white/10 bg-[#050407]" aria-hidden="true"></span>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-3 z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.6)] px-2 pb-[3px] pt-1 backdrop-blur-[6px]"><i class="size-[5px] rounded-full bg-[#F4B860] shadow-[0_0_7px_#F4B860]" aria-hidden="true"></i>VOLUMETRIC · 7 SHAFTS</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>BEAM 62% · ANGLE 24°</span>
  </div>

  <div class="absolute bottom-[26px] left-3.5 z-[4] flex items-center gap-2">
    <button class="fx-vl__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-sweep>Sweep beam</button>
    <button class="fx-vl__key cursor-pointer rounded-sm border border-[#F4B860] bg-[rgba(244,184,96,0.14)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em] text-[#F4B860]" type="button" data-fog aria-pressed="true">Atmosphere</button>
    <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/55" data-note>7 SHAFTS · SCREEN BLEND</span>
  </div>
</div>
`;

const twCss = `
.fx-vl__plate{transition:transform_0.9s_cubic-bezier(0.22,1,0.36,1)}
.fx-vl:hover .fx-vl__plate{transform:scale(1.035)}
.fx-vl__beams{transform:rotate(var(--tip,0deg))_translateX(var(--push,0%));transition:transform_0.35s_ease-out}
.fx-vl__beam{opacity:var(--beam,0.6);transform-origin:50%_0;animation:fx-vl-breathe_7s_ease-in-out_infinite}
.fx-vl.is-sweeping .fx-vl__beams{animation:fx-vl-sweep_2.2s_cubic-bezier(0.32,0.72,0.24,1)}
.fx-vl__leak{left:var(--lx,36%);top:var(--ly,26%);opacity:var(--beam,0.6);transition:opacity_0.4s}
.fx-vl.is-clear .fx-vl__beams,.fx-vl.is-clear .fx-vl__fog,.fx-vl.is-clear .fx-vl__leak{opacity:0}
.fx-vl__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-vl__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12);transform:translateY(-1px)}
.fx-vl__key[aria-pressed="true"]{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.14)}
@keyframes fx-vl-breathe{0%,100%{opacity:calc(var(--beam,0.6)*0.72)}50%{opacity:var(--beam,0.6)}}
@keyframes fx-vl-sweep{0%{transform:rotate(var(--tip,0deg))_translateX(-46%)}100%{transform:rotate(var(--tip,0deg))_translateX(46%)}}
@media (prefers-reduced-motion: reduce){.fx-vl__beam,.fx-vl.is-sweeping .fx-vl__beams{animation:none}}
`;

function setup(root) {
  const scene = root.querySelector('[data-scene]');
  const read = root.querySelector('[data-read]');
  const sweepBtn = root.querySelector('[data-sweep]');
  const fogBtn = root.querySelector('[data-fog]');
  const note = root.querySelector('[data-note]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let beam = 0.62;
  let angle = 24;
  let sweepTimer = 0;

  function paint() {
    root.style.setProperty('--beam', beam.toFixed(2));
    root.style.setProperty('--tip', (angle * 0.5 - 6).toFixed(1) + 'deg');
    read.textContent = 'BEAM ' + Math.round(beam * 100) + '% · ANGLE ' + Math.round(angle) + '°';
  }

  function onMove(event) {
    const rect = scene.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    beam = 0.45 + (1 - Math.min(1, Math.abs(nx - 0.5) * 2)) * 0.55;
    angle = Math.round(6 + nx * 38);
    root.style.setProperty('--push', ((nx - 0.5) * 16).toFixed(1) + '%');
    root.style.setProperty('--lx', Math.round(8 + nx * 78) + '%');
    root.style.setProperty('--ly', Math.round(10 + ny * 40) + '%');
    paint();
  }

  function onLeave() {
    beam = 0.62;
    angle = 24;
    root.style.setProperty('--push', '0%');
    paint();
  }

  function onSweep() {
    if (reduce) {
      note.textContent = 'REDUCED MOTION · STATIC BEAMS';
      return;
    }
    root.classList.remove('is-sweeping');
    void root.offsetWidth;
    root.classList.add('is-sweeping');
    note.textContent = 'SWEEP 0 → 100 % · 2.2 S';
    window.clearTimeout(sweepTimer);
    sweepTimer = window.setTimeout(() => {
      root.classList.remove('is-sweeping');
      note.textContent = '7 SHAFTS · SCREEN BLEND';
    }, 2300);
  }

  function onFog() {
    const on = fogBtn.getAttribute('aria-pressed') !== 'true';
    fogBtn.setAttribute('aria-pressed', on ? 'true' : 'false');
    root.classList.toggle('is-clear', !on);
    note.textContent = on ? '7 SHAFTS · SCREEN BLEND' : 'ATMOSPHERE OFF · BARE PLATE';
  }

  function onKey(event) {
    if (event.key === 'ArrowLeft') angle = Math.max(6, angle - 4);
    else if (event.key === 'ArrowRight') angle = Math.min(44, angle + 4);
    else if (event.key === 'Enter' || event.key === ' ') onSweep();
    else return;
    event.preventDefault();
    paint();
  }
  function onClick(event) {
    if (event.target.closest('button')) return;
    onSweep();
  }

  scene.addEventListener('pointermove', onMove);
  scene.addEventListener('pointerleave', onLeave);
  scene.addEventListener('keydown', onKey);
  scene.addEventListener('click', onClick);
  sweepBtn.addEventListener('click', onSweep);
  fogBtn.addEventListener('click', onFog);

  paint();
  return () => {
    window.clearTimeout(sweepTimer);
    scene.removeEventListener('pointermove', onMove);
    scene.removeEventListener('pointerleave', onLeave);
    scene.removeEventListener('keydown', onKey);
    scene.removeEventListener('click', onClick);
    sweepBtn.removeEventListener('click', onSweep);
    fogBtn.removeEventListener('click', onFog);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-vl',
  componentName: 'VolumetricLightSweep'
});

export const mount = component.mount;
export const code = component.code;
export default component;
