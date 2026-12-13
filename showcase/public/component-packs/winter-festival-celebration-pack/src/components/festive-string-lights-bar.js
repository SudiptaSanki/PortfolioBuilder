import { define } from '../_kit.js';

/* 20 — Festive string lights bar
   A sagging wire of twelve coloured bulbs across a header bar. Each bulb switches
   on its own, the palette recolours the run, and chase sends a pulse along it. */

export const meta = {
  slug: 'festive-string-lights-bar',
  name: 'Festive string lights bar',
  group: 'Festival Lanterns & Cultural Lights',
  blurb: 'Twelve bulbs on a sagging wire with three palettes: warm, ice and carnival. Switch any bulb by hand, recolour the whole run, or send a chase pulse down the line.',
  hint: 'switch the bulbs'
};

const html = `
<div class="wf-fsl__wire" data-wire aria-label="String lights"></div>
<div class="wf-fsl__copy">
  <p class="wf-fsl__eyebrow">FESTIVE / BAR 20</p>
  <h3 class="wf-fsl__title">String<br /><em>lights.</em></h3>
</div>
<div class="wf-fsl__hud">
  <span>WIRE · 12 BULBS</span>
  <span class="wf-fsl__read" data-read>LIGHTS 12/12 · WARM</span>
</div>
<div class="wf-fsl__foot">
  <div class="wf-fsl__palettes" role="group" aria-label="Bulb palette">
    <button type="button" class="wf-fsl__chip" data-palette="warm" aria-pressed="true">Warm</button>
    <button type="button" class="wf-fsl__chip" data-palette="ice" aria-pressed="false">Ice</button>
    <button type="button" class="wf-fsl__chip" data-palette="carnival" aria-pressed="false">Carnival</button>
  </div>
  <button type="button" class="wf-fsl__chase" data-chase aria-pressed="false">Chase</button>
</div>
`;

const css = `
.wf-fsl{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F3EEE2;
  background:radial-gradient(120% 110% at 50% -10%,#181A22 0%,#0D0F14 52%,#06080B 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.wf-fsl *,.wf-fsl *::before,.wf-fsl *::after{box-sizing:border-box}
.wf-fsl__wire{position:absolute;left:0;right:0;top:18px;height:150px}
.wf-fsl__wire svg{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}
.wf-fsl__bulb{position:absolute;width:13px;height:17px;margin-left:-6.5px;border:0;padding:0;cursor:pointer;
  border-radius:50% 50% 45% 45%;background:radial-gradient(circle at 38% 30%,#FFFFFF 0%,#FFF3D2 9%,var(--c) 34%,rgba(0,0,0,.8) 100%);
  transition:background .3s,box-shadow .3s,opacity .3s}
.wf-fsl__bulb::after{content:'';position:absolute;inset:-7px;border-radius:50%;background:var(--c);filter:blur(7px);opacity:.62;z-index:-1;transition:opacity .3s}
.wf-fsl__bulb[aria-pressed="false"]::after{opacity:0}
.wf-fsl__bulb::before{content:'';position:absolute;left:50%;top:-6px;width:2px;height:6px;margin-left:-1px;
  background:#4B4A44}
.wf-fsl__bulb[aria-pressed="false"]{background:radial-gradient(circle at 38% 30%,#3A3D3B,#22262A 62%,#14171A);
  box-shadow:none;opacity:.55}
.wf-fsl__bulb:focus-visible{outline:1px solid #E4C27B;outline-offset:3px}
.wf-fsl__copy{position:absolute;left:22px;bottom:56px;pointer-events:none}
.wf-fsl__eyebrow{margin:0 0 7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.2em;color:#7C8079}
.wf-fsl__title{margin:0;font-size:clamp(23px,3.7vw,31px);font-weight:500;line-height:.94;letter-spacing:-.045em}
.wf-fsl__title em{font-style:normal;font-weight:300;color:#E4C27B}
.wf-fsl__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#767B74;pointer-events:none}
.wf-fsl__read{color:#E9CE92;font-variant-numeric:tabular-nums}
.wf-fsl__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;
  justify-content:space-between;gap:10px}
.wf-fsl__palettes{display:flex;border:1px solid rgba(210,205,190,.2)}
.wf-fsl__chip{appearance:none;border:0;background:transparent;cursor:pointer;min-height:28px;padding:5px 9px;
  color:#8A8C84;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.12em;
  text-transform:uppercase;transition:background .22s,color .22s}
.wf-fsl__chip[aria-pressed="true"]{background:#EDE7D8;color:#131519}
.wf-fsl__chip:focus-visible{outline:1px solid #E4C27B;outline-offset:-1px}
.wf-fsl__chase{appearance:none;cursor:pointer;min-height:28px;padding:5px 10px;border:1px solid rgba(228,194,123,.35);
  background:transparent;color:#E4C27B;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.14em;text-transform:uppercase;transition:background .22s,color .22s}
.wf-fsl__chase[aria-pressed="true"]{background:#E4C27B;color:#171307}
.wf-fsl__chase:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
.wf-fsl.is-chase .wf-fsl__bulb[aria-pressed="true"]{animation:wf-fsl-pulse 1.9s linear infinite}
.wf-fsl.is-chase .wf-fsl__bulb[aria-pressed="true"]:nth-child(4n){animation-delay:.18s}
.wf-fsl.is-chase .wf-fsl__bulb[aria-pressed="true"]:nth-child(4n + 2){animation-delay:.36s}
.wf-fsl.is-chase .wf-fsl__bulb[aria-pressed="true"]:nth-child(4n + 3){animation-delay:.54s}
@keyframes wf-fsl-pulse{0%,100%{opacity:1;filter:brightness(1)}48%{opacity:.45;filter:brightness(.7)}}
@media (max-width:480px){.wf-fsl__wire{height:128px}.wf-fsl__copy{bottom:52px}
  .wf-fsl__chip{padding:5px 7px}}
`;

