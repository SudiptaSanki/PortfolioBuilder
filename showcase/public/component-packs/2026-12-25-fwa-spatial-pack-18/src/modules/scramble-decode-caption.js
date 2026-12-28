import { define } from '../_kit.js';

/* 16 — Scramble decode caption link
   A caption link that decodes itself: on hover, focus or press the label
   scrambles through glyphs and resolves letter by letter into the real
   sentence. Three captions cycle on click; the readout reports when the
   decode has finished. */

export const meta = {
  slug: 'scramble-decode-caption',
  name: 'Scramble decode caption',
  group: 'ASCII & Generative Type',
  blurb: 'A caption link that decodes itself on hover, focus or press: the label scrambles through glyphs and resolves letter by letter into the real sentence. Three captions cycle on click, and the readout confirms when the decode has finished.',
  hint: 'hover or press the caption · press again to cycle captions'
};

const CAPTIONS = [
  { text: 'Open the 2026 archive', note: 'Decoded · Open the 2026 archive' },
  { text: 'Read the liner notes', note: 'Decoded · Read the liner notes' },
  { text: 'Play the full tour', note: 'Decoded · Play the full tour' }
];

const html = `
<div class="fx-sdc__inner" data-root>
  <div class="fx-sdc__card">
    <p class="fx-sdc__kicker">Chapter caption</p>
    <button class="fx-sdc__link" type="button" data-link aria-label="Open the 2026 archive">
      <span class="fx-sdc__text" data-text>Open the 2026 archive</span>
      <span class="fx-sdc__arrow" aria-hidden="true">↗</span>
    </button>
    <p class="fx-sdc__read" data-read>Caption ready · hover or press</p>
  </div>
  <p class="fx-sdc__hint">Hover, focus or press the caption to decode it</p>
</div>
`;

const css = `
.fx-sdc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;background:#0C0F14;color:#EAF0F6;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;-webkit-tap-highlight-color:transparent}
.fx-sdc,.fx-sdc *,.fx-sdc *::before,.fx-sdc *::after{box-sizing:border-box}
.fx-sdc__inner{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px;background:radial-gradient(86% 80% at 50% 40%,#172432 0%,#0C0F14 62%,#080B10 100%)}
.fx-sdc__card{width:min(100%,400px);display:flex;flex-direction:column;gap:8px;padding:20px 20px 16px;border-radius:22px;border:1px solid rgba(234,240,246,.13);background:linear-gradient(170deg,rgba(22,30,42,.95),rgba(10,14,20,.97));box-shadow:inset 0 1px 0 rgba(255,255,255,.08),0 22px 44px rgba(0,0,0,.46)}
.fx-sdc__kicker{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;text-transform:uppercase;color:#F59E0B}
.fx-sdc__link{appearance:none;display:inline-flex;align-items:center;gap:10px;align-self:flex-start;min-height:52px;padding:8px 6px 8px 0;border:0;border-bottom:2px dashed rgba(245,158,11,.45);background:transparent;color:#F6F8FB;font-family:inherit;text-align:left;cursor:pointer;outline:none;touch-action:manipulation;transition:border-color .24s,color .24s,transform .26s cubic-bezier(.2,1.4,.4,1)}
.fx-sdc__link:focus-visible{outline:2px solid #F59E0B;outline-offset:4px;border-radius:4px}
.fx-sdc__link:active{transform:translateY(1px) scale(.99)}
@media (hover:hover){.fx-sdc__link:hover{border-bottom-style:solid;border-bottom-color:#F59E0B}}
.fx-sdc__link.is-decoded{border-bottom-style:solid;border-bottom-color:#7DD3FC}
.fx-sdc__text{font-size:26px;font-weight:650;letter-spacing:-.04em;line-height:1.08;font-variant-ligatures:none;white-space:nowrap}
.fx-sdc__link.is-decoding .fx-sdc__text{color:#FDE68A}
.fx-sdc__arrow{font-size:22px;line-height:1;color:#F59E0B;transition:transform .3s cubic-bezier(.2,1.5,.4,1),color .24s}
.fx-sdc__link.is-decoded .fx-sdc__arrow{color:#7DD3FC;transform:translate(2px,-2px)}
.fx-sdc__read{margin:6px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:8.5px;letter-spacing:.06em;color:#7DD3FC;font-variant-numeric:tabular-nums}
.fx-sdc__hint{margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:rgba(183,194,207,.62);text-transform:uppercase}
@container (max-width:390px){
  .fx-sdc__inner{padding:10px}
  .fx-sdc__card{padding:15px 14px 12px;border-radius:18px}
  .fx-sdc__text{font-size:20px}
  .fx-sdc__hint{display:none}
}
@media (prefers-reduced-motion:reduce){
  .fx-sdc__link,.fx-sdc__arrow{transition:none !important}
}
`;

