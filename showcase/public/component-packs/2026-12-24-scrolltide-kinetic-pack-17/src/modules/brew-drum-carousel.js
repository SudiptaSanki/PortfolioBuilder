import { define } from '../_kit.js';

/* 15 — Brew drum carousel
   Five brew-method cards arranged around a vertical drum (rotateY step 72°,
   translateZ radius). Dragging the drum rotates it with pointer capture;
   releasing or pressing Prev / Next springs the drum to the nearest detent
   with a tight overshoot and a scale pulse at each snap. The card facing the
   viewer brightens and takes aria-current. */

export const meta = {
  slug: 'brew-drum-carousel',
  name: 'Brew drum carousel',
  group: 'Tactile Cards & Media Controls',
  blurb: 'A rotating curved drum card switcher with a crisp snap detent. Five brew-method cards sit on a cylinder at 72° steps; drag the drum with the pointer or press Prev / Next and a spring carries it to the nearest detent with a tight overshoot and a one-frame scale pulse at the snap. The card facing the viewer brightens and takes aria-current; arrow keys work too.',
  hint: 'drag the drum sideways · or press Prev / Next · it snaps to the nearest detent'
};

const CARDS = [
  { name: 'Pour Over', tag: '01 · PAPER', spec: '22 g · 360 ml · 2:45', note: 'A slow spiral bloom, then three steady pours through a cone filter.' },
  { name: 'Cold Drip', tag: '02 · GLASS', spec: '40 g · 500 ml · 6 h', note: 'Ice water falls a drop at a time through a tower of glass beads.' },
  { name: 'French Press', tag: '03 · STEEL', spec: '30 g · 420 ml · 4:00', note: 'Full immersion, coarse ground, pressed with one even stroke.' },
  { name: 'Moka Pot', tag: '04 · BRASS', spec: '18 g · 160 ml · 1:50', note: 'Steam pressure lifts a short, dense shot up through the funnel.' },
  { name: 'Siphon', tag: '05 · VACUUM', spec: '26 g · 380 ml · 2:10', note: 'Vapour draws water upward, then the cloth filter pulls it back down.' }
];

const cardHtml = CARDS.map(function (c, i) {
  return '<article class="fx-bdc__card" data-card data-index="' + i + '" aria-label="' + c.name + '">' +
    '<span class="fx-bdc__ctag">' + c.tag + '</span>' +
    '<h4 class="fx-bdc__cname">' + c.name + '</h4>' +
    '<p class="fx-bdc__cspec">' + c.spec + '</p>' +
    '<p class="fx-bdc__cnote">' + c.note + '</p>' +
    '<span class="fx-bdc__cnum">' + String(i + 1).padStart(2, '0') + ' / 05</span>' +
  '</article>';
}).join('');

const html = `
<div class="fx-bdc__inner" data-root>
  <div class="fx-bdc__hud">
    <span class="fx-bdc__tag"><i aria-hidden="true"></i>BREW DRUM · CAROUSEL</span>
    <span class="fx-bdc__read" data-read>POUR OVER · 1 / 5 · SNAP 0°</span>
  </div>

  <div class="fx-bdc__stage" data-stage>
    <div class="fx-bdc__drum" data-drum>
${cardHtml}
    </div>
  </div>

  <div class="fx-bdc__controls">
    <button class="fx-bdc__btn" type="button" data-prev aria-label="Previous brew method">Prev</button>
    <span class="fx-bdc__dots" data-dots aria-hidden="true"><i class="is-on"></i><i></i><i></i><i></i><i></i></span>
    <button class="fx-bdc__btn" type="button" data-next aria-label="Next brew method">Next</button>
  </div>

  <p class="fx-bdc__hint">DRAG THE DRUM · 72° DETENTS · SPRING k 190 / d 17</p>
</div>
`;

