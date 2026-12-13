import { define } from '../_kit.js';

/* 22 — Starlight constellation card
   A small sky of eighteen stars. Drag near them and a line joins each one to the
   last, naming whatever pattern you have drawn. New sky re-seeds the field. */

export const meta = {
  slug: 'starlight-constellation-card',
  name: 'Starlight constellation card',
  group: 'Festival Lanterns & Cultural Lights',
  blurb: 'Eighteen stars on a card. Drag through them and each star you pass is joined to the last, the pattern naming itself as it grows. New sky deals a fresh field.',
  hint: 'drag through the stars'
};

const html = `
<div class="wf-stc__sky" data-sky>
  <svg class="wf-stc__lines" data-lines aria-hidden="true"></svg>
  <span class="wf-stc__hint" data-hint>DRAG THROUGH THE STARS</span>
</div>
<div class="wf-stc__hud">
  <span>CONSTELLATION / SKY 22</span>
  <span class="wf-stc__read" data-read>LINKS 00 · 18 STARS</span>
</div>
<p class="wf-stc__name" data-name>—</p>
<p class="wf-stc__caption">UNCHARTED · WINTER QUADRANT</p>
<div class="wf-stc__foot">
  <button type="button" class="wf-stc__btn" data-seed>New sky</button>
  <span class="wf-stc__note">MAG 1.2 — 4.8 · NAKED EYE</span>
</div>
`;

const css = `
.wf-stc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#EAF1F1;
  background:radial-gradient(120% 110% at 40% 0%,#101B26 0%,#0A1119 48%,#05080C 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;touch-action:none}
.wf-stc *,.wf-stc *::before,.wf-stc *::after{box-sizing:border-box}
.wf-stc__sky{position:absolute;inset:0;overflow:hidden;cursor:crosshair;touch-action:none}
.wf-stc__lines{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
.wf-stc__star{position:absolute;border-radius:50%;background:#F2FAFC;pointer-events:none;
  box-shadow:0 0 7px rgba(220,240,250,.9);animation:wf-stc-twinkle 4s ease-in-out infinite}
@keyframes wf-stc-twinkle{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.18)}}
.wf-stc__hint{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.24em;color:#42586A;
  pointer-events:none;transition:opacity .4s}
.wf-stc.is-drawing .wf-stc__hint{opacity:0}
.wf-stc__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#5F7686;pointer-events:none}
.wf-stc__read{color:#BFD7E2;font-variant-numeric:tabular-nums}
.wf-stc__name{position:absolute;left:22px;bottom:62px;margin:0;font-size:clamp(22px,3.5vw,29px);font-weight:400;
  letter-spacing:.01em;color:#F0E2BC;pointer-events:none;transition:opacity .3s}
.wf-stc__caption{position:absolute;left:22px;bottom:48px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.2em;color:#5F7686;pointer-events:none}
.wf-stc__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;
  justify-content:space-between;gap:12px}
.wf-stc__btn{appearance:none;cursor:pointer;min-height:28px;padding:5px 10px;border:1px solid rgba(191,215,226,.3);
  background:rgba(8,14,20,.55);color:#CFE3EC;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;
  letter-spacing:.14em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-stc__btn:hover{background:#DFEDF3;color:#0A141C}
.wf-stc__btn:focus-visible{outline:1px solid #BFD7E2;outline-offset:2px}
.wf-stc__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.13em;color:#4C6274}
@media (max-width:480px){.wf-stc__note{display:none}.wf-stc__name{bottom:58px;font-size:21px}}
`;

const twHtml = `
<div class="wf-stc relative h-full min-h-[300px] w-full touch-none overflow-hidden bg-[#06090E] font-sans text-[#EAF1F1]">
  <div class="absolute inset-0 cursor-crosshair touch-none overflow-hidden" data-sky>
    <svg class="pointer-events-none absolute inset-0 h-full w-full" data-lines aria-hidden="true"></svg>
    <span class="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 font-mono text-[7.5px] tracking-[0.24em] text-[#42586A] transition-opacity" data-hint>DRAG THROUGH THE STARS</span>
  </div>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#5F7686]">
    <span>CONSTELLATION / SKY 22</span><span class="tabular-nums text-[#BFD7E2]" data-read>LINKS 00 · 18 STARS</span>
  </div>
  <p class="pointer-events-none absolute bottom-[62px] left-[22px] m-0 text-[clamp(22px,3.5vw,29px)] font-normal tracking-[0.01em] text-[#F0E2BC]" data-name>—</p>
  <p class="pointer-events-none absolute bottom-12 left-[22px] m-0 font-mono text-[6.5px] tracking-[0.2em] text-[#5F7686]">UNCHARTED · WINTER QUADRANT</p>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center justify-between gap-3">
    <button type="button" class="min-h-[28px] cursor-pointer border border-[rgba(191,215,226,0.3)] bg-[rgba(8,14,20,0.55)] px-2.5 py-[5px] font-mono text-[7.5px] uppercase tracking-[0.14em] text-[#CFE3EC]" data-seed>New sky</button>
    <span class="hidden font-mono text-[6.5px] tracking-[0.13em] text-[#4C6274] sm:inline">MAG 1.2 — 4.8 · NAKED EYE</span>
  </div>
</div>
`;

