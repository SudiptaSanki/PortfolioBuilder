import { define } from '../_kit.js';

/* 10 — Letterpress quoin lockup
   A forme of metal type held by two quoins. Locking drives the quoins in,
   pulls the letters together with a per-letter squash and a real impression,
   and the screw turns through 220°. The readout is the quoin travel in mm. */

export const meta = {
  slug: 'letterpress-quoin-lockup',
  name: 'Letterpress quoin lockup',
  group: 'ASCII & Kinetic Physics',
  blurb: 'A forme of type locked by two quoins: the wedges drive in, every letter squashes into the impression, the screw turns 220° and the quoin travel is read out in millimetres.',
  hint: 'click to lock · space toggles · enter pulls a proof'
};

const html = `
<div class="fx-lq" data-root>
  <div class="fx-lq__press" data-press tabindex="0" role="application" aria-label="A letterpress forme. Press Space or click the button to drive the quoins in and lock the type.">
    <span class="fx-lq__bed" aria-hidden="true"></span>
    <div class="fx-lq__forme">
      <span class="fx-lq__quoin fx-lq__quoin--l" data-quoin-l aria-hidden="true"><i></i></span>
      <div class="fx-lq__type" data-type>
        <span class="fx-lq__letter" data-letter>F</span>
        <span class="fx-lq__letter" data-letter>O</span>
        <span class="fx-lq__letter" data-letter>R</span>
        <span class="fx-lq__letter" data-letter>M</span>
        <span class="fx-lq__letter" data-letter>E</span>
      </div>
      <span class="fx-lq__quoin fx-lq__quoin--r" data-quoin-r aria-hidden="true"><i></i></span>
    </div>
    <span class="fx-lq__proof" data-proof aria-hidden="true"></span>
  </div>

  <div class="fx-lq__hud" aria-hidden="true">
    <span class="fx-lq__tag"><i></i>FORME · 5 LINES</span>
    <span class="fx-lq__read" data-read>QUOIN 0.0 MM · OPEN</span>
  </div>

  <div class="fx-lq__bar">
    <button class="fx-lq__button" type="button" data-toggle aria-pressed="false">Lock forme</button>
    <span class="fx-lq__measure" data-measure>0.0 MM</span>
  </div>

  <p class="fx-lq__hint">CLICK TO LOCK · SPACE TOGGLES · ENTER PULLS A PROOF · ARROWS NUDGE</p>
</div>
`;

