import { define } from '../_kit.js';

/* 19 — Floating dock / taskbar rail
   A chrome dock that magnifies: each icon's scale is a function of its
   distance from the pointer, not a fixed hover state, so neighbours lean in
   with it. Selecting an app marks it running and writes the status line. */

export const meta = {
  slug: 'floating-dock-rail',
  name: 'Floating dock rail',
  group: 'Navigation, Modals & Micro-UI',
  blurb: 'A chrome dock that magnifies by distance from the pointer, so neighbours lean in with the icon under it. Selecting an app marks it running and writes the status line.',
  hint: 'hover to magnify · click to launch'
};

const APPS = [
  { id: 'player', name: 'Aqua Player', glyph: 'play' },
  { id: 'disc', name: 'MiniDisc', glyph: 'disc' },
  { id: 'camera', name: 'Aqua Cam', glyph: 'cam' },
  { id: 'files', name: 'Files', glyph: 'folder' },
  { id: 'chat', name: 'Ping', glyph: 'chat' },
  { id: 'settings', name: 'Settings', glyph: 'gear' }
];

const GLYPHS = {
  play: '<path d="M5 4l10 6-10 6z" />',
  disc: '<circle cx="10" cy="10" r="7.2" /><circle cx="10" cy="10" r="2.4" />',
  cam: '<rect x="2.6" y="6" width="10.4" height="8.4" rx="1.6" /><path d="M13.4 9.4l4-2.2v5.6l-4-2.2z" />',
  folder: '<path d="M2.4 5.4h5l1.6 2h8.6v7.2H2.4z" />',
  chat: '<path d="M2.6 4.4h14.8v8.4H9.4L5 16.4v-3.6H2.6z" />',
  gear: '<path d="M10 6.6a3.4 3.4 0 1 0 0 6.8 3.4 3.4 0 0 0 0-6.8zm0-4.2l1 2.3 2.4-.8.5 2.5 2.4.6-1.2 2.2 1.6 1.9-2 1.5.6 2.5-2.5.2-.9 2.4-2-1.5-2.1 1.4-.9-2.4-2.5-.3.6-2.4-2-1.5 1.6-1.9L2.9 6.9l2.4-.7.4-2.4 2.4.8z" />'
};

const dockHtml = APPS.map((app) => `
      <button class="fx-dk__app" type="button" data-app="${app.id}" aria-pressed="${app.id === 'player' ? 'true' : 'false'}" aria-label="${app.name}">
        <span class="fx-dk__tip" aria-hidden="true">${app.name}</span>
        <span class="fx-dk__icon fx-dk__icon--${app.id}">
          <svg viewBox="0 0 20 20" aria-hidden="true">${GLYPHS[app.glyph]}</svg>
        </span>
        <span class="fx-dk__run" aria-hidden="true"></span>
      </button>`).join('');

const html = `
<div class="fx-dk" data-root>
  <span class="fx-dk__desk" aria-hidden="true"></span>
  <span class="fx-dk__bubbles" aria-hidden="true"><i></i><i></i><i></i><i></i></span>


  <div class="fx-dk__icons">
    <button class="fx-dk__shortcut" type="button" data-shortcut="My Computer">
      <span class="fx-dk__shortIcon fx-dk__shortIcon--pc">
        <svg viewBox="0 0 20 20" aria-hidden="true"><rect x="2.6" y="3.4" width="14.8" height="10" rx="1.4" /><rect x="7.4" y="15" width="5.2" height="1.8" rx="0.6" /></svg>
      </span>
      <span class="fx-dk__shortLabel">My Computer</span>
    </button>
    <button class="fx-dk__shortcut" type="button" data-shortcut="Minidisc 80">
      <span class="fx-dk__shortIcon fx-dk__shortIcon--md">
        <svg viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.2" /><circle cx="10" cy="10" r="2.2" /></svg>
      </span>
      <span class="fx-dk__shortLabel">Minidisc 80</span>
    </button>
  </div>

  <div class="fx-dk__status">
    <span class="fx-dk__kicker">AQUA DESKTOP · BUILD 04</span>
    <span class="fx-dk__now" data-now>NOW PLAYING · AQUA PLAYER</span>
  </div>

  <nav class="fx-dk__dock" aria-label="Dock" data-dock>${dockHtml}
    <span class="fx-dk__divider" aria-hidden="true"></span>
    <button class="fx-dk__trash" type="button" data-trash aria-label="Recycle bin">
      <span class="fx-dk__icon fx-dk__icon--trash">
        <svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6h12l-1.2 10H5.2z" /><path d="M7.4 6V3.6h5.2V6" /></svg>
      </span>
    </button>
  </nav>

  <p class="fx-dk__hint">HOVER TO MAGNIFY · CLICK TO LAUNCH · ARROWS WALK THE DOCK</p>
</div>
`;

