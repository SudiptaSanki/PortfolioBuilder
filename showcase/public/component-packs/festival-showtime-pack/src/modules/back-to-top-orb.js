import { define } from '../_kit.js';

/* 24 — Back-to-top orb
   A progress orb pinned to the corner: the ring fills with the scroll
   position, the label counts up, and a click rides back to the top. */

export const meta = {
  slug: 'back-to-top-orb',
  name: 'Back-to-top orb',
  group: 'Interactive & Showtime',
  blurb: 'A corner orb whose ring and percentage track the scroll position, waking after the first screen and riding back on click.',
  hint: 'scroll the credits, then press the orb'
};

const html = `
<div class="fx-bt">
  <div class="fx-bt__scroll" data-scroll tabindex="0" aria-label="Credits, scrollable">
    <p class="fx-bt__kicker">AFTER THE ENCORE</p>
    <h2 class="fx-bt__title">Credits,<br/>in order.</h2>

    <section class="fx-bt__block">
      <h3>01 · The site</h3>
      <p>Riverside Walk, Kiln Yard, the Attic and the market yard. Built by a crew of forty over nine days, struck in six hours.</p>
      <p>Ramps at every gate. Step-free routes marked in lime on the site map. Quiet room behind the Attic stairs.</p>
    </section>

    <section class="fx-bt__block">
      <h3>02 · The sound</h3>
      <p>Three rigs, one clock. Sound checks from 14:00, doors at 17:00, last act 23:30. Nothing after midnight, by agreement with the ward.</p>
      <p>If your ears are ringing on the walk home, that is our fault, not yours. Free plugs at the merch desk.</p>
    </section>

    <section class="fx-bt__block">
      <h3>03 · The people</h3>
      <p>48 acts, 312 volunteers, 12 kitchens, 6 partners. One person who lent us a van at 3 a.m. and refused to be named.</p>
      <p>Thank you for standing in the rain for the second set, and for carrying the bins out with us.</p>
    </section>

    <section class="fx-bt__block">
      <h3>04 · The end</h3>
      <p>Gates close at 23:30 on the 16th. The site is a car park again by Monday. See you next December.</p>
    </section>

    <p class="fx-bt__end">NOCTURNE 26 · FIVE NIGHTS · END OF CREDITS</p>
  </div>

  <button class="fx-bt__orb" type="button" data-orb aria-label="Back to top">
    <svg class="fx-bt__ring" viewBox="0 0 48 48" aria-hidden="true">
      <circle class="fx-bt__track" cx="24" cy="24" r="20" fill="none" stroke-width="2"/>
      <circle class="fx-bt__fill" cx="24" cy="24" r="20" fill="none" stroke-width="2"
        stroke-dasharray="125.6" stroke-dashoffset="125.6" data-ring transform="rotate(-90 24 24)"/>
    </svg>
    <span class="fx-bt__arrow" aria-hidden="true">↑</span>
    <span class="fx-bt__pct" data-pct>0%</span>
  </button>
</div>
`;

