import { define } from '../_kit.js';

/* 17 — Blue hour ambient
   A room graded to twilight with one warm practical glow at the window. The
   cool cast breathes slowly; the practical is the only warm thing on screen
   and it sits behind the type. */

export const meta = {
  slug: 'blue-hour-ambient',
  name: 'Blue hour ambient',
  group: 'Cinematic Lighting & Cutout Presets',
  blurb: 'A real room graded to twilight with a cool ambient cast and a single warm practical glow at the window, breathing slowly behind the type.',
  hint: 'move to answer the practical'
};

const IMG = 'https://images.unsplash.com/photo-1717802019159-74496e3ee504?auto=format&amp;fit=crop&amp;w=900&amp;h=620&q=78';

const html = `
<div class="fx-bh" data-root>
  <div class="fx-bh__stage" data-stage tabindex="0" role="img" aria-label="A dark room at blue hour with light coming through a window. The warm practical follows the pointer.">
    <img class="fx-bh__photo" loading="lazy" decoding="async" src="${IMG}" alt="A man sitting at a computer in a dark room" />
    <span class="fx-bh__twilight" aria-hidden="true"></span>
    <span class="fx-bh__cast" aria-hidden="true"></span>
    <span class="fx-bh__practical" data-practical aria-hidden="true"></span>
    <span class="fx-bh__hemp" aria-hidden="true"></span>
    <div class="fx-bh__copy">
      <span class="fx-bh__kick">BLUE HOUR · 18:42</span>
      <h3 class="fx-bh__title">The room<br />after</h3>
      <span class="fx-bh__note">ISO 1600 · 1/15 · T2 · 3200K / 2700K</span>
    </div>
    <span class="fx-bh__meter" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
  </div>

  <div class="fx-bh__hud">
    <span class="fx-bh__tag">TWILIGHT · TWO TEMPS</span>
    <span class="fx-bh__read" data-read>PRACTICAL 36%</span>
  </div>
  <p class="fx-bh__hint">MOVE TO ANSWER THE PRACTICAL · ARROWS</p>
</div>
`;

const css = `
.fx-bh{position:relative;width:100%;height:100%;overflow:hidden;background:#050810;color:#EAF2FF;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-bh *,.fx-bh *::before,.fx-bh *::after{box-sizing:border-box}
.fx-bh__stage{position:absolute;inset:0;overflow:hidden;isolation:isolate;outline:none;cursor:crosshair;touch-action:pan-y}
.fx-bh__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-bh__photo{position:absolute;inset:0;display:block;width:100%;height:100%;object-fit:cover;
  filter:saturate(.7) contrast(1.08) brightness(.92)}
.fx-bh__twilight{position:absolute;inset:0;mix-blend-mode:color;
  background:linear-gradient(180deg,#1B2E5C 0%,#12224A 46%,#0B1530 100%);opacity:.86}
.fx-bh__cast{position:absolute;inset:0;mix-blend-mode:multiply;
  background:radial-gradient(90% 74% at 66% 26%,rgba(255,255,255,.06),rgba(6,10,24,.62) 58%,rgba(3,6,16,.94) 100%)}
.fx-bh__practical{position:absolute;left:62%;top:30%;width:40%;height:44%;margin:-22% 0 0 -20%;
  background:radial-gradient(circle,rgba(255,198,122,.72),rgba(255,168,92,.26) 40%,transparent 72%);
  mix-blend-mode:screen;filter:blur(12px);will-change:transform,opacity;animation:fx-bh-breathe 11s ease-in-out infinite}
@keyframes fx-bh-breathe{0%,100%{opacity:.72}50%{opacity:1}}
.fx-bh__hemp{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(120% 100% at 50% 50%,transparent 42%,rgba(2,5,14,.86) 100%)}
.fx-bh__copy{position:absolute;left:18px;bottom:44px;max-width:70%}
.fx-bh__kick{display:block;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;
  letter-spacing:.2em;color:#8ED7FF}
.fx-bh__title{margin:6px 0 0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:.9;letter-spacing:-.035em;
  color:#F2F7FF;text-shadow:0 2px 24px rgba(2,6,16,.9)}
.fx-bh__note{display:block;margin-top:7px;font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;
  font-size:7px;letter-spacing:.14em;color:#7C93B8}
.fx-bh__meter{position:absolute;right:14px;bottom:44px;display:flex;gap:3px;align-items:flex-end;height:18px}
.fx-bh__meter i{width:3px;background:rgba(142,215,255,.5)}
.fx-bh__meter i:nth-child(1){height:20%}
.fx-bh__meter i:nth-child(2){height:38%}
.fx-bh__meter i:nth-child(3){height:56%}
.fx-bh__meter i:nth-child(4){height:74%;background:rgba(255,198,122,.72)}
.fx-bh__meter i:nth-child(5){height:52%}
.fx-bh__meter i:nth-child(6){height:30%}
.fx-bh__meter i:nth-child(7){height:16%}
.fx-bh__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;
  align-items:baseline;gap:10px;pointer-events:none;z-index:6}
.fx-bh__tag,.fx-bh__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;
  letter-spacing:.16em;text-transform:uppercase}
.fx-bh__tag{color:#8ED7FF}
.fx-bh__read{color:#FFC67A;font-variant-numeric:tabular-nums}
.fx-bh__hint{position:absolute;left:16px;right:16px;bottom:12px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;
  color:#54658A;pointer-events:none;z-index:6}
@media (prefers-reduced-motion:reduce){.fx-bh__practical{animation:none;opacity:.86}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#050810] text-[#EAF2FF] [container-type:inline-size]" data-root>
  <div class="fx-bh__stage absolute inset-0 cursor-crosshair overflow-hidden outline-none [touch-action:pan-y]" data-stage tabindex="0" role="img" aria-label="A dark room at blue hour with light coming through a window. The warm practical follows the pointer.">
    <img class="fx-bh__photo absolute inset-0 block h-full w-full object-cover" loading="lazy" decoding="async" src="${IMG}" alt="A man sitting at a computer in a dark room" />
    <span class="fx-bh__twilight absolute inset-0 opacity-85 mix-blend-color" aria-hidden="true"></span>
    <span class="fx-bh__cast absolute inset-0 mix-blend-multiply" aria-hidden="true"></span>
    <span class="fx-bh__practical absolute left-[62%] top-[30%] -ml-[20%] -mt-[22%] h-[44%] w-[40%] mix-blend-screen blur-[12px]" data-practical aria-hidden="true"></span>
    <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_100%_at_50%_50%,transparent_42%,rgba(2,5,14,0.86)_100%)]" aria-hidden="true"></span>
    <div class="fx-bh__copy absolute bottom-11 left-4.5 max-w-[70%]">
      <span class="fx-bh__kick">BLUE HOUR · 18:42</span>
      <h3 class="fx-bh__title">The room<br />after</h3>
      <span class="fx-bh__note">ISO 1600 · 1/15 · T2 · 3200K / 2700K</span>
    </div>
    <span class="fx-bh__meter absolute bottom-11 right-3.5 flex h-[18px] items-end gap-[3px]" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i></span>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 z-[6] flex items-baseline justify-between gap-2.5">
    <span class="fx-bh__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#8ED7FF]">TWILIGHT · TWO TEMPS</span>
    <span class="fx-bh__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#FFC67A]" data-read>PRACTICAL 36%</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-3 z-[6] m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#54658A]">MOVE TO ANSWER THE PRACTICAL · ARROWS</p>
</div>
`;

