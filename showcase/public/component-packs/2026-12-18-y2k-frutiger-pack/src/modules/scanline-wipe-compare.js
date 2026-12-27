import { define } from '../_kit.js';

/* 18 — Split-screen scanline wipe compare
   Two aerial frames on one pane: a wipe with a CRT scanline band and a chrome
   grip that moves the seam, arrows nudge it, and the grade key pushes the
   cassette look onto the shallow half. */

export const meta = {
  slug: 'scanline-wipe-compare',
  name: 'Split-screen scanline wipe',
  group: '3D Photo & Cutout Stages',
  blurb: 'Two aerial frames on one pane with a CRT scanline band for a seam and a chrome grip that moves it. Arrow keys nudge the split; the grade key pushes the cassette look onto the shallow half.',
  hint: 'drag the seam · arrows nudge · grade key'
};

const IMG_A = 'https://images.pexels.com/photos/8278194/pexels-photo-8278194.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1100&amp;h=800&amp;fit=crop&amp;fm=jpg';
const IMG_B = 'https://images.pexels.com/photos/386148/pexels-photo-386148.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1100&amp;h=800&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-sw" data-root>
  <figure class="fx-sw__half fx-sw__half--a">
    <img src="${IMG_A}" alt="Turquoise sea surface from above" loading="lazy" decoding="async" />
    <figcaption><b>SHALLOW</b><i>12 m · 06:40</i></figcaption>
  </figure>
  <figure class="fx-sw__half fx-sw__half--b" data-b>
    <img src="${IMG_B}" alt="Aerial view of a turquoise shoreline" loading="lazy" decoding="async" />
    <figcaption><b>SHORE</b><i>0 m · 06:41</i></figcaption>
  </figure>

  <span class="fx-sw__grade" aria-hidden="true"></span>
  <span class="fx-sw__scan" aria-hidden="true"></span>

  <div class="fx-sw__seam" data-seam role="slider" tabindex="0" aria-label="Wipe position"
    aria-valuemin="0" aria-valuemax="100" aria-valuenow="56" aria-valuetext="56 percent">
    <span class="fx-sw__line" aria-hidden="true"></span>
    <span class="fx-sw__grip" aria-hidden="true"><i>◀</i><i>▶</i></span>
  </div>

  <div class="fx-sw__hud">
    <span class="fx-sw__tag"><i aria-hidden="true"></i>WIPE · 56 %</span>
    <span class="fx-sw__read" data-read>SHALLOW 56 · SHORE 44</span>
  </div>

  <div class="fx-sw__keys">
    <button class="fx-sw__key" type="button" data-grade aria-pressed="false">Grade</button>
    <span class="fx-sw__note" data-note>WIPE THE SEAM TO COMPARE</span>
  </div>

  <p class="fx-sw__hint">DRAG THE SEAM · ARROWS NUDGE 4 % · GRADE PUSHES THE CASSETTE LOOK LEFT</p>
