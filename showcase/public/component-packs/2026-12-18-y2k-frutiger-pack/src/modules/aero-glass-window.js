import { define } from '../_kit.js';

/* 08 — Translucent aero glass window
   A real window: drag it by the title bar, close it to the tray, minimise the
   body, maximise to the stage, and flip the scanline film on and off. The
   glass is two blurred plates with a wet highlight, not a flat fill. */

export const meta = {
  slug: 'aero-glass-window',
  name: 'Translucent aero glass window',
  group: 'CD-ROM, Audio & Glass Frames',
  blurb: 'A real window: drag it by the title bar, close it to the tray, minimise the body, maximise to the stage, and flip the scanline film. The glass is two blurred plates, not a flat fill.',
  hint: 'drag the title bar · close · minimise · maximise'
};

const html = `
<div class="fx-aw" data-root>
  <span class="fx-aw__wall" aria-hidden="true"></span>
  <span class="fx-aw__glow" aria-hidden="true"></span>

  <div class="fx-aw__window" data-window>
    <header class="fx-aw__bar" data-bar>
      <span class="fx-aw__lights">
        <button class="fx-aw__light fx-aw__light--close" type="button" data-act="close" aria-label="Close window"><i></i></button>
        <button class="fx-aw__light fx-aw__light--min" type="button" data-act="min" aria-label="Minimise window"><i></i></button>
        <button class="fx-aw__light fx-aw__light--max" type="button" data-act="max" aria-label="Maximise window"><i></i></button>
      </span>
      <span class="fx-aw__title">Aqua Glass — My Computer</span>
      <button class="fx-aw__scan" type="button" data-scan aria-pressed="true" aria-label="Toggle scanlines">SCAN</button>
    </header>

    <div class="fx-aw__body" data-body>
      <div class="fx-aw__side">
        <span class="fx-aw__task is-on"><i></i>Local disk</span>
        <span class="fx-aw__task"><i></i>Minidisc</span>
        <span class="fx-aw__task"><i></i>Network</span>
      </div>
      <div class="fx-aw__files">
        <div class="fx-aw__file"><span class="fx-aw__ico fx-aw__ico--folder"></span><b>Media</b><i>1.2 GB</i></div>
        <div class="fx-aw__file"><span class="fx-aw__ico fx-aw__ico--disc"></span><b>Rips</b><i>742 MB</i></div>
        <div class="fx-aw__file"><span class="fx-aw__ico fx-aw__ico--doc"></span><b>readme.txt</b><i>4 KB</i></div>
        <div class="fx-aw__file"><span class="fx-aw__ico fx-aw__ico--drive"></span><b>D:</b><i>68 % full</i></div>
      </div>
    </div>

    <footer class="fx-aw__foot"><span data-foot>4 objects · 1.94 GB</span><span>68 %</span></footer>
  </div>

  <button class="fx-aw__restore" type="button" data-restore hidden><i></i>Restore window</button>

  <p class="fx-aw__hint" data-hint>DRAG THE TITLE BAR · RED CLOSES · YELLOW MINIMISES · GREEN MAXIMISES</p>
</div>
`;