const css = `
.fx-dk{position:relative;width:100%;height:100%;overflow:hidden;isolation:isolate;container-type:inline-size;
  background:linear-gradient(178deg,#8FD6F2 0%,#B7E8D2 46%,#4E9C6A 100%);color:#05313F;
  font-family:'Archivo','Segoe UI',system-ui,sans-serif}
.fx-dk,.fx-dk *,.fx-dk *::before,.fx-dk *::after{box-sizing:border-box}
.fx-dk__desk{position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(58% 34% at 24% 12%,rgba(255,255,255,.9),transparent 70%),
    radial-gradient(70% 40% at 50% 100%,rgba(30,110,60,.5),transparent 74%),
    repeating-linear-gradient(172deg,rgba(255,255,255,.08) 0 2px,transparent 2px 16px)}
.fx-dk__bubbles{position:absolute;inset:0;pointer-events:none;overflow:hidden}
.fx-dk__bubbles i{position:absolute;border-radius:50%;border:1px solid rgba(255,255,255,.8);
  background:radial-gradient(circle at 34% 28%,rgba(255,255,255,.9),rgba(255,255,255,.12) 56%,rgba(255,255,255,.04));
  animation:fx-dk-float 14s ease-in-out infinite}
.fx-dk__bubbles i:nth-child(1){left:12%;top:22%;width:34px;height:34px}
.fx-dk__bubbles i:nth-child(2){left:34%;top:44%;width:18px;height:18px;animation-delay:-4s}
.fx-dk__bubbles i:nth-child(3){left:70%;top:18%;width:26px;height:26px;animation-delay:-7s}
.fx-dk__bubbles i:nth-child(4){left:84%;top:52%;width:44px;height:44px;animation-delay:-10s}
@keyframes fx-dk-float{0%,100%{transform:translate3d(0,0,0)}50%{transform:translate3d(0,-14px,0)}}

.fx-dk__icons{position:absolute;left:14px;top:44px;display:grid;gap:10px;justify-items:center}
.fx-dk__shortcut{appearance:none;border:0;background:transparent;padding:0;cursor:pointer;display:grid;
  justify-items:center;gap:4px;width:62px}
.fx-dk__shortcut:focus-visible{outline:2px solid #05313F;outline-offset:4px;border-radius:6px}
.fx-dk__shortIcon{display:grid;place-items:center;width:38px;aspect-ratio:1;border-radius:7px;
  background:linear-gradient(168deg,rgba(255,255,255,.92),rgba(214,236,248,.72));
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 1px 0 #fff inset,0 4px 10px rgba(6,60,86,.24),0 0 0 1px rgba(6,70,96,.12)}
.fx-dk__shortIcon svg{width:62%;height:62%;fill:none;stroke:#0B4A5E;stroke-width:1.4;stroke-linejoin:round}
.fx-dk__shortIcon--pc{background:linear-gradient(168deg,#FFFFFF,#CFE3EE 44%,#8FA6B4 100%)}
.fx-dk__shortIcon--md{background:conic-gradient(from 200deg,#BFEFFF,#FFC6E6 20%,#FFF2BC 38%,#C3FFD6 56%,#CCD6FF 74%,#FFD0EC 88%,#BFEFFF)}
.fx-dk__shortLabel{font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.03em;
  color:#0B3F52;text-align:center;line-height:1.3;text-shadow:0 1px 0 rgba(255,255,255,.85)}
.fx-dk__shortcut:active .fx-dk__shortIcon{transform:scale(.96)}
.fx-dk__status{position:absolute;left:14px;right:14px;top:12px;display:flex;flex-direction:column;gap:3px}
.fx-dk__kicker{font-family:'Silkscreen',ui-monospace,monospace;font-size:6.5px;letter-spacing:.05em;
  color:#0B4A5E;text-shadow:0 1px 0 rgba(255,255,255,.85);text-transform:uppercase}
.fx-dk__now{font-family:'Silkscreen',ui-monospace,monospace;font-size:7px;letter-spacing:.05em;color:#05313F;
  text-shadow:0 1px 0 rgba(255,255,255,.9)}
.fx-dk__dock{position:absolute;left:50%;bottom:26px;transform:translateX(-50%);
  display:flex;align-items:flex-end;gap:4px;padding:6px 8px 7px;border-radius:14px;
  background:linear-gradient(180deg,rgba(255,255,255,.72),rgba(214,236,248,.5) 46%,rgba(180,214,232,.62));
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 1px 0 #fff inset,0 -1px 0 rgba(6,70,96,.16) inset,0 18px 34px rgba(6,50,40,.34);
  backdrop-filter:blur(10px) saturate(1.2)}
.fx-dk__app{position:relative;appearance:none;border:0;background:transparent;padding:0;cursor:pointer;
  display:grid;justify-items:center;transition:transform .18s cubic-bezier(.2,1.3,.4,1)}
.fx-dk__app:focus-visible{outline:2px solid #05313F;outline-offset:4px;border-radius:8px}
.fx-dk__icon{position:relative;display:grid;place-items:center;width:clamp(30px,7cqw,38px);aspect-ratio:1;
  border-radius:9px;transform-origin:50% 100%;
  background:linear-gradient(168deg,#FFFFFF,#DCEBF4 44%,#A9C4D4 100%);
  border:1px solid rgba(255,255,255,.95);
  box-shadow:0 1px 0 #fff inset,0 3px 7px rgba(6,60,86,.28),0 0 0 1px rgba(6,60,86,.12);
  transition:transform .16s cubic-bezier(.2,1.3,.4,1),box-shadow .16s}
.fx-dk__icon svg{width:60%;height:60%;fill:none;stroke:#0B4A5E;stroke-width:1.3;stroke-linejoin:round;
  stroke-linecap:round}
.fx-dk__icon--player{background:linear-gradient(168deg,#E6FBFF,#7EE0FA 44%,#1FA3CC 100%)}
.fx-dk__icon--disc{background:conic-gradient(from 200deg,#BFEFFF,#FFC6E6 20%,#FFF2BC 38%,#C3FFD6 56%,#CCD6FF 74%,#FFD0EC 88%,#BFEFFF)}
.fx-dk__icon--camera{background:linear-gradient(168deg,#EDE7FF,#B7A9F7 44%,#6C5AD6 100%)}
.fx-dk__icon--files{background:linear-gradient(168deg,#FFF8D6,#F3D26A 44%,#C79C22 100%)}
.fx-dk__icon--chat{background:linear-gradient(168deg,#FFE9F3,#FF9CC4 44%,#C42A72 100%)}
.fx-dk__icon--settings{background:linear-gradient(168deg,#FFFFFF,#D3E2EB 40%,#8FA6B4 100%)}
.fx-dk__icon--trash{background:linear-gradient(168deg,#F2F7FA,#C3D4DE 42%,#8CA4B2 100%)}
.fx-dk__app[aria-pressed="true"] .fx-dk__icon{box-shadow:0 1px 0 #fff inset,0 3px 7px rgba(6,60,86,.3),
  0 0 0 2px rgba(255,255,255,.9),0 0 14px rgba(120,225,255,.8)}
.fx-dk__run{position:absolute;bottom:-6px;width:4px;height:4px;border-radius:50%;background:rgba(6,60,86,.28);
  transition:background .2s,box-shadow .2s}
.fx-dk__app[aria-pressed="true"] .fx-dk__run{background:#0B4A5E;box-shadow:0 0 6px rgba(123,240,255,.9)}
.fx-dk__tip{position:absolute;bottom:calc(100% + 10px);left:50%;transform:translate(-50%,4px);
  padding:4px 7px 3px;border-radius:5px;white-space:nowrap;
  background:linear-gradient(180deg,#FDFEFF,#DCEBF4);border:1px solid rgba(6,70,96,.3);
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.04em;color:#0B4A5E;
  box-shadow:0 1px 0 #fff inset,0 4px 10px rgba(6,50,40,.24);
  opacity:0;pointer-events:none;transition:opacity .16s,transform .16s}
.fx-dk__app:hover .fx-dk__tip{opacity:1;transform:translate(-50%,0)}
.fx-dk__divider{width:1px;align-self:stretch;margin:2px 3px;
  background:linear-gradient(180deg,transparent,rgba(6,70,96,.28),transparent)}
.fx-dk__trash{appearance:none;border:0;background:transparent;padding:0;cursor:pointer;display:grid}
.fx-dk__trash .fx-dk__icon{width:clamp(26px,6cqw,32px)}
.fx-dk__trash:focus-visible{outline:2px solid #05313F;outline-offset:4px;border-radius:8px}
.fx-dk__hint{position:absolute;left:0;right:0;bottom:8px;margin:0;text-align:center;
  font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:.05em;
  color:rgba(4,44,36,.72);text-shadow:0 1px 0 rgba(255,255,255,.6)}
@container (max-width:430px){
  .fx-dk__dock{gap:3px;padding:5px 6px 6px;border-radius:12px}
  .fx-dk__icon{width:clamp(26px,9cqw,32px);border-radius:8px}
  .fx-dk__tip{display:none}
  .fx-dk__hint{display:none}
}
`;

