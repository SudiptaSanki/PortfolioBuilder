import { R, EZ, DR, F } from "../core/engine.js";

/* ===================== TEXT EFFECTS & ANIMATIONS =====================
   Type pieces that move: split reveals, typewriters, scrambles,
   marquees, gradient and 3D treatments. Every piece reads its headline
   from v.text when a caller supplies one (the Page Lab does), so the
   same component animates any headline without breaking its split.
   ==================================================================== */

const TX_INK = "#17191f", TX_SURF = "#fffdf6", TX_LINE = "#e8dcc3", TX_MUTED = "#6b6355";

/* Panel skin, or bare type when the Page Lab uses the piece as a hero. */
function txBox(v, extra) {
  var skin = v.bare
    ? "padding:0;border:0;background:none;box-shadow:none;max-width:min(100%,940px);"
    : "padding:22px 24px 24px;border:1px solid " + TX_LINE + ";background:" + TX_SURF +
      ";border-radius:" + R(v) + ";box-shadow:0 2px 6px rgba(23,25,31,.05);max-width:430px;";
  return "position:relative;width:100%;" + skin +
    "font-family:\"Inter\",system-ui,sans-serif;overflow:hidden;" + (extra || "");
}
function txSize(v) {
  if (v.bare) return "clamp(34px,5.4vw,64px)";
  return v.sz === "sm" ? "24px" : v.sz === "lg" ? "38px" : "30px";
}
function txKick(v) {
  return v.bare ? "display:none" : "display:block";
}
/* Headline colour treatments, driven by the variant's treatment axis. */
function txInk(v) {
  switch (v.t) {
    case "soft": return "color:var(--accent)";
    case "gradient": return "background:linear-gradient(120deg,var(--accent),var(--accent-dark));-webkit-background-clip:text;background-clip:text;color:transparent";
    case "outline": return "color:transparent;-webkit-text-stroke:1.4px #17191f;text-stroke:1.4px #17191f";
    case "glow": return "color:var(--accent);text-shadow:0 0 26px var(--accent-glow)";
    case "duotone": return "background:linear-gradient(120deg,#17191f 30%,var(--accent));-webkit-background-clip:text;background-clip:text;color:transparent";
    case "ghost": return "color:#8a8272";
    case "frost": return "color:var(--accent-dark);opacity:.9";
    case "ink": return "color:#17191f;font-weight:800";
    default: return "color:#17191f";
  }
}
const TX_TEXT = (v, fallback) => {
  var t = v.text == null ? "" : String(v.text).replace(/\s+/g, " ").trim();
  return t || fallback;
};

