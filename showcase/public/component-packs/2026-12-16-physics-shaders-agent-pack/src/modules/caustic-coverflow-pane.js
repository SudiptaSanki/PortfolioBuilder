import { define } from '../_kit.js';

/* 11 — Caustic coverflow pane
   A coverflow on a glass rail with a caustic network crossed over it: four
   drifting light cells in screen blend, refracted by the pane they sit on.
   Drag, use the arrows or click a pane; the active plate carries the
   brightest caustic and the rail tilts with it. */

export const meta = {
  slug: 'caustic-coverflow-pane',
  name: 'Caustic coverflow pane',
  group: 'ASCII & Kinetic Physics',
  blurb: 'A coverflow on a glass rail with a drifting caustic network crossed over it in screen blend. Drag, arrow or click a pane; the active plate takes the brightest caustic.',
  hint: 'drag the rail · arrows step · click a pane'
};

const PHOTOS = [
  { src: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&amp;fit=crop&amp;w=420&amp;h=530&amp;q=74', label: 'ALPINE', code: '01', alt: 'A ridge line under low cloud' },
  { src: 'https://images.unsplash.com/photo-1509316785289-025f5b846b35?auto=format&amp;fit=crop&amp;w=420&amp;h=530&amp;q=74', label: 'DUNE', code: '02', alt: 'Sunlit dune crest' },
  { src: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&amp;fit=crop&amp;w=420&amp;h=530&amp;q=74', label: 'CANOPY', code: '03', alt: 'Light through a forest canopy' },
  { src: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&amp;fit=crop&amp;w=420&amp;h=530&amp;q=74', label: 'CITY', code: '04', alt: 'A city skyline at dusk' },
  { src: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&amp;fit=crop&amp;w=420&amp;h=530&amp;q=74', label: 'SUMMIT', code: '05', alt: 'A snow-covered summit at night' }
];

const cardsHtml = PHOTOS.map((photo) => `
      <figure class="fx-cc__card" data-card>
        <img class="fx-cc__photo" loading="lazy" decoding="async" src="${photo.src}" alt="${photo.alt}" />
        <span class="fx-cc__glass" aria-hidden="true"></span>
        <figcaption class="fx-cc__cap"><b>${photo.code}</b><span>${photo.label}</span></figcaption>
      </figure>`).join('');

const html = `
<div class="fx-cc" data-root>
  <div class="fx-cc__room" aria-hidden="true"></div>
  <div class="fx-cc__stage" data-stage tabindex="0" role="application" aria-label="Caustic coverflow. Drag left or right, use the arrow keys, or click a pane to bring it forward.">
    <div class="fx-cc__rail" data-rail>${cardsHtml}
    </div>
  </div>
  <span class="fx-cc__caustic" aria-hidden="true"></span>
  <span class="fx-cc__vignette" aria-hidden="true"></span>

  <div class="fx-cc__hud" aria-hidden="true">
    <span class="fx-cc__tag"><i></i>CAUSTIC · 4 CELLS</span>
    <span class="fx-cc__read" data-read>PANE 03 / 05</span>
  </div>

  <div class="fx-cc__dots" data-dots></div>

  <p class="fx-cc__hint">DRAG THE RAIL · ARROWS STEP · CLICK A PANE · ENTER OPENS</p>
</div>
`;

const css = `
.fx-cc{position:relative;width:100%;height:100%;overflow:hidden;background:#09090B;color:#F4F4F5;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size;isolation:isolate}
.fx-cc,.fx-cc *,.fx-cc *::before,.fx-cc *::after{box-sizing:border-box}
.fx-cc__room{position:absolute;inset:0;
  background:radial-gradient(70% 62% at 50% 42%,rgba(168,85,247,.14),transparent 68%),
    radial-gradient(52% 48% at 24% 74%,rgba(34,211,238,.12),transparent 72%),#09090B}
.fx-cc__stage{position:absolute;inset:0;display:grid;place-items:center;perspective:1200px;
  perspective-origin:50% 50%;outline:none;cursor:grab}
.fx-cc__stage:active{cursor:grabbing}
.fx-cc__stage:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
.fx-cc__rail{position:relative;width:min(52%,224px);aspect-ratio:0.79;
  transform-style:preserve-3d;will-change:transform}
.fx-cc__card{position:absolute;inset:0;margin:0;border-radius:5px;overflow:hidden;
  border:1px solid rgba(244,244,245,.16);box-shadow:0 18px 44px rgba(0,0,0,.62);
  transform-style:preserve-3d;transition:transform .52s cubic-bezier(.16,1,.3,1),opacity .42s,filter .42s;
  will-change:transform;cursor:pointer;backface-visibility:hidden}
.fx-cc__photo{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
.fx-cc__glass{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(158deg,rgba(255,255,255,.18),transparent 34%),
    radial-gradient(64% 52% at 74% 18%,rgba(34,211,238,.24),transparent 70%);
  mix-blend-mode:screen;opacity:.5}
.fx-cc__cap{position:absolute;left:0;right:0;bottom:0;display:flex;align-items:baseline;
  justify-content:space-between;gap:6px;padding:7px 8px 6px;
  background:linear-gradient(to top,rgba(9,9,11,.9),rgba(9,9,11,0))}
.fx-cc__cap b{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  font-weight:400;letter-spacing:.16em;color:#22D3EE}
.fx-cc__cap span{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.16em;color:rgba(244,244,245,.82)}
.fx-cc__caustic{position:absolute;inset:-18%;pointer-events:none;z-index:3;mix-blend-mode:screen;
  opacity:.68;filter:blur(7px);
  background:
    radial-gradient(closest-side,rgba(159,239,255,.34),transparent 72%) 12% 22%/42% 46% no-repeat,
    radial-gradient(closest-side,rgba(244,244,245,.26),transparent 70%) 66% 12%/36% 40% no-repeat,
    radial-gradient(closest-side,rgba(168,85,247,.3),transparent 74%) 74% 66%/46% 48% no-repeat,
    radial-gradient(closest-side,rgba(34,211,238,.26),transparent 72%) 26% 78%/40% 42% no-repeat;
  animation:fx-cc-caustic 17s ease-in-out infinite alternate}
@keyframes fx-cc-caustic{
  0%{transform:translate3d(-2%,-1%,0) scale(1.02)}
  50%{transform:translate3d(3%,2%,0) scale(1.08)}
  100%{transform:translate3d(-1%,3%,0) scale(1.03)}
}
.fx-cc__vignette{position:absolute;inset:0;pointer-events:none;z-index:4;
  background:radial-gradient(84% 78% at 50% 48%,transparent 44%,rgba(9,9,11,.66) 92%,rgba(9,9,11,.95) 100%)}
.fx-cc__hud{position:absolute;left:16px;right:16px;top:13px;z-index:6;display:flex;
  align-items:baseline;justify-content:space-between;gap:10px;pointer-events:none;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.15em;text-transform:uppercase}
.fx-cc__tag{display:inline-flex;align-items:center;gap:6px;color:#A1A1AA}
.fx-cc__tag i{width:5px;height:5px;border-radius:50%;background:#22D3EE;box-shadow:0 0 7px #22D3EE}
.fx-cc__read{color:#A855F7;font-variant-numeric:tabular-nums}
.fx-cc__dots{position:absolute;left:0;right:0;bottom:30px;z-index:6;display:flex;
  align-items:center;justify-content:center;gap:6px}
.fx-cc__dot{appearance:none;width:16px;height:3px;padding:0;border:0;border-radius:2px;
  background:rgba(244,244,245,.24);cursor:pointer;transition:background .25s,width .25s}
.fx-cc__dot:hover{background:rgba(244,244,245,.5)}
.fx-cc__dot[aria-pressed="true"]{background:#22D3EE;width:26px}
.fx-cc__dot:focus-visible{outline:2px solid #A855F7;outline-offset:2px}
.fx-cc__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#52525B;pointer-events:none;z-index:6}
@container (max-width:430px){
  .fx-cc__rail{width:min(56%,168px)}
  .fx-cc__hint{display:none}
  .fx-cc__read{font-size:7px}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#09090B] text-[#F4F4F5] [container-type:inline-size] [isolation:isolate]" data-root>
  <div class="absolute inset-0 bg-[radial-gradient(70%_62%_at_50%_42%,rgba(168,85,247,0.14),transparent_68%),radial-gradient(52%_48%_at_24%_74%,rgba(34,211,238,0.12),transparent_72%)]" aria-hidden="true"></div>
  <div class="fx-cc__stage absolute inset-0 grid cursor-grab place-items-center [perspective:1200px] outline-none active:cursor-grabbing" data-stage tabindex="0" role="application" aria-label="Caustic coverflow. Drag left or right, use the arrow keys, or click a pane to bring it forward.">
    <div class="fx-cc__rail relative aspect-[0.79] w-[min(52%,224px)] [transform-style:preserve-3d]" data-rail>${cardsHtml}
    </div>
  </div>
  <span class="fx-cc__caustic pointer-events-none absolute -inset-[18%] z-[3] opacity-50 blur-[7px] [mix-blend-mode:screen]" aria-hidden="true"></span>
  <span class="pointer-events-none absolute inset-0 z-[4] bg-[radial-gradient(84%_78%_at_50%_48%,transparent_44%,rgba(9,9,11,0.66)_92%,rgba(9,9,11,0.95)_100%)]" aria-hidden="true"></span>

  <div class="pointer-events-none absolute inset-x-4 top-3 z-[6] flex items-baseline justify-between gap-2.5 text-[8px] uppercase tracking-[0.15em]">
    <span class="inline-flex items-center gap-1.5 text-[#A1A1AA]"><i class="h-[5px] w-[5px] rounded-full bg-[#22D3EE] shadow-[0_0_7px_#22D3EE]"></i>CAUSTIC · 4 CELLS</span>
    <span class="text-[#A855F7] [font-variant-numeric:tabular-nums]" data-read>PANE 03 / 05</span>
  </div>

  <div class="absolute inset-x-0 bottom-[30px] z-[6] flex items-center justify-center gap-1.5" data-dots></div>

  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center text-[7px] tracking-[0.18em] text-[#52525B]">DRAG THE RAIL · ARROWS STEP · CLICK A PANE · ENTER OPENS</p>
</div>
`;

const twCss = `
.fx-cc__card{transform-style:preserve-3d;transition:transform 0.52s cubic-bezier(0.16,1,0.3,1),opacity 0.42s,filter 0.42s;will-change:transform;cursor:pointer;backface-visibility:hidden}
.fx-cc__photo{object-fit:cover;pointer-events:none}
.fx-cc__glass{background:linear-gradient(158deg,rgba(255,255,255,0.18),transparent_34%),radial-gradient(64%_52%_at_74%_18%,rgba(34,211,238,0.24),transparent_70%);mix-blend-mode:screen;opacity:0.5}
.fx-cc__cap{background:linear-gradient(to_top,rgba(9,9,11,0.9),rgba(9,9,11,0))}
.fx-cc__caustic{background:radial-gradient(closest-side,rgba(159,239,255,0.34),transparent_72%)_12%_22%/42%_46%_no-repeat,radial-gradient(closest-side,rgba(244,244,245,0.26),transparent_70%)_66%_12%/36%_40%_no-repeat,radial-gradient(closest-side,rgba(168,85,247,0.3),transparent_74%)_74%_66%/46%_48%_no-repeat,radial-gradient(closest-side,rgba(34,211,238,0.26),transparent_72%)_26%_78%/40%_42%_no-repeat;animation:fx-cc-caustic 17s ease-in-out infinite alternate}
@keyframes fx-cc-caustic{0%{transform:translate3d(-2%,-1%,0)_scale(1.02)}50%{transform:translate3d(3%,2%,0)_scale(1.08)}100%{transform:translate3d(-1%,3%,0)_scale(1.03)}}
.fx-cc__dot{width:16px;height:3px;border:0;border-radius:2px;background:rgba(244,244,245,0.24);cursor:pointer;transition:background_0.25s,width_0.25s}
.fx-cc__dot[aria-pressed="true"]{background:#22D3EE;width:26px}
.fx-cc__stage:focus-visible{outline:2px solid #A855F7;outline-offset:-6px}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const rail = root.querySelector('[data-rail]');
  const read = root.querySelector('[data-read]');
  const dots = root.querySelector('[data-dots]');
  const cardList = Array.prototype.slice.call(root.querySelectorAll('[data-card]'));
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let active = 2;
  let tiltY = 0;
  let tiltTarget = 0;
  let dragX = 0;
  let dragging = false;
  let raf = 0;

  const dotList = [];
  cardList.forEach((card, index) => {
    const dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'fx-cc__dot';
    dot.setAttribute('aria-label', 'Show pane ' + (index + 1));
    dot.setAttribute('aria-pressed', index === active ? 'true' : 'false');
    dot.addEventListener('click', () => setActive(index), { signal });
    dots.appendChild(dot);
    dotList.push(dot);
  });

  function paint() {
    const w = root.clientWidth || 660;
    const shift = Math.max(52, Math.min(96, w * 0.14));
    cardList.forEach((card, index) => {
      const d = index - active;
      const abs = Math.abs(d);
      const x = d * shift;
      const z = -abs * 118;
      const rot = Math.max(-42, Math.min(42, -d * 32));
      card.style.transform = 'translate3d(' + x.toFixed(1) + 'px,0,' + z + 'px) rotateY(' + rot.toFixed(1) + 'deg)';
      card.style.opacity = abs === 0 ? '1' : abs === 1 ? '0.62' : abs === 2 ? '0.3' : '0.12';
      card.style.filter = abs === 0 ? 'saturate(1.04) brightness(1)' : 'saturate(.7) brightness(' + (0.72 - abs * 0.12).toFixed(2) + ')';
      card.style.zIndex = String(20 - abs);
      card.setAttribute('aria-hidden', abs === 0 ? 'false' : 'true');
    });
    dotList.forEach((dot, index) => {
      dot.setAttribute('aria-pressed', index === active ? 'true' : 'false');
    });
    read.textContent = 'PANE ' + String(active + 1).padStart(2, '0') + ' / ' + String(cardList.length).padStart(2, '0');
  }

  function setActive(index) {
    active = Math.max(0, Math.min(cardList.length - 1, index));
    paint();
  }

  cardList.forEach((card, index) => {
    card.addEventListener('click', () => {
      if (Math.abs(dragX) > 6) return;
      if (index === active) return;
      setActive(index);
    }, { signal });
  });

  stage.addEventListener('pointerdown', (event) => {
    dragging = true;
    dragX = 0;
    stage.dataset.start = String(event.clientX);
    if (stage.setPointerCapture) {
      try { stage.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    }
  }, { signal });
  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    tiltTarget = ((event.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 18;
    if (!dragging) return;
    dragX = event.clientX - Number(stage.dataset.start || event.clientX);
    rail.style.transform = 'rotateY(' + (tiltTarget + dragX * 0.06).toFixed(2) + 'deg)';
    if (Math.abs(dragX) > 46) {
      setActive(active + (dragX < 0 ? 1 : -1));
      stage.dataset.start = String(event.clientX);
      dragX = 0;
    }
  }, { signal });
  stage.addEventListener('pointerup', () => {
    dragging = false;
    window.setTimeout(() => { dragX = 0; }, 40);
  }, { signal });
  stage.addEventListener('pointerleave', () => {
    dragging = false;
    tiltTarget = 0;
  }, { signal });
  stage.addEventListener('pointercancel', () => { dragging = false; }, { signal });

  rail.style.transformStyle = 'preserve-3d';
  stage.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowLeft') setActive(active - 1);
    else if (event.key === 'ArrowRight') setActive(active + 1);
    else if (event.key === 'Home') setActive(0);
    else if (event.key === 'End') setActive(cardList.length - 1);
    else if (event.key === 'Enter' || event.key === ' ') {
      const card = cardList[active];
      if (card) {
        card.classList.add('is-open');
        window.setTimeout(() => card.classList.remove('is-open'), 520);
      }
    } else used = false;
    if (!used) return;
    event.preventDefault();
  }, { signal });

  function tick() {
    tiltY += (tiltTarget - tiltY) * 0.1;
    if (!dragging) rail.style.transform = 'rotateY(' + (tiltY * 0.5).toFixed(2) + 'deg)';
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const ro = new window.ResizeObserver(paint);
    ro.observe(root);
    signal.addEventListener('abort', () => ro.disconnect());
  } else {
    window.addEventListener('resize', paint, { signal });
  }

  if (reduce) rail.style.transition = 'none';
  paint();
  raf = window.requestAnimationFrame(tick);
  signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-cc',
  componentName: 'CausticCoverflow'
});

export const mount = component.mount;
export const code = component.code;
export default component;
