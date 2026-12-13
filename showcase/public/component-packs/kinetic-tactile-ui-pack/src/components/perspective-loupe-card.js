import { define } from '../_kit.js';

/* 11 — Perspective loupe card
   A type specimen with a 58px lens that magnifies 2.2× exactly under the
   pointer — the sheet inside the lens is offset and scaled so the pixel under
   the cursor stays put. Press to pin the loupe. */

export const meta = {
  slug: 'perspective-loupe-card',
  name: 'Perspective loupe card',
  group: '3D Tilt & Depth Cards',
  blurb: 'A type specimen under a 58px loupe. The sheet inside is offset and scaled 2.2× so the pixel under the cursor stays exactly where it was.',
  hint: 'scan the specimen'
};

const html = `
<div class="gx-plc__stage" data-stage>
  <article class="gx-plc__card" data-card>
    <div class="gx-plc__sheet">
      <div class="gx-plc__row"><span>SPECIMEN / 11</span><span>SWITZER 500</span></div>
      <div class="gx-plc__word">Loupe<em>.</em></div>
      <p class="gx-plc__para">A 58-pixel lens over a printed specimen. The sheet inside is offset and scaled 2.2×, so the pixel under the cursor never moves.</p>
      <div class="gx-plc__alpha">ABCDEFGHIJKLM<br />NOPQRSTUVWXYZ<br />0123456789</div>
      <div class="gx-plc__row gx-plc__row--foot"><span data-read>LOUPE 2.2×</span><span data-state>SCAN</span></div>
    </div>
    <span class="gx-plc__lens" data-lens aria-hidden="true">
      <span class="gx-plc__zoom" data-zoom>
        <span class="gx-plc__sheet gx-plc__sheet--ghost">
          <span class="gx-plc__row"><span>SPECIMEN / 11</span><span>SWITZER 500</span></span>
          <span class="gx-plc__word">Loupe<em>.</em></span>
          <span class="gx-plc__para">A 58-pixel lens over a printed specimen. The sheet inside is offset and scaled 2.2×, so the pixel under the cursor never moves.</span>
          <span class="gx-plc__alpha">ABCDEFGHIJKLM<br />NOPQRSTUVWXYZ<br />0123456789</span>
          <span class="gx-plc__row gx-plc__row--foot"><span>LOUPE 2.2×</span><span>SCAN</span></span>
        </span>
      </span>
      <b class="gx-plc__cross" aria-hidden="true"></b>
    </span>
  </article>
  <div class="gx-plc__hud"><span>LOUPE / 11</span><span data-hint>MOVE TO SCAN · PRESS TO PIN</span></div>
</div>
`;

const css = `
.gx-plc{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#ECEAE3;
  background:radial-gradient(90% 90% at 20% 0%,#171717 0%,#101010 55%,#090909 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.gx-plc *,.gx-plc *::before,.gx-plc *::after{box-sizing:border-box}
.gx-plc__stage{position:absolute;inset:0;display:grid;place-items:center;padding:36px 22px 32px}
.gx-plc__card{position:relative;width:100%;max-width:372px;height:246px;border-radius:10px;overflow:hidden;container-type:inline-size;
  border:1px solid rgba(236,234,227,.14);background:linear-gradient(160deg,#1B1B1B,#131313 60%,#0F0F0F);
  box-shadow:0 26px 55px rgba(0,0,0,.6);cursor:crosshair;user-select:none}
.gx-plc__card.is-pinned{border-color:rgba(255,106,61,.55);box-shadow:0 26px 55px rgba(0,0,0,.6),0 0 0 1px rgba(255,106,61,.2)}
.gx-plc__sheet{position:absolute;inset:0;display:flex;flex-direction:column;padding:14px;gap:6px}
.gx-plc__sheet--ghost{position:absolute;inset:0;padding:14px;gap:6px;color:#ECEAE3;background:#101010;font-size:11px}
.gx-plc__row{display:flex;justify-content:space-between;gap:10px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7px;letter-spacing:.15em;color:#767771}
.gx-plc__row [data-read]{color:#FF6A3D}
.gx-plc__row [data-state]{color:#A9E8C4}
.gx-plc__row--foot{margin-top:auto;padding-top:7px;border-top:1px solid rgba(236,234,227,.1)}
.gx-plc__word{font-size:clamp(38px,16cqi,54px);line-height:.86;font-weight:500;letter-spacing:-.06em;margin-top:2px}
.gx-plc__word em{font-style:normal;color:#FF6A3D}
.gx-plc__para{margin:2px 0 0;font-size:10.5px;line-height:1.5;color:#9A9B95;max-width:30ch}
.gx-plc__alpha{margin-top:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;line-height:1.7;
  letter-spacing:.22em;color:#8A8B85}
.gx-plc__lens{position:absolute;width:104px;height:104px;border-radius:50%;overflow:hidden;pointer-events:none;
  border:1px solid #FF6A3D;box-shadow:0 0 0 3px rgba(10,10,10,.6),0 16px 36px rgba(0,0,0,.6),inset 0 0 26px rgba(255,106,61,.14);
  background:#0E0E0E;z-index:3}
.gx-plc__zoom{position:absolute;left:0;top:0;width:372px;height:246px;transform-origin:0 0;display:block;will-change:transform}
.gx-plc__cross{position:absolute;left:50%;top:50%;width:13px;height:13px;margin:-6.5px 0 0 -6.5px;z-index:4}
.gx-plc__cross::before,.gx-plc__cross::after{content:"";position:absolute;background:rgba(255,106,61,.9)}
.gx-plc__cross::before{left:0;right:0;top:50%;height:1px}
.gx-plc__cross::after{top:0;bottom:0;left:50%;width:1px}
.gx-plc__hud{position:absolute;left:20px;right:20px;bottom:12px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.16em;color:#5F605B}
.gx-plc__hud [data-hint]{color:#8A8B85}
@media (max-width:480px){.gx-plc__card{height:224px}.gx-plc__word{font-size:42px}}
`;