const css = `
.fx-aw{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:linear-gradient(178deg,#8FD6F2 0%,#B8E8CF 52%,#7DB86A 100%);color:#05313F;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-aw,.fx-aw *,.fx-aw *::before,.fx-aw *::after{box-sizing:border-box}
.fx-aw__wall{position:absolute;inset:0;pointer-events:none;
  background:
    radial-gradient(60% 34% at 22% 12%,rgba(255,255,255,.92),transparent 70%),
    radial-gradient(52% 30% at 78% 18%,rgba(255,255,255,.75),transparent 72%),
    radial-gradient(80% 40% at 50% 100%,rgba(60,140,80,.55),transparent 76%),
    repeating-linear-gradient(168deg,rgba(255,255,255,.1) 0 2px,transparent 2px 16px)}
.fx-aw__glow{position:absolute;left:6%;right:6%;top:16%;bottom:10%;pointer-events:none;
  background:radial-gradient(60% 50% at 50% 40%,rgba(255,255,255,.5),transparent 72%);filter:blur(14px)}
.fx-aw__window{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);
  width:min(76%,392px);border-radius:11px;overflow:hidden;
  background:linear-gradient(168deg,rgba(255,255,255,.82),rgba(226,244,252,.62) 46%,rgba(198,228,242,.72));
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 1px 0 rgba(255,255,255,.95) inset,0 24px 48px rgba(8,50,40,.34),0 0 0 1px rgba(10,60,70,.18);
  backdrop-filter:blur(10px) saturate(1.15);
  transition:width .3s cubic-bezier(.16,1,.3,1),height .3s cubic-bezier(.16,1,.3,1),
    left .3s cubic-bezier(.16,1,.3,1),top .3s cubic-bezier(.16,1,.3,1),opacity .2s,transform .3s}
.fx-aw .fx-aw__window.is-drag{transition:none;cursor:grabbing}
.fx-aw .fx-aw__window.is-max{left:0;top:0;width:100%;height:100%;border-radius:0;transform:none}
.fx-aw__window.is-closed{opacity:0;transform:translate(-50%,-50%) scale(.9);pointer-events:none}
.fx-aw__bar{position:relative;display:flex;align-items:center;gap:8px;padding:7px 8px;cursor:grab;
  background:linear-gradient(180deg,rgba(255,255,255,.95),rgba(214,238,249,.85) 48%,rgba(186,220,236,.9) 52%,rgba(236,249,255,.9));
  border-bottom:1px solid rgba(10,70,90,.2);touch-action:none;
  box-shadow:0 1px 0 rgba(255,255,255,.95) inset}
.fx-aw__bar:active{cursor:grabbing}
.fx-aw__lights{display:flex;gap:5px;flex:none}
.fx-aw__light{appearance:none;width:11px;height:11px;padding:0;border:1px solid rgba(10,60,80,.35);border-radius:50%;
  cursor:pointer;display:grid;place-items:center;box-shadow:0 1px 0 rgba(255,255,255,.85) inset,0 1px 2px rgba(10,60,80,.24)}
.fx-aw__light--close{background:radial-gradient(circle at 34% 28%,#FFE6E6,#E8484D 68%)}
.fx-aw__light--min{background:radial-gradient(circle at 34% 28%,#FFF8DC,#E9C33C 68%)}
.fx-aw__light--max{background:radial-gradient(circle at 34% 28%,#E4FFE6,#4CC05A 68%)}
.fx-aw__light i{display:block;width:5px;height:1.4px;background:rgba(30,20,20,.62);border-radius:1px;opacity:0}
.fx-aw__light--close i{transform:rotate(45deg)}
.fx-aw__light--close i::after{content:"";display:block;width:5px;height:1.4px;background:inherit;transform:rotate(90deg)}
.fx-aw__lights:hover .fx-aw__light i{opacity:1}
.fx-aw__title{font-size:10.5px;font-weight:600;color:#0B4A5E;letter-spacing:.005em;
  white-space:nowrap;overflow:hidden;text-overflow:ellipsis;
  text-shadow:0 1px 0 rgba(255,255,255,.9)}
.fx-aw__scan{margin-left:auto;flex:none;appearance:none;cursor:pointer;padding:3px 6px 2px;border-radius:4px;
  border:1px solid rgba(10,70,90,.3);background:rgba(255,255,255,.7);color:#0B4A5E;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.06em;
  box-shadow:0 1px 0 rgba(255,255,255,.9) inset}
.fx-aw__scan[aria-pressed="true"]{background:linear-gradient(180deg,#CFF8FF,#5FD4F2);border-color:#3AA3C4}
.fx-aw__body{display:grid;grid-template-columns:78px minmax(0,1fr);gap:8px;padding:9px;
  max-height:200px;overflow:hidden;transition:max-height .3s cubic-bezier(.16,1,.3,1),padding .3s,opacity .24s}
.fx-aw__window.is-min .fx-aw__body{max-height:0;padding-top:0;padding-bottom:0;opacity:0}
.fx-aw__window.is-min .fx-aw__foot{display:none}
.fx-aw__side{display:grid;gap:4px;align-content:start;padding:5px;border-radius:6px;
  background:linear-gradient(180deg,rgba(255,255,255,.55),rgba(186,224,240,.45));
  border:1px solid rgba(255,255,255,.8)}
.fx-aw__task{display:flex;align-items:center;gap:4px;padding:4px 5px;border-radius:4px;
  font-size:8.5px;color:#2A6478;white-space:nowrap;overflow:hidden}
.fx-aw__task i{width:7px;height:7px;border-radius:2px;flex:none;
  background:linear-gradient(180deg,#FFF6C2,#E9C33C);box-shadow:0 1px 0 rgba(255,255,255,.8) inset}
.fx-aw__task.is-on{background:linear-gradient(180deg,#FFFFFF,#CDEBF8);color:#05313F;font-weight:600;
  box-shadow:0 1px 0 #fff inset,0 1px 2px rgba(10,60,80,.14)}
.fx-aw__files{display:grid;grid-template-columns:1fr 1fr;gap:5px;align-content:start}
.fx-aw__file{display:grid;grid-template-columns:18px minmax(0,1fr);grid-template-rows:auto auto;gap:0 5px;
  align-items:center;padding:5px 6px;border-radius:5px;border:1px solid rgba(255,255,255,.85);
  background:linear-gradient(168deg,rgba(255,255,255,.78),rgba(214,238,250,.6));
  box-shadow:0 1px 0 rgba(255,255,255,.9) inset}
.fx-aw__file b{font-size:8.5px;color:#0B4A5E;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx-aw__file i{grid-column:2;font-family:'Silkscreen',ui-monospace,monospace;font-style:normal;font-size:5.5px;color:#5C8698}
.fx-aw__ico{grid-row:1 / span 2;width:16px;height:16px;border-radius:3px;box-shadow:0 1px 0 rgba(255,255,255,.9) inset}
.fx-aw__ico--folder{background:linear-gradient(180deg,#FFF3B8,#E9C33C 60%,#C79C22)}
.fx-aw__ico--disc{background:conic-gradient(from 210deg,#CDEFFF,#FFC9E6 22%,#FFF4C0 40%,#C4FFD9 60%,#CFD8FF 78%,#CDEFFF);border-radius:50%}
.fx-aw__ico--doc{background:linear-gradient(180deg,#FFFFFF,#D7E6EE);border:1px solid #9FBCCB}
.fx-aw__ico--drive{background:linear-gradient(180deg,#C7D9E3,#7E97A6);border-radius:3px}
.fx-aw__foot{display:flex;justify-content:space-between;gap:8px;padding:5px 9px 6px;
  border-top:1px solid rgba(10,70,90,.16);background:linear-gradient(180deg,rgba(255,255,255,.6),rgba(198,228,242,.66));
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.04em;color:#3B7280}
.fx-aw.has-scan .fx-aw__window::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:3;
  background:repeating-linear-gradient(180deg,rgba(6,40,60,.16) 0 1px,rgba(255,255,255,0) 1px 3px);
  mix-blend-mode:multiply;opacity:.55}
.fx-aw__restore{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);appearance:none;cursor:pointer;
  display:inline-flex;align-items:center;gap:7px;padding:9px 14px 8px;border-radius:999px;
  border:1px solid #3AA3C4;background:linear-gradient(180deg,#FFFFFF,#CFEFFB 52%,#9FD8EE 56%,#EAF9FF);
  color:#0B4A5E;font-family:'Silkscreen',ui-monospace,monospace;font-size:7px;letter-spacing:.06em;
  box-shadow:0 1px 0 #fff inset,0 10px 22px rgba(8,50,40,.26)}
.fx-aw__restore i{width:8px;height:8px;border-radius:2px;background:linear-gradient(180deg,#FFF6C2,#E9C33C)}
.fx-aw__restore[hidden]{display:none}
.fx-aw__hint{position:absolute;left:0;right:0;bottom:4px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;color:rgba(6,52,44,.72)}
@container (max-width:460px){
  .fx-aw__window{width:min(88%,300px)}
  .fx-aw__body{grid-template-columns:64px minmax(0,1fr);gap:6px;padding:7px}
  .fx-aw__files{grid-template-columns:1fr}
  .fx-aw__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[linear-gradient(178deg,#8FD6F2_0%,#B8E8CF_52%,#7DB86A_100%)] text-[#05313F] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_34%_at_22%_12%,rgba(255,255,255,0.92),transparent_70%),radial-gradient(52%_30%_at_78%_18%,rgba(255,255,255,0.75),transparent_72%),radial-gradient(80%_40%_at_50%_100%,rgba(60,140,80,0.55),transparent_76%)]" aria-hidden="true"></span>

  <div class="fx-aw__window absolute left-1/2 top-1/2 w-[min(76%,392px)] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-[11px] border border-white/95" data-window>
    <header class="fx-aw__bar relative flex cursor-grab touch-none items-center gap-2 border-b border-[rgba(10,70,90,0.2)] px-2 py-[7px] active:cursor-grabbing" data-bar>
      <span class="flex shrink-0 gap-[5px]">
        <button class="fx-aw__light fx-aw__light--close grid size-[11px] cursor-pointer place-items-center rounded-full border border-[rgba(10,60,80,0.35)] p-0" type="button" data-act="close" aria-label="Close window"><i></i></button>
        <button class="fx-aw__light fx-aw__light--min grid size-[11px] cursor-pointer place-items-center rounded-full border border-[rgba(10,60,80,0.35)] p-0" type="button" data-act="min" aria-label="Minimise window"><i></i></button>
        <button class="fx-aw__light fx-aw__light--max grid size-[11px] cursor-pointer place-items-center rounded-full border border-[rgba(10,60,80,0.35)] p-0" type="button" data-act="max" aria-label="Maximise window"><i></i></button>
      </span>
      <span class="overflow-hidden text-ellipsis whitespace-nowrap text-[10.5px] font-semibold text-[#0B4A5E] [text-shadow:0_1px_0_rgba(255,255,255,0.9)]">Aqua Glass — My Computer</span>
      <button class="fx-aw__scan ml-auto shrink-0 cursor-pointer rounded-[4px] border border-[rgba(10,70,90,0.3)] bg-white/70 px-1.5 pb-[2px] pt-[3px] font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.06em] text-[#0B4A5E]" type="button" data-scan aria-pressed="true" aria-label="Toggle scanlines">SCAN</button>
    </header>

    <div class="fx-aw__body grid max-h-[200px] grid-cols-[78px_minmax(0,1fr)] gap-2 overflow-hidden p-[9px]" data-body>
      <div class="grid content-start gap-1 rounded-md border border-white/80 bg-[linear-gradient(180deg,rgba(255,255,255,0.55),rgba(186,224,240,0.45))] p-[5px]">
        <span class="fx-aw__task is-on flex items-center gap-1 overflow-hidden whitespace-nowrap rounded-[4px] px-[5px] py-1 text-[8.5px]"><i></i>Local disk</span>
        <span class="fx-aw__task flex items-center gap-1 overflow-hidden whitespace-nowrap rounded-[4px] px-[5px] py-1 text-[8.5px]"><i></i>Minidisc</span>
        <span class="fx-aw__task flex items-center gap-1 overflow-hidden whitespace-nowrap rounded-[4px] px-[5px] py-1 text-[8.5px]"><i></i>Network</span>
      </div>
      <div class="fx-aw__files grid grid-cols-2 content-start gap-[5px]">
        <div class="fx-aw__file grid grid-cols-[18px_minmax(0,1fr)] grid-rows-[auto_auto] items-center gap-x-[5px] rounded-[5px] border border-white/85 px-1.5 py-1"><span class="fx-aw__ico fx-aw__ico--folder row-span-2 size-4 rounded-[3px]"></span><b class="overflow-hidden text-ellipsis whitespace-nowrap text-[8.5px] font-semibold text-[#0B4A5E]">Media</b><i class="col-start-2 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] not-italic text-[#5C8698]">1.2 GB</i></div>
        <div class="fx-aw__file grid grid-cols-[18px_minmax(0,1fr)] grid-rows-[auto_auto] items-center gap-x-[5px] rounded-[5px] border border-white/85 px-1.5 py-1"><span class="fx-aw__ico fx-aw__ico--disc row-span-2 size-4 rounded-full"></span><b class="overflow-hidden text-ellipsis whitespace-nowrap text-[8.5px] font-semibold text-[#0B4A5E]">Rips</b><i class="col-start-2 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] not-italic text-[#5C8698]">742 MB</i></div>
        <div class="fx-aw__file grid grid-cols-[18px_minmax(0,1fr)] grid-rows-[auto_auto] items-center gap-x-[5px] rounded-[5px] border border-white/85 px-1.5 py-1"><span class="fx-aw__ico fx-aw__ico--doc row-span-2 size-4 rounded-[3px]"></span><b class="overflow-hidden text-ellipsis whitespace-nowrap text-[8.5px] font-semibold text-[#0B4A5E]">readme.txt</b><i class="col-start-2 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] not-italic text-[#5C8698]">4 KB</i></div>
        <div class="fx-aw__file grid grid-cols-[18px_minmax(0,1fr)] grid-rows-[auto_auto] items-center gap-x-[5px] rounded-[5px] border border-white/85 px-1.5 py-1"><span class="fx-aw__ico fx-aw__ico--drive row-span-2 size-4 rounded-[3px]"></span><b class="overflow-hidden text-ellipsis whitespace-nowrap text-[8.5px] font-semibold text-[#0B4A5E]">D:</b><i class="col-start-2 font-[Silkscreen,ui-monospace,monospace] text-[5.5px] not-italic text-[#5C8698]">68 % full</i></div>
      </div>
    </div>

    <footer class="flex justify-between gap-2 border-t border-[rgba(10,70,90,0.16)] bg-[linear-gradient(180deg,rgba(255,255,255,0.6),rgba(198,228,242,0.66))] px-[9px] pb-1.5 pt-[5px] font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.04em] text-[#3B7280]"><span data-foot>4 objects · 1.94 GB</span><span>68 %</span></footer>
  </div>

  <button class="fx-aw__restore absolute left-1/2 top-1/2 inline-flex -translate-x-1/2 -translate-y-1/2 cursor-pointer items-center gap-[7px] rounded-full border border-[#3AA3C4] px-3.5 pb-2 pt-[9px] font-[Silkscreen,ui-monospace,monospace] text-[7px] tracking-[0.06em] text-[#0B4A5E]" type="button" data-restore hidden><i class="size-2 rounded-[2px] bg-[linear-gradient(180deg,#FFF6C2,#E9C33C)]"></i>Restore window</button>

  <p class="absolute inset-x-0 bottom-1 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[rgba(6,52,44,0.72)]" data-hint>DRAG THE TITLE BAR · RED CLOSES · YELLOW MINIMISES · GREEN MAXIMISES</p>
</div>
`;

