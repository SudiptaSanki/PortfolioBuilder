import { define } from '../_kit.js';

/* 18 — Shred undo action
   A destructive "Delete draft" button that shreds the document into
   twelve staggered paper strips which drop through the slot below. An
   Undo toast appears for five seconds; Undo re-assembles the strips in
   reverse order, and if the timer runs out the draft is gone for good
   and a New draft button takes its place. */

export const meta = {
  slug: 'shred-undo-action',
  name: 'Shred undo action',
  group: 'Nav, Tabs & CTA Controls',
  blurb: 'A destructive Delete draft button that shreds a note into twelve staggered paper strips falling through a glowing slot. An Undo toast with a five-second countdown appears; Undo re-assembles the strips in reverse, while letting it expire leaves an empty well and a New draft button. Reduced motion swaps states instantly.',
  hint: 'press Delete draft to shred · press Undo in the toast within five seconds · or let it expire'
};

const html = `
<div class="fx-sua__inner" data-root>
  <div class="fx-sua__hud">
    <span class="fx-sua__tag"><i aria-hidden="true"></i>SHRED · UNDO ACTION</span>
    <span class="fx-sua__read" data-read>STATE WHOLE · SHREDS 0</span>
  </div>

  <div class="fx-sua__center">
    <div class="fx-sua__doc" data-doc data-state="whole">
      <div class="fx-sua__paper" data-paper>
        <span class="fx-sua__stamp">DRAFT</span>
        <p class="fx-sua__kicker">Q4 LAUNCH NOTE</p>
        <h3 class="fx-sua__title">The tide table</h3>
        <p class="fx-sua__line">Ship the shader pack on the 24th, keep the copy short, and let the glass do the talking.</p>
        <div class="fx-sua__meta"><span>4 min read</span><span>Edited 2h ago</span></div>
      </div>
      <div class="fx-sua__strips" data-strips aria-hidden="true"></div>
      <div class="fx-sua__well" aria-hidden="true"><span>SHREDDED · NOTHING LEFT</span></div>
    </div>

    <div class="fx-sua__slot" aria-hidden="true"><i></i></div>

    <div class="fx-sua__actions">
      <button class="fx-sua__delete" type="button" data-delete>Delete draft</button>
      <button class="fx-sua__new" type="button" data-new hidden>New draft</button>
    </div>
  </div>

  <div class="fx-sua__toast" data-toast role="status" aria-live="polite">
    <span class="fx-sua__toast-text" data-toast-text>Draft shredded</span>
    <button class="fx-sua__undo" type="button" data-undo>Undo</button>
    <i class="fx-sua__timer" data-timer aria-hidden="true"></i>
  </div>

  <p class="fx-sua__hint">12 PAPER STRIPS · STAGGER 18 MS · UNDO WINDOW 5 S</p>
</div>
`;

