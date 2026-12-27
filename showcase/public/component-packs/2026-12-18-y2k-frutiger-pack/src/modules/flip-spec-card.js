import { define } from '../_kit.js';

/* 23 — 3D flip spec card
   A disc case that turns over: the front is the photograph under glass, the
   back is the same case in aqua chrome carrying the spec sheet. Click, Enter
   or Space turns it, and the aria state says which side is up. */

export const meta = {
  slug: 'flip-spec-card',
  name: '3D flip spec card',
  group: 'Navigation, Modals & Micro-UI',
  blurb: 'A disc case that turns over: photograph under glass on the front, aqua chrome and the spec sheet on the back. Click, Enter or Space turns it and the state says which side is up.',
  hint: 'click or press enter to flip'
};

const IMG = 'https://images.pexels.com/photos/17100727/pexels-photo-17100727.jpeg?auto=compress&amp;cs=tinysrgb&amp;w=900&amp;h=900&amp;fit=crop&amp;fm=jpg';

const html = `
<div class="fx-fp" data-root>
  <span class="fx-fp__room" aria-hidden="true"></span>

  <div class="fx-fp__scene">
    <button class="fx-fp__card" type="button" data-card aria-pressed="false" aria-label="Flip the disc case to its spec side">
      <span class="fx-fp__face fx-fp__face--front">
        <span class="fx-fp__glass">
          <img src="${IMG}" alt="A coral reef with tropical fish" loading="eager" decoding="async" />
          <span class="fx-fp__sheen" aria-hidden="true"></span>
        </span>
        <span class="fx-fp__caption">
          <b>AQUA MD-80</b>
          <i>REEF SESSIONS · 2001</i>
        </span>
        <span class="fx-fp__flipHint" aria-hidden="true">FLIP ▸</span>
      </span>

      <span class="fx-fp__face fx-fp__face--back">
        <span class="fx-fp__backHead"><b>SPEC</b><i>MD-80</i></span>
        <span class="fx-fp__specs">
          <span><b>Capacity</b><i>80 min · 305 MB</i></span>
          <span><b>Codec</b><i>ATRAC 4.5</i></span>
          <span><b>Sampling</b><i>44.1 kHz</i></span>
          <span><b>Shell</b><i>Polycarbonate</i></span>
          <span><b>Serial</b><i>0042-AQ</i></span>
        </span>
        <span class="fx-fp__stamp" aria-hidden="true">AERO GRADE</span>
        <span class="fx-fp__flipHint" aria-hidden="true">◂ BACK</span>
      </span>
    </button>
  </div>

  <div class="fx-fp__hud">
    <span class="fx-fp__tag"><i aria-hidden="true"></i>SPEC CARD · 3D FLIP</span>
    <span class="fx-fp__read" data-read>SIDE A · COVER</span>
  </div>

  <p class="fx-fp__hint">CLICK, ENTER OR SPACE TO TURN THE CASE · ARIA-PRESSED SAYS WHICH SIDE</p>
</div>
`;