const css = `
.fx-lq{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-lq,.fx-lq *,.fx-lq *::before,.fx-lq *::after{box-sizing:border-box}
.fx-lq__press{position:absolute;inset:0;display:grid;place-items:center;outline:none;cursor:pointer;
  padding:0 8%}
.fx-lq__press:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
.fx-lq__bed{position:absolute;inset:12% 7%;border:1px solid rgba(244,244,245,.09);border-radius:3px;
  background:
    linear-gradient(180deg,rgba(244,244,245,.035),transparent 30%),
    repeating-linear-gradient(90deg,rgba(244,244,245,.045) 0 1px,transparent 1px 34px),
    #0B0B0E}
.fx-lq__bed::after{content:"";position:absolute;inset:0;
  background:radial-gradient(70% 60% at 50% 46%,rgba(168,85,247,.1),transparent 74%)}
.fx-lq__forme{position:relative;display:flex;align-items:center;gap:14px;width:100%;
  justify-content:center;z-index:2}
.fx-lq__quoin{position:relative;flex:none;width:15px;height:56px;
  background:linear-gradient(150deg,#4C4C5A,#26262E 58%,#16161C);
  clip-path:polygon(0 0,100% 9%,100% 91%,0 100%);
  box-shadow:inset 0 0 0 1px rgba(244,244,245,.26),0 6px 14px rgba(0,0,0,.6);will-change:transform}
.fx-lq__quoin--r{transform:scaleX(-1)}
.fx-lq__quoin i{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px 0 0 -3.5px;
  border-radius:1px;background:linear-gradient(140deg,#B9BCC8,#4A4A55);
  box-shadow:inset 0 0 0 1px rgba(244,244,245,.22);will-change:transform}
.fx-lq__type{display:flex;align-items:baseline;justify-content:center;min-width:0}
.fx-lq__letter{display:inline-block;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;
  font-weight:600;font-size:clamp(34px,9cqw,64px);line-height:1;letter-spacing:-.02em;
  color:#F4F4F5;transform-origin:50% 72%;will-change:transform;
  text-shadow:0 1px 0 rgba(9,9,11,.9),0 -1px 0 rgba(255,255,255,.22),0 0 26px rgba(34,211,238,.18)}
.fx-lq__letter.is-inked{color:#EFFEFF;
  text-shadow:0 1px 0 rgba(9,9,11,.9),0 -1px 0 rgba(255,255,255,.3),0 0 30px rgba(34,211,238,.5),
    0 0 3px rgba(34,211,238,.7)}
.fx-lq__proof{position:absolute;inset:12% 7%;border-radius:3px;pointer-events:none;z-index:3;
  background:linear-gradient(100deg,rgba(244,244,245,.16),rgba(34,211,238,.1) 50%,rgba(244,244,245,0));
  opacity:0}
.fx-lq__proof.is-pulled{animation:fx-lq-proof .85s cubic-bezier(.3,.9,.2,1) both}
@keyframes fx-lq-proof{
  0%{opacity:0;transform:translateX(-22%)}
  26%{opacity:.85}
  100%{opacity:0;transform:translateX(22%)}
}
.fx-lq__hud{position:absolute;left:16px;right:16px;top:13px;z-index:4;display:flex;
  align-items:baseline;justify-content:space-between;gap:10px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-lq__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-lq__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-lq__read{color:#22D3EE;font-variant-numeric:tabular-nums}
.fx-lq__bar{position:absolute;left:16px;right:16px;bottom:30px;z-index:5;display:flex;
  align-items:center;gap:10px;justify-content:center}
.fx-lq__button{appearance:none;border:1px solid #22D3EE;background:#22D3EE;color:#04181C;
  font-family:inherit;font-size:11.5px;font-weight:600;letter-spacing:-.01em;padding:7px 14px;
  border-radius:2px;cursor:pointer;transition:background .2s,color .2s,transform .16s,box-shadow .2s}
.fx-lq__button:hover{background:#67E8F9;box-shadow:0 0 0 3px rgba(34,211,238,.16)}
.fx-lq__button:active{transform:scale(.97)}
.fx-lq__button:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-lq__button[aria-pressed="true"]{background:transparent;color:#22D3EE;border-color:rgba(34,211,238,.6)}
.fx-lq__measure{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8.5px;
  letter-spacing:.14em;color:#52525B;font-variant-numeric:tabular-nums}
.fx-lq__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:4}
@container (max-width:430px){
  .fx-lq__letter{font-size:clamp(30px,15cqw,52px)}
  .fx-lq__hint{display:none}
  .fx-lq__bar{bottom:26px}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="fx-lq__press absolute inset-0 grid cursor-pointer place-items-center px-[8%] outline-none" data-press tabindex="0" role="application" aria-label="A letterpress forme. Press Space or click the button to drive the quoins in and lock the type.">
    <span class="fx-lq__bed absolute inset-[12%_7%] rounded-sm border border-[#F4F4F517] bg-[#0B0B0E]" aria-hidden="true"></span>
    <div class="relative z-[2] flex w-full items-center justify-center gap-3.5">
      <span class="fx-lq__quoin h-14 w-[15px] flex-none" data-quoin-l aria-hidden="true"><i></i></span>
      <div class="fx-lq__type flex min-w-0 items-baseline justify-center" data-type>
        <span class="fx-lq__letter inline-block font-semibold leading-none tracking-[-0.02em] text-[#F4F4F5] [font-size:clamp(34px,9cqw,64px)]" data-letter>F</span>
        <span class="fx-lq__letter inline-block font-semibold leading-none tracking-[-0.02em] text-[#F4F4F5] [font-size:clamp(34px,9cqw,64px)]" data-letter>O</span>
        <span class="fx-lq__letter inline-block font-semibold leading-none tracking-[-0.02em] text-[#F4F4F5] [font-size:clamp(34px,9cqw,64px)]" data-letter>R</span>
        <span class="fx-lq__letter inline-block font-semibold leading-none tracking-[-0.02em] text-[#F4F4F5] [font-size:clamp(34px,9cqw,64px)]" data-letter>M</span>
        <span class="fx-lq__letter inline-block font-semibold leading-none tracking-[-0.02em] text-[#F4F4F5] [font-size:clamp(34px,9cqw,64px)]" data-letter>E</span>
      </div>
      <span class="fx-lq__quoin fx-lq__quoin--r h-14 w-[15px] flex-none scale-x-[-1]" data-quoin-r aria-hidden="true"><i></i></span>
    </div>
    <span class="fx-lq__proof pointer-events-none absolute inset-[12%_7%] z-[3] rounded-sm" data-proof aria-hidden="true"></span>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[4] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#22D3EE] shadow-[0_0_7px_#22D3EE]"></i>FORME · 5 LINES</span>
    <span class="text-[#22D3EE] [font-variant-numeric:tabular-nums]" data-read>QUOIN 0.0 MM · OPEN</span>
  </div>

  <div class="absolute inset-x-4 bottom-[30px] z-[5] flex items-center justify-center gap-2.5">
    <button class="cursor-pointer appearance-none rounded-sm border border-[#22D3EE] bg-[#22D3EE] px-3.5 py-[7px] text-[11.5px] font-semibold tracking-[-0.01em] text-[#04181C] transition hover:bg-[#67E8F9] active:scale-[0.97]" type="button" data-toggle aria-pressed="false">Lock forme</button>
    <span class="text-[8.5px] tracking-[0.14em] text-[#52525B] [font-variant-numeric:tabular-nums]" data-measure>0.0 MM</span>
  </div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[4] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">CLICK TO LOCK · SPACE TOGGLES · ENTER PULLS A PROOF · ARROWS NUDGE</p>
</div>
`;

