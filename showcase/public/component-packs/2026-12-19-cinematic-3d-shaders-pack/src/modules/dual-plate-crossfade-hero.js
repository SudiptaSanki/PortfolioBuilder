import { define } from '../_kit.js';

/* 04 — Dual-plate crossfade hero
   Two full-bleed Pexels plates on one hero. A range, the A / Mix / B
   buttons, a drag across the stage or the arrow keys dissolve between
   them; the headline and corner slate swap at the midpoint. */

export const meta = {
  slug: 'dual-plate-crossfade-hero',
  name: 'Dual-plate crossfade hero',
  group: '4-Plane Depth & Cutout Stages',
  blurb: 'Two full-bleed hero plates dissolved on one stage. Drag across it, use the range or the A / MIX / B keys to crossfade — the headline, corner slate and mix readout swap exactly at the midpoint.',
  hint: 'drag across the plate · ← → nudge the mix'
};

const A = 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1300&amp;h=800&amp;fit=crop&amp;fm=jpg';
const B = 'https://images.pexels.com/photos/11117071/pexels-photo-11117071.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1300&amp;h=800&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-dc" data-root>
  <figure class="fx-dc__plate fx-dc__plate--a" data-plate="a">
    <img src="${A}" alt="A calm lake reflecting autumn mountains at dawn" loading="lazy" decoding="async" />
  </figure>
  <figure class="fx-dc__plate fx-dc__plate--b" data-plate="b">
    <img src="${B}" alt="The Hong Kong skyline across the harbour at dusk" loading="lazy" decoding="async" />
  </figure>
  <span class="fx-dc__grade" aria-hidden="true"></span>
  <span class="fx-dc__grain" aria-hidden="true"></span>

  <div class="fx-dc__copy" aria-live="polite">
    <p class="fx-dc__kicker" data-kicker>PLATE A · 05:42 · STILL WATER</p>
    <h2 class="fx-dc__title"><b data-title-a>Still</b><b data-title-b>Night</b></h2>
    <p class="fx-dc__sub" data-sub>A lake before the wind picks up — mountains held in the glass.</p>
  </div>

  <div class="fx-dc__hud">
    <span class="fx-dc__tag"><i aria-hidden="true"></i>DUAL PLATE · A ⇄ B</span>
    <span class="fx-dc__read" data-read>MIX 22% · A 78 / B 22</span>
  </div>

  <div class="fx-dc__ctrl">
    <button class="fx-dc__key" type="button" data-set="0" aria-pressed="true">Plate A</button>
    <input class="fx-dc__range" type="range" min="0" max="100" value="22" step="1" data-range aria-label="Crossfade between plate A and plate B" />
    <button class="fx-dc__key" type="button" data-set="50" aria-pressed="false">Mix</button>
    <button class="fx-dc__key" type="button" data-set="100" aria-pressed="false">Plate B</button>
  </div>

  <p class="fx-dc__hint">DRAG ACROSS THE STAGE · ← → NUDGE 4 % · KEYS SET A, MIX OR B</p>
</div>
`;

const css = `
.fx-dc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A090C;color:#F5F0E6;font-family:'Archivo','Segoe UI',system-ui,sans-serif;cursor:ew-resize;touch-action:none}
.fx-dc,.fx-dc *,.fx-dc *::before,.fx-dc *::after{box-sizing:border-box}
.fx-dc [data-root]{position:absolute;inset:0}
.fx-dc__plate{position:absolute;inset:-3%;margin:0;overflow:hidden;will-change:opacity,transform;transition:transform .7s cubic-bezier(.22,1,.36,1)}
.fx-dc__plate img{display:block;width:100%;height:100%;object-fit:cover}
.fx-dc__plate--a img{filter:saturate(1.04) contrast(1.05) brightness(.86)}
.fx-dc__plate--b{opacity:0}
.fx-dc__plate--b img{filter:saturate(1.12) contrast(1.06) brightness(.9)}
.fx-dc:hover .fx-dc__plate{transform:scale(1.025)}
.fx-dc__grade{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(10,9,12,.5),transparent 26%,transparent 52%,rgba(10,9,12,.86)),
    radial-gradient(80% 70% at 50% 50%,transparent 40%,rgba(10,9,12,.5) 100%)}
