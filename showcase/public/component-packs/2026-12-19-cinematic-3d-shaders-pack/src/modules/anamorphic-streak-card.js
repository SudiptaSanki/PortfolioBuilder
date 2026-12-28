import { define } from '../_kit.js';

/* 06 — Anamorphic streak card
   A night plate in a tilting card with an anamorphic blue streak that
   sits on the pointer and blooms with distance from centre. Click the
   plate to kill or restore the flare; arrows move the hot spot. */

export const meta = {
  slug: 'anamorphic-streak-card',
  name: 'Anamorphic streak card',
  group: '4-Plane Depth & Cutout Stages',
  blurb: 'A night harbour plate in a tilting cinema card. A horizontal anamorphic blue streak rides the pointer with a hot-flare core and oval bokeh; click the plate toggles the flare and arrows move the hot spot.',
  hint: 'move pointer · click plate toggles flare'
};

const IMG = 'https://images.pexels.com/photos/11117071/pexels-photo-11117071.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1000&amp;h=700&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-as" data-root>
  <div class="fx-as__scene" data-scene tabindex="0" role="application" aria-label="Anamorphic streak card — move pointer to tilt, click to toggle flare, arrow keys move the hot spot">
    <div class="fx-as__card" data-card>
      <figure class="fx-as__plate">
        <img src="${IMG}" alt="The Hong Kong skyline across the harbour at dusk" loading="lazy" decoding="async" />
        <span class="fx-as__haze" aria-hidden="true"></span>
      </figure>

      <span class="fx-as__streak" data-streak aria-hidden="true"><i class="fx-as__core"></i></span>
      <span class="fx-as__bokeh" aria-hidden="true"><i></i><i></i><i></i><i></i></span>
      <span class="fx-as__sheen" aria-hidden="true"></span>

      <div class="fx-as__slate">
        <span class="fx-as__badge">40MM · T2.0</span>
        <b>HARBOR / 19:18</b>
        <i data-flare>FLARE ON · 2.0× SQUEEZE</i>
      </div>
    </div>
  </div>

  <div class="fx-as__hud">
    <span class="fx-as__tag"><i aria-hidden="true"></i>ANAMORPHIC · STREAK</span>
    <span class="fx-as__read" data-read>FLARE 62% · X 50 · Y 46</span>
  </div>

  <div class="fx-as__keys">
    <button class="fx-as__key" type="button" data-toggle aria-pressed="true">Flare</button>
    <button class="fx-as__key" type="button" data-squeeze>Squeeze 2.0×</button>
    <span class="fx-as__note" data-note>CLICK PLATE TO TOGGLE</span>
  </div>
