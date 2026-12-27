import { define } from '../_kit.js';

/* 15 — Subject over headline
   The headline runs the full width and the subject sits in front of its
   right half, framed in an arch. Scroll lifts the subject faster than the
   type; the pointer adds a slow counter-move. */

export const meta = {
  slug: 'subject-over-headline',
  name: 'Subject over headline',
  group: 'Photo Depth',
  blurb: 'A full-width headline with the subject framed in an arch in front of its right half — scroll lifts the portrait faster than the type.',
  hint: 'scroll the page past the hero'
};

const html = `
<div class="fx-sh" data-root>
  <div class="fx-sh__bg" aria-hidden="true"></div>
  <div class="fx-sh__stage" data-stage>
    <div class="fx-sh__kicker" aria-hidden="true"><i></i>PORTRAIT · 01 / 01</div>

    <h2 class="fx-sh__head" data-head aria-label="Headline BEYOND">
      <span class="fx-sh__line" data-line>BEYOND</span>
    </h2>

    <figure class="fx-sh__portrait" data-portrait>
      <img loading="lazy" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&amp;fit=crop&amp;w=460&amp;h=610&amp;q=78" alt="Portrait of a man in a grey sweater" decoding="async" />
      <span class="fx-sh__bleed" aria-hidden="true"></span>
    </figure>

    <div class="fx-sh__caption">
      <span>SUBJECT OVER TYPE</span>
      <span>SCROLL PARALLAX · 2 SPEEDS</span>
    </div>

    <div class="fx-sh__sweep" aria-hidden="true"></div>
  </div>

  <div class="fx-sh__hud">
    <span class="fx-sh__tag">SUBJECT / HEADLINE</span>
    <span class="fx-sh__read" data-read>LIFT 0 PX</span>
  </div>
  <p class="fx-sh__hint">SCROLL TO LIFT · MOVE TO COUNTER</p>
</div>
`;

