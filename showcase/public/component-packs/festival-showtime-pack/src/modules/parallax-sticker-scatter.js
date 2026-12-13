import { define } from '../_kit.js';

/* 11 — Parallax sticker scatter
   Seven die-cut stickers pinned at loose angles. Each sits on its own
   depth, so the pointer pulls them apart with a soft spring, not a jump. */

export const meta = {
  slug: 'parallax-sticker-scatter',
  name: 'Parallax sticker scatter',
  group: 'Scroll & Motion',
  blurb: 'Scattered die-cut stickers on separate parallax depths that spring toward the pointer, with a click-to-lift caption.',
  hint: 'move the pointer across the stage'
};

const stickers = [
  { label: 'STAR', tone: 'lime', rank: '01' },
  { label: 'SMILE', tone: 'pink', rank: '02' },
  { label: 'BOLT', tone: 'violet', rank: '03' },
  { label: 'NOCTURNE', tone: 'bone', rank: '04' },
  { label: 'SUN', tone: 'amber', rank: '05' },
  { label: 'ARROW', tone: 'cyan', rank: '06' },
  { label: 'SOLD OUT', tone: 'coral', rank: '07' }
];

function face(index) {
  if (index === 0) {
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><polygon points="32,4 39,24 60,24 43,37 49,58 32,45 15,58 21,37 4,24 25,24" fill="#C8FF00"/></svg>`;
  }
  if (index === 1) {
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#EC4899"/><circle cx="23" cy="27" r="3.4" fill="#0D1117"/><circle cx="41" cy="27" r="3.4" fill="#0D1117"/><path d="M20 39c7 8 17 8 24 0" fill="none" stroke="#0D1117" stroke-width="3.4" stroke-linecap="round"/></svg>`;
  }
  if (index === 2) {
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="29" fill="#8B6CFF"/><path d="M36 9 17 35h11l-3 20 20-28H33l3-18Z" fill="#0D1117"/></svg>`;
  }
  if (index === 3) {
    return `<svg viewBox="0 0 120 48" aria-hidden="true"><rect width="120" height="48" rx="24" fill="#E9EFF6"/></svg>`;
  }
  if (index === 4) {
    return `<svg viewBox="0 0 64 64" aria-hidden="true"><circle cx="32" cy="32" r="24" fill="#FFB347"/><g stroke="#FFB347" stroke-width="3" stroke-linecap="round"><path d="M32 2v8M32 54v8M2 32h8M54 32h8M11 11l6 6M47 47l6 6M53 11l-6 6M17 47l-6 6"/></g></svg>`;
  }
  if (index === 5) {
    return `<svg viewBox="0 0 96 40" aria-hidden="true"><rect width="96" height="40" rx="6" fill="#37E6D2"/><path d="M14 20h58m0 0-12-9m12 9-12 9" fill="none" stroke="#0D1117" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
  }
  return `<svg viewBox="0 0 120 48" aria-hidden="true"><rect width="120" height="48" rx="4" fill="#FF6B6B"/><path d="M12 12 108 36M108 12 12 36" stroke="#0D1117" stroke-width="2"/></svg>`;
}

const html = `
<div class="fx-ps">
  <p class="fx-ps__kicker">NO GRID · NO ROWS</p>
  <h2 class="fx-ps__title">Stickers<br/>loose.</h2>

  <div class="fx-ps__field" data-field>
${stickers
  .map(
    (s, i) => `<button class="fx-ps__sticker fx-ps__sticker--${s.tone}" type="button" data-depth="${(0.35 + (i % 4) * 0.45).toFixed(2)}" data-label="${s.label}" aria-label="${s.label} sticker">
      <span class="fx-ps__face">${face(i)}</span>
      <span class="fx-ps__word">${s.label}</span>
    </button>`
  )
  .join('\n')}
  </div>

  <span class="fx-ps__read" data-read>CURATED SCATTER</span>
</div>
`;

