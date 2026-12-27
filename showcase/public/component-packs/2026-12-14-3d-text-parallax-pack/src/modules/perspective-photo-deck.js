import { define } from '../_kit.js';

/* 19 — Perspective photo deck
   Four prints stacked in one perspective space. The top card lifts and the
   rest step back; drag, click or the arrows send the top card to the back.
   A circular badge floats in front of the stack on its own Z plane. */

export const meta = {
  slug: 'perspective-photo-deck',
  name: 'Perspective photo deck',
  group: 'Cutout Heroes',
  blurb: 'Four prints stacked in perspective, cycled by drag, click or arrow, with a circular cutout badge floating on its own Z plane above the deck.',
  hint: 'drag the deck or click the top print'
};

const CARDS = [
  { n: '01', label: 'GLASS', src: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?auto=format&amp;fit=crop&amp;w=460&amp;h=590&amp;q=74' },
  { n: '02', label: 'NIGHT', src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&amp;fit=crop&amp;w=460&amp;h=590&amp;q=74' },
  { n: '03', label: 'STREET', src: 'https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&amp;fit=crop&amp;w=460&amp;h=590&amp;q=74' },
  { n: '04', label: 'TIMBER', src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&amp;fit=crop&amp;w=460&amp;h=590&amp;q=74' }
];

const cards = CARDS.map((card) =>
  `      <figure class="fx-cd__card" data-card>
        <img loading="lazy" src="${card.src}" alt="${card.label} print" decoding="async" />
        <figcaption><b>${card.n}</b>${card.label}</figcaption>
      </figure>`
).join('\n');

const html = `
<div class="fx-cd" data-root>
  <div class="fx-cd__glow" aria-hidden="true"></div>
  <div class="fx-cd__stage" data-stage tabindex="0" role="img" aria-label="Perspective deck of four photographic prints with a floating circular badge">
    <div class="fx-cd__deck" data-deck>
${cards}
      <figure class="fx-cd__badge" aria-hidden="true">
        <img loading="lazy" src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=240&amp;h=240&amp;q=72" alt="" decoding="async" />
        <span>04</span>
      </figure>
    </div>
  </div>

  <div class="fx-cd__hud">
    <span class="fx-cd__tag">PERSPECTIVE DECK · 4 PRINTS</span>
    <span class="fx-cd__read" data-read>01 / 04</span>
  </div>

  <div class="fx-cd__nav">
    <button class="fx-cd__btn" type="button" data-prev aria-label="Send the back print forward">←</button>
    <button class="fx-cd__btn" type="button" data-next aria-label="Send the top print back">→</button>
  </div>
  <p class="fx-cd__hint">DRAG · CLICK · ARROWS · ONE CARD PER TURN</p>
</div>
`;

const css = `
.fx-cd{position:relative;width:100%;height:100%;overflow:hidden;background:radial-gradient(120% 110% at 50% 24%,#101C26 0%,#0D1117 50%,#070B10 100%);
  color:#F1F5F9;font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-cd *,.fx-cd *::before,.fx-cd *::after{box-sizing:border-box}
.fx-cd__glow{position:absolute;left:50%;top:48%;width:66cqw;height:44cqw;margin:-22cqw 0 0 -33cqw;border-radius:50%;
  background:radial-gradient(ellipse at center,rgba(6,182,212,.18),transparent 68%);filter:blur(18px);pointer-events:none}
.fx-cd__stage{position:absolute;inset:0;perspective:1100px;perspective-origin:50% 44%;cursor:grab;touch-action:pan-y;outline:none}
.fx-cd__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-cd__stage.is-drag{cursor:grabbing}
.fx-cd__deck{position:absolute;left:50%;top:47%;width:0;height:0;transform-style:preserve-3d}
.fx-cd__card{position:absolute;left:0;top:0;margin:0;width:clamp(132px,29cqw,214px);aspect-ratio:3/3.9;
  border-radius:5px;overflow:hidden;background:#0B141C;border:1px solid rgba(241,245,249,.2);
  box-shadow:0 26px 50px rgba(0,0,0,.62);transform-style:preserve-3d;will-change:transform;
  transition:transform .6s cubic-bezier(.16,1,.3,1),opacity .4s}
.fx-cd__card img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(.82) contrast(1.06)}
.fx-cd__card::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,transparent 50%,rgba(4,8,12,.86))}
.fx-cd__card figcaption{position:absolute;left:10px;bottom:9px;right:10px;z-index:2;display:flex;align-items:baseline;gap:6px;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.16em;color:#DCEBF2}
.fx-cd__card figcaption b{color:#06B6D4;font-weight:400}
.fx-cd__card.is-top{border-color:rgba(6,182,212,.6)}
.fx-cd__badge{position:absolute;left:clamp(96px,21cqw,158px);top:-58px;margin:0;width:76px;height:76px;border-radius:50%;
  padding:3px;background:#0B1118;border:1px solid rgba(165,243,252,.55);transform:translateZ(120px);
  box-shadow:0 18px 32px rgba(0,0,0,.6);animation:fx-cd-bob 7s ease-in-out infinite}
.fx-cd__badge img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;filter:saturate(.9)}
.fx-cd__badge span{position:absolute;left:50%;bottom:-13px;transform:translateX(-50%);
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.14em;color:#A5F3FC}
@keyframes fx-cd-bob{0%,100%{transform:translateZ(120px) translateY(0)}50%{transform:translateZ(120px) translateY(-7px)}}
.fx-cd__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none;z-index:5}
.fx-cd__tag,.fx-cd__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-cd__tag{color:#A5F3FC}
.fx-cd__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-cd__nav{position:absolute;left:16px;right:16px;bottom:28px;z-index:5;display:flex;justify-content:center;gap:6px}
.fx-cd__btn{appearance:none;border:1px solid rgba(241,245,249,.22);background:rgba(8,13,19,.7);color:#93A3B5;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:10px;padding:4px 12px;border-radius:2px;cursor:pointer;
  transition:color .2s,border-color .2s}
.fx-cd__btn:hover{color:#F1F5F9;border-color:rgba(6,182,212,.55)}
.fx-cd__btn:focus-visible{outline:2px solid #06B6D4;outline-offset:2px}
.fx-cd__hint{position:absolute;left:16px;right:16px;bottom:11px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){
  .fx-cd__badge{animation:none}
  .fx-cd__card{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="pointer-events-none absolute left-1/2 top-[48%] h-[44cqw] w-[66cqw] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(6,182,212,0.18),transparent_68%)] blur-[18px]" aria-hidden="true"></div>

  <div class="absolute inset-0 cursor-grab outline-none [perspective:1100px] [perspective-origin:50%_44%] [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="Perspective deck of four photographic prints with a floating circular badge">
    <div class="fx-cd__deck absolute left-1/2 top-[47%] h-0 w-0 [transform-style:preserve-3d]" data-deck>
${cards}
      <figure class="fx-cd__badge" aria-hidden="true">
        <img loading="lazy" src="https://images.unsplash.com/photo-1505142468610-359e7d316be0?auto=format&amp;fit=crop&amp;w=240&amp;h=240&amp;q=72" alt="" decoding="async" />
        <span>04</span>
      </figure>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[5] flex items-baseline justify-between gap-2.5">
    <span class="fx-cd__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">PERSPECTIVE DECK · 4 PRINTS</span>
    <span class="fx-cd__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>01 / 04</span>
  </div>

  <div class="absolute inset-x-4 bottom-7 z-[5] flex justify-center gap-1.5">
    <button class="fx-cd__btn" type="button" data-prev aria-label="Send the back print forward">←</button>
    <button class="fx-cd__btn" type="button" data-next aria-label="Send the top print back">→</button>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-2.5 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">DRAG · CLICK · ARROWS · ONE CARD PER TURN</p>
</div>
`;

const twCss = `
.fx-cd__stage:focus-visible{outline:2px solid #06B6D4;outline-offset:-6px}
.fx-cd__stage.is-drag{cursor:grabbing}
.fx-cd__card{position:absolute;left:0;top:0;margin:0;width:clamp(132px,29cqw,214px);aspect-ratio:3/3.9;border-radius:5px;overflow:hidden;background:#0B141C;border:1px solid rgba(241,245,249,0.2);box-shadow:0 26px 50px rgba(0,0,0,0.62);transform-style:preserve-3d;will-change:transform;transition:transform 0.6s cubic-bezier(0.16,1,0.3,1),opacity 0.4s}
.fx-cd__card img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(0.82) contrast(1.06)}
.fx-cd__card::after{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,transparent_50%,rgba(4,8,12,0.86))}
.fx-cd__card figcaption{position:absolute;left:10px;bottom:9px;right:10px;z-index:2;display:flex;align-items:baseline;gap:6px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;color:#DCEBF2}
.fx-cd__card figcaption b{color:#06B6D4;font-weight:400}
.fx-cd__card.is-top{border-color:rgba(6,182,212,0.6)}
.fx-cd__badge{position:absolute;left:clamp(96px,21cqw,158px);top:-58px;margin:0;width:76px;height:76px;border-radius:50%;padding:3px;background:#0B1118;border:1px solid rgba(165,243,252,0.55);transform:translateZ(120px);box-shadow:0 18px 32px rgba(0,0,0,0.6);animation:fx-cd-bob 7s ease-in-out infinite}
.fx-cd__badge img{display:block;width:100%;height:100%;border-radius:50%;object-fit:cover;filter:saturate(0.9)}
@keyframes fx-cd-bob{0%,100%{transform:translateZ(120px) translateY(0)}50%{transform:translateZ(120px) translateY(-7px)}}
.fx-cd__btn{appearance:none;border:1px solid rgba(241,245,249,0.22);background:rgba(8,13,19,0.7);color:#93A3B5;font-family:ui-monospace,Menlo,monospace;font-size:10px;padding:4px 12px;border-radius:2px;cursor:pointer}
@media (prefers-reduced-motion:reduce){.fx-cd__badge{animation:none}.fx-cd__card{transition:none}}
`;

function setup(root) {
  const CARDS = [{ n: '01' }, { n: '02' }, { n: '03' }, { n: '04' }];
  const stage = root.querySelector('[data-stage]');
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const total = cards.length;
  let index = 0;
  let drag = false;
  let sx = 0;
  let moved = 0;

  function paint() {
    cards.forEach((card, i) => {
      const d = (i - index + total) % total;
      const y = d * 16;
      const z = -d * 62;
      const rotate = d * 6;
      const scale = 1 - d * 0.045;
      card.style.transform = 'translate(-50%,-50%) translate3d(' + (d * 26).toFixed(1) + 'px,' + y.toFixed(1) + 'px,' + z.toFixed(1) + 'px) rotateZ(' + rotate.toFixed(1) + 'deg) scale(' + scale.toFixed(3) + ')';
      card.style.opacity = String(1 - d * 0.16);
      card.style.zIndex = String(total - d);
      card.classList.toggle('is-top', d === 0);
    });
    read.textContent = CARDS[index].n + ' / 04';
  }

  function cycle(direction) {
    index = (index + direction + total) % total;
    paint();
  }

  stage.addEventListener('pointerdown', (event) => {
    drag = true;
    sx = event.clientX;
    moved = 0;
    stage.classList.add('is-drag');
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(event.pointerId); } catch (error) { /* synthetic pointer */ }
    }
  }, { signal });

  stage.addEventListener('pointermove', (event) => {
    if (!drag) return;
    moved = event.clientX - sx;
  }, { signal });

  function end() {
    if (!drag) return;
    drag = false;
    stage.classList.remove('is-drag');
    if (Math.abs(moved) > 36) cycle(moved < 0 ? 1 : -1);
    else if (Math.abs(moved) < 6) cycle(1);
    moved = 0;
  }
  stage.addEventListener('pointerup', end, { signal });
  stage.addEventListener('pointercancel', end, { signal });

  stage.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') cycle(-1);
    else if (event.key === 'ArrowRight') cycle(1);
    else return;
    event.preventDefault();
  }, { signal });

  root.querySelector('[data-next]').addEventListener('click', () => cycle(1), { signal });
  root.querySelector('[data-prev]').addEventListener('click', () => cycle(-1), { signal });

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cd',
  componentName: 'PerspectivePhotoDeck'
});

export const mount = component.mount;
export const code = component.code;
export default component;
