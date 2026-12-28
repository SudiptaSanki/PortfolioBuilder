import { define } from '../_kit.js';

/* 18 — Palimpsest rewrite note
   An editorial note card carrying two cleanly cross-faded layers of ink:
   the marked-up draft (strikethrough cuts in dust rose, insertions in lime)
   and the accepted final. Switching Draft / Final fades the outgoing layer
   while the incoming lines rise with a 60 ms stagger; Mark edits underlines
   the three places where the final text changed. */

export const meta = {
  slug: 'palimpsest-rewrite-note',
  name: 'Palimpsest rewrite note',
  group: 'Tactile Cards & Media Controls',
  blurb: 'An editorial note card that cross-fades cleanly between draft and final ink. The draft layer shows three tracked edits — strikethrough cuts in dust rose and insertions in signal lime; the final layer is clean accepted copy. Switching Draft or Final fades the outgoing layer while the incoming lines rise with a 60 ms stagger, and Mark edits underlines the three places where the final text changed.',
  hint: 'switch between Draft and Final · mark the edits · watch the lines cross-fade in sequence'
};

const html = `
<div class="fx-prn__inner" data-root>
  <div class="fx-prn__card">
    <div class="fx-prn__head">
      <div>
        <p class="fx-prn__kicker">ISSUE 14 · EDITOR’S NOTE</p>
        <h3 class="fx-prn__title">Before the doors open</h3>
      </div>
      <span class="fx-prn__read" data-read>DRAFT · 3 EDITS · 74 WORDS</span>
    </div>

    <div class="fx-prn__body" data-body>
      <div class="fx-prn__layer fx-prn__layer--draft is-on" data-layer="draft">
        <p>The quiet part of <del>any good</del> <ins>a long</ins> workshop is the hour before the doors open. Tools are laid out <del>neatly</del> <ins>by hand</ins>, the kettle is already warm, and nothing has been asked of the day yet.</p>
        <p>What follows is mostly patience — <del>a lot of it</del> <ins>most of it</ins> — and the slow habit of looking twice at a seam before touching it.</p>
        <p>By evening the bench holds one finished object, a great deal of dust, and a notebook with three new questions in it.</p>
      </div>

      <div class="fx-prn__layer fx-prn__layer--final" data-layer="final">
        <p>The quiet part of <span class="fx-prn__edit" data-edit>a long</span> workshop is the hour before the doors open. Tools are laid out <span class="fx-prn__edit" data-edit>by hand</span>, the kettle is already warm, and nothing has been asked of the day yet.</p>
        <p>What follows is mostly patience — <span class="fx-prn__edit" data-edit>most of it</span> — and the slow habit of looking twice at a seam before touching it.</p>
        <p>By evening the bench holds one finished object, a great deal of dust, and a notebook with three new questions in it.</p>
      </div>
    </div>

    <div class="fx-prn__foot">
      <div class="fx-prn__seg" role="group" aria-label="Text version">
        <button class="fx-prn__segbtn" type="button" data-mode="draft" aria-pressed="true">Draft</button>
        <button class="fx-prn__segbtn" type="button" data-mode="final" aria-pressed="false">Final</button>
      </div>
      <button class="fx-prn__btn" type="button" data-mark aria-pressed="false">Mark edits</button>
      <span class="fx-prn__hint">60 MS LINE STAGGER</span>
    </div>
  </div>
</div>
`;

