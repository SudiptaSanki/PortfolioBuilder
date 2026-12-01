import { R, P, FSZ, EZ, DR, fill, fillHover, FX } from "../core/engine.js";

/* ============================================================
   DESIGN ENGINEERING: thirteen families cut from Charles Liu's
   thirty UI and motion rules (tools/design-skills/charles-liu-ui-rules.md).
   Each family is one rule made into a working piece, with the number
   the rule turns on kept visible in the note. Registered with FX so
   the 5,005 ids already on the shelf do not move; these run on their
   own 24-step ladder after the second design set.

   House curves:
     OUT  ease-out for anything entering (rule 10)
     ARC  the custom curve the rules ask for over the CSS defaults (13)
     MOVE ease-in-out for anything travelling across the screen (11)
   ============================================================ */

export const OUT = "cubic-bezier(.16,1,.3,1)";
export const ARC = "cubic-bezier(.645,.045,.355,1)";
export const MOVE = "cubic-bezier(.65,0,.35,1)";

/* ------------------------------------------------------------
   1 · Tactile press button · Buttons
   ------------------------------------------------------------ */
FX({
  cat: "Buttons", slug: "btn-tactile", name: "Tactile press button", seed: 401, count: 24,
  note: "The press is a 0.97 scale on :active. Hover only changes colour, because a control used all day should not animate under the pointer. (Charles Liu, rule 1)",
  html: (v) => `<div class="${v.c}-pair">
  <button class="${v.c}" type="button"><span>Publish changes</span></button>
  <button class="${v.c}-quiet" type="button">Review first</button>
</div>`,
  css: (v) => `.${v.c}-pair{display:flex;align-items:center;justify-content:center;gap:10px;flex-wrap:wrap;font-family:"Inter",system-ui,sans-serif}
.${v.c},.${v.c}-quiet{padding:${P(v)};border-radius:${R(v)};font-family:inherit;font-size:${FSZ(v)};font-weight:600;
  line-height:1;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;
  transition:transform 130ms ${ARC},background-color 130ms linear,border-color 130ms linear,color 130ms linear;
  will-change:transform}
.${v.c}{${fill(v)}}
.${v.c}-quiet{background:transparent;color:inherit;border:1px solid color-mix(in srgb,currentColor 22%,transparent);opacity:.72}
.${v.c}:active,.${v.c}-quiet:active{transform:scale(.97)}
.${v.c}-quiet:active{opacity:1}
@media (hover:hover) and (pointer:fine){
  .${v.c}:hover{${fillHover(v)}}
  .${v.c}-quiet:hover{opacity:1;border-color:color-mix(in srgb,currentColor 46%,transparent)}
}
@media (prefers-reduced-motion:reduce){
  .${v.c},.${v.c}-quiet{transition:background-color 0ms linear,border-color 0ms linear,color 0ms linear}
  .${v.c}:active,.${v.c}-quiet:active{transform:none}
}`,
  tw: (v) => `<div class="flex flex-wrap items-center justify-center gap-2.5">
  <button type="button" class="rounded-${v.sh === "pill" ? "full" : "xl"} bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.97]">Publish changes</button>
  <button type="button" class="rounded-${v.sh === "pill" ? "full" : "xl"} border border-black/20 bg-transparent px-5 py-2.5 text-sm font-semibold text-black/70 transition-transform duration-150 hover:text-black active:scale-[0.97]">Review first</button>
</div>`
});

/* ------------------------------------------------------------
   2 · Submit-lock button · Buttons
   ------------------------------------------------------------ */
FX({
  cat: "Buttons", slug: "btn-lock", name: "Submit-lock button", seed: 402, count: 24,
  note: "The button disables itself while the request runs and the label becomes the pending task, so a double click has nothing to send. (Charles Liu, rule 21)",
  html: (v) => `<div class="${v.c}">
  <button class="${v.c}-b" type="button">
    <span class="${v.c}-slot"><span class="${v.c}-idle">Save changes</span><span class="${v.c}-busy">Saving…</span><span class="${v.c}-done">Saved ✓</span></span>
  </button>
  <span class="${v.c}-state" aria-live="polite">Last saved at 14:32</span>
</div>`,
  css: (v) => `.${v.c}{display:inline-flex;flex-direction:column;align-items:flex-start;gap:8px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-b{position:relative;display:inline-flex;align-items:center;justify-content:center;min-width:150px;
  padding:${P(v)};border-radius:${R(v)};${fill(v)};font-family:inherit;font-size:${FSZ(v)};font-weight:600;line-height:1;
  cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent;
  transition:transform 130ms ${ARC},background-color 150ms linear,border-color 150ms linear,opacity 150ms linear}
.${v.c}-b:active:not(:disabled){transform:scale(.97)}
.${v.c}-b:disabled{cursor:progress;opacity:.72}
@media (hover:hover) and (pointer:fine){.${v.c}-b:hover:not(:disabled){${fillHover(v)}}}
.${v.c}-slot{display:grid;place-items:center}
.${v.c}-slot>span{grid-area:1/1;white-space:nowrap;transition:opacity 150ms ${OUT}}
.${v.c}-busy,.${v.c}-done{opacity:0}
.${v.c}-busy::before{content:"";display:inline-block;width:10px;height:10px;margin-right:7px;vertical-align:-1px;
  border:2px solid currentColor;border-right-color:transparent;border-radius:50%;animation:${v.c}-spin .62s linear infinite}
.${v.c}.is-busy .${v.c}-idle,.${v.c}.is-done .${v.c}-idle{opacity:0}
.${v.c}.is-busy .${v.c}-busy,.${v.c}.is-done .${v.c}-done{opacity:1}
.${v.c}-state{font-size:11px;line-height:1.3;opacity:.55;font-family:var(--mono,ui-monospace);letter-spacing:.01em}
@keyframes ${v.c}-spin{to{transform:rotate(360deg)}}
@media (prefers-reduced-motion:reduce){.${v.c}-busy::before{animation-duration:1.6s}.${v.c}-slot>span{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), btn = box.querySelector(".${v.c}-b"), state = box.querySelector(".${v.c}-state");
btn.addEventListener("click", function(){
  if (btn.disabled) return;
  btn.disabled = true;
  box.classList.remove("is-done");
  box.classList.add("is-busy");
  state.textContent = "Saving to the draft…";
  setTimeout(function(){
    box.classList.remove("is-busy");
    box.classList.add("is-done");
    state.textContent = "Saved. Version 24 is live.";
    setTimeout(function(){
      box.classList.remove("is-done");
      btn.disabled = false;
      state.textContent = "Last saved at 14:32";
    }, 1500);
  }, 1300);
});`,
  tw: (v) => `<div class="inline-flex flex-col items-start gap-2">
  <button type="button" class="min-w-[150px] rounded-${v.sh === "pill" ? "full" : "xl"} bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white transition-transform duration-150 active:scale-[0.97] disabled:cursor-progress disabled:opacity-70">Save changes</button>
  <span class="font-mono text-[11px] text-black/55">Last saved at 14:32</span>
</div>`
});

/* ------------------------------------------------------------
   3 · 44px hit-area icon button · Buttons
   ------------------------------------------------------------ */