const twCss = `
.fx-bh__stage:focus-visible{outline:2px solid #8B5CF6;outline-offset:-6px}
.fx-bh__photo{filter:saturate(0.7) contrast(1.08) brightness(0.92)}
.fx-bh__twilight{background:linear-gradient(180deg,#1B2E5C_0%,#12224A_46%,#0B1530_100%)}
.fx-bh__cast{background:radial-gradient(90%_74%_at_66%_26%,rgba(255,255,255,0.06),rgba(6,10,24,0.62)_58%,rgba(3,6,16,0.94)_100%)}
.fx-bh__practical{background:radial-gradient(circle,rgba(255,198,122,0.72),rgba(255,168,92,0.26)_40%,transparent_72%);will-change:transform,opacity;animation:fx-bh-breathe 11s ease-in-out infinite}
@keyframes fx-bh-breathe{0%,100%{opacity:0.72}50%{opacity:1}}
.fx-bh__kick{display:block;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.2em;color:#8ED7FF}
.fx-bh__title{margin:6px 0 0;font-size:clamp(20px,5.4cqw,34px);font-weight:600;line-height:0.9;letter-spacing:-0.035em;color:#F2F7FF;text-shadow:0_2px_24px_rgba(2,6,16,0.9)}
.fx-bh__note{display:block;margin-top:7px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.14em;color:#7C93B8}
.fx-bh__meter i{width:3px;background:rgba(142,215,255,0.5)}
.fx-bh__meter i:nth-child(1){height:20%}
.fx-bh__meter i:nth-child(2){height:38%}
.fx-bh__meter i:nth-child(3){height:56%}
.fx-bh__meter i:nth-child(4){height:74%;background:rgba(255,198,122,0.72)}
.fx-bh__meter i:nth-child(5){height:52%}
.fx-bh__meter i:nth-child(6){height:30%}
.fx-bh__meter i:nth-child(7){height:16%}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const practical = root.querySelector('[data-practical]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;

  let x = 0.62;
  let y = 0.3;
  let raf = 0;

  function paint() {
    practical.style.transform = 'translate3d(' + ((x - 0.62) * 46).toFixed(1) + '%,' + ((y - 0.3) * 40).toFixed(1) + '%,0)';
    read.textContent = 'PRACTICAL ' + Math.round(24 + x * 60) + '%';
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    x = Math.max(0.12, Math.min(0.9, (event.clientX - rect.left) / Math.max(1, rect.width)));
    y = Math.max(0.1, Math.min(0.8, (event.clientY - rect.top) / Math.max(1, rect.height)));
  }, { signal });

  stage.addEventListener('keydown', (event) => {
    let used = true;
    if (event.key === 'ArrowRight') x = Math.min(0.9, x + 0.05);
    else if (event.key === 'ArrowLeft') x = Math.max(0.12, x - 0.05);
    else if (event.key === 'ArrowUp') y = Math.max(0.1, y - 0.05);
    else if (event.key === 'ArrowDown') y = Math.min(0.8, y + 0.05);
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
  rootClass: 'fx-bh',
  componentName: 'BlueHourAmbient'
});

export const mount = component.mount;
export const code = component.code;
export default component;