const twHtml = `
<div class="relative h-full w-full overflow-hidden bg-[linear-gradient(178deg,#8FD6F2_0%,#B7E8D2_46%,#4E9C6A_100%)] text-[#05313F] [container-type:inline-size] [isolation:isolate]" data-root>
  <span class="pointer-events-none absolute inset-0 bg-[radial-gradient(58%_34%_at_24%_12%,rgba(255,255,255,0.9),transparent_70%),radial-gradient(70%_40%_at_50%_100%,rgba(30,110,60,0.5),transparent_74%),repeating-linear-gradient(172deg,rgba(255,255,255,0.08)_0_2px,transparent_2px_16px)]" aria-hidden="true"></span>


  <div class="absolute left-3.5 top-11 grid justify-items-center gap-2.5">
    <button class="grid w-[62px] cursor-pointer justify-items-center gap-1 border-0 bg-transparent p-0" type="button" data-shortcut="My Computer">
      <span class="grid aspect-square w-[38px] place-items-center rounded-[7px] border border-white/95 bg-[linear-gradient(168deg,#FFFFFF,#CFE3EE_44%,#8FA6B4_100%)] shadow-[0_1px_0_#fff_inset,0_4px_10px_rgba(6,60,86,0.24),0_0_0_1px_rgba(6,70,96,0.12)]">
        <svg class="size-[62%] fill-none stroke-[#0B4A5E] stroke-[1.4]" viewBox="0 0 20 20" aria-hidden="true"><rect x="2.6" y="3.4" width="14.8" height="10" rx="1.4" /><rect x="7.4" y="15" width="5.2" height="1.8" rx="0.6" /></svg>
      </span>
      <span class="text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] leading-[1.3] tracking-[0.03em] text-[#0B3F52] [text-shadow:0_1px_0_rgba(255,255,255,0.85)]">My Computer</span>
    </button>
    <button class="grid w-[62px] cursor-pointer justify-items-center gap-1 border-0 bg-transparent p-0" type="button" data-shortcut="Minidisc 80">
      <span class="grid aspect-square w-[38px] place-items-center rounded-[7px] border border-white/95 bg-[conic-gradient(from_200deg,#BFEFFF,#FFC6E6_20%,#FFF2BC_38%,#C3FFD6_56%,#CCD6FF_74%,#FFD0EC_88%,#BFEFFF)] shadow-[0_1px_0_#fff_inset,0_4px_10px_rgba(6,60,86,0.24),0_0_0_1px_rgba(6,70,96,0.12)]">
        <svg class="size-[62%] fill-none stroke-[#0B4A5E] stroke-[1.4]" viewBox="0 0 20 20" aria-hidden="true"><circle cx="10" cy="10" r="7.2" /><circle cx="10" cy="10" r="2.2" /></svg>
      </span>
      <span class="text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] leading-[1.3] tracking-[0.03em] text-[#0B3F52] [text-shadow:0_1px_0_rgba(255,255,255,0.85)]">Minidisc 80</span>
    </button>
  </div>

  <div class="absolute inset-x-3.5 top-3 flex flex-col gap-[3px]">
    <span class="font-[Silkscreen,ui-monospace,monospace] text-[6.5px] uppercase tracking-[0.05em] text-[#0B4A5E] [text-shadow:0_1px_0_rgba(255,255,255,0.85)]">AQUA DESKTOP · BUILD 04</span>
    <span class="font-[Silkscreen,ui-monospace,monospace] text-[7px] tracking-[0.05em] text-[#05313F] [text-shadow:0_1px_0_rgba(255,255,255,0.9)]" data-now>NOW PLAYING · AQUA PLAYER</span>
  </div>

  <nav class="fx-dk__dock absolute bottom-[26px] left-1/2 flex -translate-x-1/2 items-end gap-1 rounded-[14px] border border-white/95 px-2 pb-[7px] pt-1.5" aria-label="Dock" data-dock>${dockHtml}
    <span class="mx-[3px] w-px self-stretch bg-[linear-gradient(180deg,transparent,rgba(6,70,96,0.28),transparent)]" aria-hidden="true"></span>
    <button class="grid cursor-pointer border-0 bg-transparent p-0" type="button" data-trash aria-label="Recycle bin">
      <span class="fx-dk__icon fx-dk__icon--trash relative grid aspect-square w-[clamp(26px,6cqw,32px)] place-items-center rounded-[9px] border border-white/95">
        <svg class="size-[60%] fill-none stroke-[#0B4A5E] stroke-[1.3] [stroke-linejoin:round]" viewBox="0 0 20 20" aria-hidden="true"><path d="M4 6h12l-1.2 10H5.2z" /><path d="M7.4 6V3.6h5.2V6" /></svg>
      </span>
    </button>
  </nav>

  <p class="absolute inset-x-0 bottom-2 m-0 text-center font-[Silkscreen,ui-monospace,monospace] text-[5.5px] tracking-[0.05em] text-[rgba(4,44,36,0.72)] [text-shadow:0_1px_0_rgba(255,255,255,0.6)]">HOVER TO MAGNIFY · CLICK TO LAUNCH · ARROWS WALK THE DOCK</p>
</div>
`;