.fx-dc__grain{position:absolute;inset:0;pointer-events:none;opacity:.5;
  background:repeating-linear-gradient(0deg,rgba(245,240,230,.035) 0 1px,transparent 1px 3px)}
.fx-dc__copy{position:absolute;left:20px;right:20px;bottom:76px;z-index:3;pointer-events:none}
.fx-dc__kicker{margin:0 0 10px;font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;color:#F4B860}
.fx-dc__title{margin:0;position:relative;height:1em;font-size:clamp(34px,7.4cqw,64px);line-height:.9;letter-spacing:-.05em;font-weight:600}
.fx-dc__title b{position:absolute;left:0;top:0;font-weight:600;transition:opacity .55s ease,transform .7s cubic-bezier(.22,1,.36,1);white-space:nowrap}
.fx-dc__title [data-title-a]{color:#F5F0E6;opacity:1;transform:translateY(0)}
.fx-dc__title [data-title-b]{color:#F4B860;opacity:0;transform:translateY(18px)}
.fx-dc.is-b .fx-dc__title [data-title-a]{opacity:0;transform:translateY(-18px)}
.fx-dc.is-b .fx-dc__title [data-title-b]{opacity:1;transform:translateY(0)}
.fx-dc__sub{margin:8px 0 0;max-width:46ch;font-size:11.5px;line-height:1.5;color:rgba(245,240,230,.82);transition:opacity .3s}
.fx-dc__hud{position:absolute;left:16px;right:16px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-dc__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.6);border:1px solid rgba(245,240,230,.2);backdrop-filter:blur(6px)}
.fx-dc__tag i{width:5px;height:5px;border-radius:50%;background:#F4B860;box-shadow:0 0 7px #F4B860}
.fx-dc__read{margin-left:auto;color:#6FE3F2;font-variant-numeric:tabular-nums}
.fx-dc__ctrl{position:absolute;left:16px;right:16px;bottom:26px;z-index:4;display:flex;align-items:center;gap:8px}
.fx-dc__key{appearance:none;cursor:pointer;flex:none;padding:6px 10px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.24);background:rgba(10,9,12,.62);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  backdrop-filter:blur(6px);transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-dc__key:hover{border-color:#F4B860;color:#F4B860;transform:translateY(-1px)}
.fx-dc__key[aria-pressed="true"]{background:#F4B860;border-color:#F4B860;color:#1A1206}
.fx-dc__range{appearance:none;-webkit-appearance:none;flex:1;height:3px;border-radius:2px;cursor:ew-resize;
  background:linear-gradient(90deg,#F4B860 var(--mix,22%),rgba(245,240,230,.24) var(--mix,22%));outline:none}
.fx-dc__range::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;
  background:#F5F0E6;border:2px solid #F4B860;box-shadow:0 0 10px rgba(244,184,96,.5);cursor:grab}
.fx-dc__range::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#F5F0E6;border:2px solid #F4B860}
.fx-dc__hint{position:absolute;left:0;right:0;bottom:8px;margin:0;text-align:center;z-index:4;pointer-events:none;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;color:rgba(245,240,230,.5)}
@container (max-width:460px){
  .fx-dc__hint{display:none}
  .fx-dc__copy{bottom:70px}
  .fx-dc__sub{display:none}
  .fx-dc__key{padding:5px 7px 4px;font-size:5.5px}
}
@media (prefers-reduced-motion: reduce){
  .fx-dc__plate,.fx-dc__title b{transition:opacity .2s linear;transform:none}
}
`;

const twHtml = `
<div class="fx-dc relative h-full w-full cursor-ew-resize touch-none overflow-hidden bg-[#0A090C] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <figure class="fx-dc__plate fx-dc__plate--a absolute -inset-[3%] m-0 overflow-hidden" data-plate="a">
    <img class="block size-full object-cover brightness-[0.86] contrast-[1.05] saturate-[1.04]" src="${A}" alt="A calm lake reflecting autumn mountains at dawn" loading="lazy" decoding="async" />
  </figure>
  <figure class="fx-dc__plate fx-dc__plate--b absolute -inset-[3%] m-0 overflow-hidden opacity-0" data-plate="b">
    <img class="block size-full object-cover brightness-[0.9] contrast-[1.06] saturate-[1.12]" src="${B}" alt="The Hong Kong skyline across the harbour at dusk" loading="lazy" decoding="async" />
  </figure>
  <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(10,9,12,0.5),transparent_26%,transparent_52%,rgba(10,9,12,0.86)),radial-gradient(80%_70%_at_50%_50%,transparent_40%,rgba(10,9,12,0.5)_100%)]" aria-hidden="true"></span>

  <div class="fx-dc__copy pointer-events-none absolute inset-x-5 bottom-[76px] z-[3]" aria-live="polite">
    <p class="m-0 mb-2.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] tracking-[0.1em] text-[#F4B860]" data-kicker>PLATE A · 05:42 · STILL WATER</p>
    <h2 class="relative m-0 h-[1em] text-[clamp(34px,7.4cqw,64px)] font-semibold leading-[0.9] tracking-[-0.05em]">
      <b class="fx-dc__ta absolute left-0 top-0 whitespace-nowrap font-semibold text-[#F5F0E6]" data-title-a>Still</b>
      <b class="fx-dc__tb absolute left-0 top-0 translate-y-[18px] whitespace-nowrap font-semibold text-[#F4B860] opacity-0" data-title-b>Night</b>
    </h2>
    <p class="m-0 mt-2 max-w-[46ch] text-[11.5px] leading-normal text-white/80" data-sub>A lake before the wind picks up — mountains held in the glass.</p>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.6)] px-2 pb-[3px] pt-1 backdrop-blur-[6px]"><i class="size-[5px] rounded-full bg-[#F4B860] shadow-[0_0_7px_#F4B860]" aria-hidden="true"></i>DUAL PLATE · A ⇄ B</span>
    <span class="ml-auto tabular-nums text-[#6FE3F2]" data-read>MIX 22% · A 78 / B 22</span>
  </div>

  <div class="absolute inset-x-4 bottom-[26px] z-[4] flex items-center gap-2">
    <button class="fx-dc__key cursor-pointer rounded-sm border border-[#F4B860] bg-[#F4B860] px-2.5 py-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em] text-[#1A1206]" type="button" data-set="0" aria-pressed="true">Plate A</button>
    <input class="fx-dc__range h-[3px] flex-1 cursor-ew-resize appearance-none rounded-sm" type="range" min="0" max="100" value="22" step="1" data-range aria-label="Crossfade between plate A and plate B" />
    <button class="fx-dc__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.62)] px-2.5 py-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-set="50" aria-pressed="false">Mix</button>
    <button class="fx-dc__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.62)] px-2.5 py-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-set="100" aria-pressed="false">Plate B</button>
  </div>

  <p class="pointer-events-none absolute inset-x-0 bottom-2 z-[4] m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-white/50">DRAG ACROSS THE STAGE · ← → NUDGE 4 % · KEYS SET A, MIX OR B</p>
</div>
`;

const twCss = `
.fx-dc__plate{transition:transform_0.7s_cubic-bezier(0.22,1,0.36,1)}
.fx-dc:hover .fx-dc__plate{transform:scale(1.025)}
.fx-dc__title b{transition:opacity_0.55s_ease,transform_0.7s_cubic-bezier(0.22,1,0.36,1)}
.fx-dc.is-b .fx-dc__ta{opacity:0;transform:translateY(-18px)}
.fx-dc.is-b .fx-dc__tb{opacity:1;transform:translateY(0)}
.fx-dc__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-dc__key:hover{border-color:#F4B860;color:#F4B860;transform:translateY(-1px)}
.fx-dc__key[aria-pressed="true"]{background:#F4B860;border-color:#F4B860;color:#1A1206}
.fx-dc__range{background:linear-gradient(90deg,#F4B860_var(--mix,22%),rgba(245,240,230,0.24)_var(--mix,22%))}
.fx-dc__range::-webkit-slider-thumb{-webkit-appearance:none;width:14px;height:14px;border-radius:50%;background:#F5F0E6;border:2px_solid_#F4B860;box-shadow:0_0_10px_rgba(244,184,96,0.5);cursor:grab}
.fx-dc__range::-moz-range-thumb{width:12px;height:12px;border-radius:50%;background:#F5F0E6;border:2px_solid_#F4B860}
@media (prefers-reduced-motion: reduce){.fx-dc__plate,.fx-dc__title b{transition:opacity_0.2s_linear;transform:none}}
`;

function setup(root) {
  const plateB = root.querySelector('[data-plate="b"]');
  const range = root.querySelector('[data-range]');
  const keys = Array.from(root.querySelectorAll('[data-set]'));
  const read = root.querySelector('[data-read]');
  const kicker = root.querySelector('[data-kicker]');
  const sub = root.querySelector('[data-sub]');
  const stage = root.querySelector('[data-root]') || root;
  let mix = 22;
  let dragging = false;

  function paint() {
    const b = mix / 100;
    plateB.style.opacity = b.toFixed(3);
    const aPct = Math.round(100 - mix);
    const bPct = Math.round(mix);
    read.textContent = 'MIX ' + Math.round(mix) + '% · A ' + aPct + ' / B ' + bPct;
    root.classList.toggle('is-b', mix >= 50);
    range.style.setProperty('--mix', mix + '%');
    range.value = String(Math.round(mix));
    range.setAttribute('aria-valuetext', Math.round(mix) + ' percent plate B');
    if (mix >= 50) {
      kicker.textContent = 'PLATE B · 19:18 · NIGHT HARBOR';
      sub.textContent = 'Harbour lights come on across the water — the city settles into blue hour.';
    } else {
      kicker.textContent = 'PLATE A · 05:42 · STILL WATER';
      sub.textContent = 'A lake before the wind picks up — mountains held in the glass.';
    }
    keys.forEach((key) => {
      const target = Number(key.dataset.set);
      const active = target === 0 ? mix < 25 : target === 50 ? mix >= 25 && mix < 75 : mix >= 75;
      key.setAttribute('aria-pressed', active ? 'true' : 'false');
      key.style.background = active ? '#F4B860' : '';
      key.style.color = active ? '#1A1206' : '';
      key.style.borderColor = active ? '#F4B860' : '';
    });
  }

  function setMix(value) {
    mix = Math.max(0, Math.min(100, value));
    paint();
  }

  function onRange() { setMix(Number(range.value)); }
  function onKeyClick(event) { setMix(Number(event.currentTarget.dataset.set)); }

  function fromPointer(event) {
    const rect = stage.getBoundingClientRect();
    if (!rect.width) return;
    setMix(((event.clientX - rect.left) / rect.width) * 100);
  }
  function onDown(event) {
    if (event.target.closest('button, input')) return;
    dragging = true;
    fromPointer(event);
  }
  function onMove(event) {
    if (!dragging) return;
    fromPointer(event);
  }
  function onUp() { dragging = false; }

  function onKey(event) {
    if (event.key === 'ArrowLeft') { setMix(mix - 4); event.preventDefault(); }
    else if (event.key === 'ArrowRight') { setMix(mix + 4); event.preventDefault(); }
    else if (event.key === 'Home') { setMix(0); event.preventDefault(); }
    else if (event.key === 'End') { setMix(100); event.preventDefault(); }
  }

  range.addEventListener('input', onRange);
  keys.forEach((key) => key.addEventListener('click', onKeyClick));
  stage.addEventListener('pointerdown', onDown);
  window.addEventListener('pointermove', onMove);
  window.addEventListener('pointerup', onUp);
  range.addEventListener('keydown', onKey);

  paint();
  return () => {
    range.removeEventListener('input', onRange);
    keys.forEach((key) => key.removeEventListener('click', onKeyClick));
    stage.removeEventListener('pointerdown', onDown);
    window.removeEventListener('pointermove', onMove);
    window.removeEventListener('pointerup', onUp);
    range.removeEventListener('keydown', onKey);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dc',
  componentName: 'DualPlateCrossfadeHero'
});

export const mount = component.mount;
export const code = component.code;
export default component;
