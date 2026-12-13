import { define } from '../_kit.js';

/* 07 — Specular foil card
   The card pitches toward the pointer and carries a specular highlight that
   sits exactly under it; the foil band behind the title catches the same light. */

export const meta = {
  slug: 'specular-foil-card',
  name: 'Specular foil card',
  group: '3D Tilt & Depth Cards',
  blurb: 'The card pitches toward the pointer with a specular highlight pinned under it, and the foil band behind the title catches the same light.',
  hint: 'drag the light across'
};

const html = `
<div class="gx-sfc__stage" data-stage>
  <div class="gx-sfc__scene">
    <article class="gx-sfc__card" data-card aria-label="Specular foil card">
      <span class="gx-sfc__foil" data-foil aria-hidden="true"></span>
      <span class="gx-sfc__spec" data-spec aria-hidden="true"></span>
      <span class="gx-sfc__grain" aria-hidden="true"></span>
      <div class="gx-sfc__content">
        <div class="gx-sfc__row"><span>SPECIMEN / 07</span><span data-read>0.0° · 0.0°</span></div>
        <h3 class="gx-sfc__title">Obsidian<br /><em>foil</em></h3>
        <p class="gx-sfc__copy">Foil-stamped stock, 0.6mm, cold-pressed. Tilt to move the light.</p>
        <div class="gx-sfc__foot"><span data-state>UNPINNED</span><span>PRESS TO PIN</span></div>
      </div>
      <span class="gx-sfc__edge" aria-hidden="true"></span>
    </article>
  </div>
  <div class="gx-sfc__hud"><span>TILT / 07</span><span>MAX 12°</span></div>
</div>
`;

const css = `
.gx-sfc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(100% 100% at 50% 120%,#191919 0%,#0F0F0F 58%,#080808 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-sfc *,.gx-sfc *::before,.gx-sfc *::after{box-sizing:border-box}
.gx-sfc__stage{position:absolute;inset:0;display:grid;place-items:center;padding:38px 22px 34px;perspective:900px}
.gx-sfc__scene{width:100%;max-width:340px}
.gx-sfc__card{position:relative;display:block;padding:18px;border-radius:14px;overflow:hidden;
  background:linear-gradient(155deg,#1C1C1C 0%,#141414 42%,#0F0F0F 100%);
  border:1px solid rgba(236,234,227,.13);transform-style:preserve-3d;will-change:transform;
  box-shadow:0 30px 60px rgba(0,0,0,.6);transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .4s;cursor:crosshair}
.gx-sfc__card.is-live{transition:transform .08s linear,box-shadow .4s}
.gx-sfc__card.is-pinned{border-color:rgba(255,106,61,.55);box-shadow:0 30px 70px rgba(0,0,0,.65),0 0 0 1px rgba(255,106,61,.25),0 0 44px rgba(255,106,61,.14)}
.gx-sfc__foil{position:absolute;left:-20%;right:-20%;top:34%;height:44%;pointer-events:none;
  background:linear-gradient(104deg,rgba(255,106,61,0) 8%,rgba(255,106,61,.32) 30%,rgba(236,234,227,.5) 46%,rgba(169,232,196,.34) 62%,rgba(169,232,196,0) 88%);
  filter:blur(2px);opacity:.55;transform:translate3d(var(--fx,0px),var(--fy,0px),0) rotate(-8deg);
  transition:transform .3s cubic-bezier(.16,1,.3,1),opacity .3s;mix-blend-mode:screen}
.gx-sfc__spec{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(200px circle at var(--mx,50%) var(--my,40%),rgba(255,244,236,.22),rgba(255,244,236,.06) 42%,transparent 66%);
  opacity:.9;transition:opacity .3s}
.gx-sfc__grain{position:absolute;inset:0;pointer-events:none;opacity:.5;
  background-image:repeating-linear-gradient(0deg,rgba(236,234,227,.035) 0 1px,transparent 1px 3px)}
.gx-sfc__content{position:relative;z-index:2;display:flex;flex-direction:column;gap:12px;transform:translateZ(24px)}
.gx-sfc__row,.gx-sfc__foot{display:flex;justify-content:space-between;gap:10px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#7A7B75}
.gx-sfc__row [data-read]{color:#ECEAE3}
.gx-sfc__title{margin:6px 0 0;font-size:clamp(30px,8cqi,42px);line-height:.92;font-weight:500;letter-spacing:-.05em}
.gx-sfc__title em{font-style:normal;color:#FF6A3D}
.gx-sfc__copy{margin:0;max-width:24ch;font-size:11.5px;line-height:1.55;color:#9A9B95}
.gx-sfc__foot{margin-top:14px;padding-top:10px;border-top:1px solid rgba(236,234,227,.09)}
.gx-sfc__foot [data-state]{color:#A9E8C4}
.gx-sfc__card.is-pinned .gx-sfc__foot [data-state]{color:#FF6A3D}
.gx-sfc__edge{position:absolute;inset:0;border-radius:14px;pointer-events:none;
  box-shadow:inset 0 1px 0 rgba(236,234,227,.09),inset 0 -1px 0 rgba(0,0,0,.6)}
.gx-sfc__hud{position:absolute;left:20px;right:20px;bottom:13px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#5F605B}
@media (max-width:480px){.gx-sfc__title{font-size:30px}.gx-sfc__card{padding:15px}}
`;