const css = `
.fx-ps{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.fx-ps *,.fx-ps *::before,.fx-ps *::after{box-sizing:border-box}
.fx-ps__kicker{position:absolute;left:20px;top:16px;margin:0;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7.5px;letter-spacing:.24em;color:#8492A2;z-index:2}
.fx-ps__title{position:absolute;left:20px;top:34px;margin:0;font-size:26px;line-height:.92;
  letter-spacing:-.045em;font-weight:500;z-index:2}
.fx-ps__field{position:absolute;inset:0}
.fx-ps__sticker{position:absolute;appearance:none;border:0;background:transparent;padding:0;
  cursor:pointer;display:flex;align-items:center;justify-content:center;
  transition:transform .18s ease-out,filter .2s;will-change:transform}
.fx-ps__face{display:block;width:100%}
.fx-ps__sticker svg{display:block;width:100%;height:auto;filter:drop-shadow(0 7px 14px rgba(0,0,0,.5))}
.fx-ps__sticker:hover{filter:drop-shadow(0 0 14px rgba(200,255,0,.4))}
.fx-ps__sticker:focus-visible{outline:2px solid #C8FF00;outline-offset:4px;border-radius:8px}
.fx-ps__sticker:not(.fx-ps__sticker--bone):not(.fx-ps__sticker--coral) .fx-ps__word{display:none}
.fx-ps__word{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);font-family:'Commit Mono',ui-monospace,monospace;
  font-size:9px;letter-spacing:.14em;color:#0D1117;font-weight:600;white-space:nowrap}
.fx-ps__sticker--coral .fx-ps__word{color:#0D1117;font-size:7.5px}
.fx-ps__sticker:nth-child(1){left:52%;top:16%;width:66px;transform:rotate(-9deg)}
.fx-ps__sticker:nth-child(2){left:73%;top:38%;width:60px;transform:rotate(7deg)}
.fx-ps__sticker:nth-child(3){left:46%;top:56%;width:56px;transform:rotate(12deg)}
.fx-ps__sticker:nth-child(4){left:16%;top:44%;width:118px;transform:rotate(-6deg)}
.fx-ps__sticker:nth-child(5){left:66%;top:70%;width:52px;transform:rotate(-12deg)}
.fx-ps__sticker:nth-child(6){left:18%;top:72%;width:92px;transform:rotate(5deg)}
.fx-ps__sticker:nth-child(7){left:80%;top:8%;width:96px;transform:rotate(9deg)}
.fx-ps__sticker.is-lift{z-index:3;filter:drop-shadow(0 0 20px rgba(236,72,153,.55))}
.fx-ps__read{position:absolute;left:20px;bottom:16px;z-index:4;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:7.5px;letter-spacing:.18em;color:#5B6878;transition:color .2s}
.fx-ps__read.is-on{color:#C8FF00}
@media (prefers-reduced-motion:reduce){.fx-ps__sticker{transition:none}}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <p class="absolute left-5 top-4 z-[2] m-0 font-mono text-[7.5px] tracking-[0.24em] text-[#8492A2]">NO GRID · NO ROWS</p>
  <h2 class="absolute left-5 top-[34px] z-[2] m-0 text-[26px] font-medium leading-[0.92] tracking-[-0.045em]">Stickers<br/>loose.</h2>

  <div class="absolute inset-0" data-field>
${stickers
  .map(
    (s, i) => `<button class="fx-ps__sticker fx-ps__sticker--${s.tone}" type="button" data-depth="${(0.35 + (i % 4) * 0.45).toFixed(2)}" data-label="${s.label}" aria-label="${s.label} sticker">
      <span class="fx-ps__face">${face(i)}</span>
      <span class="fx-ps__word">${s.label}</span>
    </button>`
  )
  .join('\n')}
  </div>

  <span class="absolute bottom-4 left-5 z-[4] font-mono text-[7.5px] tracking-[0.18em] text-[#5B6878]" data-read>CURATED SCATTER</span>
</div>
`;

