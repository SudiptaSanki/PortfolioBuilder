import { define } from '../_kit.js';

/* 16 — Golden hour grade
   A warm directional sun flare with a long-shadow plane underneath, graded
   up from a real golden-hour frame. The pointer moves the flare and the
   plate parallaxes under it. */

export const meta = {
  slug: 'golden-hour-grade',
  name: 'Golden hour grade',
  group: 'Cinematic Lighting & Cutout Presets',
  blurb: 'A warm directional sun flare and a long-shadow plane graded over a real golden-hour frame, with the plate parallaxing under the flare as the pointer moves.',
  hint: 'move to move the sun'
};

const IMG = 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=78';

const html = `
<div class="fx-gh" data-root>
  <div class="fx-gh__stage" data-stage tabindex="0" role="img" aria-label="A forest at golden hour with a warm sun flare and long shadows: the flare follows the pointer.">
    <img class="fx-gh__photo" data-photo loading="lazy" decoding="async" src="${IMG}" alt="Low sun through the trees in a forest clearing" />
    <span class="fx-gh__warm" aria-hidden="true"></span>
    <span class="fx-gh__flare" data-flare aria-hidden="true"></span>
    <span class="fx-gh__streak" data-streak aria-hidden="true"></span>
    <span class="fx-gh__plane" aria-hidden="true"></span>
    <span class="fx-gh__grain" aria-hidden="true"></span>

    <div class="fx-gh__copy">
      <span class="fx-gh__kick">18:04 · GRADE 03</span>
      <h3 class="fx-gh__title">Low sun,<br />long shadow</h3>
    </div>
  </div>

  <div class="fx-gh__hud">
    <span class="fx-gh__tag">FLARE · 2650K</span>
    <span class="fx-gh__read" data-read>SUN 42%</span>
  </div>
  <p class="fx-gh__hint">MOVE TO MOVE THE SUN · ARROWS</p>
</div>
`;

const css = `
.fx-gh{position:relative;width:100%;height:100%;overflow:hidden;background:#0B0906;color:#FFF7EA;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-gh *,.fx-gh *::before,.fx-gh *::after{box-sizing:border-box}
.fx-gh__stage{position:absolute;inset:0;overflow:hidden;isolation:isolate;outline:none;cursor:crosshair;touch-action:pan-y}
.fx-gh__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-gh__photo{position:absolute;inset:-4%;display:block;width:108%;height:108%;object-fit:cover;
  filter:saturate(1.05) contrast(1.02) brightness(.86);will-change:transform}
.fx-gh__warm{position:absolute;inset:0;mix-blend-mode:soft-light;
  background:linear-gradient(160deg,rgba(255,196,108,.72) 0%,rgba(255,150,80,.28) 42%,rgba(70,40,26,.5) 100%)}
.fx-gh__flare{position:absolute;left:50%;top:22%;width:56%;height:56%;margin:-28% 0 0 -28%;
  background:radial-gradient(circle,rgba(255,244,206,.92),rgba(255,206,140,.42) 26%,transparent 68%);
  mix-blend-mode:screen;filter:blur(6px);will-change:transform;pointer-events:none}
.fx-gh__streak{position:absolute;left:0;right:0;top:22%;height:52%;pointer-events:none;
  background:linear-gradient(180deg,transparent,rgba(255,226,178,.22) 46%,transparent);
  mix-blend-mode:screen;filter:blur(10px);will-change:transform}
.fx-gh__plane{position:absolute;left:-10%;right:-10%;bottom:-6%;height:56%;pointer-events:none;
  background:linear-gradient(180deg,rgba(28,14,6,.1),rgba(22,10,4,.86));
  clip-path:polygon(0% 46%,100% 8%,100% 100%,0% 100%);mix-blend-mode:multiply}
.fx-gh__grain{position:absolute;inset:0;pointer-events:none;opacity:.16;mix-blend-mode:overlay;
  background-image:radial-gradient(rgba(255,255,255,.6) 1px,transparent 1px);background-size:3px 3px}
.fx-gh__copy{position:absolute;left:18px;bottom:42px}
.fx-gh__kick{display:block;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.2em;color:#FFD9A0}
.fx-gh__title{margin:6px 0 0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:.9;letter-spacing:-.035em;
  text-shadow:0 2px 22px rgba(30,12,0,.85)}
.fx-gh__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-gh__tag,.fx-gh__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-gh__tag{color:#FFD9A0}
.fx-gh__read{color:#FFF1DC;font-variant-numeric:tabular-nums}
.fx-gh__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#8A7358;pointer-events:none;z-index:6}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0B0906] text-[#FFF7EA] [container-type:inline-size]" data-root>
  <div class="fx-gh__stage absolute inset-0 cursor-crosshair overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="A forest at golden hour with a warm sun flare and long shadows: the flare follows the pointer.">
    <img class="fx-gh__photo absolute -inset-[4%] block h-[108%] w-[108%] object-cover" data-photo loading="lazy" decoding="async" src="${IMG}" alt="Low sun through the trees in a forest clearing" />
    <span class="fx-gh__warm absolute inset-0 mix-blend-soft-light" aria-hidden="true"></span>
    <span class="fx-gh__flare absolute left-1/2 top-[22%] -ml-[28%] -mt-[28%] h-[56%] w-[56%] mix-blend-screen blur-[6px]" data-flare aria-hidden="true"></span>
    <span class="fx-gh__streak absolute inset-x-0 top-[22%] h-[52%] mix-blend-screen blur-[10px]" data-streak aria-hidden="true"></span>
    <span class="fx-gh__plane absolute -inset-x-[10%] -bottom-[6%] h-[56%] mix-blend-multiply" aria-hidden="true"></span>
    <span class="pointer-events-none absolute inset-0 opacity-15 mix-blend-overlay [background-image:radial-gradient(rgba(255,255,255,0.6)_1px,transparent_1px)] [background-size:3px_3px]" aria-hidden="true"></span>

    <div class="fx-gh__copy absolute bottom-10 left-4.5">
      <span class="fx-gh__kick">18:04 · GRADE 03</span>
      <h3 class="fx-gh__title">Low sun,<br />long shadow</h3>
    </div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-gh__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#FFD9A0]">FLARE · 2650K</span>
    <span class="fx-gh__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#FFF1DC]" data-read>SUN 42%</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#8A7358]">MOVE TO MOVE THE SUN · ARROWS</p>
</div>
`;

