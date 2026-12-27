import { define } from '../_kit.js';

/* 20 — Screen glow portrait
   A face lit only by a monitor: the cyan cast comes off a floating UI panel,
   flickers with its content, and the panel rides the pointer. Enter swaps the
   interface to violet. */

export const meta = {
  slug: 'screen-glow-portrait',
  name: 'Screen glow portrait',
  group: 'Cinematic Lighting & Cutout Presets',
  blurb: 'A face lit only by a monitor, with the cyan cast coming off a floating UI panel that flickers with its content and rides the pointer.',
  hint: 'move the panel · Enter swaps cyan for violet'
};

const IMG = 'https://images.unsplash.com/photo-1637856914050-52bd2f5e1912?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=80';

const html = `
<div class="fx-sg" data-root>
  <div class="fx-sg__stage" data-stage tabindex="0" role="img" aria-label="A portrait lit only by a monitor, with a floating interface panel casting cyan light. Move the pointer to move the panel; press Enter to swap the interface colour.">
    <img class="fx-sg__photo" loading="lazy" decoding="async" src="${IMG}" alt="A man's face lit by the light of a computer screen" />
    <span class="fx-sg__dark" aria-hidden="true"></span>
    <span class="fx-sg__cast" data-cast aria-hidden="true"></span>
    <span class="fx-sg__rim" aria-hidden="true"></span>

    <div class="fx-sg__panel" data-panel aria-hidden="true">
      <span class="fx-sg__panel-bar"><i></i><i></i><i></i></span>
      <span class="fx-sg__row"><b></b><em></em></span>
      <span class="fx-sg__row"><b></b><em></em></span>
      <span class="fx-sg__row"><b></b><em></em></span>
      <span class="fx-sg__chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
    </div>

    <div class="fx-sg__copy">
      <span class="fx-sg__kick">MONITOR · 6500K</span>
      <h3 class="fx-sg__title">Lit by<br />the screen</h3>
    </div>
  </div>

  <div class="fx-sg__hud">
    <span class="fx-sg__tag" data-tag>UI CYAN · FLICKER</span>
    <span class="fx-sg__read" data-read>CAST 52%</span>
  </div>
  <p class="fx-sg__hint">MOVE THE PANEL · ENTER SWAPS THE UI COLOUR</p>
</div>
`;

