import { R, P, FSZ, EZ, DR, fill, F } from "../core/engine.js";

/* ===================== INTERACTIVE TOOLS ===================== */

F({
  cat: "Interactive Tools", slug: "tl-contrast", name: "Contrast checker", seed: 1,
  note: "Pick two colours and read the WCAG ratio, with AA / AAA verdicts updating as you drag.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-sample"><span>Large text</span><small>Small text 14px</small></div>
  <div class="${v.c}-ctl">
    <label>Text <input type="color" value="#ffffff" aria-label="Text colour"></label>
    <label>Background <input type="color" value="#1d4ed8" aria-label="Background colour"></label>
  </div>
  <div class="${v.c}-out"><b>4.61:1</b><span class="ok">AA ✓</span><span class="no">AAA ✗</span></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif;display:flex;flex-direction:column;gap:9px}
.${v.c}-sample{--fg:#ffffff;--bg:#1d4ed8;background:var(--bg);color:var(--fg);border-radius:${R(v)};padding:16px 14px;
  display:flex;flex-direction:column;gap:2px;border:1px solid rgba(0,0,0,.08)}
.${v.c}-sample span{font-size:19px;font-weight:700;letter-spacing:-.02em}
.${v.c}-sample small{font-size:11px;opacity:.85}
.${v.c}-ctl{display:flex;gap:10px}
.${v.c}-ctl label{display:flex;align-items:center;gap:6px;font-size:10.5px;color:#6b6355;flex:1}
.${v.c}-ctl input[type=color]{width:26px;height:26px;border:1px solid #d5c69e;border-radius:7px;background:#fffdf6;padding:2px;cursor:pointer}
.${v.c}-out{display:flex;align-items:center;gap:8px;font-size:10.5px}
.${v.c}-out b{font-family:ui-monospace,monospace;font-size:12.5px;color:#17191f}
.${v.c}-out span{padding:2px 6px;border-radius:5px;font-weight:700;letter-spacing:.03em}
.${v.c}-out .ok{background:#e8f5ec;color:#14532d}
.${v.c}-out .no{background:#fdeef1;color:#9f1239}
.${v.c}-out .off{background:#f0ece2;color:#a99c83}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), sample = box.querySelector(".${v.c}-sample");
var inputs = box.querySelectorAll("input[type=color]"), out = box.querySelector(".${v.c}-out");
function lin(c){ c /= 255; return c <= .03928 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); }
function lum(hex){ var m = hex.slice(1).match(/../g).map(function(h){ return lin(parseInt(h,16)); }); return .2126*m[0] + .7152*m[1] + .0722*m[2]; }
function paint(){
  var fg = inputs[0].value, bg = inputs[1].value;
  sample.style.setProperty("--fg", fg); sample.style.setProperty("--bg", bg);
  var a = lum(fg), b = lum(bg);
  var ratio = (Math.max(a,b) + .05) / (Math.min(a,b) + .05);
  var aa = ratio >= 4.5, aaa = ratio >= 7;
  out.innerHTML = "<b>" + ratio.toFixed(2) + ":1</b>" +
    '<span class="' + (aa ? "ok" : "no") + '">AA ' + (aa ? "✓" : "✗") + "</span>" +
    '<span class="' + (aaa ? "ok" : "no") + '">AAA ' + (aaa ? "✓" : "✗") + "</span>";
}
inputs.forEach(function(i){ i.addEventListener("input", paint); });
paint();`,
  tw: (v) => `<div class="w-full max-w-[320px] space-y-2.5">
  <div class="rounded-xl bg-[#1d4ed8] p-4 text-white"><span class="block text-lg font-bold">Large text</span><small class="text-[11px] opacity-85">Small text 14px</small></div>
  <div class="flex items-center gap-2 text-[10.5px]"><b class="font-mono text-[12.5px]">4.61:1</b><span class="rounded bg-[#e8f5ec] px-1.5 py-0.5 font-bold text-[#14532d]">AA ✓</span></div>
</div>`
});

F({
  cat: "Interactive Tools", slug: "tl-tokens", name: "Token editor", seed: 2,
  note: "Change a radius and a weight, watch the sample redraw, and read the token block it produces.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-sample"><span>Button</span></div>
  <div class="${v.c}-row"><span>Radius</span><input type="range" min="0" max="24" value="10" aria-label="Radius"><b>10</b></div>
  <div class="${v.c}-row"><span>Weight</span><input type="range" min="400" max="800" step="100" value="600" aria-label="Weight"><b>600</b></div>
  <pre class="${v.c}-code">--btn-radius: 10px;
--btn-weight: 600;</pre>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif;display:flex;flex-direction:column;gap:9px;--r:10px;--w:600}
.${v.c}-sample{display:grid;place-items:center;padding:14px;background:#f6eeda;border:1px dashed #d5c69e;border-radius:10px}
.${v.c}-sample span{background:var(--accent);color:var(--accent-ink);border-radius:var(--r);padding:9px 20px;font-weight:var(--w);font-size:13px;
  transition:border-radius .12s,font-weight .12s}
.${v.c}-row{display:flex;align-items:center;gap:8px;font-size:10.5px;color:#6b6355}
.${v.c}-row span{width:46px;flex:none}
.${v.c}-row input{-webkit-appearance:none;appearance:none;flex:1;height:3px;border-radius:2px;background:#e5d8b8;outline:none;cursor:pointer}
.${v.c}-row input::-webkit-slider-thumb{-webkit-appearance:none;width:12px;height:12px;border-radius:50%;background:var(--accent);border:2px solid #fffdf6}
.${v.c}-row b{font-family:ui-monospace,monospace;font-weight:500;color:#17191f;width:28px;text-align:right}
.${v.c}-code{margin:0;background:#0d1322;color:#cfe0ff;border-radius:8px;padding:9px 11px;font-family:ui-monospace,monospace;
  font-size:10px;line-height:1.6;white-space:pre;overflow:auto}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var inputs = box.querySelectorAll("input"), vals = box.querySelectorAll("b"), code = box.querySelector("pre");
function paint(){
  box.style.setProperty("--r", inputs[0].value + "px");
  box.style.setProperty("--w", inputs[1].value);
  vals[0].textContent = inputs[0].value;
  vals[1].textContent = inputs[1].value;
  code.textContent = "--btn-radius: " + inputs[0].value + "px;\\n--btn-weight: " + inputs[1].value + ";";
}
inputs.forEach(function(i){ i.addEventListener("input", paint); });
paint();`,
  tw: (v) => `<div class="w-full max-w-[300px] space-y-2">
  <div class="grid place-items-center rounded-xl border border-dashed border-[#d5c69e] bg-[#f6eeda] p-3.5"><span class="rounded-lg bg-[#1d4ed8] px-5 py-2 text-sm font-semibold text-white">Button</span></div>
  <input type="range" value="10" max="24" class="h-1 w-full appearance-none rounded bg-[#e5d8b8] accent-[#1d4ed8]">
</div>`
});

F({
  cat: "Interactive Tools", slug: "tl-scramble", name: "Scramble decoder", seed: 3,
  note: "Hover the line and the text resolves out of noise, letter by letter, left to right.",
  html: (v) => `<div class="${v.c}"><span data-text="DECRYPTED SIGNAL">DECRYPTED SIGNAL</span></div>`,
  css: (v) => `.${v.c}{display:grid;place-items:center;width:100%;height:100px;border-radius:${R(v)};background:#0b0f16;
  border:1px solid #232a36;font-family:ui-monospace,monospace;cursor:crosshair}
.${v.c} span{font-size:13px;letter-spacing:.18em;color:var(--accent);text-shadow:0 0 14px var(--accent-glow)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), el = box.querySelector("span");
var target = el.dataset.text, chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+=/", frameId = 0;
function run(){
  var step = 0;
  cancelAnimationFrame(frameId);
  (function tick(){
    var out = "";
    for(var i = 0; i < target.length; i++){
      if(i < step) out += target[i];
      else if(target[i] === " ") out += " ";
      else out += chars[Math.floor(Math.random() * chars.length)];
    }
    el.textContent = out;
    step += .55;
    if(step < target.length + 2 && el.isConnected) frameId = requestAnimationFrame(tick);
    else el.textContent = target;
  })();
}
box.addEventListener("mouseenter", run);
box.addEventListener("click", run);`,
  tw: (v) => `<div class="grid h-[100px] w-full place-items-center rounded-xl border border-[#232a36] bg-[#0b0f16]">
  <span class="font-mono text-[13px] tracking-[0.18em] text-[#1d4ed8]">DECRYPTED SIGNAL</span>
</div>`
});

F({
  cat: "Interactive Tools", slug: "tl-filter", name: "Filterable list", seed: 4,
  note: "Type to filter; non-matching rows hide and the count line follows. Keyboard-friendly.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <label class="${v.c}-search"><span>⌕</span><input type="search" placeholder="Filter components" aria-label="Filter components"></label>
  <ul>
    <li data-k="button glow"><b>Glow button</b><em>Buttons</em></li>
    <li data-k="nav frosted"><b>Frosted nav</b><em>Nav bars</em></li>
    <li data-k="cursor trail"><b>Comet trail</b><em>Cursor</em></li>
    <li data-k="card tilt"><b>Tilt card</b><em>Cards</em></li>
  </ul>
  <span class="${v.c}-count">4 results</span>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-search{display:flex;align-items:center;gap:6px;border:1px solid #e0d3b4;border-radius:${R(v)};background:#fffdf6;padding:0 9px;margin-bottom:7px}
.${v.c}-search span{color:var(--accent);font-size:12px}
.${v.c}-search input{flex:1;border:0;background:none;font:inherit;font-size:12px;padding:8px 0;outline:none;color:#17191f}
.${v.c} ul{list-style:none;margin:0;padding:0;max-height:150px;overflow:auto}
.${v.c} li{display:flex;justify-content:space-between;align-items:center;gap:8px;padding:7px 4px;border-bottom:1px solid #f1e8d2}
.${v.c} li b{font-size:11.5px;font-weight:500;color:#17191f}
.${v.c} li em{font-style:normal;font-size:9.5px;color:#a99c83}
.${v.c} li.hide{display:none}
.${v.c}-count{display:block;margin-top:6px;font-size:9.5px;color:#a99c83}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), input = box.querySelector("input"), items = [].slice.call(box.querySelectorAll("li")), count = box.querySelector(".${v.c}-count");
function paint(){
  var q = input.value.trim().toLowerCase(), n = 0;
  items.forEach(function(li){
    var hit = !q || (li.dataset.k + " " + li.textContent).toLowerCase().indexOf(q) > -1;
    li.classList.toggle("hide", !hit);
    if(hit) n++;
  });
  count.textContent = n + (n === 1 ? " result" : " results");
}
input.addEventListener("input", paint);`,
  tw: (v) => `<div class="w-full max-w-[300px]">
  <div class="mb-2 flex items-center gap-1.5 rounded-xl border border-[#e0d3b4] bg-[#fffdf6] px-2.5 text-sm"><span class="text-[#1d4ed8]">⌕</span><input class="w-full bg-transparent py-2 text-xs outline-none" placeholder="Filter components"></div>
  <ul class="list-none p-0 text-xs"><li class="flex justify-between border-b border-[#f1e8d2] py-2">Glow button <em class="text-[9.5px] not-italic text-[#a99c83]">Buttons</em></li></ul>
</div>`
});

F({
  cat: "Interactive Tools", slug: "tl-secret", name: "Secret field", seed: 5,
  note: "A masked key with reveal and copy actions; the copy button confirms without a toast library.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-lab">API key · production</span>
  <div class="${v.c}-field">
    <code data-key="pb_demo_key_9f2c81b7d4">••••••••••••••••</code>
    <button type="button" class="${v.c}-reveal" aria-label="Reveal key">◉</button>
    <button type="button" class="${v.c}-copy" aria-label="Copy key">Copy</button>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:310px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-lab{display:block;font-size:9.5px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#a99c83;margin-bottom:5px}
.${v.c}-field{display:flex;align-items:center;gap:6px;background:#0d1322;border:1px solid #1c2740;border-radius:${R(v)};padding:7px 7px 7px 11px}
.${v.c} code{flex:1;font-family:ui-monospace,monospace;font-size:11px;color:#cfe0ff;letter-spacing:.04em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-field button{border:1px solid #2b3c63;background:#16223d;color:#cfe0ff;border-radius:6px;font:inherit;font-size:10px;
  font-weight:600;padding:4px 8px;cursor:pointer;transition:${DR(v)}}
.${v.c}-field button:hover{background:var(--accent);border-color:var(--accent);color:#fff}
.${v.c}-copy.ok{background:#14532d;border-color:#14532d;color:#d8f5e3}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), code = box.querySelector("code"), reveal = box.querySelector(".${v.c}-reveal"), copy = box.querySelector(".${v.c}-copy");
var key = code.dataset.key, shown = false;
reveal.addEventListener("click", function(){
  shown = !shown;
  code.textContent = shown ? key : "••••••••••••••••";
  reveal.setAttribute("aria-label", shown ? "Hide key" : "Reveal key");
});
copy.addEventListener("click", function(){
  var done = function(){ copy.textContent = "Copied"; copy.classList.add("ok");
    setTimeout(function(){ copy.textContent = "Copy"; copy.classList.remove("ok"); }, 1400); };
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(key).then(done, function(){ copy.textContent = key; }); }
  else copy.textContent = key;
});`,
  tw: (v) => `<div class="w-full max-w-[310px]">
  <span class="mb-1.5 block text-[9.5px] font-bold uppercase tracking-widest text-[#a99c83]">API key · production</span>
  <div class="flex items-center gap-1.5 rounded-xl border border-[#1c2740] bg-[#0d1322] p-1.5 pl-3">
    <code class="flex-1 truncate font-mono text-[11px] tracking-wider text-[#cfe0ff]">••••••••••••</code>
    <button class="rounded border border-[#2b3c63] bg-[#16223d] px-2 py-1 text-[10px] font-semibold text-[#cfe0ff]">Copy</button>
  </div>
</div>`
});

F({
  cat: "Interactive Tools", slug: "tl-sort", name: "Sortable table", seed: 6,
  note: "Click a header to sort; click again to reverse. The arrow and the row order both move.",
  tall: true,
  html: (v) => `<div class="${v.c}">
  <table><thead><tr><th data-k="name">Name<i>↕</i></th><th data-k="size">kB<i>↕</i></th></tr></thead>
  <tbody>
    <tr><td>glow.css</td><td data-v="12">12</td></tr>
    <tr><td>shelf.css</td><td data-v="48">48</td></tr>
    <tr><td>cards.css</td><td data-v="26">26</td></tr>
    <tr><td>type.css</td><td data-v="7">7</td></tr>
  </tbody></table>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif}
.${v.c} table{width:100%;border-collapse:collapse;font-size:11.5px}
.${v.c} th{text-align:left;font-size:9.5px;letter-spacing:.09em;text-transform:uppercase;color:#a99c83;font-weight:700;
  padding:0 4px 6px;border-bottom:1px solid #d5c69e;cursor:pointer;white-space:nowrap}
.${v.c} th i{font-style:normal;margin-left:3px;color:#cbb994}
.${v.c} th.asc i,.${v.c} th.desc i{color:var(--accent)}
.${v.c} th.asc i::after{content:""}
.${v.c} td{padding:6px 4px;border-bottom:1px solid #f1e8d2;color:#4a4438}
.${v.c} td:last-child{text-align:right;font-family:ui-monospace,monospace;color:#8d8170}
.${v.c} tr:hover td{background:#fffdf6}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), tbody = box.querySelector("tbody");
var ths = [].slice.call(box.querySelectorAll("th")), dir = {};
ths.forEach(function(th, idx){
  th.addEventListener("click", function(){
    dir[idx] = !dir[idx];
    ths.forEach(function(o){ o.classList.remove("asc","desc"); o.querySelector("i").textContent = "↕"; });
    th.classList.add(dir[idx] ? "asc" : "desc");
    th.querySelector("i").textContent = dir[idx] ? "↑" : "↓";
    var rows = [].slice.call(tbody.querySelectorAll("tr"));
    rows.sort(function(a, b){
      var ac = a.children[idx], bc = b.children[idx];
      var av = idx === 1 ? Number(ac.dataset.v) : ac.textContent.toLowerCase();
      var bv = idx === 1 ? Number(bc.dataset.v) : bc.textContent.toLowerCase();
      if(av < bv) return dir[idx] ? -1 : 1;
      if(av > bv) return dir[idx] ? 1 : -1;
      return 0;
    });
    rows.forEach(function(r){ tbody.appendChild(r); });
  });
});`,
  tw: (v) => `<div class="w-full max-w-[300px] text-[11.5px]">
  <table class="w-full border-collapse">
    <thead><tr class="border-b border-[#d5c69e] text-left text-[9.5px] uppercase tracking-wider text-[#a99c83]"><th class="pb-1.5">Name</th><th class="pb-1.5 text-right">kB</th></tr></thead>
    <tbody><tr class="border-b border-[#f1e8d2]"><td class="py-1.5">glow.css</td><td class="py-1.5 text-right font-mono text-[#8d8170]">12</td></tr></tbody>
  </table>
</div>`
});

F({
  cat: "Interactive Tools", slug: "tl-convert", name: "px ⇄ rem converter", seed: 7,
  note: "Two linked fields: type in either one and the other follows, using a configurable root size.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-row"><label>px<input type="number" value="24" aria-label="Pixels"></label>
    <span>⇄</span>
    <label>rem<input type="number" value="1.5" step="0.0625" aria-label="Rems"></label></div>
  <div class="${v.c}-base">root <input type="number" value="16" aria-label="Root size">px</div>
  <p class="${v.c}-out">24px = 1.5rem at a 16px root</p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:290px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-row{display:flex;align-items:flex-end;gap:8px;margin-bottom:8px}
.${v.c}-row label{flex:1;display:flex;flex-direction:column;gap:3px;font-size:9.5px;font-weight:700;letter-spacing:.09em;
  text-transform:uppercase;color:#a99c83}
.${v.c}-row input,.${v.c}-base input{border:1px solid #e0d3b4;background:#fffdf6;border-radius:${R(v)};padding:8px 9px;
  font:inherit;font-size:12.5px;color:#17191f;outline:none;width:100%}
.${v.c}-row input:focus,.${v.c}-base input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.${v.c}-row>span{color:var(--accent);font-size:13px;padding-bottom:8px}
.${v.c}-base{display:flex;align-items:center;gap:6px;font-size:10px;color:#8d8170}
.${v.c}-base input{width:56px;padding:4px 6px;font-size:11px}
.${v.c}-out{margin:8px 0 0;font-size:10.5px;color:var(--accent-dark);font-family:ui-monospace,monospace}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var px = box.querySelectorAll("input")[0], rem = box.querySelectorAll("input")[1], rootSize = box.querySelectorAll("input")[2], out = box.querySelector(".${v.c}-out");
function sync(from){
  var base = Number(rootSize.value) || 16;
  if(from === "px"){ rem.value = (Number(px.value) / base).toFixed(4).replace(/0+$/,"").replace(/\\.$/,""); }
  else { px.value = Math.round(Number(rem.value) * base * 100) / 100; }
  out.textContent = px.value + "px = " + rem.value + "rem at a " + base + "px root";
}
px.addEventListener("input", function(){ sync("px"); });
rem.addEventListener("input", function(){ sync("rem"); });
rootSize.addEventListener("input", function(){ sync("px"); });`,
  tw: (v) => `<div class="w-full max-w-[290px] space-y-2">
  <div class="flex items-end gap-2">
    <label class="flex-1 text-[9.5px] font-bold uppercase tracking-wider text-[#a99c83]">px<input type="number" value="24" class="mt-1 w-full rounded-lg border border-[#e0d3b4] bg-[#fffdf6] px-2.5 py-2 text-[12.5px]"></label>
    <span class="pb-2 text-[#1d4ed8]">⇄</span>
    <label class="flex-1 text-[9.5px] font-bold uppercase tracking-wider text-[#a99c83]">rem<input type="number" value="1.5" class="mt-1 w-full rounded-lg border border-[#e0d3b4] bg-[#fffdf6] px-2.5 py-2 text-[12.5px]"></label>
  </div>
</div>`
});

/* ===================== INTERACTION EXTRAS ===================== */

F({
  cat: "Buttons", slug: "btn-hold", name: "Press-and-hold button", seed: 21,
  note: "Hold for a moment to commit: a ring fills while the pointer is down and cancels on release.",
  html: (v) => `<button class="${v.c}" type="button">
  <svg viewBox="0 0 44 44" aria-hidden="true"><circle cx="22" cy="22" r="20"></circle><circle class="${v.c}-p" cx="22" cy="22" r="20"></circle></svg>
  <span>Hold to delete</span>
</button>`,
  css: (v) => `.${v.c}{position:relative;display:inline-flex;align-items:center;gap:9px;padding:${P(v)} 20px ${P(v)} 14px;border-radius:${R(v)};
  border:1px solid #e0c3b8;background:#fffdf6;color:#9f1239;font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};
  font-weight:600;cursor:pointer;overflow:hidden;transition:${DR(v)}}
.${v.c} svg{width:22px;height:22px;transform:rotate(-90deg);flex:none}
.${v.c} circle{fill:none;stroke-width:2.5;stroke:#f3d4da}
.${v.c}-p{stroke:var(--accent)!important;stroke-dasharray:126;stroke-dashoffset:126;transition:stroke-dashoffset .12s linear}
.${v.c}:hover{background:#fdeef1;border-color:#be123c}
.${v.c}.done{color:var(--accent-ink);background:var(--accent);border-color:var(--accent)}`,
  wire: (v) => `var btn = root.querySelector(".${v.c}"), ring = btn.querySelector("svg circle:last-child"), label = btn.querySelector("span");
var t0 = 0, raf = 0, done = false;
function reset(){ cancelAnimationFrame(raf); ring.style.strokeDashoffset = 126; if(!done) label.textContent = "Hold to delete"; }
function start(){
  if(done) return;
  t0 = performance.now();
  (function tick(now){
    var k = Math.min(1, (now - t0) / 900);
    ring.style.strokeDashoffset = 126 * (1 - k);
    if(k >= 1){ done = true; btn.classList.add("done"); label.textContent = "Deleted"; return; }
    raf = requestAnimationFrame(tick);
  })(t0);
}
btn.addEventListener("pointerdown", start);
["pointerup","pointerleave","pointercancel"].forEach(function(ev){ btn.addEventListener(ev, reset); });
btn.addEventListener("keydown", function(e){ if(e.key === " " || e.key === "Enter") start(); });
btn.addEventListener("keyup", reset);`,
  tw: (v) => `<button class="inline-flex items-center gap-2 rounded-xl border border-[#e0c3b8] bg-[#fffdf6] px-4 py-2.5 text-sm font-semibold text-[#9f1239] transition hover:border-[#be123c] hover:bg-[#fdeef1]">
  Hold to delete
</button>`
});

F({
  cat: "Buttons", slug: "btn-copy", name: "Copy-to-clipboard button", seed: 22,
  note: "A three-state button: copy, copying, copied — then it settles back after two seconds.",
  html: (v) => `<button class="${v.c}" type="button" data-code="npm i effects-shelf"><span class="${v.c}-txt">npm i effects-shelf</span><i>Copy</i></button>`,
  css: (v) => `.${v.c}{display:inline-flex;align-items:center;gap:12px;padding:9px 10px 9px 14px;border-radius:${R(v)};
  border:1px solid #e0d3b4;background:#fffdf6;font-family:ui-monospace,monospace;font-size:${FSZ(v)};color:#332e25;cursor:pointer;
  transition:border-color ${DR(v)},background ${DR(v)}}
.${v.c}:hover{border-color:var(--accent)}
.${v.c} i{font-style:normal;font-family:"Inter",system-ui,sans-serif;font-size:10px;font-weight:700;letter-spacing:.06em;
  text-transform:uppercase;padding:5px 9px;border-radius:calc(${R(v)} - 3px);background:var(--accent-soft);color:var(--accent-dark);
  transition:${DR(v)}}
.${v.c}.ok{border-color:var(--accent)}
.${v.c}.ok i{background:var(--accent);color:var(--accent-ink)}`,
  wire: (v) => `var btn = root.querySelector(".${v.c}"), tag = btn.querySelector("i"), timer;
function set(state){
  if(state === "ok"){ tag.textContent = "Copied"; btn.classList.add("ok"); }
  else if(state === "work"){ tag.textContent = "…"; }
  else { tag.textContent = "Copy"; btn.classList.remove("ok"); }
}
btn.addEventListener("click", function(){
  clearTimeout(timer);
  var text = btn.dataset.code;
  var done = function(){ set("ok"); timer = setTimeout(function(){ set("idle"); }, 1800); };
  set("work");
  if(navigator.clipboard && navigator.clipboard.writeText){ navigator.clipboard.writeText(text).then(done, done); }
  else done();
});`,
  tw: (v) => `<button class="inline-flex items-center gap-3 rounded-xl border border-[#e0d3b4] bg-[#fffdf6] py-2 pl-3.5 pr-2.5 font-mono text-sm transition hover:border-[#1d4ed8]">
  npm i effects-shelf <i class="rounded bg-[#e6ebfb] px-2 py-1 text-[10px] font-bold uppercase not-italic tracking-wider text-[#173f9e]">Copy</i>
</button>`
});

F({
  cat: "Buttons", slug: "btn-toggle", name: "Three-state toggle", seed: 23,
  note: "Off / Auto / On in one sliding control, with the thumb moving to the chosen label.",
  html: (v) => `<div class="${v.c}" role="group" aria-label="Power mode">
  <i class="${v.c}-thumb"></i>
  <button type="button">Off</button><button type="button" class="on">Auto</button><button type="button">On</button>
</div>`,
  css: (v) => `.${v.c}{position:relative;display:inline-flex;background:#f1e7cb;border:1px solid #e5d8b8;border-radius:${R(v)};padding:3px;
  font-family:"Inter",system-ui,sans-serif;isolation:isolate}
.${v.c}-thumb{position:absolute;top:3px;bottom:3px;left:3px;width:52px;border-radius:calc(${R(v)} - 2px);background:var(--accent);
  box-shadow:0 4px 12px -5px var(--accent-glow);transition:transform ${DR(v)} ${EZ(v)},width ${DR(v)} ${EZ(v)};z-index:-1}
.${v.c} button{position:relative;border:0;background:none;font:inherit;font-size:11.5px;font-weight:600;color:#6b6355;
  padding:6px 14px;border-radius:calc(${R(v)} - 2px);cursor:pointer;transition:color ${DR(v)};white-space:nowrap}
.${v.c} button.on{color:var(--accent-ink)}
.${v.c} button:hover{color:#17191f}
.${v.c} button.on:hover{color:var(--accent-ink)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), thumb = box.querySelector(".${v.c}-thumb");
var btns = [].slice.call(box.querySelectorAll("button"));
function pick(i){
  btns.forEach(function(b, n){ b.classList.toggle("on", n === i); b.setAttribute("aria-pressed", n === i); });
  var b = btns[i];
  thumb.style.width = b.offsetWidth + "px";
  thumb.style.transform = "translateX(" + (b.offsetLeft - 3) + "px)";
}
btns.forEach(function(b, i){ b.addEventListener("click", function(){ pick(i); }); });
requestAnimationFrame(function(){ pick(1); });`,
  tw: (v) => `<div class="inline-flex rounded-xl border border-[#e5d8b8] bg-[#f1e7cb] p-1 text-[11.5px] font-semibold">
  <button class="rounded-lg px-3.5 py-1.5 text-[#6b6355]">Off</button>
  <button class="rounded-lg bg-[#1d4ed8] px-3.5 py-1.5 text-white">Auto</button>
  <button class="rounded-lg px-3.5 py-1.5 text-[#6b6355]">On</button>
</div>`
});

F({
  cat: "Cursor & Trails", slug: "cur-elastic", name: "Elastic ring", seed: 21,
  note: "The ring stretches along the direction of travel and snaps back when the pointer stops.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-ring"></span>
  <span class="${v.c}-hint">elastic ring</span>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;height:180px;border-radius:${R(v)};border:1px solid #e8dcc3;overflow:hidden;
  background:radial-gradient(circle at 50% 50%,#fffdf6,#f4ead4);cursor:none;font-family:"Inter",system-ui,sans-serif}
.${v.c}-ring{position:absolute;left:0;top:0;width:26px;height:26px;border-radius:50%;border:1.5px solid var(--accent);
  pointer-events:none;transform:translate(-50%,-50%);transition:width .18s ${EZ(v)},height .18s ${EZ(v)},border-color .2s;
  box-shadow:0 0 0 0 var(--accent-glow)}
.${v.c}-hint{position:absolute;left:12px;bottom:9px;font-size:10px;letter-spacing:.12em;text-transform:uppercase;color:#b3a68c}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), ring = box.querySelector(".${v.c}-ring");
var x = 60, y = 60, tx = 60, ty = 60, raf = 0;
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  tx = e.clientX - r.left; ty = e.clientY - r.top;
});
function frame(){
  raf = requestAnimationFrame(frame);
  if(!box.isConnected){ cancelAnimationFrame(raf); return; }
  var dx = tx - x, dy = ty - y;
  x += dx * .16; y += dy * .16;
  var speed = Math.min(1, Math.hypot(dx, dy) / 60);
  var angle = Math.atan2(dy, dx) * 180 / Math.PI;
  var stretch = 1 + speed * .9;
  ring.style.transform = "translate(" + x + "px," + y + "px) translate(-50%,-50%) rotate(" + angle + "deg) scale(" + stretch + "," + (1 / stretch).toFixed(3) + ")";
  ring.style.opacity = .4 + (1 - speed) * .6;
}
frame();`,
  tw: (v) => `<div class="relative h-[180px] w-full cursor-none overflow-hidden rounded-xl border border-[#e8dcc3] bg-[radial-gradient(circle_at_50%_50%,#fffdf6,#f4ead4)]">
  <span class="absolute left-1/2 top-1/2 size-[26px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#1d4ed8]"></span>
</div>`
});

F({
  cat: "Cursor & Trails", slug: "cur-beam", name: "Spotlight beam", seed: 22,
  note: "A beam of accent light cuts through the dark and follows the pointer across the panel.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-beam"></span>
  <div class="${v.c}-txt"><strong>Beam</strong><span>move to sweep the light</span></div>
</div>`,
  css: (v) => `.${v.c}{--x:50%;--y:50%;position:relative;width:100%;height:185px;border-radius:${R(v)};overflow:hidden;
  background:#0b0f16;cursor:crosshair;font-family:"Inter",system-ui,sans-serif;isolation:isolate}
.${v.c}-beam{position:absolute;inset:-40%;z-index:-1;pointer-events:none;
  background:conic-gradient(from 200deg at var(--x) var(--y),transparent 0deg,var(--accent-glow) 18deg,rgba(255,255,255,.22) 26deg,var(--accent-glow) 34deg,transparent 52deg);
  filter:blur(10px);opacity:.85;transition:opacity ${DR(v)}}
.${v.c}:hover .${v.c}-beam{opacity:1}
.${v.c}-txt{position:absolute;left:16px;bottom:14px;display:flex;flex-direction:column;gap:2px}
.${v.c}-txt strong{font-size:16px;color:#fffdf6;letter-spacing:-.01em}
.${v.c}-txt span{font-size:10.5px;color:rgba(255,253,246,.42)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  box.style.setProperty("--x", ((e.clientX - r.left) / r.width * 100).toFixed(2) + "%");
  box.style.setProperty("--y", ((e.clientY - r.top) / r.height * 100).toFixed(2) + "%");
});`,
  tw: (v) => `<div class="relative h-[185px] w-full overflow-hidden rounded-xl bg-[#0b0f16]">
  <span class="absolute inset-0 bg-[conic-gradient(from_200deg_at_50%_50%,transparent,rgba(29,78,216,.42)_18deg,rgba(255,255,255,.22)_26deg,rgba(29,78,216,.42)_34deg,transparent_52deg)] blur-md"></span>
  <div class="absolute bottom-3.5 left-4"><strong class="block text-base text-white">Beam</strong><span class="text-[10.5px] text-white/40">move to sweep</span></div>
</div>`
});