const twHtml = `
<div class="fx-sdc__inner absolute inset-0 flex flex-col items-center justify-center gap-3 p-4" data-root>
  <div class="fx-sdc__card flex w-full max-w-[400px] flex-col gap-2 rounded-3xl px-5 pb-4 pt-5">
    <p class="fx-sdc__kicker m-0 font-[Commit_Mono,ui-monospace,monospace] text-[8px] uppercase tracking-[0.14em]">Chapter caption</p>
    <button class="fx-sdc__link inline-flex min-h-[52px] cursor-pointer touch-manipulation items-center gap-2.5 self-start border-0 border-b-2 border-dashed bg-transparent py-2 pr-1.5 text-left" type="button" data-link aria-label="Open the 2026 archive">
      <span class="fx-sdc__text whitespace-nowrap text-[26px] font-semibold leading-none" data-text>Open the 2026 archive</span>
      <span class="fx-sdc__arrow text-[22px] leading-none" aria-hidden="true">↗</span>
    </button>
    <p class="fx-sdc__read m-0 mt-1.5 font-[Commit_Mono,ui-monospace,monospace] text-[8.5px] tracking-[0.06em]" data-read>Caption ready · hover or press</p>
  </div>
  <p class="fx-sdc__hint m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] uppercase tracking-[0.12em]">Hover, focus or press the caption to decode it</p>
</div>
`;

const twCss = css;

function setup(root) {
  const link = root.querySelector('[data-link]');
  const textEl = root.querySelector('[data-text]');
  const readEl = root.querySelector('[data-read]');
  const reduce = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ0123456789#$%&*+=';
  const CAPS = ['Open the 2026 archive', 'Read the liner notes', 'Play the full tour'];
  let index = 0;
  let timer = 0;
  let frame = 0;

  function finish() {
    const text = CAPS[index];
    textEl.textContent = text;
    link.classList.remove('is-decoding');
    link.classList.add('is-decoded');
    link.setAttribute('aria-label', text);
    readEl.textContent = 'Decoded · ' + text;
    root.setAttribute('data-decoded', 'true');
  }

  function decode(targetIndex) {
    if (timer) window.clearInterval(timer);
    index = targetIndex;
    const text = CAPS[index];
    link.classList.remove('is-decoded');
    if (reduce) { finish(); return; }
    link.classList.add('is-decoding');
    let step = 0;
    const total = Math.max(18, text.length * 2);
    readEl.textContent = 'Decoding · ' + text;
    root.setAttribute('data-decoded', 'false');
    timer = window.setInterval(function () {
      step += 1;
      const reveal = Math.floor((step / total) * text.length);
      let out = '';
      for (let i = 0; i < text.length; i += 1) {
        const ch = text[i];
        if (i < reveal || ch === ' ') out += ch;
        else out += GLYPHS[(frame * 7 + i * 13 + step * 3) % GLYPHS.length];
      }
      frame += 1;
      textEl.textContent = out;
      if (step >= total) {
        window.clearInterval(timer);
        timer = 0;
        finish();
      }
    }, 28);
  }

  function onHover() { if (!timer) decode(index); }
  function onFocus() { if (!timer) decode(index); }
  function onClick() {
    const next = link.classList.contains('is-decoded') ? (index + 1) % CAPS.length : index;
    decode(next);
  }

  link.addEventListener('pointerenter', onHover);
  link.addEventListener('focus', onFocus);
  link.addEventListener('click', onClick);
  link.addEventListener('animationend', function () { /* noop */ });

  return function () {
    if (timer) window.clearInterval(timer);
    link.removeEventListener('pointerenter', onHover);
    link.removeEventListener('focus', onFocus);
    link.removeEventListener('click', onClick);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-sdc',
  componentName: 'ScrambleDecodeCaption'
});

export const mount = component.mount;
export const code = component.code;
export default component;
