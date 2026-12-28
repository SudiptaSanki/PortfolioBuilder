import { define } from '../_kit.js';

/* 18 — Interactive customise drawer
   A live configurator: a medallion swings on the left preview while a compact
   control drawer on the right swaps its mark (Ring / A / B), its colour story
   (Lime / Vermilion / Cobalt), its cord (Taut / Coil) and its shadow. The
   summary line reads back the full configuration. */

export const meta = {
  slug: 'interactive-customise-drawer',
  name: 'Interactive customise drawer',
  group: '3D Glossy Medallions & Tactile Tags',
  blurb: 'A live medallion customiser: a swinging preview sits beside a compact control drawer that swaps the mark, the tone story (Lime, Vermilion, Cobalt), the cord style and the cast shadow, with a summary line that reads back the whole configuration.',
  hint: 'pick mark · tone · cord · shadow toggle · reset'
};

const html = `
<div class="fx-icd__inner" data-root>
  <div class="fx-icd__bg" aria-hidden="true"></div>

  <div class="fx-icd__top">
    <span class="fx-icd__tag"><i aria-hidden="true"></i>CUSTOMISE DRAWER · 18</span>
    <span class="fx-icd__read">LIVE PREVIEW</span>
  </div>

  <div class="fx-icd__preview" data-preview>
    <svg class="fx-icd__cord" data-cord viewBox="0 0 260 300" preserveAspectRatio="none" aria-hidden="true">
      <line data-cord-line x1="130" y1="4" x2="130" y2="110"></line>
      <circle data-cord-dot cx="130" cy="110" r="3"></circle>
    </svg>
    <span class="fx-icd__shadow" data-shadow aria-hidden="true"></span>
    <div class="fx-icd__rig" data-rig aria-hidden="true">
      <div class="fx-icd__medal" data-medal>
        <span class="fx-icd__grommet"></span>
        <span class="fx-icd__gloss"></span>
        <span class="fx-icd__mark fx-icd__mark--ring" data-mark-el>
          <svg viewBox="0 0 100 100" fill="none">
            <circle cx="50" cy="50" r="24" stroke="currentColor" stroke-width="8"></circle>
            <circle cx="50" cy="50" r="9" fill="currentColor"></circle>
          </svg>
        </span>
        <span class="fx-icd__mark fx-icd__mark--a" data-mark-el>
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M28 72 50 28l22 44M38 58h24" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
        </span>
        <span class="fx-icd__mark fx-icd__mark--b" data-mark-el>
          <svg viewBox="0 0 100 100" fill="none">
            <path d="M32 28h24a14 14 0 0 1 0 28H32zM32 56h26a14 14 0 0 1 0 28H32z" stroke="currentColor" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"></path>
          </svg>
        </span>
      </div>
    </div>
  </div>

  <div class="fx-icd__panel">
    <div class="fx-icd__group">
      <span class="fx-icd__label">MARK</span>
      <div class="fx-icd__row" role="group" aria-label="Mark">
        <button class="fx-icd__opt is-on" type="button" data-mark="ring" aria-pressed="true">Ring</button>
        <button class="fx-icd__opt" type="button" data-mark="a" aria-pressed="false">A</button>
        <button class="fx-icd__opt" type="button" data-mark="b" aria-pressed="false">B</button>
      </div>
    </div>
    <div class="fx-icd__group">
      <span class="fx-icd__label">TONE</span>
      <div class="fx-icd__row" role="group" aria-label="Tone">
        <button class="fx-icd__opt fx-icd__opt--tone is-on" type="button" data-tone="lime" aria-pressed="true"><i></i>Lime</button>
        <button class="fx-icd__opt fx-icd__opt--tone" type="button" data-tone="vermilion" aria-pressed="false"><i></i>Vermilion</button>
        <button class="fx-icd__opt fx-icd__opt--tone" type="button" data-tone="cobalt" aria-pressed="false"><i></i>Cobalt</button>
      </div>
    </div>
    <div class="fx-icd__group">
      <span class="fx-icd__label">CORD</span>
      <div class="fx-icd__row" role="group" aria-label="Cord style">
        <button class="fx-icd__opt is-on" type="button" data-cord-style="taut" aria-pressed="true">Taut</button>
        <button class="fx-icd__opt" type="button" data-cord-style="coil" aria-pressed="false">Coil</button>
      </div>
    </div>
    <div class="fx-icd__group">
      <span class="fx-icd__label">SHADOW</span>
      <div class="fx-icd__row" role="group" aria-label="Shadow">
        <button class="fx-icd__opt is-on" type="button" data-shadow-btn aria-pressed="true">On</button>
      </div>
    </div>

    <div class="fx-icd__foot">
      <span class="fx-icd__summary" data-summary>RING · LIME · TAUT · SHADOW ON</span>
      <button class="fx-icd__reset" type="button" data-reset>Reset</button>
    </div>
  </div>

  <p class="fx-icd__hint">EVERY CHANGE IS LIVE IN THE PREVIEW · STATE READS BACK IN THE SUMMARY</p>
</div>
`;

