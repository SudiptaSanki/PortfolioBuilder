import { define } from '../_kit.js';

/* 15 — Velocity stretch masthead
   A display masthead where each letter stretches and leans with pointer
   velocity: sweep quickly across the stage and the word pulls tall and
   slanted, then settles with a spring. The Word button cycles three
   headlines and the readout shows the live velocity. */

export const meta = {
  slug: 'velocity-stretch-masthead',
  name: 'Velocity stretch masthead',
  group: 'ASCII & Generative Type',
  blurb: 'A display masthead whose letters stretch tall, compress wide and lean with pointer velocity. Sweep quickly across the stage and the word pulls out of shape, then settles with a spring; the Word button cycles three headlines while the readout tracks live velocity.',
  hint: 'sweep the pointer fast across the word · press Word to swap'
};

const WORDS = ['MOMENTUM', 'FIELDWORK', 'UNZIPPED'];

const wordHtml = function (w) {
  return w.split('').map(function (ch) {
    return '<span class="fx-vsm__l">' + ch + '</span>';
  }).join('');
};

const html = `
<div class="fx-vsm__inner" data-root>
  <div class="fx-vsm__head">
    <p class="fx-vsm__read" data-read>Velocity 0.00</p>
    <button class="fx-vsm__word" type="button" data-word>Next word</button>
  </div>
  <div class="fx-vsm__stage" data-stage>
    <h3 class="fx-vsm__mast" data-mast aria-live="off">${wordHtml(WORDS[0])}</h3>
    <span class="fx-vsm__rule" data-rule aria-hidden="true"></span>
  </div>
  <p class="fx-vsm__hint">Pointer velocity stretches each letter · it springs back</p>
</div>
`;

const css = `
.fx-vsm{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-vsm,.fx-vsm *,.fx-vsm *::before,.fx-vsm *::after{box-sizing:border-box}
.fx-vsm__inner{position:absolute;inset:0;display:flex;flex-direction:column;gap:8px;padding:16px;background:radial-gradient(88% 82% at 50% 36%,#172432 0%,#0C0F14 62%,#080B10 100%)}
.fx-vsm__head{display:flex;align-items:center;justify-content:space-between;gap:10px}
.fx-vsm__read{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-vsm__word{appearance:none;min-height:44px;padding:0 16px;border-radius:999px;border:1px solid rgba(245,158,11,.5);background:rgba(245,158,11,.14);color:#FDE68A;font-family:inherit;font-size:11.5px;font-weight:600;cursor:pointer;touch-action:manipulation;outline:none;transition:background .22s,color .22s,border-color .22s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-vsm__word:focus-visible{outline:2px solid #F59E0B;outline-offset:2px}
.fx-vsm__word:active{transform:scale(.95)}
@media (hover:hover){.fx-vsm__word:hover{background:#F59E0B;border-color:#F59E0B;color:#1A1206}}
.fx-vsm__stage{position:relative;flex:1;min-height:0;border-radius:18px;border:1px solid rgba(234,240,246,.1);overflow:hidden;background:#0A0E15;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:ew-resize;touch-action:none}
.fx-vsm__mast{display:flex;align-items:center;justify-content:center;gap:0;margin:0;font-family:'Commit Mono',ui-monospace,SFMono-Regular,Menlo,monospace;font-weight:700;font-size:clamp(34px,9.4cqw,68px);line-height:1;letter-spacing:-.04em;color:#F6F8FB;white-space:nowrap;pointer-events:none}
.fx-vsm__l{display:inline-block;transform-origin:50% 88%;transition:color .2s;will-change:transform}
.fx-vsm__mast.is-hot .fx-vsm__l{color:#FDE68A}
.fx-vsm__mast.is-hot .fx-vsm__l:nth-child(2n){color:#7DD3FC}
.fx-vsm__rule{position:absolute;left:12%;right:12%;bottom:22%;height:1px;background:linear-gradient(90deg,transparent,rgba(245,158,11,.7),rgba(125,211,252,.7),transparent);transform:scaleX(var(--v,0));transition:transform .16s ease-out;pointer-events:none}
.fx-vsm__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-vsm__inner{padding:10px;gap:6px}
  .fx-vsm__read{font-size:7.5px}
  .fx-vsm__word{padding:0 12px;font-size:10.5px}
  .fx-vsm__hint{display:none}
  .fx-vsm__mast{font-size:clamp(26px,10.4cqw,44px)}
}
@media (prefers-reduced-motion:reduce){
  .fx-vsm__word,.fx-vsm__rule{transition:none !important}
}
`;

const twHtml = `
<div class="fx-vsm__inner absolute inset-0 flex flex-col gap-2 p-4" data-root>
  <div class="fx-vsm__head flex items-center justify-between gap-2.5">
    <p class="fx-vsm__read m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read>Velocity 0.00</p>
    <button class="fx-vsm__word min-h-11 cursor-pointer touch-manipulation rounded-full px-4 text-[11.5px] font-semibold" type="button" data-word>Next word</button>
  </div>
  <div class="fx-vsm__stage relative flex min-h-0 flex-1 cursor-ew-resize touch-none flex-col items-center justify-center overflow-hidden rounded-2xl" data-stage>
    <h3 class="fx-vsm__mast pointer-events-none m-0 flex items-center justify-center whitespace-nowrap font-mono font-bold leading-none" data-mast aria-live="off">${wordHtml(WORDS[0])}</h3>
    <span class="fx-vsm__rule pointer-events-none absolute h-px" data-rule aria-hidden="true"></span>
  </div>
  <p class="fx-vsm__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Pointer velocity stretches each letter · it springs back</p>
</div>
`;

