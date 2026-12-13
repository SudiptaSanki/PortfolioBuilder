import { define } from '../_kit.js';

/* 10 — Isometric stack deck
   Four plates lie on an isometric desk. Next lifts the top plate, drops it to
   the bottom of the stack and brings the one beneath it forward. */

export const meta = {
  slug: 'isometric-stack-deck',
  name: 'Isometric stack deck',
  group: '3D Tilt & Depth Cards',
  blurb: 'Four plates on an isometric desk. Next lifts the top plate away, drops it under the stack and brings the one beneath it forward.',
  hint: 'cycle the deck'
};

const plates = [
  ['North', 'TERRAIN · 24'],
  ['East', 'COAST · 18'],
  ['South', 'PLAIN · 31'],
  ['West', 'RIDGE · 12']
];

const html = `
<div class="gx-isd__stage" data-stage>
  <div class="gx-isd__hud"><span>DECK / 10</span><span data-read>01 / 04</span></div>
  <div class="gx-isd__scene">
    <div class="gx-isd__deck" data-deck>
${plates.map(([name, meta2], i) => `      <button class="gx-isd__plate" type="button" data-plate data-name="${name}" data-index="${i}" tabindex="${i === 0 ? '0' : '-1'}">
        <span class="gx-isd__top"><i>${String(i + 1).padStart(2, '0')}</i><strong>${name}</strong></span>
        <span class="gx-isd__meta">${meta2}</span>
        <span class="gx-isd__grid" aria-hidden="true"></span>
      </button>`).join('\n')}
    </div>
  </div>
  <div class="gx-isd__foot">
    <button type="button" data-prev aria-label="Previous plate">←</button>
    <span data-title>North</span>
    <span class="gx-isd__dots" data-dots aria-hidden="true"><b></b><b></b><b></b><b></b></span>
    <button type="button" data-next aria-label="Next plate">→</button>
  </div>
</div>
`;