const css = `
.fx-sg{position:relative;width:100%;height:100%;overflow:hidden;background:#04060C;color:#EAF6FF;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-sg *,.fx-sg *::before,.fx-sg *::after{box-sizing:border-box}
.fx-sg__stage{position:absolute;inset:0;overflow:hidden;isolation:isolate;outline:none;cursor:move;touch-action:none}
.fx-sg__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-sg__photo{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;
  object-position:54% 26%;filter:saturate(.72) contrast(1.1) brightness(.66)}
.fx-sg__dark{position:absolute;inset:0;
  background:radial-gradient(64% 58% at 50% 40%,rgba(4,8,16,.18),rgba(2,4,10,.86) 78%,rgba(1,2,6,.98) 100%)}
.fx-sg__cast{position:absolute;inset:0;mix-blend-mode:screen;will-change:background;
  background:radial-gradient(38% 44% at 62% 56%,rgba(6,182,212,.42),rgba(6,182,212,.1) 46%,transparent 74%)}
.fx-sg__rim{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:.5;
  background:linear-gradient(200deg,rgba(6,182,212,.18),transparent 46%)}
.fx-sg__panel{position:absolute;left:58%;top:52%;width:34%;padding:7px 8px 8px;border-radius:5px;
  background:rgba(8,16,26,.86);border:1px solid rgba(6,182,212,.5);will-change:transform;
  box-shadow:0 0 26px rgba(6,182,212,.4),0 18px 40px rgba(0,0,0,.7);
  animation:fx-sg-flicker 7s steps(1,end) infinite}
.fx-sg__panel-bar{display:flex;gap:3px;margin-bottom:6px}
.fx-sg__panel-bar i{width:4px;height:4px;border-radius:50%;background:rgba(6,182,212,.8)}
.fx-sg__row{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px}
.fx-sg__row b,.fx-sg__row em{display:block;height:3px;border-radius:2px;background:rgba(234,246,255,.5)}
.fx-sg__row em{background:rgba(6,182,212,.7)}
.fx-sg__row:nth-child(3)>b{width:62%}
.fx-sg__row:nth-child(3)>em{width:24%}
.fx-sg__row:nth-child(4)>b{width:44%}
.fx-sg__row:nth-child(4)>em{width:38%}
.fx-sg__row:nth-child(5)>b{width:71%}
.fx-sg__row:nth-child(5)>em{width:16%}

.fx-sg__chart{display:flex;align-items:flex-end;gap:2px;height:16px;margin-top:5px}
.fx-sg__chart i{flex:1;background:rgba(6,182,212,.62)}
.fx-sg__chart i:nth-child(1){height:34%}
.fx-sg__chart i:nth-child(2){height:58%}
.fx-sg__chart i:nth-child(3){height:42%}
.fx-sg__chart i:nth-child(4){height:80%}
.fx-sg__chart i:nth-child(5){height:52%}
.fx-sg__chart i:nth-child(6){height:94%}
.fx-sg__chart i:nth-child(7){height:66%}
@keyframes fx-sg-flicker{
  0%,92%,100%{opacity:1}
  93%{opacity:.62}
  94%{opacity:1}
  96%{opacity:.74}
  97%{opacity:1}
}
.fx-sg__copy{position:absolute;left:18px;bottom:44px}
.fx-sg__kick{display:block;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.2em;color:#A5F3FC}
.fx-sg__title{margin:6px 0 0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:.9;letter-spacing:-.035em;
  color:#F2FAFF;text-shadow:0 2px 22px rgba(1,3,8,.9)}
.fx-sg__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-sg__tag,.fx-sg__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-sg__tag{color:#A5F3FC}
.fx-sg__read{color:#06B6D4;font-variant-numeric:tabular-nums}
.fx-sg__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#5D6885;pointer-events:none;z-index:6}
@media (prefers-reduced-motion:reduce){.fx-sg__panel{animation:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#04060C] text-[#EAF6FF] [container-type:inline-size]" data-root>
  <div class="fx-sg__stage absolute inset-0 cursor-move overflow-hidden outline-none [touch-action:none]" data-stage tabindex="0" role="img" aria-label="A portrait lit only by a monitor, with a floating interface panel casting cyan light. Move the pointer to move the panel; press Enter to swap the interface colour.">
    <img class="fx-sg__photo absolute inset-0 block h-full w-full object-cover" loading="lazy" decoding="async" src="${IMG}" alt="A man's face lit by the light of a computer screen" />
    <span class="fx-sg__dark absolute inset-0" aria-hidden="true"></span>
    <span class="fx-sg__cast absolute inset-0 mix-blend-screen" data-cast aria-hidden="true"></span>
    <span class="fx-sg__rim absolute inset-0 mix-blend-screen opacity-50" aria-hidden="true"></span>

    <div class="fx-sg__panel absolute left-[58%] top-[52%] w-[34%] rounded-[5px] border px-2 pb-2 pt-[7px]" data-panel aria-hidden="true">
      <span class="fx-sg__panel-bar"><i></i><i></i><i></i></span>
      <span class="fx-sg__row"><b></b><em></em></span>
      <span class="fx-sg__row"><b></b><em></em></span>
      <span class="fx-sg__row"><b></b><em></em></span>
      <span class="fx-sg__chart"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
    </div>

    <div class="fx-sg__copy absolute bottom-11 left-4.5">
      <span class="fx-sg__kick">MONITOR · 6500K</span>
      <h3 class="fx-sg__title">Lit by<br />the screen</h3>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-sg__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]" data-tag>UI CYAN · FLICKER</span>
    <span class="fx-sg__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#06B6D4]" data-read>CAST 52%</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#5D6885]">MOVE THE PANEL · ENTER SWAPS THE UI COLOUR</p>
</div>
`;