const twHtml = `
<div class="gx-plc relative h-full min-h-[300px] w-full overflow-hidden bg-[#0E0E0E] text-[#ECEAE3]" data-stage>
  <div class="absolute inset-0 grid place-items-center px-5 pb-8 pt-9">
    <article class="relative h-[246px] w-full max-w-[372px] cursor-crosshair select-none overflow-hidden rounded-[10px] border border-[rgba(236,234,227,0.14)] bg-[linear-gradient(160deg,#1B1B1B,#131313_60%,#0F0F0F)] shadow-[0_26px_55px_rgba(0,0,0,0.6)]" data-card>
      <div class="absolute inset-0 flex flex-col gap-1.5 p-3.5">
        <div class="flex justify-between gap-2.5 font-mono text-[7px] tracking-[0.15em] text-[#767771]"><span>SPECIMEN / 11</span><span>SWITZER 500</span></div>
        <div class="mt-0.5 text-[clamp(38px,16cqi,54px)] font-medium leading-[0.86] tracking-[-0.06em]">Loupe<em class="not-italic text-[#FF6A3D]">.</em></div>
        <p class="m-0 mt-0.5 max-w-[30ch] text-[10.5px] leading-snug text-[#9A9B95]">A 58-pixel lens over a printed specimen. The sheet inside is offset and scaled 2.2×, so the pixel under the cursor never moves.</p>
        <div class="mt-auto font-mono text-[8px] leading-[1.7] tracking-[0.22em] text-[#8A8B85]">ABCDEFGHIJKLM<br />NOPQRSTUVWXYZ<br />0123456789</div>
        <div class="mt-0 flex justify-between gap-2.5 border-t border-[rgba(236,234,227,0.1)] pt-2 font-mono text-[7px] tracking-[0.15em] text-[#767771]"><span class="text-[#FF6A3D]" data-read>LOUPE 2.2×</span><span class="text-[#A9E8C4]" data-state>SCAN</span></div>
      </div>
      <span class="absolute z-[3] h-[104px] w-[104px] overflow-hidden rounded-full border border-[#FF6A3D] bg-[#0E0E0E] shadow-[0_0_0_3px_rgba(10,10,10,0.55),0_14px_34px_rgba(0,0,0,0.55)]" data-lens aria-hidden="true">
        <span class="absolute left-0 top-0 block h-[246px] w-[372px] origin-top-left" data-zoom>
          <span class="absolute inset-0 flex flex-col gap-1.5 bg-[#0F0F0F] p-3.5">
            <span class="flex justify-between gap-2.5 font-mono text-[7px] tracking-[0.15em] text-[#767771]"><span>SPECIMEN / 11</span><span>SWITZER 500</span></span>
            <span class="mt-0.5 text-[54px] font-medium leading-[0.86] tracking-[-0.06em]">Loupe<em class="not-italic text-[#FF6A3D]">.</em></span>
            <span class="mt-0.5 max-w-[30ch] text-[10.5px] leading-snug text-[#9A9B95]">A 58-pixel lens over a printed specimen. The sheet inside is offset and scaled 2.2×, so the pixel under the cursor never moves.</span>
            <span class="mt-auto font-mono text-[8px] leading-[1.7] tracking-[0.22em] text-[#8A8B85]">ABCDEFGHIJKLM<br />NOPQRSTUVWXYZ<br />0123456789</span>
            <span class="flex justify-between gap-2.5 border-t border-[rgba(236,234,227,0.1)] pt-2 font-mono text-[7px] tracking-[0.15em] text-[#767771]"><span class="text-[#FF6A3D]">LOUPE 2.2×</span><span class="text-[#A9E8C4]">SCAN</span></span>
          </span>
        </span>
      </span>
    </article>
  </div>
  <div class="pointer-events-none absolute inset-x-5 bottom-3 flex justify-between font-mono text-[7.5px] tracking-[0.16em] text-[#5F605B]"><span>LOUPE / 11</span><span class="text-[#8A8B85]" data-hint>MOVE TO SCAN · PRESS TO PIN</span></div>
</div>
`;

