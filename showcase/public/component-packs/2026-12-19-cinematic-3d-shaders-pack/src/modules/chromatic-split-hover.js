import { define } from '../_kit.js';

/* 09 — Chromatic split hover
   Three copies of one frame — red, green and blue — multiplied onto
   channel grounds and screened back together, so they rebuild the true
   photograph at rest and tear into real RGB chromatic aberration on
   hover or focus. Move the pointer to aim the split; Enter locks it. */

export const meta = {
  slug: 'chromatic-split-hover',
  name: 'Chromatic split hover',
  group: 'Voronoi & Shader Transitions',
  blurb: 'One frame split into true red, green and blue channels and screened back together. At rest it is a clean photograph; hover or focus tears the channels apart by pointer distance, with the headline dispersing on the same offset.',
  hint: 'hover or focus to split · arrows aim · Enter locks'
};

const IMG = 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1000&amp;h=760&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-cs" data-root>
  <div class="fx-cs__scene" data-scene tabindex="0" role="button" aria-pressed="false" aria-label="Chromatic split plate — hover or press Enter to split channels">
    <div class="fx-cs__frame">
      <div class="fx-cs__stack" aria-hidden="true">
        <span class="fx-cs__ch fx-cs__ch--r" data-ch="r"><img src="${IMG}" alt="" loading="lazy" decoding="async" /></span>
        <span class="fx-cs__ch fx-cs__ch--g" data-ch="g"><img src="${IMG}" alt="" loading="lazy" decoding="async" /></span>
        <span class="fx-cs__ch fx-cs__ch--b" data-ch="b"><img src="${IMG}" alt="" loading="lazy" decoding="async" /></span>
      </div>
      <span class="fx-cs__scan" aria-hidden="true"></span>
      <span class="fx-cs__corner fx-cs__corner--tl" aria-hidden="true"></span>
      <span class="fx-cs__corner fx-cs__corner--tr" aria-hidden="true"></span>
      <span class="fx-cs__corner fx-cs__corner--bl" aria-hidden="true"></span>
      <span class="fx-cs__corner fx-cs__corner--br" aria-hidden="true"></span>

      <div class="fx-cs__word" aria-hidden="true">
        <b data-word="r">DISPERSE</b>
        <b data-word="g">DISPERSE</b>
        <b data-word="b">DISPERSE</b>
      </div>
    </div>
  </div>

  <div class="fx-cs__hud">
    <span class="fx-cs__tag"><i aria-hidden="true"></i>RGB CHANNEL SPLIT</span>
    <span class="fx-cs__read" data-read>SPLIT 0.0 px · REST</span>
  </div>

  <p class="fx-cs__hint">HOVER OR FOCUS TO SPLIT · MOVE TO AIM · ENTER LOCKS · ARROWS SHIFT 3 px</p>
