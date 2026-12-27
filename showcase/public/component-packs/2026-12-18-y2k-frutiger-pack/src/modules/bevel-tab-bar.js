import { define } from '../_kit.js';

/* 05 — Y2K bevel tab bar
   Folder tabs cut with a real bevel: each one is a plate with a highlighted
   left edge and a shadowed right edge, and the selected tab joins the panel
   below it. Arrow keys walk the tab list, Home and End jump. */

export const meta = {
  slug: 'bevel-tab-bar',
  name: 'Y2K bevel tab bar',
  group: 'Aqua & Chrome Controls',
  blurb: 'Folder tabs cut with a real bevel — highlighted left edge, shadowed right edge — and the selected tab joins the panel below. Arrow keys walk the list.',
  hint: 'click a tab · arrow keys · home/end'
};

const html = `
<div class="fx-bv" data-root>
  <span class="fx-bv__room" aria-hidden="true"></span>

  <div class="fx-bv__shell">
    <div class="fx-bv__tabs" role="tablist" aria-label="Bevel tabs" data-tabs>
      <button class="fx-bv__tab is-active" type="button" role="tab" id="fx-bv-tab-1" aria-selected="true" aria-controls="fx-bv-panel-1" tabindex="0" data-tab="0">System</button>
      <button class="fx-bv__tab" type="button" role="tab" id="fx-bv-tab-2" aria-selected="false" aria-controls="fx-bv-panel-2" tabindex="-1" data-tab="1">Audio</button>
      <button class="fx-bv__tab" type="button" role="tab" id="fx-bv-tab-3" aria-selected="false" aria-controls="fx-bv-panel-3" tabindex="-1" data-tab="2">Display</button>
      <span class="fx-bv__gap" aria-hidden="true"></span>
    </div>

    <div class="fx-bv__panel" role="tabpanel" id="fx-bv-panel-1" aria-labelledby="fx-bv-tab-1" data-panel="0">
      <dl class="fx-bv__spec">
        <div><dt>OS</dt><dd>Aqua Glass 4.1</dd></div>
        <div><dt>Kernel</dt><dd>2.6.14-aero</dd></div>
        <div><dt>Uptime</dt><dd>04 d 11 h 22 m</dd></div>
        <div><dt>RAM</dt><dd>512 MB · 61 %</dd></div>
      </dl>
      <div class="fx-bv__bar" aria-hidden="true"><i></i></div>
    </div>

    <div class="fx-bv__panel" role="tabpanel" id="fx-bv-panel-2" aria-labelledby="fx-bv-tab-2" data-panel="1" hidden>
      <dl class="fx-bv__spec">
        <div><dt>Device</dt><dd>SB Live! 5.1</dd></div>
        <div><dt>Rate</dt><dd>44.1 kHz · 16 bit</dd></div>
        <div><dt>Bus</dt><dd>PCI slot 3</dd></div>
        <div><dt>Level</dt><dd>-6.0 dB</dd></div>
      </dl>
      <div class="fx-bv__eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    </div>

    <div class="fx-bv__panel" role="tabpanel" id="fx-bv-panel-3" aria-labelledby="fx-bv-tab-3" data-panel="2" hidden>
      <dl class="fx-bv__spec">
        <div><dt>Mode</dt><dd>1024 × 768 · 32 bit</dd></div>
        <div><dt>Refresh</dt><dd>85 Hz</dd></div>
        <div><dt>Accel</dt><dd>On · 4×</dd></div>
        <div><dt>Gamma</dt><dd>1.00</dd></div>
      </dl>
      <div class="fx-bv__swatch" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    </div>

    <p class="fx-bv__hint">CLICK A TAB · ARROWS WALK THE LIST · HOME / END JUMP</p>
  </div>
</div>
`;

