import { define } from '../_kit.js';

/* 21 — Pass modal sheet
   A modal pass with a tilting 3D card, perforated stub and generated QR.
   Backdrop and Escape close it, focus is trapped while open, and focus
   returns to the trigger. */

export const meta = {
  slug: 'pass-modal-sheet',
  name: 'Pass modal sheet',
  group: 'Interactive & Showtime',
  blurb: 'A modal pass with a pointer-tilting 3D card, perforated stub and generated QR; focus trapped, Escape and backdrop close.',
  hint: 'open the pass, move over the card, press Escape'
};

let seed = 7041;
function rnd() {
  seed = (seed * 1103515245 + 12345) % 2147483648;
  return seed / 2147483648;
}

const qr = (() => {
  const cells = [];
  const N = 19;
  function finder(ox, oy) {
    cells.push(`<rect x="${ox}" y="${oy}" width="7" height="7" fill="#0D1117"/>`);
    cells.push(`<rect x="${ox + 1}" y="${oy + 1}" width="5" height="5" fill="#F4F7FA"/>`);
    cells.push(`<rect x="${ox + 2}" y="${oy + 2}" width="3" height="3" fill="#0D1117"/>`);
  }
  finder(0, 0);
  finder(N - 7, 0);
  finder(0, N - 7);
  for (let y = 0; y < N; y += 1) {
    for (let x = 0; x < N; x += 1) {
      const inFinder = (x < 8 && y < 8) || (x > N - 9 && y < 8) || (x < 8 && y > N - 9);
      if (inFinder) continue;
      if (rnd() > 0.52) cells.push(`<rect x="${x}" y="${y}" width="1" height="1" fill="#0D1117"/>`);
    }
  }
  return cells.join('');
})();

const html = `
<div class="fx-pm">
  <div class="fx-pm__scene" aria-hidden="true">
    <span class="fx-pm__glow"></span>
    <p class="fx-pm__poster">NOCTURNE<em>26</em></p>
    <p class="fx-pm__dates">12 — 16 DEC · RIVERSIDE</p>
  </div>

  <button class="fx-pm__trigger" type="button" data-open aria-haspopup="dialog" aria-expanded="false">
    Show my pass
    <span aria-hidden="true">↗</span>
  </button>

  <div class="fx-pm__scrim" data-scrim></div>

  <section class="fx-pm__modal" data-modal role="dialog" aria-modal="true" aria-labelledby="fx-pm-title" tabindex="-1" aria-hidden="true">
    <button class="fx-pm__close" type="button" data-close aria-label="Close pass">✕</button>

    <div class="fx-pm__card" data-card>
      <div class="fx-pm__top">
        <p class="fx-pm__brand" id="fx-pm-title">NOCTURNE 26</p>
        <p class="fx-pm__type">5-DAY PASS</p>
      </div>
      <div class="fx-pm__body">
        <div>
          <p class="fx-pm__label">PASS HOLDER</p>
          <p class="fx-pm__name">Muse</p>
          <p class="fx-pm__label">VALID</p>
          <p class="fx-pm__valid">12–16 DEC · 17:00–23:30</p>
        </div>
        <svg class="fx-pm__qr" viewBox="0 0 19 19" aria-label="Pass QR code" role="img">
          <rect width="19" height="19" fill="#F4F7FA"/>
          ${qr}
        </svg>
      </div>
      <div class="fx-pm__perf" aria-hidden="true"></div>
      <div class="fx-pm__foot">
        <span>GA · ALL STAGES</span>
        <span>N26-4481-QP</span>
      </div>
      <span class="fx-pm__sheen" aria-hidden="true"></span>
    </div>

    <p class="fx-pm__note">Screenshot works. The scanner only reads the QR.</p>
  </section>
</div>
`;