const css = `
.fx-sua{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-sua,.fx-sua *,.fx-sua *::before,.fx-sua *::after{box-sizing:border-box}
.fx-sua__inner{position:absolute;inset:0;overflow:hidden;display:grid;place-items:center;background:radial-gradient(80% 70% at 50% 34%,#111A24 0%,#080B10 58%,#050608 100%)}
.fx-sua__hud{position:absolute;left:14px;right:14px;top:13px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-sua__tag{display:inline-flex;align-items:center;gap:7px;padding:5px 10px;border-radius:999px;border:1px solid rgba(248,113,113,.36);background:rgba(8,9,12,.68);color:#FCA5A5;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;white-space:nowrap}
.fx-sua__tag i{width:5px;height:5px;border-radius:50%;background:#F87171;box-shadow:0 0 9px #F87171}
.fx-sua__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap}
.fx-sua__center{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:0;width:100%;padding:46px 16px 64px}
.fx-sua__doc{position:relative;width:min(86%,350px);height:168px}
.fx-sua__paper,.fx-sua__strip-in{position:absolute;inset:0;padding:15px 17px;border-radius:14px;border:1px solid rgba(244,244,241,.2);background:linear-gradient(170deg,#F4F1E9 0%,#E7E3D8 100%);color:#12151B;box-shadow:inset 0 1px 0 rgba(255,255,255,.7),0 16px 30px rgba(0,0,0,.42);overflow:hidden}
.fx-sua__paper{transition:opacity .12s linear}
.fx-sua__doc[data-state="shredding"] .fx-sua__paper,.fx-sua__doc[data-state="shredded"] .fx-sua__paper,.fx-sua__doc[data-state="restoring"] .fx-sua__paper,.fx-sua__doc[data-state="gone"] .fx-sua__paper{opacity:0}
.fx-sua__stamp{position:absolute;right:14px;top:14px;padding:3px 7px;border-radius:5px;border:1.5px solid #C2410C;color:#C2410C;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;font-weight:700;letter-spacing:.16em;transform:rotate(6deg)}
.fx-sua__kicker{margin:0 0 5px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.16em;color:#C2410C}
.fx-sua__title{margin:0 0 6px;font-size:20px;font-weight:700;letter-spacing:-.04em;line-height:1.05;color:#101319}
.fx-sua__line{margin:0 0 9px;font-size:11.5px;line-height:1.5;color:#3B4150;max-width:32ch}
.fx-sua__meta{display:flex;gap:12px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.05em;color:#6B7280}
.fx-sua__strips{position:absolute;inset:0;display:none;pointer-events:none;overflow:visible;z-index:2}
.fx-sua__doc[data-state="shredding"] .fx-sua__strips,.fx-sua__doc[data-state="restoring"] .fx-sua__strips{display:block}
.fx-sua__strip{position:absolute;top:0;height:100%;overflow:hidden;will-change:transform,opacity;transform:translate3d(0,0,0);opacity:1}
.fx-sua__strip-in{inset:auto;top:0;left:0;height:100%;border-radius:0;border-left:0;border-right:0;box-shadow:none;transition:none}
.fx-sua__strip:first-child .fx-sua__strip-in{border-left:1px solid rgba(244,244,241,.2);border-radius:14px 0 0 14px}
.fx-sua__strip:last-child .fx-sua__strip-in{border-right:1px solid rgba(244,244,241,.2);border-radius:0 14px 14px 0}
.fx-sua__well{position:absolute;inset:0;display:grid;place-items:center;border-radius:14px;border:1px dashed rgba(244,244,241,.18);background:rgba(10,13,18,.5);opacity:0;transition:opacity .3s}
.fx-sua__well span{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.2em;color:#6E7A8C}
.fx-sua__doc[data-state="shredded"] .fx-sua__well,.fx-sua__doc[data-state="gone"] .fx-sua__well{opacity:1}
.fx-sua__slot{width:min(92%,390px);height:12px;margin-top:6px;border-radius:999px;background:linear-gradient(180deg,#05070A,#12161D);border:1px solid rgba(244,244,241,.16);box-shadow:inset 0 2px 5px rgba(0,0,0,.8);display:grid;place-items:center;overflow:hidden}
.fx-sua__slot i{display:block;width:72%;height:3px;border-radius:999px;background:rgba(34,211,238,.22);transition:background .3s,box-shadow .3s}
.fx-sua__doc[data-state="shredding"] + .fx-sua__slot i,.fx-sua__doc[data-state="restoring"] + .fx-sua__slot i{background:rgba(245,158,11,.9);box-shadow:0 0 14px rgba(245,158,11,.9)}
/* strips fall and return with inline transitions set by setup() */
.fx-sua__actions{display:flex;align-items:center;gap:10px;margin-top:20px}
.fx-sua__delete,.fx-sua__new{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 20px;border-radius:999px;font-family:inherit;font-size:12.5px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s,box-shadow .3s}
.fx-sua__delete{border:1px solid rgba(248,113,113,.5);background:rgba(46,16,16,.7);color:#FECACA}
.fx-sua__new{border:1px solid rgba(245,158,11,.5);background:rgba(46,32,10,.72);color:#FDE7B8}
.fx-sua__new[hidden],.fx-sua__delete[hidden]{display:none}
.fx-sua__delete:active,.fx-sua__new:active{transform:scale(.95)}
.fx-sua__delete:focus-visible,.fx-sua__new:focus-visible{outline:2px solid #22D3EE;outline-offset:3px}
@media (hover:hover){
  .fx-sua__delete:hover{transform:translateY(-2px);background:#7F1D1D;border-color:#F87171;color:#FFF1F1;box-shadow:0 10px 22px rgba(248,113,113,.22)}
  .fx-sua__new:hover{transform:translateY(-2px);background:#F59E0B;border-color:transparent;color:#1A1002;box-shadow:0 10px 22px rgba(245,158,11,.24)}
}
.fx-sua__toast{position:absolute;left:50%;bottom:22px;z-index:20;display:flex;align-items:center;gap:10px;padding:7px 8px 7px 16px;border-radius:999px;border:1px solid rgba(244,244,241,.22);background:rgba(14,18,25,.96);box-shadow:0 18px 36px rgba(0,0,0,.55);transform:translate(-50%,18px) scale(.96);opacity:0;pointer-events:none;overflow:hidden;transition:opacity .26s,transform .38s cubic-bezier(.2,1.4,.35,1)}
.fx-sua__toast.is-on{opacity:1;transform:translate(-50%,0) scale(1);pointer-events:auto}
.fx-sua__toast-text{font-size:12px;color:#E7E9EE;white-space:nowrap}
.fx-sua__undo{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 18px;border-radius:999px;border:0;background:#F4F4F1;color:#0B0D11;font-family:inherit;font-size:12px;font-weight:700;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .3s cubic-bezier(.2,1.5,.4,1),background .25s}
.fx-sua__undo:active{transform:scale(.95)}
.fx-sua__undo:focus-visible{outline:2px solid #22D3EE;outline-offset:2px}
@media (hover:hover){
  .fx-sua__undo:hover{transform:translateY(-1px);background:#22D3EE;color:#06171C}
}
.fx-sua__timer{position:absolute;left:0;bottom:0;height:2px;width:100%;background:linear-gradient(90deg,#F59E0B,#22D3EE);transform-origin:left center;transform:scaleX(0)}
.fx-sua__toast.is-on .fx-sua__timer{animation:fx-sua-timer 5s linear forwards}
@keyframes fx-sua-timer{from{transform:scaleX(1)}to{transform:scaleX(0)}}
.fx-sua__hint{position:absolute;left:0;right:0;bottom:12px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.58);pointer-events:none}
@container (max-width:440px){
  .fx-sua__hint,.fx-sua__read{display:none}
  .fx-sua__doc{height:176px}
  .fx-sua__title{font-size:18px}
}
@media (prefers-reduced-motion:reduce){
  .fx-sua__delete,.fx-sua__new,.fx-sua__undo,.fx-sua__toast{transition:none !important}
  .fx-sua__toast.is-on .fx-sua__timer{animation-duration:5s}
}
`;