const css = `
.fx-bv{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:radial-gradient(74% 66% at 50% 24%,#F1FBFF,#C0E2F2 58%,#8FC4D8 100%);color:#05313F;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-bv,.fx-bv *,.fx-bv *::before,.fx-bv *::after{box-sizing:border-box}
.fx-bv__room{position:absolute;inset:0;pointer-events:none;
  background:repeating-linear-gradient(48deg,rgba(255,255,255,.4) 0 1px,transparent 1px 9px);
  mask-image:linear-gradient(180deg,#000,transparent 78%)}
.fx-bv__shell{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(92%,470px)}
.fx-bv__tabs{display:flex;align-items:flex-end;gap:3px;padding-left:6px;position:relative;z-index:2}
.fx-bv__tab{appearance:none;cursor:pointer;position:relative;
  font-family:'Archivo','Segoe UI',sans-serif;font-size:11px;font-weight:600;letter-spacing:.01em;color:#22596B;
  padding:7px 14px 8px;border:1px solid #7C9AA9;border-bottom:0;border-radius:8px 8px 0 0;
  background:linear-gradient(180deg,#E9F5FA 0%,#C9DDE8 54%,#B4CEDA 100%);
  box-shadow:1px 0 0 rgba(255,255,255,.85) inset,0 -1px 0 rgba(0,50,72,.16) inset,0 -3px 6px rgba(6,70,96,.12);
  transform:translateY(2px);transition:transform .18s,background .18s,color .18s}
.fx-bv__tab::before{content:"";position:absolute;left:0;top:0;bottom:0;width:2px;border-radius:8px 0 0 0;
  background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(255,255,255,.1))}
.fx-bv__tab:hover{color:#05313F;background:linear-gradient(180deg,#F4FCFE,#D7E8F1 54%,#BFD8E3 100%)}
.fx-bv__tab:focus-visible{outline:2px solid #05313F;outline-offset:2px}
.fx-bv__tab.is-active{transform:none;color:#05313F;
  background:linear-gradient(180deg,#FFFFFF 0%,#F1FAFE 62%,#E2F1F9 100%);
  border-color:#7C9AA9;box-shadow:1px 0 0 #fff inset,0 1px 0 #fff inset,0 -4px 8px rgba(6,70,96,.12);
  z-index:3}
.fx-bv__tab.is-active::after{content:"";position:absolute;left:1px;right:1px;bottom:-1px;height:2px;
  background:#F6FCFF}
.fx-bv__gap{flex:1;height:2px;background:linear-gradient(90deg,#7C9AA9,rgba(124,154,169,.2));margin-bottom:0}
.fx-bv__panel{position:relative;z-index:1;padding:clamp(14px,3.4cqw,20px);border-radius:10px;
  border:1px solid #7C9AA9;
  background:linear-gradient(168deg,#FFFFFF 0%,#EFFAFF 40%,#DCEFF8 100%);
  box-shadow:0 1px 0 #fff inset,0 -1px 0 rgba(255,255,255,.6) inset,0 16px 30px rgba(6,70,96,.22)}
.fx-bv__panel[hidden]{display:none}
.fx-bv__spec{display:grid;grid-template-columns:1fr 1fr;gap:7px 16px;margin:0}
.fx-bv__spec div{display:flex;align-items:baseline;gap:8px;padding-bottom:5px;border-bottom:1px dotted rgba(6,70,96,.22)}
.fx-bv__spec dt{font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.05em;color:#5C8698;
  text-transform:uppercase;flex:none;width:42px}
.fx-bv__spec dd{margin:0;font-family:'Commit Mono',ui-monospace,monospace;font-size:9.5px;color:#0B4A5E}
.fx-bv__bar{height:9px;margin-top:12px;border-radius:999px;overflow:hidden;
  background:linear-gradient(180deg,#7C97A6,#C6D8E2 40%,#EFF8FC);box-shadow:0 2px 4px rgba(0,50,72,.3) inset}
.fx-bv__bar i{display:block;width:61%;height:100%;border-radius:999px;
  background:linear-gradient(180deg,#B7FFE4,#35D6A0 58%,#139469);box-shadow:0 1px 0 rgba(255,255,255,.8) inset}
.fx-bv__eq{display:flex;align-items:flex-end;gap:3px;height:30px;margin-top:12px}
.fx-bv__eq i{flex:1;border-radius:2px 2px 0 0;background:linear-gradient(180deg,#8FE6FF,#1E8FB8);
  box-shadow:0 1px 0 rgba(255,255,255,.7) inset;animation:fx-bv-eq 1.4s ease-in-out infinite alternate}
.fx-bv__eq i:nth-child(1){height:34%}
.fx-bv__eq i:nth-child(2){height:58%;animation-delay:-.2s}
.fx-bv__eq i:nth-child(3){height:82%;animation-delay:-.4s}
.fx-bv__eq i:nth-child(4){height:46%;animation-delay:-.6s}
.fx-bv__eq i:nth-child(5){height:70%;animation-delay:-.8s}
.fx-bv__eq i:nth-child(6){height:38%;animation-delay:-1s}
.fx-bv__eq i:nth-child(7){height:64%;animation-delay:-1.2s}
.fx-bv__eq i:nth-child(8){height:88%;animation-delay:-.3s}
.fx-bv__eq i:nth-child(9){height:52%;animation-delay:-.5s}
.fx-bv__eq i:nth-child(10){height:30%;animation-delay:-.7s}
@keyframes fx-bv-eq{to{height:22%;opacity:.7}}
.fx-bv__swatch{display:flex;gap:6px;margin-top:12px}
.fx-bv__swatch i{flex:1;height:26px;border-radius:4px;box-shadow:0 1px 0 rgba(255,255,255,.85) inset,0 3px 8px rgba(6,70,96,.18)}
.fx-bv__swatch i:nth-child(1){background:linear-gradient(180deg,#CFF6FF,#00AEEF)}
.fx-bv__swatch i:nth-child(2){background:linear-gradient(180deg,#D8FFE9,#4CC98A)}
.fx-bv__swatch i:nth-child(3){background:linear-gradient(180deg,#FFF0C2,#F5C24B)}
.fx-bv__swatch i:nth-child(4){background:linear-gradient(180deg,#FFD9EA,#F2579B)}
.fx-bv__swatch i:nth-child(5){background:linear-gradient(180deg,#E4DDFF,#7C6BFF)}
.fx-bv__hint{position:absolute;left:0;right:0;bottom:-22px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:6px;letter-spacing:.05em;color:#3E7B90}
@container (max-width:430px){
  .fx-bv__tab{padding:6px 9px 7px;font-size:10px}
  .fx-bv__spec{grid-template-columns:1fr;gap:5px}
  .fx-bv__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[radial-gradient(74%_66%_at_50%_24%,#F1FBFF,#C0E2F2_58%,#8FC4D8_100%)] text-[#05313F] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(48deg,rgba(255,255,255,0.4)_0_1px,transparent_1px_9px)] [mask-image:linear-gradient(180deg,#000,transparent_78%)]" aria-hidden="true"></span>

  <div class="absolute left-1/2 top-1/2 w-[min(92%,470px)] -translate-x-1/2 -translate-y-1/2">
    <div class="relative z-[2] flex items-end gap-[3px] pl-1.5" role="tablist" aria-label="Bevel tabs" data-tabs>
      <button class="fx-bv__tab is-active relative cursor-pointer rounded-t-lg border border-b-0 border-[#7C9AA9] px-3.5 pb-2 pt-[7px] text-[11px] font-semibold tracking-[0.01em]" type="button" role="tab" id="fx-bv-tab-1" aria-selected="true" aria-controls="fx-bv-panel-1" tabindex="0" data-tab="0">System</button>
      <button class="fx-bv__tab relative cursor-pointer rounded-t-lg border border-b-0 border-[#7C9AA9] px-3.5 pb-2 pt-[7px] text-[11px] font-semibold tracking-[0.01em]" type="button" role="tab" id="fx-bv-tab-2" aria-selected="false" aria-controls="fx-bv-panel-2" tabindex="-1" data-tab="1">Audio</button>
      <button class="fx-bv__tab relative cursor-pointer rounded-t-lg border border-b-0 border-[#7C9AA9] px-3.5 pb-2 pt-[7px] text-[11px] font-semibold tracking-[0.01em]" type="button" role="tab" id="fx-bv-tab-3" aria-selected="false" aria-controls="fx-bv-panel-3" tabindex="-1" data-tab="2">Display</button>
      <span class="mb-0 h-0.5 flex-1 bg-[linear-gradient(90deg,#7C9AA9,rgba(124,154,169,0.2))]" aria-hidden="true"></span>
    </div>

    <div class="fx-bv__panel relative z-[1] rounded-[10px] border border-[#7C9AA9] p-[clamp(14px,3.4cqw,20px)]" role="tabpanel" id="fx-bv-panel-1" aria-labelledby="fx-bv-tab-1" data-panel="0">
      <dl class="fx-bv__spec m-0 grid grid-cols-2 gap-x-4 gap-y-[7px]">
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">OS</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">Aqua Glass 4.1</dd></div>
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">Kernel</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">2.6.14-aero</dd></div>
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">Uptime</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">04 d 11 h 22 m</dd></div>
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">RAM</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">512 MB · 61 %</dd></div>
      </dl>
      <div class="fx-bv__bar mt-3 h-[9px] overflow-hidden rounded-full" aria-hidden="true"><i class="block h-full w-[61%] rounded-full"></i></div>
    </div>

    <div class="fx-bv__panel relative z-[1] rounded-[10px] border border-[#7C9AA9] p-[clamp(14px,3.4cqw,20px)]" role="tabpanel" id="fx-bv-panel-2" aria-labelledby="fx-bv-tab-2" data-panel="1" hidden>
      <dl class="fx-bv__spec m-0 grid grid-cols-2 gap-x-4 gap-y-[7px]">
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">Device</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">SB Live! 5.1</dd></div>
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">Rate</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">44.1 kHz · 16 bit</dd></div>
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">Bus</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">PCI slot 3</dd></div>
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">Level</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">-6.0 dB</dd></div>
      </dl>
      <div class="fx-bv__eq mt-3 flex h-[30px] items-end gap-[3px]" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
    </div>

    <div class="fx-bv__panel relative z-[1] rounded-[10px] border border-[#7C9AA9] p-[clamp(14px,3.4cqw,20px)]" role="tabpanel" id="fx-bv-panel-3" aria-labelledby="fx-bv-tab-3" data-panel="2" hidden>
      <dl class="fx-bv__spec m-0 grid grid-cols-2 gap-x-4 gap-y-[7px]">
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">Mode</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">1024 × 768 · 32 bit</dd></div>
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">Refresh</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">85 Hz</dd></div>
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">Accel</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">On · 4×</dd></div>
        <div class="flex items-baseline gap-2 border-b border-dotted border-[rgba(6,70,96,0.22)] pb-[5px]"><dt class="w-[42px] shrink-0 font-[Silkscreen,ui-monospace,monospace] text-[6px] uppercase tracking-[0.05em] text-[#5C8698]">Gamma</dt><dd class="m-0 font-[Commit_Mono,ui-monospace,monospace] text-[9.5px] text-[#0B4A5E]">1.00</dd></div>
      </dl>
      <div class="fx-bv__swatch mt-3 flex gap-1.5" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>
    </div>

    <p class="absolute inset-x-0 -bottom-[22px] m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[6px] tracking-[0.05em] text-[#3E7B90]">CLICK A TAB · ARROWS WALK THE LIST · HOME / END JUMP</p>
  </div>
</div>
`;