const css = `
.gx-isd{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(90% 90% at 50% 120%,#1B1B1B 0%,#101010 55%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-isd *,.gx-isd *::before,.gx-isd *::after{box-sizing:border-box}
.gx-isd__stage{position:absolute;inset:0}
.gx-isd__hud,.gx-isd__foot{position:absolute;left:20px;right:20px;display:flex;align-items:center;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;color:#767771;z-index:4}
.gx-isd__hud{top:15px}
.gx-isd__hud [data-read]{color:#FF6A3D}
.gx-isd__foot{bottom:13px}
.gx-isd__foot [data-title]{color:#ECEAE3;font-size:9px;letter-spacing:.14em}
.gx-isd__dots{display:flex;gap:4px}
.gx-isd__dots b{display:block;width:12px;height:2px;background:rgba(236,234,227,.16);transition:background .3s,width .3s}
.gx-isd__dots b.is-on{background:#FF6A3D;width:22px}
.gx-isd__foot button{width:30px;height:30px;display:grid;place-items:center;border:1px solid rgba(236,234,227,.18);border-radius:50%;
  background:transparent;color:#ECEAE3;font-size:13px;line-height:1;cursor:pointer;transition:background .25s,color .25s,border-color .25s}
.gx-isd__foot button:hover{background:#ECEAE3;color:#0E0E0E;border-color:#ECEAE3}
.gx-isd__foot button:focus-visible{outline:none;box-shadow:0 0 0 2px rgba(255,106,61,.4)}
.gx-isd__scene{position:absolute;inset:0;display:grid;place-items:center;padding:44px 20px;
  perspective:1250px;perspective-origin:50% 42%}
.gx-isd__deck{position:relative;width:258px;height:176px;transform-style:preserve-3d;
  transform:translateY(26px) rotateX(54deg) rotateZ(-40deg)}
.gx-isd__plate{position:absolute;left:50%;top:50%;width:244px;height:156px;margin:-78px 0 0 -122px;padding:0;border:0;
  border-radius:4px;background:linear-gradient(150deg,#2C2C2C,#1A1A1A 74%);cursor:pointer;text-align:left;
  border:1px solid rgba(236,234,227,.28);box-shadow:-18px 22px 34px rgba(0,0,0,.62);
  transition:transform .74s cubic-bezier(.6,.02,.26,1),opacity .5s,box-shadow .5s;transform-style:preserve-3d}
.gx-isd__plate:nth-child(2n){background:linear-gradient(150deg,#252525,#161616 74%)}
.gx-isd__plate::after{content:"";position:absolute;inset:0;border-radius:4px;pointer-events:none;
  background:linear-gradient(180deg,rgba(236,234,227,.08),transparent 46%)}
.gx-isd__plate:hover{border-color:rgba(255,106,61,.5)}
.gx-isd__plate.is-front{background:linear-gradient(150deg,#3E261C,#1D1512 76%);border-color:rgba(255,106,61,.6);
  box-shadow:-18px 22px 40px rgba(0,0,0,.68),0 0 24px rgba(255,106,61,.1)}
.gx-isd__plate.is-front .gx-isd__top strong{color:#FFF4EE}
.gx-isd__plate.is-front .gx-isd__meta{color:#C7A899}
.gx-isd__plate:focus-visible{outline:1px solid #FF6A3D}
.gx-isd__top{position:absolute;left:11px;top:9px;display:flex;align-items:baseline;gap:7px;z-index:2}
.gx-isd__top i{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;font-style:normal;color:#FF6A3D}
.gx-isd__top strong{font-size:16px;font-weight:500;letter-spacing:-.03em;color:#F5F3ED}
.gx-isd__meta{position:absolute;left:11px;bottom:9px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.14em;color:#9A9B95}
.gx-isd__grid{position:absolute;inset:0;border-radius:4px;opacity:.5;
  background-image:linear-gradient(rgba(236,234,227,.05) 1px,transparent 1px),linear-gradient(90deg,rgba(236,234,227,.05) 1px,transparent 1px);
  background-size:22px 22px}
@media (max-width:480px){.gx-isd__deck{transform:translateY(18px) rotateX(54deg) rotateZ(-40deg) scale(.8)}}
`;