const twHtml = `
<div class="fx-sua__inner absolute inset-0 grid place-items-center overflow-hidden" data-root>
  <div class="fx-sua__hud pointer-events-none absolute inset-x-3.5 top-3 z-[8] flex items-center justify-between gap-2">
    <span class="fx-sua__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2.5 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>SHRED · UNDO ACTION</span>
    <span class="fx-sua__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.08em]" data-read>STATE WHOLE · SHREDS 0</span>
  </div>

  <div class="fx-sua__center relative z-[3] flex w-full flex-col items-center pb-16">
    <div class="fx-sua__doc relative h-[168px] w-[min(86%,350px)]" data-doc data-state="whole">
      <div class="fx-sua__paper absolute inset-0 overflow-hidden rounded-[14px] px-4 py-3.5" data-paper>
        <span class="fx-sua__stamp absolute right-3.5 top-3.5 rounded-[5px] px-2 py-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7px] font-bold tracking-[0.16em]">DRAFT</span>
        <p class="fx-sua__kicker mb-1 mt-0 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.16em]">Q4 LAUNCH NOTE</p>
        <h3 class="fx-sua__title mb-1.5 mt-0 text-lg font-bold">The tide table</h3>
        <p class="fx-sua__line mb-2 mt-0">Ship the shader pack on the 24th, keep the copy short, and let the glass do the talking.</p>
        <div class="fx-sua__meta flex gap-3 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.05em]"><span>4 min read</span><span>Edited 2h ago</span></div>
      </div>
      <div class="fx-sua__strips pointer-events-none absolute inset-0 z-[2] hidden" data-strips aria-hidden="true"></div>
      <div class="fx-sua__well absolute inset-0 grid place-items-center rounded-[14px]" aria-hidden="true"><span class="font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.2em]">SHREDDED · NOTHING LEFT</span></div>
    </div>

    <div class="fx-sua__slot mt-1.5 grid h-3 w-[min(92%,390px)] place-items-center overflow-hidden rounded-full" aria-hidden="true"><i class="block h-[3px] w-[72%] rounded-full"></i></div>

    <div class="fx-sua__actions mt-5 flex items-center gap-2.5">
      <button class="fx-sua__delete inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-5 font-semibold" type="button" data-delete>Delete draft</button>
      <button class="fx-sua__new inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-5 font-semibold" type="button" data-new hidden>New draft</button>
    </div>
  </div>

  <div class="fx-sua__toast absolute bottom-5 left-1/2 z-20 flex items-center gap-2.5 overflow-hidden rounded-full py-1.5 pl-4 pr-2" data-toast role="status" aria-live="polite">
    <span class="fx-sua__toast-text whitespace-nowrap" data-toast-text>Draft shredded</span>
    <button class="fx-sua__undo inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-bold" type="button" data-undo>Undo</button>
    <i class="fx-sua__timer absolute bottom-0 left-0 h-0.5 w-full" data-timer aria-hidden="true"></i>
  </div>

  <p class="fx-sua__hint pointer-events-none absolute inset-x-0 bottom-3 m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">12 PAPER STRIPS · STAGGER 18 MS · UNDO WINDOW 5 S</p>
</div>
`;

