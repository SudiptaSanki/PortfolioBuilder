import { define } from '../_kit.js';

/* 15 — Champagne fizz button
   A flute that fills when you pour. The cork leaves the glass, bubbles climb the
   bowl continuously, and the toast counter keeps every pour. */

export const meta = {
  slug: 'champagne-fizz-button',
  name: 'Champagne fizz button',
  group: 'New Year Countdown & Celebration',
  blurb: 'A coupe of champagne that fills on press: the cork flies, the wine rises to the rim and bubbles keep climbing. Pour again dumps it and refills.',
  hint: 'pour a toast'
};

const html = `
<span class="wf-cfb__table" aria-hidden="true"></span>
<div class="wf-cfb__flute" aria-hidden="true">
  <span class="wf-cfb__cork" data-cork></span>
  <span class="wf-cfb__bowl">
    <span class="wf-cfb__body">
      <span class="wf-cfb__liquid" data-liquid></span>
      <span class="wf-cfb__fizz" data-fizz></span>
    </span>
    <span class="wf-cfb__rim"></span>
  </span>
  <span class="wf-cfb__stem"></span>
  <span class="wf-cfb__base"></span>
</div>
<p class="wf-cfb__toast" data-toast>TO A QUIET, BRIGHT YEAR</p>
<div class="wf-cfb__hud">
  <span>CHAMPAGNE / FIZZ 15</span>
  <span class="wf-cfb__read" data-read>POURS 00 · 00 BUBBLES</span>
</div>
<div class="wf-cfb__foot">
  <button type="button" class="wf-cfb__btn" data-pour>
    <span data-label>Pour a toast</span>
  </button>
  <span class="wf-cfb__note">BRUT · 12% · SERVED COLD</span>
</div>
`;