const css = `
.fx-sh{position:relative;width:100%;height:100%;overflow:hidden;background:#0A0F15;color:#F1F5F9;
  font-family:'Switzer','Helvetica Neue',Arial,sans-serif;container-type:inline-size}
.fx-sh *,.fx-sh *::before,.fx-sh *::after{box-sizing:border-box}
.fx-sh__bg{position:absolute;inset:0;background:
  radial-gradient(60% 70% at 74% 20%,rgba(6,182,212,.22),transparent 66%),
  radial-gradient(50% 60% at 12% 90%,rgba(99,102,241,.16),transparent 70%),
  #0A0F15}
.fx-sh__bg::after{content:"";position:absolute;inset:0;
  background-image:linear-gradient(to right,rgba(241,245,249,.05) 1px,transparent 1px);background-size:25% 100%;
  mask-image:linear-gradient(to bottom,rgba(0,0,0,.7),transparent 70%)}
.fx-sh__stage{position:absolute;inset:0;overflow:hidden}
.fx-sh__kicker{position:absolute;right:16px;top:44px;display:flex;align-items:center;gap:7px;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#6A7C8C}
.fx-sh__kicker i{width:14px;height:1px;background:#06B6D4;order:2}
.fx-sh__head{position:absolute;left:27%;right:5%;top:47%;transform:translateY(-50%);margin:0;
  text-align:right;line-height:.8;white-space:nowrap;will-change:transform}
.fx-sh__line{display:inline-block;font-size:96px;font-size:clamp(44px,16.6cqw,124px);font-weight:600;letter-spacing:-.055em;
  color:#F1F5F9;text-shadow:1px 1px 0 #0E7490,2px 2px 0 #0C6A83,3px 3px 0 #0B5F76,4px 4px 0 #0A5468,5px 5px 0 #09495B,6px 6px 26px rgba(0,0,0,.7)}
.fx-sh__portrait{position:absolute;left:3%;bottom:0;margin:0;width:min(31cqw,225px);height:84%;
  border-radius:130px 130px 0 0;overflow:hidden;background:#0C141C;
  border:1px solid rgba(165,243,252,.3);border-bottom:0;
  box-shadow:0 30px 70px rgba(0,0,0,.65),inset 0 0 0 1px rgba(6,182,212,.16);
  will-change:transform}
.fx-sh__portrait img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 26%}
.fx-sh__bleed{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(180deg,rgba(6,182,212,.16),transparent 32%,transparent 60%,rgba(10,15,21,.85))}
.fx-sh__caption{position:absolute;right:16px;bottom:28px;align-items:flex-end;display:flex;flex-direction:column;gap:3px;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.16em;color:#5F6E7F}
.fx-sh__sweep{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:.5;
  background:linear-gradient(105deg,transparent 40%,rgba(165,243,252,.16) 48%,transparent 58%);
  animation:fx-sh-sweep 9s ease-in-out infinite}
@keyframes fx-sh-sweep{0%,100%{transform:translateX(-26%)}50%{transform:translateX(26%)}}
.fx-sh__hud{position:absolute;left:16px;top:14px;right:16px;display:flex;justify-content:space-between;align-items:baseline;gap:10px;pointer-events:none}
.fx-sh__tag,.fx-sh__read{font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase}
.fx-sh__tag{color:#A5F3FC}
.fx-sh__read{color:#5F6E7F;font-variant-numeric:tabular-nums}
.fx-sh__hint{position:absolute;left:16px;right:16px;bottom:10px;margin:0;text-align:center;
  font-family:ui-monospace,'SFMono-Regular',Menlo,monospace;font-size:7px;letter-spacing:.18em;color:#44515F;pointer-events:none}
@media (prefers-reduced-motion:reduce){.fx-sh__sweep{animation:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0A0F15] text-[#F1F5F9] [container-type:inline-size]" data-root>
  <div class="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_70%_at_74%_20%,rgba(6,182,212,0.22),transparent_66%),radial-gradient(50%_60%_at_12%_90%,rgba(99,102,241,0.16),transparent_70%)]" aria-hidden="true"></div>

  <div class="absolute inset-0 overflow-hidden" data-stage>
    <div class="fx-sh__kicker" aria-hidden="true"><i></i>PORTRAIT · 01 / 01</div>

    <h2 class="fx-sh__head" data-head aria-label="Headline BEYOND">
      <span class="fx-sh__line" data-line>BEYOND</span>
    </h2>

    <figure class="fx-sh__portrait" data-portrait>
      <img loading="lazy" src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&amp;fit=crop&amp;w=460&amp;h=610&amp;q=78" alt="Portrait of a man in a grey sweater" decoding="async" />
      <span class="fx-sh__bleed" aria-hidden="true"></span>
    </figure>

    <div class="fx-sh__caption">
      <span>SUBJECT OVER TYPE</span>
      <span>SCROLL PARALLAX · 2 SPEEDS</span>
    </div>

    <div class="fx-sh__sweep" aria-hidden="true"></div>
  </div>

  <div class="pointer-events-none absolute inset-x-4 top-3.5 flex items-baseline justify-between gap-2.5">
    <span class="fx-sh__tag font-mono text-[8px] uppercase tracking-[0.16em] text-[#A5F3FC]">SUBJECT / HEADLINE</span>
    <span class="fx-sh__read font-mono text-[8px] uppercase tracking-[0.16em] text-[#5F6E7F]" data-read>LIFT 0 PX</span>
  </div>
  <p class="pointer-events-none absolute inset-x-4 bottom-2.5 m-0 text-center font-mono text-[7px] tracking-[0.18em] text-[#44515F]">SCROLL TO LIFT · MOVE TO COUNTER</p>
</div>
`;