const twCss = `
.fx-gh__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-gh__photo{filter:saturate(1.05) contrast(1.02) brightness(0.86);will-change:transform}
.fx-gh__warm{background:linear-gradient(160deg,rgba(255,196,108,0.72)_0%,rgba(255,150,80,0.28)_42%,rgba(70,40,26,0.5)_100%)}
.fx-gh__flare{background:radial-gradient(circle,rgba(255,244,206,0.92),rgba(255,206,140,0.42)_26%,transparent_68%);will-change:transform;pointer-events:none}
.fx-gh__streak{background:linear-gradient(180deg,transparent,rgba(255,226,178,0.22)_46%,transparent);will-change:transform}
.fx-gh__plane{background:linear-gradient(180deg,rgba(28,14,6,0.1),rgba(22,10,4,0.86));clip-path:polygon(0%_46%,100%_8%,100%_100%,0%_100%);pointer-events:none}
.fx-gh__kick{display:block;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.2em;color:#FFD9A0}
.fx-gh__title{margin:6px 0 0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:0.9;letter-spacing:-0.035em;text-shadow:0_2px_22px_rgba(30,12,0,0.85)}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const photo = root.querySelector('[data-photo]');
  const flare = root.querySelector('[data-flare]');
  const streak = root.querySelector('[data-streak]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;

  let x = 0.42;
  let y = 0.22;
  let raf = 0;

  function paint() {
    flare.style.transform = 'translate3d(' + ((x - 0.5) * 62).toFixed(1) + '%,' + ((y - 0.22) * 70).toFixed(1) + '%,0)';
    streak.style.transform = 'translate3d(0,' + ((y - 0.22) * 26).toFixed(1) + '%,0)';
    photo.style.transform = 'translate3d(' + ((x - 0.5) * -18).toFixed(1) + 'px,' + ((y - 0.5) * -12).toFixed(1) + 'px,0)';
    read.textContent = 'SUN ' + Math.round(x * 100) + '% · ' + Math.round(3500 - y * 1200) + 'K';
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    x = Math.max(0.08, Math.min(0.92, (event.clientX - rect.left) / Math.max(1, rect.width)));
    y = Math.max(0.06, Math.min(0.62, (event.clientY - rect.top) / Math.max(1, rect.height)));
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowRight') x = Math.min(0.92, x + 0.06);
    else if (event.key === 'ArrowLeft') x = Math.max(0.08, x - 0.06);
    else if (event.key === 'ArrowUp') y = Math.max(0.06, y - 0.05);
    else if (event.key === 'ArrowDown') y = Math.min(0.62, y + 0.05);
    else used = false;
    if (!used) return;
    event.preventDefault();
  }, { signal });

  function tick() {
    paint();
    raf = window.requestAnimationFrame(tick);
  }

  paint();
  raf = window.requestAnimationFrame(tick);
  ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-gh',
  componentName: 'GoldenHourGrade'
});

export const mount = component.mount;
export const code = component.code;
export default component;