const twCss = `
.fx-lq__press:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
.fx-lq__bed::after{content:"";position:absolute;inset:0;background:radial-gradient(70%_60%_at_50%_46%,rgba(168,85,247,0.1),transparent_74%)}
.fx-lq__quoin{position:relative;background:linear-gradient(150deg,#2A2A31,#17171B_60%,#101014);clip-path:polygon(0_0,100%_9%,100%_91%,0_100%);box-shadow:inset_0_0_0_1px_rgba(244,244,245,0.14);will-change:transform;--x:12px}
.fx-lq__quoin i{position:absolute;left:50%;top:50%;width:7px;height:7px;margin:-3.5px_0_0_-3.5px;border-radius:1px;background:linear-gradient(140deg,#6E6E7A,#2A2A31);box-shadow:inset_0_0_0_1px_rgba(244,244,245,0.22);will-change:transform}
.fx-lq__letter{transform-origin:50%_72%;will-change:transform;text-shadow:0_1px_0_rgba(9,9,11,0.9),0_-1px_0_rgba(255,255,255,0.22),0_0_26px_rgba(34,211,238,0.18)}
.fx-lq__letter.is-inked{color:#EFFEFF;text-shadow:0_1px_0_rgba(9,9,11,0.9),0_-1px_0_rgba(255,255,255,0.3),0_0_30px_rgba(34,211,238,0.5)}
.fx-lq__proof{background:linear-gradient(100deg,rgba(244,244,245,0.16),rgba(34,211,238,0.1)_50%,rgba(244,244,245,0));opacity:0}
.fx-lq__proof.is-pulled{animation:fx-lq-proof 0.85s cubic-bezier(0.3,0.9,0.2,1) both}
@keyframes fx-lq-proof{0%{opacity:0;transform:translateX(-22%)}26%{opacity:0.85}100%{opacity:0;transform:translateX(22%)}}
.fx-lq__button[aria-pressed="true"]{background:transparent;color:#22D3EE;border-color:rgba(34,211,238,0.6)}
`;