const css = `
.fx-bt{position:relative;width:100%;height:100%;overflow:hidden;background:#0D1117;color:#E9EFF6;
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.fx-bt *,.fx-bt *::before,.fx-bt *::after{box-sizing:border-box}
.fx-bt__scroll{position:absolute;inset:0;overflow-y:auto;overscroll-behavior:contain;
  padding:22px 86px 70px 22px;scrollbar-width:thin;scrollbar-color:rgba(233,239,246,.2) transparent;
  outline:none}
.fx-bt__scroll::-webkit-scrollbar{width:5px}
.fx-bt__scroll::-webkit-scrollbar-thumb{background:rgba(233,239,246,.18);border-radius:3px}
.fx-bt__scroll:focus-visible{outline:2px solid #C8FF00;outline-offset:-4px}
.fx-bt__kicker{margin:0 0 9px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.24em;color:#EC4899}
.fx-bt__title{margin:0 0 26px;font-size:30px;line-height:.95;letter-spacing:-.045em;font-weight:500}
.fx-bt__block{margin-bottom:22px;padding-top:12px;border-top:1px solid rgba(233,239,246,.12)}
.fx-bt__block h3{margin:0 0 7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;
  letter-spacing:.16em;color:#C8FF00;font-weight:400}
.fx-bt__block p{margin:0 0 8px;font-size:10px;line-height:1.65;color:#8492A2}
.fx-bt__end{margin:26px 0 0;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;
  letter-spacing:.18em;color:#5B6878}
.fx-bt__orb{position:absolute;right:16px;bottom:16px;width:56px;height:56px;border-radius:50%;
  appearance:none;cursor:pointer;border:1px solid rgba(233,239,246,.2);background:rgba(20,27,36,.9);
  backdrop-filter:blur(8px);display:grid;place-items:center;color:#E9EFF6;
  opacity:.55;transform:scale(.92);transition:opacity .25s,transform .25s,border-color .2s}
.fx-bt__orb.is-on{opacity:1;transform:scale(1);border-color:rgba(200,255,0,.45)}
.fx-bt__orb:hover{border-color:#C8FF00}
.fx-bt__orb:focus-visible{outline:2px solid #C8FF00;outline-offset:3px}
.fx-bt__orb:active{transform:scale(.96)}
.fx-bt__ring{position:absolute;inset:0;width:100%;height:100%}
.fx-bt__track{stroke:rgba(233,239,246,.14)}
.fx-bt__fill{stroke:#C8FF00;stroke-linecap:round;transition:stroke-dashoffset .1s linear}
.fx-bt__arrow{position:relative;font-family:'Commit Mono',ui-monospace,monospace;font-size:15px;
  line-height:1;transform:translateY(-4px);color:#E9EFF6}
.fx-bt__pct{position:absolute;bottom:11px;font-family:'Commit Mono',ui-monospace,monospace;font-size:5.5px;
  letter-spacing:.06em;color:#8492A2}
.fx-bt__orb.is-on .fx-bt__pct{color:#C8FF00}
@media (prefers-reduced-motion:reduce){
  .fx-bt__orb,.fx-bt__fill{transition:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[#0D1117] text-[#E9EFF6] font-sans">
  <div class="fx-bt__scroll absolute inset-0 overflow-y-auto overscroll-contain pb-[70px] pl-[22px] pr-[86px] pt-[22px] outline-none" data-scroll tabindex="0" aria-label="Credits, scrollable">
    <p class="mb-2 mt-0 font-mono text-[7px] tracking-[0.24em] text-[#EC4899]">AFTER THE ENCORE</p>
    <h2 class="mb-[26px] mt-0 text-[30px] font-medium leading-[0.95] tracking-[-0.045em]">Credits,<br/>in order.</h2>

    <section class="mb-[22px] border-t border-[rgba(233,239,246,0.12)] pt-3">
      <h3 class="mb-2 mt-0 font-mono text-[7px] font-normal tracking-[0.16em] text-[#C8FF00]">01 · The site</h3>
      <p class="mb-2 mt-0 text-[10px] leading-relaxed text-[#8492A2]">Riverside Walk, Kiln Yard, the Attic and the market yard. Built by a crew of forty over nine days, struck in six hours.</p>
      <p class="m-0 text-[10px] leading-relaxed text-[#8492A2]">Ramps at every gate. Step-free routes marked in lime on the site map. Quiet room behind the Attic stairs.</p>
    </section>

    <section class="mb-[22px] border-t border-[rgba(233,239,246,0.12)] pt-3">
      <h3 class="mb-2 mt-0 font-mono text-[7px] font-normal tracking-[0.16em] text-[#C8FF00]">02 · The sound</h3>
      <p class="mb-2 mt-0 text-[10px] leading-relaxed text-[#8492A2]">Three rigs, one clock. Sound checks from 14:00, doors at 17:00, last act 23:30. Nothing after midnight, by agreement with the ward.</p>
      <p class="m-0 text-[10px] leading-relaxed text-[#8492A2]">If your ears are ringing on the walk home, that is our fault, not yours. Free plugs at the merch desk.</p>
    </section>

    <section class="mb-[22px] border-t border-[rgba(233,239,246,0.12)] pt-3">
      <h3 class="mb-2 mt-0 font-mono text-[7px] font-normal tracking-[0.16em] text-[#C8FF00]">03 · The people</h3>
      <p class="mb-2 mt-0 text-[10px] leading-relaxed text-[#8492A2]">48 acts, 312 volunteers, 12 kitchens, 6 partners. One person who lent us a van at 3 a.m. and refused to be named.</p>
      <p class="m-0 text-[10px] leading-relaxed text-[#8492A2]">Thank you for standing in the rain for the second set, and for carrying the bins out with us.</p>
    </section>

    <section class="mb-[22px] border-t border-[rgba(233,239,246,0.12)] pt-3">
      <h3 class="mb-2 mt-0 font-mono text-[7px] font-normal tracking-[0.16em] text-[#C8FF00]">04 · The end</h3>
      <p class="m-0 text-[10px] leading-relaxed text-[#8492A2]">Gates close at 23:30 on the 16th. The site is a car park again by Monday. See you next December.</p>
    </section>

    <p class="mb-0 mt-[26px] font-mono text-[6.5px] tracking-[0.18em] text-[#5B6878]">NOCTURNE 26 · FIVE NIGHTS · END OF CREDITS</p>
  </div>

  <button class="fx-bt__orb absolute bottom-4 right-4 grid h-14 w-14 cursor-pointer place-items-center rounded-full border border-[rgba(233,239,246,0.2)] bg-[rgba(20,27,36,0.9)] text-[#E9EFF6] backdrop-blur-sm" type="button" data-orb aria-label="Back to top">
    <svg class="absolute inset-0 h-full w-full" viewBox="0 0 48 48" aria-hidden="true">
      <circle class="fx-bt__track" cx="24" cy="24" r="20" fill="none" stroke-width="2"/>
      <circle class="fx-bt__fill" cx="24" cy="24" r="20" fill="none" stroke-width="2" stroke-dasharray="125.6" stroke-dashoffset="125.6" data-ring transform="rotate(-90 24 24)"/>
    </svg>
    <span class="relative -translate-y-1 font-mono text-[15px] leading-none" aria-hidden="true">↑</span>
    <span class="absolute bottom-[11px] font-mono text-[5.5px] tracking-[0.06em] text-[#8492A2]" data-pct>0%</span>
  </button>
</div>
`;