const twHtml = `
<div class="wf-fsl relative h-full min-h-[300px] w-full overflow-hidden bg-[#080B0E] font-sans text-[#F3EEE2]">
  <div class="absolute inset-x-0 top-[18px] h-[128px] sm:h-[150px]" data-wire aria-label="String lights"></div>
  <div class="pointer-events-none absolute bottom-[52px] left-[22px] sm:bottom-14">
    <p class="mb-2 mt-0 font-mono text-[7px] tracking-[0.2em] text-[#7C8079]">FESTIVE / BAR 20</p>
    <h3 class="m-0 text-[clamp(23px,3.7vw,31px)] font-medium leading-[0.94] tracking-[-0.045em]">String<br /><em class="font-light not-italic text-[#E4C27B]">lights.</em></h3>
  </div>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#767B74]">
    <span>WIRE · 12 BULBS</span><span class="tabular-nums text-[#E9CE92]" data-read>LIGHTS 12/12 · WARM</span>
  </div>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center justify-between gap-2.5">
    <div class="flex border border-[rgba(210,205,190,0.2)]" role="group" aria-label="Bulb palette">
      <button type="button" class="wf-fsl__chip min-h-[28px] cursor-pointer border-0 bg-transparent px-[9px] py-[5px] font-mono text-[7px] uppercase tracking-[0.12em] text-[#8A8C84]" data-palette="warm" aria-pressed="true">Warm</button>
      <button type="button" class="wf-fsl__chip min-h-[28px] cursor-pointer border-0 bg-transparent px-[9px] py-[5px] font-mono text-[7px] uppercase tracking-[0.12em] text-[#8A8C84]" data-palette="ice" aria-pressed="false">Ice</button>
      <button type="button" class="wf-fsl__chip min-h-[28px] cursor-pointer border-0 bg-transparent px-[9px] py-[5px] font-mono text-[7px] uppercase tracking-[0.12em] text-[#8A8C84]" data-palette="carnival" aria-pressed="false">Carnival</button>
    </div>
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(228,194,123,0.35)] bg-transparent px-2.5 py-[5px] font-mono text-[7px] uppercase tracking-[0.14em] text-[#E4C27B]" data-chase aria-pressed="false">Chase</button>
  </div>
</div>
`;

const twCss = `
.wf-fsl__bulb{position:absolute;width:13px;height:17px;margin-left:-6.5px;border:0;padding:0;cursor:pointer;border-radius:50% 50% 45% 45%;background:radial-gradient(circle at 38% 30%,#FFFFFF 0%,#FFF3D2 9%,var(--c) 34%,rgba(0,0,0,0.75) 100%);transition:background .3s,box-shadow .3s,opacity .3s}
.wf-fsl__bulb::after{content:'';position:absolute;inset:-7px;border-radius:50%;background:var(--c);filter:blur(7px);opacity:.62;z-index:-1;transition:opacity .3s}
.wf-fsl__bulb[aria-pressed="false"]::after{opacity:0}
.wf-fsl__bulb::after{content:'';position:absolute;inset:-7px;border-radius:50%;background:var(--c);filter:blur(7px);opacity:.62;z-index:-1;transition:opacity .3s}
.wf-fsl__bulb[aria-pressed="false"]::after{opacity:0}
.wf-fsl__bulb::before{content:'';position:absolute;left:50%;top:-6px;width:2px;height:6px;margin-left:-1px;background:#4B4A44}
.wf-fsl__bulb[aria-pressed="false"]{background:radial-gradient(circle at 38% 30%,#3A3D3B,#22262A 62%,#14171A);box-shadow:none;opacity:.55}
.wf-fsl__bulb:focus-visible{outline:1px solid #E4C27B;outline-offset:3px}
.wf-fsl.is-chase .wf-fsl__bulb[aria-pressed="true"]{animation:wf-fsl-pulse 1.9s linear infinite}
.wf-fsl.is-chase .wf-fsl__bulb[aria-pressed="true"]:nth-child(4n){animation-delay:.18s}
.wf-fsl.is-chase .wf-fsl__bulb[aria-pressed="true"]:nth-child(4n + 2){animation-delay:.36s}
.wf-fsl.is-chase .wf-fsl__bulb[aria-pressed="true"]:nth-child(4n + 3){animation-delay:.54s}
@keyframes wf-fsl-pulse{0%,100%{opacity:1;filter:brightness(1)}48%{opacity:.45;filter:brightness(.7)}}
.wf-fsl__chip{transition:background .22s,color .22s}
.wf-fsl__chip[aria-pressed="true"]{background:#EDE7D8;color:#131519}
.wf-fsl__chip:focus-visible{outline:1px solid #E4C27B;outline-offset:-1px}
[data-chase]{transition:background .22s,color .22s}
[data-chase][aria-pressed="true"]{background:#E4C27B;color:#171307}
[data-chase]:focus-visible{outline:1px solid #E4C27B;outline-offset:2px}
`;