const css = `
.fx-icd{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:#0A0C10;color:#F8FAFC;font-family:'Switzer','Segoe UI',system-ui,sans-serif;user-select:none;
  --icd-bg:#C6FF3D;--icd-deep:#0F1400;--icd-ink:#0F1400;--icd-accent:#C6FF3D}
.fx-icd,.fx-icd *,.fx-icd *::before,.fx-icd *::after{box-sizing:border-box}
.fx-icd__inner{position:absolute;inset:0;overflow:hidden}
.fx-icd__bg{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(70% 66% at 26% 54%,rgba(198,255,61,.16),transparent 60%),linear-gradient(180deg,#12151C 0%,#08090C 100%)}
.fx-icd__bg::after{content:"";position:absolute;inset:0;opacity:.5;
  background-image:radial-gradient(rgba(248,250,252,.11) 1px,transparent 1.2px);background-size:26px 26px;
  mask-image:radial-gradient(70% 70% at 30% 54%,#000,transparent 84%);-webkit-mask-image:radial-gradient(70% 70% at 30% 54%,#000,transparent 84%)}
.fx-icd[data-tone="vermilion"]{--icd-bg:#FF4D1C;--icd-deep:#1C0A05;--icd-ink:#1C0A05;--icd-accent:#FF8A62}
.fx-icd[data-tone="cobalt"]{--icd-bg:#1D4ED8;--icd-deep:#0B1A4A;--icd-ink:#F8FAFC;--icd-accent:#7DD3FC}

.fx-icd__top{position:absolute;left:16px;right:16px;top:14px;z-index:8;display:flex;align-items:center;justify-content:space-between;gap:8px;pointer-events:none}
.fx-icd__tag{display:inline-flex;align-items:center;gap:7px;font-family:'Commit Mono',ui-monospace,monospace;font-size:8px;letter-spacing:.14em;color:#C6FF3D;
  border:1px solid rgba(198,255,61,.32);background:rgba(10,12,16,.66);padding:5px 9px;border-radius:999px;white-space:nowrap}
.fx-icd__tag i{width:5px;height:5px;border-radius:50%;background:#C6FF3D;box-shadow:0 0 9px #C6FF3D}
.fx-icd__read{font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.12em;color:#8B94A6;white-space:nowrap}

.fx-icd__preview{position:absolute;left:4%;top:52px;bottom:34px;width:40%;z-index:3;border-radius:18px;overflow:hidden;
  background:radial-gradient(90% 80% at 50% 40%,rgba(255,255,255,.24),transparent 62%),var(--icd-bg);
  border:1px solid rgba(255,255,255,.2);box-shadow:0 18px 34px rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.3);
  transition:background .4s}
.fx-icd__preview::after{content:"";position:absolute;inset:0;pointer-events:none;opacity:.7;
  background-image:radial-gradient(rgba(15,20,0,.16) 1px,transparent 1.2px);background-size:20px 20px}
.fx-icd__cord{position:absolute;inset:0;width:100%;height:100%;overflow:visible;z-index:2;pointer-events:none}
.fx-icd__cord line{stroke:var(--icd-ink);stroke-width:2.2px;stroke-linecap:round}
.fx-icd__cord circle{fill:var(--icd-ink)}
.fx-icd[data-cord-style="coil"] .fx-icd__cord line{stroke-dasharray:3 5;stroke-width:3px}
.fx-icd__shadow{position:absolute;left:0;top:0;width:var(--fx-icd-tile);height:var(--fx-icd-tile);border-radius:30%;background:#000;filter:blur(11px);opacity:.34;z-index:1;pointer-events:none;will-change:transform,opacity;
  transition:opacity .3s}
.fx-icd.is-noshadow .fx-icd__shadow{opacity:0 !important}
.fx-icd__rig{position:absolute;left:0;top:0;width:var(--fx-icd-tile);height:var(--fx-icd-tile);z-index:4;pointer-events:none;will-change:transform}
.fx-icd__medal{position:absolute;inset:0;border-radius:29%;transform-style:preserve-3d;will-change:transform;display:grid;place-items:center;
  background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.36),transparent 42%),linear-gradient(156deg,var(--icd-deep) 0%,#0B1003 52%,#040600 100%);
  border:1px solid rgba(255,255,255,.3);color:var(--icd-accent);
  box-shadow:inset 0 2px 1px rgba(255,255,255,.42),inset 0 -9px 16px rgba(0,0,0,.62),0 16px 24px rgba(0,0,0,.4);
  transition:color .35s,border-color .35s}
.fx-icd[data-tone="cobalt"] .fx-icd__medal{background:radial-gradient(120% 90% at 26% 14%,rgba(255,255,255,.36),transparent 42%),linear-gradient(156deg,#0B1A4A 0%,#0A112B 52%,#04060F 100%)}
.fx-icd__medal::before{content:"";position:absolute;inset:7%;border-radius:26%;border:1px solid rgba(255,255,255,.14)}
.fx-icd__grommet{position:absolute;left:50%;top:-8%;width:21%;height:21%;transform:translateX(-50%);border-radius:50%;z-index:3;
  background:conic-gradient(from 210deg,#F8FAFC,#94A3B8 28%,#F8FAFC 52%,#64748B 74%,#F8FAFC);box-shadow:inset 0 0 0 26% #0B0D10,0 2px 5px rgba(0,0,0,.55)}
.fx-icd__gloss{position:absolute;inset:0;border-radius:inherit;pointer-events:none;z-index:2;
  background:radial-gradient(66% 46% at 26% 15%,rgba(255,255,255,.58),rgba(255,255,255,.1) 44%,transparent 70%);mix-blend-mode:screen}
.fx-icd__mark{position:absolute;inset:20%;width:60%;height:60%;z-index:1;display:none;color:var(--icd-accent);filter:drop-shadow(0 2px 3px rgba(0,0,0,.5))}
.fx-icd__mark svg{display:block;width:100%;height:100%}
.fx-icd__mark--ring{display:block}
.fx-icd[data-mark="a"] .fx-icd__mark--ring{display:none}
.fx-icd[data-mark="a"] .fx-icd__mark--a{display:block}
.fx-icd[data-mark="b"] .fx-icd__mark--ring{display:none}
.fx-icd[data-mark="b"] .fx-icd__mark--b{display:block}

.fx-icd__panel{position:absolute;right:4%;top:52px;bottom:34px;width:50%;z-index:5;border-radius:18px;padding:12px 13px;
  display:flex;flex-direction:column;justify-content:center;gap:9px;overflow:hidden;
  background:linear-gradient(180deg,rgba(24,28,38,.94),rgba(13,16,23,.96));border:1px solid rgba(248,250,252,.13);
  box-shadow:0 20px 40px rgba(0,0,0,.48),inset 0 1px 0 rgba(255,255,255,.1)}
.fx-icd__group{display:grid;gap:4px}
.fx-icd__label{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.18em;color:#7E899C}
.fx-icd__row{display:flex;align-items:center;gap:4px;flex-wrap:wrap}
.fx-icd__opt{appearance:none;display:inline-flex;align-items:center;gap:4px;border:1px solid rgba(248,250,252,.2);background:rgba(248,250,252,.05);color:#C9D2E0;cursor:pointer;
  padding:5px 8px;border-radius:999px;font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;letter-spacing:.02em;font-weight:700;outline:none;
  transition:transform .28s cubic-bezier(.2,1.5,.4,1),background .2s,color .2s,border-color .2s,box-shadow .25s}
.fx-icd__opt i{width:8px;height:8px;border-radius:50%;flex:none;background:#C6FF3D}
.fx-icd__opt[data-tone="vermilion"] i{background:#FF4D1C}
.fx-icd__opt[data-tone="cobalt"] i{background:#3B82F6}
.fx-icd__opt:hover{transform:translateY(-1px);border-color:rgba(198,255,61,.58);color:#F8FAFC;box-shadow:0 5px 12px rgba(0,0,0,.3)}
.fx-icd__opt:active{transform:scale(.95)}
.fx-icd__opt:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-icd__opt.is-on,.fx-icd__opt[aria-pressed="true"]{background:#C6FF3D;border-color:#C6FF3D;color:#0F1400}

.fx-icd__foot{margin-top:auto;display:flex;align-items:center;justify-content:space-between;gap:6px;padding-top:7px;border-top:1px solid rgba(248,250,252,.1)}
.fx-icd__summary{font-family:'Commit Mono',ui-monospace,monospace;font-size:6.5px;letter-spacing:.07em;color:#C6FF3D;line-height:1.4}
.fx-icd__reset{appearance:none;flex:none;border:1px solid rgba(248,250,252,.26);background:transparent;color:#C9D2E0;cursor:pointer;padding:5px 9px;border-radius:999px;
  font-family:'Commit Mono',ui-monospace,monospace;font-size:7.5px;font-weight:700;outline:none;transition:transform .3s,background .2s,color .2s}
.fx-icd__reset:hover{transform:translateY(-1px);background:#F8FAFC;color:#0B0E13}
.fx-icd__reset:focus-visible{outline:2px solid #38BDF8;outline-offset:2px}
.fx-icd__hint{position:absolute;left:0;right:0;bottom:11px;margin:0;text-align:center;font-family:'Commit Mono',ui-monospace,monospace;
  font-size:6.5px;letter-spacing:.12em;color:rgba(139,148,166,.72);z-index:7;pointer-events:none}

@container (max-width:430px){
  .fx-icd__preview{left:3%;width:38%;top:46px;bottom:30px}
  .fx-icd__panel{right:3%;width:53%;top:46px;bottom:30px;padding:9px 9px;gap:6px}
  .fx-icd__opt{padding:4px 6px;font-size:6.5px}
  .fx-icd__label{font-size:6px}
  .fx-icd__summary{font-size:5.8px}
  .fx-icd__top{left:11px;right:11px;top:11px}
  .fx-icd__tag{font-size:7px;padding:4px 7px}
  .fx-icd__read{display:none}
}
@media (prefers-reduced-motion: reduce){
  .fx-icd__opt,.fx-icd__reset,.fx-icd__preview,.fx-icd__medal{transition:none !important}
}
`;