FX({
  cat: "Buttons", slug: "btn-hit44", name: "44px hit-area icon button", seed: 403, count: 24,
  note: "The glyph stays 15 px. A ::before with inset:-10px pads the tap target out to 44 px, and the button's own box never grows. (Charles Liu, rule 22)",
  html: (v) => `<div class="${v.c}-wrap">
  <div class="${v.c}" role="group" aria-label="Row actions">
    <button class="${v.c}-b" type="button" aria-label="Copy link" title="Copy link">
      <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6.5A2.5 2.5 0 0 0 4 5.5v6A2.5 2.5 0 0 0 6.5 14"/></svg>
    </button>
    <button class="${v.c}-b" type="button" aria-label="Share" title="Share">
      <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="17.5" cy="6" r="2.8"/><circle cx="6.5" cy="12" r="2.8"/><circle cx="17.5" cy="18" r="2.8"/><path d="M9 10.8l6-3.4M9 13.2l6 3.4"/></svg>
    </button>
    <button class="${v.c}-b" type="button" aria-label="Archive" title="Archive">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 8h16M6 8v10.5A2.5 2.5 0 0 0 8.5 21h7a2.5 2.5 0 0 0 2.5-2.5V8M9 12h6"/></svg>
    </button>
  </div>
  <p class="${v.c}-cap"><b>15 px</b> glyph · <b>44 px</b> hit area</p>
</div>`,
  css: (v) => `.${v.c}-wrap{display:flex;flex-direction:column;align-items:center;gap:10px;font-family:"Inter",system-ui,sans-serif}
.${v.c}{display:flex;align-items:center;gap:2px;padding:3px;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:color-mix(in srgb,currentColor 4%,transparent)}
.${v.c}-b{position:relative;display:grid;place-items:center;width:24px;height:24px;padding:0;border:0;background:transparent;
  color:inherit;border-radius:6px;cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.${v.c}-b::before{content:"";position:absolute;inset:-10px;border-radius:10px;background:transparent;
  transition:background-color 130ms linear}
.${v.c}-b svg{position:relative;z-index:1;width:15px;height:15px;fill:none;stroke:currentColor;stroke-width:1.6;
  stroke-linecap:round;stroke-linejoin:round}
@media (hover:hover) and (pointer:fine){.${v.c}-b:hover::before{background:color-mix(in srgb,currentColor 11%,transparent)}}
.${v.c}-b:active::before{background:color-mix(in srgb,currentColor 18%,transparent)}
.${v.c}-b:focus-visible{outline:2px solid var(--accent);outline-offset:9px}
.${v.c}-cap{margin:0;font-family:var(--mono,ui-monospace);font-size:9.5px;letter-spacing:.06em;text-transform:uppercase;opacity:.5}
.${v.c}-cap b{font-weight:500;opacity:1;color:var(--accent)}`,
  tw: (v) => `<div class="flex flex-col items-center gap-2.5">
  <div class="flex items-center gap-0.5 rounded-${v.sh === "pill" ? "full" : "xl"} border border-black/15 bg-black/[0.03] p-0.5">
    <button type="button" aria-label="Copy link" class="relative grid size-6 place-items-center rounded-md before:absolute before:-inset-2.5 before:rounded-lg hover:before:bg-black/10">
      <svg viewBox="0 0 24 24" class="size-[15px] fill-none stroke-current stroke-[1.6]"><rect x="9" y="9" width="11" height="11" rx="2.5"/><path d="M15 5.5A2.5 2.5 0 0 0 12.5 3H6.5A2.5 2.5 0 0 0 4 5.5v6A2.5 2.5 0 0 0 6.5 14"/></svg>
    </button>
    <button type="button" aria-label="Share" class="relative grid size-6 place-items-center rounded-md before:absolute before:-inset-2.5 before:rounded-lg hover:before:bg-black/10">
      <svg viewBox="0 0 24 24" class="size-[15px] fill-none stroke-current stroke-[1.6]"><circle cx="17.5" cy="6" r="2.8"/><circle cx="6.5" cy="12" r="2.8"/><circle cx="17.5" cy="18" r="2.8"/><path d="M9 10.8l6-3.4M9 13.2l6 3.4"/></svg>
    </button>
  </div>
  <p class="font-mono text-[9.5px] uppercase tracking-wider text-black/50">15 px glyph · 44 px hit area</p>
</div>`
});

/* ------------------------------------------------------------
   4 · No-flicker child-lift row · Hover effects
   ------------------------------------------------------------ */
FX({
  cat: "Hover effects", slug: "row-lift", name: "No-flicker child-lift row", seed: 404, count: 24,
  note: "The row is the hit box and it never moves. The child inside shifts 3 px, so the pointer cannot slip off the target and flicker the state. (Charles Liu, rule 8)",
  html: (v) => `<div class="${v.c}">
  <p class="${v.c}-h">Shared with you</p>
  <ul class="${v.c}-list" role="list">
    <li class="${v.c}-row"><a class="${v.c}-in" href="#"><span class="${v.c}-ic" aria-hidden="true">◆</span><span class="${v.c}-txt"><b>Q4 roadmap</b><small>Edited 12 min ago</small></span><span class="${v.c}-go" aria-hidden="true">→</span></a></li>
    <li class="${v.c}-row"><a class="${v.c}-in" href="#"><span class="${v.c}-ic" aria-hidden="true">◆</span><span class="${v.c}-txt"><b>Brand audit</b><small>Edited yesterday</small></span><span class="${v.c}-go" aria-hidden="true">→</span></a></li>
    <li class="${v.c}-row"><a class="${v.c}-in" href="#"><span class="${v.c}-ic" aria-hidden="true">◆</span><span class="${v.c}-txt"><b>Pricing v3</b><small>Edited 3 days ago</small></span><span class="${v.c}-go" aria-hidden="true">→</span></a></li>
  </ul>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;padding:7px;border-radius:${R(v)};color:inherit;
  font-family:"Inter",system-ui,sans-serif;border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:color-mix(in srgb,currentColor 2.5%,transparent)}
.${v.c}-h{margin:2px 2px 8px;padding:0 5px;font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;opacity:.5}
.${v.c}-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column;gap:1px}
.${v.c}-row{position:relative}
.${v.c}-in{display:flex;align-items:center;gap:10px;padding:${v.sz === "lg" ? "11px 11px" : v.sz === "sm" ? "8px 9px" : "9px 10px"};
  border-radius:calc(${R(v)} * .68);text-decoration:none;color:inherit;
  transition:transform 180ms ${OUT},background-color 180ms linear;will-change:transform}
.${v.c}-ic{display:grid;place-items:center;width:22px;height:22px;border-radius:6px;flex:none;
  background:var(--accent-soft);color:var(--accent-dark);font-size:8px;line-height:1}
.${v.c}-txt{display:flex;flex-direction:column;gap:2px;min-width:0}
.${v.c}-txt b{font-size:12.5px;font-weight:600;letter-spacing:-.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-txt small{font-size:10.5px;opacity:.5;white-space:nowrap}
.${v.c}-go{margin-left:auto;font-size:12px;opacity:.3;transition:transform 180ms ${OUT},opacity 180ms linear}
@media (hover:hover) and (pointer:fine){
  .${v.c}-row:hover .${v.c}-in{background:color-mix(in srgb,currentColor 5%,transparent);transform:translateX(3px)}
  .${v.c}-row:hover .${v.c}-go{transform:translateX(3px);opacity:.75}
}
.${v.c}-in:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}
@media (prefers-reduced-motion:reduce){.${v.c}-in,.${v.c}-go{transition:none}}`,
  tw: (v) => `<div class="w-full max-w-[340px] rounded-${v.sh === "pill" ? "2xl" : "xl"} border border-black/15 bg-black/[0.02] p-2">
  <p class="mb-2 px-1 text-[9px] font-bold uppercase tracking-[0.16em] text-black/50">Shared with you</p>
  <ul class="flex list-none flex-col gap-px p-0">
    <li class="group"><a href="#" class="flex items-center gap-2.5 rounded-lg px-2.5 py-2 no-underline transition-transform duration-200 group-hover:translate-x-[3px] group-hover:bg-black/5">
      <span class="grid size-[22px] place-items-center rounded-md bg-[#e6ebfb] text-[8px] text-[#173f9e]">◆</span>
      <span class="flex min-w-0 flex-col gap-0.5"><b class="text-[12.5px] font-semibold">Q4 roadmap</b><small class="text-[10.5px] opacity-50">Edited 12 min ago</small></span>
      <span class="ml-auto text-xs opacity-30 transition group-hover:translate-x-[3px] group-hover:opacity-75">→</span>
    </a></li>
  </ul>
</div>`
});