const css = `
.fx-fp{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(72% 64% at 50% 26%,#EAF9FF,#BEE2F3 54%,#8DB9CE 100%);color:#05313F;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-fp,.fx-fp *,.fx-fp *::before,.fx-fp *::after{box-sizing:border-box}
.fx-fp__room{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(36% 28% at 22% 14%,rgba(255,255,255,.94),transparent 70%),
    repeating-linear-gradient(98deg,rgba(255,255,255,.16) 0 1px,transparent 1px 9px)}
.fx-fp__scene{position:absolute;inset:0;display:grid;place-items:center;perspective:1300px}
.fx-fp__card{position:relative;appearance:none;border:0;padding:0;background:transparent;cursor:pointer;
  width:min(58%,258px);aspect-ratio:0.78;transform-style:preserve-3d;
  transition:transform .68s cubic-bezier(.3,1.05,.36,1);outline:none}
.fx-fp__card[aria-pressed="true"]{transform:rotateY(180deg)}
.fx-fp__card:focus-visible{outline:2px solid #05313F;outline-offset:10px;border-radius:12px}
.fx-fp__face{position:absolute;inset:0;border-radius:12px;overflow:hidden;backface-visibility:hidden;
  display:flex;flex-direction:column;
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 2px 0 #fff inset,0 -1px 0 rgba(0,60,86,.24) inset,
    0 22px 44px rgba(6,60,86,.34),0 0 0 1px rgba(6,60,86,.16);
  transition:box-shadow .3s}
.fx-fp__face--front{background:linear-gradient(168deg,#FBFEFF,#DCEBF4 52%,#B9D0DD 100%)}
.fx-fp__face--back{transform:rotateY(180deg);
  background:linear-gradient(168deg,#F6FEFF,#D3F1FB 34%,#9FD8EE 62%,#E6F9FF 100%)}
.fx-fp__card:hover .fx-fp__face{box-shadow:0 2px 0 #fff inset,0 -1px 0 rgba(0,60,86,.24) inset,
  0 28px 52px rgba(6,60,86,.4),0 0 0 1px rgba(6,60,86,.2)}
.fx-fp__glass{position:relative;display:block;flex:1;min-height:0;margin:6% 6% 0;border-radius:5px;
  overflow:hidden;box-shadow:0 0 0 1px rgba(6,60,86,.3),0 3px 8px rgba(6,60,86,.24) inset}
.fx-fp__glass img{display:block;width:100%;height:100%;object-fit:cover;
  filter:saturate(1.12) contrast(1.03)}
.fx-fp__sheen{position:absolute;inset:0;
  background:linear-gradient(126deg,rgba(255,255,255,.6),rgba(255,255,255,.06) 34%,rgba(255,255,255,0) 56%),
    radial-gradient(60% 40% at 78% 86%,rgba(123,240,255,.3),transparent 70%);
  mix-blend-mode:screen}
.fx-fp__caption{display:grid;gap:1px;padding:7px 8px 9px}
.fx-fp__caption b{font-family:'Silkscreen',ui-monospace,monospace;font-size:7px;letter-spacing:.08em;color:#0B4A5E;
  font-weight:400}
.fx-fp__caption i{font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:5.5px;
  letter-spacing:.06em;color:#5C8698}
.fx-fp__flipHint{position:absolute;right:8px;bottom:6px;font-family:'Silkscreen',ui-monospace,monospace;
  font-size:5.5px;letter-spacing:.06em;color:rgba(11,74,94,.6)}
.fx-fp__face--back .fx-fp__flipHint{color:rgba(11,60,80,.62)}
.fx-fp__backHead{display:flex;align-items:baseline;gap:6px;padding:9px 10px 6px;
  border-bottom:1px solid rgba(11,74,94,.22)}
.fx-fp__backHead b{font-family:'Michroma','Archivo',sans-serif;font-size:11px;letter-spacing:.04em;color:#0B3D4F}
.fx-fp__backHead i{margin-left:auto;font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:6px;
  color:#2C7286}
.fx-fp__specs{display:grid;gap:3px;padding:8px 10px;flex:1;min-height:0;align-content:start}
.fx-fp__specs span{display:flex;align-items:baseline;gap:6px;
  border-bottom:1px dotted rgba(11,74,94,.26);padding-bottom:3px}
.fx-fp__specs b{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;
  color:#5C8698;text-transform:uppercase;font-weight:400;width:52px;flex:none}
.fx-fp__specs i{font-family:'Commit Mono',ui-monospace,monospace;font-style:normal;font-size:9px;color:#0B4A5E}
.fx-fp__stamp{position:absolute;right:9px;bottom:20px;padding:4px 6px 3px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5px;letter-spacing:.1em;color:#0B4A5E;
  border:1px dashed rgba(11,74,94,.5);border-radius:2px;transform:rotate(-6deg);opacity:.75}
.fx-fp__hud{position:absolute;left:12px;right:12px;top:11px;display:flex;align-items:center;gap:8px;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;text-transform:uppercase;
  pointer-events:none}
.fx-fp__tag{display:inline-flex;align-items:center;gap:5px;padding:4px 7px 3px;border-radius:999px;
  background:rgba(255,255,255,.8);border:1px solid rgba(255,255,255,.95);color:#0B4A5E;
  box-shadow:0 1px 0 #fff inset,0 3px 8px rgba(6,80,110,.16)}
.fx-fp__tag i{width:5px;height:5px;border-radius:50%;background:#E9C33C;box-shadow:0 0 6px #E9C33C}
.fx-fp__read{margin-left:auto;color:#0B4A5E;text-shadow:0 1px 0 rgba(255,255,255,.9)}
.fx-fp__hint{position:absolute;left:0;right:0;bottom:6px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:#2C6076}
@container (max-width:430px){
  .fx-fp__card{width:min(68%,216px)}
  .fx-fp__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(72%_64%_at_50%_26%,#EAF9FF,#BEE2F3_54%,#8DB9CE_100%)] text-[#05313F] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(36%_28%_at_22%_14%,rgba(255,255,255,0.94),transparent_70%),repeating-linear-gradient(98deg,rgba(255,255,255,0.16)_0_1px,transparent_1px_9px)]" aria-hidden="true"></span>

  <div class="absolute inset-0 grid place-items-center [perspective:1300px]">
    <button class="fx-fp__card relative aspect-[0.78] w-[min(58%,258px)] cursor-pointer border-0 bg-transparent p-0" type="button" data-card aria-pressed="false" aria-label="Flip the disc case to its spec side">
      <span class="fx-fp__face absolute inset-0 flex flex-col overflow-hidden rounded-xl border border-white/95">
        <span class="relative mx-[6%] mb-0 mt-[6%] block min-h-0 flex-1 overflow-hidden rounded-[5px] shadow-[0_0_0_1px_rgba(6,60,86,0.3),0_3px_8px_rgba(6,60,86,0.24)_inset]">
          <img class="block size-full object-cover saturate-[1.12] contrast-[1.03]" src="${IMG}" alt="A coral reef with tropical fish" loading="lazy" decoding="async" />
          <span class="fx-fp__sheen pointer-events-none absolute inset-0"></span>
        </span>
        <span class="grid gap-px px-2 pb-[9px] pt-[7px]">
          <b class="font-[Silkscreen,ui-monospace,monospace] text-[7px] font-normal tracking-[0.08em] text-[#0B4A5E]">AQUA MD-80</b>
          <i class="font-[Silkscreen,ui-monospace,monospace] text-[5.5px] not-italic tracking-[0.06em] text-[#5C8698]">REEF SESSIONS · 2001</i>
        </span>
        <span class="absolute bottom-1.5 right-2 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.06em] text-[rgba(11,74,94,0.6)]" aria-hidden="true">FLIP ▸</span>
      </span>

      <span class="fx-fp__face fx-fp__face--back absolute inset-0 flex flex-col overflow-hidden rounded-xl border border-white/95">
        <span class="flex items-baseline gap-1.5 border-b border-[rgba(11,74,94,0.22)] px-2.5 pb-1.5 pt-[9px]">
          <b class="font-[Michroma,Archivo,sans-serif] text-[11px] tracking-[0.04em] text-[#0B3D4F]">SPEC</b>
          <i class="ml-auto font-[Silkscreen,ui-monospace,monospace] text-[6px] not-italic text-[#2C7286]">MD-80</i>
        </span>
        <span class="fx-fp__specs grid flex-1 content-start gap-[3px] px-2.5 py-2">
          <span class="flex items-baseline gap-1.5 border-b border-dotted border-[rgba(11,74,94,0.26)] pb-[3px]"><b class="w-[52px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] font-normal uppercase tracking-[0.05em] text-[#5C8698]">Capacity</b><i class="font-[Commit_Mono,ui-monospace,monospace] text-[9px] not-italic text-[#0B4A5E]">80 min · 305 MB</i></span>
          <span class="flex items-baseline gap-1.5 border-b border-dotted border-[rgba(11,74,94,0.26)] pb-[3px]"><b class="w-[52px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] font-normal uppercase tracking-[0.05em] text-[#5C8698]">Codec</b><i class="font-[Commit_Mono,ui-monospace,monospace] text-[9px] not-italic text-[#0B4A5E]">ATRAC 4.5</i></span>
          <span class="flex items-baseline gap-1.5 border-b border-dotted border-[rgba(11,74,94,0.26)] pb-[3px]"><b class="w-[52px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] font-normal uppercase tracking-[0.05em] text-[#5C8698]">Sampling</b><i class="font-[Commit_Mono,ui-monospace,monospace] text-[9px] not-italic text-[#0B4A5E]">44.1 kHz</i></span>
          <span class="flex items-baseline gap-1.5 border-b border-dotted border-[rgba(11,74,94,0.26)] pb-[3px]"><b class="w-[52px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] font-normal uppercase tracking-[0.05em] text-[#5C8698]">Shell</b><i class="font-[Commit_Mono,ui-monospace,monospace] text-[9px] not-italic text-[#0B4A5E]">Polycarbonate</i></span>
          <span class="flex items-baseline gap-1.5 border-b border-dotted border-[rgba(11,74,94,0.26)] pb-[3px]"><b class="w-[52px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] font-normal uppercase tracking-[0.05em] text-[#5C8698]">Serial</b><i class="font-[Commit_Mono,ui-monospace,monospace] text-[9px] not-italic text-[#0B4A5E]">0042-AQ</i></span>
        </span>
        <span class="absolute bottom-5 right-2 rotate-[-6deg] rounded-sm border border-dashed border-[rgba(11,74,94,0.5)] px-1.5 pb-[3px] pt-1 font-[Silkscreen,ui-monospace,monospace] text-[5px] tracking-[0.1em] text-[#0B4A5E] opacity-75" aria-hidden="true">AERO GRADE</span>
      </span>
    </button>
  </div>

  <div class="pointer-events-none absolute inset-x-3 top-[11px] flex items-center gap-2 font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em]">
    <span class="inline-flex items-center gap-1.5 rounded-full border border-white/95 bg-white/80 px-1.5 pb-[3px] pt-1 text-[#0B4A5E] shadow-[0_1px_0_#fff_inset,0_3px_8px_rgba(6,80,110,0.16)]"><i class="size-[5px] rounded-full bg-[#E9C33C] shadow-[0_0_6px_#E9C33C]" aria-hidden="true"></i>SPEC CARD · 3D FLIP</span>
    <span class="ml-auto text-[#0B4A5E] [text-shadow:0_1px_0_rgba(255,255,255,0.9)]" data-read>SIDE A · COVER</span>
  </div>

  <p class="absolute inset-x-0 bottom-1.5 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[#2C6076]">CLICK, ENTER OR SPACE TO TURN THE CASE · ARIA-PRESSED SAYS WHICH SIDE</p>
</div>
`;