const twCss = `
.fx-bt__scroll{scrollbar-width:thin;scrollbar-color:rgba(233,239,246,0.2) transparent}
.fx-bt__scroll::-webkit-scrollbar{width:5px}
.fx-bt__scroll::-webkit-scrollbar-thumb{background:rgba(233,239,246,0.18);border-radius:3px}
.fx-bt__scroll:focus-visible{outline:2px solid #C8FF00;outline-offset:-4px}
.fx-bt__orb{opacity:.55;transform:scale(.92);transition:opacity .25s,transform .25s,border-color .2s}
.fx-bt__orb.is-on{opacity:1;transform:scale(1);border-color:rgba(200,255,0,0.45)}
.fx-bt__orb:hover{border-color:#C8FF00}
.fx-bt__orb:focus-visible{outline:2px solid #C8FF00;outline-offset:3px}
.fx-bt__track{stroke:rgba(233,239,246,0.14)}
.fx-bt__fill{stroke:#C8FF00;stroke-linecap:round;transition:stroke-dashoffset .1s linear}
.fx-bt__orb.is-on [data-pct]{color:#C8FF00}
@media (prefers-reduced-motion:reduce){.fx-bt__orb,.fx-bt__fill{transition:none}}
`;

function setup(root) {
  const scroll = root.querySelector('[data-scroll]');
  const orb = root.querySelector('[data-orb]');
  const ring = root.querySelector('[data-ring]');
  const pct = root.querySelector('[data-pct]');
  const ac = new AbortController();
  const signal = ac.signal;
  const C = 2 * Math.PI * 20;
  let frame = 0;

  function paint() {
    frame = 0;
    const max = scroll.scrollHeight - scroll.clientHeight;
    const value = max > 0 ? Math.min(1, Math.max(0, scroll.scrollTop / max)) : 0;
    if (ring) ring.setAttribute('stroke-dashoffset', String((C * (1 - value)).toFixed(2)));
    if (pct) pct.textContent = Math.round(value * 100) + '%';
    orb.classList.toggle('is-on', scroll.scrollTop > 40);
  }

  scroll.addEventListener('scroll', () => {
    if (!frame) frame = window.requestAnimationFrame(paint);
  }, { signal, passive: true });

  orb.addEventListener('click', () => {
    scroll.scrollTo({ top: 0, behavior: 'smooth' });
  }, { signal });

  window.setTimeout(paint, 30);
  window.addEventListener('resize', paint, { signal });

  return () => {
    ac.abort();
    if (frame) window.cancelAnimationFrame(frame);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bt',
  componentName: 'BackToTopOrb'
});

export const mount = component.mount;
export const code = component.code;
export default component;