const twCss = `
.fx-sh__bg::after{content:"";position:absolute;inset:0;background-image:linear-gradient(to_right,rgba(241,245,249,0.05)_1px,transparent_1px);background-size:25%_100%;mask-image:linear-gradient(to_bottom,rgba(0,0,0,0.7),transparent_70%)}
.fx-sh__kicker{position:absolute;right:16px;top:44px;display:flex;align-items:center;gap:7px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.18em;color:#6A7C8C}
.fx-sh__kicker i{width:14px;height:1px;background:#06B6D4;order:2}
.fx-sh__head{position:absolute;left:27%;right:5%;top:47%;transform:translateY(-50%);margin:0;text-align:right;line-height:0.8;white-space:nowrap;will-change:transform}
.fx-sh__line{display:inline-block;font-size:96px;font-size:clamp(44px,16.6cqw,124px);font-weight:600;letter-spacing:-0.055em;color:#F1F5F9;text-shadow:1px 1px 0 #0E7490,2px 2px 0 #0C6A83,3px 3px 0 #0B5F76,4px 4px 0 #0A5468,5px 5px 0 #09495B,6px 6px 26px rgba(0,0,0,0.7)}
.fx-sh__portrait{position:absolute;left:3%;bottom:0;margin:0;width:min(31cqw,225px);height:84%;border-radius:130px 130px 0 0;overflow:hidden;background:#0C141C;border:1px solid rgba(165,243,252,0.3);border-bottom:0;box-shadow:0 30px 70px rgba(0,0,0,0.65);will-change:transform}
.fx-sh__portrait img{display:block;width:100%;height:100%;object-fit:cover;object-position:50% 26%}
.fx-sh__bleed{position:absolute;inset:0;pointer-events:none;background:linear-gradient(180deg,rgba(6,182,212,0.16),transparent_32%,transparent_60%,rgba(10,15,21,0.85))}
.fx-sh__caption{position:absolute;right:16px;bottom:28px;align-items:flex-end;display:flex;flex-direction:column;gap:3px;font-family:ui-monospace,Menlo,monospace;font-size:7px;letter-spacing:0.16em;color:#5F6E7F}
.fx-sh__sweep{position:absolute;inset:0;pointer-events:none;mix-blend-mode:screen;opacity:0.5;background:linear-gradient(105deg,transparent_40%,rgba(165,243,252,0.16)_48%,transparent_58%);animation:fx-sh-sweep 9s ease-in-out infinite}
@keyframes fx-sh-sweep{0%,100%{transform:translateX(-26%)}50%{transform:translateX(26%)}}
@media (prefers-reduced-motion:reduce){.fx-sh__sweep{animation:none}}
`;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const head = root.querySelector('[data-head]');
  const portrait = root.querySelector('[data-portrait]');
  const read = root.querySelector('[data-read]');
  const ac = new AbortController();
  const signal = ac.signal;
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lift = 0;
  let px = 0;
  let cx = 0;
  let raf = 0;

  function measure() {
    const rect = root.getBoundingClientRect();
    const vh = window.innerHeight || 800;
    const p = Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
    lift = (p - 0.5) * 78;
    read.textContent = 'LIFT ' + Math.round(lift) + ' PX';
  }

  function paint() {
    portrait.style.transform = 'translate3d(' + (cx * 14).toFixed(1) + 'px,' + (-lift).toFixed(1) + 'px,0)';
    head.style.transform = 'translateY(calc(-50% + ' + (lift * 0.34).toFixed(1) + 'px))';
  }

  function loop() {
    cx += (px - cx) * 0.06;
    paint();
    raf = window.requestAnimationFrame(loop);
  }

  stage.addEventListener('pointermove', (event) => {
    const rect = stage.getBoundingClientRect();
    px = (event.clientX - rect.left) / rect.width - 0.5;
    if (reduce) { cx = px; paint(); }
  }, { signal });
  stage.addEventListener('pointerleave', () => { px = 0; if (reduce) { cx = 0; paint(); } }, { signal });

  let queued = false;
  const schedule = () => {
    if (queued) return;
    queued = true;
    window.requestAnimationFrame(() => { queued = false; measure(); if (reduce) paint(); });
  };
  window.addEventListener('scroll', schedule, { passive: true, signal });
  window.addEventListener('resize', schedule, { signal });

  measure();
  paint();
  if (!reduce) {
    raf = window.requestAnimationFrame(loop);
    ac.signal.addEventListener('abort', () => window.cancelAnimationFrame(raf));
  }
  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sh',
  componentName: 'SubjectOverHeadline'
});

export const mount = component.mount;
export const code = component.code;
export default component;
