import { define } from '../_kit.js';

/* 11 — Rembrandt lighting plate
   A 45-degree key light on a studio portrait: the lit side falls off across
   the face, and the small triangle under the far eye is called out on its
   own. The angle slider moves the key and the triangle with it. */

export const meta = {
  slug: 'rembrandt-lighting-plate',
  name: 'Rembrandt lighting plate',
  group: 'Cinematic Lighting & Cutout Presets',
  blurb: 'A 45-degree key light on a studio portrait with the far-eye triangle shadow called out, driven by a live angle slider that moves the key across the face.',
  hint: 'drag the angle slider'
};

const IMG = 'https://images.unsplash.com/photo-1779351876073-9a91480c3e8f?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=78';

const html = `
<div class="fx-rb" data-root>
  <div class="fx-rb__stage" data-stage tabindex="0" role="img" aria-label="A portrait lit by a single key light. The angle slider moves the key from front to side.">
    <img class="fx-rb__photo" loading="lazy" decoding="async" src="${IMG}" alt="A man in a dark shirt with one hand behind his neck, lit from the left" />
    <span class="fx-rb__base" aria-hidden="true"></span>
    <span class="fx-rb__key" data-key aria-hidden="true"></span>
    <span class="fx-rb__fall" data-fall aria-hidden="true"></span>
    <span class="fx-rb__tri" data-tri aria-hidden="true"></span>
    <span class="fx-rb__grain" aria-hidden="true"></span>

    <div class="fx-rb__diagram" aria-hidden="true">
      <span class="fx-rb__dial" data-dial-mark></span>
      <span class="fx-rb__cam">CAM</span>
    </div>
  </div>

  <div class="fx-rb__panel">
    <label class="fx-rb__slider">
      <span class="fx-rb__slider-label">KEY</span>
      <input class="fx-rb__range" data-range type="range" min="10" max="80" value="45" aria-label="Key light angle in degrees" />
      <span class="fx-rb__slider-value" data-value>45°</span>
    </label>
  </div>

  <div class="fx-rb__hud">
    <span class="fx-rb__tag">KEY 45° · FILL 1/8</span>
    <span class="fx-rb__read" data-read>RATIO 4:1</span>
  </div>
  <p class="fx-rb__hint">SLIDER MOVES THE KEY · ARROWS FINE-TUNE</p>
</div>
`;