function setup(root) {
  const press = root.querySelector('[data-press]');
  const type = root.querySelector('[data-type]');
  const letters = Array.prototype.slice.call(root.querySelectorAll('[data-letter]'));
  const quoinL = root.querySelector('[data-quoin-l]');
  const quoinR = root.querySelector('[data-quoin-r]');
  const proof = root.querySelector('[data-proof]');
  const toggle = root.querySelector('[data-toggle]');
  const read = root.querySelector('[data-read]');
  const measure = root.querySelector('[data-measure]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let lock = 0;
  let target = 0;
  let raf = 0;

  function paint() {
    const gap = 13 - lock * 11.6;
    type.style.columnGap = gap.toFixed(2) + 'px';
    letters.forEach((letter, index) => {
      const wobble = Math.sin(index * 1.7) * lock * 3.4;
      const squash = 1 - lock * 0.07;
      letter.style.transform = 'translateY(' + wobble.toFixed(2) + 'px) scaleY(' + squash.toFixed(3) + ') rotate(' + (wobble * 0.16).toFixed(2) + 'deg)';
      letter.classList.toggle('is-inked', lock > 0.55);
    });
    quoinL.style.transform = 'translateX(' + (lock * 7).toFixed(2) + 'px)';
    quoinR.style.transform = 'scaleX(-1) translateX(' + (lock * 7).toFixed(2) + 'px)';
    const screw = quoinL.querySelector('i');
    if (screw) screw.style.transform = 'rotate(' + (lock * 220).toFixed(1) + 'deg)';
    const screwR = quoinR.querySelector('i');
    if (screwR) screwR.style.transform = 'rotate(' + (lock * 220).toFixed(1) + 'deg)';
    const mm = (lock * 8).toFixed(1);
    measure.textContent = mm + ' MM';
    read.textContent = 'QUOIN ' + mm + ' MM · ' + (target > 0.5 ? 'LOCKED' : 'OPEN');
  }

  function setLock(value) {
    target = value;
    toggle.setAttribute('aria-pressed', value > 0.5 ? 'true' : 'false');
    toggle.textContent = value > 0.5 ? 'Release forme' : 'Lock forme';
    if (reduce) {
      lock = value;
      paint();
    }
  }

  toggle.addEventListener('click', (event) => {
    event.stopPropagation();
    setLock(target > 0.5 ? 0 : 1);
    if (target > 0.5) pullProof();
  }, { signal });

  press.addEventListener('click', () => {
    setLock(target > 0.5 ? 0 : 1);
    if (target > 0.5) pullProof();
  }, { signal });

  function pullProof() {
    proof.classList.remove('is-pulled');
    void proof.offsetWidth;
    proof.classList.add('is-pulled');
  }

  press.addEventListener('keydown', (event) => {
    if (event.key === ' ' || event.key === 'Enter') {
      event.preventDefault();
      if (event.key === ' ' || event.target === press) {
        if (event.key === 'Enter') {
          pullProof();
          return;
        }
      }
      setLock(target > 0.5 ? 0 : 1);
      if (target > 0.5) pullProof();
    }
  }, { signal });

  function tick() {
    if (Math.abs(target - lock) > 0.001) {
      lock += (target - lock) * 0.16;
      if (Math.abs(target - lock) < 0.002) lock = target;
      paint();
    }
    raf = window.requestAnimationFrame(tick);
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-lq',
  componentName: 'LetterpressQuoin'
});

export const mount = component.mount;
export const code = component.code;
export default component;