F({
  cat: "Text Effects & Animations", slug: "tx-split", name: "Split-word reveal", seed: 61,
  note: "The headline assembles itself word by word — each word rises out of its own mask on a stagger.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Design that moves people");
    var words = T.split(" ").map(function (w, i) {
      return `<span class="${v.c}-w"><i style="animation-delay:${(i * 0.075 + 0.06).toFixed(3)}s">${w}</i></span>`;
    }).join(" ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Kinetic · words</span>
  <h3 class="${v.c}-t">${words}</h3>
  <p class="${v.c}-note">Every word arrives from below, one after another.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.07;letter-spacing:-.03em;font-weight:700;${txInk(v)}}
.${v.c}-w{display:inline-block;overflow:hidden;vertical-align:bottom;padding-bottom:.1em;margin-right:.2em}
.${v.c}-w i{display:inline-block;font-style:normal;transform:translateY(118%);animation:${v.c}-up ${DR(v)} ${EZ(v)} forwards}
@keyframes ${v.c}-up{from{transform:translateY(118%)}to{transform:translateY(0)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;line-height:1.55;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
${v.bare ? `.${v.c}-note{display:none}` : ""}
@media (prefers-reduced-motion:reduce){.${v.c}-w i{transform:none;animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("mouseenter", function(){
  box.querySelectorAll(".${v.c}-w i").forEach(function(el){ el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
});
box.addEventListener("click", function(){
  box.querySelectorAll(".${v.c}-w i").forEach(function(el){ el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
});`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Kinetic · words</span>
  <h3 class="m-0 text-[30px] font-bold leading-[1.07] tracking-[-0.03em] text-[#17191f]">Design that<br>moves people</h3>
  <p class="mb-0 mt-3 text-xs leading-relaxed text-[#6b6355]">Every word arrives from below, one after another.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-chars", name: "Character cascade", seed: 62,
  note: "Letters drop in one by one with a slight rotation, then settle into a clean line of type.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Letter by letter");
    var chars = T.split("").map(function (ch, i) {
      if (ch === " ") return " ";
      return `<span style="animation-delay:${(i * 0.032 + 0.04).toFixed(3)}s">${ch}</span>`;
    }).join("");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Kinetic · characters</span>
  <h3 class="${v.c}-t">${chars}</h3>
  <p class="${v.c}-note">${T.length} characters, 32 ms apart.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.1;letter-spacing:-.02em;font-weight:700;${txInk(v)}}
.${v.c}-t span{display:inline-block;transform-origin:50% 100%;animation:${v.c}-drop ${DR(v)} ${EZ(v)} backwards}
@keyframes ${v.c}-drop{0%{opacity:0;transform:translateY(-.5em) rotate(-7deg) scale(.9)}100%{opacity:1;transform:none}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t span{animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
function again(){ box.querySelectorAll(".${v.c}-t span").forEach(function(el){ el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; }); }
box.addEventListener("mouseenter", again); box.addEventListener("click", again);`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Kinetic · characters</span>
  <h3 class="m-0 text-[30px] font-bold leading-tight tracking-[-0.02em] text-[#17191f]">Letter by letter</h3>
  <p class="mb-0 mt-3 text-xs text-[#6b6355]">17 characters, 32 ms apart.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-type", name: "Typewriter with cursor", seed: 63,
  note: "A blunt caret types the line out, holds, deletes it and starts again on the next phrase.",
  textCap: true,
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-kick">Terminal · typing</span>
  <h3 class="${v.c}-t"><span class="${v.c}-out"></span><span class="${v.c}-caret" aria-hidden="true"></span></h3>
  <p class="${v.c}-note">Retypes itself, forever, at 46 ms a character.</p>
</div>`,
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.16;letter-spacing:-.02em;font-weight:700;${txInk(v)};min-height:1.25em}
.${v.c}-caret{display:inline-block;width:2px;height:.92em;margin-left:3px;vertical-align:-.12em;background:var(--accent);animation:${v.c}-blink 1s steps(1) infinite}
@keyframes ${v.c}-blink{0%,49%{opacity:1}50%,100%{opacity:0}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-caret{animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), out = box.querySelector(".${v.c}-out");
var custom = box.getAttribute("data-text") || "";
var lines = [${JSON.stringify(TX_TEXT(v, "Built for the people who ship"))}, ${JSON.stringify(TX_TEXT(v, "Fast, quiet, dependable"))}, ${JSON.stringify(TX_TEXT(v, "Made to be copied"))}];
if (custom) lines = [custom];
var li = 0, ci = 0, dir = 1, timer = null;
function tick(){
  var line = lines[li];
  ci += dir;
  out.textContent = line.slice(0, Math.max(0, Math.min(line.length, ci)));
  var wait = dir > 0 ? 46 : 22;
  if (dir > 0 && ci >= line.length) { dir = -1; wait = 1500; }
  else if (dir < 0 && ci <= 0) { dir = 1; li = (li + 1) % lines.length; wait = 260; }
  timer = setTimeout(tick, wait);
}
if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) { out.textContent = lines[0]; }
else tick();
if (!box.isConnected) clearTimeout(timer);`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Terminal · typing</span>
  <h3 class="m-0 text-[30px] font-bold leading-tight text-[#17191f]">Built for the people who ship|</h3>
  <p class="mb-0 mt-3 text-xs text-[#6b6355]">Retypes itself, forever, at 46 ms a character.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-scramble", name: "Cipher decode text", seed: 64,
  note: "Random glyphs churn in each slot and resolve left to right into the real words, like a decoder.",
  textCap: true,
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-kick">Decrypt · glyphs</span>
  <h3 class="${v.c}-t" data-text="${TX_TEXT(v, "Signal locked")}">${TX_TEXT(v, "Signal locked")}</h3>
  <p class="${v.c}-note">Hover to run the decode again.</p>
</div>`,
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-family:"IBM Plex Mono",ui-monospace,monospace;font-size:calc(${txSize(v)} * .86);line-height:1.16;letter-spacing:.02em;font-weight:500;${txInk(v)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), tx = box.querySelector(".${v.c}-t");
var target = tx.getAttribute("data-text") || tx.textContent, glyphs = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%&*+/", iv = null;
function run(){
  clearInterval(iv);
  var step = 0;
  iv = setInterval(function(){
    tx.textContent = target.split("").map(function(ch, i){
      if (ch === " ") return " ";
      return i < step ? target[i] : glyphs[Math.floor(Math.random() * glyphs.length)];
    }).join("");
    step += 0.62;
    if (step >= target.length) { tx.textContent = target; clearInterval(iv); }
  }, 30);
}
if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) run();
box.addEventListener("mouseenter", run); box.addEventListener("click", run);`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Decrypt · glyphs</span>
  <h3 class="m-0 font-mono text-[26px] font-medium leading-tight text-[#17191f]">Signal locked</h3>
  <p class="mb-0 mt-3 text-xs text-[#6b6355]">Hover to run the decode again.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-shimmer", name: "Gradient shimmer text", seed: 65,
  note: "A soft light band sweeps across gradient-filled type, like light moving over foil.",
  textCap: true,
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-kick">Foil · shimmer</span>
  <h3 class="${v.c}-t">${TX_TEXT(v, "Quietly premium")}</h3>
  <p class="${v.c}-note">A moving highlight over a clipped gradient.</p>
</div>`,
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.08;letter-spacing:-.03em;font-weight:700;${txInk(v)};
  background-image:linear-gradient(100deg,var(--accent-dark) 0%,var(--accent) 26%,#ffffff 44%,var(--accent) 62%,var(--accent-dark) 100%);
  background-size:260% 100%;-webkit-background-clip:text;background-clip:text;color:transparent;
  animation:${v.c}-shine ${v.mo === "swift" ? "2.6s" : v.mo === "spring" ? "4.4s" : "3.4s"} linear infinite}
@keyframes ${v.c}-shine{0%{background-position:180% 0}100%{background-position:-80% 0}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t{animation:none;background-position:40% 0}}`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Foil · shimmer</span>
  <h3 class="m-0 bg-[linear-gradient(100deg,#173f9e,#1d4ed8_26%,#fff_44%,#1d4ed8_62%,#173f9e)] bg-[length:260%_100%] bg-clip-text text-[30px] font-bold leading-tight tracking-[-0.03em] text-transparent">Quietly premium</h3>
  <p class="mb-0 mt-3 text-xs text-[#6b6355]">A moving highlight over a clipped gradient.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-wave", name: "Sine wave letters", seed: 66,
  note: "Letters ride a slow sine wave, each one a beat behind its neighbour.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Ripple");
    var chars = T.split("").map(function (ch, i) {
      if (ch === " ") return `<span class="${v.c}-sp"> </span>`;
      return `<span style="animation-delay:${((i % 14) * 0.085).toFixed(3)}s">${ch}</span>`;
    }).join("");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Wave · sine</span>
  <h3 class="${v.c}-t">${chars}</h3>
  <p class="${v.c}-note">Height offset follows a 14-letter cycle.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.2;letter-spacing:-.01em;font-weight:700;${txInk(v)}}
.${v.c}-t span{display:inline-block;animation:${v.c}-bob ${v.mo === "spring" ? "1.5s" : v.mo === "swift" ? "1.1s" : "2.1s"} ${EZ(v)} infinite}
.${v.c}-sp{width:.28em}
@keyframes ${v.c}-bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-.22em)}}
.${v.c}-note{margin:14px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t span{animation:none}}`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Wave · sine</span>
  <h3 class="m-0 text-[30px] font-bold leading-tight tracking-[-0.01em] text-[#17191f]">R i p p l e</h3>
  <p class="mb-0 mt-3.5 text-xs text-[#6b6355]">Height offset follows a 14-letter cycle.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-glitch", name: "Chromatic glitch text", seed: 67,
  note: "Two offset colour copies of the word jitter apart for a few frames, then snap back into register.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "SYSTEM FAULT");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Glitch · rgb split</span>
  <h3 class="${v.c}-t" data-t="${T}">${T}</h3>
  <p class="${v.c}-note">RGB channels slip for 240 ms every 3 s.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{position:relative;margin:0;font-size:calc(${txSize(v)} * .92);line-height:1.1;letter-spacing:-.01em;font-weight:800;color:#17191f;text-transform:none}
.${v.c}-t::before,.${v.c}-t::after{content:attr(data-t);position:absolute;left:0;top:0;width:100%;pointer-events:none}
.${v.c}-t::before{color:var(--accent);mix-blend-mode:screen;animation:${v.c}-g1 3s steps(1) infinite}
.${v.c}-t::after{color:#e11d48;mix-blend-mode:screen;animation:${v.c}-g2 3s steps(1) infinite}
@keyframes ${v.c}-g1{0%,88%,100%{transform:none;opacity:0}89%{transform:translate(-2px,1px);opacity:.9}93%{transform:translate(2px,-1px);opacity:.75}97%{transform:none;opacity:0}}
@keyframes ${v.c}-g2{0%,90%,100%{transform:none;opacity:0}91%{transform:translate(3px,-1px);opacity:.85}95%{transform:translate(-1px,2px);opacity:.6}98%{transform:none;opacity:0}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t::before,.${v.c}-t::after{animation:none;opacity:0}}`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Glitch · rgb split</span>
  <h3 class="m-0 text-[28px] font-extrabold leading-tight text-[#17191f]">SYSTEM FAULT</h3>
  <p class="mb-0 mt-3 text-xs text-[#6b6355]">RGB channels slip for 240 ms every 3 s.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-swap", name: "Rotating word swap", seed: 68,
  note: "One word in the line rolls up and out while the next rolls in from below, on a loop.",
  textCap: true,
  html: (v) => {
    var words = [TX_TEXT(v, "craft"), "detail", "speed", "taste"];
    if (v.text) words = [TX_TEXT(v, ""), "detail", "speed", "taste"].filter(Boolean);
    var uniq = [];
    words.forEach(function (w) { if (w && uniq.indexOf(w) === -1) uniq.push(w); });
    if (uniq.length < 2) uniq.push("craft");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Loop · word swap</span>
  <h3 class="${v.c}-t">We build for <span class="${v.c}-win">${uniq.map(function (w) { return `<i>${w}</i>`; }).join("")}</span></h3>
  <p class="${v.c}-note">${uniq.length} words on a ${uniq.length * 1.9}s cycle.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.16;letter-spacing:-.03em;font-weight:700;${txInk(v)}}
.${v.c}-win{display:inline-block;position:relative;height:1.16em;overflow:hidden;vertical-align:bottom;color:var(--accent)}
.${v.c}-win i{display:block;font-style:normal;height:1.16em;line-height:1.16em;animation:${v.c}-roll 7.6s cubic-bezier(.65,0,.35,1) infinite}
.${v.c}-win i:nth-child(2){animation-delay:1.9s}
.${v.c}-win i:nth-child(3){animation-delay:3.8s}
.${v.c}-win i:nth-child(4){animation-delay:5.7s}
@keyframes ${v.c}-roll{0%{transform:translateY(0)}18%{transform:translateY(-100%)}100%{transform:translateY(-100%)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-win i{animation:none}}`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Loop · word swap</span>
  <h3 class="m-0 text-[30px] font-bold leading-tight tracking-[-0.03em] text-[#17191f]">We build for <span class="text-[#1d4ed8]">craft</span></h3>
  <p class="mb-0 mt-3 text-xs text-[#6b6355]">4 words on a 7.6s cycle.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-highlight", name: "Highlighter sweep", seed: 69,
  note: "A marker band fills in behind the words from left to right, the way you'd mark up a page.",
  textCap: true,
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-kick">Marker · sweep</span>
  <h3 class="${v.c}-t">The parts that <em>actually matter</em></h3>
  <p class="${v.c}-note">Hover to re-run the highlight.</p>
</div>`,
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.5;letter-spacing:-.03em;font-weight:700;color:#17191f}
.${v.c}-t em{font-style:normal;background-image:linear-gradient(var(--accent-soft),var(--accent-soft));background-repeat:no-repeat;
  background-size:0% .62em;background-position:0 78%;animation:${v.c}-mark ${v.mo === "swift" ? ".8s" : "1.4s"} ${EZ(v)} .3s forwards;padding:0 .04em}
@keyframes ${v.c}-mark{to{background-size:100% .62em}}
.${v.c}-note{margin:10px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t em{background-size:100% .62em;animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), em = box.querySelector(".${v.c}-t em");
function again(){ em.style.animation = "none"; void em.offsetWidth; em.style.animation = ""; }
box.addEventListener("mouseenter", again); box.addEventListener("click", again);`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Marker · sweep</span>
  <h3 class="m-0 text-[30px] font-bold leading-relaxed tracking-[-0.03em] text-[#17191f]">The parts that <em class="bg-[#e6ebfb] not-italic">actually matter</em></h3>
  <p class="mb-0 mt-2.5 text-xs text-[#6b6355]">Hover to re-run the highlight.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-3d", name: "3D extruded headline", seed: 70,
  note: "Stacked text shadows give the word real depth; the pointer tips it in perspective.",
  textCap: true,
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-kick">Depth · extruded</span>
  <div class="${v.c}-stage"><h3 class="${v.c}-t">${TX_TEXT(v, "DEPTH")}</h3></div>
  <p class="${v.c}-note">Move the pointer to tilt the stack.</p>
</div>`,
  css: (v) => `.${v.c}{${txBox(v)};perspective:700px}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-stage{transform-style:preserve-3d;transition:transform .3s ${EZ(v)}}
.${v.c}-t{margin:0;font-size:calc(${txSize(v)} * 1.16);line-height:1;letter-spacing:.02em;font-weight:900;color:var(--accent);text-transform:uppercase;
  text-shadow:1px 1px 0 var(--accent-dark),2px 2px 0 var(--accent-dark),3px 3px 0 var(--accent-dark),4px 4px 0 var(--accent-dark),5px 5px 0 var(--accent-dark),6px 6px 0 var(--accent-dark),7px 7px 0 var(--accent-dark),8px 8px 14px rgba(23,25,31,.32)}
.${v.c}-note{margin:14px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), stage = box.querySelector(".${v.c}-stage");
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  var x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
  stage.style.transform = "rotateY(" + (x * 22).toFixed(1) + "deg) rotateX(" + (-y * 18).toFixed(1) + "deg)";
});
box.addEventListener("mouseleave", function(){ stage.style.transform = ""; });`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Depth · extruded</span>
  <h3 class="m-0 text-[34px] font-black uppercase leading-none tracking-[0.02em] text-[#1d4ed8] [text-shadow:1px_1px_0_#173f9e,2px_2px_0_#173f9e,3px_3px_0_#173f9e,4px_4px_0_#173f9e,5px_5px_0_#173f9e,6px_6px_0_#173f9e,7px_7px_0_#173f9e]">DEPTH</h3>
  <p class="mb-0 mt-3.5 text-xs text-[#6b6355]">Move the pointer to tilt the stack.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-blur", name: "Blur-in focus text", seed: 71,
  note: "The line starts out of focus and pulls into crisp type, then blurs again when you leave it.",
  textCap: true,
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-kick">Focus · blur</span>
  <h3 class="${v.c}-t">${TX_TEXT(v, "Sharpening up")}</h3>
  <p class="${v.c}-note">Filter blur 14 px → 0 over the motion curve.</p>
</div>`,
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.1;letter-spacing:-.03em;font-weight:700;${txInk(v)};
  animation:${v.c}-focus ${v.mo === "swift" ? ".9s" : "1.5s"} ${EZ(v)} both;transition:filter .5s ${EZ(v)},opacity .5s}
@keyframes ${v.c}-focus{from{filter:blur(14px);opacity:.15;letter-spacing:.06em}to{filter:blur(0);opacity:1}}
.${v.c}:hover .${v.c}-t{filter:blur(0);opacity:1}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t{animation:none}}`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Focus · blur</span>
  <h3 class="m-0 text-[30px] font-bold leading-tight tracking-[-0.03em] text-[#17191f]">Sharpening up</h3>
  <p class="mb-0 mt-3 text-xs text-[#6b6355]">Filter blur 14 px → 0 over the motion curve.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-weight", name: "Variable weight hover", seed: 72,
  note: "Each word thickens toward 900 on hover while its neighbours thin out — optical weight as feedback.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Weight follows attention");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Variable · wght</span>
  <h3 class="${v.c}-t">${T.split(" ").map(function (w) { return `<span>${w}</span>`; }).join(" ")}</h3>
  <p class="${v.c}-note">Hover any word.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.16;letter-spacing:-.03em;color:#17191f;display:flex;flex-wrap:wrap;gap:0 .28em}
.${v.c}-t span{font-weight:400;font-variation-settings:"wght" 400;transition:font-weight .4s ${EZ(v)},font-variation-settings .4s ${EZ(v)},color .3s,letter-spacing .3s;cursor:default}
.${v.c}-t:hover span{color:#a2988a}
.${v.c}-t span:hover{font-weight:900;font-variation-settings:"wght" 900;color:var(--accent);letter-spacing:-.02em}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t span{transition:none}}`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Variable · wght</span>
  <h3 class="m-0 flex flex-wrap gap-x-[0.28em] text-[30px] leading-tight tracking-[-0.03em] text-[#17191f]"><span class="font-normal transition-all hover:font-black hover:text-[#1d4ed8]">Weight</span><span class="font-normal transition-all hover:font-black hover:text-[#1d4ed8]">follows</span><span class="font-normal transition-all hover:font-black hover:text-[#1d4ed8]">attention</span></h3>
  <p class="mb-0 mt-3 text-xs text-[#6b6355]">Hover any word.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-marquee", name: "Kinetic marquee ticker", seed: 73,
  note: "A single line of type runs forever along a track, pausing when you point at it.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Design · Build · Ship · Repeat");
    var run = `<span class="${v.c}-run">${T} <i>✦</i> </span>`;
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Ticker · continuous</span>
  <div class="${v.c}-track">${run.repeat(6)}</div>
  <p class="${v.c}-note">Duplicated track, translateX −50%, linear loop.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)};padding:20px 0 18px}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin:0 0 10px;padding:0 24px}
.${v.c}-track{display:flex;width:max-content;white-space:nowrap;animation:${v.c}-run ${v.mo === "swift" ? "9s" : v.mo === "spring" ? "18s" : "13s"} linear infinite}
.${v.c}:hover .${v.c}-track{animation-play-state:paused}
.${v.c}-run{font-size:calc(${txSize(v)} * .72);line-height:1.3;font-weight:800;letter-spacing:-.015em;text-transform:uppercase;${txInk(v)};margin-right:.6em}
.${v.c}-run i{font-style:normal;color:var(--accent);padding:0 .1em}
@keyframes ${v.c}-run{from{transform:translateX(0)}to{transform:translateX(-50%)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};padding:0 24px;${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-track{animation:none}}`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] py-5 shadow-sm">
  <span class="mb-2.5 block px-6 text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Ticker · continuous</span>
  <div class="flex w-max whitespace-nowrap"><span class="text-[22px] font-extrabold uppercase tracking-[-0.015em] text-[#17191f]">Design · Build · Ship · Repeat ✦ </span></div>
  <p class="mb-0 mt-3 px-6 text-xs text-[#6b6355]">Duplicated track, translateX −50%, linear loop.</p>
</div>`
});

F({
  cat: "Text Effects & Animations", slug: "tx-mask", name: "Gradient wipe headline", seed: 74,
  note: "The top half of the word is a gradient, the bottom half is ink, and the seam wipes across.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Half light, half ink");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Wipe · clipped</span>
  <h3 class="${v.c}-t" data-t="${T}">${T}</h3>
  <p class="${v.c}-note">Two clipped copies, one seam.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{position:relative;margin:0;font-size:${txSize(v)};line-height:1.1;letter-spacing:-.03em;font-weight:800;color:#17191f}
.${v.c}-t::after{content:attr(data-t);position:absolute;left:0;top:0;width:100%;
  background:linear-gradient(90deg,var(--accent),var(--accent-dark));-webkit-background-clip:text;background-clip:text;color:transparent;
  clip-path:inset(0 100% 0 0);animation:${v.c}-wipe ${v.mo === "swift" ? "1.6s" : "2.6s"} ${EZ(v)} .25s forwards}
@keyframes ${v.c}-wipe{to{clip-path:inset(0 0 0 0)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t::after{clip-path:inset(0 0 0 0);animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), t = box.querySelector(".${v.c}-t");
function again(){ var a = t.style.animation; t.style.animation = "none"; void t.offsetWidth; t.style.animation = a; }
box.addEventListener("mouseenter", again); box.addEventListener("click", again);`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Wipe · clipped</span>
  <h3 class="m-0 text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-[#17191f]">Half light, half ink</h3>
  <p class="mb-0 mt-3 text-xs text-[#6b6355]">Two clipped copies, one seam.</p>
</div>`
});

/* ====================================================================
   Text reveal families, round two — clip curtains, line masks, hinges,
   slot reels, irises, elastic pops, ink dissolves and split doors.
   Each piece takes v.text from the Page Lab, replays on hover/click,
   and bows out under prefers-reduced-motion.
   ==================================================================== */

/* Motion-aware duration: the same reveal runs quicker or lazier. */
function TXD(v, base) {
  var f = v.mo === "swift" ? 0.74 : v.mo === "spring" ? 1.18 : 1;
  return (Math.round(base * f * 100) / 100) + "s";
}
function txWords(T) { return String(T).split(/\s+/).filter(Boolean); }
/* Split a headline into balanced lines of at most `per` words. */
function txLines(T, per) {
  var w = txWords(T), out = [], n = per || 3;
  if (w.length < 2) return [T];
  for (var i = 0; i < w.length; i += n) out.push(w.slice(i, i + n).join(" "));
  return out;
}
/* How many words fit on a line for a given type size. */
function txPer(v) { return v.sz === "lg" ? 2 : v.sz === "sm" ? 4 : 3; }
function txReplay(v, sels) {
  var parts = sels.map(function (s) { return `box.querySelector(".${v.c}${s}")`; }).join(", ");
  return `var box = root.querySelector(".${v.c}");
var bits = [${parts}];
function again(){
  bits.forEach(function(el){
    if(!el) return; el.style.animation = "none"; void el.offsetWidth; el.style.animation = "";
  });
}
box.addEventListener("mouseenter", again);
box.addEventListener("click", again);`;
}

/* 1 — Clip-path curtain + travelling accent bar ---------------------- */
var TX_CURTAIN = {
  round: {
    to: "inset(0 0 0 0)",
    bar: "left:0;right:0;bottom:0;height:100%;background:linear-gradient(to top,var(--accent) 0 2px,transparent 2px)",
    b0: "translateY(0)", b1: "translateY(-100%)"
  },
  sharp: {
    to: "inset(0 0 0 0)",
    bar: "top:0;bottom:0;left:0;width:100%;background:linear-gradient(to right,transparent calc(100% - 2px),var(--accent) calc(100% - 2px))",
    b0: "translateX(-100%)", b1: "translateX(0)"
  },
  squircle: {
    to: "polygon(0 0,130% 0,100% 100%,0 100%)",
    bar: "inset:0;background:linear-gradient(102deg,transparent calc(50% - 1px),var(--accent) calc(50% - 1px),var(--accent) calc(50% + 1px),transparent calc(50% + 1px))",
    b0: "translateX(-50%)", b1: "translateX(50%)"
  },
  soft: {
    to: "inset(0 0 0 0)",
    bar: "left:0;right:0;top:0;height:100%;background:linear-gradient(to bottom,var(--accent) 0 2px,transparent 2px)",
    b0: "translateY(0)", b1: "translateY(100%)"
  }
};
var TX_CURTAIN_FROM = {
  round: "inset(100% 0 0 0)",
  sharp: "inset(0 100% 0 0)",
  squircle: "polygon(0 0,0 0,0 100%,0 100%)",
  soft: "inset(0 0 100% 0)"
};

F({
  cat: "Text Effects & Animations", slug: "txt-curtain", name: "Clip-path curtain reveal", seed: 81,
  note: "A hard edge crosses the headline and leaves clean type behind it, an accent bar riding the cut.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Pulled into the light");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Curtain · clip-path</span>
  <div class="${v.c}-stage">
    <h3 class="${v.c}-t">${T}</h3>
    <i class="${v.c}-bar" aria-hidden="true"></i>
  </div>
  <p class="${v.c}-note">One inset clip, one travelling edge.</p>
</div>`;
  },
  css: (v) => {
    var a = TX_CURTAIN[v.sh] || TX_CURTAIN.round;
    var from = TX_CURTAIN_FROM[v.sh] || TX_CURTAIN_FROM.round;
    return `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-stage{position:relative;display:block;overflow:hidden;padding:2px 0}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.06;letter-spacing:-.035em;font-weight:800;${txInk(v)};
  clip-path:${from};animation:${v.c}-clip ${TXD(v, 1.15)} ${EZ(v)} .08s forwards}
@keyframes ${v.c}-clip{to{clip-path:${a.to}}}
.${v.c}-bar{position:absolute;pointer-events:none;${a.bar};transform:${a.b0};opacity:0;
  animation:${v.c}-bar ${TXD(v, 1.15)} ${EZ(v)} .08s forwards}
@keyframes ${v.c}-bar{0%{transform:${a.b0};opacity:0}14%{opacity:1}72%{opacity:1}100%{transform:${a.b1};opacity:0}}
.${v.c}-note{margin:12px 0 0;font-size:12px;line-height:1.55;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t{clip-path:none;animation:none}.${v.c}-bar{display:none}}`;
  },
  wire: (v) => txReplay(v, ["-t", "-bar"]),
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Curtain · clip-path</span>
  <div class="relative overflow-hidden py-0.5">
    <h3 class="m-0 text-[30px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#17191f] [clip-path:inset(0_0_0_0)]">Pulled into the light</h3>
  </div>
  <p class="mb-0 mt-3 text-xs leading-relaxed text-[#6b6355]">One inset clip, one travelling edge.</p>
</div>`
});

/* 2 — Line-by-line mask reveal --------------------------------------- */
F({
  cat: "Text Effects & Animations", slug: "txt-line-mask", name: "Line-by-line mask reveal", seed: 82,
  note: "Each line sits in its own overflow-hidden slot and rises from the baseline on a stagger.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Three lines, one after another, lifting into place");
    var lines = txLines(T, txPer(v));
    var body = lines.map(function (l, i) {
      return `<span class="${v.c}-l"><i style="animation-delay:${(i * 0.11 + 0.08).toFixed(3)}s">${l}</i></span>`;
    }).join("\n    ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Mask · line by line</span>
  <h3 class="${v.c}-t">
    ${body}
  </h3>
  <i class="${v.c}-rule" aria-hidden="true"></i>
  <p class="${v.c}-note">${lines.length} slots, 110% travel, 110 ms apart.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:12px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.1;letter-spacing:-.035em;font-weight:800;color:#17191f;display:block}
.${v.c}-l{display:block;overflow:hidden;padding-bottom:.08em;margin-bottom:-.08em}
.${v.c}-l i{display:block;font-style:normal;${txInk(v)};transform:translateY(112%);animation:${v.c}-rise ${TXD(v, .78)} ${EZ(v)} both}
@keyframes ${v.c}-rise{from{transform:translateY(112%)}to{transform:translateY(0)}}
.${v.c}-rule{display:block;width:38px;height:2px;border-radius:2px;background:var(--accent);margin-top:14px;transform-origin:left center;
  animation:${v.c}-rule ${TXD(v, .62)} ${EZ(v)} .55s both}
@keyframes ${v.c}-rule{from{transform:scaleX(0)}to{transform:scaleX(1)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;line-height:1.55;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
${v.bare ? `.${v.c}-rule{margin-top:16px}` : ""}
@media (prefers-reduced-motion:reduce){.${v.c}-l i,.${v.c}-rule{animation:none;transform:none}}`,
  wire: (v) => txReplay(v, ["-l i", "-rule"]),
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-3 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Mask · line by line</span>
  <h3 class="m-0 text-[30px] font-extrabold leading-[1.1] tracking-[-0.035em] text-[#17191f]">
    <span class="block overflow-hidden pb-[0.08em]"><span class="block">Three lines, one</span></span>
    <span class="block overflow-hidden pb-[0.08em]"><span class="block">after another, lifting</span></span>
    <span class="block overflow-hidden pb-[0.08em]"><span class="block">into place</span></span>
  </h3>
  <p class="mb-0 mt-3 text-xs leading-relaxed text-[#6b6355]">3 slots, 110% travel, 110 ms apart.</p>
</div>`
});

/* 3 — 3D hinge / fold-down ------------------------------------------- */
F({
  cat: "Text Effects & Animations", slug: "txt-hinge-3d", name: "3D hinge fold-down reveal", seed: 83,
  note: "The headline is hinged at its top edge: each word folds down out of the ceiling of the panel.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Every word folds into place");
    var words = txWords(T).map(function (w, i) {
      return `<span style="animation-delay:${(i * 0.085 + 0.06).toFixed(3)}s">${w}</span>`;
    }).join(" ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Hinge · rotateX</span>
  <h3 class="${v.c}-t">${words}</h3>
  <p class="${v.c}-note">Origin at the top edge, 88° of travel.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;perspective:560px;perspective-origin:50% 0;font-size:${txSize(v)};line-height:1.1;
  letter-spacing:-.03em;font-weight:800;color:#17191f}
.${v.c}-t span{display:inline-block;${txInk(v)};transform-origin:top center;transform:rotateX(-88deg);opacity:0;
  backface-visibility:hidden;-webkit-backface-visibility:hidden;
  animation:${v.c}-fold ${TXD(v, .92)} ${EZ(v)} both}
@keyframes ${v.c}-fold{0%{transform:rotateX(-88deg);opacity:0}62%{opacity:1}100%{transform:rotateX(0);opacity:1}}
.${v.c}-note{margin:12px 0 0;font-size:12px;line-height:1.55;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t span{transform:none;opacity:1;animation:none}}`,
  wire: (v) => txReplay(v, ["-t span"]),
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Hinge · rotateX</span>
  <h3 class="m-0 text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-[#17191f]">Every word folds into place</h3>
  <p class="mb-0 mt-3 text-xs leading-relaxed text-[#6b6355]">Origin at the top edge, 88° of travel.</p>
</div>`
});

/* 4 — Slot-machine / flip-down reel ---------------------------------- */
F({
  cat: "Text Effects & Animations", slug: "txt-slot-flip", name: "Slot-machine word reel", seed: 84,
  note: "Each word rolls in like a slot reel: the duplicate above it drops away and snaps into focus.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Line up the words");
    var words = txWords(T).map(function (w, i) {
      return `<span class="${v.c}-w"><span class="${v.c}-r" style="animation-delay:${(i * 0.09 + 0.05).toFixed(3)}s"><b>${w}</b><b aria-hidden="true">${w}</b></span></span>`;
    }).join(" ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Reel · odometer</span>
  <h3 class="${v.c}-t">${words}</h3>
  <p class="${v.c}-note">Two copies per word, one window.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;display:flex;flex-wrap:wrap;gap:0 .26em;font-size:${txSize(v)};line-height:1.1;
  letter-spacing:-.03em;font-weight:800;color:#17191f}
.${v.c}-w{display:inline-block;height:1.14em;overflow:hidden;vertical-align:top}
.${v.c}-r{display:block;animation:${v.c}-roll ${TXD(v, .74)} ${EZ(v)} both}
.${v.c}-r b{display:block;height:1.14em;line-height:1.14em;font-weight:inherit;white-space:nowrap;${txInk(v)}}
@keyframes ${v.c}-roll{0%{transform:translateY(-50%);opacity:0;filter:blur(4px)}55%{opacity:1;filter:blur(0)}
  to{transform:translateY(0);opacity:1;filter:blur(0)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;line-height:1.55;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-r{animation:none}}`,
  wire: (v) => txReplay(v, ["-r"]),
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Reel · odometer</span>
  <h3 class="m-0 flex flex-wrap gap-x-[0.26em] text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-[#17191f]">
    <span class="inline-block h-[1.14em] overflow-hidden align-top"><span class="block"><b class="block h-[1.14em] font-extrabold leading-[1.14em]">Line</b></span></span><span class="inline-block h-[1.14em] overflow-hidden align-top"><span class="block"><b class="block h-[1.14em] font-extrabold leading-[1.14em]">up</b></span></span><span class="inline-block h-[1.14em] overflow-hidden align-top"><span class="block"><b class="block h-[1.14em] font-extrabold leading-[1.14em]">the</b></span></span><span class="inline-block h-[1.14em] overflow-hidden align-top"><span class="block"><b class="block h-[1.14em] font-extrabold leading-[1.14em]">words</b></span></span>
  </h3>
  <p class="mb-0 mt-3 text-xs leading-relaxed text-[#6b6355]">Two copies per word, one window.</p>
</div>`
});

/* 5 — Radial iris / spotlight ---------------------------------------- */
var TX_IRIS = { round: "50% 50%", sharp: "0% 50%", squircle: "50% 100%", soft: "50% 0%" };

F({
  cat: "Text Effects & Animations", slug: "txt-iris-reveal", name: "Radial iris reveal", seed: 85,
  note: "A circular aperture opens from one point and floods the headline with light and type.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Open the aperture");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Iris · circle()</span>
  <div class="${v.c}-stage">
    <h3 class="${v.c}-t">${T}</h3>
    <i class="${v.c}-ring" aria-hidden="true"></i>
  </div>
  <p class="${v.c}-note">circle(0% → 150%) from the ${v.sh === "sharp" ? "left edge" : v.sh === "squircle" ? "floor" : v.sh === "soft" ? "ceiling" : "centre"}.</p>
</div>`;
  },
  css: (v) => {
    var o = TX_IRIS[v.sh] || TX_IRIS.round;
    return `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-stage{position:relative;display:block;overflow:hidden;padding:2px 0}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.06;letter-spacing:-.035em;font-weight:800;${txInk(v)};
  clip-path:circle(0% at ${o});animation:${v.c}-iris ${TXD(v, 1.05)} ${EZ(v)} .06s forwards}
@keyframes ${v.c}-iris{to{clip-path:circle(150% at ${o})}}
.${v.c}-ring{position:absolute;left:${o.split(" ")[0]};top:${o.split(" ")[1]};width:72%;aspect-ratio:1/1;border-radius:50%;
  border:1.5px solid var(--accent);transform:translate(-50%,-50%) scale(.05);opacity:0;pointer-events:none;
  animation:${v.c}-ring ${TXD(v, 1.05)} ${EZ(v)} .06s forwards}
@keyframes ${v.c}-ring{0%{opacity:0;transform:translate(-50%,-50%) scale(.05)}35%{opacity:.7}
  100%{opacity:0;transform:translate(-50%,-50%) scale(1.35)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;line-height:1.55;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t{clip-path:none;animation:none}.${v.c}-ring{display:none}}`;
  },
  wire: (v) => txReplay(v, ["-t", "-ring"]),
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Iris · circle()</span>
  <div class="relative overflow-hidden py-0.5">
    <h3 class="m-0 text-[30px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#17191f] [clip-path:circle(150%_at_50%_50%)]">Open the aperture</h3>
  </div>
  <p class="mb-0 mt-3 text-xs leading-relaxed text-[#6b6355]">circle(0% → 150%) from the centre.</p>
</div>`
});

/* 6 — Elastic pop-in -------------------------------------------------- */
F({
  cat: "Text Effects & Animations", slug: "txt-elastic-pop", name: "Elastic pop-in words", seed: 86,
  note: "Every word snaps in on a spring curve — overshoot, a touch of rotation, then still.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Snap into place, then hold");
    var words = txWords(T).map(function (w, i) {
      return `<span style="animation-delay:${(i * 0.07 + 0.04).toFixed(3)}s">${w}</span>`;
    }).join(" ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Spring · overshoot</span>
  <h3 class="${v.c}-t">${words}</h3>
  <p class="${v.c}-note">cubic-bezier(.34, 1.56, .64, 1)</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.08;letter-spacing:-.03em;font-weight:800;color:#17191f}
.${v.c}-t span{display:inline-block;${txInk(v)};transform-origin:50% 80%;opacity:0;transform:scale(.55) rotate(-6deg);
  animation:${v.c}-pop ${TXD(v, .78)} cubic-bezier(.34,1.56,.64,1) both}
@keyframes ${v.c}-pop{0%{opacity:0;transform:scale(.55) rotate(-6deg)}70%{opacity:1}100%{opacity:1;transform:scale(1) rotate(0)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;line-height:1.55;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t span{opacity:1;transform:none;animation:none}}`,
  wire: (v) => txReplay(v, ["-t span"]),
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Spring · overshoot</span>
  <h3 class="m-0 text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-[#17191f]">Snap into place, then hold</h3>
  <p class="mb-0 mt-3 text-xs leading-relaxed text-[#6b6355]">cubic-bezier(.34, 1.56, .64, 1)</p>
</div>`
});

/* 7 — Ink bleed / focus dissolve -------------------------------------- */
F({
  cat: "Text Effects & Animations", slug: "txt-ink-dissolve", name: "Ink bleed focus dissolve", seed: 87,
  note: "Wide, blurred, spaced-out type tightens into crisp ink as if a lens found its focus.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Coming into focus");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Ink · blur to crisp</span>
  <h3 class="${v.c}-t">${T}</h3>
  <i class="${v.c}-under" aria-hidden="true"></i>
  <p class="${v.c}-note">blur(14px) · 0.18em · opacity 0 → all three at rest.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.08;font-weight:800;${txInk(v)};
  filter:blur(14px);opacity:0;letter-spacing:.18em;
  animation:${v.c}-focus ${TXD(v, 1.15)} cubic-bezier(.2,.7,.2,1) .06s forwards}
@keyframes ${v.c}-focus{0%{filter:blur(14px);opacity:0;letter-spacing:.18em}
  38%{opacity:.55;filter:blur(9px)}
  100%{filter:blur(0);opacity:1;letter-spacing:-.03em}}
.${v.c}-under{display:block;width:46px;height:2px;border-radius:2px;background:var(--accent);margin-top:14px;transform-origin:left center;transform:scaleX(0);
  animation:${v.c}-draw ${TXD(v, .6)} ${EZ(v)} .85s both}
@keyframes ${v.c}-draw{to{transform:scaleX(1)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;line-height:1.55;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t{filter:none;opacity:1;letter-spacing:-.03em;animation:none}.${v.c}-under{transform:none;animation:none}}`,
  wire: (v) => txReplay(v, ["-t", "-under"]),
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Ink · blur to crisp</span>
  <h3 class="m-0 text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-[#17191f]">Coming into focus</h3>
  <span class="mt-3 block h-0.5 w-11 rounded bg-[#1d4ed8]"></span>
  <p class="mb-0 mt-3 text-xs leading-relaxed text-[#6b6355]">blur(14px) · 0.18em · opacity 0 → all three at rest.</p>
</div>`
});

/* 8 — Split-door / centre-out ---------------------------------------- */
F({
  cat: "Text Effects & Animations", slug: "txt-split-door", name: "Split-door centre reveal", seed: 88,
  note: "A seam opens at the middle of the headline while two accent brackets part outward to the edges.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Two doors, one line");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Split · centre out</span>
  <div class="${v.c}-stage">
    <i class="${v.c}-bk ${v.c}-bk-l" aria-hidden="true"></i>
    <i class="${v.c}-bk ${v.c}-bk-r" aria-hidden="true"></i>
    <h3 class="${v.c}-t">${T}</h3>
    <i class="${v.c}-seam" aria-hidden="true"></i>
  </div>
  <p class="${v.c}-note">Inset 50 / 50 → 0, brackets on the outside.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-stage{position:relative;display:block;padding:10px 22px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.06;letter-spacing:-.035em;font-weight:800;${txInk(v)};
  clip-path:inset(0 50% 0 50%);animation:${v.c}-open ${TXD(v, 1)} ${EZ(v)} .06s forwards}
@keyframes ${v.c}-open{to{clip-path:inset(0 0 0 0)}}
.${v.c}-bk{position:absolute;top:4px;bottom:4px;width:13px;border:2px solid var(--accent);opacity:0;
  animation:${v.c}-part ${TXD(v, 1)} ${EZ(v)} .06s forwards}
.${v.c}-bk-l{left:50%;border-right:0;border-radius:3px 0 0 3px;animation-name:${v.c}-bk-l}
.${v.c}-bk-r{right:50%;border-left:0;border-radius:0 3px 3px 0;animation-name:${v.c}-bk-r}
@keyframes ${v.c}-bk-l{0%{opacity:0;left:50%}30%{opacity:1}100%{opacity:1;left:0}}
@keyframes ${v.c}-bk-r{0%{opacity:0;right:50%}30%{opacity:1}100%{opacity:1;right:0}}
@keyframes ${v.c}-part{0%{opacity:0}30%{opacity:1}100%{opacity:1}}
.${v.c}-seam{position:absolute;left:50%;top:0;bottom:0;width:2px;margin-left:-1px;background:var(--accent);
  animation:${v.c}-seam ${TXD(v, .7)} ${EZ(v)} .06s forwards}
@keyframes ${v.c}-seam{0%{opacity:0;transform:scaleY(.2)}30%{opacity:1;transform:scaleY(1)}100%{opacity:0;transform:scaleY(1)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;line-height:1.55;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t{clip-path:none;animation:none}.${v.c}-bk{opacity:1;animation:none}.${v.c}-bk-l{left:0}.${v.c}-bk-r{right:0}.${v.c}-seam{display:none}}`,
  wire: (v) => txReplay(v, ["-t", "-bk-l", "-bk-r", "-seam"]),
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Split · centre out</span>
  <div class="relative px-6 py-2">
    <h3 class="m-0 text-[30px] font-extrabold leading-[1.06] tracking-[-0.035em] text-[#17191f]">Two doors, one line</h3>
  </div>
  <p class="mb-0 mt-3 text-xs leading-relaxed text-[#6b6355]">Inset 50 / 50 → 0, brackets on the outside.</p>
</div>`
});

/* ====================================================================
   Text reveals, round three — typing, markers, flips, counts, underlines
   and scatter. Same contract: v.text from the Page Lab, replay on hover,
   reduced motion honoured.
   ==================================================================== */

/* 23 — multi-line typewriter */
F({
  cat: "Text Effects & Animations", slug: "txt-type-multi", name: "Multi-line typewriter", seed: 89,
  note: "Two lines type themselves in sequence behind a blinking caret, then hold.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Ship the page you imagined");
    var lines = txLines(T, txPer(v) + 1);
    var body = lines.map(function (l, i) {
      return `<span class="${v.c}-l" style="animation-delay:${(i * 0.9 + 0.2).toFixed(2)}s"><i>${l}</i></span>`;
    }).join("\n    ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Type · sequence</span>
  <h3 class="${v.c}-t">
    ${body}<i class="${v.c}-caret" aria-hidden="true"></i>
  </h3>
  <p class="${v.c}-note">${lines.length} lines, 0.9 s apart.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.14;letter-spacing:-.03em;font-weight:800;color:#17191f;display:block}
.${v.c}-l{display:block;position:relative;white-space:nowrap;overflow:hidden;width:0;animation:${v.c}-w ${TXD(v, .8)} steps(24, end) forwards}
.${v.c}-l i{font-style:normal;${txInk(v)}}
@keyframes ${v.c}-w{to{width:100%}}
.${v.c}-caret{display:inline-block;width:.06em;height:.9em;background:var(--accent);vertical-align:-.08em;
  animation:${v.c}-blink 1s steps(1) infinite;margin-left:.06em}
@keyframes ${v.c}-blink{50%{opacity:0}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-l{width:auto;animation:none}.${v.c}-caret{animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("mouseenter", function () {
  box.querySelectorAll(".${v.c}-l").forEach(function (el) { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
});`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Type · sequence</span>
  <h3 class="m-0 text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-[#17191f]">Ship the page<br>you imagined<span class="ml-1 inline-block h-[0.9em] w-[0.06em] bg-[#1d4ed8] align-[-0.08em]"></span></h3>
</div>`
});

/* 24 — marker sweep */
F({
  cat: "Text Effects & Animations", slug: "txt-marker", name: "Marker highlight sweep", seed: 90,
  note: "A translucent marker sweeps under each word in turn, as if a reader is annotating the line.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Highlight what matters");
    var words = txWords(T).map(function (w, i) {
      return `<span class="${v.c}-w"><i style="animation-delay:${(i * 0.14 + 0.1).toFixed(2)}s"></i>${w}</span>`;
    }).join(" ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Marker · sweep</span>
  <h3 class="${v.c}-t">${words}</h3>
  <p class="${v.c}-note">One marker per word, 140 ms apart.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.16;letter-spacing:-.03em;font-weight:800;color:#17191f}
.${v.c}-w{position:relative;display:inline-block;vertical-align:bottom}
.${v.c}-w i{position:absolute;left:-.06em;right:-.06em;bottom:.02em;height:.42em;z-index:-1;border-radius:2px;
  background:linear-gradient(90deg,var(--accent-glow),var(--accent-soft));transform-origin:left center;transform:scaleX(0);
  animation:${v.c}-m ${TXD(v, .5)} ${EZ(v)} both}
@keyframes ${v.c}-m{to{transform:scaleX(1)}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-w i{transform:none;animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("mouseenter", function () {
  box.querySelectorAll(".${v.c}-w i").forEach(function (el) { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
});`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Marker · sweep</span>
  <h3 class="m-0 text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-[#17191f]"><span class="bg-gradient-to-r from-[#cfe0ff] to-[#e6ebfb] px-0.5">Highlight</span> <span class="bg-gradient-to-r from-[#cfe0ff] to-[#e6ebfb] px-0.5">what</span> <span class="bg-gradient-to-r from-[#cfe0ff] to-[#e6ebfb] px-0.5">matters</span></h3>
</div>`
});

/* 25 — 3D word flip */
F({
  cat: "Text Effects & Animations", slug: "txt-flip-3d", name: "Rotating 3D word flip", seed: 91,
  note: "Each word turns over on its own Y axis, face by face, until the line settles.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Turn the page");
    var words = txWords(T).map(function (w, i) {
      return `<span style="animation-delay:${(i * 0.09 + 0.06).toFixed(3)}s">${w}</span>`;
    }).join(" ");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Flip · rotateY</span>
  <h3 class="${v.c}-t">${words}</h3>
  <p class="${v.c}-note">rotateY(-92°) → 0, backface hidden.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;perspective:640px;font-size:${txSize(v)};line-height:1.1;letter-spacing:-.03em;font-weight:800;color:#17191f}
.${v.c}-t span{display:inline-block;transform-origin:50% 50%;transform:rotateY(-92deg);opacity:0;backface-visibility:hidden;
  animation:${v.c}-f ${TXD(v, .8)} ${EZ(v)} both}
@keyframes ${v.c}-f{0%{transform:rotateY(-92deg);opacity:0}40%{opacity:1}100%{transform:rotateY(0);opacity:1}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t span{transform:none;opacity:1;animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("mouseenter", function () {
  box.querySelectorAll(".${v.c}-t span").forEach(function (el) { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
});`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Flip · rotateY</span>
  <h3 class="m-0 text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-[#17191f]">Turn the page</h3>
  <p class="mb-0 mt-3 text-xs text-[#6b6355]">rotateY(-92°) → 0, backface hidden.</p>
</div>`
});

/* 26 — number count headline */
F({
  cat: "Text Effects & Animations", slug: "txt-count", name: "Counting headline number", seed: 92,
  note: "The figure counts up to its final value while the label fades in behind it.",
  textCap: true,
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-kick">Counter · headline</span>
  <h3 class="${v.c}-t"><b data-to="128">0</b><em>×</em></h3>
  <p class="${v.c}-note">${TX_TEXT(v, "faster than a hand-built page")}</p>
</div>`,
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:6px}
.${v.c}-t{margin:0;display:flex;align-items:baseline;gap:4px;font-size:${txSize(v)};line-height:1;letter-spacing:-.04em}
.${v.c}-t b{font-weight:800;font-variant-numeric:tabular-nums;${txInk(v)}}
.${v.c}-t em{font-style:normal;font-size:.5em;font-weight:800;color:var(--accent)}
.${v.c}-note{margin:10px 0 0;font-size:12px;line-height:1.5;color:${TX_MUTED};${v.bare ? "display:none" : ""}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var el = box.querySelector("b[data-to]");
var to = parseInt(el.getAttribute("data-to"), 10) || 0;
function run() {
  var t0 = (window.performance || Date).now();
  (function step() {
    var p = Math.min(1, ((window.performance || Date).now() - t0) / 1100);
    el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
    if (p < 1) window.requestAnimationFrame(step);
  })();
}
run();
box.addEventListener("mouseenter", run);
box.addEventListener("click", run);`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-1.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Counter · headline</span>
  <h3 class="m-0 flex items-baseline gap-1 text-[44px] font-extrabold leading-none tracking-[-0.04em] text-[#17191f]">128<em class="text-[22px] not-italic text-[#1d4ed8]">×</em></h3>
  <p class="mb-0 mt-2.5 text-xs text-[#6b6355]">faster than a hand-built page</p>
</div>`
});

