import { define } from '../_kit.js';

/* 21 — Zero-CLS streaming card
   A feed card whose media box and text rows are fully reserved before a
   single token arrives, so streaming the copy word by word causes no
   layout shift. The badge measures the card height every tick and
   reports the real CLS and the largest height delta in pixels. */

export const meta = {
  slug: 'zero-cls-streaming-card',
  name: 'Zero-CLS streaming card',
  group: 'Editorial & Telemetry Micro-UI',
  blurb: 'A feed card with every box reserved before the first token arrives: the photograph fades in inside a fixed 16:9 frame while the title and body stream word by word. A live badge measures the real height delta and reports CLS 0.000.',
  hint: 'Restream replays the token stream · height stays fixed'
};

const IMG = 'https://images.pexels.com/photos/3769021/pexels-photo-3769021.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=900&amp;h=520&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-zc" data-root>
  <article class="fx-zc__card" data-card>
    <div class="fx-zc__media">
      <img src="${IMG}" alt="A woman working at a laptop in a bright office" loading="lazy" decoding="async" data-img />
      <span class="fx-zc__shimmer" data-shimmer aria-hidden="true"></span>
      <span class="fx-zc__badge" data-badge aria-hidden="true"><i></i>CLS 0.000</span>
      <span class="fx-zc__cat">FIELD NOTE · 6 MIN</span>
    </div>
    <div class="fx-zc__body">
      <p class="fx-zc__kicker">STREAMING · TOKEN BY TOKEN</p>
      <h3 class="fx-zc__title" data-title><span class="fx-zc__skel" data-skel aria-hidden="true"></span><span data-stream-title></span><b class="fx-zc__caret" data-caret aria-hidden="true"></b></h3>
      <p class="fx-zc__copy" data-copy><span data-stream-copy></span><b class="fx-zc__caret" data-caret2 aria-hidden="true"></b></p>
      <div class="fx-zc__foot">
        <span class="fx-zc__meta"><i data-h>H 0 px</i> · Δ <b data-delta>0.0</b> px</span>
        <button class="fx-zc__key" type="button" data-restream>Restream</button>
      </div>
    </div>
  </article>

  <div class="fx-zc__hud">
    <span class="fx-zc__tag"><i aria-hidden="true"></i>ZERO-CLS · STREAMING CARD</span>
    <span class="fx-zc__read" data-read>CLS 0.000 · 0 TOKENS</span>
  </div>