const css = `
.fx-pm{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.fx-pm *,.fx-pm *::before,.fx-pm *::after{box-sizing:border-box}
.fx-pm__scene{position:absolute;inset:0;display:flex;flex-direction:column;justify-content:center;
  padding:24px;overflow:hidden}
.fx-pm__glow{position:absolute;left:-20%;top:-30%;width:90%;height:120%;
  background:radial-gradient(circle,rgba(236,72,153,.22),transparent 62%)}
.fx-pm__poster{position:relative;margin:0;font-size:44px;line-height:.86;letter-spacing:-.06em;font-weight:500}
.fx-pm__poster em{display:block;font-style:normal;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:10px;letter-spacing:.4em;color:#C8FF00;margin-top:9px}
.fx-pm__dates{position:relative;margin:14px 0 0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7.5px;letter-spacing:.18em;color:#8492A2}
.fx-pm__trigger{position:absolute;left:24px;bottom:24px;appearance:none;cursor:pointer;
  border:1px solid #C8FF00;background:#C8FF00;color:#0D1117;border-radius:999px;padding:10px 15px;
  display:inline-flex;align-items:center;gap:8px;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:8px;letter-spacing:.1em;font-weight:600;transition:filter .2s,transform .2s}
.fx-pm__trigger:hover{filter:brightness(1.08);transform:translateY(-1px)}
.fx-pm__trigger:focus-visible{outline:2px solid #E9EFF6;outline-offset:3px}
.fx-pm__scrim{position:absolute;inset:0;background:rgba(4,7,10,.7);backdrop-filter:blur(3px);
  opacity:0;pointer-events:none;transition:opacity .3s;z-index:2}
.fx-pm__scrim.is-on{opacity:1;pointer-events:auto}
.fx-pm__modal{position:absolute;left:50%;top:50%;z-indeX:3;width:min(340px,calc(100% - 32px));
  transform:translate(-50%,-46%) scale(.94);opacity:0;pointer-events:none;
  transition:opacity .28s,transform .38s cubic-bezier(.2,.9,.3,1.1)}
.fx-pm__modal.is-open{opacity:1;transform:translate(-50%,-50%) scale(1);pointer-events:auto}
.fx-pm__modal:focus{outline:none}
.fx-pm__close{position:absolute;right:-4px;top:-30px;appearance:none;border:1px solid rgba(233,239,246,.25);
  background:rgba(13,17,23,.8);color:#C7D3E0;width:26px;height:26px;border-radius:50%;cursor:pointer;
  font-size:10px;line-height:1;display:grid;place-items:center;transition:border-color .2s,color .2s}
.fx-pm__close:hover{border-color:#EC4899;color:#EC4899}
.fx-pm__close:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-pm__card{position:relative;border-radius:18px;overflow:hidden;background:#141B24;
  border:1px solid rgba(233,239,246,.2);box-shadow:0 26px 60px rgba(0,0,0,.6);
  transform-style:preserve-3d;transition:transform .18s ease-out;padding:16px}
.fx-pm__top{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:16px}
.fx-pm__brand{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.24em}
.fx-pm__type{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;
  color:#C8FF00}
.fx-pm__body{display:flex;justify-content:space-between;gap:12px;align-items:flex-start}
.fx-pm__label{margin:0 0 3px;font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;
  letter-spacing:.18em;color:#5B6878}
.fx-pm__name{margin:0 0 12px;font-size:22px;letter-spacing:-.04em;font-weight:500}
.fx-pm__valid{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;
  color:#8492A2}
.fx-pm__qr{width:84px;height:84px;flex-shrink:0;border-radius:4px;background:#F4F7FA}
.fx-pm__perf{height:1px;margin:16px -16px 12px;background:repeating-linear-gradient(90deg,rgba(233,239,246,.3) 0 5px,transparent 5px 10px)}
.fx-pm__foot{display:flex;justify-content:space-between;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6px;letter-spacing:.12em;color:#5B6878}
.fx-pm__sheen{position:absolute;top:-40%;bottom:-40%;left:-50%;width:34%;pointer-events:none;
  background:linear-gradient(90deg,transparent,rgba(255,255,255,.12),transparent);transform:rotate(16deg);
  animation:fx-pm-sweep 7s ease-in-out infinite}
.fx-pm__note{margin:10px 0 0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6px;letter-spacing:.1em;color:#8492A2}
@keyframes fx-pm-sweep{0%,68%{left:-50%}100%{left:130%}}
@media (prefers-reduced-motion:reduce){
  .fx-pm__scrim,.fx-pm__modal,.fx-pm__card,.fx-pm__trigger{transition:none}
  .fx-pm__sheen{animation:none;opacity:0}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <div class="absolute inset-0 flex flex-col justify-center overflow-hidden p-6" aria-hidden="true">
    <span class="absolute -left-[20%] -top-[30%] h-[120%] w-[90%] bg-[radial-gradient(circle,rgba(236,72,153,0.22),transparent_62%)]"></span>
    <p class="relative m-0 text-[44px] font-medium leading-[0.86] tracking-[-0.06em]">NOCTURNE<em class="mt-2 block font-mono text-[10px] not-italic tracking-[0.4em] text-[#C8FF00]">26</em></p>
    <p class="relative mb-0 mt-3.5 font-mono text-[7.5px] tracking-[0.18em] text-[#8492A2]">12 — 16 DEC · RIVERSIDE</p>
  </div>

  <button class="fx-pm__trigger absolute bottom-6 left-6 inline-flex cursor-pointer appearance-none items-center gap-2 rounded-full border border-[#C8FF00] bg-[#C8FF00] px-[15px] py-2.5 font-mono text-[8px] font-semibold tracking-[0.1em] text-[#0D1117] hover:brightness-110" type="button" data-open aria-haspopup="dialog" aria-expanded="false">Show my pass <span aria-hidden="true">↗</span></button>

  <div class="fx-pm__scrim absolute inset-0 z-[2] bg-[rgba(4,7,10,0.7)] backdrop-blur-sm" data-scrim></div>

  <section class="fx-pm__modal absolute left-1/2 top-1/2 z-[3] w-[min(340px,calc(100%-32px))]" data-modal role="dialog" aria-modal="true" aria-labelledby="fx-pm-title" tabindex="-1" aria-hidden="true">
    <button class="absolute -right-1 -top-[30px] grid h-[26px] w-[26px] cursor-pointer place-items-center rounded-full border border-[rgba(233,239,246,0.25)] bg-[rgba(13,17,23,0.8)] text-[10px] leading-none text-[#C7D3E0] hover:border-[#EC4899] hover:text-[#EC4899]" type="button" data-close aria-label="Close pass">✕</button>

    <div class="fx-pm__card relative overflow-hidden rounded-[18px] border border-[rgba(233,239,246,0.2)] bg-[#141B24] p-4 shadow-[0_26px_60px_rgba(0,0,0,0.6)]" data-card>
      <div class="mb-4 flex items-baseline justify-between">
        <p class="m-0 font-mono text-[9px] tracking-[0.24em]" id="fx-pm-title">NOCTURNE 26</p>
        <p class="m-0 font-mono text-[7px] tracking-[0.14em] text-[#C8FF00]">5-DAY PASS</p>
      </div>
      <div class="flex items-start justify-between gap-3">
        <div>
          <p class="mb-[3px] mt-0 font-mono text-[5.5px] tracking-[0.18em] text-[#5B6878]">PASS HOLDER</p>
          <p class="mb-3 mt-0 text-[22px] font-medium tracking-[-0.04em]">Muse</p>
          <p class="mb-[3px] mt-0 font-mono text-[5.5px] tracking-[0.18em] text-[#5B6878]">VALID</p>
          <p class="m-0 font-mono text-[6.5px] tracking-[0.08em] text-[#8492A2]">12–16 DEC · 17:00–23:30</p>
        </div>
        <svg class="h-[84px] w-[84px] shrink-0 rounded-sm" viewBox="0 0 19 19" aria-label="Pass QR code" role="img">
          <rect width="19" height="19" fill="#F4F7FA"/>
          ${qr}
        </svg>
      </div>
      <div class="mx-[-16px] mb-3 mt-4 h-px bg-[repeating-linear-gradient(90deg,rgba(233,239,246,0.3)_0_5px,transparent_5px_10px)]" aria-hidden="true"></div>
      <div class="flex justify-between font-mono text-[6px] tracking-[0.12em] text-[#5B6878]"><span>GA · ALL STAGES</span><span>N26-4481-QP</span></div>
      <span class="fx-pm__sheen pointer-events-none absolute -bottom-[40%] -top-[40%] left-[-50%] w-[34%]" aria-hidden="true"></span>
    </div>

    <p class="mb-0 mt-2.5 text-center font-mono text-[6px] tracking-[0.1em] text-[#8492A2]">Screenshot works. The scanner only reads the QR.</p>
  </section>
</div>
`;