const css = `
.fx-rb{position:relative;width:100%;height:100%;overflow:hidden;background:#08060C;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-rb *,.fx-rb *::before,.fx-rb *::after{box-sizing:border-box}
.fx-rb__stage{position:absolute;inset:0;overflow:hidden;isolation:isolate;outline:none}
.fx-rb__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-rb__photo{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;
  object-position:50% 26%;filter:grayscale(.42) contrast(1.06) brightness(.86)}
.fx-rb__base{position:absolute;inset:0;background:linear-gradient(180deg,rgba(8,6,12,.2) 0%,rgba(6,5,10,.55) 62%,rgba(4,3,8,.9) 100%);
  mix-blend-mode:multiply}
.fx-rb__key{position:absolute;inset:-10%;mix-blend-mode:screen;will-change:background;
  background:radial-gradient(30% 40% at 30% 32%,rgba(255,238,214,.5),rgba(255,226,190,.16) 46%,transparent 72%)}
.fx-rb__fall{position:absolute;inset:0;will-change:background;
  background:linear-gradient(105deg,rgba(0,0,0,0) 34%,rgba(6,4,10,.72) 62%,rgba(4,3,8,.94) 100%)}
.fx-rb__tri{position:absolute;left:50%;top:50%;width:9%;height:12%;will-change:transform;
  background:rgba(255,240,214,.4);filter:blur(4px);mix-blend-mode:screen;opacity:.5;
  clip-path:polygon(6% 0%,100% 22%,86% 100%,0% 54%)}
.fx-rb__grain{position:absolute;inset:0;pointer-events:none;opacity:.14;mix-blend-mode:overlay;
  background-image:radial-gradient(rgba(255,255,255,.5) 1px,transparent 1px);background-size:3px 3px}
.fx-rb__diagram{position:absolute;right:14px;bottom:40px;width:46px;height:46px;border-radius:50%;
  border:1px solid rgba(241,245,249,.22);pointer-events:none}
.fx-rb__diagram::after{content:"";position:absolute;left:50%;top:50%;width:1px;height:50%;background:rgba(241,245,249,.28);
  transform-origin:50% 100%;transform:translate(-50%,-100%)}
.fx-rb__dial{position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;
  background:#FFE9C9;box-shadow:0 0 8px rgba(255,220,170,.9);will-change:transform}
.fx-rb__cam{position:absolute;left:50%;bottom:-13px;transform:translateX(-50%);
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:6px;letter-spacing:.18em;color:#8A7F6E}
.fx-rb__panel{position:absolute;left:16px;right:16px;bottom:26px;z-index:5}
.fx-rb__slider{display:flex;align-items:center;gap:9px}
.fx-rb__slider-label,.fx-rb__slider-value{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.18em;color:#E4C79A;flex:none;font-variant-numeric:tabular-nums}
.fx-rb__range{-webkit-appearance:none;appearance:none;flex:1;height:2px;border-radius:2px;
  background:linear-gradient(90deg,rgba(255,226,190,.25),#FFE2BE);outline:none;cursor:ew-resize}
.fx-rb__range::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:10px;height:10px;border-radius:50%;
  background:#FFF1DC;border:1px solid #B48A5A;box-shadow:0 0 10px rgba(255,220,170,.8)}
.fx-rb__range::-moz-range-thumb{width:9px;height:9px;border-radius:50%;background:#FFF1DC;border:1px solid #B48A5A}
.fx-rb__range:focus-visible{outline:2px solid #8B5CF6;outline-offset:4px}
.fx-rb__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-rb__tag,.fx-rb__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-rb__tag{color:#E4C79A}
.fx-rb__read{color:#FFE2BE;font-variant-numeric:tabular-nums}
.fx-rb__hint{position:absolute;left:16px;right:16px;bottom:10px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#6B6155;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#08060C] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="fx-rb__stage absolute inset-0 overflow-hidden outline-none" data-stage tabindex="0" role="img" aria-label="A portrait lit by a single key light. The angle slider moves the key from front to side.">
    <img class="fx-rb__photo absolute inset-0 block h-full w-full object-cover" loading="lazy" decoding="async" src="${IMG}" alt="A man in a dark shirt with one hand behind his neck, lit from the left" />
    <span class="fx-rb__base absolute inset-0 mix-blend-multiply" aria-hidden="true"></span>
    <span class="fx-rb__key absolute -inset-[10%] mix-blend-screen" data-key aria-hidden="true"></span>
    <span class="fx-rb__fall absolute inset-0" data-fall aria-hidden="true"></span>
    <span class="fx-rb__tri absolute left-1/2 top-1/2 h-[12%] w-[9%] mix-blend-screen" data-tri aria-hidden="true"></span>
    <span class="fx-rb__grain absolute inset-0 opacity-15 mix-blend-overlay" aria-hidden="true"></span>

    <div class="fx-rb__diagram" aria-hidden="true">
      <span class="fx-rb__dial" data-dial-mark></span>
      <span class="fx-rb__cam">CAM</span>
    </div>
  </div>

  <div class="fx-rb__panel absolute inset-x-4 bottom-6 z-[5]">
    <label class="fx-rb__slider flex items-center gap-2.5">
      <span class="fx-rb__slider-label">KEY</span>
      <input class="fx-rb__range h-0.5 flex-1 cursor-ew-resize appearance-none rounded-sm" data-range type="range" min="10" max="80" value="45" aria-label="Key light angle in degrees" />
      <span class="fx-rb__slider-value" data-value>45°</span>
    </label>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-rb__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#E4C79A]">KEY 45° · FILL 1/8</span>
    <span class="fx-rb__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#FFE2BE]" data-read>RATIO 4:1</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-2.5 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#6B6155]">SLIDER MOVES THE KEY · ARROWS FINE-TUNE</p>
</div>
`;