const twCss = `
.fx-aw__window{background:linear-gradient(168deg,rgba(255,255,255,0.82),rgba(226,244,252,0.62)_46%,rgba(198,228,242,0.72));box-shadow:0_1px_0_rgba(255,255,255,0.95)_inset,0_24px_48px_rgba(8,50,40,0.34),0_0_0_1px_rgba(10,60,70,0.18);backdrop-filter:blur(10px)_saturate(1.15);transition:width_0.3s_cubic-bezier(0.16,1,0.3,1),height_0.3s_cubic-bezier(0.16,1,0.3,1),left_0.3s_cubic-bezier(0.16,1,0.3,1),top_0.3s_cubic-bezier(0.16,1,0.3,1),opacity_0.2s,transform_0.3s}
.fx-aw__window.is-drag{transition:none;cursor:grabbing}
.fx-aw .fx-aw__window.is-max{left:0;top:0;width:100%;height:100%;border-radius:0;transform:none}
.fx-aw .fx-aw__window.is-closed{opacity:0;transform:translate(-50%,-50%)_scale(0.9);pointer-events:none}
.fx-aw__bar{background:linear-gradient(180deg,rgba(255,255,255,0.95),rgba(214,238,249,0.85)_48%,rgba(186,220,236,0.9)_52%,rgba(236,249,255,0.9));box-shadow:0_1px_0_rgba(255,255,255,0.95)_inset}
.fx-aw__light{appearance:none;box-shadow:0_1px_0_rgba(255,255,255,0.85)_inset,0_1px_2px_rgba(10,60,80,0.24)}
.fx-aw__light--close{background:radial-gradient(circle_at_34%_28%,#FFE6E6,#E8484D_68%)}
.fx-aw__light--min{background:radial-gradient(circle_at_34%_28%,#FFF8DC,#E9C33C_68%)}
.fx-aw__light--max{background:radial-gradient(circle_at_34%_28%,#E4FFE6,#4CC05A_68%)}
.fx-aw__light i{display:block;width:5px;height:1.4px;background:rgba(30,20,20,0.62);border-radius:1px;opacity:0}
.fx-aw__light--close i{transform:rotate(45deg)}
.fx-aw__light--close i::after{content:"";display:block;width:5px;height:1.4px;background:inherit;transform:rotate(90deg)}
.fx-aw__lights:hover .fx-aw__light i{opacity:1}
.fx-aw__scan{appearance:none;box-shadow:0_1px_0_rgba(255,255,255,0.9)_inset}
.fx-aw__scan[aria-pressed="true"]{background:linear-gradient(180deg,#CFF8FF,#5FD4F2);border-color:#3AA3C4}
.fx-aw__body{transition:max-height_0.3s_cubic-bezier(0.16,1,0.3,1),padding_0.3s,opacity_0.24s}
.fx-aw .fx-aw__window.is-min .fx-aw__body{max-height:0;padding-top:0;padding-bottom:0;opacity:0}
.fx-aw .fx-aw__window.is-min footer{display:none}
.fx-aw__task i{width:7px;height:7px;border-radius:2px;flex:none;background:linear-gradient(180deg,#FFF6C2,#E9C33C);box-shadow:0_1px_0_rgba(255,255,255,0.8)_inset}
.fx-aw__task{color:#2A6478}
.fx-aw__task.is-on{background:linear-gradient(180deg,#FFFFFF,#CDEBF8);color:#05313F;font-weight:600;box-shadow:0_1px_0_#fff_inset,0_1px_2px_rgba(10,60,80,0.14)}
.fx-aw__file{background:linear-gradient(168deg,rgba(255,255,255,0.78),rgba(214,238,250,0.6));box-shadow:0_1px_0_rgba(255,255,255,0.9)_inset}
.fx-aw__ico{box-shadow:0_1px_0_rgba(255,255,255,0.9)_inset}
.fx-aw__ico--folder{background:linear-gradient(180deg,#FFF3B8,#E9C33C_60%,#C79C22)}
.fx-aw__ico--disc{background:conic-gradient(from_210deg,#CDEFFF,#FFC9E6_22%,#FFF4C0_40%,#C4FFD9_60%,#CFD8FF_78%,#CDEFFF)}
.fx-aw__ico--doc{background:linear-gradient(180deg,#FFFFFF,#D7E6EE);border:1px_solid_#9FBCCB}
.fx-aw__ico--drive{background:linear-gradient(180deg,#C7D9E3,#7E97A6)}
.fx-aw.has-scan .fx-aw__window::after{content:"";position:absolute;inset:0;pointer-events:none;z-index:3;background:repeating-linear-gradient(180deg,rgba(6,40,60,0.16)_0_1px,rgba(255,255,255,0)_1px_3px);mix-blend-mode:multiply;opacity:0.55}
.fx-aw__restore{appearance:none;background:linear-gradient(180deg,#FFFFFF,#CFEFFB_52%,#9FD8EE_56%,#EAF9FF);box-shadow:0_1px_0_#fff_inset,0_10px_22px_rgba(8,50,40,0.26)}
.fx-aw__restore[hidden]{display:none}
@container (max-width:460px){
  .fx-aw__files{grid-template-columns:1fr}
}
`;