const css = `
.fx-prn{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#08090C;color:#F4F4F1;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-prn,.fx-prn *,.fx-prn *::before,.fx-prn *::after{box-sizing:border-box}
.fx-prn__inner{position:absolute;inset:0;overflow:hidden;display:flex;align-items:center;justify-content:center;padding:18px;background:radial-gradient(90% 85% at 50% 36%,#15122A 0%,#08090C 58%,#05060A 100%)}
.fx-prn__card{display:flex;flex-direction:column;gap:12px;width:min(100%,460px);padding:18px 20px 16px;border-radius:24px;border:1px solid rgba(244,244,241,.14);background:linear-gradient(170deg,rgba(23,21,38,.94),rgba(10,10,16,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.09),0 24px 50px rgba(0,0,0,.48)}
.fx-prn__head{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.fx-prn__kicker{margin:0 0 4px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.16em;color:#A78BFA}
.fx-prn__title{margin:0;font-size:21px;font-weight:600;letter-spacing:-.04em;line-height:1.08;color:#F4F4F1;text-wrap:balance}
.fx-prn__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.08em;color:#9BA3B4;font-variant-numeric:tabular-nums;white-space:nowrap;padding-top:3px}
.fx-prn__body{position:relative;display:grid;min-height:212px;padding:14px 16px;border-radius:16px;border:1px solid rgba(244,244,241,.09);background:rgba(8,9,14,.66)}
.fx-prn__layer{grid-area:1/1;display:flex;flex-direction:column;gap:9px;opacity:0;visibility:hidden;transform:translateY(8px);transition:opacity .42s ease,transform .46s cubic-bezier(.2,.8,.25,1),visibility 0s linear .46s}
.fx-prn__layer.is-on{opacity:1;visibility:visible;transform:none;transition:opacity .46s ease,transform .52s cubic-bezier(.2,.8,.25,1),visibility 0s}
.fx-prn__layer p{margin:0;font-size:13px;line-height:1.62;color:#DEDAF0;letter-spacing:-.005em;text-wrap:pretty;transition:opacity .4s ease,transform .5s cubic-bezier(.2,.8,.25,1)}
.fx-prn__layer:not(.is-on) p{opacity:0;transform:translateY(6px)}
.fx-prn__layer.is-on p{opacity:1;transform:none}
.fx-prn__layer.is-on p:nth-child(2){transition-delay:.06s}
.fx-prn__layer.is-on p:nth-child(3){transition-delay:.12s}
.fx-prn__layer--draft del{color:#FB9AA8;text-decoration:line-through;text-decoration-thickness:1.4px;text-decoration-color:rgba(251,154,168,.86)}
.fx-prn__layer--draft ins{color:#D9F99D;text-decoration:underline;text-decoration-thickness:1.4px;text-decoration-color:rgba(163,230,53,.72);text-underline-offset:3px}
.fx-prn__edit{color:#F4F4F1;border-radius:4px;padding:1px 0;background:transparent;box-shadow:inset 0 -1.5px 0 rgba(163,230,53,0);transition:background .3s,box-shadow .3s,color .3s}
.fx-prn__card.is-mark .fx-prn__edit{color:#F7FEE7;background:rgba(163,230,53,.16);box-shadow:inset 0 -1.5px 0 #A3E635}
.fx-prn__foot{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
.fx-prn__seg{display:inline-flex;padding:3px;border-radius:999px;border:1px solid rgba(244,244,241,.16);background:rgba(8,9,14,.7);gap:2px}
.fx-prn__segbtn{appearance:none;min-height:44px;padding:0 16px;border-radius:999px;border:0;background:transparent;color:#A7A3BC;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;transition:background .25s,color .25s,transform .3s cubic-bezier(.2,1.5,.4,1)}
.fx-prn__segbtn[aria-pressed="true"]{background:linear-gradient(160deg,#C4B5FD,#A78BFA 56%,#7C3AED);color:#150C2E;box-shadow:inset 0 1px 0 rgba(255,255,255,.45),0 6px 16px rgba(124,58,237,.32)}
.fx-prn__segbtn:focus-visible{outline:2px solid #A3E635;outline-offset:2px}
.fx-prn__btn{appearance:none;display:inline-flex;align-items:center;justify-content:center;min-height:44px;padding:0 15px;border-radius:999px;border:1px solid rgba(244,244,241,.2);background:rgba(244,244,241,.05);color:#E7E9EE;font-family:inherit;font-size:12px;font-weight:600;letter-spacing:-.01em;cursor:pointer;outline:none;touch-action:manipulation;transition:transform .32s cubic-bezier(.2,1.5,.4,1),background .25s,border-color .25s,color .25s}
.fx-prn__btn:active{transform:scale(.95)}
.fx-prn__btn[aria-pressed="true"]{background:#A3E635;border-color:transparent;color:#14200A}
.fx-prn__btn:focus-visible{outline:2px solid #A3E635;outline-offset:3px}
@media (hover:hover){
  .fx-prn__segbtn:hover{color:#F4F4F1}
  .fx-prn__segbtn[aria-pressed="true"]:hover{color:#150C2E}
  .fx-prn__btn:hover{transform:translateY(-2px);border-color:rgba(163,230,53,.55);background:rgba(163,230,53,.12);color:#F4F4F1}
  .fx-prn__btn[aria-pressed="true"]:hover{background:#BEF264;color:#14200A}
}
.fx-prn__hint{margin-left:auto;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.12em;color:rgba(155,163,180,.6)}
@container (max-width:420px){
  .fx-prn__inner{padding:10px}
  .fx-prn__card{padding:14px;gap:10px;border-radius:20px}
  .fx-prn__title{font-size:18px}
  .fx-prn__layer p{font-size:12px;line-height:1.55}
  .fx-prn__body{min-height:236px;padding:11px 12px}
  .fx-prn__hint,.fx-prn__read{display:none}
  .fx-prn__segbtn{padding:0 13px}
}
@media (prefers-reduced-motion:reduce){
  .fx-prn__layer,.fx-prn__layer p,.fx-prn__layer.is-on p,.fx-prn__segbtn,.fx-prn__btn,.fx-prn__edit{transition:none !important}
}
`;