/* ------------------------------------------------------------
   5 · Arc-path travel chip · Hover effects
   ------------------------------------------------------------ */
FX({
  cat: "Hover effects", slug: "chip-arc", name: "Arc-path travel chip", seed: 405, count: 24,
  note: "The chip travels on a curve, scaling to 1.3 with a deeper shadow at the top of the arc, then lands at rest. (Charles Liu, rules 17 and 18)",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-stage">
    <svg class="${v.c}-arc" viewBox="0 0 220 84" preserveAspectRatio="none" aria-hidden="true"><path d="M14 68 C 64 2, 156 2, 206 68"/></svg>
    <span class="${v.c}-pod ${v.c}-pod--a" aria-hidden="true"></span>
    <span class="${v.c}-pod ${v.c}-pod--b" aria-hidden="true"></span>
    <span class="${v.c}-chip"><b>3</b> fixes</span>
  </div>
  <p class="${v.c}-cap"><span>Staged</span><i aria-hidden="true"></i><span>Live</span></p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-stage{position:relative;height:92px}
.${v.c}-arc{position:absolute;left:0;right:0;top:6px;width:100%;height:82px;fill:none;
  stroke:color-mix(in srgb,currentColor 20%,transparent);stroke-width:1.2;stroke-dasharray:3 4;stroke-linecap:round}
.${v.c}-pod{position:absolute;bottom:13px;width:7px;height:7px;border-radius:50%;
  background:color-mix(in srgb,currentColor 30%,transparent)}
.${v.c}-pod--a{left:11px}
.${v.c}-pod--b{right:11px;background:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.${v.c}-chip{position:absolute;left:8px;bottom:2px;display:inline-flex;align-items:center;gap:3px;
  padding:3px 8px 4px;border-radius:999px;background:var(--accent);color:var(--accent-ink);
  font-size:9.5px;font-weight:700;letter-spacing:.01em;line-height:1;white-space:nowrap;
  box-shadow:0 3px 8px -6px var(--accent-glow);will-change:transform}
.${v.c}-chip b{font-family:var(--mono,ui-monospace);font-weight:500;font-size:9px}
@media (hover:hover) and (pointer:fine){.${v.c}:hover .${v.c}-chip{animation:${v.c}-arc 1000ms ${ARC} both}}
@keyframes ${v.c}-arc{
  0%{transform:translate(0,0) scale(.92);box-shadow:0 2px 6px -6px var(--accent-glow)}
  50%{transform:translate(104px,-44px) scale(1.3);box-shadow:0 16px 26px -9px var(--accent-glow)}
  100%{transform:translate(196px,0) scale(1);box-shadow:0 3px 8px -6px var(--accent-glow)}
}
.${v.c}-cap{display:flex;align-items:center;gap:8px;margin:10px 0 0;padding:0 8px;
  font-family:var(--mono,ui-monospace);font-size:9px;letter-spacing:.14em;text-transform:uppercase;opacity:.45}
.${v.c}-cap i{flex:1;height:1px;background:color-mix(in srgb,currentColor 22%,transparent)}
@media (prefers-reduced-motion:reduce){.${v.c}:hover .${v.c}-chip{animation:none}}`,
  tw: (v) => `<div class="w-full max-w-[300px]">
  <div class="relative h-[92px]">
    <svg viewBox="0 0 220 84" preserveAspectRatio="none" class="absolute inset-x-0 top-1.5 h-[82px] w-full fill-none stroke-black/25 [stroke-dasharray:3_4]"><path d="M14 68 C 64 2, 156 2, 206 68"/></svg>
    <span class="absolute bottom-[13px] left-[11px] size-[7px] rounded-full bg-black/30"></span>
    <span class="absolute bottom-[13px] right-[11px] size-[7px] rounded-full bg-[#1d4ed8] ring-4 ring-[#e6ebfb]"></span>
    <span class="group absolute bottom-0.5 left-2 inline-flex items-center gap-1 rounded-full bg-[#1d4ed8] px-2 py-1 text-[9.5px] font-bold text-white shadow-sm transition-transform duration-500 hover:-translate-y-11 hover:scale-[1.3]">3 fixes</span>
  </div>
  <p class="mt-2.5 flex items-center gap-2 px-2 font-mono text-[9px] uppercase tracking-[0.14em] text-black/45">Staged<i class="h-px flex-1 bg-black/20"></i>Live</p>
</div>`
});

/* ------------------------------------------------------------
   6 · Origin-aware popover · Tabs & popups
   ------------------------------------------------------------ */
FX({
  cat: "Tabs & popups", slug: "pop-origin", name: "Origin-aware popover", seed: 406, count: 24,
  note: "transform-origin sits on the trigger's centre edge, so the panel grows out of the control that opened it: scale 0.95 to 1 in 160 ms, ease-out. (Charles Liu, rule 4)",
  html: (v) => `<div class="${v.c} is-open">
  <button class="${v.c}-tr" type="button" aria-expanded="true" aria-controls="${v.c}-pop">Group by <b>Status</b> <span class="${v.c}-cv" aria-hidden="true">▾</span></button>
  <div class="${v.c}-pop" id="${v.c}-pop" role="group" aria-label="Group the list by">
    <p class="${v.c}-h">Group the list by</p>
    <label class="${v.c}-opt"><input type="radio" name="${v.c}-g" checked><span>Status</span><i aria-hidden="true">✓</i></label>
    <label class="${v.c}-opt"><input type="radio" name="${v.c}-g"><span>Owner</span><i aria-hidden="true">✓</i></label>
    <label class="${v.c}-opt"><input type="radio" name="${v.c}-g"><span>Due date</span><i aria-hidden="true">✓</i></label>
    <span class="${v.c}-origin" aria-hidden="true"></span>
  </div>
</div>`,
  css: (v) => `.${v.c}{position:relative;display:inline-flex;flex-direction:column;align-items:flex-start;
  font-family:"Inter",system-ui,sans-serif;--ox:50%;--oy:100%}
.${v.c}-tr{display:inline-flex;align-items:center;gap:6px;padding:${v.sz === "lg" ? "11px 15px" : v.sz === "sm" ? "7px 11px" : "9px 13px"};
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 20%,transparent);
  background:color-mix(in srgb,currentColor 3%,transparent);color:inherit;font-family:inherit;
  font-size:${FSZ(v)};font-weight:600;line-height:1;cursor:pointer;touch-action:manipulation}
.${v.c}-tr b{color:var(--accent);font-weight:700}
.${v.c}-cv{font-size:9px;opacity:.5;transition:transform 160ms ${OUT}}
.${v.c}.is-open .${v.c}-cv{transform:rotate(180deg)}
.${v.c}-pop{position:absolute;top:calc(100% + 9px);left:0;z-index:5;min-width:186px;padding:7px;
  border-radius:${R(v)};border:1px solid rgba(23,25,31,.12);background:#fffdf6;color:#17191f;
  box-shadow:0 22px 44px -26px rgba(10,12,16,.55),0 2px 6px -3px rgba(10,12,16,.14);
  transform-origin:var(--ox) var(--oy);transform:scale(.95) translateY(-2px);opacity:0;visibility:hidden;
  transition:opacity 160ms ${OUT},transform 160ms ${OUT},visibility 0s linear 160ms}
.${v.c}.is-open .${v.c}-pop{transform:none;opacity:1;visibility:visible;transition:opacity 160ms ${OUT},transform 160ms ${OUT}}
.${v.c}-h{margin:2px 6px 6px;font-size:8.5px;font-weight:700;letter-spacing:.15em;text-transform:uppercase;color:rgba(23,25,31,.42)}
.${v.c}-opt{position:relative;display:flex;align-items:center;gap:8px;padding:7px 8px;border-radius:7px;
  font-size:12px;font-weight:500;cursor:pointer;transition:background-color 110ms linear}
.${v.c}-opt input{position:absolute;opacity:0;width:1px;height:1px}
.${v.c}-opt span{flex:1}
.${v.c}-opt i{font-style:normal;font-size:10px;opacity:0;color:var(--accent)}
.${v.c}-opt:has(input:checked){background:color-mix(in srgb,var(--accent) 9%,transparent);font-weight:600}
.${v.c}-opt:has(input:checked) i{opacity:1}
@media (hover:hover) and (pointer:fine){.${v.c}-opt:hover{background:rgba(23,25,31,.06)}}
.${v.c}-opt:has(input:focus-visible){outline:2px solid var(--accent);outline-offset:-2px}
.${v.c}-origin{position:absolute;left:var(--ox);top:var(--oy);width:7px;height:7px;margin:-3.5px 0 0 -3.5px;
  border-radius:50%;border:1.5px solid var(--accent);background:#fffdf6;pointer-events:none}
.${v.c}:not(.is-open) .${v.c}-origin{opacity:0}
@media (prefers-reduced-motion:reduce){.${v.c}-pop,.${v.c}-pop *{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), tr = box.querySelector(".${v.c}-tr"), pop = box.querySelector(".${v.c}-pop");
function place(){
  var b = tr.getBoundingClientRect(), p = pop.getBoundingClientRect();
  if (!p.width) return;
  var ox = Math.min(Math.max(b.left + b.width / 2 - p.left, 10), p.width - 10);
  var oy = Math.min(Math.max(b.bottom - p.top, 0), p.height - 10);
  box.style.setProperty("--ox", ox + "px");
  box.style.setProperty("--oy", oy + "px");
}
function set(open){
  box.classList.toggle("is-open", open);
  tr.setAttribute("aria-expanded", String(open));
  if (open) requestAnimationFrame(place);
}
tr.addEventListener("click", function(e){ e.stopPropagation(); set(!box.classList.contains("is-open")); });
root.ownerDocument.addEventListener("click", function(e){ if (!box.contains(e.target)) set(false); });
requestAnimationFrame(place);`,
  tw: (v) => `<div class="relative inline-flex flex-col items-start">
  <button type="button" class="inline-flex items-center gap-1.5 rounded-${v.sh === "pill" ? "full" : "xl"} border border-black/20 bg-black/[0.03] px-3.5 py-2.5 text-[13px] font-semibold">Group by <b class="text-[#1d4ed8]">Status</b> <span class="text-[9px] opacity-50">▾</span></button>
  <div class="mt-2 min-w-[186px] origin-top-left rounded-xl border border-black/10 bg-[#fffdf6] p-2 shadow-xl">
    <p class="mb-1.5 px-1.5 text-[8.5px] font-bold uppercase tracking-[0.15em] text-black/40">Group the list by</p>
    <label class="flex items-center gap-2 rounded-md bg-[#1d4ed8]/10 px-2 py-1.5 text-xs font-semibold"><span class="flex-1">Status</span><i class="text-[10px] not-italic text-[#1d4ed8]">✓</i></label>
    <label class="flex items-center gap-2 rounded-md px-2 py-1.5 text-xs hover:bg-black/5"><span class="flex-1">Owner</span></label>
  </div>
</div>`
});

/* ------------------------------------------------------------
   7 · Instant-chain tooltip group · Tabs & popups
   ------------------------------------------------------------ */
FX({
  cat: "Tabs & popups", slug: "tip-chain", name: "Instant-chain tooltip group", seed: 407, count: 24,
  note: "The first tooltip waits 420 ms. Once one is open, moving to a sibling shows it with no delay and no animation. (Charles Liu, rule 3)",
  html: (v) => `<div class="${v.c}" role="group" aria-label="Formatting">
  <button class="${v.c}-b" type="button" aria-label="Bold"><b>B</b><span class="${v.c}-tip">Bold <kbd>⌘B</kbd></span></button>
  <button class="${v.c}-b is-open" type="button" aria-label="Italic"><i>I</i><span class="${v.c}-tip">Italic <kbd>⌘I</kbd></span></button>
  <button class="${v.c}-b" type="button" aria-label="Underline"><u>U</u><span class="${v.c}-tip">Underline <kbd>⌘U</kbd></span></button>
  <button class="${v.c}-b" type="button" aria-label="Strikethrough"><s>S</s><span class="${v.c}-tip">Strikethrough <kbd>⌘⇧S</kbd></span></button>
</div>`,
  css: (v) => `.${v.c}{display:inline-flex;align-items:center;gap:1px;padding:3px;border-radius:${R(v)};
  border:1px solid color-mix(in srgb,currentColor 14%,transparent);background:color-mix(in srgb,currentColor 4%,transparent);
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-b{position:relative;display:grid;place-items:center;width:30px;height:30px;padding:0;border:0;
  background:transparent;color:inherit;font-family:Georgia,serif;font-size:13px;border-radius:6px;
  cursor:pointer;touch-action:manipulation;-webkit-tap-highlight-color:transparent}
.${v.c}-b::before{content:"";position:absolute;inset:-7px;border-radius:9px}
.${v.c}-b:hover::before{background:color-mix(in srgb,currentColor 7%,transparent)}
.${v.c}-b.is-open{background:color-mix(in srgb,currentColor 9%,transparent)}
.${v.c}-b:focus-visible{outline:2px solid var(--accent);outline-offset:6px}
.${v.c}-tip{position:absolute;left:50%;bottom:calc(100% + 9px);z-index:6;display:inline-flex;align-items:center;gap:6px;
  padding:5px 8px;border-radius:6px;background:#17191f;color:#fffdf6;font-family:"Inter",system-ui,sans-serif;
  font-size:10.5px;font-weight:500;line-height:1;white-space:nowrap;
  transform:translate(-50%,2px);opacity:0;pointer-events:none;
  transition:opacity 130ms ${OUT},transform 130ms ${OUT}}
.${v.c}-tip::after{content:"";position:absolute;left:50%;top:100%;margin-left:-4px;
  border:4px solid transparent;border-top-color:#17191f}
.${v.c}-tip kbd{font-family:var(--mono,ui-monospace);font-size:9px;opacity:.55;background:none;border:0}
.${v.c}-b.is-open .${v.c}-tip{opacity:1;transform:translate(-50%,0)}
.${v.c}.is-chained .${v.c}-tip{transition:none}
@media (prefers-reduced-motion:reduce){.${v.c}-tip{transition:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), btns = box.querySelectorAll(".${v.c}-b"), shown = true, timer = null;
function show(btn){
  for (var i = 0; i < btns.length; i++) btns[i].classList.remove("is-open");
  if (btn) btn.classList.add("is-open");
}
btns.forEach(function(b){
  b.addEventListener("mouseenter", function(){
    clearTimeout(timer);
    if (shown){ box.classList.add("is-chained"); show(b); return; }
    timer = setTimeout(function(){ shown = true; show(b); }, 420);
  });
  b.addEventListener("focus", function(){ clearTimeout(timer); show(b); });
});
box.addEventListener("mouseleave", function(){
  clearTimeout(timer);
  shown = false;
  box.classList.remove("is-chained");
  show(null);
});`,
  tw: (v) => `<div class="group inline-flex items-center gap-0.5 rounded-${v.sh === "pill" ? "full" : "xl"} border border-black/15 bg-black/[0.03] p-0.5">
  <button type="button" aria-label="Bold" class="relative grid size-[30px] place-items-center rounded-md font-serif text-[13px] hover:bg-black/5">
    <span class="pointer-events-none absolute bottom-[calc(100%+9px)] left-1/2 -translate-x-1/2 translate-y-0.5 whitespace-nowrap rounded-md bg-[#17191f] px-2 py-1 text-[10.5px] font-medium text-[#fffdf6] opacity-0 transition group-hover:opacity-100">Bold <kbd class="font-mono text-[9px] opacity-55">⌘B</kbd></span>B
  </button>
  <button type="button" aria-label="Italic" class="relative grid size-[30px] place-items-center rounded-md bg-black/10 font-serif text-[13px]">I</button>
</div>`
});

/* ------------------------------------------------------------
   8 · Odometer rolling counter · Text Effects & Animations
   ------------------------------------------------------------ */
function odometerHtml(v) {
  const n = 12000 + ((v.i * 137) % 480);
  const s = String(n);
  const col = (i) => `<span class="${v.c}-col"><span class="${v.c}-reel" style="--d:${s[i]};--i:${i}">${
    "0123456789".split("").map((d) => `<i>${d}</i>`).join("")
  }</span></span>`;
  return `<div class="${v.c}" data-val="${n}">
  <span class="${v.c}-lbl">Checks served</span>
  <div class="${v.c}-num" aria-label="${n.toLocaleString("en-US")}">
    ${col(0)}${col(1)}<span class="${v.c}-comma" aria-hidden="true">,</span>${col(2)}${col(3)}${col(4)}
  </div>
  <span class="${v.c}-sub"><b>+12.4%</b> on last week</span>
</div>`;
}
FX({
  cat: "Text Effects & Animations", slug: "odometer", name: "Odometer rolling counter", seed: 408, count: 24,
  note: "Each digit is its own column that rolls to the next number, 40 ms apart. The value changes and the width stays put. (Charles Liu, rule 19)",
  html: odometerHtml,
  css: (v) => `.${v.c}{display:inline-flex;flex-direction:column;gap:6px;padding:${v.sz === "lg" ? "18px 20px" : v.sz === "sm" ? "10px 13px" : "13px 16px"};
  border-radius:${R(v)};color:inherit;font-family:"Inter",system-ui,sans-serif;
  border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:linear-gradient(160deg,color-mix(in srgb,var(--accent) 7%,transparent),transparent 70%)}
.${v.c}-lbl{font-size:9px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;opacity:.5}
.${v.c}-num{display:flex;align-items:flex-start;font-family:var(--mono,ui-monospace);
  font-size:${v.sz === "lg" ? "46px" : v.sz === "sm" ? "30px" : "38px"};font-weight:500;line-height:1;
  letter-spacing:-.03em;font-variant-numeric:tabular-nums;color:var(--accent-dark)}
.${v.c}-col{display:inline-block;height:1em;overflow:hidden;position:relative}
.${v.c}-reel{display:flex;flex-direction:column;transform:translateY(calc(var(--d) * -1em));
  transition:transform 620ms cubic-bezier(.34,1.14,.5,1);transition-delay:calc(var(--i) * 40ms);will-change:transform}
.${v.c}-reel i{display:grid;place-items:center;height:1em;line-height:1;font-style:normal}
.${v.c}-comma{align-self:flex-end;opacity:.35;padding:0 .01em}
.${v.c}-sub{font-size:10.5px;opacity:.55;letter-spacing:-.005em}
.${v.c}-sub b{font-family:var(--mono,ui-monospace);font-weight:500;color:var(--accent);opacity:1}
@media (prefers-reduced-motion:reduce){.${v.c}-reel{transition-duration:1ms}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), reels = box.querySelectorAll(".${v.c}-reel"), num = box.querySelector(".${v.c}-num");
var val = parseInt(box.getAttribute("data-val"), 10) || 12480;
function paint(n){
  var s = String(n);
  for (var i = 0; i < reels.length && i < s.length; i++) reels[i].style.setProperty("--d", s.charAt(i));
  num.setAttribute("aria-label", n.toLocaleString("en-US"));
}
function tick(){
  val += 1 + ((Math.random() * 7) | 0);
  if (val > 12999) val = 12000 + ((Math.random() * 40) | 0);
  paint(val);
  setTimeout(tick, 2600);
}
setTimeout(tick, 2400);`,
  tw: (v) => `<div class="inline-flex flex-col gap-1.5 rounded-${v.sh === "pill" ? "3xl" : "xl"} border border-black/15 bg-[linear-gradient(160deg,#e6ebfb,transparent_70%)] px-4 py-3">
  <span class="text-[9px] font-bold uppercase tracking-[0.16em] text-black/50">Checks served</span>
  <div class="flex items-start font-mono text-[38px] font-medium leading-none tracking-tight text-[#173f9e] tabular-nums">12,480</div>
  <span class="text-[10.5px] text-black/55"><b class="font-mono font-medium text-[#1d4ed8]">+12.4%</b> on last week</span>
</div>`
});

/* ------------------------------------------------------------
   9 · Blur-dissolve crossfade · Text Effects & Animations
   ------------------------------------------------------------ */
FX({
  cat: "Text Effects & Animations", slug: "blur-swap", name: "Blur-dissolve crossfade", seed: 409, count: 24,
  note: "The swap adds 2 px of blur at the midpoint. Both lines share one grid cell, so the slot is sized once and nothing reflows. (Charles Liu, rules 14 and 16)",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-dot" aria-hidden="true"></span>
  <span class="${v.c}-slot">
    <span class="${v.c}-w">Draft saved</span>
    <span class="${v.c}-w ${v.c}-w--b">Synced to 3 devices</span>
  </span>
  <span class="${v.c}-tail">just now</span>
</div>`,
  css: (v) => `.${v.c}{display:inline-flex;align-items:center;gap:9px;padding:${v.sz === "lg" ? "13px 17px" : v.sz === "sm" ? "8px 12px" : "10px 14px"};
  border-radius:${R(v)};color:inherit;font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};line-height:1.2;
  border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  background:color-mix(in srgb,currentColor 3%,transparent)}
.${v.c}-dot{flex:none;width:7px;height:7px;border-radius:50%;background:var(--accent);
  box-shadow:0 0 0 3px var(--accent-soft)}
.${v.c}-slot{display:inline-grid;font-weight:600;letter-spacing:-.012em}
.${v.c}-w{grid-area:1/1;filter:blur(2px);opacity:0;will-change:opacity,filter;
  animation:${v.c}-swap 5s ${ARC} infinite}
.${v.c}-w--b{animation-delay:2.5s}
.${v.c}-tail{margin-left:2px;font-size:.82em;font-weight:400;opacity:.42;white-space:nowrap}
@keyframes ${v.c}-swap{
  0%{opacity:0;filter:blur(2px)}
  7%{opacity:1;filter:blur(0)}
  43%{opacity:1;filter:blur(0)}
  50%{opacity:0;filter:blur(2px)}
  100%{opacity:0;filter:blur(2px)}
}
@media (prefers-reduced-motion:reduce){
  .${v.c}-w{animation:none}
  .${v.c}-w{opacity:1;filter:none}
  .${v.c}-w--b{display:none}
}`,
  tw: (v) => `<div class="inline-flex items-center gap-2 rounded-${v.sh === "pill" ? "full" : "xl"} border border-black/15 bg-black/[0.03] px-3.5 py-2.5 text-[13px]">
  <span class="size-[7px] rounded-full bg-[#1d4ed8] ring-4 ring-[#e6ebfb]"></span>
  <span class="font-semibold">Draft saved</span>
  <span class="text-[11px] text-black/40">just now</span>
</div>`
});

/* ------------------------------------------------------------
   10 · Staggered list entrance · Card effects
   ------------------------------------------------------------ */
FX({
  cat: "Card effects", slug: "list-stagger", name: "Staggered list entrance", seed: 410, count: 24, tall: true,
  note: "Rows arrive 70 ms apart from scale 0.95 and opacity 0 on an ease-out curve, so the list reads as a sequence. (Charles Liu, rule 15)",
  html: (v) => `<div class="${v.c}">
  <header class="${v.c}-h"><span>Invoices</span><span class="${v.c}-n">4 open</span></header>
  <div class="${v.c}-row" style="--i:0"><span class="${v.c}-k">INV-4021</span><span class="${v.c}-who">Northwind</span><b>$1,240</b></div>
  <div class="${v.c}-row" style="--i:1"><span class="${v.c}-k">INV-4022</span><span class="${v.c}-who">Halcyon Studio</span><b>$860</b></div>
  <div class="${v.c}-row" style="--i:2"><span class="${v.c}-k">INV-4023</span><span class="${v.c}-who">Field &amp; Co</span><b>$2,115</b></div>
  <div class="${v.c}-row" style="--i:3"><span class="${v.c}-k">INV-4024</span><span class="${v.c}-who">Marden Labs</span><b>$430</b></div>
  <footer class="${v.c}-f" style="--i:4"><span>Due in 12 days</span><b>$4,645</b></footer>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:380px;padding:${v.sz === "lg" ? "16px" : v.sz === "sm" ? "10px" : "13px"};
  border-radius:${R(v)};color:inherit;font-family:"Inter",system-ui,sans-serif;
  border:1px solid color-mix(in srgb,currentColor 13%,transparent);
  background:color-mix(in srgb,currentColor 2.5%,transparent)}
.${v.c}-h{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin:0 0 9px;padding:0 3px}
.${v.c}-h span:first-child{font-size:12.5px;font-weight:700;letter-spacing:-.02em}
.${v.c}-n{font-family:var(--mono,ui-monospace);font-size:9px;letter-spacing:.1em;text-transform:uppercase;opacity:.45}
.${v.c}-row{display:flex;align-items:center;gap:9px;padding:9px 9px;margin-bottom:1px;
  border-radius:calc(${R(v)} * .6);
  animation:${v.c}-in 300ms ${OUT} both;animation-delay:calc(var(--i) * 70ms);will-change:transform,opacity}
.${v.c}-row:nth-of-type(odd){background:color-mix(in srgb,currentColor 3.5%,transparent)}
.${v.c}-k{font-family:var(--mono,ui-monospace);font-size:9px;letter-spacing:.04em;opacity:.45;flex:none}
.${v.c}-who{font-size:12px;font-weight:500;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-row b{margin-left:auto;font-family:var(--mono,ui-monospace);font-size:11px;font-weight:500;font-variant-numeric:tabular-nums}
.${v.c}-f{display:flex;align-items:baseline;justify-content:space-between;margin-top:8px;padding:9px 9px 2px;
  border-top:1px solid color-mix(in srgb,currentColor 12%,transparent);
  animation:${v.c}-in 300ms ${OUT} both;animation-delay:calc(var(--i) * 70ms)}
.${v.c}-f span{font-size:9.5px;letter-spacing:.06em;text-transform:uppercase;opacity:.45}
.${v.c}-f b{font-family:var(--mono,ui-monospace);font-size:12px;font-weight:500;color:var(--accent-dark)}
@keyframes ${v.c}-in{from{opacity:0;transform:scale(.95)}to{opacity:1;transform:none}}
@media (hover:hover) and (pointer:fine){.${v.c}-row:hover{background:color-mix(in srgb,currentColor 6%,transparent)}}
@media (prefers-reduced-motion:reduce){.${v.c}-row,.${v.c}-f{animation-duration:1ms;animation-delay:0ms}}`,
  tw: (v) => `<div class="w-full max-w-[380px] rounded-${v.sh === "pill" ? "3xl" : "xl"} border border-black/15 bg-black/[0.02] p-3.5">
  <header class="mb-2 flex items-baseline justify-between px-1"><span class="text-[12.5px] font-bold">Invoices</span><span class="font-mono text-[9px] uppercase tracking-widest text-black/45">4 open</span></header>
  <div class="flex items-center gap-2 rounded-lg px-2 py-2 text-xs odd:bg-black/5"><span class="font-mono text-[9px] text-black/45">INV-4021</span><span class="font-medium">Northwind</span><b class="ml-auto font-mono text-[11px] font-medium">$1,240</b></div>
  <div class="flex items-center gap-2 rounded-lg px-2 py-2 text-xs odd:bg-black/5"><span class="font-mono text-[9px] text-black/45">INV-4022</span><span class="font-medium">Halcyon Studio</span><b class="ml-auto font-mono text-[11px] font-medium">$860</b></div>
  <footer class="mt-2 flex items-baseline justify-between border-t border-black/10 px-2 pt-2 text-[9.5px] uppercase tracking-wider text-black/45"><span>Due in 12 days</span><b class="font-mono text-xs font-medium normal-case text-[#173f9e]">$4,645</b></footer>
</div>`
});

/* ------------------------------------------------------------
   11 · Blur-validated form field · Forms
   ------------------------------------------------------------ */
FX({
  cat: "Forms", slug: "field-blur", name: "Blur-validated form field", seed: 411, count: 24, tall: true,
  note: "Validation waits for blur or submit. After an error appears, the field re-checks on every keystroke, and Enter submits the form. (Charles Liu, rules 25 and 27)",
  html: (v) => `<form class="${v.c}" novalidate>
  <label class="${v.c}-l" for="${v.c}-email">Work email</label>
  <div class="${v.c}-f">
    <input class="${v.c}-i" id="${v.c}-email" type="email" name="email" placeholder="you@studio.com" autocomplete="email" aria-describedby="${v.c}-msg">
    <span class="${v.c}-tick" aria-hidden="true">✓</span>
  </div>
  <p class="${v.c}-msg" id="${v.c}-msg" role="status">We send the receipt here, nothing else.</p>
  <button class="${v.c}-b" type="submit">Send the receipt</button>
</form>`,
  css: (v) => `.${v.c}{--err:#b42318;display:flex;flex-direction:column;gap:7px;width:100%;max-width:330px;
  font-family:"Inter",system-ui,sans-serif;color:inherit}
.${v.c}-l{font-size:10.5px;font-weight:600;letter-spacing:.02em;opacity:.72}
.${v.c}-f{position:relative;display:flex;align-items:center}
.${v.c}-i{flex:1;min-width:0;padding:${v.sz === "lg" ? "12px 14px" : v.sz === "sm" ? "8px 11px" : "10px 12px"};
  border-radius:${R(v)};border:1px solid color-mix(in srgb,currentColor 20%,transparent);
  background:#fffdf6;color:#17191f;font-family:inherit;font-size:${FSZ(v)};line-height:1.2;
  transition:border-color 140ms linear,box-shadow 140ms ${OUT}}
.${v.c}-i::placeholder{color:rgba(23,25,31,.34)}
.${v.c}-i:focus{outline:none;border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.${v.c}-tick{position:absolute;right:11px;font-size:11px;color:#0f766e;opacity:0;transform:scale(.8);
  transition:opacity 140ms ${OUT},transform 140ms ${OUT}}
.${v.c}.is-ok .${v.c}-tick{opacity:1;transform:none}
.${v.c}-msg{margin:0 2px;font-size:10.5px;line-height:1.4;opacity:.5;transition:color 120ms linear,opacity 120ms linear}
.${v.c}.is-err .${v.c}-i{border-color:var(--err);box-shadow:0 0 0 3px rgba(180,35,24,.1)}
.${v.c}.is-err .${v.c}-msg{color:var(--err);opacity:1}
.${v.c}.is-ok .${v.c}-msg{color:#0f766e;opacity:1}
.${v.c}-b{margin-top:3px;align-self:flex-start;padding:${P(v)};border-radius:${R(v)};${fill(v)};
  font-family:inherit;font-size:${FSZ(v)};font-weight:600;line-height:1;cursor:pointer;
  touch-action:manipulation;-webkit-tap-highlight-color:transparent;
  transition:transform 130ms ${ARC},background-color 140ms linear,border-color 140ms linear}
.${v.c}-b:active{transform:scale(.97)}
@media (hover:hover) and (pointer:fine){.${v.c}-b:hover{${fillHover(v)}}}
.${v.c}.is-sent .${v.c}-b{opacity:.6;cursor:default}
@media (prefers-reduced-motion:reduce){.${v.c}-b,.${v.c}-tick,.${v.c}-i{transition:none}}`,
  wire: (v) => `var form = root.querySelector(".${v.c}"), input = form.querySelector(".${v.c}-i"), msg = form.querySelector(".${v.c}-msg"), btn = form.querySelector(".${v.c}-b");
var base = msg.textContent;
function checks(){
  var ok = /^[^@\\s]+@[^@\\s]+\\.[^@\\s]{2,}$/.test(input.value.trim());
  form.classList.toggle("is-err", !ok);
  form.classList.toggle("is-ok", ok && input.value.trim().length > 0);
  msg.textContent = ok ? "That address works." : "That address is missing a domain.";
  return ok;
}
input.addEventListener("blur", function(){ checks(); });
input.addEventListener("input", function(){ if (form.classList.contains("is-err")) checks(); });
form.addEventListener("submit", function(e){
  e.preventDefault();
  if (form.classList.contains("is-sent")) return;
  if (!checks()) { input.focus(); return; }
  form.classList.add("is-sent");
  msg.textContent = "Receipt on the way to " + input.value.trim();
  btn.textContent = "Sent ✓";
  setTimeout(function(){
    form.classList.remove("is-sent","is-ok");
    btn.textContent = "Send the receipt";
    msg.textContent = base;
    input.value = "";
  }, 2200);
});`,
  tw: (v) => `<form class="flex w-full max-w-[330px] flex-col gap-2">
  <label class="text-[10.5px] font-semibold text-black/70">Work email</label>
  <input type="email" placeholder="you@studio.com" class="rounded-${v.sh === "pill" ? "full" : "lg"} border border-black/20 bg-[#fffdf6] px-3 py-2.5 text-[13.5px] outline-none focus:border-[#1d4ed8] focus:ring-[3px] focus:ring-[#e6ebfb]">
  <p class="text-[10.5px] text-black/50">We send the receipt here, nothing else.</p>
  <button type="submit" class="self-start rounded-${v.sh === "pill" ? "full" : "lg"} bg-[#1d4ed8] px-4 py-2.5 text-[13.5px] font-semibold text-white transition-transform duration-150 active:scale-[0.97]">Send the receipt</button>
</form>`
});

/* ------------------------------------------------------------
   12 · Hover-pausing smart toast · Interactive Tools
   ------------------------------------------------------------ */
FX({
  cat: "Interactive Tools", slug: "toast-pause", name: "Hover-pausing smart toast", seed: 412, count: 24,
  note: "The drain is a CSS animation, so hover and a hidden tab pause it where it stands and resume from there. (Charles Liu, rule 29)",
  html: (v) => `<div class="${v.c}" role="status">
  <span class="${v.c}-ic" aria-hidden="true">✓</span>
  <div class="${v.c}-txt"><b>Draft published</b><span>6 changes are live on the site.</span></div>
  <button class="${v.c}-x" type="button" aria-label="Dismiss">✕</button>
  <span class="${v.c}-track" aria-hidden="true"><i class="${v.c}-fill"></i></span>
</div>`,
  css: (v) => `.${v.c}{position:relative;display:flex;align-items:flex-start;gap:10px;width:100%;max-width:340px;overflow:hidden;
  padding:${v.sz === "lg" ? "13px 15px 17px" : v.sz === "sm" ? "9px 11px 13px" : "11px 13px 15px"};
  border-radius:${R(v)};font-family:"Inter",system-ui,sans-serif;color:inherit;
  border:1px solid color-mix(in srgb,currentColor 15%,transparent);
  background:color-mix(in srgb,currentColor 4%,transparent);
  box-shadow:0 16px 32px -26px rgba(10,12,16,.6);
  transition:opacity 220ms ${OUT},transform 220ms ${OUT}}
.${v.c}.is-out{opacity:0;transform:translateY(6px);pointer-events:none}
.${v.c}-ic{display:grid;place-items:center;flex:none;width:20px;height:20px;margin-top:1px;border-radius:50%;
  background:var(--accent-soft);color:var(--accent-dark);font-size:9.5px;font-weight:700}
.${v.c}-txt{display:flex;flex-direction:column;gap:2px;min-width:0}
.${v.c}-txt b{font-size:12.5px;font-weight:600;letter-spacing:-.012em}
.${v.c}-txt span{font-size:11px;line-height:1.4;opacity:.55}
.${v.c}-x{margin-left:auto;flex:none;position:relative;display:grid;place-items:center;width:20px;height:20px;
  border:0;border-radius:5px;background:transparent;color:inherit;font-size:10px;opacity:.45;
  cursor:pointer;touch-action:manipulation}
.${v.c}-x::before{content:"";position:absolute;inset:-12px}
.${v.c}-x:hover{opacity:.9;background:color-mix(in srgb,currentColor 8%,transparent)}
.${v.c}-track{position:absolute;left:0;right:0;bottom:0;height:3px;background:color-mix(in srgb,currentColor 12%,transparent)}
.${v.c}-fill{display:block;height:100%;width:100%;transform-origin:left center;background:var(--accent);
  animation:${v.c}-drain 9000ms linear forwards;will-change:transform}
@keyframes ${v.c}-drain{from{transform:scaleX(1)}to{transform:scaleX(0)}}
@media (prefers-reduced-motion:reduce){.${v.c}-fill{animation-duration:16000ms}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), fill = box.querySelector(".${v.c}-fill"), x = box.querySelector(".${v.c}-x");
function pause(){ fill.style.animationPlayState = "paused"; }
function resume(){ if (!box.classList.contains("is-out")) fill.style.animationPlayState = "running"; }
box.addEventListener("mouseenter", pause);
box.addEventListener("mouseleave", function(){ if (!document.hidden) resume(); });
box.addEventListener("focusin", pause);
box.addEventListener("focusout", resume);
document.addEventListener("visibilitychange", function(){
  if (document.hidden) pause(); else if (!box.matches(":hover")) resume();
});
function restart(){
  fill.style.animation = "none";
  void fill.offsetWidth;
  fill.style.animation = "";
  fill.style.animationPlayState = "running";
}
fill.addEventListener("animationend", function(){
  box.classList.add("is-out");
  setTimeout(function(){ box.classList.remove("is-out"); restart(); }, 700);
});
x.addEventListener("click", function(){
  box.classList.add("is-out");
  setTimeout(function(){ box.classList.remove("is-out"); restart(); }, 1400);
});`,
  tw: (v) => `<div class="relative w-full max-w-[340px] overflow-hidden rounded-${v.sh === "pill" ? "2xl" : "xl"} border border-black/15 bg-black/[0.04] px-3.5 pb-4 pt-3 shadow-sm">
  <div class="flex items-start gap-2.5">
    <span class="grid size-5 place-items-center rounded-full bg-[#e6ebfb] text-[9.5px] font-bold text-[#173f9e]">✓</span>
    <div class="flex flex-col gap-0.5"><b class="text-[12.5px] font-semibold">Draft published</b><span class="text-[11px] text-black/55">6 changes are live on the site.</span></div>
    <button type="button" aria-label="Dismiss" class="ml-auto grid size-5 place-items-center rounded text-[10px] text-black/45">✕</button>
  </div>
  <span class="absolute inset-x-0 bottom-0 h-[3px] bg-black/10"><i class="block h-full w-full origin-left bg-[#1d4ed8]"></i></span>
</div>`
});

/* ------------------------------------------------------------
   13 · Error-retry recovery card · Loaders & Spinners
   ------------------------------------------------------------ */
FX({
  cat: "Loaders & Spinners", slug: "retry-card", name: "Error-retry recovery card", seed: 413, count: 24, tall: true,
  note: "A failed request gets a sentence, a Retry button and a way out in the same card. The spinner only stays while there is something to retry. (Charles Liu, rule 28)",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head">
    <span class="${v.c}-ic" aria-hidden="true">!</span>
    <div class="${v.c}-ht"><b class="${v.c}-title">Couldn't load your invoices</b><span class="${v.c}-body">The request timed out after 10 s. Your data is untouched.</span></div>
  </div>
  <div class="${v.c}-rows" aria-hidden="true"><i></i><i></i><i></i></div>
  <div class="${v.c}-foot">
    <button class="${v.c}-b" type="button">Retry</button>
    <a class="${v.c}-a" href="#">Export instead</a>
  </div>
</div>`,
  css: (v) => `.${v.c}{--err:#b42318;width:100%;max-width:350px;display:flex;flex-direction:column;gap:11px;
  padding:${v.sz === "lg" ? "16px" : v.sz === "sm" ? "11px" : "14px"};
  border-radius:${R(v)};color:inherit;font-family:"Inter",system-ui,sans-serif;
  border:1px solid color-mix(in srgb,currentColor 14%,transparent);
  background:color-mix(in srgb,currentColor 2.5%,transparent)}
.${v.c}-head{display:flex;align-items:flex-start;gap:10px}
.${v.c}-ic{display:grid;place-items:center;flex:none;width:24px;height:24px;border-radius:50%;
  border:1.5px solid var(--err);color:var(--err);font-size:12px;font-weight:700;line-height:1}
.${v.c}-ht{display:flex;flex-direction:column;gap:3px;min-width:0}
.${v.c}-title{font-size:13px;font-weight:600;letter-spacing:-.015em}
.${v.c}-body{font-size:11px;line-height:1.45;opacity:.55}
.${v.c}-rows{display:flex;flex-direction:column;gap:5px;padding:2px 0 1px}
.${v.c}-rows i{display:block;height:6px;border-radius:3px;background:color-mix(in srgb,currentColor 9%,transparent);
  animation:${v.c}-wait 1600ms ease-in-out infinite}
.${v.c}-rows i:nth-child(1){width:82%}
.${v.c}-rows i:nth-child(2){width:64%;animation-delay:160ms}
.${v.c}-rows i:nth-child(3){width:73%;animation-delay:320ms}
.${v.c}-foot{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
.${v.c}-b{padding:${v.sz === "lg" ? "10px 16px" : v.sz === "sm" ? "6px 11px" : "8px 13px"};
  border-radius:${R(v)};${fill(v)};font-family:inherit;font-size:${FSZ(v)};font-weight:600;line-height:1;
  cursor:pointer;touch-action:manipulation;transition:transform 130ms ${ARC},background-color 140ms linear,opacity 140ms linear}
.${v.c}-b:active{transform:scale(.97)}
.${v.c}-b:disabled{cursor:progress;opacity:.68}
@media (hover:hover) and (pointer:fine){.${v.c}-b:hover:not(:disabled){${fillHover(v)}}}
.${v.c}-a{font-size:11px;font-weight:500;color:inherit;opacity:.55;text-decoration:none;
  border-bottom:1px solid color-mix(in srgb,currentColor 26%,transparent);padding-bottom:1px}
.${v.c}-a:hover{opacity:.9}
.${v.c}.is-busy .${v.c}-rows i{animation-duration:760ms}
.${v.c}.is-done .${v.c}-ic{border-color:#0f766e;color:#0f766e}
.${v.c}.is-done .${v.c}-rows{display:none}
.${v.c}.is-done .${v.c}-b{display:none}
.${v.c}.is-done .${v.c}-a{opacity:.45}
@keyframes ${v.c}-wait{0%,100%{opacity:.55}50%{opacity:1}}
@media (prefers-reduced-motion:reduce){.${v.c}-rows i{animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), btn = box.querySelector(".${v.c}-b"),
    title = box.querySelector(".${v.c}-title"), body = box.querySelector(".${v.c}-body"), ic = box.querySelector(".${v.c}-ic");
btn.addEventListener("click", function(){
  if (btn.disabled) return;
  btn.disabled = true;
  btn.textContent = "Retrying…";
  box.classList.add("is-busy");
  body.textContent = "Fetching the list again with a fresh request.";
  setTimeout(function(){
    box.classList.remove("is-busy");
    box.classList.add("is-done");
    ic.textContent = "✓";
    title.textContent = "6 invoices loaded";
    body.textContent = "You are up to date as of 14:32.";
    btn.textContent = "Retry";
    btn.disabled = false;
    setTimeout(function(){
      box.classList.remove("is-done");
      ic.textContent = "!";
      title.textContent = "Couldn't load your invoices";
      body.textContent = "The request timed out after 10 s. Your data is untouched.";
    }, 2600);
  }, 1100);
});`,
  tw: (v) => `<div class="flex w-full max-w-[350px] flex-col gap-3 rounded-${v.sh === "pill" ? "3xl" : "xl"} border border-black/15 bg-black/[0.02] p-3.5">
  <div class="flex items-start gap-2.5">
    <span class="grid size-6 place-items-center rounded-full border-[1.5px] border-[#b42318] text-xs font-bold text-[#b42318]">!</span>
    <div class="flex flex-col gap-0.5"><b class="text-[13px] font-semibold">Couldn't load your invoices</b><span class="text-[11px] text-black/55">The request timed out after 10 s. Your data is untouched.</span></div>
  </div>
  <div class="flex flex-col gap-1.5"><i class="block h-1.5 w-[82%] rounded bg-black/10"></i><i class="block h-1.5 w-[64%] rounded bg-black/10"></i><i class="block h-1.5 w-[73%] rounded bg-black/10"></i></div>
  <div class="flex flex-wrap items-center gap-2.5">
    <button type="button" class="rounded-${v.sh === "pill" ? "full" : "lg"} bg-[#1d4ed8] px-3.5 py-2 text-[13.5px] font-semibold text-white transition-transform duration-150 active:scale-[0.97]">Retry</button>
    <a href="#" class="border-b border-black/25 pb-px text-[11px] text-black/55 no-underline">Export instead</a>
  </div>
</div>`
});