const twHtml = `
<div class="gx-isd relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="pointer-events-none absolute inset-x-5 top-4 z-[4] flex justify-between font-mono text-[8px] tracking-[0.16em] text-[#767771]"><span>DECK / 10</span><span class="text-[#FF6A3D]" data-read>01 / 04</span></div>
  <div class="absolute inset-0 grid place-items-center px-5 py-11 [perspective:1250px] [perspective-origin:50%_42%]">
    <div class="relative h-[176px] w-[258px] translate-y-[26px] [transform-style:preserve-3d] [transform:rotateX(54deg)_rotateZ(-40deg)]" data-deck>
      <button class="absolute left-1/2 top-1/2 -ml-[122px] -mt-[78px] h-[156px] w-[244px] rounded border border-[rgba(236,234,227,0.28)] bg-[linear-gradient(150deg,#303030,#1B1B1B_74%)] text-left shadow-[-18px_22px_34px_rgba(0,0,0,0.62)] transition-transform duration-700" type="button" data-plate data-name="North" data-index="0" tabindex="0">
        <span class="absolute left-[11px] top-[9px] z-[2] flex items-baseline gap-[7px]"><i class="font-mono text-[7.5px] not-italic tracking-[0.12em] text-[#FF6A3D]">01</i><strong class="text-base font-medium tracking-[-0.03em] text-[#F5F3ED]">North</strong></span>
        <span class="absolute bottom-[9px] left-[11px] font-mono text-[7px] tracking-[0.14em] text-[#9A9B95]">TERRAIN · 24</span>
        <span class="absolute inset-0 rounded bg-[linear-gradient(rgba(236,234,227,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(236,234,227,0.05)_1px,transparent_1px)] bg-[length:22px_22px] opacity-50" aria-hidden="true"></span>
      </button>
      <button class="absolute left-1/2 top-1/2 -ml-[122px] -mt-[78px] h-[156px] w-[244px] rounded border border-[rgba(236,234,227,0.28)] bg-[linear-gradient(150deg,#292929,#181818_74%)] text-left shadow-[-18px_22px_34px_rgba(0,0,0,0.62)] transition-transform duration-700" type="button" data-plate data-name="East" data-index="1" tabindex="-1">
        <span class="absolute left-[11px] top-[9px] z-[2] flex items-baseline gap-[7px]"><i class="font-mono text-[7.5px] not-italic tracking-[0.12em] text-[#FF6A3D]">02</i><strong class="text-base font-medium tracking-[-0.03em] text-[#F5F3ED]">East</strong></span>
        <span class="absolute bottom-[9px] left-[11px] font-mono text-[7px] tracking-[0.14em] text-[#9A9B95]">COAST · 18</span>
        <span class="absolute inset-0 rounded bg-[linear-gradient(rgba(236,234,227,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(236,234,227,0.05)_1px,transparent_1px)] bg-[length:22px_22px] opacity-50" aria-hidden="true"></span>
      </button>
      <button class="absolute left-1/2 top-1/2 -ml-[122px] -mt-[78px] h-[156px] w-[244px] rounded border border-[rgba(236,234,227,0.28)] bg-[linear-gradient(150deg,#303030,#1B1B1B_74%)] text-left shadow-[-18px_22px_34px_rgba(0,0,0,0.62)] transition-transform duration-700" type="button" data-plate data-name="South" data-index="2" tabindex="-1">
        <span class="absolute left-[11px] top-[9px] z-[2] flex items-baseline gap-[7px]"><i class="font-mono text-[7.5px] not-italic tracking-[0.12em] text-[#FF6A3D]">03</i><strong class="text-base font-medium tracking-[-0.03em] text-[#F5F3ED]">South</strong></span>
        <span class="absolute bottom-[9px] left-[11px] font-mono text-[7px] tracking-[0.14em] text-[#9A9B95]">PLAIN · 31</span>
        <span class="absolute inset-0 rounded bg-[linear-gradient(rgba(236,234,227,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(236,234,227,0.05)_1px,transparent_1px)] bg-[length:22px_22px] opacity-50" aria-hidden="true"></span>
      </button>
      <button class="absolute left-1/2 top-1/2 -ml-[122px] -mt-[78px] h-[156px] w-[244px] rounded border border-[rgba(236,234,227,0.28)] bg-[linear-gradient(150deg,#292929,#181818_74%)] text-left shadow-[-18px_22px_34px_rgba(0,0,0,0.62)] transition-transform duration-700" type="button" data-plate data-name="West" data-index="3" tabindex="-1">
        <span class="absolute left-[11px] top-[9px] z-[2] flex items-baseline gap-[7px]"><i class="font-mono text-[7.5px] not-italic tracking-[0.12em] text-[#FF6A3D]">04</i><strong class="text-base font-medium tracking-[-0.03em] text-[#F5F3ED]">West</strong></span>
        <span class="absolute bottom-[9px] left-[11px] font-mono text-[7px] tracking-[0.14em] text-[#9A9B95]">RIDGE · 12</span>
        <span class="absolute inset-0 rounded bg-[linear-gradient(rgba(236,234,227,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(236,234,227,0.05)_1px,transparent_1px)] bg-[length:22px_22px] opacity-50" aria-hidden="true"></span>
      </button>
    </div>
  </div>
  <div class="absolute inset-x-5 bottom-3 z-[4] flex items-center justify-between font-mono text-[8px] tracking-[0.16em] text-[#767771]">
    <button class="grid h-[30px] w-[30px] place-items-center rounded-full border border-[rgba(236,234,227,0.18)] text-[13px] text-[#ECEAE3] transition-colors hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-prev aria-label="Previous plate">←</button>
    <span class="text-[9px] tracking-[0.14em] text-[#ECEAE3]" data-title>North</span>
    <span class="flex gap-1" data-dots aria-hidden="true"><b class="block h-0.5 w-3 bg-[#FF6A3D]"></b><b class="block h-0.5 w-3 bg-[rgba(236,234,227,0.16)]"></b><b class="block h-0.5 w-3 bg-[rgba(236,234,227,0.16)]"></b><b class="block h-0.5 w-3 bg-[rgba(236,234,227,0.16)]"></b></span>
    <button class="grid h-[30px] w-[30px] place-items-center rounded-full border border-[rgba(236,234,227,0.18)] text-[13px] text-[#ECEAE3] transition-colors hover:bg-[#ECEAE3] hover:text-[#0E0E0E]" type="button" data-next aria-label="Next plate">→</button>
  </div>
</div>
`;