const twCss = `
.fx-pm__scrim{opacity:0;pointer-events:none;transition:opacity .3s}
.fx-pm__scrim.is-on{opacity:1;pointer-events:auto}
.fx-pm__modal{transform:translate(-50%,-46%) scale(.94);opacity:0;pointer-events:none;transition:opacity .28s,transform .38s cubic-bezier(.2,.9,.3,1.1)}
.fx-pm__modal.is-open{opacity:1;transform:translate(-50%,-50%) scale(1);pointer-events:auto}
.fx-pm__modal:focus{outline:none}
.fx-pm__card{transform-style:preserve-3d;transition:transform .18s ease-out}
.fx-pm__sheen{background:linear-gradient(90deg,transparent,rgba(255,255,255,0.12),transparent);transform:rotate(16deg);animation:fx-pm-sweep 7s ease-in-out infinite}
.fx-pm__close:focus-visible{outline:2px solid #C8FF00;outline-offset:2px}
.fx-pm__trigger:focus-visible{outline:2px solid #E9EFF6;outline-offset:3px}
@keyframes fx-pm-sweep{0%,68%{left:-50%}100%{left:130%}}
@media (prefers-reduced-motion:reduce){.fx-pm__scrim,.fx-pm__modal,.fx-pm__card{transition:none}.fx-pm__sheen{animation:none;opacity:0}}
`;