</div>
`;

const css = `
.fx-sw{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#08252E;color:#EAFEFF;font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-sw,.fx-sw *,.fx-sw *::before,.fx-sw *::after{box-sizing:border-box}
.fx-sw__half{position:absolute;inset:0;margin:0;overflow:hidden}
.fx-sw__half img{display:block;width:100%;height:100%;object-fit:cover}
.fx-sw__half--a img{filter:saturate(1.2) contrast(1.04) brightness(.98)}
.fx-sw__half--b{clip-path:inset(0 0 0 56%)}
.fx-sw__half--b img{filter:saturate(.92) contrast(1.02) brightness(1.04)}
.fx-sw__half figcaption{position:absolute;bottom:52px;display:flex;flex-direction:column;gap:1px;
  padding:5px 8px 4px;border-radius:4px;
  background:rgba(4,30,40,.42);border:1px solid rgba(255,255,255,.4);backdrop-filter:blur(6px);
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:#EAFEFF}
.fx-sw__half--a figcaption{left:12px}
.fx-sw__half--b figcaption{right:12px;align-items:flex-end}
.fx-sw__half figcaption b{font-weight:400;font-size:6.5px}
.fx-sw__half figcaption i{font-style:normal;color:rgba(234,254,255,.75)}
.fx-sw.is-graded .fx-sw__half--a img{filter:saturate(1.5) contrast(1.16) hue-rotate(-8deg) brightness(1.02)}
.fx-sw__grade{position:absolute;top:0;bottom:0;left:0;width:56%;pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(0,20,30,.24) 0 1px,rgba(0,20,30,0) 1px 3px),
    linear-gradient(90deg,rgba(123,240,255,.12),rgba(255,180,220,.1));
  mix-blend-mode:overlay;opacity:0;transition:opacity .25s}
.fx-sw.is-graded .fx-sw__grade{opacity:1}
.fx-sw__scan{position:absolute;left:0;top:0;bottom:0;width:56%;pointer-events:none;
  background:repeating-linear-gradient(180deg,rgba(0,16,24,.3) 0 2px,rgba(0,0,0,0) 2px 4px);
  mix-blend-mode:multiply;opacity:.4}
.fx-sw__seam{position:absolute;left:56%;top:0;bottom:0;width:34px;margin-left:-17px;cursor:ew-resize;
  touch-action:none;display:grid;place-items:center;outline:none;z-index:4}
.fx-sw__seam:focus-visible{outline:2px solid #EAFEFF;outline-offset:-2px;border-radius:4px}
.fx-sw__line{position:absolute;top:0;bottom:0;width:2px;
  background:linear-gradient(180deg,rgba(255,255,255,.4),#EAFEFF 22%,#7BF0FF 50%,#EAFEFF 78%,rgba(255,255,255,.4));
  box-shadow:0 0 12px rgba(123,240,255,.85)}
.fx-sw__grip{position:relative;width:34px;height:34px;border-radius:50%;
  display:flex;align-items:center;justify-content:center;gap:3px;
  background:radial-gradient(circle at 34% 28%,#FFFFFF,#D8E9F3 38%,#93AAB8 72%,#5F7C8B 100%);
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 1px 0 rgba(255,255,255,.95) inset,0 6px 14px rgba(0,20,30,.55),0 0 0 4px rgba(255,255,255,.14)}
.fx-sw__grip i{font-style:normal;font-size:6px;color:#0B3F52;text-shadow:0 1px 0 rgba(255,255,255,.8)}
.fx-sw__hud{position:absolute;left:12px;right:12px;top:11px;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;text-transform:uppercase;
  pointer-events:none;z-index:5}
.fx-sw__tag{display:inline-flex;align-items:center;gap:5px;padding:4px 7px 3px;border-radius:999px;
  background:rgba(4,36,48,.44);border:1px solid rgba(255,255,255,.4);color:#EAFEFF;
  box-shadow:0 1px 0 rgba(255,255,255,.3) inset;backdrop-filter:blur(8px)}
.fx-sw__tag i{width:5px;height:5px;border-radius:50%;background:#7BF0FF;box-shadow:0 0 7px #7BF0FF}
.fx-sw__read{margin-left:auto;color:rgba(234,254,255,.92);font-variant-numeric:tabular-nums;
  text-shadow:0 1px 2px rgba(0,20,30,.8)}
.fx-sw__keys{position:absolute;left:12px;right:12px;bottom:26px;display:flex;align-items:center;gap:8px;z-index:5}
.fx-sw__key{appearance:none;cursor:pointer;padding:6px 10px 5px;border-radius:999px;
  border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.18);color:#EAFEFF;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.06em;text-transform:uppercase;
  box-shadow:0 1px 0 rgba(255,255,255,.4) inset;backdrop-filter:blur(6px);transition:background .2s,color .2s}
.fx-sw__key:hover{background:rgba(255,255,255,.3)}
.fx-sw__key:focus-visible{outline:2px solid #EAFEFF;outline-offset:2px}
.fx-sw__key[aria-pressed="true"]{background:linear-gradient(180deg,#CFF8FF,#38BEE6);border-color:#8FE6FF;color:#042A38}
.fx-sw__note{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;
  letter-spacing:.05em;color:rgba(234,254,255,.8);text-shadow:0 1px 2px rgba(0,20,30,.8)}
.fx-sw__hint{position:absolute;left:0;right:0;bottom:6px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:rgba(234,254,255,.72);
  text-shadow:0 1px 2px rgba(0,20,30,.8)}
@container (max-width:430px){
  .fx-sw__note{display:none}
  .fx-sw__hint{display:none}
  .fx-sw__half figcaption{bottom:44px}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#08252E] text-[#EAFEFF] [container-type:inline-size] [isolation:isolate]" data-root>
  <figure class="absolute inset-0 m-0 overflow-hidden">
    <img class="block size-full object-cover saturate-[1.2] contrast-[1.04]" src="${IMG_A}" alt="Turquoise sea surface from above" loading="lazy" decoding="async" />
    <figcaption class="absolute bottom-[52px] left-3 flex flex-col gap-px rounded-[4px] border border-white/40 bg-[rgba(4,30,40,0.42)] px-2 pb-1 pt-[5px] font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-[#EAFEFF] backdrop-blur-[6px]"><b class="text-[6.5px] font-normal">SHALLOW</b><i class="not-italic text-white/75">12 m · 06:40</i></figcaption>
  </figure>
  <figure class="fx-sw__half--b absolute inset-0 m-0 overflow-hidden" data-b>
    <img class="block size-full object-cover saturate-[0.92] brightness-[1.04]" src="${IMG_B}" alt="Aerial view of a turquoise shoreline" loading="lazy" decoding="async" />
    <figcaption class="absolute bottom-[52px] right-3 flex flex-col items-end gap-px rounded-[4px] border border-white/40 bg-[rgba(4,30,40,0.42)] px-2 pb-1 pt-[5px] font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-[#EAFEFF] backdrop-blur-[6px]"><b class="text-[6.5px] font-normal">SHORE</b><i class="not-italic text-white/75">0 m · 06:41</i></figcaption>
  </figure>

  <span class="fx-sw__grade pointer-events-none absolute inset-y-0 left-0 w-[56%] [mix-blend-mode:overlay] opacity-0 transition-opacity" aria-hidden="true"></span>
  <span class="fx-sw__scan pointer-events-none absolute inset-y-0 left-0 w-[56%] [mix-blend-mode:multiply] opacity-40" aria-hidden="true"></span>

  <div class="fx-sw__seam absolute inset-y-0 left-[56%] z-[4] -ml-[17px] grid w-[34px] cursor-ew-resize touch-none place-items-center outline-none" data-seam role="slider" tabindex="0" aria-label="Wipe position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="56" aria-valuetext="56 percent">
    <span class="fx-sw__line absolute inset-y-0 w-0.5" aria-hidden="true"></span>
    <span class="fx-sw__grip relative flex size-[34px] items-center justify-center gap-[3px] rounded-full border border-white/95" aria-hidden="true"><i class="text-[6px] not-italic text-[#0B3F52] [text-shadow:0_1px_0_rgba(255,255,255,0.8)]">◀</i><i class="text-[6px] not-italic text-[#0B3F52] [text-shadow:0_1px_0_rgba(255,255,255,0.8)]">▶</i></span>
  </div>

  <div class="pointer-events-none absolute inset-x-3 top-[11px] z-[5] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em]">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[rgba(4,36,48,0.44)] px-1.5 pb-[3px] pt-1 shadow-[0_1px_0_rgba(255,255,255,0.3)_inset] backdrop-blur-[8px]"><i class="size-[5px] rounded-full bg-[#7BF0FF] shadow-[0_0_7px_#7BF0FF]" aria-hidden="true"></i>WIPE · 56 %</span>
    <span class="ml-auto tabular-nums text-white/90 [text-shadow:0_1px_2px_rgba(0,20,30,0.8)]" data-read>SHALLOW 56 · SHORE 44</span>
  </div>

  <div class="absolute inset-x-3 bottom-[26px] z-[5] flex items-center gap-2">
    <button class="fx-sw__key cursor-pointer rounded-full border border-white/55 bg-white/20 px-2.5 pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em] backdrop-blur-[6px]" type="button" data-grade aria-pressed="false">Grade</button>
    <span class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-white/80 [text-shadow:0_1px_2px_rgba(0,20,30,0.8)]" data-note>WIPE THE SEAM TO COMPARE</span>
  </div>

  <p class="absolute inset-x-0 bottom-1.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-white/70 [text-shadow:0_1px_2px_rgba(0,20,30,0.8)]">DRAG THE SEAM · ARROWS NUDGE 4 % · GRADE PUSHES THE CASSETTE LOOK LEFT</p>
</div>
`;

const twCss = `
.fx-sw__half--b{clip-path:inset(0_0_0_56%)}
.fx-sw.is-graded .fx-sw__half--b{clip-path:inset(0_0_0_56%)}
.fx-sw.is-graded img{filter:saturate(1.5)_contrast(1.16)_hue-rotate(-8deg)_brightness(1.02)}
.fx-sw__grade{background:repeating-linear-gradient(180deg,rgba(0,20,30,0.24)_0_1px,rgba(0,20,30,0)_1px_3px),linear-gradient(90deg,rgba(123,240,255,0.12),rgba(255,180,220,0.1));transition:opacity_0.25s}
.fx-sw.is-graded .fx-sw__grade{opacity:1}
.fx-sw__scan{background:repeating-linear-gradient(180deg,rgba(0,16,24,0.3)_0_2px,rgba(0,0,0,0)_2px_4px)}
.fx-sw__seam:focus-visible{outline:2px_solid_#EAFEFF;outline-offset:-2px;border-radius:4px}
.fx-sw__line{background:linear-gradient(180deg,rgba(255,255,255,0.4),#EAFEFF_22%,#7BF0FF_50%,#EAFEFF_78%,rgba(255,255,255,0.4));box-shadow:0_0_12px_rgba(123,240,255,0.85)}
.fx-sw__grip{background:radial-gradient(circle_at_34%_28%,#FFFFFF,#D8E9F3_38%,#93AAB8_72%,#5F7C8B_100%);box-shadow:0_1px_0_rgba(255,255,255,0.95)_inset,0_6px_14px_rgba(0,20,30,0.55),0_0_0_4px_rgba(255,255,255,0.14)}
.fx-sw__key{appearance:none;color:#EAFEFF;box-shadow:0_1px_0_rgba(255,255,255,0.4)_inset;transition:background_0.2s,color_0.2s}
.fx-sw__key:hover{background:rgba(255,255,255,0.3)}
.fx-sw__key:focus-visible{outline:2px_solid_#EAFEFF;outline-offset:2px}
.fx-sw__key[aria-pressed="true"]{background:linear-gradient(180deg,#CFF8FF,#38BEE6);border-color:#8FE6FF;color:#042A38}
@container (max-width:430px){
  .fx-sw__half--b figcaption{clip-path:none}
}
`;

function setup(root) {
  const seam = root.querySelector('[data-seam]');
  const halfB = root.querySelector('[data-b]');
  const gradeEl = root.querySelector('.fx-sw__grade');
  const scanEl = root.querySelector('.fx-sw__scan');
  const read = root.querySelector('[data-read]');
  const tag = root.querySelector('.fx-sw__tag');
  const gradeKey = root.querySelector('[data-grade]');
  const note = root.querySelector('[data-note]');

  let pos = 56;
  let dragging = false;

  function paint() {
    const p = Math.max(0, Math.min(100, pos));
    halfB.style.clipPath = 'inset(0 0 0 ' + p.toFixed(2) + '%)';
    gradeEl.style.width = p.toFixed(2) + '%';
    scanEl.style.width = p.toFixed(2) + '%';
    seam.style.left = p.toFixed(2) + '%';
    seam.setAttribute('aria-valuenow', String(Math.round(p)));
    seam.setAttribute('aria-valuetext', Math.round(p) + ' percent');
    read.textContent = 'SHALLOW ' + Math.round(p) + ' · SHORE ' + Math.round(100 - p);
    if (tag) tag.lastChild.textContent = 'WIPE · ' + Math.round(p) + ' %';
  }

  function fromClientX(clientX) {
    const rect = root.getBoundingClientRect();
    pos = ((clientX - rect.left) / Math.max(1, rect.width)) * 100;
    paint();
  }

  seam.addEventListener('pointerdown', (event) => {
    dragging = true;
    fromClientX(event.clientX);
    if (seam.setPointerCapture) {
      try { seam.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    }
  });

  seam.addEventListener('pointermove', (event) => {
    if (dragging) fromClientX(event.clientX);
  });

  const end = () => { dragging = false; };
  seam.addEventListener('pointerup', end);
  seam.addEventListener('pointercancel', end);

  root.addEventListener('pointerdown', (event) => {
    if (event.target.closest('[data-seam]') || event.target.closest('button')) return;
    fromClientX(event.clientX);
  });

  seam.addEventListener('keydown', (event) => {
    let next = pos;
    if (event.key === 'ArrowLeft') next = pos - 4;
    else if (event.key === 'ArrowRight') next = pos + 4;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = 100;
    else return;
    event.preventDefault();
    pos = Math.max(0, Math.min(100, next));
    paint();
  });

  gradeKey.addEventListener('click', () => {
    const on = gradeKey.getAttribute('aria-pressed') !== 'true';
    gradeKey.setAttribute('aria-pressed', on ? 'true' : 'false');
    root.classList.toggle('is-graded', on);
    if (note) note.textContent = on ? 'CASSETTE GRADE ON THE LEFT' : 'WIPE THE SEAM TO COMPARE';
  });

  paint();
  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sw',
  componentName: 'ScanlineWipeCompare'
});

export const mount = component.mount;
export const code = component.code;
export default component;