const twCss = `
.fx-rb__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-rb__photo{object-position:50% 26%;filter:grayscale(0.42) contrast(1.06) brightness(0.86)}
.fx-rb__base{background:linear-gradient(180deg,rgba(8,6,12,0.2)_0%,rgba(6,5,10,0.55)_62%,rgba(4,3,8,0.9)_100%)}
.fx-rb__key{will-change:background;background:radial-gradient(42%_54%_at_30%_34%,rgba(255,238,214,0.62),rgba(255,226,190,0.24)_42%,transparent_74%)}
.fx-rb__fall{will-change:background;background:linear-gradient(105deg,rgba(0,0,0,0)_34%,rgba(6,4,10,0.72)_62%,rgba(4,3,8,0.94)_100%)}
.fx-rb__tri{will-change:transform;background:rgba(255,240,214,0.4);filter:blur(4px);opacity:0.5;clip-path:polygon(6%_0%,100%_22%,86%_100%,0%_54%)
.fx-rb__grain{pointer-events:none;background-image:radial-gradient(rgba(255,255,255,0.5)_1px,transparent_1px);background-size:3px_3px}
.fx-rb__diagram{position:absolute;right:14px;bottom:40px;width:46px;height:46px;border-radius:50%;border:1px solid rgba(241,245,249,0.22);pointer-events:none}
.fx-rb__dial{position:absolute;left:50%;top:50%;width:5px;height:5px;margin:-2.5px 0 0 -2.5px;border-radius:50%;background:#FFE9C9;box-shadow:0_0_8px_rgba(255,220,170,0.9);will-change:transform}
.fx-rb__cam{position:absolute;left:50%;bottom:-13px;font-family:ui-monospace,Menlo,monospace;font-size:6px;letter-spacing:0.18em;color:#8A7F6E}
.fx-rb__slider-label,.fx-rb__slider-value{font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.18em;color:#E4C79A;font-variant-numeric:tabular-nums}
.fx-rb__range{background:linear-gradient(90deg,rgba(255,226,190,0.25),#FFE2BE);outline:none}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const key = root.querySelector('[data-key]');
  const fall = root.querySelector('[data-fall]');
  const tri = root.querySelector('[data-tri]');
  const range = root.querySelector('[data-range]');
  const value = root.querySelector('[data-value]');
  const read = root.querySelector('[data-read]');
  const mark = root.querySelector('[data-dial-mark]');
  const tag = root.querySelector('.fx-rb__tag');
  const ac = new AbortController();
  const signal = ac.signal;
  let angle = 45;
  let width = stage.clientWidth || 660;
  let height = stage.clientHeight || 432;

  function paint() {
    const t = (angle - 10) / 70;
    const keyX = 22 + t * 52;
    const keyY = 36 - t * 6;
    key.style.background = 'radial-gradient(' + (26 + t * 14).toFixed(0) + '% ' + (36 + t * 10).toFixed(0) +
      '% at ' + keyX.toFixed(1) + '% ' + keyY.toFixed(1) + '%, rgba(255,238,214,.52), rgba(255,226,190,.18) 46%, transparent 72%)';
    fall.style.background = 'linear-gradient(' + (72 + t * 44).toFixed(0) + 'deg, rgba(0,0,0,0) ' +
      (26 + t * 16).toFixed(0) + '%, rgba(6,4,10,.74) ' + (58 + t * 8).toFixed(0) + '%, rgba(4,3,8,.95) 100%)';
    const triX = keyX + 10 - t * 5;
    tri.style.transform = 'translate(' + ((triX - 50) * width * 0.01).toFixed(1) + 'px,' + ((keyY + 12 - 50) * height * 0.01).toFixed(1) + 'px)';
    tri.style.opacity = (0.28 + t * 0.34).toFixed(2);
    mark.style.transform = 'rotate(' + (angle - 90).toFixed(1) + 'deg) translateY(-18px)';
    value.textContent = Math.round(angle) + '°';
    read.textContent = 'RATIO ' + (2 + Math.round(t * 6)) + ':1';
    tag.textContent = 'KEY ' + Math.round(angle) + '° · FILL 1/' + (2 + Math.round(t * 6)) + '';
    stage.setAttribute('aria-label', 'Portrait with a single key light at ' + Math.round(angle) + ' degrees.');
  }

  range.addEventListener('input', () => {
    angle = Number(range.value);
    paint();
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowRight' || event.key === 'ArrowUp') angle = Math.min(80, angle + 2);
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowDown') angle = Math.max(10, angle - 2);
    else used = false;
    if (!used) return;
    event.preventDefault();
    range.value = String(Math.round(angle));
    paint();
  }, { signal });

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(() => {
      width = stage.clientWidth || width;
      height = stage.clientHeight || height;
    });
    observer.observe(stage);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  }

  paint();
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-rb',
  componentName: 'RembrandtPlate'
});

export const mount = component.mount;
export const code = component.code;
export default component;