const twCss = `
.fx-dk__dock{background:linear-gradient(180deg,rgba(255,255,255,0.72),rgba(214,236,248,0.5)_46%,rgba(180,214,232,0.62));box-shadow:0_1px_0_#fff_inset,0_-1px_0_rgba(6,70,96,0.16)_inset,0_18px_34px_rgba(6,50,40,0.34);backdrop-filter:blur(10px)_saturate(1.2)}
.fx-dk__app{position:relative;appearance:none;border:0;background:transparent;padding:0;cursor:pointer;display:grid;justify-items:center;transition:transform_0.18s_cubic-bezier(0.2,1.3,0.4,1)}
.fx-dk__app:focus-visible{outline:2px_solid_#05313F;outline-offset:4px;border-radius:8px}
.fx-dk__icon{position:relative;display:grid;place-items:center;width:clamp(30px,7cqw,38px);aspect-ratio:1;border-radius:9px;transform-origin:50%_100%;background:linear-gradient(168deg,#FFFFFF,#DCEBF4_44%,#A9C4D4_100%);border:1px_solid_rgba(255,255,255,0.95);box-shadow:0_1px_0_#fff_inset,0_3px_7px_rgba(6,60,86,0.28),0_0_0_1px_rgba(6,60,86,0.12);transition:transform_0.16s_cubic-bezier(0.2,1.3,0.4,1),box-shadow_0.16s}
.fx-dk__icon svg{width:60%;height:60%;fill:none;stroke:#0B4A5E;stroke-width:1.3;stroke-linejoin:round;stroke-linecap:round}
.fx-dk__icon--player{background:linear-gradient(168deg,#E6FBFF,#7EE0FA_44%,#1FA3CC_100%)}
.fx-dk__icon--disc{background:conic-gradient(from_200deg,#BFEFFF,#FFC6E6_20%,#FFF2BC_38%,#C3FFD6_56%,#CCD6FF_74%,#FFD0EC_88%,#BFEFFF)}
.fx-dk__icon--camera{background:linear-gradient(168deg,#EDE7FF,#B7A9F7_44%,#6C5AD6_100%)}
.fx-dk__icon--files{background:linear-gradient(168deg,#FFF8D6,#F3D26A_44%,#C79C22_100%)}
.fx-dk__icon--chat{background:linear-gradient(168deg,#FFE9F3,#FF9CC4_44%,#C42A72_100%)}
.fx-dk__icon--settings{background:linear-gradient(168deg,#FFFFFF,#D3E2EB_40%,#8FA6B4_100%)}
.fx-dk__icon--trash{background:linear-gradient(168deg,#F2F7FA,#C3D4DE_42%,#8CA4B2_100%)}
.fx-dk__app[aria-pressed="true"] .fx-dk__icon{box-shadow:0_1px_0_#fff_inset,0_3px_7px_rgba(6,60,86,0.3),0_0_0_2px_rgba(255,255,255,0.9),0_0_14px_rgba(120,225,255,0.8)}
.fx-dk__run{position:absolute;bottom:-6px;width:4px;height:4px;border-radius:50%;background:rgba(6,60,86,0.28);transition:background_0.2s,box-shadow_0.2s}
.fx-dk__app[aria-pressed="true"] .fx-dk__run{background:#0B4A5E;box-shadow:0_0_6px_rgba(123,240,255,0.9)}
.fx-dk__tip{position:absolute;bottom:calc(100%_+_10px);left:50%;transform:translate(-50%,4px);padding:4px_7px_3px;border-radius:5px;white-space:nowrap;background:linear-gradient(180deg,#FDFEFF,#DCEBF4);border:1px_solid_rgba(6,70,96,0.3);font-family:'Silkscreen',ui-monospace,monospace;font-size:5.5px;letter-spacing:0.04em;color:#0B4A5E;box-shadow:0_1px_0_#fff_inset,0_4px_10px_rgba(6,50,40,0.24);opacity:0;pointer-events:none;transition:opacity_0.16s,transform_0.16s}
.fx-dk__app:hover .fx-dk__tip{opacity:1;transform:translate(-50%,0)}
@container (max-width:430px){
  .fx-dk__tip{display:none}
  .fx-dk__icon{width:clamp(26px,9cqw,32px)}
}
`;