function setup(root) {
  const openBtn = root.querySelector('[data-open]');
  const closeBtn = root.querySelector('[data-close]');
  const modal = root.querySelector('[data-modal]');
  const scrim = root.querySelector('[data-scrim]');
  const card = root.querySelector('[data-card]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ac = new AbortController();
  const signal = ac.signal;
  let lastFocus = null;

  function focusables() {
    return Array.from(modal.querySelectorAll('button, [href], [tabindex]:not([tabindex="-1"])'))
      .filter((el) => el.offsetParent !== null);
  }

  function open() {
    lastFocus = document.activeElement;
    modal.classList.add('is-open');
    modal.setAttribute('aria-hidden', 'false');
    scrim.classList.add('is-on');
    openBtn.setAttribute('aria-expanded', 'true');
    window.setTimeout(() => modal.focus(), 40);
  }

  function close() {
    modal.classList.remove('is-open');
    modal.setAttribute('aria-hidden', 'true');
    scrim.classList.remove('is-on');
    openBtn.setAttribute('aria-expanded', 'false');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  openBtn.addEventListener('click', open, { signal });
  closeBtn.addEventListener('click', close, { signal });
  scrim.addEventListener('click', close, { signal });

  root.addEventListener('keydown', (event) => {
    if (!modal.classList.contains('is-open')) return;
    if (event.key === 'Escape') {
      event.stopPropagation();
      close();
      return;
    }
    if (event.key !== 'Tab') return;
    const list = focusables();
    if (!list.length) return;
    const first = list[0];
    const last = list[list.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  }, { signal });

  if (!reduce) {
    card.addEventListener('pointermove', (event) => {
      const box = card.getBoundingClientRect();
      const x = (event.clientX - (box.left + box.width / 2)) / box.width;
      const y = (event.clientY - (box.top + box.height / 2)) / box.height;
      card.style.transform = 'perspective(700px) rotateX(' + (-y * 9).toFixed(2) + 'deg) rotateY(' +
        (x * 12).toFixed(2) + 'deg)';
    }, { signal });
    card.addEventListener('pointerleave', () => {
      card.style.transform = '';
    }, { signal });
  }

  return () => ac.abort();
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-pm',
  componentName: 'PassModalSheet'
});

export const mount = component.mount;
export const code = component.code;
export default component;
