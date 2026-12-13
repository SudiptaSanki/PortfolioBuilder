import { define } from '../_kit.js';

/* 19 — Floating paper lanterns
   A night valley with paper lanterns already aloft. Release one and it carries
   a wish up through the frame; the wish and lantern counts keep the ledger. */

export const meta = {
  slug: 'floating-paper-lanterns',
  name: 'Floating paper lanterns',
  group: 'Festival Lanterns & Cultural Lights',
  blurb: 'Paper lanterns drift up a night valley on their own. Release one and it rises from the ridge with a wish written under it; the ledger counts wishes and lanterns.',
  hint: 'release a wish'
};

const html = `
<span class="wf-lan__sky" aria-hidden="true"></span>
<span class="wf-lan__hills" aria-hidden="true"></span>
<div class="wf-lan__field" data-field aria-hidden="true"></div>
<div class="wf-lan__hud">
  <span>LANTERNS / WISH 19</span>
  <span class="wf-lan__read" data-read>WISHES 00 · 06 LANTERNS</span>
</div>
<p class="wf-lan__title">Send one<br /><em>up.</em></p>
<div class="wf-lan__foot">
  <button type="button" class="wf-lan__btn" data-release>Release a wish</button>
  <span class="wf-lan__note">ONE WISH PER LANTERN · NO WIND TONIGHT</span>
</div>
`;

const css = `
.wf-lan{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F5EEDD;
  background:radial-gradient(120% 100% at 50% 110%,#241A18 0%,#121014 46%,#06070B 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif}
.wf-lan *,.wf-lan *::before,.wf-lan *::after{box-sizing:border-box}
.wf-lan__sky{position:absolute;inset:0;
  background-image:radial-gradient(1px 1px at 15% 22%,rgba(255,246,220,.5),transparent),
  radial-gradient(1.3px 1.3px at 46% 12%,rgba(255,246,220,.42),transparent),
  radial-gradient(1px 1px at 74% 30%,rgba(255,246,220,.4),transparent),
  radial-gradient(1px 1px at 88% 16%,rgba(255,246,220,.32),transparent)}
.wf-lan__hills{position:absolute;left:-4%;right:-4%;bottom:0;height:26%;background:#06080B;
  clip-path:polygon(0% 100%,0% 58%,9% 48%,19% 64%,30% 42%,41% 60%,52% 44%,63% 62%,74% 46%,85% 64%,94% 52%,100% 62%,100% 100%)}
.wf-lan__field{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.wf-lan__lantern{position:absolute;top:100%;width:26px;height:34px;border-radius:42% 42% 50% 50%;
  background:radial-gradient(circle at 50% 62%,#FFF0B8 0%,#FFC96A 38%,#E8953F 72%,#B5641F 100%);
  box-shadow:0 0 18px 6px rgba(255,180,80,.32),0 0 42px 16px rgba(255,150,50,.14);
  animation:wf-lan-rise 16s linear infinite}
.wf-lan__lantern::before{content:'';position:absolute;left:20%;right:20%;top:-3px;height:4px;
  background:rgba(60,32,12,.5);border-radius:2px}
.wf-lan__lantern::after{content:'';position:absolute;left:50%;top:56%;width:4px;height:5px;margin-left:-2px;
  border-radius:50%;background:#FFFBE2;box-shadow:0 0 8px 3px rgba(255,240,190,.8)}
.wf-lan__wish{position:absolute;left:50%;top:100%;width:120px;margin-left:-60px;padding-top:7px;
  text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;
  line-height:1.4;color:rgba(255,232,190,.75);opacity:0;transition:opacity .6s}
.wf-lan__lantern.is-wish .wf-lan__wish{opacity:1}
@keyframes wf-lan-rise{
  0%{top:100%;transform:translate3d(0,0,0) rotate(-2deg);opacity:0}
  8%{opacity:1}
  50%{top:46%;transform:translate3d(14px,0,0) rotate(2deg)}
  92%{opacity:1}
  100%{top:-16%;transform:translate3d(-6px,0,0) rotate(-1deg);opacity:0}}
.wf-lan__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#8A7A66;pointer-events:none}
.wf-lan__read{color:#F0C989;font-variant-numeric:tabular-nums}
.wf-lan__title{position:absolute;left:22px;bottom:52px;margin:0;font-size:clamp(23px,3.7vw,31px);font-weight:500;
  line-height:.95;letter-spacing:-.045em;pointer-events:none}
.wf-lan__title em{font-style:normal;font-weight:300;color:#F0C989}
.wf-lan__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;
  justify-content:space-between;gap:12px}
.wf-lan__btn{appearance:none;cursor:pointer;min-height:30px;padding:6px 12px;border:1px solid rgba(240,201,137,.42);
  background:rgba(12,9,8,.55);color:#F5DAA8;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;
  letter-spacing:.14em;text-transform:uppercase;transition:background .25s,color .25s}
.wf-lan__btn:hover{background:#F0C989;color:#1D1408}
.wf-lan__btn:focus-visible{outline:1px solid #F0C989;outline-offset:2px}
.wf-lan__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.13em;color:#7C6E5C}
@media (max-width:480px){.wf-lan__note{display:none}.wf-lan__title{bottom:50px;font-size:22px}}
`;