const twCss = `
.fx-ps__sticker{position:absolute;appearance:none;border:0;background:transparent;padding:0;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform .18s ease-out,filter .2s;will-change:transform}
.fx-ps__face{display:block;width:100%}
.fx-ps__sticker svg{display:block;width:100%;height:auto;filter:drop-shadow(0 7px 14px rgba(0,0,0,0.5))}
.fx-ps__sticker:hover{filter:drop-shadow(0 0 14px rgba(200,255,0,0.4))}
.fx-ps__sticker:focus-visible{outline:2px solid #C8FF00;outline-offset:4px;border-radius:8px}
.fx-ps__sticker:not(.fx-ps__sticker--bone):not(.fx-ps__sticker--coral) .fx-ps__word{display:none}
.fx-ps__word{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);white-space:nowrap;font-family:'Commit Mono',ui-monospace,monospace;font-size:9px;letter-spacing:.14em;color:#0D1117;font-weight:600}
.fx-ps__sticker--coral .fx-ps__word{color:#0D1117;font-size:7.5px}
.fx-ps__sticker:nth-child(1){left:52%;top:16%;width:66px;transform:rotate(-9deg)}
.fx-ps__sticker:nth-child(2){left:73%;top:38%;width:60px;transform:rotate(7deg)}
.fx-ps__sticker:nth-child(3){left:46%;top:56%;width:56px;transform:rotate(12deg)}
.fx-ps__sticker:nth-child(4){left:16%;top:44%;width:118px;transform:rotate(-6deg)}
.fx-ps__sticker:nth-child(5){left:66%;top:70%;width:52px;transform:rotate(-12deg)}
.fx-ps__sticker:nth-child(6){left:18%;top:72%;width:92px;transform:rotate(5deg)}
.fx-ps__sticker:nth-child(7){left:80%;top:8%;width:96px;transform:rotate(9deg)}
.fx-ps__sticker.is-lift{z-index:3;filter:drop-shadow(0 0 20px rgba(236,72,153,0.55))}
.fx-ps__read.is-on{color:#C8FF00}
@media (prefers-reduced-motion:reduce){.fx-ps__sticker{transition:none}}
`;

function setup(root) {
  const field = root.querySelector('[data-field]');
  const read = root.querySelector('[data-read]');
  const stickersEls = Array.from(root.querySelectorAll('.fx-ps__sticker'));
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const ac = new AbortController();
  const signal = ac.signal;
  const state = stickersEls.map(() => ({ x: 0, y: 0, tx: 0, ty: 0 }));
  const rotations = stickersEls.map((el) => {
    const match = /rotate\((-?[\d.]+)deg\)/.exec(el.style.transform || '');
    return match ? Number(match[1]) : 0;
  });
  const baseRot = [-9, 7, 12, -6, -12, 5, 9];
  let raf = 0;

  function loop() {
    let busy = false;
    stickersEls.forEach((el, i) => {
      const s = state[i];
      s.x += (s.tx - s.x) * 0.12;
      s.y += (s.ty - s.y) * 0.12;
      if (Math.abs(s.tx - s.x) > 0.05 || Math.abs(s.ty - s.y) > 0.05) busy = true;
      el.style.transform = 'translate(' + s.x.toFixed(2) + 'px,' + s.y.toFixed(2) + 'px) rotate(' +
        (baseRot[i] + s.x * 0.12).toFixed(2) + 'deg)';
    });
    raf = busy ? window.requestAnimationFrame(loop) : 0;
  }

  function move(event) {
    if (reduce) return;
    const box = field.getBoundingClientRect();
    const dx = (event.clientX - (box.left + box.width / 2)) / box.width;
    const dy = (event.clientY - (box.top + box.height / 2)) / box.height;
    stickersEls.forEach((el, i) => {
      const depth = parseFloat(el.dataset.depth) || 0.5;
      state[i].tx = dx * 34 * depth;
      state[i].ty = dy * 26 * depth;
    });
    if (!raf) raf = window.requestAnimationFrame(loop);
  }

  function leave() {
    state.forEach((s) => { s.tx = 0; s.ty = 0; });
    if (!raf) raf = window.requestAnimationFrame(loop);
  }

  field.addEventListener('pointermove', move, { signal });
  field.addEventListener('pointerleave', leave, { signal });

  stickersEls.forEach((el) => {
    el.addEventListener('click', () => {
      const on = el.classList.contains('is-lift');
      stickersEls.forEach((other) => other.classList.remove('is-lift'));
      if (!on) el.classList.add('is-lift');
      read.textContent = on ? 'CURATED SCATTER' : 'PICKED — ' + el.dataset.label;
      read.classList.toggle('is-on', !on);
    }, { signal });
  });

  return () => {
    ac.abort();
    if (raf) window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-ps',
  componentName: 'ParallaxStickerScatter'
});

export const mount = component.mount;
export const code = component.code;
export default component;
