import { define } from '../_kit.js';

/* 17 — Floating sticker collage layer
   A beach frame with five die-cut stickers you can actually move: drag any one
   and it comes to the front, the pile remembers the order, and RESET puts the
   collage back the way it shipped. */

export const meta = {
  slug: 'floating-sticker-collage',
  name: 'Floating sticker collage',
  group: '3D Photo & Cutout Stages',
  blurb: 'A beach frame with five die-cut stickers you can actually move. Drag one and it comes to the front; the pile keeps its order, and RESET rebuilds the collage.',
  hint: 'drag a sticker · click brings it front'
};

const IMG = 'https://images.pexels.com/photos/386148/pexels-photo-386148.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=1100&amp;h=800&amp;fit=crop&amp;fm=jpg';

const stickers = [
  { id: 'aero', label: 'AERO 01', x: 12, y: 14, tone: 'aqua' },
  { id: 'star', label: '✦', x: 66, y: 12, tone: 'lime' },
  { id: 'heart', label: '♥', x: 74, y: 52, tone: 'gum' },
  { id: 'disc', label: 'MD', x: 16, y: 56, tone: 'holo' },
  { id: 'ping', label: 'PING!', x: 44, y: 34, tone: 'chrome' }
];

const stickerHtml = stickers.map((s) => `
    <button class="fx-st__sticker fx-st__sticker--${s.tone}" type="button" data-sticker="${s.id}" data-x="${s.x}" data-y="${s.y}" aria-label="Sticker ${s.label}, drag to move">
      <span class="fx-st__face">${s.label}</span>
    </button>`).join('');

const html = `
<div class="fx-st" data-root>
  <img class="fx-st__photo" src="${IMG}" alt="Turquoise water meeting a pale beach" loading="lazy" decoding="async" />
  <span class="fx-st__tint" aria-hidden="true"></span>

  <div class="fx-st__board" data-board>${stickerHtml}
  </div>

  <div class="fx-st__hud">
    <span class="fx-st__tag"><i aria-hidden="true"></i>STICKER LAYER · 05</span>
    <span class="fx-st__read" data-read>DRAG TO MOVE</span>
  </div>

  <div class="fx-st__keys">
    <button class="fx-st__key" type="button" data-reset>Reset pile</button>
  </div>

  <p class="fx-st__hint">DRAG A STICKER · IT COMES TO THE FRONT · RESET REBUILDS THE PILE</p>
</div>
`;