const twCss = `
.fx-sg__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-sg__photo{object-position:54% 26%;filter:saturate(0.72) contrast(1.1) brightness(0.66)}
.fx-sg__dark{background:radial-gradient(64%_58%_at_50%_40%,rgba(4,8,16,0.18),rgba(2,4,10,0.86)_78%,rgba(1,2,6,0.98)_100%)}
.fx-sg__cast{will-change:background;background:radial-gradient(38%_44%_at_62%_56%,rgba(6,182,212,0.42),rgba(6,182,212,0.1)_46%,transparent_74%)}
.fx-sg__rim{pointer-events:none;background:linear-gradient(200deg,rgba(6,182,212,0.18),transparent_46%)}
.fx-sg__panel{background:rgba(8,16,26,0.86);border-color:rgba(6,182,212,0.5);will-change:transform;box-shadow:0_0_26px_rgba(6,182,212,0.4),0_18px_40px_rgba(0,0,0,0.7);animation:fx-sg-flicker 7s steps(1,end) infinite}
.fx-sg__panel-bar{display:flex;gap:3px;margin-bottom:6px}
.fx-sg__panel-bar i{width:4px;height:4px;border-radius:50%;background:rgba(6,182,212,0.8)}
.fx-sg__row{display:flex;justify-content:space-between;align-items:center;gap:6px;margin-bottom:4px}
.fx-sg__row b,.fx-sg__row em{display:block;height:3px;border-radius:2px;background:rgba(234,246,255,0.5)}
.fx-sg__row em{background:rgba(6,182,212,0.7)}
.fx-sg__row:nth-child(3)>b{width:62%}
.fx-sg__row:nth-child(3)>em{width:24%}
.fx-sg__row:nth-child(4)>b{width:44%}
.fx-sg__row:nth-child(4)>em{width:38%}
.fx-sg__row:nth-child(5)>b{width:71%}
.fx-sg__row:nth-child(5)>em{width:16%}

.fx-sg__chart{display:flex;align-items:flex-end;gap:2px;height:16px;margin-top:5px}
.fx-sg__chart i{flex:1;background:rgba(6,182,212,0.62)}
.fx-sg__chart i:nth-child(1){height:34%}
.fx-sg__chart i:nth-child(2){height:58%}
.fx-sg__chart i:nth-child(3){height:42%}
.fx-sg__chart i:nth-child(4){height:80%}
.fx-sg__chart i:nth-child(5){height:52%}
.fx-sg__chart i:nth-child(6){height:94%}
.fx-sg__chart i:nth-child(7){height:66%}
@keyframes fx-sg-flicker{0%,92%,100%{opacity:1}93%{opacity:0.62}94%{opacity:1}96%{opacity:0.74}97%{opacity:1}}
.fx-sg__kick{display:block;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.2em;color:#A5F3FC}
.fx-sg__title{margin:6px 0 0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:0.9;letter-spacing:-0.035em;color:#F2FAFF;text-shadow:0px_2px_22px_rgba(1,3,8,0.9)}
@media (prefers-reduced-motion:reduce){.fx-sg__panel{animation:none}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const panel = root.querySelector('[data-panel]');
  const cast = root.querySelector('[data-cast]');
  const read = root.querySelector('[data-read]');
  const tag = root.querySelector('[data-tag]');
  const ac = new AbortController();
  const signal = ac.signal;

  const HUES = [
    { name: 'CYAN', rgb: '6,182,212' },
    { name: 'VIOLET', rgb: '139,92,246' }
  ];
  let hue = 0;
  let x = 0.6;
  let y = 0.56;
  let gx = 0.6;
  let gy = 0.56;
  let width = stage.clientWidth || 660;
  let height = stage.clientHeight || 432;
  let raf = 0;

  function paint() {
    const now = HUES[hue];
    panel.style.transform = 'translate3d(' + ((x - 0.6) * width * 0.18).toFixed(1) + 'px,' + ((y - 0.56) * height * 0.18).toFixed(1) + 'px,0)';
    panel.style.borderColor = 'rgba(' + now.rgb + ',.5)';
    panel.style.boxShadow = '0 0 26px rgba(' + now.rgb + ',.4), 0 18px 40px rgba(0,0,0,.7)';
    cast.style.background = 'radial-gradient(38% 44% at ' + (x * 100).toFixed(1) + '% ' + (y * 100).toFixed(1) +
      '%, rgba(' + now.rgb + ',.42), rgba(' + now.rgb + ',.1) 46%, transparent 74%)';
    read.textContent = 'CAST ' + Math.round(40 + x * 40) + '%';
    tag.textContent = 'UI ' + now.name + ' · FLICKER';
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    gx = Math.max(0.2, Math.min(0.86, (event.clientX - rect.left) / Math.max(1, rect.width)));
    gy = Math.max(0.24, Math.min(0.82, (event.clientY - rect.top) / Math.max(1, rect.height)));
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    const step = event.shiftKey ? 0.08 : 0.03;
    let used = true;
    if (event.key === 'ArrowRight') gx = Math.min(0.86, gx + step);
    else if (event.key === 'ArrowLeft') gx = Math.max(0.2, gx - step);
    else if (event.key === 'ArrowUp') gy = Math.max(0.24, gy - step);
    else if (event.key === 'ArrowDown') gy = Math.min(0.82, gy + step);
    else if (event.key === 'Enter' || event.key === ' ') { hue = (hue + 1) % HUES.length; paint(); }
    else used = false;
    if (!used) return;
    event.preventDefault();
  }, { signal });

  function tick() {
    x += (gx - x) * 0.09;
    y += (gy - y) * 0.09;
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  if (window.ResizeObserver) {
    const observer = new window.ResizeObserver(() => {
      width = stage.clientWidth || width;
      height = stage.clientHeight || height;
    });
    observer.observe(stage);
    ac.signal.addEventListener('abort', () => observer.disconnect());
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sg',
  componentName: 'ScreenGlowPortrait'
});

export const mount = component.mount;
export const code = component.code;
export default component;