function setup(root) {
  const dock = root.querySelector('[data-dock]');
  const apps = Array.prototype.slice.call(root.querySelectorAll('[data-app]'));
  const now = root.querySelector('[data-now]');
  const trash = root.querySelector('[data-trash]');
  const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  let active = 'player';
  let hovering = false;
  let mx = 0;
  let raf = 0;

  function paint() {
    raf = 0;
    apps.forEach((app) => {
      const icon = app.querySelector('.fx-dk__icon');
      let scale = 1;
      if (hovering && !reduce) {
        const rect = icon.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const distance = Math.abs(mx - cx);
        const reach = rect.width * 2.4;
        scale = 1 + Math.max(0, 1 - distance / reach) * 0.55;
      }
      icon.style.transform = 'scale(' + scale.toFixed(3) + ') translateY(' + (-(scale - 1) * 8).toFixed(2) + 'px)';
    });
  }

  dock.addEventListener('pointermove', (event) => {
    hovering = true;
    mx = event.clientX;
    if (!raf) raf = window.requestAnimationFrame(paint);
  });

  dock.addEventListener('pointerleave', () => {
    hovering = false;
    if (!raf) raf = window.requestAnimationFrame(paint);
  });

  apps.forEach((app) => {
    app.addEventListener('click', () => {
      active = app.dataset.app;
      apps.forEach((other) => {
        other.setAttribute('aria-pressed', other.dataset.app === active ? 'true' : 'false');
      });
      const label = app.getAttribute('aria-label');
      now.textContent = 'RUNNING · ' + label.toUpperCase();
    });
  });


  const shortcuts = Array.prototype.slice.call(root.querySelectorAll('[data-shortcut]'));
  shortcuts.forEach((btn) => {
    btn.addEventListener('click', () => {
      now.textContent = 'OPEN · ' + btn.dataset.shortcut.toUpperCase();
    });
  });

  trash.addEventListener('click', () => {
    now.textContent = 'RECYCLE BIN · 12 ITEMS';
  });

  dock.addEventListener('keydown', (event) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft') return;
    const list = apps.concat([trash]);
    const index = list.indexOf(document.activeElement);
    if (index < 0) return;
    event.preventDefault();
    const next = (index + (event.key === 'ArrowRight' ? 1 : -1) + list.length) % list.length;
    list[next].focus();
  });

  paint();
  return () => {
    window.cancelAnimationFrame(raf);
  };
}

export const component = define({
  meta, html, css, twHtml, twCss, setup,
  rootClass: 'fx-dk',
  componentName: 'FloatingDockRail'
});

export const mount = component.mount;
export const code = component.code;
export default component;
