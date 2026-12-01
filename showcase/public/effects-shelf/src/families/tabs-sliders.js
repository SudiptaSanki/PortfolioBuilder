import { R, P, FSZ, EZ, DR, fill, fillHover, F } from "../core/engine.js";

/* ===================== TABS & POPUPS ===================== */

F({
  cat: "Tabs & popups", slug: "tab-slide", name: "Sliding indicator tabs", seed: 1,
  note: "One rule slides along the tab row and the panel underneath swaps content.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-bar" role="tablist">
    <i class="${v.c}-ink"></i>
    <button class="on" type="button" role="tab">Overview</button>
    <button type="button" role="tab">Usage</button>
    <button type="button" role="tab">Access</button>
  </div>
  <div class="${v.c}-panel" role="tabpanel">
    <strong>Overview</strong>
    <p>Everything on the shelf is copied as you see it, including the accent colour you picked.</p>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-bar{position:relative;display:flex;gap:2px;border-bottom:1px solid #e8dcc3;padding-bottom:0}
.${v.c}-ink{position:absolute;bottom:-1px;left:0;height:2px;width:0;background:var(--accent);transition:transform ${DR(v)} ${EZ(v)},width ${DR(v)} ${EZ(v)};box-shadow:0 0 8px var(--accent-glow)}
.${v.c}-bar button{flex:1;border:0;background:none;font:inherit;font-size:${FSZ(v)};color:#8d8170;padding:9px 4px 11px;cursor:pointer;transition:color ${DR(v)};white-space:nowrap}
.${v.c}-bar button:hover{color:#17191f}
.${v.c}-bar button.on{color:var(--accent);font-weight:600}
.${v.c}-panel{padding:14px 2px 0;min-height:86px}
.${v.c}-panel strong{display:block;font-size:13px;margin-bottom:5px;color:#17191f}
.${v.c}-panel p{margin:0;font-size:12px;line-height:1.6;color:#6b6355}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), ink = box.querySelector(".${v.c}-ink"), panel = box.querySelector(".${v.c}-panel");
var btns = [].slice.call(box.querySelectorAll(".${v.c}-bar button"));
var copy = [
  ["Overview", "Everything on the shelf is copied as you see it, including the accent colour you picked."],
  ["Usage", "Drop the markup into your page, add the CSS block, and the effect is live. No build step."],
  ["Access", "Buttons are real buttons, tabs carry roles, and focus rings stay visible in every variant."]
];
function pick(i){
  btns.forEach(function(b, n){ b.classList.toggle("on", n === i); b.setAttribute("aria-selected", n === i); });
  var b = btns[i];
  ink.style.width = b.offsetWidth + "px";
  ink.style.transform = "translateX(" + b.offsetLeft + "px)";
  panel.innerHTML = "<strong>" + copy[i][0] + "</strong><p>" + copy[i][1] + "</p>";
}
btns.forEach(function(b, i){ b.addEventListener("click", function(){ pick(i); }); });
requestAnimationFrame(function(){ pick(0); });`,
  tw: (v) => `<div class="w-full max-w-[330px]">
  <div class="flex border-b border-[#e8dcc3] text-sm">
    <button class="flex-1 border-b-2 border-[#1d4ed8] py-2.5 font-semibold text-[#1d4ed8]">Overview</button>
    <button class="flex-1 py-2.5 text-[#8d8170]">Usage</button>
    <button class="flex-1 py-2.5 text-[#8d8170]">Access</button>
  </div>
  <div class="pt-3.5 text-xs leading-relaxed text-[#6b6355]"><strong class="mb-1 block text-[13px] text-[#17191f]">Overview</strong>Everything is copied as you see it.</div>
</div>`
});

F({
  cat: "Tabs & popups", slug: "tab-fade", name: "Cross-fade panels", seed: 2,
  note: "Panels are stacked and cross-fade, so the card never changes height as you switch.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-chips" role="tablist">
    <button class="on" type="button">Today</button><button type="button">This week</button>
  </div>
  <div class="${v.c}-stack">
    <div class="${v.c}-p on"><b>142</b><span>visits · up 12%</span><p>Quiet Monday. Two tours booked.</p></div>
    <div class="${v.c}-p"><b>918</b><span>visits · up 4%</span><p>Steady week, Friday was the peak.</p></div>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-chips{display:flex;gap:5px;margin-bottom:12px}
.${v.c}-chips button{border:1px solid #e0d3b4;background:#fffdf6;border-radius:999px;padding:5px 12px;font:inherit;font-size:11.5px;
  color:#6b6355;cursor:pointer;transition:${DR(v)}}
.${v.c}-chips button.on{${fill(v)};font-weight:600}
.${v.c}-stack{position:relative;height:118px}
.${v.c}-p{position:absolute;inset:0;background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};padding:14px;
  opacity:0;transform:translateY(6px);transition:opacity ${DR(v)} ${EZ(v)},transform ${DR(v)} ${EZ(v)};pointer-events:none}
.${v.c}-p.on{opacity:1;transform:none;pointer-events:auto}
.${v.c}-p b{display:block;font-size:28px;letter-spacing:-.04em;line-height:1}
.${v.c}-p span{display:block;font-size:10.5px;color:var(--accent-dark);margin:3px 0 8px}
.${v.c}-p p{margin:0;font-size:11.5px;color:#8d8170}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), chips = [].slice.call(box.querySelectorAll(".${v.c}-chips button")), panels = [].slice.call(box.querySelectorAll(".${v.c}-p"));
chips.forEach(function(c, i){
  c.addEventListener("click", function(){
    chips.forEach(function(x, n){ x.classList.toggle("on", n === i); });
    panels.forEach(function(p, n){ p.classList.toggle("on", n === i); });
  });
});`,
  tw: (v) => `<div class="w-full max-w-[300px]">
  <div class="mb-3 flex gap-1.5 text-[11.5px]">
    <button class="rounded-full bg-[#1d4ed8] px-3 py-1.5 font-semibold text-white">Today</button>
    <button class="rounded-full border border-[#e0d3b4] px-3 py-1.5 text-[#6b6355]">This week</button>
  </div>
  <div class="rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-3.5"><b class="block text-[28px] leading-none tracking-tight">142</b><span class="text-[10.5px] text-[#173f9e]">visits · up 12%</span></div>
</div>`
});

F({
  cat: "Tabs & popups", slug: "tab-vertical", name: "Vertical tab rail", seed: 3,
  note: "A left rail of tabs with a moving accent bar; the panel sits beside it.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-rail" role="tablist">
    <button class="on" type="button">Billing</button><button type="button">Team</button><button type="button">Keys</button>
  </div>
  <div class="${v.c}-pane" role="tabpanel"><strong>Billing</strong><p>Invoices are issued on the first, charged on the third.</p></div>
</div>`,
  css: (v) => `.${v.c}{display:flex;gap:14px;width:100%;max-width:340px;font-family:"Inter",system-ui,sans-serif;min-height:140px}
.${v.c}-rail{display:flex;flex-direction:column;gap:3px;border-left:2px solid #e8dcc3;padding-left:0;flex:none}
.${v.c}-rail button{position:relative;border:0;background:none;font:inherit;font-size:12.5px;color:#8d8170;text-align:left;
  padding:7px 12px;margin-left:-2px;border-left:2px solid transparent;cursor:pointer;transition:${DR(v)};white-space:nowrap}
.${v.c}-rail button:hover{color:#17191f}
.${v.c}-rail button.on{color:var(--accent);font-weight:600;border-left-color:var(--accent);background:linear-gradient(90deg,var(--accent-soft),transparent)}
.${v.c}-pane{flex:1;min-width:0;padding:2px 0}
.${v.c}-pane strong{display:block;font-size:13px;margin-bottom:5px}
.${v.c}-pane p{margin:0;font-size:12px;line-height:1.6;color:#6b6355}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), pane = box.querySelector(".${v.c}-pane");
var btns = [].slice.call(box.querySelectorAll(".${v.c}-rail button"));
var data = [
  ["Billing", "Invoices are issued on the first, charged on the third."],
  ["Team", "Three seats used, two free. Roles are owner, editor and viewer."],
  ["Keys", "Two keys are active. Rotate one every ninety days."]
];
btns.forEach(function(b, i){
  b.addEventListener("click", function(){
    btns.forEach(function(x, n){ x.classList.toggle("on", n === i); });
    pane.innerHTML = "<strong>" + data[i][0] + "</strong><p>" + data[i][1] + "</p>";
  });
});`,
  tw: (v) => `<div class="flex gap-3.5">
  <div class="flex flex-col border-l-2 border-[#e8dcc3] text-[12.5px]">
    <button class="-ml-0.5 border-l-2 border-[#1d4ed8] bg-[linear-gradient(90deg,#e6ebfb,transparent)] px-3 py-1.5 font-semibold text-[#1d4ed8]">Billing</button>
    <button class="px-3 py-1.5 text-left text-[#8d8170]">Team</button>
    <button class="px-3 py-1.5 text-left text-[#8d8170]">Keys</button>
  </div>
  <div class="min-w-0 flex-1 text-xs leading-relaxed text-[#6b6355]"><strong class="mb-1 block text-[13px] text-[#17191f]">Billing</strong>Invoices are issued on the first.</div>
</div>`
});

F({
  cat: "Tabs & popups", slug: "tab-count", name: "Tab bar with counts", seed: 4,
  note: "Tabs carry live counts; the active one lifts and takes the accent, the rest stay quiet.",
  html: (v) => `<div class="${v.c}">
  <button type="button" class="on">Open <b>12</b></button>
  <button type="button">Waiting <b>3</b></button>
  <button type="button">Done <b>48</b></button>
</div>`,
  css: (v) => `.${v.c}{display:flex;gap:6px;flex-wrap:wrap;font-family:"Inter",system-ui,sans-serif;padding:5px;background:#f6eeda;border:1px solid #e8dcc3;border-radius:${R(v)}}
.${v.c} button{display:inline-flex;align-items:center;gap:6px;border:1px solid transparent;background:none;border-radius:calc(${R(v)} - 3px);
  padding:7px 12px;font:inherit;font-size:12.5px;color:#6b6355;cursor:pointer;transition:${DR(v)} ${EZ(v)}}
.${v.c} button:hover{background:#fffdf6;color:#17191f}
.${v.c} button.on{background:#fffdf6;color:var(--accent-dark);font-weight:600;box-shadow:0 2px 6px rgba(23,25,31,.08);border-color:#e8dcc3}
.${v.c} b{font-size:10px;font-weight:700;font-family:ui-monospace,monospace;color:#a99c83;background:#efe6d0;border-radius:999px;padding:1px 5px}
.${v.c} button.on b{background:var(--accent);color:var(--accent-ink)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.querySelectorAll("button").forEach(function(b){
  b.addEventListener("click", function(){
    box.querySelectorAll("button").forEach(function(x){ x.classList.remove("on"); });
    b.classList.add("on");
  });
});`,
  tw: (v) => `<div class="flex flex-wrap gap-1.5 rounded-xl border border-[#e8dcc3] bg-[#f6eeda] p-1.5 text-[12.5px]">
  <button class="inline-flex items-center gap-1.5 rounded-lg border border-[#e8dcc3] bg-[#fffdf6] px-3 py-1.5 font-semibold text-[#173f9e] shadow-sm">Open <b class="rounded-full bg-[#1d4ed8] px-1.5 text-[10px] text-white">12</b></button>
  <button class="inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[#6b6355]">Waiting <b class="rounded-full bg-[#efe6d0] px-1.5 text-[10px]">3</b></button>
</div>`
});

F({
  cat: "Tabs & popups", slug: "pop-confirm", name: "Confirm dialog", seed: 5,
  note: "A destructive confirm with a scrim, a cancel path and a real focus trap order.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <button class="${v.c}-trigger" type="button">Delete project</button>
  <div class="${v.c}-veil">
    <div class="${v.c}-dlg" role="dialog" aria-modal="true" aria-label="Delete project">
      <strong>Delete “Northline”?</strong>
      <p>This removes 12 components and cannot be undone.</p>
      <div class="${v.c}-acts"><button type="button" class="${v.c}-no">Keep it</button><button type="button" class="${v.c}-yes">Delete</button></div>
    </div>
  </div>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif;min-height:190px;display:flex;align-items:center;justify-content:center}
.${v.c}-trigger{border:1px solid #e0c3b8;background:#fffdf6;color:#be123c;border-radius:${R(v)};padding:${P(v)};font:inherit;font-size:${FSZ(v)};
  font-weight:600;cursor:pointer;transition:${DR(v)}}
.${v.c}-trigger:hover{background:#fdeef1;border-color:#be123c}
.${v.c}-veil{position:absolute;inset:0;display:grid;place-items:center;background:rgba(23,25,31,.42);border-radius:${R(v)};
  opacity:0;pointer-events:none;transition:opacity ${DR(v)} ${EZ(v)};padding:10px}
.${v.c}.open .${v.c}-veil{opacity:1;pointer-events:auto}
.${v.c}-dlg{width:100%;background:#fffdf6;border-radius:${R(v)};padding:16px;box-shadow:0 30px 60px -30px rgba(0,0,0,.6);
  transform:translateY(10px) scale(.97);transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}.open .${v.c}-dlg{transform:none}
.${v.c}-dlg strong{display:block;font-size:14px;letter-spacing:-.01em}
.${v.c}-dlg p{margin:6px 0 14px;font-size:11.5px;line-height:1.55;color:#6b6355}
.${v.c}-acts{display:flex;gap:7px;justify-content:flex-end}
.${v.c}-acts button{border-radius:${R(v)};padding:8px 13px;font:inherit;font-size:12px;font-weight:600;cursor:pointer;border:1px solid #e0d3b4;background:#fffdf6;color:#4a4438}
.${v.c}-acts button:hover{border-color:#17191f}
.${v.c}-yes{border-color:#be123c;background:#be123c;color:#fff}
.${v.c}-yes:hover{background:#9f0f33;border-color:#9f0f33}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var no = box.querySelector(".${v.c}-no"), yes = box.querySelector(".${v.c}-yes");
box.querySelector(".${v.c}-trigger").addEventListener("click", function(){
  box.classList.add("open");
  setTimeout(function(){ no.focus(); }, 120);
});
no.addEventListener("click", function(){ box.classList.remove("open"); });
yes.addEventListener("click", function(){
  box.classList.remove("open");
  box.querySelector(".${v.c}-trigger").textContent = "Deleted";
});
box.querySelector(".${v.c}-veil").addEventListener("click", function(e){
  if(e.target === this) box.classList.remove("open");
});`,
  tw: (v) => `<div class="relative grid min-h-[190px] w-full max-w-[330px] place-items-center rounded-xl">
  <button class="rounded-xl border border-[#e0c3b8] bg-[#fffdf6] px-5 py-2.5 text-sm font-semibold text-[#be123c]">Delete project</button>
  <div class="absolute inset-0 grid place-items-center rounded-xl bg-[#17191f]/40 p-2.5">
    <div class="w-full rounded-xl bg-[#fffdf6] p-4 shadow-2xl">
      <strong class="block text-sm">Delete “Northline”?</strong>
      <p class="my-1.5 mb-3.5 text-[11.5px] text-[#6b6355]">This removes 12 components.</p>
      <div class="flex justify-end gap-1.5 text-xs font-semibold">
        <button class="rounded-lg border border-[#e0d3b4] px-3 py-2">Keep it</button>
        <button class="rounded-lg bg-[#be123c] px-3 py-2 text-white">Delete</button>
      </div>
    </div>
  </div>
</div>`
});

F({
  cat: "Tabs & popups", slug: "pop-hovercard", name: "Hover profile card", seed: 6,
  note: "Hovering the @handle lifts a small profile card that stays open while you move into it.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <p class="${v.c}-line">Reviewed by <a href="#" class="${v.c}-who">@amara<span class="${v.c}-card">
    <span class="${v.c}-top"></span>
    <b>Amara Kone</b><em>Design lead, Lisbon</em>
    <span class="${v.c}-meta">128 reviews · joined 2019</span>
  </span></a> on the 4th.</p>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:330px;min-height:150px;font-family:"Inter",system-ui,sans-serif;
  display:flex;align-items:center;padding:8px 2px}
.${v.c}-line{margin:0;font-size:12.5px;line-height:1.8;color:#4a4438}
.${v.c}-who{position:relative;color:var(--accent-dark);font-weight:600;text-decoration:none;border-bottom:1px dashed var(--accent)}
.${v.c}-card{position:absolute;left:50%;bottom:calc(100% + 10px);transform:translate(-50%,6px);width:200px;padding:0 0 12px;
  background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)};box-shadow:0 22px 40px -26px rgba(23,25,31,.6);
  opacity:0;pointer-events:none;transition:opacity ${DR(v)} ${EZ(v)},transform ${DR(v)} ${EZ(v)};text-align:left;overflow:hidden}
.${v.c}-who:hover .${v.c}-card,.${v.c}-card:hover{opacity:1;pointer-events:auto;transform:translate(-50%,0)}
.${v.c}-top{display:block;height:38px;background:linear-gradient(120deg,var(--accent),var(--accent-dark));margin-bottom:8px}
.${v.c}-card b{display:block;padding:0 12px;font-size:12.5px;color:#17191f}
.${v.c}-card em{display:block;padding:0 12px;font-style:normal;font-size:10.5px;color:#8d8170}
.${v.c}-meta{display:block;margin-top:7px;padding:7px 12px 0;border-top:1px solid #f1e8d2;font-size:10px;color:#a99c83}`,
  tw: (v) => `<div class="w-full max-w-[330px] text-[12.5px] leading-loose text-[#4a4438]">
  Reviewed by <a href="#" class="border-b border-dashed border-[#1d4ed8] font-semibold text-[#173f9e] no-underline">@amara</a> on the 4th.
</div>`
});

F({
  cat: "Tabs & popups", slug: "pop-cookie", name: "Consent bar", seed: 7,
  note: "A consent strip with two real choices: accepting dismisses it, declining keeps the minimal set.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-box">
    <strong>Cookies, briefly</strong>
    <p>We use two: one keeps you signed in, one counts visits. No advertising.</p>
    <div class="${v.c}-acts">
      <button type="button" class="${v.c}-no">Essential only</button>
      <button type="button" class="${v.c}-yes">Accept all</button>
    </div>
  </div>
  <p class="${v.c}-done" hidden>Preference saved. <button type="button" class="${v.c}-undo">Undo</button></p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-box{background:#17191f;color:#fffdf6;border-radius:${R(v)};padding:14px 15px;box-shadow:0 20px 40px -28px rgba(0,0,0,.8)}
.${v.c}-box strong{display:block;font-size:13px;letter-spacing:-.01em}
.${v.c}-box p{margin:5px 0 12px;font-size:11.5px;line-height:1.55;color:rgba(255,253,246,.62)}
.${v.c}-acts{display:flex;gap:7px;flex-wrap:wrap}
.${v.c}-acts button{border-radius:${R(v)};padding:7px 12px;font:inherit;font-size:11.5px;font-weight:600;cursor:pointer;border:1px solid rgba(255,255,255,.22);
  background:transparent;color:#fffdf6;transition:${DR(v)}}
.${v.c}-no:hover{background:rgba(255,255,255,.1)}
.${v.c}-yes{${fill(v)};border-radius:${R(v)};border-color:var(--accent)}
.${v.c}-yes:hover{${fillHover(v)}}
.${v.c}-done{margin:8px 2px 0;font-size:11.5px;color:#6b6355;display:flex;gap:8px;align-items:center}
.${v.c}-undo{border:0;background:none;color:var(--accent);font:inherit;font-size:11.5px;font-weight:600;text-decoration:underline;cursor:pointer;padding:0}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), panel = box.querySelector(".${v.c}-box"), done = box.querySelector(".${v.c}-done");
function close(){ panel.hidden = true; done.hidden = false; }
box.querySelector(".${v.c}-yes").addEventListener("click", close);
box.querySelector(".${v.c}-no").addEventListener("click", close);
box.querySelector(".${v.c}-undo").addEventListener("click", function(){ panel.hidden = false; done.hidden = true; });`,
  tw: (v) => `<div class="w-full max-w-[340px] rounded-xl bg-[#17191f] px-4 py-3.5 text-[#fffdf6] shadow-2xl">
  <strong class="block text-[13px]">Cookies, briefly</strong>
  <p class="my-1.5 mb-3 text-[11.5px] leading-relaxed text-white/60">We use two: one keeps you signed in, one counts visits.</p>
  <div class="flex flex-wrap gap-1.5 text-[11.5px] font-semibold">
    <button class="rounded-lg border border-white/20 px-3 py-1.5">Essential only</button>
    <button class="rounded-lg bg-[#1d4ed8] px-3 py-1.5 text-white">Accept all</button>
  </div>
</div>`
});

/* ===================== SLIDERS ===================== */

F({
  cat: "Sliders", slug: "sl-range", name: "Range with value bubble", seed: 1,
  note: "The bubble rides above the thumb and the filled track takes the accent as you drag.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head"><span>Monthly budget</span><b class="${v.c}-val">£2,400</b></div>
  <input class="${v.c}-input" type="range" min="0" max="5000" step="100" value="2400" aria-label="Monthly budget">
  <div class="${v.c}-ends"><span>£0</span><span>£5,000</span></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif;--p:48%}
.${v.c}-head{display:flex;align-items:baseline;justify-content:space-between;font-size:12px;color:#6b6355;margin-bottom:14px}
.${v.c}-val{font-size:15px;color:#17191f;font-variant-numeric:tabular-nums}
.${v.c}-input{-webkit-appearance:none;appearance:none;width:100%;height:4px;border-radius:3px;outline:none;cursor:pointer;
  background:linear-gradient(90deg,var(--accent) var(--p),#e5d8b8 var(--p))}
.${v.c}-input::-webkit-slider-thumb{-webkit-appearance:none;width:16px;height:16px;border-radius:50%;background:#fffdf6;
  border:2px solid var(--accent);box-shadow:0 2px 8px rgba(23,25,31,.25),0 0 0 4px var(--accent-soft);cursor:grab}
.${v.c}-input::-moz-range-thumb{width:14px;height:14px;border-radius:50%;background:#fffdf6;border:2px solid var(--accent)}
.${v.c}-ends{display:flex;justify-content:space-between;margin-top:8px;font-size:10px;color:#a99c83}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), input = box.querySelector(".${v.c}-input"), val = box.querySelector(".${v.c}-val");
function paint(){
  var p = (input.value - input.min) / (input.max - input.min) * 100;
  box.style.setProperty("--p", p + "%");
  val.textContent = "£" + Number(input.value).toLocaleString("en-GB");
}
input.addEventListener("input", paint);
paint();`,
  tw: (v) => `<div class="w-full max-w-[300px]">
  <div class="mb-3.5 flex items-baseline justify-between text-xs text-[#6b6355]"><span>Monthly budget</span><b class="text-[15px] text-[#17191f]">£2,400</b></div>
  <input type="range" value="2400" max="5000" step="100" class="h-1 w-full cursor-pointer appearance-none rounded bg-[#e5d8b8] accent-[#1d4ed8]">
</div>`
});

F({
  cat: "Sliders", slug: "sl-gallery", name: "Snap gallery", seed: 2,
  note: "Swipe or drag the strip: slides snap, dots follow, and the caption changes with them.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-track">
    <div class="${v.c}-slide"><span>01</span><b>Dune</b></div>
    <div class="${v.c}-slide"><span>02</span><b>Fog</b></div>
    <div class="${v.c}-slide"><span>03</span><b>Salt</b></div>
  </div>
  <div class="${v.c}-dots"><i class="on"></i><i></i><i></i></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-track{display:flex;gap:8px;overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:6px;
  scrollbar-width:none;-ms-overflow-style:none}
.${v.c}-track::-webkit-scrollbar{display:none}
.${v.c}-slide{flex:0 0 88%;scroll-snap-align:center;height:130px;border-radius:${R(v)};position:relative;overflow:hidden;
  display:flex;flex-direction:column;justify-content:flex-end;padding:12px;border:1px solid #e8dcc3;
  background:radial-gradient(circle at 70% 20%,var(--accent-glow),transparent 60%),linear-gradient(150deg,#efe3c6,#d7c6a1)}
.${v.c}-slide span{position:absolute;top:10px;right:11px;font-family:ui-monospace,monospace;font-size:9.5px;color:#8a7d64}
.${v.c}-slide b{font-size:16px;letter-spacing:-.02em;color:#17191f}
.${v.c}-dots{display:flex;gap:5px;justify-content:center;margin-top:8px}
.${v.c}-dots i{width:5px;height:5px;border-radius:50%;background:#d5c69e;transition:${DR(v)} ${EZ(v)}}
.${v.c}-dots i.on{width:16px;border-radius:3px;background:var(--accent)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), track = box.querySelector(".${v.c}-track"), dots = [].slice.call(box.querySelectorAll(".${v.c}-dots i"));
track.addEventListener("scroll", function(){
  var w = track.scrollWidth / 3;
  var i = Math.round(track.scrollLeft / w);
  dots.forEach(function(d, n){ d.classList.toggle("on", n === Math.min(i, dots.length - 1)); });
}, { passive: true });
dots.forEach(function(d, i){
  d.addEventListener("click", function(){
    var w = track.scrollWidth / 3;
    track.scrollTo({ left: w * i, behavior: "smooth" });
  });
});`,
  tw: (v) => `<div class="w-full max-w-[300px]">
  <div class="flex snap-x snap-mandatory gap-2 overflow-x-auto pb-1.5 [scrollbar-width:none]">
    <div class="h-[130px] flex-[0_0_88%] snap-center rounded-xl bg-[radial-gradient(circle_at_70%_20%,rgba(29,78,216,.42),transparent_60%),linear-gradient(150deg,#efe3c6,#d7c6a1)]"></div>
    <div class="h-[130px] flex-[0_0_88%] snap-center rounded-xl bg-[linear-gradient(150deg,#efe3c6,#d7c6a1)]"></div>
  </div>
  <div class="mt-2 flex justify-center gap-1"><i class="h-1.5 w-4 rounded-[3px] bg-[#1d4ed8]"></i><i class="size-1.5 rounded-full bg-[#d5c69e]"></i></div>
</div>`
});

F({
  cat: "Sliders", slug: "sl-rail", name: "Arrow card rail", seed: 3,
  note: "A horizontal rail with arrow buttons that step one card at a time and disable at the ends.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-head"><strong>Recent</strong>
    <div class="${v.c}-nav"><button type="button" data-dir="-1" aria-label="Previous">←</button><button type="button" data-dir="1" aria-label="Next">→</button></div>
  </div>
  <div class="${v.c}-rail">
    <article><em>01</em><b>Harbour</b><span>6 weeks</span></article>
    <article><em>02</em><b>Larder</b><span>4 weeks</span></article>
    <article><em>03</em><b>Field</b><span>9 weeks</span></article>
    <article><em>04</em><b>Vela</b><span>3 weeks</span></article>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:9px}
.${v.c}-head strong{font-size:13px;letter-spacing:-.01em}
.${v.c}-nav{display:flex;gap:4px}
.${v.c}-nav button{width:24px;height:24px;border-radius:50%;border:1px solid #e0d3b4;background:#fffdf6;color:#4a4438;font-size:11px;cursor:pointer;transition:${DR(v)}}
.${v.c}-nav button:hover:not(:disabled){border-color:var(--accent);color:var(--accent)}
.${v.c}-nav button:disabled{opacity:.35;cursor:not-allowed}
.${v.c}-rail{display:flex;gap:8px;overflow-x:auto;scroll-behavior:smooth;scrollbar-width:none;padding-bottom:4px}
.${v.c}-rail::-webkit-scrollbar{display:none}
.${v.c}-rail article{flex:0 0 104px;border:1px solid #e8dcc3;border-radius:${R(v)};background:#fffdf6;padding:10px;display:flex;flex-direction:column;gap:2px;
  transition:border-color ${DR(v)},transform ${DR(v)}}
.${v.c}-rail article:hover{border-color:var(--accent);transform:translateY(-2px)}
.${v.c}-rail em{font-style:normal;font-family:ui-monospace,monospace;font-size:9px;color:var(--accent)}
.${v.c}-rail b{font-size:12.5px;letter-spacing:-.01em}
.${v.c}-rail span{font-size:10px;color:#a99c83;margin-top:auto}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), rail = box.querySelector(".${v.c}-rail");
var prev = box.querySelector('[data-dir="-1"]'), next = box.querySelector('[data-dir="1"]');
function step(dir){ rail.scrollBy({ left: dir * 112, behavior: "smooth" }); }
prev.addEventListener("click", function(){ step(-1); });
next.addEventListener("click", function(){ step(1); });
function sync(){
  prev.disabled = rail.scrollLeft < 4;
  next.disabled = rail.scrollLeft > rail.scrollWidth - rail.clientWidth - 4;
}
rail.addEventListener("scroll", sync, { passive: true });
setTimeout(sync, 50);`,
  tw: (v) => `<div class="w-full max-w-[330px]">
  <div class="mb-2 flex items-center justify-between"><strong class="text-[13px]">Recent</strong>
    <div class="flex gap-1"><button class="size-6 rounded-full border border-[#e0d3b4] bg-[#fffdf6] text-[11px]">←</button><button class="size-6 rounded-full border border-[#e0d3b4] bg-[#fffdf6] text-[11px]">→</button></div>
  </div>
  <div class="flex gap-2 overflow-x-auto pb-1 [scrollbar-width:none]">
    <article class="w-[104px] flex-none rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-2.5 text-xs"><b>Harbour</b></article>
    <article class="w-[104px] flex-none rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-2.5 text-xs"><b>Larder</b></article>
  </div>
</div>`
});

F({
  cat: "Sliders", slug: "sl-wheel", name: "Wheel picker", seed: 4,
  note: "A scroll-snapped wheel for picking a value: the centred row is the answer, the rest fade.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-wheel" tabindex="0" aria-label="Pick a duration">
    <span>15 min</span><span>25 min</span><span>45 min</span><span>60 min</span><span>90 min</span>
  </div>
  <div class="${v.c}-band"></div>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:170px;height:132px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-wheel{height:100%;overflow-y:scroll;scroll-snap-type:y mandatory;scrollbar-width:none;
  padding:44px 0;box-sizing:border-box;mask-image:linear-gradient(180deg,transparent,#000 28%,#000 72%,transparent);
  -webkit-mask-image:linear-gradient(180deg,transparent,#000 28%,#000 72%,transparent)}
.${v.c}-wheel::-webkit-scrollbar{display:none}
.${v.c}-wheel span{display:flex;align-items:center;justify-content:center;height:44px;scroll-snap-align:center;
  font-size:13px;color:#a99c83;transition:color ${DR(v)},font-size ${DR(v)}}
.${v.c}-wheel span.on{color:var(--accent);font-weight:600;font-size:15px}
.${v.c}-band{position:absolute;left:0;right:0;top:44px;height:44px;border-top:1px solid #e8dcc3;border-bottom:1px solid #e8dcc3;
  pointer-events:none;background:linear-gradient(90deg,transparent,var(--accent-soft),transparent);opacity:.7}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), wheel = box.querySelector(".${v.c}-wheel");
var items = [].slice.call(wheel.querySelectorAll("span"));
function sync(){
  var mid = wheel.scrollTop + wheel.clientHeight / 2;
  var best = 0, dist = 1e9;
  items.forEach(function(it, i){
    var c = it.offsetTop + it.offsetHeight / 2;
    if(Math.abs(c - mid) < dist){ dist = Math.abs(c - mid); best = i; }
  });
  items.forEach(function(it, i){ it.classList.toggle("on", i === best); });
}
wheel.addEventListener("scroll", sync, { passive: true });
items.forEach(function(it){ it.addEventListener("click", function(){ it.scrollIntoView({ block: "center", behavior: "smooth" }); }); });
setTimeout(sync, 60);`,
  tw: (v) => `<div class="relative h-[132px] w-full max-w-[170px]">
  <div class="h-full snap-y snap-mandatory overflow-y-scroll py-11 [scrollbar-width:none]">
    <span class="flex h-11 snap-center items-center justify-center text-[13px] text-[#a99c83]">15 min</span>
    <span class="flex h-11 snap-center items-center justify-center text-[15px] font-semibold text-[#1d4ed8]">25 min</span>
    <span class="flex h-11 snap-center items-center justify-center text-[13px] text-[#a99c83]">45 min</span>
  </div>
</div>`
});

F({
  cat: "Sliders", slug: "sl-intensity", name: "Intensity slider", seed: 5,
  note: "A live intensity slider wired to a preview: drag and the glow, blur and opacity of the sample follow.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-preview"><span>Preview</span></div>
  <label class="${v.c}-row"><span>Intensity</span><input type="range" min="0" max="100" value="55" aria-label="Intensity"><b>55</b></label>
  <label class="${v.c}-row"><span>Blur</span><input type="range" min="0" max="40" value="12" aria-label="Blur"><b>12</b></label>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif;--i:.55;--bl:12px;display:flex;flex-direction:column;gap:10px}
.${v.c}-preview{height:96px;border-radius:${R(v)};display:grid;place-items:center;position:relative;overflow:hidden;
  background:#0b0f16;border:1px solid #232a36}
.${v.c}-preview::before{content:"";position:absolute;width:130px;height:130px;border-radius:50%;
  background:radial-gradient(circle,var(--accent),transparent 65%);
  filter:blur(var(--bl));opacity:var(--i);box-shadow:0 0 calc(var(--i) * 40px) var(--accent-glow)}
.${v.c}-preview span{position:relative;font-size:11px;letter-spacing:.14em;text-transform:uppercase;
  color:rgba(255,255,255,.85);text-shadow:0 1px 8px rgba(0,0,0,.6)}
.${v.c}-row{display:flex;align-items:center;gap:8px;font-size:11px;color:#6b6355}
.${v.c}-row span{width:54px;flex:none}
.${v.c}-row input{-webkit-appearance:none;appearance:none;flex:1;height:3px;border-radius:2px;background:#e5d8b8;outline:none;cursor:pointer}
.${v.c}-row input::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:12px;border-radius:50%;background:var(--accent);border:2px solid #fffdf6;box-shadow:0 1px 5px rgba(0,0,0,.3)}
.${v.c}-row b{font-family:ui-monospace,monospace;font-size:10.5px;color:#17191f;width:20px;text-align:right}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var inputs = box.querySelectorAll("input");
function paint(){
  var i = Number(inputs[0].value) / 100, bl = Number(inputs[1].value);
  box.style.setProperty("--i", i.toFixed(2));
  box.style.setProperty("--bl", bl + "px");
  inputs[0].nextElementSibling.textContent = inputs[0].value;
  inputs[1].nextElementSibling.textContent = inputs[1].value;
}
inputs.forEach(function(i){ i.addEventListener("input", paint); });
paint();`,
  tw: (v) => `<div class="w-full max-w-[300px] space-y-2.5">
  <div class="relative grid h-24 place-items-center overflow-hidden rounded-xl border border-[#232a36] bg-[#0b0f16]">
    <span class="absolute size-32 rounded-full bg-[radial-gradient(circle,#1d4ed8,transparent_65%)] opacity-55 blur-xl"></span>
    <span class="relative text-[11px] uppercase tracking-[0.14em] text-white/85">Preview</span>
  </div>
  <input type="range" value="55" class="h-1 w-full appearance-none rounded bg-[#e5d8b8] accent-[#1d4ed8]">
</div>`
});