const css = `
.wf-cfb{position:relative;width:100%;height:100%;min-height:300px;overflow:hidden;color:#F6F0E2;
  background:radial-gradient(110% 100% at 50% 0%,#1C1A17 0%,#12100D 52%,#080706 100%);
  font-family:'Switzer',ui-sans-serif,system-ui,sans-serif;--fill:0%}
.wf-cfb *,.wf-cfb *::before,.wf-cfb *::after{box-sizing:border-box}
.wf-cfb__table{position:absolute;left:0;right:0;bottom:0;height:34%;
  background:linear-gradient(180deg,rgba(228,194,123,.1),rgba(228,194,123,.02) 40%,transparent 78%)}
.wf-cfb__flute{position:absolute;left:50%;bottom:62px;width:96px;height:190px;margin-left:-48px}
.wf-cfb__bowl{position:absolute;left:50%;top:16px;width:84px;height:124px;margin-left:-42px;
  clip-path:polygon(10% 0,90% 0,100% 46%,74% 92%,50% 100%,26% 92%,0 46%);
  background:linear-gradient(100deg,rgba(226,242,248,.62),rgba(226,242,248,.2) 26%,rgba(226,242,248,.08) 58%,rgba(226,242,248,.55))}
.wf-cfb__bowl::after{content:'';position:absolute;left:20%;top:6%;width:10%;height:74%;transform:rotate(9deg);
  background:linear-gradient(180deg,rgba(255,255,255,.5),rgba(255,255,255,0));filter:blur(1px)}
.wf-cfb__body{position:absolute;inset:1.6px;overflow:hidden;
  clip-path:polygon(10% 0,90% 0,100% 46%,74% 92%,50% 100%,26% 92%,0 46%);
  background:linear-gradient(100deg,rgba(206,232,240,.2),rgba(120,152,164,.06) 44%,rgba(214,238,246,.18))}
.wf-cfb__liquid{position:absolute;left:0;right:0;bottom:0;height:var(--fill);transition:height .95s cubic-bezier(.2,.9,.2,1);
  background:linear-gradient(180deg,#FBE7A6 0%,#E9BE62 32%,#C9963C 74%,#8F6524 100%);opacity:.94}
.wf-cfb__liquid::before{content:'';position:absolute;left:0;right:0;top:-2px;height:3px;
  background:rgba(255,246,214,.9);filter:blur(.5px)}
.wf-cfb__fizz{position:absolute;inset:0;overflow:hidden}
.wf-cfb__bubble{position:absolute;bottom:6%;border-radius:50%;background:rgba(255,250,226,.85);
  box-shadow:0 0 4px rgba(255,244,200,.7);animation:wf-cfb-rise 1.7s linear infinite}
@keyframes wf-cfb-rise{
  0%{transform:translateY(0) scale(.7);opacity:0}
  18%{opacity:.95}
  100%{transform:translateY(-104px) scale(1.05);opacity:0}}
.wf-cfb__rim{position:absolute;left:9%;right:9%;top:0;height:2px;background:linear-gradient(90deg,rgba(255,255,255,.25),rgba(255,255,255,.75),rgba(255,255,255,.25))}
.wf-cfb__stem{position:absolute;left:50%;top:138px;width:2.5px;height:38px;margin-left:-1.25px;
  background:linear-gradient(90deg,rgba(255,255,255,.16),rgba(232,244,248,.6),rgba(255,255,255,.12))}
.wf-cfb__base{position:absolute;left:50%;bottom:0;width:54px;height:6px;margin-left:-27px;border-radius:50%;
  background:linear-gradient(180deg,rgba(255,255,255,.3),rgba(255,255,255,.08));
  box-shadow:0 6px 14px -4px rgba(0,0,0,.8)}
.wf-cfb__cork{position:absolute;left:36px;top:-16px;width:20px;height:24px;border-radius:4px 4px 2px 2px;
  background:linear-gradient(180deg,#D8C08A,#A8894E 54%,#6E5526);opacity:0;
  box-shadow:0 4px 8px rgba(0,0,0,.5)}
.wf-cfb.is-poured .wf-cfb__cork{animation:wf-cfb-pop 1.05s cubic-bezier(.2,.9,.3,1) forwards}
@keyframes wf-cfb-pop{
  0%{opacity:0;transform:translate3d(0,0,0) rotate(0deg)}
  12%{opacity:1}
  55%{opacity:1;transform:translate3d(-46px,-64px,0) rotate(-56deg)}
  100%{opacity:0;transform:translate3d(-72px,-78px,0) rotate(-88deg)}}
.wf-cfb__toast{position:absolute;left:0;right:0;top:44px;margin:0;text-align:center;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.26em;color:#8B8064;
  opacity:0;transition:opacity .5s .3s,letter-spacing .6s}
.wf-cfb.is-poured .wf-cfb__toast{opacity:1;letter-spacing:.32em;color:#D8BE84}
.wf-cfb__hud{position:absolute;left:20px;right:20px;top:15px;display:flex;justify-content:space-between;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.15em;color:#7E755F;pointer-events:none}
.wf-cfb__read{color:#EBD59C;font-variant-numeric:tabular-nums}
.wf-cfb__foot{position:absolute;left:20px;right:20px;bottom:14px;display:flex;align-items:center;
  justify-content:space-between;gap:12px}
.wf-cfb__btn{appearance:none;cursor:pointer;min-height:32px;padding:7px 13px;border:1px solid rgba(235,213,156,.42);
  background:linear-gradient(180deg,rgba(235,213,156,.16),rgba(235,213,156,.05));color:#F1E0B4;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.16em;text-transform:uppercase;
  transition:background .25s,color .25s,border-color .25s}
.wf-cfb__btn:hover{background:#EBD59C;color:#191307}
.wf-cfb__btn:focus-visible{outline:1px solid #EBD59C;outline-offset:2px}
.wf-cfb__note{font-family:'Commit Mono',ui-monospace,monospace;font-size:7px;letter-spacing:.14em;color:#6E6653}
@media (max-width:480px){.wf-cfb__flute{bottom:58px;transform:scale(.92)}.wf-cfb__note{display:none}}
`;