const twHtml = `
<div class="fx-icd__inner absolute inset-0 overflow-hidden" data-root>
  <div class="fx-icd__bg pointer-events-none absolute inset-0" aria-hidden="true"></div>

  <div class="fx-icd__top pointer-events-none absolute inset-x-4 top-3.5 z-[8] flex items-center justify-between gap-2">
    <span class="fx-icd__tag inline-flex items-center gap-1.5 whitespace-nowrap rounded-full px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[8px] tracking-[0.14em]"><i aria-hidden="true"></i>CUSTOMISE DRAWER · 18</span>
    <span class="fx-icd__read whitespace-nowrap font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] tracking-[0.12em]">LIVE PREVIEW</span>
  </div>

  <div class="fx-icd__preview absolute bottom-[34px] left-[4%] top-[52px] z-[3] w-[40%] overflow-hidden rounded-[18px]" data-preview>
    <svg class="fx-icd__cord pointer-events-none absolute inset-0 z-[2] size-full overflow-visible" data-cord viewBox="0 0 260 300" preserveAspectRatio="none" aria-hidden="true">
      <line data-cord-line x1="130" y1="4" x2="130" y2="110"></line>
      <circle data-cord-dot cx="130" cy="110" r="3"></circle>
    </svg>
    <span class="fx-icd__shadow pointer-events-none absolute left-0 top-0 z-[1] rounded-[30%]" data-shadow aria-hidden="true"></span>
    <div class="fx-icd__rig pointer-events-none absolute left-0 top-0 z-[4]" data-rig aria-hidden="true">
      <div class="fx-icd__medal absolute inset-0 grid place-items-center rounded-[29%]" data-medal>
        <span class="fx-icd__grommet absolute left-1/2 top-[-8%] z-[3] aspect-square w-[21%] -translate-x-1/2 rounded-full"></span>
        <span class="fx-icd__gloss pointer-events-none absolute inset-0 z-[2] rounded-[inherit]"></span>
        <span class="fx-icd__mark fx-icd__mark--ring absolute inset-[20%] z-[1] size-[60%]" data-mark-el><svg class="block size-full" viewBox="0 0 100 100" fill="none"><circle cx="50" cy="50" r="24" stroke="currentColor" stroke-width="8"></circle><circle cx="50" cy="50" r="9" fill="currentColor"></circle></svg></span>
        <span class="fx-icd__mark fx-icd__mark--a absolute inset-[20%] z-[1] size-[60%]" data-mark-el><svg class="block size-full" viewBox="0 0 100 100" fill="none"><path d="M28 72 50 28l22 44M38 58h24" stroke="currentColor" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>
        <span class="fx-icd__mark fx-icd__mark--b absolute inset-[20%] z-[1] size-[60%]" data-mark-el><svg class="block size-full" viewBox="0 0 100 100" fill="none"><path d="M32 28h24a14 14 0 0 1 0 28H32zM32 56h26a14 14 0 0 1 0 28H32z" stroke="currentColor" stroke-width="7.5" stroke-linecap="round" stroke-linejoin="round"></path></svg></span>
      </div>
    </div>
  </div>

  <div class="fx-icd__panel absolute bottom-[34px] right-[4%] top-[52px] z-[5] flex flex-col justify-center gap-2 overflow-hidden rounded-[18px] p-3" data-panel>
    <div class="fx-icd__group grid gap-1">
      <span class="fx-icd__label font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.18em]">MARK</span>
      <div class="fx-icd__row flex flex-wrap items-center gap-1" role="group" aria-label="Mark">
        <button class="fx-icd__opt is-on inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-mark="ring" aria-pressed="true">Ring</button>
        <button class="fx-icd__opt inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-mark="a" aria-pressed="false">A</button>
        <button class="fx-icd__opt inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-mark="b" aria-pressed="false">B</button>
      </div>
    </div>
    <div class="fx-icd__group grid gap-1">
      <span class="fx-icd__label font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.18em]">TONE</span>
      <div class="fx-icd__row flex flex-wrap items-center gap-1" role="group" aria-label="Tone">
        <button class="fx-icd__opt fx-icd__opt--tone is-on inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-tone="lime" aria-pressed="true"><i class="size-2 flex-none rounded-full"></i>Lime</button>
        <button class="fx-icd__opt fx-icd__opt--tone inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-tone="vermilion" aria-pressed="false"><i class="size-2 flex-none rounded-full"></i>Vermilion</button>
        <button class="fx-icd__opt fx-icd__opt--tone inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-tone="cobalt" aria-pressed="false"><i class="size-2 flex-none rounded-full"></i>Cobalt</button>
      </div>
    </div>
    <div class="fx-icd__group grid gap-1">
      <span class="fx-icd__label font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.18em]">CORD</span>
      <div class="fx-icd__row flex flex-wrap items-center gap-1" role="group" aria-label="Cord style">
        <button class="fx-icd__opt is-on inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-cord-style="taut" aria-pressed="true">Taut</button>
        <button class="fx-icd__opt inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-cord-style="coil" aria-pressed="false">Coil</button>
      </div>
    </div>
    <div class="fx-icd__group grid gap-1">
      <span class="fx-icd__label font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.18em]">SHADOW</span>
      <div class="fx-icd__row flex flex-wrap items-center gap-1" role="group" aria-label="Shadow">
        <button class="fx-icd__opt is-on inline-flex cursor-pointer items-center gap-1 rounded-full border px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-shadow-btn aria-pressed="true">On</button>
      </div>
    </div>

    <div class="fx-icd__foot mt-auto flex items-center justify-between gap-1.5 border-t pt-2">
      <span class="fx-icd__summary font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] leading-[1.4] tracking-[0.07em]" data-summary>RING · LIME · TAUT · SHADOW ON</span>
      <button class="fx-icd__reset flex-none cursor-pointer rounded-full border bg-transparent px-2 py-1 font-[Commit_Mono,ui-monospace,monospace] text-[7.5px] font-bold" type="button" data-reset>Reset</button>
    </div>
  </div>

  <p class="fx-icd__hint pointer-events-none absolute inset-x-0 bottom-3 z-[7] m-0 text-center font-[Commit_Mono,ui-monospace,monospace] text-[6.5px] tracking-[0.12em]">EVERY CHANGE IS LIVE IN THE PREVIEW · STATE READS BACK IN THE SUMMARY</p>
</div>
`;