const twCss = `
.gx-isd [data-plate]{transform-style:preserve-3d}
.gx-isd [data-dots] b.is-on{background:#FF6A3D;width:22px}
.gx-isd [data-plate].is-front{background:linear-gradient(150deg,#3E261C,#1D1512_76%);border-color:rgba(255,106,61,0.6)}
.gx-isd [data-plate].is-front strong{color:#FFF4EE}
`;

function setup(root) {
  const plateEls = Array.from(root.querySelectorAll('[data-plate]'));
  const next = root.querySelector('[data-next]');
  const prev = root.querySelector('[data-prev]');
  const read = root.querySelector('[data-read]');
  const title = root.querySelector('[data-title]');
  const dots = Array.from(root.querySelectorAll('[data-dots] b'));
  if (!plateEls.length) return () => {};
  const ac = new AbortController();
  let order = plateEls.slice();
  let step = 0;

  const paint = (animate) => {
    order.forEach((plate, position) => {
      const depth = (order.length - 1 - position) * 34;
      plate.style.transition = animate === false ? 'none' : '';
      plate.style.transform = 'translateZ(' + depth + 'px)';
      plate.style.zIndex = String(60 - position);
      plate.style.opacity = String(1 - position * 0.08);
      plate.classList.toggle('is-front', position === 0);
      plate.setAttribute('aria-hidden', position === 0 ? 'false' : 'true');
      plate.tabIndex = position === 0 ? 0 : -1;
    });
    if (read) read.textContent = String(step + 1).padStart(2, '0') + ' / 04';
    if (title) title.textContent = order[0].getAttribute('data-name') || '';
    dots.forEach((dot, index) => dot.classList.toggle('is-on', index === step));
  };

  const advance = (direction) => {
    if (direction > 0) {
      order.push(order.shift());
      step = (step + 1) % order.length;
    } else {
      order.unshift(order.pop());
      step = (step + order.length - 1) % order.length;
    }
    paint();
  };

  if (next) next.addEventListener('click', () => advance(1), { signal: ac.signal });
  if (prev) prev.addEventListener('click', () => advance(-1), { signal: ac.signal });

  plateEls.forEach((plate) => {
    plate.addEventListener('click', () => {
      if (order[0] !== plate) {
        const at = order.indexOf(plate);
        order = [plate].concat(order.slice(0, at), order.slice(at + 1));
        step = parseInt(plate.getAttribute('data-index'), 10) || 0;
        if (read) read.textContent = String(step + 1).padStart(2, '0') + ' / 04';
        paint();
        return;
      }
      advance(1);
    }, { signal: ac.signal });
    plate.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); advance(1); }
    }, { signal: ac.signal });
  });

  paint(false);

  return () => {
    ac.abort();
    plateEls.forEach((plate) => {
      plate.style.transform = '';
      plate.style.zIndex = '';
      plate.style.opacity = '';
      plate.style.transition = '';
      plate.classList.remove('is-front');
      plate.removeAttribute('aria-hidden');
    });
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-isd',
  componentName: 'IsometricStackDeck'
});

export const mount = component.mount;
export const code = component.code;
export default component;