/* 27 — underline trace */
F({
  cat: "Text Effects & Animations", slug: "txt-underline", name: "Underline trace reveal", seed: 93,
  note: "Words rise as a hand-drawn underline traces itself beneath the line, left to right.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Underlined, then delivered");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Trace · underline</span>
  <h3 class="${v.c}-t">${T}</h3>
  <svg class="${v.c}-u" viewBox="0 0 300 12" preserveAspectRatio="none" aria-hidden="true" focusable="false">
    <path d="M2 8 C 60 2, 120 11, 180 6 S 260 2, 298 7" pathLength="1"/>
  </svg>
  <p class="${v.c}-note">One path, 1.4 s, drawn after the type lands.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.1;letter-spacing:-.03em;font-weight:800;${txInk(v)}}
.${v.c}-u{display:block;width:100%;height:10px;margin-top:4px;overflow:visible}
.${v.c}-u path{fill:none;stroke:var(--accent);stroke-width:2.4;stroke-linecap:round;stroke-dasharray:1;stroke-dashoffset:1;
  animation:${v.c}-d ${TXD(v, 1.1)} ${EZ(v)} .5s forwards}
@keyframes ${v.c}-d{to{stroke-dashoffset:0}}
.${v.c}-note{margin:10px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-u path{stroke-dashoffset:0;animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("mouseenter", function () {
  var p = box.querySelector(".${v.c}-u path"); if (!p) return;
  p.style.animation = "none"; void p.offsetWidth; p.style.animation = "";
});`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Trace · underline</span>
  <h3 class="m-0 text-[30px] font-extrabold leading-tight tracking-[-0.03em] text-[#17191f]">Underlined, then delivered</h3>
  <span class="mt-1 block h-0.5 w-full bg-[#1d4ed8]"></span>
</div>`
});