const css = `
.fx-st{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0B3A46;color:#EAFEFF;font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-st,.fx-st *,.fx-st *::before,.fx-st *::after{box-sizing:border-box}
.fx-st__photo{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;
  filter:saturate(1.12) brightness(1.02)}
.fx-st__tint{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(4,40,54,.22),transparent 40%,rgba(4,30,42,.4)),
    radial-gradient(60% 40% at 26% 12%,rgba(123,240,255,.2),transparent 70%)}
.fx-st__board{position:absolute;inset:0;touch-action:none}
.fx-st__sticker{position:absolute;left:0;top:0;appearance:none;cursor:grab;border:0;padding:0;
  width:clamp(56px,13cqw,76px);aspect-ratio:1;border-radius:24% 26% 22% 28%;
  display:grid;place-items:center;transform:rotate(-5deg);
      box-shadow:0 0 0 3px rgba(255,255,255,.95),0 0 0 4px rgba(6,50,70,.24),
    0 10px 20px rgba(0,20,30,.45);transition:transform .18s cubic-bezier(.2,1.4,.4,1),box-shadow .2s;
  will-change:left,top}
.fx-st__sticker:active{cursor:grabbing;transform:rotate(-5deg) scale(1.06)}
.fx-st__sticker:focus-visible{outline:2px solid #EAFEFF;outline-offset:6px}
.fx-st__sticker.is-lift{transform:rotate(-2deg) scale(1.1);
  box-shadow:0 0 0 3px rgba(255,255,255,.98),0 0 0 4px rgba(6,50,70,.3),0 18px 30px rgba(0,20,30,.5)}
.fx-st__face{position:relative;z-index:2;font-family:'Silkscreen',ui-monospace,monospace;font-size:9px;
  letter-spacing:.04em;color:#08313F;text-shadow:0 1px 0 rgba(255,255,255,.85)}
.fx-st__sticker::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  background:linear-gradient(150deg,rgba(255,255,255,.85),rgba(255,255,255,.15) 40%,rgba(255,255,255,0) 70%);
  mix-blend-mode:screen;opacity:.7}
.fx-st__sticker--aqua{background:linear-gradient(168deg,#D6FAFF,#5FD4F2 48%,#0C89B4 100%)}
.fx-st__sticker--lime{background:linear-gradient(168deg,#EEFFD6,#9BE830 50%,#4E9418 100%)}
.fx-st__sticker--gum{background:linear-gradient(168deg,#FFE6F1,#FF7EB6 48%,#B91661 100%)}
.fx-st__sticker--holo{background:conic-gradient(from 210deg,#BFEFFF,#FFC6E6 18%,#FFF2BC 34%,#C3FFD6 52%,#CCD6FF 70%,#FFD0EC 86%,#BFEFFF)}
.fx-st__sticker--star,.fx-st__sticker--heart,.fx-st__sticker--disc{border-radius:50%}
.fx-st__sticker--star .fx-st__face,.fx-st__sticker--heart .fx-st__face{font-size:18px;line-height:1}
.fx-st__sticker--disc .fx-st__face{font-size:8px;letter-spacing:.1em}
.fx-st__sticker--chrome{background:linear-gradient(168deg,#FFFFFF,#D8E7EF 40%,#93AAB8 62%,#EDF6FA 100%);border-radius:12% 12% 12% 4%}
.fx-st__sticker--chrome .fx-st__face{color:#0B4A5E}
.fx-st__sticker--disc .fx-st__face{font-size:8px}
.fx-st__hud{position:absolute;left:12px;right:12px;top:11px;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;text-transform:uppercase;
  pointer-events:none;z-index:5}
.fx-st__tag{display:inline-flex;align-items:center;gap:5px;padding:4px 7px 3px;border-radius:999px;
  background:rgba(4,36,48,.44);border:1px solid rgba(255,255,255,.42);color:#EAFEFF;
  box-shadow:0 1px 0 rgba(255,255,255,.3) inset;backdrop-filter:blur(8px)}
.fx-st__tag i{width:5px;height:5px;border-radius:50%;background:#F2579B;box-shadow:0 0 7px #F2579B}
.fx-st__read{margin-left:auto;color:rgba(234,254,255,.92);text-shadow:0 1px 2px rgba(0,20,30,.75)}
.fx-st__keys{position:absolute;left:12px;bottom:26px;z-index:6}
.fx-st__key{appearance:none;cursor:pointer;padding:6px 10px 5px;border-radius:999px;
  border:1px solid rgba(255,255,255,.55);background:rgba(255,255,255,.18);color:#EAFEFF;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.06em;text-transform:uppercase;
  box-shadow:0 1px 0 rgba(255,255,255,.4) inset;backdrop-filter:blur(6px);transition:background .2s}
.fx-st__key:hover{background:rgba(255,255,255,.32)}
.fx-st__key:focus-visible{outline:2px solid #EAFEFF;outline-offset:2px}
.fx-st__hint{position:absolute;left:0;right:0;bottom:6px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:rgba(234,254,255,.78);
  text-shadow:0 1px 2px rgba(0,20,30,.75);pointer-events:none}
@container (max-width:430px){
  .fx-st__sticker{width:clamp(48px,17cqw,64px)}
  .fx-st__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0B3A46] text-[#EAFEFF] [container-type:inline-size] [isolation:isolate]" data-root>
  <img class="absolute inset-0 size-full object-cover brightness-[1.02] saturate-[1.12]" src="${IMG}" alt="Turquoise water meeting a pale beach" loading="lazy" decoding="async" />
  <span class="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(4,40,54,0.22),transparent_40%,rgba(4,30,42,0.4)),radial-gradient(60%_40%_at_26%_12%,rgba(123,240,255,0.2),transparent_70%)]" aria-hidden="true"></span>

  <div class="absolute inset-0 touch-none" data-board>${stickerHtml}
  </div>

  <div class="pointer-events-none absolute inset-x-3 top-[11px] z-[5] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em]">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/40 bg-[rgba(4,36,48,0.44)] px-1.5 pb-[3px] pt-1 shadow-[0_1px_0_rgba(255,255,255,0.3)_inset] backdrop-blur-[8px]"><i class="size-[5px] rounded-full bg-[#F2579B] shadow-[0_0_7px_#F2579B]" aria-hidden="true"></i>STICKER LAYER · 05</span>
    <span class="ml-auto text-white/90 [text-shadow:0_1px_2px_rgba(0,20,30,0.75)]" data-read>DRAG TO MOVE</span>
  </div>

  <div class="absolute bottom-[26px] left-3 z-[6]">
    <button class="fx-st__key cursor-pointer rounded-full border border-white/55 bg-white/20 px-2.5 pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.06em] backdrop-blur-[6px]" type="button" data-reset>Reset pile</button>
  </div>

  <p class="pointer-events-none absolute inset-x-0 bottom-1.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-white/80 [text-shadow:0_1px_2px_rgba(0,20,30,0.75)]">DRAG A STICKER · IT COMES TO THE FRONT · RESET REBUILDS THE PILE</p>
</div>
`;