const twHtml = `
<div class="gx-sfc relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 grid place-items-center px-5 pb-8 pt-9 [perspective:900px]">
    <article class="relative block w-full max-w-[340px] overflow-hidden rounded-[14px] border border-[rgba(236,234,227,0.13)] bg-[linear-gradient(155deg,#1C1C1C,#141414_42%,#0F0F0F)] p-[18px] shadow-[0_30px_60px_rgba(0,0,0,0.6)] [transform-style:preserve-3d] will-change-transform" data-card aria-label="Specular foil card">
      <span class="pointer-events-none absolute -left-[20%] -right-[20%] top-[34%] h-[44%] rotate-[-8deg] bg-[linear-gradient(104deg,rgba(255,106,61,0)_8%,rgba(255,106,61,0.32)_30%,rgba(236,234,227,0.5)_46%,rgba(169,232,196,0.34)_62%,rgba(169,232,196,0)_88%)] opacity-50 mix-blend-screen blur-[2px]" data-foil aria-hidden="true"></span>
      <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(200px_circle_at_var(--mx,50%)_var(--my,40%),rgba(255,244,236,0.22),rgba(255,244,236,0.06)_42%,transparent_66%)]" data-spec aria-hidden="true"></span>
      <span class="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(236,234,227,0.035)_0_1px,transparent_1px_3px)] opacity-50" aria-hidden="true"></span>
      <div class="relative z-[2] flex flex-col gap-3" data-content>
        <div class="flex justify-between gap-2.5 font-mono text-[8px] tracking-[0.15em] text-[#7A7B75]"><span>SPECIMEN / 07</span><span class="text-[#ECEAE3]" data-read>0.0° · 0.0°</span></div>
        <h3 class="mb-0 mt-1.5 text-[clamp(30px,8cqi,42px)] font-medium leading-[0.92] tracking-[-0.05em]">Obsidian<br /><em class="not-italic text-[#FF6A3D]">foil</em></h3>
        <p class="m-0 max-w-[24ch] text-[11.5px] leading-relaxed text-[#9A9B95]">Foil-stamped stock, 0.6mm, cold-pressed. Tilt to move the light.</p>
        <div class="mt-3.5 flex justify-between gap-2.5 border-t border-[rgba(236,234,227,0.09)] pt-2.5 font-mono text-[8px] tracking-[0.15em] text-[#7A7B75]"><span class="text-[#A9E8C4]" data-state>UNPINNED</span><span>PRESS TO PIN</span></div>
      </div>
    </article>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-3 flex justify-between font-mono text-[8px] tracking-[0.16em] text-[#5F605B]"><span>TILT / 07</span><span>MAX 12°</span></div>
</div>
`;

const twCss = `
.gx-sfc [data-card]{transition:transform .5s cubic-bezier(.16,1,.3,1),box-shadow .4s;cursor:crosshair}
.gx-sfc [data-card].is-live{transition:transform .06s linear,box-shadow .4s}
.gx-sfc [data-card].is-pinned{border-color:rgba(255,106,61,0.55);box-shadow:0 30px 70px rgba(0,0,0,0.65),0 0 0 1px rgba(255,106,61,0.25)}
.gx-sfc [data-card].is-pinned [data-state]{color:#FF6A3D}
.gx-sfc [data-foil]{transform:translate3d(var(--fx,0px),var(--fy,0px),0) rotate(-8deg)}
.gx-sfc [data-content]{transform:translateZ(24px)}
`;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const read = root.querySelector('[data-read]');
  const state = root.querySelector('[data-state]');
  const foil = root.querySelector('[data-foil]');
  if (!card) return () => {};
  const ac = new AbortController();
  let pinned = false;

  const move = (event) => {
    const rect = card.getBoundingClientRect();
    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));
    const rx = (0.5 - y) * 24;
    const ry = (x - 0.5) * 26;
    if (!pinned) {
      card.style.transform = 'perspective(900px) rotateX(' + rx.toFixed(2) + 'deg) rotateY(' + ry.toFixed(2) + 'deg) translateZ(0)';
    }
    card.style.setProperty('--mx', (x * 100).toFixed(1) + '%');
    card.style.setProperty('--my', (y * 100).toFixed(1) + '%');
    if (foil) {
      foil.style.setProperty('--fx', ((x - 0.5) * 26).toFixed(1) + 'px');
      foil.style.setProperty('--fy', ((y - 0.5) * 12).toFixed(1) + 'px');
    }
    card.classList.add('is-live');
    if (read) read.textContent = rx.toFixed(1) + '° · ' + ry.toFixed(1) + '°';
  };

  const leave = () => {
    card.classList.remove('is-live');
    if (!pinned) {
      card.style.transform = '';
      if (read) read.textContent = '0.0° · 0.0°';
    }
  };

  card.addEventListener('pointermove', move, { signal: ac.signal });
  card.addEventListener('pointerleave', leave, { signal: ac.signal });
  card.addEventListener('click', () => {
    pinned = !pinned;
    card.classList.toggle('is-pinned', pinned);
    card.classList.remove('is-live');
    if (pinned) {
      card.style.transform = 'perspective(900px) rotateX(0deg) rotateY(0deg)';
      if (read) read.textContent = '0.0° · 0.0°';
    }
    if (state) state.textContent = pinned ? 'PINNED' : 'UNPINNED';
  }, { signal: ac.signal });

  return () => {
    ac.abort();
    card.style.transform = '';
    card.style.removeProperty('--mx');
    card.style.removeProperty('--my');
    if (foil) { foil.style.removeProperty('--fx'); foil.style.removeProperty('--fy'); }
    card.classList.remove('is-live', 'is-pinned');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-sfc',
  componentName: 'SpecularFoilCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