function setup(root) {
  const wire = root.querySelector('[data-wire]');
  const read = root.querySelector('[data-read]');
  const chase = root.querySelector('[data-chase]');
  const chips = Array.from(root.querySelectorAll('[data-palette]'));
  if (!wire) return () => {};
  const ac = new AbortController();
  const PALETTES = {
    warm: ['#FFE3A6', '#FFC46B', '#FFB08A'],
    ice: ['#D6F1FF', '#9FD8F0', '#EAF7FF'],
    carnival: ['#FFD166', '#EF476F', '#06D6A0', '#8AB6F9']
  };
  const COUNT = 12;
  let palette = 'warm';
  let bulbs = [];
  let svg = null;

  const paintRead = () => {
    const lit = bulbs.filter((bulb) => bulb.getAttribute('aria-pressed') === 'true').length;
    if (read) read.textContent = 'LIGHTS ' + String(lit).padStart(2, '0') + '/' + COUNT + ' · ' + palette.toUpperCase();
    root.dataset.lit = String(lit);
    root.dataset.palette = palette;
  };

  const build = () => {
    const w = wire.clientWidth;
    const h = wire.clientHeight;
    if (!w || !h) return;
    wire.innerHTML = '';
    bulbs = [];
    const sag = Math.min(54, h * 0.4);
    const y = (t) => 20 + Math.sin(Math.PI * t) * sag;

    svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    svg.setAttribute('viewBox', '0 0 ' + w + ' ' + h);
    svg.setAttribute('preserveAspectRatio', 'none');
    const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
    let d = '';
    for (let x = 0; x <= w; x += 8) {
      d += (x === 0 ? 'M' : 'L') + x + ' ' + y(x / w).toFixed(1);
    }
    path.setAttribute('d', d);
    path.setAttribute('fill', 'none');
    path.setAttribute('stroke', 'rgba(120,124,118,.7)');
    path.setAttribute('stroke-width', '1.2');
    svg.appendChild(path);
    wire.appendChild(svg);

    for (let i = 0; i < COUNT; i += 1) {
      const t = 0.04 + (i / (COUNT - 1)) * 0.92;
      const bulb = document.createElement('button');
      bulb.type = 'button';
      bulb.className = 'wf-fsl__bulb';
      bulb.dataset.bulb = String(i + 1);
      bulb.setAttribute('aria-pressed', 'true');
      bulb.setAttribute('aria-label', 'Bulb ' + (i + 1));
      bulb.style.left = (t * w).toFixed(1) + 'px';
      bulb.style.top = (y(t) + 5).toFixed(1) + 'px';
      bulb.style.setProperty('--c', PALETTES[palette][i % PALETTES[palette].length]);
      bulb.addEventListener('click', () => {
        const next = bulb.getAttribute('aria-pressed') !== 'true';
        bulb.setAttribute('aria-pressed', next ? 'true' : 'false');
        paintRead();
      }, { signal: ac.signal });
      wire.appendChild(bulb);
      bulbs.push(bulb);
    }
  };

  const recolour = (name) => {
    palette = name;
    const list = PALETTES[name];
    bulbs.forEach((bulb, index) => bulb.style.setProperty('--c', list[index % list.length]));
    chips.forEach((chip) => chip.setAttribute('aria-pressed', chip.dataset.palette === name ? 'true' : 'false'));
    paintRead();
  };

  chips.forEach((chip) => {
    chip.addEventListener('click', () => recolour(chip.dataset.palette), { signal: ac.signal });
  });

  if (chase) {
    chase.addEventListener('click', () => {
      const on = !root.classList.contains('is-chase');
      root.classList.toggle('is-chase', on);
      chase.setAttribute('aria-pressed', on ? 'true' : 'false');
    }, { signal: ac.signal });
  }

  const observer = 'ResizeObserver' in window ? new ResizeObserver(build) : null;
  if (observer) observer.observe(wire);
  window.addEventListener('resize', build, { signal: ac.signal });

  build();
  paintRead();

  return () => {
    ac.abort();
    if (observer) observer.disconnect();
    wire.innerHTML = '';
    bulbs = [];
    root.classList.remove('is-chase');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-fsl',
  componentName: 'FestiveStringLightsBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;