</div>
`;

const css = `
.fx-zc{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(74% 66% at 50% 40%,#17151A,#0A090C 78%);color:#F5F0E6;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-zc,.fx-zc *,.fx-zc *::before,.fx-zc *::after{box-sizing:border-box}
.fx-zc [data-root]{position:absolute;inset:0}
.fx-zc__card{position:absolute;left:50%;top:52%;transform:translate(-50%,-50%);width:min(72%,470px);
  border-radius:8px;overflow:hidden;background:linear-gradient(170deg,#1A161D,#0E0C10);
  border:1px solid rgba(245,240,230,.16);box-shadow:0 26px 52px rgba(0,0,0,.6);
  transition:transform .4s cubic-bezier(.22,1,.36,1),border-color .3s,box-shadow .4s}
.fx-zc:hover .fx-zc__card{transform:translate(-50%,-52%);border-color:rgba(244,184,96,.55);
  box-shadow:0 32px 60px rgba(0,0,0,.66),0 0 30px rgba(244,184,96,.2)}
.fx-zc__media{position:relative;width:100%;aspect-ratio:16/7;overflow:hidden;background:#15121A;flex:none}
.fx-zc__media img{display:block;width:100%;height:100%;object-fit:cover;filter:saturate(1.06) contrast(1.05) brightness(.9);
  opacity:0;transform:scale(1.04);transition:opacity .6s ease,transform 1.1s cubic-bezier(.22,1,.36,1)}
.fx-zc__media img.is-in{opacity:1;transform:scale(1)}
.fx-zc__shimmer{position:absolute;inset:0;pointer-events:none;
  background:linear-gradient(100deg,rgba(245,240,230,.04) 30%,rgba(245,240,230,.16) 48%,rgba(245,240,230,.04) 66%);
  background-size:220% 100%;animation:fx-zc-shimmer 1.5s linear infinite;transition:opacity .5s}
.fx-zc__media img.is-in + .fx-zc__shimmer{opacity:0}
.fx-zc__badge{position:absolute;left:10px;top:10px;display:inline-flex;align-items:center;gap:5px;padding:4px 7px 3px;border-radius:2px;
  background:rgba(10,9,12,.72);border:1px solid rgba(111,227,242,.45);color:#6FE3F2;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em;backdrop-filter:blur(6px)}
.fx-zc__badge i{width:5px;height:5px;border-radius:50%;background:#6FE3F2;box-shadow:0 0 7px #6FE3F2}
.fx-zc__badge.is-warn{border-color:#FB7185;color:#FB7185}
.fx-zc__badge.is-warn i{background:#FB7185;box-shadow:0 0 7px #FB7185}
.fx-zc__cat{position:absolute;right:10px;top:10px;padding:4px 7px 3px;border-radius:2px;
  background:rgba(10,9,12,.66);border:1px solid rgba(245,240,230,.2);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.08em}
.fx-zc__body{padding:13px 14px 12px;display:grid;gap:7px}
.fx-zc__kicker{margin:0;font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.1em;color:#F4B860}
.fx-zc__title{position:relative;margin:0;height:1.24em;font-size:clamp(15px,2.6cqw,19px);line-height:1.2;letter-spacing:-.02em;font-weight:600;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-zc__skel{position:absolute;inset:0;border-radius:3px;background:linear-gradient(100deg,rgba(245,240,230,.06) 30%,rgba(245,240,230,.16) 48%,rgba(245,240,230,.06) 66%);
  background-size:220% 100%;animation:fx-zc-shimmer 1.5s linear infinite;transition:opacity .3s}
.fx-zc__title.has-text .fx-zc__skel{opacity:0}
.fx-zc__copy{position:relative;margin:0;height:3.92em;font-size:11px;line-height:1.4;color:#BDB5A6;overflow:hidden}
.fx-zc__caret{display:inline-block;width:2px;height:1em;margin-left:2px;vertical-align:-.14em;background:#F4B860;animation:fx-zc-blink .8s steps(2,end) infinite}
.fx-zc__copy .fx-zc__caret{height:.95em}
.fx-zc__foot{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:2px;padding-top:8px;border-top:1px solid rgba(245,240,230,.1)}
.fx-zc__meta{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.07em;color:rgba(245,240,230,.54);font-variant-numeric:tabular-nums}
.fx-zc__meta i{font-style:normal;color:#6FE3F2}
.fx-zc__meta b{font-weight:400;color:#F4B860}
.fx-zc__key{appearance:none;cursor:pointer;padding:6px 11px 5px;border-radius:2px;
  border:1px solid rgba(245,240,230,.26);background:rgba(10,9,12,.66);color:#F5F0E6;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;text-transform:uppercase;
  transition:border-color .2s,color .2s,background .2s,transform .2s}
.fx-zc__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,.12);transform:translateY(-1px)}
.fx-zc__hud{position:absolute;left:14px;right:14px;top:13px;z-index:4;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.08em;text-transform:uppercase;pointer-events:none}
.fx-zc__tag{display:inline-flex;align-items:center;gap:6px;padding:4px 8px 3px;border-radius:2px;
  background:rgba(10,9,12,.62);border:1px solid rgba(245,240,230,.2)}
.fx-zc__tag i{width:5px;height:5px;border-radius:50%;background:#6FE3F2;box-shadow:0 0 7px #6FE3F2}
.fx-zc__read{margin-left:auto;color:#F4B860;font-variant-numeric:tabular-nums}
@keyframes fx-zc-shimmer{0%{background-position:180% 0}100%{background-position:-40% 0}}
@keyframes fx-zc-blink{0%{opacity:1}50%{opacity:0}100%{opacity:1}}
@container (max-width:460px){
  .fx-zc__card{width:86%;top:53%}
  .fx-zc__media{aspect-ratio:16/6}
  .fx-zc__copy{height:5.6em}
  .fx-zc__cat{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-zc__shimmer,.fx-zc__skel,.fx-zc__caret{animation:none}
  .fx-zc__card,.fx-zc__media img,.fx-zc__key{transition:none}
}
`;

const twHtml = `
<div class="fx-zc relative h-full w-full overflow-hidden bg-[radial-gradient(74%_66%_at_50%_40%,#17151A,#0A090C_78%)] text-[#F5F0E6] [container-type:inline-size] [isolation:isolate]" data-root>
  <article class="fx-zc__card absolute left-1/2 top-[52%] w-[min(72%,470px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg border border-white/15 bg-[linear-gradient(170deg,#1A161D,#0E0C10)] shadow-[0_26px_52px_rgba(0,0,0,0.6)]" data-card>
    <div class="relative aspect-[16/7] w-full overflow-hidden bg-[#15121A]">
      <img class="block size-full scale-[1.04] object-cover brightness-[0.9] contrast-[1.05] saturate-[1.06] opacity-0" src="${IMG}" alt="A woman working at a laptop in a bright office" loading="lazy" decoding="async" data-img />
      <span class="fx-zc__shimmer pointer-events-none absolute inset-0" data-shimmer aria-hidden="true"></span>
      <span class="fx-zc__badge absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-sm border border-[rgba(111,227,242,0.45)] bg-[rgba(10,9,12,0.72)] px-[7px] pb-[3px] pt-1 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em] text-[#6FE3F2] backdrop-blur-[6px]" data-badge aria-hidden="true"><i class="size-[5px] rounded-full bg-[#6FE3F2] shadow-[0_0_7px_#6FE3F2]"></i>CLS 0.000</span>
      <span class="absolute right-2.5 top-2.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.66)] px-[7px] pb-[3px] pt-1 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.08em]">FIELD NOTE · 6 MIN</span>
    </div>
    <div class="grid gap-[7px] px-3.5 pb-3 pt-[13px]">
      <p class="m-0 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.1em] text-[#F4B860]">STREAMING · TOKEN BY TOKEN</p>
      <h3 class="relative m-0 h-[1.24em] overflow-hidden text-ellipsis whitespace-nowrap text-[clamp(15px,2.6cqw,19px)] font-semibold leading-[1.2] tracking-[-0.02em]" data-title><span class="fx-zc__skel absolute inset-0 rounded-sm" data-skel aria-hidden="true"></span><span data-stream-title></span><b class="fx-zc__caret inline-block h-[1em] w-0.5 align-[-0.14em] bg-[#F4B860]" data-caret aria-hidden="true"></b></h3>
      <p class="relative m-0 h-[3.92em] overflow-hidden text-[11px] leading-[1.4] text-[#BDB5A6]" data-copy><span data-stream-copy></span><b class="fx-zc__caret inline-block h-[0.95em] w-0.5 bg-[#F4B860]" data-caret2 aria-hidden="true"></b></p>
      <div class="mt-0.5 flex items-center justify-between gap-2 border-t border-white/10 pt-2">
        <span class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.07em] tabular-nums text-white/55"><i class="not-italic text-[#6FE3F2]" data-h>H 0 px</i> · Δ <b class="font-normal text-[#F4B860]" data-delta>0.0</b> px</span>
        <button class="fx-zc__key cursor-pointer rounded-sm border border-white/25 bg-[rgba(10,9,12,0.66)] px-[11px] pb-[5px] pt-1.5 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.07em]" type="button" data-restream>Restream</button>
      </div>
    </div>
  </article>

  <div class="pointer-events-none absolute inset-x-3.5 top-[13px] z-[4] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.08em]">
    <span class="inline-flex items-center gap-1.5 rounded-sm border border-white/20 bg-[rgba(10,9,12,0.62)] px-2 pb-[3px] pt-1"><i class="size-[5px] rounded-full bg-[#6FE3F2] shadow-[0_0_7px_#6FE3F2]" aria-hidden="true"></i>ZERO-CLS · STREAMING CARD</span>
    <span class="ml-auto tabular-nums text-[#F4B860]" data-read>CLS 0.000 · 0 TOKENS</span>
  </div>
</div>
`;

const twCss = `
.fx-zc__card{transition:transform_0.4s_cubic-bezier(0.22,1,0.36,1),border-color_0.3s,box-shadow_0.4s}
.fx-zc:hover .fx-zc__card{border-color:rgba(244,184,96,0.55);box-shadow:0_32px_60px_rgba(0,0,0,0.66),0_0_30px_rgba(244,184,96,0.2)}
.fx-zc__media img{transition:opacity_0.6s_ease,transform_1.1s_cubic-bezier(0.22,1,0.36,1)}
.fx-zc__media img.is-in{opacity:1;transform:scale(1)}
.fx-zc__shimmer{background:linear-gradient(100deg,rgba(245,240,230,0.04)_30%,rgba(245,240,230,0.16)_48%,rgba(245,240,230,0.04)_66%);background-size:220%_100%;animation:fx-zc-shimmer_1.5s_linear_infinite;transition:opacity_0.5s}
.fx-zc__media img.is-in + .fx-zc__shimmer{opacity:0}
.fx-zc__skel{background:linear-gradient(100deg,rgba(245,240,230,0.06)_30%,rgba(245,240,230,0.16)_48%,rgba(245,240,230,0.06)_66%);background-size:220%_100%;animation:fx-zc-shimmer_1.5s_linear_infinite;transition:opacity_0.3s}
.fx-zc__title.has-text .fx-zc__skel{opacity:0}
.fx-zc__caret{animation:fx-zc-blink_0.8s_steps(2,end)_infinite}
.fx-zc__key{transition:border-color_0.2s,color_0.2s,background_0.2s,transform_0.2s}
.fx-zc__key:hover{border-color:#F4B860;color:#F4B860;background:rgba(244,184,96,0.12);transform:translateY(-1px)}
@keyframes fx-zc-shimmer{0%{background-position:180%_0}100%{background-position:-40%_0}}
@keyframes fx-zc-blink{0%{opacity:1}50%{opacity:0}100%{opacity:1}}
@media (prefers-reduced-motion: reduce){.fx-zc__shimmer,.fx-zc__skel,.fx-zc__caret{animation:none}.fx-zc__card,.fx-zc__media img,.fx-zc__key{transition:none}}
`;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const img = root.querySelector('[data-img]');
  const badge = root.querySelector('[data-badge]');
  const titleWrap = root.querySelector('[data-title]');
  const titleOut = root.querySelector('[data-stream-title]');
  const copyOut = root.querySelector('[data-stream-copy]');
  const caret = root.querySelector('[data-caret]');
  const caret2 = root.querySelector('[data-caret2]');
  const hEl = root.querySelector('[data-h]');
  const deltaEl = root.querySelector('[data-delta]');
  const read = root.querySelector('[data-read]');
  const restream = root.querySelector('[data-restream]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const TITLE = ['Zero', 'layout', 'shift,', 'even', 'while', 'the', 'copy', 'streams.'];
  const COPY = ('Every box is reserved before a single token arrives — the media frame locks to its ' +
    'aspect ratio, the headline holds its line height, and the body keeps four fixed lines. ' +
    'Tokens land inside the reservation, so the card never moves a pixel.').split(' ');
  let words = [];
  let cursor = 0;
  let timer = 0;
  let baseH = 0;
  let maxDelta = 0;
  let cls = 0;
  let ro = null;
  let raf = 0;

  function measure() {
    const h = card.getBoundingClientRect().height;
    if (!baseH) baseH = h;
    const d = Math.abs(h - baseH);
    if (d > maxDelta) maxDelta = d;
    if (d > 0.5) cls += d / Math.max(1, window.innerHeight);
    hEl.textContent = 'H ' + Math.round(h) + ' px';
    deltaEl.textContent = maxDelta.toFixed(1);
    const zero = maxDelta < 0.5;
    badge.classList.toggle('is-warn', !zero);
    badge.lastChild.textContent = 'CLS ' + (zero ? '0.000' : cls.toFixed(3));
  }

  function paintTokens() {
    const tWords = words.slice(0, cursor);
    const titleWords = tWords.slice(0, TITLE.length);
    const copyWords = tWords.slice(TITLE.length);
    titleOut.textContent = titleWords.join(' ');
    copyOut.textContent = copyWords.join(' ');
    titleWrap.classList.toggle('has-text', cursor > 0);
    caret.style.display = cursor >= 0 && cursor < TITLE.length ? 'inline-block' : 'none';
    caret2.style.display = cursor >= TITLE.length && cursor < words.length ? 'inline-block' : 'none';
    read.textContent = 'CLS ' + (maxDelta < 0.5 ? '0.000' : cls.toFixed(3)) + ' · ' + cursor + ' TOKENS';
  }

  function tick() {
    if (cursor >= words.length) {
      timer = 0;
      caret.style.display = 'none';
      caret2.style.display = 'none';
      return;
    }
    cursor += 1;
    paintTokens();
    measure();
    timer = window.setTimeout(tick, 55 + (cursor % 3) * 18);
  }

  function stream(instant) {
    window.clearTimeout(timer);
    timer = 0;
    cursor = 0;
    maxDelta = 0;
    cls = 0;
    baseH = card.getBoundingClientRect().height;
    paintTokens();
    measure();
    if (instant || reduce) {
      cursor = words.length;
      paintTokens();
      measure();
      return;
    }
    timer = window.setTimeout(tick, 260);
  }

  function onRestream() { stream(true); }

  restream.addEventListener('click', onRestream);
  if (window.ResizeObserver) {
    ro = new window.ResizeObserver(measure);
    ro.observe(card);
  }

  words = TITLE.concat(COPY);
  if (img.complete && img.naturalWidth > 0) img.classList.add('is-in');
  else img.addEventListener('load', () => img.classList.add('is-in'), { once: true });

  function begin() {
    baseH = 0;
    maxDelta = 0;
    cls = 0;
    stream(reduce);
    if (reduce) { cursor = words.length; paintTokens(); }
    measure();
  }

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(begin).catch(begin);
  } else {
    begin();
  }

  // deterministic settled value after a short moment for the harness
  raf = window.setTimeout(() => { measure(); }, 4000);

  return () => {
    window.clearTimeout(timer);
    window.clearTimeout(raf);
    if (ro) ro.disconnect();
    restream.removeEventListener('click', onRestream);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-zc',
  componentName: 'ZeroClsStreamingCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