const twCss = `
.fx-st__sticker{position:absolute;left:0;top:0;appearance:none;cursor:grab;border:0;padding:0;width:clamp(56px,13cqw,76px);aspect-ratio:1;border-radius:24%_26%_22%_28%;display:grid;place-items:center;transform:rotate(-5deg);box-shadow:0_0_0_3px_rgba(255,255,255,0.95),0_0_0_4px_rgba(6,50,70,0.24),0_10px_20px_rgba(0,20,30,0.45);transition:transform_0.18s_cubic-bezier(0.2,1.4,0.4,1),box-shadow_0.2s;will-change:left,top}
.fx-st__sticker:active{cursor:grabbing;transform:rotate(-5deg)_scale(1.06)}
.fx-st__sticker:focus-visible{outline:2px_solid_#EAFEFF;outline-offset:6px}
.fx-st__sticker.is-lift{transform:rotate(-2deg)_scale(1.1);box-shadow:0_0_0_3px_rgba(255,255,255,0.98),0_0_0_4px_rgba(6,50,70,0.3),0_18px_30px_rgba(0,20,30,0.5)}
.fx-st__sticker::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;background:linear-gradient(150deg,rgba(255,255,255,0.85),rgba(255,255,255,0.15)_40%,rgba(255,255,255,0)_70%);mix-blend-mode:screen;opacity:0.7}
.fx-st__face{position:relative;z-index:2;font-family:'Silkscreen',ui-monospace,monospace;font-size:9px;letter-spacing:0.04em;color:#08313F;text-shadow:0_1px_0_rgba(255,255,255,0.85)}
.fx-st__sticker--aqua{background:linear-gradient(168deg,#D6FAFF,#5FD4F2_48%,#0C89B4_100%)}
.fx-st__sticker--lime{background:linear-gradient(168deg,#EEFFD6,#9BE830_50%,#4E9418_100%)}
.fx-st__sticker--gum{background:linear-gradient(168deg,#FFE6F1,#FF7EB6_48%,#B91661_100%)}
.fx-st__sticker--holo{background:conic-gradient(from_210deg,#BFEFFF,#FFC6E6_18%,#FFF2BC_34%,#C3FFD6_52%,#CCD6FF_70%,#FFD0EC_86%,#BFEFFF)}
.fx-st__sticker--chrome{background:linear-gradient(168deg,#FFFFFF,#D8E7EF_40%,#93AAB8_62%,#EDF6FA_100%);border-radius:12%_12%_12%_4%}
.fx-st__sticker--star,.fx-st__sticker--heart,.fx-st__sticker--disc{border-radius:50%}
.fx-st__sticker--star .fx-st__face,.fx-st__sticker--heart .fx-st__face{font-size:18px;line-height:1}
.fx-st__sticker--chrome .fx-st__face{color:#0B4A5E}
.fx-st__key{appearance:none;color:#EAFEFF;box-shadow:0_1px_0_rgba(255,255,255,0.4)_inset;transition:background_0.2s}
.fx-st__key:hover{background:rgba(255,255,255,0.32)}
.fx-st__key:focus-visible{outline:2px_solid_#EAFEFF;outline-offset:2px}
@container (max-width:430px){
  .fx-st__sticker{width:clamp(48px,17cqw,64px)}
}
`;

function setup(root) {
  const board = root.querySelector('[data-board]');
  const read = root.querySelector('[data-read]');
  const reset = root.querySelector('[data-reset]');
  const list = Array.prototype.slice.call(root.querySelectorAll('[data-sticker]'));
  let topZ = 10;
  let moved = 0;

  function place(el) {
    el.style.left = el.dataset.x + '%';
    el.style.top = el.dataset.y + '%';
  }

  list.forEach((el, index) => {
    place(el);
    el.style.zIndex = String(10 + index);

    let dragging = false;
    let startX = 0;
    let startY = 0;
    let originX = 0;
    let originY = 0;

    el.addEventListener('pointerdown', (event) => {
      event.preventDefault();
      topZ += 1;
      el.style.zIndex = String(topZ);
      el.classList.add('is-lift');
      const rect = board.getBoundingClientRect();
      dragging = true;
      startX = event.clientX;
      startY = event.clientY;
      originX = (Number(el.dataset.x) / 100) * rect.width;
      originY = (Number(el.dataset.y) / 100) * rect.height;
      if (el.setPointerCapture) {
        try { el.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
      }
    });

    el.addEventListener('pointermove', (event) => {
      if (!dragging) return;
      const rect = board.getBoundingClientRect();
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      const nx = Math.max(0, Math.min(rect.width - w, originX + (event.clientX - startX)));
      const ny = Math.max(0, Math.min(rect.height - h, originY + (event.clientY - startY)));
      el.style.left = nx + 'px';
      el.style.top = ny + 'px';
      el.dataset.x = ((nx / Math.max(1, rect.width)) * 100).toFixed(2);
      el.dataset.y = ((ny / Math.max(1, rect.height)) * 100).toFixed(2);
    });

    const end = () => {
      if (!dragging) return;
      dragging = false;
      el.classList.remove('is-lift');
      moved += 1;
      read.textContent = moved + (moved === 1 ? ' MOVE' : ' MOVES');
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);

    el.addEventListener('click', () => {
      topZ += 1;
      el.style.zIndex = String(topZ);
    });
  });

  reset.addEventListener('click', () => {
    moved = 0;
    read.textContent = 'DRAG TO MOVE';
    list.forEach((el, index) => {
      el.dataset.x = stickers[index].x;
      el.dataset.y = stickers[index].y;
      place(el);
      el.style.zIndex = String(10 + index);
    });
  });

  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-st',
  componentName: 'FloatingStickerCollage'
});

export const mount = component.mount;
export const code = component.code;
export default component;