const twCss = `
.fx-bv__tab{appearance:none;color:#22596B;background:linear-gradient(180deg,#E9F5FA_0%,#C9DDE8_54%,#B4CEDA_100%);box-shadow:1px_0_0_rgba(255,255,255,0.85)_inset,0_-1px_0_rgba(0,50,72,0.16)_inset,0_-3px_6px_rgba(6,70,96,0.12);transform:translateY(2px);transition:transform_0.18s,background_0.18s,color_0.18s}
.fx-bv__tab::before{content:"";position:absolute;left:0;top:0;bottom:0;width:2px;border-radius:8px_0_0_0;background:linear-gradient(180deg,rgba(255,255,255,0.95),rgba(255,255,255,0.1))}
.fx-bv__tab:hover{color:#05313F;background:linear-gradient(180deg,#F4FCFE,#D7E8F1_54%,#BFD8E3_100%)}
.fx-bv__tab:focus-visible{outline:2px solid #05313F;outline-offset:2px}
.fx-bv__tab.is-active{transform:none;color:#05313F;background:linear-gradient(180deg,#FFFFFF_0%,#F1FAFE_62%,#E2F1F9_100%);box-shadow:1px_0_0_#fff_inset,0_1px_0_#fff_inset,0_-4px_8px_rgba(6,70,96,0.12);z-index:3}
.fx-bv__tab.is-active::after{content:"";position:absolute;left:1px;right:1px;bottom:-1px;height:2px;background:#F6FCFF}
.fx-bv__panel{background:linear-gradient(168deg,#FFFFFF_0%,#EFFAFF_40%,#DCEFF8_100%);box-shadow:0_1px_0_#fff_inset,0_-1px_0_rgba(255,255,255,0.6)_inset,0_16px_30px_rgba(6,70,96,0.22)}
.fx-bv__panel[hidden]{display:none}
.fx-bv__bar{background:linear-gradient(180deg,#7C97A6,#C6D8E2_40%,#EFF8FC);box-shadow:0_2px_4px_rgba(0,50,72,0.3)_inset}
.fx-bv__bar i{background:linear-gradient(180deg,#B7FFE4,#35D6A0_58%,#139469);box-shadow:0_1px_0_rgba(255,255,255,0.8)_inset}
.fx-bv__eq i{flex:1;border-radius:2px_2px_0_0;background:linear-gradient(180deg,#8FE6FF,#1E8FB8);box-shadow:0_1px_0_rgba(255,255,255,0.7)_inset;animation:fx-bv-eq_1.4s_ease-in-out_infinite_alternate}
.fx-bv__eq i:nth-child(1){height:34%}
.fx-bv__eq i:nth-child(2){height:58%;animation-delay:-0.2s}
.fx-bv__eq i:nth-child(3){height:82%;animation-delay:-0.4s}
.fx-bv__eq i:nth-child(4){height:46%;animation-delay:-0.6s}
.fx-bv__eq i:nth-child(5){height:70%;animation-delay:-0.8s}
.fx-bv__eq i:nth-child(6){height:38%;animation-delay:-1s}
.fx-bv__eq i:nth-child(7){height:64%;animation-delay:-1.2s}
.fx-bv__eq i:nth-child(8){height:88%;animation-delay:-0.3s}
.fx-bv__eq i:nth-child(9){height:52%;animation-delay:-0.5s}
.fx-bv__eq i:nth-child(10){height:30%;animation-delay:-0.7s}
@keyframes fx-bv-eq{to{height:22%;opacity:0.7}}
.fx-bv__swatch i{flex:1;height:26px;border-radius:4px;box-shadow:0_1px_0_rgba(255,255,255,0.85)_inset,0_3px_8px_rgba(6,70,96,0.18)}
.fx-bv__swatch i:nth-child(1){background:linear-gradient(180deg,#CFF6FF,#00AEEF)}
.fx-bv__swatch i:nth-child(2){background:linear-gradient(180deg,#D8FFE9,#4CC98A)}
.fx-bv__swatch i:nth-child(3){background:linear-gradient(180deg,#FFF0C2,#F5C24B)}
.fx-bv__swatch i:nth-child(4){background:linear-gradient(180deg,#FFD9EA,#F2579B)}
.fx-bv__swatch i:nth-child(5){background:linear-gradient(180deg,#E4DDFF,#7C6BFF)}
@container (max-width:430px){
  .fx-bv__spec{grid-template-columns:1fr;gap:5px}
}
`;

function setup(root) {
  const tabs = Array.prototype.slice.call(root.querySelectorAll('[data-tab]'));
  const panels = Array.prototype.slice.call(root.querySelectorAll('[data-panel]'));
  let active = 0;

  function select(index, focus) {
    active = Math.max(0, Math.min(tabs.length - 1, index));
    tabs.forEach((tab, i) => {
      const on = i === active;
      tab.classList.toggle('is-active', on);
      tab.setAttribute('aria-selected', on ? 'true' : 'false');
      tab.tabIndex = on ? 0 : -1;
    });
    panels.forEach((panel, i) => {
      panel.hidden = i !== active;
    });
    if (focus) tabs[active].focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener('click', () => select(index, false));
    tab.addEventListener('keydown', (event) => {
      let next = active;
      if (event.key === 'ArrowRight') next = active + 1;
      else if (event.key === 'ArrowLeft') next = active - 1;
      else if (event.key === 'Home') next = 0;
      else if (event.key === 'End') next = tabs.length - 1;
      else return;
      event.preventDefault();
      select(next, true);
    });
  });

  select(0, false);
  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-bv',
  componentName: 'BevelTabBar'
});

export const mount = component.mount;
export const code = component.code;
export default component;