/* 28 — letter scatter */
F({
  cat: "Text Effects & Animations", slug: "txt-scatter", name: "Letter scatter settle", seed: 94,
  note: "Letters fly in from scattered offsets and rotations, then lock into an even line.",
  textCap: true,
  html: (v) => {
    var T = TX_TEXT(v, "Settle into place");
    var chars = T.split("").map(function (ch, i) {
      if (ch === " ") return " ";
      var dx = ((i * 37) % 41) - 20, dy = ((i * 53) % 31) - 15, rot = ((i * 29) % 31) - 15;
      return `<span style="--dx:${dx}px;--dy:${dy}px;--rot:${rot}deg;animation-delay:${(i * 0.02 + 0.06).toFixed(3)}s">${ch}</span>`;
    }).join("");
    return `<div class="${v.c}">
  <span class="${v.c}-kick">Scatter · settle</span>
  <h3 class="${v.c}-t">${chars}</h3>
  <p class="${v.c}-note">${T.replace(/\s/g, "").length} letters, 20 ms apart.</p>
</div>`;
  },
  css: (v) => `.${v.c}{${txBox(v)}}
.${v.c}-kick{${txKick(v)};font-size:9.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--accent);margin-bottom:10px}
.${v.c}-t{margin:0;font-size:${txSize(v)};line-height:1.1;letter-spacing:-.02em;font-weight:800;color:#17191f}
.${v.c}-t span{display:inline-block;opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--rot));
  animation:${v.c}-s ${TXD(v, .82)} ${EZ(v)} both;${txInk(v)}}
@keyframes ${v.c}-s{0%{opacity:0;transform:translate(var(--dx),var(--dy)) rotate(var(--rot))}
  65%{opacity:1}100%{opacity:1;transform:none}}
.${v.c}-note{margin:12px 0 0;font-size:12px;color:${TX_MUTED};${v.bare ? "display:none" : ""}}
@media (prefers-reduced-motion:reduce){.${v.c}-t span{opacity:1;transform:none;animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("mouseenter", function () {
  box.querySelectorAll(".${v.c}-t span").forEach(function (el) { el.style.animation = "none"; void el.offsetWidth; el.style.animation = ""; });
});`,
  tw: (v) => `<div class="relative w-full max-w-[430px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-6 py-5 shadow-sm">
  <span class="mb-2.5 block text-[9.5px] font-bold uppercase tracking-[0.16em] text-[#1d4ed8]">Scatter · settle</span>
  <h3 class="m-0 text-[30px] font-extrabold leading-tight tracking-[-0.02em] text-[#17191f]">Settle into place</h3>
  <p class="mb-0 mt-3 text-xs text-[#6b6355]">16 letters, 20 ms apart.</p>
</div>`
});