function setup(root) {
  const win = root.querySelector('[data-window]');
  const bar = root.querySelector('[data-bar]');
  const body = root.querySelector('[data-body]');
  const restore = root.querySelector('[data-restore]');
  const scan = root.querySelector('[data-scan]');
  const foot = root.querySelector('[data-foot]');
  const acts = Array.prototype.slice.call(root.querySelectorAll('[data-act]'));

  let closed = false;
  let minimized = false;
  let maximized = false;
  let dragging = false;
  let offX = 0;
  let offY = 0;

  root.classList.add('has-scan');

  function status() {
    foot.textContent = maximized ? '4 objects · maximised' : minimized ? '4 objects · minimised' : '4 objects · 1.94 GB';
  }

  function closeWin() {
    closed = true;
    win.classList.add('is-closed');
    restore.hidden = false;
    restore.focus();
  }

  function openWin() {
    closed = false;
    win.classList.remove('is-closed');
    restore.hidden = true;
    win.focus?.();
  }

  acts.forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.stopPropagation();
      const act = btn.dataset.act;
      if (act === 'close') { closeWin(); return; }
      if (act === 'min') {
        minimized = !minimized;
        win.classList.toggle('is-min', minimized);
        btn.setAttribute('aria-label', minimized ? 'Restore window body' : 'Minimise window');
        status();
        return;
      }
      if (act === 'max') {
        maximized = !maximized;
        win.classList.toggle('is-max', maximized);
        btn.setAttribute('aria-label', maximized ? 'Restore window size' : 'Maximise window');
        if (maximized) {
          win.style.left = '';
          win.style.top = '';
        }
        status();
      }
    });
  });

  restore.addEventListener('click', openWin);

  scan.addEventListener('click', () => {
    const on = scan.getAttribute('aria-pressed') === 'true';
    scan.setAttribute('aria-pressed', on ? 'false' : 'true');
    root.classList.toggle('has-scan', !on);
  });

  bar.addEventListener('pointerdown', (event) => {
    if (event.target.closest('[data-act]') || event.target.closest('[data-scan]')) return;
    if (maximized) return;
    const rect = win.getBoundingClientRect();
    const stage = root.getBoundingClientRect();
    dragging = true;
    offX = event.clientX - rect.left;
    offY = event.clientY - rect.top;
    win.classList.add('is-drag');
    win.classList.remove('is-max');
    win.style.width = rect.width + 'px';
    win.style.height = rect.height + 'px';
    win.style.left = (rect.left - stage.left) + 'px';
    win.style.top = (rect.top - stage.top) + 'px';
    win.style.transform = 'none';
    if (bar.setPointerCapture) {
      try { bar.setPointerCapture(event.pointerId); } catch (error) { /* synthetic */ }
    }
  });

  bar.addEventListener('pointermove', (event) => {
    if (!dragging) return;
    const stage = root.getBoundingClientRect();
    const w = win.offsetWidth;
    const h = win.offsetHeight;
    const x = Math.max(-w * 0.4, Math.min(stage.width - w * 0.6, event.clientX - stage.left - offX));
    const y = Math.max(0, Math.min(stage.height - 34, event.clientY - stage.top - offY));
    win.style.left = x + 'px';
    win.style.top = y + 'px';
  });

  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    win.classList.remove('is-drag');
  };
  bar.addEventListener('pointerup', endDrag);
  bar.addEventListener('pointercancel', endDrag);
  void body;

  status();
  return () => {};
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-aw',
  componentName: 'AeroGlassWindow'
});

export const mount = component.mount;
export const code = component.code;
export default component;