const twCss = css;

function setup(root) {
  const preview = root.querySelector('[data-preview]');
  const line = root.querySelector('[data-cord-line]');
  const dot = root.querySelector('[data-cord-dot]');
  const shadow = root.querySelector('[data-shadow]');
  const rig = root.querySelector('[data-rig]');
  const medal = root.querySelector('[data-medal]');
  const summary = root.querySelector('[data-summary]');
  const markBtns = Array.from(root.querySelectorAll('[data-mark]'));
  const toneBtns = Array.from(root.querySelectorAll('[data-tone]'));
  const cordBtns = Array.from(root.querySelectorAll('[data-cord-style]'));
  const shadowBtn = root.querySelector('[data-shadow-btn]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let W = 1, H = 1, K = { x: 0, y: 4 }, L = 100, tileSize = 74;
  let theta = 0.2, rest = 0, vel = 0, velDisp = 0, clock = 0;
  let state = { mark: 'ring', tone: 'lime', cord: 'taut', shadow: true };
  let raf = 0, last = 0, alive = true;

  function measure() {
    const r = preview.getBoundingClientRect();
    const rr = root.getBoundingClientRect();
    W = Math.max(1, r.width); H = Math.max(1, r.height);
    K = { x: W / 2, y: 4 };
    tileSize = Math.max(58, Math.min(W * 0.42, H * 0.34, 88));
    L = H * 0.58 - K.y;
    line.setAttribute('x1', K.x.toFixed(1));
    line.setAttribute('x2', K.x.toFixed(1));
    root.style.setProperty('--fx-icd-tile', tileSize.toFixed(1) + 'px');
    render();
  }

  function render() {
    const s = Math.sin(theta), c = Math.cos(theta);
    const cx = K.x + s * L, cy = K.y + c * L, half = tileSize / 2;
    const px = cx - s * tileSize * 0.56, py = cy - c * tileSize * 0.56;
    line.setAttribute('y1', K.y.toFixed(1)); line.setAttribute('y2', py.toFixed(1));
    line.setAttribute('x1', K.x.toFixed(1)); line.setAttribute('x2', px.toFixed(1));
    dot.setAttribute('cx', px.toFixed(1)); dot.setAttribute('cy', py.toFixed(1));
    rig.style.transform = 'translate3d(' + (cx - half).toFixed(1) + 'px,' + (cy - half).toFixed(1) + 'px,0) rotate(' + theta.toFixed(4) + 'rad)';
    medal.style.transform = 'rotateX(' + (9 + Math.max(-5, Math.min(5, velDisp * 1.1))).toFixed(2) + 'deg) rotateY(' + Math.max(-26, Math.min(26, -theta * 30 + velDisp * 2.2)).toFixed(2) + 'deg)';
    shadow.style.transform = 'translate3d(' + (cx - tileSize * 0.42).toFixed(1) + 'px,' + (H * 0.83).toFixed(1) + 'px,0) rotate(' + theta.toFixed(3) + 'rad) scaleX(' + (1 - Math.min(0.3, Math.abs(s) * 0.26)).toFixed(3) + ') scaleY(' + (0.26 - Math.min(0.08, Math.abs(s) * 0.06)).toFixed(3) + ')';
    shadow.style.opacity = (0.36 - Math.min(0.15, Math.abs(s) * 0.16)).toFixed(3);
  }

  function loop(now) {
    raf = 0;
    if (!alive) return;
    if (!last) last = now;
    const dt = Math.min(0.033, Math.max(0.001, (now - last) / 1000));
    last = now;
    clock += dt;
    rest = 0.28 * Math.sin((clock * 2 * Math.PI) / 3.6);
    velDisp += (-7 * vel - 1.05 * velDisp) * dt;
    vel += velDisp * dt;
    theta = Math.max(-0.95, Math.min(0.95, rest + vel));
    render();
    raf = window.requestAnimationFrame(loop);
  }

  function start() {
    if (reduce || raf) return;
    last = 0;
    raf = window.requestAnimationFrame(loop);
  }

  function syncSummary() {
    summary.textContent = state.mark.toUpperCase() + ' · ' + state.tone.toUpperCase() + ' · ' + state.cord.toUpperCase() + ' · SHADOW ' + (state.shadow ? 'ON' : 'OFF');
  }

  function setGroup(btns, attr, value, onPick) {
    btns.forEach((b) => {
      const on = b.dataset[attr] === value;
      b.classList.toggle('is-on', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      if (on) onPick(b);
    });
  }

  function apply() {
    root.setAttribute('data-mark', state.mark);
    if (state.tone === 'lime') root.removeAttribute('data-tone');
    else root.setAttribute('data-tone', state.tone);
    root.setAttribute('data-cord-style', state.cord);
    root.classList.toggle('is-noshadow', !state.shadow);
    shadowBtn.setAttribute('aria-pressed', state.shadow ? 'true' : 'false');
    shadowBtn.textContent = state.shadow ? 'On' : 'Off';
    shadowBtn.classList.toggle('is-on', state.shadow);
    syncSummary();
  }

  markBtns.forEach((b) => b.addEventListener('click', () => {
    state.mark = b.dataset.mark;
    setGroup(markBtns, 'mark', state.mark, () => {});
    apply();
  }));
  toneBtns.forEach((b) => b.addEventListener('click', () => {
    state.tone = b.dataset.tone;
    setGroup(toneBtns, 'tone', state.tone, () => {});
    apply();
  }));
  cordBtns.forEach((b) => b.addEventListener('click', () => {
    state.cord = b.dataset.cordStyle;
    setGroup(cordBtns, 'cordStyle', state.cord, () => {});
    apply();
  }));
  shadowBtn.addEventListener('click', () => {
    state.shadow = !state.shadow;
    apply();
  });
  root.querySelector('[data-reset]').addEventListener('click', () => {
    state = { mark: 'ring', tone: 'lime', cord: 'taut', shadow: true };
    setGroup(markBtns, 'mark', 'ring', () => {});
    setGroup(toneBtns, 'tone', 'lime', () => {});
    setGroup(cordBtns, 'cordStyle', 'taut', () => {});
    apply();
  });

  let ro = null;
  if (window.ResizeObserver) { ro = new window.ResizeObserver(measure); ro.observe(root); }
  else window.addEventListener('resize', measure);
  apply();
  measure();
  if (reduce) { theta = 0.24; render(); } else start();

  return () => {
    alive = false;
    window.cancelAnimationFrame(raf);
    if (ro) ro.disconnect();
    window.removeEventListener('resize', measure);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-icd',
  componentName: 'InteractiveCustomiseDrawer'
});

export const mount = component.mount;
export const code = component.code;
export default component;