const twHtml = `
<div class="fx-prn__inner absolute inset-0 flex items-center justify-center overflow-hidden p-4" data-root>
  <div class="fx-prn__card flex w-[min(100%,460px)] flex-col gap-3 rounded-3xl px-5 pb-4 pt-[18px]">
    <div class="fx-prn__head flex items-start justify-between gap-2.5">
      <div>
        <p class="fx-prn__kicker m-0 mb-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.16em]">ISSUE 14 · EDITOR’S NOTE</p>
        <h3 class="fx-prn__title m-0 text-[21px] font-semibold" data-name>Before the doors open</h3>
      </div>
      <span class="fx-prn__read whitespace-nowrap pt-0.5 font-[Commit_Mono,ui-monospace,monospace] text-[7px] tracking-[0.08em]" data-read>DRAFT · 3 EDITS · 74 WORDS</span>
    </div>

    <div class="fx-prn__body relative grid min-h-[212px] rounded-2xl px-4 py-3.5" data-body>
      <div class="fx-prn__layer fx-prn__layer--draft is-on flex flex-col gap-2.5" data-layer="draft">
        <p class="m-0">The quiet part of <del>any good</del> <ins>a long</ins> workshop is the hour before the doors open. Tools are laid out <del>neatly</del> <ins>by hand</ins>, the kettle is already warm, and nothing has been asked of the day yet.</p>
        <p class="m-0">What follows is mostly patience — <del>a lot of it</del> <ins>most of it</ins> — and the slow habit of looking twice at a seam before touching it.</p>
        <p class="m-0">By evening the bench holds one finished object, a great deal of dust, and a notebook with three new questions in it.</p>
      </div>

      <div class="fx-prn__layer fx-prn__layer--final flex flex-col gap-2.5" data-layer="final">
        <p class="m-0">The quiet part of <span class="fx-prn__edit" data-edit>a long</span> workshop is the hour before the doors open. Tools are laid out <span class="fx-prn__edit" data-edit>by hand</span>, the kettle is already warm, and nothing has been asked of the day yet.</p>
        <p class="m-0">What follows is mostly patience — <span class="fx-prn__edit" data-edit>most of it</span> — and the slow habit of looking twice at a seam before touching it.</p>
        <p class="m-0">By evening the bench holds one finished object, a great deal of dust, and a notebook with three new questions in it.</p>
      </div>
    </div>

    <div class="fx-prn__foot flex flex-wrap items-center gap-2">
      <div class="fx-prn__seg inline-flex gap-0.5 rounded-full p-[3px]" role="group" aria-label="Text version">
        <button class="fx-prn__segbtn inline-flex min-h-11 cursor-pointer touch-manipulation items-center rounded-full px-4 font-semibold" type="button" data-mode="draft" aria-pressed="true">Draft</button>
        <button class="fx-prn__segbtn inline-flex min-h-11 cursor-pointer touch-manipulation items-center rounded-full px-4 font-semibold" type="button" data-mode="final" aria-pressed="false">Final</button>
      </div>
      <button class="fx-prn__btn inline-flex min-h-11 cursor-pointer touch-manipulation items-center justify-center rounded-full px-4 font-semibold" type="button" data-mark aria-pressed="false">Mark edits</button>
      <span class="fx-prn__hint ml-auto font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">60 MS LINE STAGGER</span>
    </div>
  </div>
</div>
`;

const twCss = css;

function setup(root) {
  const card = root.querySelector('.fx-prn__card');
  const readEl = root.querySelector('[data-read]');
  const modeBtns = Array.from(root.querySelectorAll('[data-mode]'));
  const layers = {
    draft: root.querySelector('[data-layer="draft"]'),
    final: root.querySelector('[data-layer="final"]')
  };
  const markBtn = root.querySelector('[data-mark]');

  let mode = 'draft';
  let marked = false;

  function countWords(el) {
    return (el.textContent || '').trim().split(/\s+/).filter(Boolean).length;
  }

  function paint() {
    Object.keys(layers).forEach(function (key) {
      layers[key].classList.toggle('is-on', key === mode);
      layers[key].setAttribute('aria-hidden', key === mode ? 'false' : 'true');
    });
    modeBtns.forEach(function (btn) {
      btn.setAttribute('aria-pressed', btn.getAttribute('data-mode') === mode ? 'true' : 'false');
    });
    card.classList.toggle('is-mark', marked);
    markBtn.setAttribute('aria-pressed', marked ? 'true' : 'false');
    markBtn.textContent = marked ? 'Edits marked' : 'Mark edits';
    const words = countWords(layers[mode]);
    readEl.textContent = mode.toUpperCase() + ' · 3 EDITS · ' + words + ' WORDS';
  }

  function onMode(e) {
    const next = e.currentTarget.getAttribute('data-mode');
    if (next === mode) return;
    mode = next;
    paint();
  }
  function onMark() {
    marked = !marked;
    paint();
  }

  modeBtns.forEach(function (btn) { btn.addEventListener('click', onMode); });
  markBtn.addEventListener('click', onMark);

  paint();

  return function () {
    modeBtns.forEach(function (btn) { btn.removeEventListener('click', onMode); });
    markBtn.removeEventListener('click', onMark);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-prn',
  componentName: 'PalimpsestRewriteNote'
});

export const mount = component.mount;
export const code = component.code;
export default component;