const twCss = `
.fx-fp__card{transform-style:preserve-3d;transition:transform_0.68s_cubic-bezier(0.3,1.05,0.36,1);outline:none}
.fx-fp__card[aria-pressed="true"]{transform:rotateY(180deg)}
.fx-fp__card:focus-visible{outline:2px_solid_#05313F;outline-offset:10px;border-radius:12px}
.fx-fp__face{backface-visibility:hidden;box-shadow:0_2px_0_#fff_inset,0_-1px_0_rgba(0,60,86,0.24)_inset,0_22px_44px_rgba(6,60,86,0.34),0_0_0_1px_rgba(6,60,86,0.16);transition:box-shadow_0.3s}
.fx-fp__face--front{background:linear-gradient(168deg,#FBFEFF,#DCEBF4_52%,#B9D0DD_100%)}
.fx-fp__face--back{transform:rotateY(180deg);background:linear-gradient(168deg,#F6FEFF,#D3F1FB_34%,#9FD8EE_62%,#E6F9FF_100%)}
.fx-fp__card:hover .fx-fp__face{box-shadow:0_2px_0_#fff_inset,0_-1px_0_rgba(0,60,86,0.24)_inset,0_28px_52px_rgba(6,60,86,0.4),0_0_0_1px_rgba(6,60,86,0.2)}
.fx-fp__sheen{background:linear-gradient(126deg,rgba(255,255,255,0.6),rgba(255,255,255,0.06)_34%,rgba(255,255,255,0)_56%),radial-gradient(60%_40%_at_78%_86%,rgba(123,240,255,0.3),transparent_70%);mix-blend-mode:screen}
.fx-fp__specs span{border-bottom:1px_dotted_rgba(11,74,94,0.26)}
@container (max-width:430px){
  .fx-fp__card{width:min(68%,216px)}
}
`;

function setup(root) {
  const card = root.querySelector('[data-card]');
  const read = root.querySelector('[data-read]');
  let flipped = false;

  function paint() {
    card.setAttribute('aria-pressed', flipped ? 'true' : 'false');
    read.textContent = flipped ? 'SIDE B · SPEC' : 'SIDE A · COVER';
  }

  card.addEventListener('click', () => {
    flipped = !flipped;
    paint();
  });

  paint();
  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-fp',
  componentName: 'FlipSpecCard'
});

export const mount = component.mount;
export const code = component.code;
export default component;