const twHtml = `
<div class="wf-lan relative h-full min-h-[300px] w-full overflow-hidden bg-[#07080C] font-sans text-[#F5EEDD]">
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(1px_1px_at_15%_22%,rgba(255,246,220,0.5),transparent),radial-gradient(1.3px_1.3px_at_46%_12%,rgba(255,246,220,0.42),transparent),radial-gradient(1px_1px_at_74%_30%,rgba(255,246,220,0.4),transparent)]" aria-hidden="true"></span>
  <span class="wf-lan__hills pointer-events-none absolute inset-x-[-4%] bottom-0 h-[26%]" aria-hidden="true"></span>
  <div class="pointer-events-none absolute inset-0 overflow-hidden" data-field aria-hidden="true"></div>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#8A7A66]">
    <span>LANTERNS / WISH 19</span><span class="tabular-nums text-[#F0C989]" data-read>WISHES 00 · 06 LANTERNS</span>
  </div>
  <p class="pointer-events-none absolute bottom-[52px] left-[22px] m-0 text-[clamp(23px,3.7vw,31px)] font-medium leading-[0.95] tracking-[-0.045em]">Send one<br /><em class="font-light not-italic text-[#F0C989]">up.</em></p>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center justify-between gap-3">
    <button type="button" class="min-h-[30px] cursor-pointer border border-[rgba(240,201,137,0.42)] bg-[rgba(12,9,8,0.55)] px-3 py-1.5 font-mono text-[8px] uppercase tracking-[0.14em] text-[#F5DAA8]" data-release>Release a wish</button>
    <span class="hidden font-mono text-[7px] tracking-[0.13em] text-[#7C6E5C] sm:inline">ONE WISH PER LANTERN · NO WIND TONIGHT</span>
  </div>
</div>
`;

const twCss = `
.wf-lan__hills{background:#06080B;clip-path:polygon(0% 100%,0% 58%,9% 48%,19% 64%,30% 42%,41% 60%,52% 44%,63% 62%,74% 46%,85% 64%,94% 52%,100% 62%,100% 100%)}
.wf-lan__lantern{position:absolute;top:100%;width:26px;height:34px;border-radius:42% 42% 50% 50%;background:radial-gradient(circle at 50% 62%,#FFF0B8 0%,#FFC96A 38%,#E8953F 72%,#B5641F 100%);box-shadow:0 0 18px 6px rgba(255,180,80,0.32),0 0 42px 16px rgba(255,150,50,0.14);animation:wf-lan-rise 16s linear infinite}
.wf-lan__lantern::before{content:'';position:absolute;left:20%;right:20%;top:-3px;height:4px;background:rgba(60,32,12,0.5);border-radius:2px}
.wf-lan__lantern::after{content:'';position:absolute;left:50%;top:56%;width:4px;height:5px;margin-left:-2px;border-radius:50%;background:#FFFBE2;box-shadow:0 0 8px 3px rgba(255,240,190,0.8)}
.wf-lan__wish{position:absolute;left:50%;top:100%;width:120px;margin-left:-60px;padding-top:7px;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.1em;line-height:1.4;color:rgba(255,232,190,0.75);opacity:0;transition:opacity .6s}
.wf-lan__lantern.is-wish .wf-lan__wish{opacity:1}
@keyframes wf-lan-rise{
  0%{top:100%;transform:translate3d(0,0,0) rotate(-2deg);opacity:0}
  8%{opacity:1}
  50%{top:46%;transform:translate3d(14px,0,0) rotate(2deg)}
  92%{opacity:1}
  100%{top:-16%;transform:translate3d(-6px,0,0) rotate(-1deg);opacity:0}}
.wf-lan__btn{transition:background .25s,color .25s}
.wf-lan__btn:hover{background:#F0C989;color:#1D1408}
.wf-lan__btn:focus-visible{outline:1px solid #F0C989;outline-offset:2px}
`;

function setup(root) {
  const field = root.querySelector('[data-field]');
  const read = root.querySelector('[data-read]');
  const release = root.querySelector('[data-release]');
  if (!field) return () => {};
  const ac = new AbortController();
  const wishes = ['a kinder year', 'for the ones far off', 'a steady hand', 'less noise', 'one more winter together', 'safe passage home'];
  let wishCount = 0;
  let total = 0;
  const made = [];

  const spawn = (options) => {
    const lantern = document.createElement('span');
    lantern.className = 'wf-lan__lantern';
    lantern.style.left = (6 + Math.random() * 84).toFixed(1) + '%';
    lantern.style.animationDuration = (13 + Math.random() * 8).toFixed(1) + 's';
    lantern.style.animationDelay = options && options.fresh ? '0s' : '-' + (Math.random() * 12).toFixed(1) + 's';
    const scale = 0.6 + Math.random() * 0.7;
    lantern.style.scale = scale.toFixed(2);
    if (options && options.wish) {
      lantern.classList.add('is-wish');
      const wish = document.createElement('span');
      wish.className = 'wf-lan__wish';
      wish.textContent = options.wish;
      lantern.appendChild(wish);
    }
    field.appendChild(lantern);
    made.push(lantern);
    total += 1;
    return lantern;
  };

  for (let i = 0; i < 6; i += 1) spawn();
  const paint = () => {
    if (read) read.textContent = 'WISHES ' + String(wishCount).padStart(2, '0') + ' · ' + String(total).padStart(2, '0') + ' LANTERNS';
    root.dataset.wishes = String(wishCount);
    root.dataset.lanterns = String(total);
  };

  if (release) {
    release.addEventListener('click', () => {
      wishCount += 1;
      const lantern = spawn({ fresh: true, wish: wishes[(wishCount - 1) % wishes.length] });
      window.setTimeout(() => paint(), 30);
      lantern.addEventListener('animationend', () => {
        lantern.remove();
        const index = made.indexOf(lantern);
        if (index >= 0) made.splice(index, 1);
      }, { once: true });
    }, { signal: ac.signal });
  }

  paint();

  return () => {
    ac.abort();
    field.innerHTML = '';
    made.length = 0;
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-lan',
  componentName: 'FloatingPaperLanterns'
});

export const mount = component.mount;
export const code = component.code;
export default component;