const twHtml = `
<div class="wf-cfb relative h-full min-h-[300px] w-full overflow-hidden bg-[#0B0907] font-sans text-[#F6F0E2]">
  <span class="absolute inset-x-0 bottom-0 h-[34%] bg-[linear-gradient(180deg,rgba(228,194,123,0.1),rgba(228,194,123,0.02)_40%,transparent_78%)]" aria-hidden="true"></span>
  <div class="absolute bottom-[62px] left-1/2 -ml-12 h-[190px] w-24" aria-hidden="true">
    <span class="wf-cfb__cork absolute -top-4 left-9 h-6 w-5 rounded-t" data-cork></span>
    <span class="wf-cfb__bowl absolute left-1/2 top-4 -ml-[42px] h-[124px] w-[84px]">
      <span class="wf-cfb__body absolute inset-[1.6px] overflow-hidden">
        <span class="wf-cfb__liquid absolute inset-x-0 bottom-0 h-[var(--fill)]" data-liquid></span>
        <span class="absolute inset-0 overflow-hidden" data-fizz></span>
      </span>
      <span class="absolute inset-x-[9%] top-0 h-0.5 bg-[linear-gradient(90deg,rgba(255,255,255,0.25),rgba(255,255,255,0.75),rgba(255,255,255,0.25))]"></span>
    </span>
    <span class="absolute left-1/2 top-[138px] -ml-[1.5px] h-9 w-[3px] bg-[linear-gradient(180deg,rgba(255,255,255,0.3),rgba(255,255,255,0.14))]"></span>
    <span class="absolute bottom-0 left-1/2 -ml-[26px] h-[5px] w-[52px] rounded-full bg-[linear-gradient(180deg,rgba(255,255,255,0.3),rgba(255,255,255,0.08))]"></span>
  </div>
  <p class="absolute inset-x-0 top-11 m-0 text-center font-mono text-[7px] tracking-[0.26em] text-[#8B8064] opacity-0" data-toast>TO A QUIET, BRIGHT YEAR</p>
  <div class="pointer-events-none absolute inset-x-5 top-[15px] flex justify-between font-mono text-[8px] tracking-[0.15em] text-[#7E755F]">
    <span>CHAMPAGNE / FIZZ 15</span><span class="tabular-nums text-[#EBD59C]" data-read>POURS 00 · 00 BUBBLES</span>
  </div>
  <div class="absolute inset-x-5 bottom-3.5 flex items-center justify-between gap-3">
    <button type="button" class="min-h-8 cursor-pointer border border-[rgba(235,213,156,0.42)] bg-[linear-gradient(180deg,rgba(235,213,156,0.16),rgba(235,213,156,0.05))] px-[13px] py-[7px] font-mono text-[8px] uppercase tracking-[0.16em] text-[#F1E0B4]" data-pour><span data-label>Pour a toast</span></button>
    <span class="hidden font-mono text-[7px] tracking-[0.14em] text-[#6E6653] sm:inline">BRUT · 12% · SERVED COLD</span>
  </div>
</div>
`;