const css = `
.fx-bdc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-bdc,.fx-bdc *,.fx-bdc *::before,.fx-bdc *::after{box-sizing:border-box}
.fx-bdc__inner{position:absolute;inset:0;overflow:hidden;background:radial-gradient(90% 85% at 50% 40%,#17132B 0%,#08090C 58%,#05060A 100%);touch-action:pan-y}
.fx-bdc__hud{position:absolute;left:14px;right:14px;top:13px;z-index:6;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-bdc__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(167,139,250,.38);background:rgba(8,9,12,.62);color:#A78BFA;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap;backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}
.fx-bdc__tag i{width:5px;height:5px;border-radius:50%;background:#A78BFA;box-shadow:0 0 9px #A78BFA}
.fx-bdc__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-bdc__stage{position:absolute;left:0;right:0;top:52px;bottom:74px;display:flex;align-items:center;justify-content:center;perspective:1100px;cursor:grab}
.fx-bdc__stage.is-drag{cursor:grabbing}
.fx-bdc__drum{position:relative;width:216px;height:248px;transform-style:preserve-3d}
.fx-bdc__drum.is-detent{animation:fx-bdc-detent .32s cubic-bezier(.3,1.5,.45,1)}
@keyframes fx-bdc-detent{0%{scale:1}34%{scale:1.035}100%{scale:1}}
.fx-bdc__card{position:absolute;inset:0;display:flex;flex-direction:column;padding:18px 18px 16px;border-radius:22px;border:1px solid rgba(244,244,241,.16);background:linear-gradient(165deg,rgba(38,32,64,.96),rgba(12,11,20,.98));box-shadow:inset 0 1px 0 rgba(255,255,255,.1),0 22px 44px rgba(0,0,0,.5);backface-visibility:hidden;opacity:.34;filter:saturate(.55) brightness(.72);transition:opacity .35s,filter .35s,border-color .35s,box-shadow .35s}
.fx-bdc__card[data-active="true"]{opacity:1;filter:none;border-color:rgba(167,139,250,.5);box-shadow:inset 0 1px 0 rgba(255,255,255,.14),0 26px 52px rgba(0,0,0,.55),0 0 36px rgba(167,139,250,.16)}
.fx-bdc__ctag{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.16em;color:#A3E635;margin-bottom:10px}
.fx-bdc__cname{margin:0 0 6px;font-size:24px;font-weight:600;letter-spacing:-.04em;line-height:1.05;color:#F4F4F1;text-wrap:balance}
.fx-bdc__cspec{margin:0 0 10px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.08em;color:#A78BFA}
.fx-bdc__cnote{margin:0;font-size:12.5px;line-height:1.55;color:#B9B3CC;text-wrap:pretty}
.fx-bdc__cnum{margin-top:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.1em;color:rgba(244,244,241,.45);font-variant-numeric:tabular-nums}
.fx-bdc__controls{position:absolute;left:14px;right:14px;bottom:20px;z-index:6;display:flex;align-items:center;justify-content:center;gap:12px}
.fx-bdc__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:78px;padding:0 16px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(14,17,24,.74);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-bdc__btn:active{transform:scale(.95)}
.fx-bdc__btn:focus-visible{outline:2px solid #A78BFA;outline-offset:3px}
@media (hover:hover){
  .fx-bdc__btn:hover{transform:translateY(-2px);border-color:rgba(167,139,250,.58);background:rgba(167,139,250,.16);color:#F4F4F1}
}
.fx-bdc__dots{display:inline-flex;align-items:center;gap:6px}
.fx-bdc__dots i{width:6px;height:6px;border-radius:50%;background:rgba(244,244,241,.22);transition:background .3s,transform .3s cubic-bezier(.2,1.6,.4,1)}
.fx-bdc__dots i.is-on{background:#A3E635;transform:scale(1.5);box-shadow:0 0 8px rgba(163,230,53,.6)}
.fx-bdc__hint{position:absolute;right:14px;bottom:6px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6);pointer-events:none;text-align:right}
@container (max-width:420px){
  .fx-bdc__hint,.fx-bdc__read{display:none}
  .fx-bdc__drum{width:168px;height:196px}
  .fx-bdc__cname{font-size:19px}
  .fx-bdc__cnote{font-size:11.5px;line-height:1.45}
  .fx-bdc__card{padding:14px 14px 12px;border-radius:18px}
}
@media (prefers-reduced-motion:reduce){
  .fx-bdc__btn,.fx-bdc__card{transition:none !important}
  .fx-bdc__drum.is-detent{animation:none !important}
}
`;