const twCss = `
.gx-plc [data-card].is-pinned{border-color:rgba(255,106,61,0.55);box-shadow:0 26px 55px rgba(0,0,0,0.6),0 0 0 1px rgba(255,106,61,0.2)}
.gx-plc [data-card].is-pinned [data-state]{color:#FF6A3D}
.gx-plc [data-lens]{pointer-events:none}
.gx-plc [data-zoom]{transform-origin:0 0}
`;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const lens = root.querySelector('[data-lens]');
  const zoom = root.querySelector('[data-zoom]');
  const read = root.querySelector('[data-read]');
  const hint = root.querySelector('[data-hint]');
  const state = root.querySelector('[data-state]');
  if (!card || !lens || !zoom) return () => {};
  const ac = new AbortController();
  const SCALE = 2.2;
  const RADIUS = 52;
  let pinned = false;
  let raf = 0;

  const place = (px, py) => {
    const rect = card.getBoundingClientRect();
    zoom.style.width = rect.width + 'px';
    zoom.style.height = rect.height + 'px';
    lens.style.left = px - RADIUS + 'px';
    lens.style.top = py - RADIUS + 'px';
    zoom.style.left = (RADIUS - px * SCALE).toFixed(2) + 'px';
    zoom.style.top = (RADIUS - py * SCALE).toFixed(2) + 'px';
    zoom.style.transform = 'scale(' + SCALE + ')';
    if (read) {
      read.textContent = pinned ? 'PINNED · 2.2×' : 'X ' + Math.round((px / rect.width) * 100) + ' · Y ' + Math.round((py / rect.height) * 100);
    }
  };

  const centre = () => {
    const rect = card.getBoundingClientRect();
    if (rect.width < 40) return;
    place(rect.width * 0.30, rect.height * 0.34);
    placed = true;
  };
  let placed = false;

  const move = (event) => {
    if (pinned) return;
    const rect = card.getBoundingClientRect();
    const px = Math.max(RADIUS, Math.min(rect.width - RADIUS, event.clientX - rect.left));
    const py = Math.max(RADIUS, Math.min(rect.height - RADIUS, event.clientY - rect.top));
    if (!placed) placed = true;
    if (raf) cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => place(px, py));
  };

  card.addEventListener('pointermove', move, { signal: ac.signal });
  card.addEventListener('click', () => {
    pinned = !pinned;
    card.classList.toggle('is-pinned', pinned);
    if (state) state.textContent = pinned ? 'PINNED' : 'SCAN';
    if (hint) hint.textContent = pinned ? 'PRESS TO RELEASE' : 'MOVE TO SCAN · PRESS TO PIN';
    if (read) read.textContent = pinned ? 'PINNED · 2.2×' : 'LOUPE 2.2×';
    if (!pinned) centre();
  }, { signal: ac.signal });

  const onResize = () => { if (!pinned) centre(); };
  window.addEventListener('resize', onResize, { signal: ac.signal });

  requestAnimationFrame(centre);

  return () => {
    ac.abort();
    if (raf) cancelAnimationFrame(raf);
    card.classList.remove('is-pinned');
    lens.style.left = '';
    lens.style.top = '';
    zoom.style.left = '';
    zoom.style.top = '';
    zoom.style.transform = '';
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'gx-plc',
  componentName: 'PerspectiveLoupeCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