const twCss = css;

function setup(root) {
  const stage = root.querySelector('[data-stage]');
  const mast = root.querySelector('[data-mast]');
  const readEl = root.querySelector('[data-read]');
  const rule = root.querySelector('[data-rule]');
  const wordBtn = root.querySelector('[data-word]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const WORDS = ['MOMENTUM', 'FIELDWORK', 'UNZIPPED'];
  let letters = Array.from(mast.querySelectorAll('.fx-vsm__l'));
  let wordIndex = 0;
  let velocity = 0;
  let target = 0;
  let lastX = null;
  let lastT = 0;
  let raf = 0;
  let clock = 0;
  let alive = true;
  let visible = true;
  let reduceTimer = 0;

  function apply(v) {
    clock += 0.016;
    letters.forEach(function (el, i) {
      const phase = Math.sin(clock * 5.2 + i * 0.72);
      const sy = 1 + v * 0.42 + phase * v * 0.14;
      const sx = 1 - v * 0.16;
      const skew = -v * 11 * (i - (letters.length - 1) / 2) / letters.length * 2;
      const ty = -Math.abs(v) * 8 * Math.abs(phase) + v * (i % 2 === 0 ? 3 : -3);
      el.style.transform = 'translateY(' + ty.toFixed(2) + 'px) skewX(' + skew.toFixed(2) + 'deg) scale(' + sx.toFixed(3) + ',' + sy.toFixed(3) + ')';
    });
    rule.style.setProperty('--v', Math.min(1, 0.08 + Math.abs(v) * 1.5).toFixed(3));
    readEl.textContent = 'Velocity ' + Math.abs(v).toFixed(2);
    root.setAttribute('data-vel', Math.abs(v).toFixed(2));
  }

  function loop(now) {
    raf = 0;
    if (!alive || reduce) return;
    const dt = lastT ? Math.min(0.05, (now - lastT) / 1000) : 0.016;
    lastT = now;
    velocity += (target - velocity) * Math.min(1, dt * 12);
    target *= Math.pow(0.012, dt);
    apply(velocity);
    if (Math.abs(velocity) > 0.004 || Math.abs(target) > 0.004) {
      if (visible) raf = window.requestAnimationFrame(loop);
    } else {
      velocity = 0;
      target = 0;
      apply(0);
      mast.classList.remove('is-hot');
    }
  }
  function start() {
    if (reduce || raf || !visible) return;
    lastT = 0;
    raf = window.requestAnimationFrame(loop);
  }
  function stop() {
    if (raf) window.cancelAnimationFrame(raf);
    raf = 0;
  }

  function onMove(e) {
    const now = performance.now();
    if (lastX != null) {
      const dx = e.clientX - lastX;
      const dtMs = Math.max(8, now - lastT);
      const v = Math.min(1.8, Math.abs(dx) / dtMs * 1.35 + (dx < 0 ? 0.08 : 0));
      if (v > 0.06) {
        target = v;
        mast.classList.add('is-hot');
      }
    }
    lastX = e.clientX;
    lastT = now;
    if (reduce) {
      velocity = Math.min(1.2, Math.abs(e.movementX || 0) / 18 + 0.15);
      apply(velocity);
      window.clearTimeout(reduceTimer);
      reduceTimer = window.setTimeout(function () { velocity = 0; apply(0); mast.classList.remove('is-hot'); }, 260);
      return;
    }
    start();
  }
  function onLeave() {
    lastX = null;
    target = 0;
    if (reduce) { velocity = 0; apply(0); mast.classList.remove('is-hot'); }
  }
  function onWord() {
    wordIndex = (wordIndex + 1) % WORDS.length;
    const word = WORDS[wordIndex];
    mast.innerHTML = '';
    for (let i = 0; i < word.length; i += 1) {
      const span = document.createElement('span');
      span.className = 'fx-vsm__l';
      span.textContent = word[i];
      mast.appendChild(span);
    }
    letters = Array.from(mast.querySelectorAll('.fx-vsm__l'));
    target = reduce ? 0 : 0.9;
    mast.classList.add('is-hot');
    apply(reduce ? 0.42 : velocity);
    if (!reduce) start();
  }

  stage.addEventListener('pointermove', onMove);
  stage.addEventListener('pointerleave', onLeave);
  wordBtn.addEventListener('click', onWord);
  apply(0);

  let io = null;
  if ('IntersectionObserver' in window) {
    io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        visible = entry.isIntersecting;
        if (visible) start(); else stop();
      });
    }, { threshold: 0.01 });
    io.observe(stage);
  }

  return function () {
    alive = false;
    stop();
    window.clearTimeout(reduceTimer);
    if (io) io.disconnect();
    stage.removeEventListener('pointermove', onMove);
    stage.removeEventListener('pointerleave', onLeave);
    wordBtn.removeEventListener('click', onWord);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-vsm',
  componentName: 'VelocityStretchMasthead'
});

export const mount = component.mount;
export const code = component.code;
export default component;