</div>
`;

const css = `
.fx-cs{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(66% 60% at 50% 48%,#15121A,#0A090C 78%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-cs,.fx-cs *,.fx-cs *::before,.fx-cs *::after{box-sizing:border-box}
.fx-cs [data-root]{position:absolute;inset:0}
.fx-cs__scene{position:absolute;inset:0;display:grid;place-items:center;cursor:pointer;outline:none;touch-action:none}
.fx-cs__scene:focus-visible .fx-cs__frame{box-shadow:0 0 0 2px #6FE3F2,0 26px 54px rgba(0,0,0,.6)}
.fx-cs__frame{position:relative;width:72%;aspect-ratio:16/10;border-radius:4px;overflow:hidden;background:#000;
  border:1px solid rgba(245,240,230,.18);box-shadow:0 26px 54px rgba(0,0,0,.6);
  transition:border-color .3s,box-shadow .35s,transform .5s cubic-bezier(.22,1,.36,1)}
.fx-cs__stack{position:absolute;inset:0;background:#000}
.fx-cs__ch{position:absolute;inset:0;display:block;overflow:hidden;mix-blend-mode:screen;will-change:transform;
  transition:transform .55s cubic-bezier(.22,1,.36,1)}
.fx-cs__ch img{display:block;width:100%;height:100%;object-fit:cover;mix-blend-mode:multiply;
  filter:contrast(1.04) saturate(1.06);transform:scale(1.06)}
.fx-cs__ch--r{background:#F00}
.fx-cs__ch--g{background:#0F0}
.fx-cs__ch--b{background:#00F}
.fx-cs__scene:hover .fx-cs__frame,.fx-cs__scene:focus-visible .fx-cs__frame{border-color:rgba(111,227,242,.55);transform:scale(1.015)}
.fx-cs__scene:hover .fx-cs__ch,.fx-cs__scene:focus-visible .fx-cs__ch{transition:transform .12s linear}
.fx-cs.is-locked .fx-cs__frame{border-color:#F4B860}
.fx-cs__scan{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(80% 74% at 50% 48%,transparent 44%,rgba(10,9,12,.6) 100%),
    repeating-linear-gradient(0deg,rgba(10,9,12,.12) 0 1px,transparent 1px 3px)}
.fx-cs__corner{position:absolute;width:14px;height:14px;border:1px solid rgba(245,240,230,.75);opacity:.55;
  transition:opacity .3s,border-color .3s,transform .3s}
.fx-cs__corner--tl{left:8px;top:8px;border-right:0;border-bottom:0}
.fx-cs__corner--tr{right:8px;top:8px;border-left:0;border-bottom:0}
.fx-cs__corner--bl{left:8px;bottom:8px;border-right:0;border-top:0}
.fx-cs__corner--br{right:8px;bottom:8px;border-left:0;border-top:0}
.fx-cs__scene:hover .fx-cs__corner,.fx-cs__scene:focus-visible .fx-cs__corner{opacity:1;border-color:#F4B860}
.fx-cs__word{position:absolute;left:0;right:0;bottom:10px;text-align:center;pointer-events:none;line-height:.9}
.fx-cs__word b{position:absolute;left:0;right:0;bottom:0;font-size:clamp(26px,6.6cqw,54px);font-weight:700;letter-spacing:-.04em;
  mix-blend-mode:screen;will-change:transform;transition:transform .55s cubic-bezier(.22,1,.36,1)}
.fx-cs__word b[data-word="r"]{color:#F00}
.fx-cs__word b[data-word="g"]{color:#0F0}
.fx-cs__word b[data-word="b"]{color:#00F}
.fx-cs__scene:hover .fx-cs__word b,.fx-cs__scene:focus-visible .fx-cs__word b{transition:transform .12s linear}
.fx-cs__word::after{content:"DISPERSE";visibility:hidden;font-size:clamp(26px,6.6cqw,54px);font-weight:700;letter-spacing:-.04em}
.fx-cs__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-cs__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.6);border:1px solid rgba(245,240,230,.2)}
.fx-cs__tag i{width:5px;height:5px;border-radius:50%;background:#FB7185;box-shadow:0 0 7px #FB7185}
.fx-cs__read{margin-left:auto;color:#6FE3F2;font-variant-numeric:tabular-nums}
.fx-cs.is-locked .fx-cs__read{color:#F4B860}
.fx-cs__hint{position:absolute;left:0;right:0;bottom:10px;margin:0;text-align:center;z-index:4;pointer-events:none;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.5)}
@container (max-width:460px){
  .fx-cs__frame{width:82%}
  .fx-cs__hint{display:none}
  .fx-cs__word{bottom:6px}
}
@media (prefers-reduced-motion: reduce){
  .fx-cs__ch,.fx-cs__word b{transition:none}
}
`;

const twHtml = `
<div class="fx-cs relative h-full w-full overflow-hidden bg-[radial-gradient(66%_60%_at_50%_48%,#15121A,#0A090C_78%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="fx-cs__scene absolute inset-0 grid cursor-pointer touch-none place-items-center outline-none" data-scene tabindex="0" role="button" aria-pressed="false" aria-label="Chromatic split plate — hover or press Enter to split channels">
    <div class="fx-cs__frame relative aspect-[16/10] w-[72%] overflow-hidden rounded border border-white/20 bg-black shadow-[0_26px_54px_rgba(0,0,0,0.6)]">
      <div class="absolute inset-0 bg-black" aria-hidden="true">
        <span class="fx-cs__ch fx-cs__ch--r absolute inset-0 block overflow-hidden bg-[#F00] mix-blend-screen" data-ch="r"><img class="block size-full scale-[1.06] object-cover contrast-[1.04] saturate-[1.06] mix-blend-multiply" src="${IMG}" alt="" loading="lazy" decoding="async" /></span>
        <span class="fx-cs__ch fx-cs__ch--g absolute inset-0 block overflow-hidden bg-[#0F0] mix-blend-screen" data-ch="g"><img class="block size-full scale-[1.06] object-cover contrast-[1.04] saturate-[1.06] mix-blend-multiply" src="${IMG}" alt="" loading="lazy" decoding="async" /></span>
        <span class="fx-cs__ch fx-cs__ch--b absolute inset-0 block overflow-hidden bg-[#00F] mix-blend-screen" data-ch="b"><img class="block size-full scale-[1.06] object-cover contrast-[1.04] saturate-[1.06] mix-blend-multiply" src="${IMG}" alt="" loading="lazy" decoding="async" /></span>
      </div>
      <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(80%_74%_at_50%_48%,transparent_44%,rgba(10,9,12,0.6)_100%)]" aria-hidden="true"></span>
      <span class="fx-cs__corner pointer-events-none absolute left-2 top-2 size-3.5 border-l border-t border-white/75 opacity-55" aria-hidden="true"></span>
      <span class="fx-cs__corner pointer-events-none absolute right-2 top-2 size-3.5 border-r border-t border-white/75 opacity-55" aria-hidden="true"></span>
      <span class="fx-cs__corner pointer-events-none absolute bottom-2 left-2 size-3.5 border-b border-l border-white/75 opacity-55" aria-hidden="true"></span>
      <span class="fx-cs__corner pointer-events-none absolute bottom-2 right-2 size-3.5 border-b border-r border-white/75 opacity-55" aria-hidden="true"></span>

      <div class="fx-cs__word pointer-events-none absolute inset-x-0 bottom-2.5 text-center leading-[0.9]" aria-hidden="true">
        <b class="fx-cs__w absolute inset-x-0 bottom-0 text-[clamp(26px,6.6cqw,54px)] font-bold tracking-[-0.04em] text-[#F00] mix-blend-screen" data-word="r">DISPERSE</b>
        <b class="fx-cs__w absolute inset-x-0 bottom-0 text-[clamp(26px,6.6cqw,54px)] font-bold tracking-[-0.04em] text-[#0F0] mix-blend-screen" data-word="g">DISPERSE</b>
        <b class="fx-cs__w absolute inset-x-0 bottom-0 text-[clamp(26px,6.6cqw,54px)] font-bold tracking-[-0.04em] text-[#00F] mix-blend-screen" data-word="b">DISPERSE</b>
      </div>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.6)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#FB7185] shadow-[0_0_7px_#FB7185]" aria-hidden="true"></i>RGB CHANNEL SPLIT</span>
    <span class="ml-auto tabular-nums text-[#6FE3F2]" data-read>SPLIT 0.0 px · REST</span>
  </div>

  <p class="pointer-events-none absolute inset-x-0 bottom-2.5 z-[4] m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50">HOVER OR FOCUS TO SPLIT · MOVE TO AIM · ENTER LOCKS · ARROWS SHIFT 3 px</p>
</div>
`;

const twCss = `
.fx-cs__frame{transition:border-color_0.3s,box-shadow_0.35s,transform_0.5s_cubic-bezier(0.22,1,0.36,1)}
.fx-cs__ch{will-change:transform;transition:transform_0.55s_cubic-bezier(0.22,1,0.36,1)}
.fx-cs__scene:hover .fx-cs__frame,.fx-cs__scene:focus-visible .fx-cs__frame{border-color:rgba(111,227,242,0.55);transform:scale(1.015);box-shadow:0_0_0_2px_#6FE3F2,0_26px_54px_rgba(0,0,0,0.6)}
.fx-cs__scene:hover .fx-cs__ch,.fx-cs__scene:focus-visible .fx-cs__ch{transition:transform_0.12s_linear}
.fx-cs__word{height:clamp(26px,6.6cqw,54px)}
.fx-cs__w{will-change:transform;transition:transform_0.55s_cubic-bezier(0.22,1,0.36,1)}
.fx-cs__scene:hover .fx-cs__w,.fx-cs__scene:focus-visible .fx-cs__w{transition:transform_0.12s_linear}
.fx-cs.is-locked .fx-cs__frame{border-color:#F4B860}
.fx-cs__scene:hover .fx-cs__corner,.fx-cs__scene:focus-visible .fx-cs__corner{opacity:1;border-color:#F4B860}
@media (prefers-reduced-motion: reduce){.fx-cs__ch,.fx-cs__w{transition:none}}
`;

function setup(root) {
  const scene = root.querySelector('[data-scene]');
  const channels = Array.from(root.querySelectorAll('[data-ch]'));
  const words = Array.from(root.querySelectorAll('[data-word]'));
  const read = root.querySelector('[data-read]');
  let sx = 0;
  let sy = 0;
  let locked = false;
  let hover = false;
  let focus = false;
  let raf = 0;

  function paint() {
    raf = 0;
    const active = locked || hover || focus;
    const amount = active ? Math.max(3.2, Math.hypot(sx, sy)) : 0;
    const ux = sx || 1;
    const uy = sy || 0.3;
    const len = Math.hypot(ux, uy) || 1;
    const dx = (ux / len) * amount;
    const dy = (uy / len) * amount * 0.45;
    channels.forEach((el) => {
      const key = el.dataset.ch;
      const k = key === 'r' ? -1 : key === 'b' ? 1 : 0;
      el.style.transform = 'translate3d(' + (dx * k).toFixed(2) + 'px,' + (dy * k).toFixed(2) + 'px,0)';
    });
    words.forEach((el) => {
      const key = el.dataset.word;
      const k = key === 'r' ? -1 : key === 'b' ? 1 : 0;
      el.style.transform = 'translate3d(' + (dx * k * 0.7).toFixed(2) + 'px,' + (dy * k * 0.7).toFixed(2) + 'px,0)';
    });
    read.textContent = 'SPLIT ' + amount.toFixed(1) + ' px · ' + (locked ? 'LOCKED' : active ? 'SPLIT' : 'REST');
  }

  function schedule() { if (!raf) raf = window.requestAnimationFrame(paint); }

  function onMove(event) {
    const rect = scene.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    sx = nx * 30;
    sy = ny * 24;
    schedule();
  }

  function onEnter() { hover = true; schedule(); }
  function onLeave() { hover = false; if (!locked) { sx = 0; sy = 0; } schedule(); }
  function onFocus() { focus = true; schedule(); }
  function onBlur() { focus = false; schedule(); }
  function onActivate() {
    locked = !locked;
    scene.setAttribute('aria-pressed', locked ? 'true' : 'false');
    root.classList.toggle('is-locked', locked);
    if (!locked && !hover) { sx = 0; sy = 0; }
    schedule();
  }
  function onKey(event) {
    if (event.key === 'ArrowLeft') sx -= 3;
    else if (event.key === 'ArrowRight') sx += 3;
    else if (event.key === 'ArrowUp') sy -= 3;
    else if (event.key === 'ArrowDown') sy += 3;
    else if (event.key === 'Enter' || event.key === ' ') onActivate();
    else return;
    event.preventDefault();
    schedule();
  }

  scene.addEventListener('pointermove', onMove);
  scene.addEventListener('pointerenter', onEnter);
  scene.addEventListener('pointerleave', onLeave);
  scene.addEventListener('focus', onFocus);
  scene.addEventListener('blur', onBlur);
  scene.addEventListener('click', onActivate);
  scene.addEventListener('keydown', onKey);

  paint();
  return () => {
    window.cancelAnimationFrame(raf);
    scene.removeEventListener('pointermove', onMove);
    scene.removeEventListener('pointerenter', onEnter);
    scene.removeEventListener('pointerleave', onLeave);
    scene.removeEventListener('focus', onFocus);
    scene.removeEventListener('blur', onBlur);
    scene.removeEventListener('click', onActivate);
    scene.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cs',
  componentName: 'ChromaticSplitHover'
});

export const mount = component.mount;
export const code = component.code;
export default component;