const cardTw = CARDS.map(function (c, i) {
  return '<article class="fx-bdc__card absolute inset-0 flex flex-col rounded-[22px] px-[18px] py-4" data-card data-index="' + i + '" aria-label="' + c.name + '">' +
    '<span class="fx-bdc__ctag mb-2.5 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.16em]">' + c.tag + '</span>' +
    '<h4 class="fx-bdc__cname m-0 mb-1.5 text-2xl font-semibold" data-name>' + c.name + '</h4>' +
    '<p class="fx-bdc__cspec m-0 mb-2.5 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.08em]">' + c.spec + '</p>' +
    '<p class="fx-bdc__cnote m-0">' + c.note + '</p>' +
    '<span class="fx-bdc__cnum mt-auto font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.1em]">' + String(i + 1).padStart(2, '0') + ' / 05</span>' +
  '</article>';
}).join('\n      ');

const twHtml = `
<div class="fx-bdc__inner absolute inset-0 overflow-hidden touch-pan-y" data-root>
  <div class="fx-bdc__hud pointer-events-none absolute inset-x-3.5 top-3 z-[6] flex items-center justify-between gap-2">
    <span class="fx-bdc__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>BREW DRUM · CAROUSEL</span>
    <span class="fx-bdc__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>POUR OVER · 1 / 5 · SNAP 0°</span>
  </div>

  <div class="fx-bdc__stage absolute inset-x-0 bottom-[74px] top-[52px] flex cursor-grab items-center justify-center" data-stage>
    <div class="fx-bdc__drum relative h-[248px] w-[216px]" data-drum>
      ${cardTw}
    </div>
  </div>

  <div class="fx-bdc__controls absolute inset-x-3.5 bottom-5 z-[6] flex items-center justify-center gap-3">
    <button class="fx-bdc__btn inline-flex min-h-11 min-w-[78px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-prev aria-label="Previous brew method">Prev</button>
    <span class="fx-bdc__dots inline-flex items-center gap-1.5" data-dots aria-hidden="true"><i class="is-on"></i><i></i><i></i><i></i><i></i></span>
    <button class="fx-bdc__btn inline-flex min-h-11 min-w-[78px] cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-next aria-label="Next brew method">Next</button>
  </div>

  <p class="fx-bdc__hint pointer-events-none absolute bottom-1.5 right-3.5 m-0 text-right font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">DRAG THE DRUM · 72° DETENTS · SPRING k 190 / d 17</p>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const drum = root.querySelector('[data-drum]');
  const readEl = root.querySelector('[data-read]');
  const prevBtn = root.querySelector('[data-prev]');
  const nextBtn = root.querySelector('[data-next]');
  const dots = Array.from(root.querySelectorAll('[data-dots] i'));
  const cards = Array.from(root.querySelectorAll('[data-card]'));
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const STEP = 72;
  const NAMES = Array.from(root.querySelectorAll('[data-card] .fx-bdc__cname')).map(function (el) { return el.textContent; });

  let angle = 0, vel = 0, target = 0;
  let dragging = false, dragStartX = 0, dragStartAngle = 0, moved = 0;
  let raf = 0, last = 0, alive = true, visible = true;
  let front = 0, lastSnap = 0;

  function layout() {
    const rect = root.getBoundingClientRect();
    const R = Math.max(150, Math.min(250, rect.width * 0.34));
    cards.forEach(function (card, i) {
      card.style.transform = 'rotateY(' + i * STEP + 'deg) translateZ(' + R.toFixed(0) + 'px)';
    });
  }

  function paint() {
    drum.style.transform = 'rotateY(' + angle.toFixed(2) + 'deg)';
    const f = ((Math.round(-angle / STEP) % 5) + 5) % 5;
    if (f !== front) {
      front = f;
      cards.forEach(function (card, i) {
        card.setAttribute('data-active', i === front ? 'true' : 'false');
        if (i === front) card.setAttribute('aria-current', 'true'); else card.removeAttribute('aria-current');
      });
      dots.forEach(function (d, i) { d.classList.toggle('is-on', i === front); });
    }
    readEl.textContent = NAMES[front].toUpperCase() + ' · ' + (front + 1) + ' / 5 · SNAP ' + Math.round(angle) + '°';
  }

  function snapPulse() {
    drum.classList.remove('is-detent');
    void drum.offsetWidth;
    drum.classList.add('is-detent');
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.034, Math.max(0.001, (now - last) / 1000));
    last = now;
    /* spring toward target */
    vel += ((target - angle) * 190 - vel * 17) * dt;
    angle += vel * dt;
    paint();
    const settled = Math.abs(target - angle) < 0.08 && Math.abs(vel) < 1.2;
    if (settled) {
      angle = target; vel = 0; paint();
      const snapped = Math.round(target / STEP);
      if (snapped !== lastSnap) { lastSnap = snapped; snapPulse(); }
      return;
    }
    if (Math.round(-angle / STEP) !== lastSnap && Math.abs(target - angle) < STEP * 0.3) {
      lastSnap = Math.round(-angle / STEP);
      if (!reduce) snapPulse();
    }
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce) { angle = target; vel = 0; paint(); const s = Math.round(target / STEP); if (s !== lastSnap) { lastSnap = s; } return; }
    if (raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function go(delta) {
    target = Math.round(target / STEP) * STEP - delta * STEP;
    lastSnap = Math.round(-target / STEP);
    start();
  }

  function onDown(e) {
    dragging = true;
    moved = 0;
    dragStartX = e.clientX;
    dragStartAngle = angle;
    stage.classList.add('is-drag');
    target = angle;
    if (raf) { window.cancelAnimationFrame(raf); raf = 0; }
    vel = 0;
    try { stage.setPointerCapture(e.pointerId); } catch (err) { /* ignore */ }
  }
  function onMove(e) {
    if (!dragging) return;
    const dx = e.clientX - dragStartX;
    moved = Math.max(moved, Math.abs(dx));
    angle = dragStartAngle + dx * 0.42;
    paint();
  }
  function onUp(e) {
    if (!dragging) return;
    dragging = false;
    stage.classList.remove('is-drag');
    try { stage.releasePointerCapture(e.pointerId); } catch (err) { /* ignore */ }
    if (moved < 4) {
      /* treat as a click: advance one card */
      target = Math.round(angle / STEP) * STEP - STEP;
    } else {
      target = Math.round(angle / STEP) * STEP;
    }
    lastSnap = Math.round(-target / STEP);
    start();
  }

  function onKey(e) {
    if (e.key === 'ArrowRight') { e.preventDefault(); go(1); }
    if (e.key === 'ArrowLeft') { e.preventDefault(); go(-1); }
  }

  prevBtn.addEventListener('click', function () { go(-1); });
  nextBtn.addEventListener('click', function () { go(1); });
  stage.addEventListener('pointerdown', onDown);
  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerup', onUp);
  stage.addEventListener('pointercancel', onUp);
  root.addEventListener('keydown', onKey);

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(function () { layout(); paint(); }); ro.observe(root); }
  else window.addEventListener('resize', layout);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) { visible = entry.isIntersecting; });
    }, { threshold: 0.01 });
    io.observe(root);
  }

  layout();
  cards.forEach(function (card, i) {
    card.setAttribute('data-active', i === 0 ? 'true' : 'false');
    if (i === 0) card.setAttribute('aria-current', 'true');
  });
  paint();

  return function () {
    alive = false;
    if (raf) window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    if (io) io.disconnect();
    window.removeEventListener('resize', layout);
    root.removeEventListener('keydown', onKey);
    stage.removeEventListener('pointerdown', onDown);
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerup', onUp);
    stage.removeEventListener('pointercancel', onUp);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bdc',
  componentName: 'BrewDrumCarousel'
});

export const mount = component.mount;
export const code = component.code;
export default component;