const twCss = `
.wf-cfb{--fill:0%}
.wf-cfb__bowl{clip-path:polygon(10% 0,90% 0,100% 46%,74% 92%,50% 100%,26% 92%,0 46%);background:linear-gradient(100deg,rgba(226,242,248,0.62),rgba(226,242,248,0.2) 26%,rgba(226,242,248,0.08) 58%,rgba(226,242,248,0.55))}
.wf-cfb__bowl::after{content:'';position:absolute;left:20%;top:6%;width:10%;height:74%;transform:rotate(9deg);background:linear-gradient(180deg,rgba(255,255,255,0.5),rgba(255,255,255,0));filter:blur(1px)}
.wf-cfb__body{clip-path:polygon(10% 0,90% 0,100% 46%,74% 92%,50% 100%,26% 92%,0 46%);background:linear-gradient(100deg,rgba(206,232,240,0.2),rgba(120,152,164,0.06) 44%,rgba(214,238,246,0.18))}
.wf-cfb__liquid{height:var(--fill);transition:height .95s cubic-bezier(.2,.9,.2,1);background:linear-gradient(180deg,#FBE7A6 0%,#E9BE62 32%,#C9963C 74%,#8F6524 100%);opacity:.94;position:absolute;left:0;right:0;bottom:0}
.wf-cfb__liquid::before{content:'';position:absolute;left:0;right:0;top:-2px;height:3px;background:rgba(255,246,214,0.9);filter:blur(.5px)}
.wf-cfb__bubble{position:absolute;bottom:6%;border-radius:50%;background:rgba(255,250,226,0.85);box-shadow:0 0 4px rgba(255,244,200,0.7);animation:wf-cfb-rise 1.7s linear infinite}
.wf-cfb__cork{background:linear-gradient(180deg,#D8C08A,#A8894E 54%,#6E5526);opacity:0;box-shadow:0 4px 8px rgba(0,0,0,0.5)}
.wf-cfb.is-poured .wf-cfb__cork{animation:wf-cfb-pop 1.05s cubic-bezier(.2,.9,.3,1) forwards}
.wf-cfb.is-poured [data-toast]{opacity:1;letter-spacing:.32em;color:#D8BE84}
[data-toast]{transition:opacity .5s .3s,letter-spacing .6s}
.wf-cfb__btn{transition:background .25s,color .25s,border-color .25s}
.wf-cfb__btn:hover{background:#EBD59C;color:#191307}
.wf-cfb__btn:focus-visible{outline:1px solid #EBD59C;outline-offset:2px}
@keyframes wf-cfb-rise{
  0%{transform:translateY(0) scale(.7);opacity:0}
  18%{opacity:.95}
  100%{transform:translateY(-104px) scale(1.05);opacity:0}}
@keyframes wf-cfb-pop{
  0%{opacity:0;transform:translate3d(0,0,0) rotate(0deg)}
  12%{opacity:1}
  55%{opacity:1;transform:translate3d(-46px,-64px,0) rotate(-56deg)}
  100%{opacity:0;transform:translate3d(-72px,-78px,0) rotate(-88deg)}}
`;

function setup(root) {
  const pour = root.querySelector('[data-pour]');
  const label = root.querySelector('[data-label]');
  const read = root.querySelector('[data-read]');
  const fizz = root.querySelector('[data-fizz]');
  if (!pour || !fizz) return () => {};
  const ac = new AbortController();
  let pours = 0;
  let bubbles = [];

  const clearBubbles = () => {
    bubbles.forEach((bubble) => bubble.remove());
    bubbles = [];
  };

  const addBubbles = (count) => {
    for (let i = 0; i < count; i += 1) {
      const bubble = document.createElement('span');
      bubble.className = 'wf-cfb__bubble';
      const size = 1.6 + Math.random() * 2.6;
      bubble.style.width = size.toFixed(1) + 'px';
      bubble.style.height = size.toFixed(1) + 'px';
      bubble.style.left = (6 + Math.random() * 84).toFixed(1) + '%';
      bubble.style.animationDelay = (Math.random() * 1.6).toFixed(2) + 's';
      bubble.style.animationDuration = (1.3 + Math.random() * 0.9).toFixed(2) + 's';
      fizz.appendChild(bubble);
      bubbles.push(bubble);
    }
  };

  const paint = () => {
    if (read) read.textContent = 'POURS ' + String(pours).padStart(2, '0') + ' · ' + String(bubbles.length).padStart(2, '0') + ' BUBBLES';
    root.dataset.pours = String(pours);
  };

  pour.addEventListener('click', () => {
    pours += 1;
    root.classList.remove('is-poured');
    root.style.setProperty('--fill', '0%');
    void root.offsetWidth;
    root.classList.add('is-poured');
    root.style.setProperty('--fill', '76%');
    clearBubbles();
    addBubbles(16);
    if (label) label.textContent = pours > 1 ? 'Pour again' : 'One more';
    paint();
  }, { signal: ac.signal });

  paint();

  return () => {
    ac.abort();
    clearBubbles();
    root.classList.remove('is-poured');
    root.style.removeProperty('--fill');
    if (label) label.textContent = 'Pour a toast';
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'wf-cfb',
  componentName: 'ChampagneFizzButton'
});

export const mount = component.mount;
export const code = component.code;
export default component;