</div>
`;

const css = `
.fx-as{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(70% 60% at 50% 44%,#1A1319,#0A090C 76%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-as,.fx-as *,.fx-as *::before,.fx-as *::after{box-sizing:border-box}
.fx-as [data-root]{position:absolute;inset:0}
.fx-as__scene{position:absolute;inset:0;display:grid;place-items:center;perspective:1100px;cursor:pointer;outline:none;touch-action:none}
.fx-as__scene:focus-visible .fx-as__card{box-shadow:0 0 0 2px #6FE3F2,0 30px 60px rgba(0,0,0,.6)}
.fx-as__card{position:relative;width:74%;aspect-ratio:16/10;border-radius:6px;overflow:hidden;
  transform-style:preserve-3d;will-change:transform;
  border:1px solid rgba(245,240,230,.18);
  box-shadow:0 28px 56px rgba(0,0,0,.66),inset 0 1px 0 rgba(245,240,230,.12);
  transition:box-shadow .35s,border-color .3s}
.fx-as:hover .fx-as__card{border-color:rgba(111,227,242,.55);box-shadow:0 36px 68px rgba(0,0,0,.72),0 0 34px rgba(111,227,242,.22),inset 0 1px 0 rgba(245,240,230,.16)}
.fx-as__card::after{content:"";position:absolute;inset:0;border-radius:6px;pointer-events:none;
  box-shadow:inset 0 0 0 1px rgba(10,9,12,.5),inset 0 0 50px rgba(10,9,12,.5)}
.fx-as__plate{position:absolute;inset:0;margin:0}
.fx-as__plate img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(1.14) contrast(1.08) brightness(.82);
  transition:transform .8s cubic-bezier(.22,1,.36,1)}
.fx-as:hover .fx-as__plate img{transform:scale(1.04)}
.fx-as__haze{position:absolute;inset:0;background:radial-gradient(64% 70% at 50% 44%,transparent 30%,rgba(10,9,12,.66) 100%),
  linear-gradient(180deg,rgba(10,9,12,.34),transparent 30%,transparent 58%,rgba(10,9,12,.82))}
.fx-as__streak{position:absolute;left:50%;top:46%;width:120%;height:2px;margin:-1px 0 0 -60%;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(111,227,242,.2) 12%,rgba(140,225,255,.95) 42%,#EAF9FF 50%,rgba(140,225,255,.95) 58%,rgba(111,227,242,.2) 88%,transparent);
  box-shadow:0 0 16px 2px rgba(111,227,242,.7),0 0 46px 8px rgba(80,180,255,.42);
  transform-origin:50% 50%;transition:opacity .35s,height .3s;mix-blend-mode:screen;opacity:1}
.fx-as__streak::before{content:"";position:absolute;left:12%;right:12%;top:50%;height:18px;margin-top:-9px;
  background:linear-gradient(90deg,transparent,rgba(111,227,242,.5),rgba(200,240,255,.75),rgba(111,227,242,.5),transparent);
  filter:blur(9px);border-radius:50%}
.fx-as__core{position:absolute;left:50%;top:50%;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;
  background:radial-gradient(closest-side,#fff,#BFEFFF 40%,rgba(111,227,242,0) 76%);
  box-shadow:0 0 24px 8px rgba(160,232,255,.8);filter:blur(1px)}
.fx-as.is-off .fx-as__streak{opacity:0}
.fx-as.is-off .fx-as__bokeh{opacity:0}
.fx-as__bokeh{position:absolute;inset:0;pointer-events:none;transition:opacity .35s}
.fx-as__bokeh i{position:absolute;border-radius:50%;background:radial-gradient(closest-side,rgba(140,225,255,.5),rgba(111,227,242,.08) 60%,transparent 72%);
  filter:blur(1px);animation:fx-as-float 7s ease-in-out infinite}
.fx-as__bokeh i:nth-child(1){left:24%;top:28%;width:46px;height:26px;animation-delay:-1s}
.fx-as__bokeh i:nth-child(2){left:68%;top:22%;width:30px;height:18px;animation-delay:-3s}
.fx-as__bokeh i:nth-child(3){left:72%;top:62%;width:52px;height:28px;animation-delay:-5s}
.fx-as__bokeh i:nth-child(4){left:30%;top:66%;width:28px;height:16px;animation-delay:-2s}
.fx-as__sheen{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;
  background:linear-gradient(118deg,rgba(255,255,255,.16),transparent 26%,transparent 72%,rgba(111,227,242,.14))}
.fx-as__slate{position:absolute;left:12px;right:12px;bottom:11px;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-as__badge{padding:3px 5px 2px;border-radius:2px;background:rgba(10,9,12,.62);border:1px solid rgba(111,227,242,.42);color:#6FE3F2}
.fx-as__slate b{font-weight:400;color:#F5F0E6}
.fx-as__slate i{margin-left:auto;font-style:normal;color:#F4B860}
.fx-as__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-as__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2)}
.fx-as__tag i{width:5px;height:5px;border-radius:50%;background:#6FE3F2;box-shadow:0 0 7px #6FE3F2}
.fx-as__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
.fx-as__keys{position:absolute;left:0;right:0;bottom:12px;z-index:4;display:flex;align-items:center;justify-content:center;gap:8px}
.fx-as__key{appearance:none;cursor:pointer;padding:6px 11px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.24);background:rgba(10,9,12,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-as__key:hover{border-color:#F4B860;color:#F4B860;transform:translateY(-1px)}
.fx-as__key[aria-pressed="true"]{border-color:#F4B860;background:rgba(244,184,96,.16);color:#F4B860}
.fx-as__note{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.5)}
@keyframes fx-as-float{0%,100%{transform:translate3d(0,0,0);opacity:.55}50%{transform:translate3d(8px,-8px,0);opacity:1}}
@container (max-width:460px){
  .fx-as__card{width:84%}
  .fx-as__note{display:none}
  .fx-as__slate i{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-as__bokeh i{animation:none}
  .fx-as__plate img{transition:none}
}
`;

const twHtml = `
<div class="fx-as relative h-full w-full overflow-hidden bg-[radial-gradient(70%_60%_at_50%_44%,#1A1319,#0A090C_76%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="fx-as__scene absolute inset-0 grid cursor-pointer touch-none place-items-center outline-none [perspective:1100px]" data-scene tabindex="0" role="application" aria-label="Anamorphic streak card — move pointer to tilt, click to toggle flare, arrow keys move the hot spot">
    <div class="fx-as__card relative aspect-[16/10] w-[74%] overflow-hidden rounded-md border border-white/20 shadow-[0_28px_56px_rgba(0,0,0,0.66),inset_0_1px_0_rgba(245,240,230,0.12)] [transform-style:preserve-3d]" data-card>
      <figure class="absolute inset-0 m-0">
        <img class="block size-full object-cover brightness-[0.82] contrast-[1.08] saturate-[1.14]" src="${IMG}" alt="The Hong Kong skyline across the harbour at dusk" loading="lazy" decoding="async" />
        <span class="absolute inset-0 bg-[radial-gradient(64%_70%_at_50%_44%,transparent_30%,rgba(10,9,12,0.66)_100%),linear-gradient(180deg,rgba(10,9,12,0.34),transparent_30%,transparent_58%,rgba(10,9,12,0.82))]"></span>
      </figure>

      <span class="fx-as__streak pointer-events-none absolute left-1/2 top-[46%] -ml-[60%] -mt-px h-0.5 w-[120%] mix-blend-screen" data-streak aria-hidden="true"><i class="fx-as__core absolute left-1/2 top-1/2 -ml-[11px] -mt-[11px] size-[22px] rounded-full bg-[radial-gradient(closest-side,#fff,#BFEFFF_40%,transparent_76%)] blur-[1px]"></i></span>
      <span class="fx-as__bokeh pointer-events-none absolute inset-0" aria-hidden="true"><i class="absolute left-[24%] top-[28%] h-[26px] w-[46px] rounded-full bg-[radial-gradient(closest-side,rgba(140,225,255,0.5),transparent_72%)] blur-[1px]"></i><i class="absolute left-[68%] top-[22%] h-[18px] w-[30px] rounded-full bg-[radial-gradient(closest-side,rgba(140,225,255,0.5),transparent_72%)] blur-[1px]"></i><i class="absolute left-[72%] top-[62%] h-[28px] w-[52px] rounded-full bg-[radial-gradient(closest-side,rgba(140,225,255,0.5),transparent_72%)] blur-[1px]"></i><i class="absolute left-[30%] top-[66%] h-4 w-7 rounded-full bg-[radial-gradient(closest-side,rgba(140,225,255,0.5),transparent_72%)] blur-[1px]"></i></span>
      <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(118deg,rgba(255,255,255,0.16),transparent_26%,transparent_72%,rgba(111,227,242,0.14))] mix-blend-screen" aria-hidden="true"></span>

      <div class="pointer-events-none absolute inset-x-3 bottom-[11px] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.08em]">
        <span class="rounded-sm border border-[rgba(111,227,242,0.42)] bg-[rgba(10,9,12,0.62)] px-1.5 pb-0.5 pt-[3px] text-[#6FE3F2]">40MM · T2.0</span>
        <b class="font-normal">HARBOR / 19:18</b>
        <i class="ml-auto not-italic text-[#F4B860]" data-flare>FLARE ON · 2.0× SQUEEZE</i>
      </div>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#6FE3F2] shadow-[0_0_7px_#6FE3F2]" aria-hidden="true"></i>ANAMORPHIC · STREAK</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>FLARE 62% · X 50 · Y 46</span>
  </div>

  <div class="absolute inset-x-0 bottom-3 z-[4] flex items-center justify-center gap-2">
    <button class="fx-as__key cursor-pointer rounded-sm border border-[rgba(244,184,96,0.6)] bg-[rgba(244,184,96,0.16)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em] text-[#F4B860]" type="button" data-toggle aria-pressed="true">Flare</button>
    <button class="fx-as__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-squeeze>Squeeze 2.0×</button>
    <span class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50" data-note>CLICK PLATE TO TOGGLE</span>
  </div>
</div>
`;

const twCss = `
.fx-as__card{will-change:transform;transition:box-shadow_0.35s,border-color_0.3s}
.fx-as__card::after{content:"";position:absolute;inset:0;border-radius:6px;pointer-events:none;box-shadow:inset_0_0_0_1px_rgba(10,9,12,0.5),inset_0_0_50px_rgba(10,9,12,0.5)}
.fx-as:hover .fx-as__card{border-color:rgba(111,227,242,0.55);box-shadow:0_36px_68px_rgba(0,0,0,0.72),0_0_34px_rgba(111,227,242,0.22)}
.fx-as__plate img{transition:transform_0.8s_cubic-bezier(0.22,1,0.36,1)}
.fx-as:hover .fx-as__plate img{transform:scale(1.04)}
.fx-as__streak{background:linear-gradient(90deg,transparent,rgba(111,227,242,0.2)_12%,rgba(140,225,255,0.95)_42%,#EAF9FF_50%,rgba(140,225,255,0.95)_58%,rgba(111,227,242,0.2)_88%,transparent);box-shadow:0_0_16px_2px_rgba(111,227,242,0.7),0_0_46px_8px_rgba(80,180,255,0.42);transform-origin:50%_50%;transition:opacity_0.35s;opacity:1}
.fx-as.is-off .fx-as__streak,.fx-as.is-off .fx-as__bokeh{opacity:0}
.fx-as__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-as__key:hover{border-color:#F4B860;color:#F4B860;transform:translateY(-1px)}
.fx-as__key[aria-pressed="true"]{border-color:#F4B860;background:rgba(244,184,96,0.16);color:#F4B860}
@media (prefers-reduced-motion: reduce){.fx-as__plate img{transition:none}}
`;

function setup(root) {
  const scene = root.querySelector('[data-scene]');
  const card = root.querySelector('[data-card]');
  const streak = root.querySelector('[data-streak]');
  const read = root.querySelector('[data-read]');
  const flare = root.querySelector('[data-flare]');
  const toggle = root.querySelector('[data-toggle]');
  const squeeze = root.querySelector('[data-squeeze]');
  const note = root.querySelector('[data-note]');
  let x = 50;
  let y = 46;
  let rx = 0;
  let ry = 0;
  let on = true;
  let sq = 2.0;
  let raf = 0;
  let pending = null;

  function paint() {
    raf = 0;
    if (pending) { rx = pending.rx; ry = pending.ry; pending = null; }
    card.style.transform = 'rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg)';
    streak.style.left = x + '%';
    streak.style.top = y + '%';
    streak.style.transform = 'scaleX(' + (0.5 + sq * 0.25 + Math.abs(x - 50) / 140) + ')';
    const dist = Math.min(1, Math.hypot((x - 50) / 50, (y - 50) / 50));
    const power = Math.round(62 + dist * 38);
    read.textContent = 'FLARE ' + (on ? power : 0) + '% · X ' + Math.round(x) + ' · Y ' + Math.round(y);
  }

  function schedule() { if (!raf) raf = window.requestAnimationFrame(paint); }

  function onMove(event) {
    const rect = scene.getBoundingClientRect();
    const nx = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const ny = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    x = Math.round(8 + nx * 84);
    y = Math.round(12 + ny * 76);
    pending = { rx: (0.5 - ny) * 14, ry: (nx - 0.5) * 18 };
    schedule();
  }

  function onLeave() {
    pending = { rx: 0, ry: 0 };
    schedule();
  }

  function setFlare(next) {
    on = next;
    root.classList.toggle('is-off', !on);
    toggle.setAttribute('aria-pressed', on ? 'true' : 'false');
    flare.textContent = on ? 'FLARE ON · ' + sq.toFixed(1) + '× SQUEEZE' : 'FLARE OFF · CLEAN PLATE';
    note.textContent = on ? 'CLICK PLATE TO TOGGLE' : 'CLICK PLATE TO RESTORE';
    schedule();
  }

  function onToggle() { setFlare(!on); }
  function onSqueeze() {
    sq = sq > 1.5 ? 1.3 : 2.0;
    squeeze.textContent = 'Squeeze ' + sq.toFixed(1) + '×';
    if (on) flare.textContent = 'FLARE ON · ' + sq.toFixed(1) + '× SQUEEZE';
    schedule();
  }

  function onCardClick(event) {
    if (event.target.closest('button')) return;
    onToggle();
  }

  function onKey(event) {
    if (event.key === 'ArrowLeft') x = Math.max(8, x - 4);
    else if (event.key === 'ArrowRight') x = Math.min(92, x + 4);
    else if (event.key === 'ArrowUp') y = Math.max(12, y - 4);
    else if (event.key === 'ArrowDown') y = Math.min(88, y + 4);
    else if (event.key === 'Enter' || event.key === ' ') onToggle();
    else return;
    event.preventDefault();
    schedule();
  }

  scene.addEventListener('pointermove', onMove);
  scene.addEventListener('pointerleave', onLeave);
  scene.addEventListener('click', onCardClick);
  scene.addEventListener('keydown', onKey);
  toggle.addEventListener('click', onToggle);
  squeeze.addEventListener('click', onSqueeze);

  paint();
  return () => {
    window.cancelAnimationFrame(raf);
    scene.removeEventListener('pointermove', onMove);
    scene.removeEventListener('pointerleave', onLeave);
    scene.removeEventListener('click', onCardClick);
    scene.removeEventListener('keydown', onKey);
    toggle.removeEventListener('click', onToggle);
    squeeze.removeEventListener('click', onSqueeze);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-as',
  componentName: 'AnamorphicStreakCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