const twCss = `
.wf-stc__star{position:absolute;border-radius:50%;background:#F2FAFC;pointer-events:none;box-shadow:0 0 7px rgba(220,240,250,0.9);animation:wf-stc-twinkle 4s ease-in-out infinite}
.wf-stc.is-drawing [data-hint]{opacity:0}
.wf-stc__btn{transition:background .25s,color .25s}
.wf-stc__btn:hover{background:#DFEDF3;color:#0A141C}
.wf-stc__btn:focus-visible{outline:1px solid #BFD7E2;outline-offset:2px}
@keyframes wf-stc-twinkle{0%,100%{opacity:.55;transform:scale(1)}50%{opacity:1;transform:scale(1.18)}}
`;

function setup(root) {
  const sky = root.querySelector('[data-sky]');
  const svg = root.querySelector('[data-lines]');
  const read = root.querySelector('[data-read]');
  const nameEl = root.querySelector('[data-name]');
  const seedBtn = root.querySelector('[data-seed]');
  if (!sky || !svg) return () => {};
  const ac = new AbortController();
  const NAMES = ['VEIL OF ASH', 'THE LANTERN', 'COLD SEXTANT', 'NINE PINES', 'THE QUIET HOUND',
    'WINTER CROWN', 'SALT & IRON', 'THE LONG SLEIGH', 'MIDNIGHT LOOM', 'THE FROSTED ARK'];
  const stars = [];
  let links = 0;
  let lastStar = -1;
  let drawing = false;
  const lines = [];

  const seed = () => {
    const rect = sky.getBoundingClientRect();
    const w = rect.width || 600;
    const h = rect.height || 340;
    sky.querySelectorAll('.wf-stc__star').forEach((node) => node.remove());
    svg.innerHTML = '';
    lines.length = 0;
    stars.length = 0;
    links = 0;
    lastStar = -1;
    for (let i = 0; i < 18; i += 1) {
      const star = {
        x: 8 + Math.random() * 84,
        y: 12 + Math.random() * 64,
        size: 1.8 + Math.random() * 3.4,
        delay: (Math.random() * 4).toFixed(2) + 's'
      };
      star.px = (star.x / 100) * w;
      star.py = (star.y / 100) * h;
      stars.push(star);
      const dot = document.createElement('span');
      dot.className = 'wf-stc__star';
      dot.style.left = star.x.toFixed(2) + '%';
      dot.style.top = star.y.toFixed(2) + '%';
      dot.style.width = star.size.toFixed(1) + 'px';
      dot.style.height = star.size.toFixed(1) + 'px';
      dot.style.animationDelay = star.delay;
      sky.appendChild(dot);
    }
    paint();
  };

  const paint = () => {
    if (read) read.textContent = 'LINKS ' + String(links).padStart(2, '0') + ' · 18 STARS';
    if (nameEl) nameEl.textContent = links >= 2 ? NAMES[Math.min(NAMES.length - 1, links - 2)] : '—';
    root.dataset.links = String(links);
  };

  const addLine = (a, b) => {
    const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
    line.setAttribute('x1', a.px.toFixed(1));
    line.setAttribute('y1', a.py.toFixed(1));
    line.setAttribute('x2', b.px.toFixed(1));
    line.setAttribute('y2', b.py.toFixed(1));
    line.setAttribute('stroke', 'rgba(240,226,188,.55)');
    line.setAttribute('stroke-width', '1');
    line.setAttribute('stroke-dasharray', '3 3');
    svg.appendChild(line);
    lines.push(line);
    if (lines.length > 9) {
      const old = lines.shift();
      if (old) old.remove();
    }
  };

  const locate = (event) => {
    const rect = sky.getBoundingClientRect();
    return { x: event.clientX - rect.left, y: event.clientY - rect.top };
  };

  const nearest = (point) => {
    let best = -1;
    let bestDist = 78;
    stars.forEach((star, index) => {
      const dist = Math.hypot(star.px - point.x, star.py - point.y);
      if (dist < bestDist) {
        bestDist = dist;
        best = index;
      }
    });
    return best;
  };

  const touch = (event) => {
    const point = locate(event);
    const index = nearest(point);
    if (index < 0 || index === lastStar) return;
    if (lastStar >= 0) {
      addLine(stars[lastStar], stars[index]);
      links = Math.min(99, links + 1);
    }
    lastStar = index;
    root.classList.add('is-drawing');
    paint();
  };

  sky.addEventListener('pointerdown', (event) => {
    drawing = true;
    lastStar = -1;
    svg.innerHTML = '';
    links = 0;
    lines.length = 0;
    try { sky.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    touch(event);
  }, { signal: ac.signal });

  sky.addEventListener('pointermove', (event) => {
    if (!drawing) return;
    touch(event);
  }, { signal: ac.signal });

  const stop = () => { drawing = false; };
  sky.addEventListener('pointerup', stop, { signal: ac.signal });
  sky.addEventListener('pointercancel', stop, { signal: ac.signal });
  sky.addEventListener('pointerleave', stop, { signal: ac.signal });

  if (seedBtn) {
    seedBtn.addEventListener('click', seed, { signal: ac.signal });
  }

  const observer = 'ResizeObserver' in window ? new ResizeObserver(seed) : null;
  if (observer) observer.observe(sky);

  seed();

  return () => {
    ac.abort();
    if (observer) observer.disconnect();
    sky.querySelectorAll('.wf-stc__star').forEach((node) => node.remove());
    svg.innerHTML = '';
    stars.length = 0;
    lines.length = 0;
    root.classList.remove('is-drawing');
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-stc',
  componentName: 'StarlightConstellationCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