const twCss = css;

function setup(root) {
  const doc = root.querySelector('[data-doc]');
  const paper = root.querySelector('[data-paper]');
  const stripsEl = root.querySelector('[data-strips]');
  const deleteBtn = root.querySelector('[data-delete]');
  const newBtn = root.querySelector('[data-new]');
  const toast = root.querySelector('[data-toast]');
  const toastText = root.querySelector('[data-toast-text]');
  const undoBtn = root.querySelector('[data-undo]');
  const readEl = root.querySelector('[data-read]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

  const STRIPS = 12;
  let state = 'whole';
  let shreds = 0;
  let timers = [];
  let ro = null;

  function later(fn, ms) {
    const id = window.setTimeout(fn, ms);
    timers.push(id);
    return id;
  }
  function clearTimers() {
    timers.forEach(function (id) { window.clearTimeout(id); });
    timers = [];
  }

  function buildStrips() {
    stripsEl.innerHTML = '';
    const w = paper.offsetWidth;
    const h = paper.offsetHeight;
    if (!w || !h) return;
    const sw = w / STRIPS;
    const html = paper.innerHTML;
    for (let i = 0; i < STRIPS; i += 1) {
      const strip = document.createElement('div');
      strip.className = 'fx-sua__strip';
      strip.style.left = (i * sw).toFixed(2) + 'px';
      strip.style.width = sw.toFixed(2) + 'px';
      strip.style.setProperty('--rot', ((i % 2 === 0 ? -1 : 1) * (1.5 + (i % 4) * 1.1)).toFixed(1) + 'deg');
      strip.style.setProperty('--dx', ((i - (STRIPS - 1) / 2) * 2.4).toFixed(1) + 'px');
      const inner = document.createElement('div');
      inner.className = 'fx-sua__strip-in fx-sua__paper';
      inner.innerHTML = html;
      inner.style.width = w + 'px';
      inner.style.height = h + 'px';
      inner.style.left = (-i * sw).toFixed(2) + 'px';
      strip.appendChild(inner);
      stripsEl.appendChild(strip);
    }
  }

  function paint() {
    readEl.textContent = 'STATE ' + state.toUpperCase() + ' · SHREDS ' + shreds;
    deleteBtn.hidden = state !== 'whole';
    newBtn.hidden = state !== 'shredded' && state !== 'gone';
  }

  function showToast(text) {
    toastText.textContent = text;
    toast.classList.remove('is-on');
    void toast.offsetWidth;
    toast.classList.add('is-on');
  }
  function hideToast() {
    toast.classList.remove('is-on');
  }

  function setState(next) {
    state = next;
    doc.setAttribute('data-state', next);
    paint();
  }

  function doShred() {
    if (state !== 'whole') return;
    clearTimers();
    shreds += 1;
    buildStrips();
    setState('shredding');
    showToast('Draft shredded');
    if (reduce) {
      setState('shredded');
      doc.setAttribute('data-state', 'shredded');
      later(function () { hideToast(); }, 5000);
      return;
    }
    /* let the strips paint at rest, then release them on the next frame */
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (state !== 'shredding') return;
        const strips = Array.from(stripsEl.children);
        strips.forEach(function (strip, i) {
          strip.style.transition = 'transform .58s cubic-bezier(.35,.6,.2,1), opacity .5s linear';
          strip.style.transitionDelay = (i * 18) + 'ms';
          strip.style.transform = 'translate3d(' + strip.style.getPropertyValue('--dx') + ',124px,0) rotate(' + strip.style.getPropertyValue('--rot') + ')';
          strip.style.opacity = '0';
        });
      });
    });
    later(function () {
      if (state !== 'shredding') return;
      setState('shredded');
    }, 760);
    later(function () {
      if (state !== 'shredded') return;
      hideToast();
      state = 'gone';
      paint();
      readEl.textContent = 'STATE GONE · SHREDS ' + shreds;
    }, 5000);
  }

  function doUndo() {
    if (state !== 'shredded' && state !== 'shredding' && state !== 'gone') return;
    clearTimers();
    hideToast();
    buildStrips();
    const strips = Array.from(stripsEl.children);
    strips.forEach(function (strip) {
      strip.style.transition = 'none';
      strip.style.transitionDelay = '0ms';
      strip.style.transform = 'translate3d(0,124px,0) rotate(' + strip.style.getPropertyValue('--rot') + ')';
      strip.style.opacity = '0';
    });
    setState('restoring');
    if (reduce) {
      setState('whole');
      return;
    }
    window.requestAnimationFrame(function () {
      window.requestAnimationFrame(function () {
        if (state !== 'restoring') return;
        strips.forEach(function (strip, i) {
          strip.style.transition = 'transform .5s cubic-bezier(.2,.9,.3,1), opacity .34s linear';
          strip.style.transitionDelay = ((STRIPS - 1 - i) * 16) + 'ms';
          strip.style.transform = 'translate3d(0,0,0)';
          strip.style.opacity = '1';
        });
      });
    });
    later(function () {
      if (state !== 'restoring') return;
      setState('whole');
    }, 760);
  }

  function doNew() {
    clearTimers();
    hideToast();
    setState('whole');
  }

  deleteBtn.addEventListener('click', doShred);
  undoBtn.addEventListener('click', doUndo);
  newBtn.addEventListener('click', doNew);

  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(function () {
      if (state === 'whole' || state === 'shredded' || state === 'gone') return;
      buildStrips();
    });
    ro.observe(paper);
  }

  paint();

  return function () {
    clearTimers();
    if (ro) ro.disconnect();
    deleteBtn.removeEventListener('click', doShred);
    undoBtn.removeEventListener('click', doUndo);
    newBtn.removeEventListener('click', doNew);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sua',
  componentName: 'ShredUndoAction'
});

export const mount = component.mount;
export const code = component.code;
export default component;
