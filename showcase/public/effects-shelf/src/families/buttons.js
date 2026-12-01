import { R, P, FSZ, EZ, DR, GP, fill, fillHover, F } from "../core/engine.js";

/* ===================== BUTTONS ===================== */
const BTN_LABEL = ["Get started", "View the work", "Book a call", "Add to bag"];

F({
  cat: "Buttons", slug: "btn-glow", name: "Bloom glow button", seed: 1,
  note: "A quiet glow that blooms outward on hover and settles again on release.",
  html: (v) => `<button class="${v.c}" type="button">${BTN_LABEL[v.i % 4]}<i>→</i></button>`,
  css: (v) => `.${v.c}{position:relative;display:inline-flex;align-items:center;gap:${GP(v)};padding:${P(v)};border-radius:${R(v)};
  ${fill(v)};font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};font-weight:600;letter-spacing:-.01em;cursor:pointer;
  box-shadow:0 0 0 0 var(--accent-glow);transition:box-shadow ${DR(v)} ${EZ(v)},transform ${DR(v)} ${EZ(v)},${v.t === "solid" || v.t === "glow" ? "background" : "filter"} ${DR(v)}}
.${v.c}:hover{box-shadow:0 0 0 6px var(--accent-glow),0 18px 40px -16px var(--accent-glow);transform:translateY(-1px);${fillHover(v)}}
.${v.c}:active{transform:translateY(1px);box-shadow:0 0 0 3px var(--accent-glow)}
.${v.c} i{font-style:normal;transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}:hover i{transform:translateX(4px)}
.${v.c}:focus-visible{outline:2px solid var(--accent);outline-offset:3px}`,
  tw: (v) => `<button type="button" class="inline-flex items-center gap-2 rounded-${v.sh === "pill" ? "full" : "xl"} bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white transition hover:-translate-y-px hover:shadow-[0_0_0_6px_rgba(29,78,216,.25),0_18px_40px_-16px_rgba(29,78,216,.6)] active:translate-y-px">
  Get started <i class="not-italic">→</i>
</button>`
});

F({
  cat: "Buttons", slug: "btn-neon", name: "Neon pulse button", seed: 2,
  note: "A dark button ringed with a breathing neon outline — the pulse stops on hover and the glow tightens.",
  html: (v) => `<button class="${v.c}" type="button"><b>${BTN_LABEL[(v.i + 1) % 4]}</b></button>`,
  css: (v) => `.${v.c}{position:relative;display:inline-flex;align-items:center;justify-content:center;padding:${P(v)};border-radius:${R(v)};
  background:#0b0f16;color:#f2f6ff;border:1px solid var(--accent);font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};
  font-weight:600;letter-spacing:.01em;cursor:pointer;
  box-shadow:0 0 12px var(--accent-glow),inset 0 0 12px rgba(255,255,255,.04);
  animation:${v.c}-pulse 2.4s ${EZ(v)} infinite;transition:box-shadow ${DR(v)} ${EZ(v)},transform ${DR(v)}}
.${v.c} b{position:relative;z-index:1;font-weight:600}
.${v.c}::after{content:"";position:absolute;inset:-1px;border-radius:inherit;pointer-events:none;
  background:radial-gradient(120% 90% at 50% 120%,var(--accent-glow),transparent 60%);opacity:.7}
.${v.c}:hover{animation-play-state:paused;box-shadow:0 0 0 3px var(--accent-soft),0 0 26px var(--accent-glow);transform:translateY(-1px)}
.${v.c}:active{transform:translateY(1px)}
@keyframes ${v.c}-pulse{0%,100%{box-shadow:0 0 10px var(--accent-glow),inset 0 0 12px rgba(255,255,255,.03)}50%{box-shadow:0 0 24px var(--accent-glow),inset 0 0 18px rgba(255,255,255,.06)}}`,
  tw: (v) => `<button type="button" class="relative inline-flex items-center rounded-${v.sh === "pill" ? "full" : "xl"} border border-[#1d4ed8] bg-[#0b0f16] px-5 py-2.5 text-sm font-semibold text-[#f2f6ff] shadow-[0_0_18px_rgba(29,78,216,.42)] transition hover:shadow-[0_0_0_3px_rgba(29,78,216,.25),0_0_30px_rgba(29,78,216,.6)]">
  Get started
</button>`
});

F({
  cat: "Buttons", slug: "btn-conic", name: "Rotating conic border", seed: 3,
  note: "The border is a conic gradient that spins continuously and speeds up under the cursor.",
  html: (v) => `<button class="${v.c}" type="button"><span>${BTN_LABEL[(v.i + 2) % 4]}</span></button>`,
  css: (v) => `@property --${v.c.replace(/[-]/g, "")}-a{syntax:"<angle>";initial-value:0deg;inherits:false}
.${v.c}{--a:0deg;position:relative;display:inline-flex;padding:1.5px;border:0;border-radius:${R(v)};cursor:pointer;
  font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};
  background:conic-gradient(from var(--a),var(--accent),#ffffff,var(--accent),#0b0f16,var(--accent));
  animation:${v.c}-spin 6s linear infinite;transition:filter ${DR(v)}}
.${v.c}:hover{animation-duration:1.6s;filter:saturate(1.4) brightness(1.15)}
.${v.c} span{display:inline-flex;align-items:center;padding:${P(v)};border-radius:calc(${R(v)} - 1.5px);
  background:#0b0f16;color:#f2f6ff;font-weight:600;letter-spacing:-.01em;transition:color ${DR(v)}}
.${v.c}:hover span{color:#fff;background:#141a25}
.${v.c}:active span{transform:scale(.985)}
@keyframes ${v.c}-spin{to{--a:360deg}}`,
  tw: (v) => `<button type="button" class="relative isolate inline-flex rounded-${v.sh === "pill" ? "full" : "xl"} p-[1.5px]">
  <span class="absolute inset-0 -z-10 rounded-[inherit] bg-[conic-gradient(from_0deg,#1d4ed8,#fff,#1d4ed8,#0b0f16,#1d4ed8)]"></span>
  <span class="inline-flex rounded-[inherit] bg-[#0b0f16] px-5 py-2.5 text-sm font-semibold text-white">Get started</span>
</button>`
});

F({
  cat: "Buttons", slug: "btn-slab", name: "Hard-shadow slab button", seed: 4,
  note: "A solid block sitting on a hard offset shadow — press it and the block drops onto the shadow.",
  html: (v) => `<button class="${v.c}" type="button">${BTN_LABEL[(v.i + 3) % 4]}</button>`,
  css: (v) => `.${v.c}{display:inline-flex;align-items:center;justify-content:center;padding:${P(v)};border-radius:${R(v)};
  ${fill(v)};font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};font-weight:700;letter-spacing:.01em;cursor:pointer;
  box-shadow:4px 4px 0 0 #17191f;transform:translate(-2px,-2px);
  transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)} ${EZ(v)},${v.t === "solid" ? "background" : "filter"} ${DR(v)}}
.${v.c}:hover{transform:translate(-4px,-4px);box-shadow:7px 7px 0 0 #17191f;${fillHover(v)}}
.${v.c}:active{transform:translate(2px,2px);box-shadow:0 0 0 0 #17191f}
.${v.c}:focus-visible{outline:2px solid #17191f;outline-offset:3px}`,
  tw: (v) => `<button type="button" class="inline-flex -translate-x-0.5 -translate-y-0.5 items-center rounded-${v.sh === "pill" ? "full" : "lg"} bg-[#1d4ed8] px-5 py-2.5 text-sm font-bold text-white shadow-[4px_4px_0_0_#17191f] transition hover:-translate-x-1 hover:-translate-y-1 hover:shadow-[7px_7px_0_0_#17191f] active:translate-x-0.5 active:translate-y-0.5 active:shadow-none">
  Get started
</button>`
});

F({
  cat: "Buttons", slug: "btn-wipe", name: "Diagonal wipe button", seed: 5,
  note: "A second colour sweeps diagonally across the button from the corner your cursor enters.",
  html: (v) => `<button class="${v.c}" type="button"><span>${BTN_LABEL[v.i % 4]}</span></button>`,
  css: (v) => `.${v.c}{position:relative;display:inline-flex;overflow:hidden;padding:${P(v)};border-radius:${R(v)};
  ${fill(v)};font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};font-weight:600;cursor:pointer;isolation:isolate;
  transition:color ${DR(v)} ${EZ(v)},border-color ${DR(v)} ${EZ(v)}}
.${v.c}::before{content:"";position:absolute;inset:-10%;z-index:-1;background:var(--accent);
  clip-path:polygon(0 0,0 0,0 100%,0 100%);transition:clip-path ${DR(v)} ${EZ(v)}}
.${v.c}:hover{color:var(--accent-ink);border-color:var(--accent)}
.${v.c}:hover::before{clip-path:polygon(0 0,120% 0,100% 100%,0 100%)}
.${v.c} span{position:relative;z-index:1}
.${v.c}:active span{transform:translateY(1px)}`,
  tw: (v) => `<button type="button" class="group relative isolate inline-flex overflow-hidden rounded-${v.sh === "pill" ? "full" : "xl"} border border-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-[#1d4ed8] transition hover:text-white">
  <span class="absolute inset-0 -z-10 -translate-x-full bg-[#1d4ed8] transition-transform duration-300 group-hover:translate-x-0"></span>
  Get started
</button>`
});

F({
  cat: "Buttons", slug: "btn-halo", name: "Expanding halo button", seed: 6,
  note: "Two rings push out from the edges on hover, like a sonar pulse, then fade.",
  html: (v) => `<button class="${v.c}" type="button">${BTN_LABEL[(v.i + 1) % 4]}<i></i><i></i></button>`,
  css: (v) => `.${v.c}{position:relative;display:inline-flex;align-items:center;justify-content:center;padding:${P(v)};border-radius:${R(v)};
  ${fill(v)};font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};font-weight:600;cursor:pointer;transition:${DR(v)} ${EZ(v)}}
.${v.c} i{position:absolute;inset:0;border-radius:inherit;border:1.5px solid var(--accent);opacity:0;pointer-events:none}
.${v.c}:hover i{animation:${v.c}-halo 1s ${EZ(v)} forwards}
.${v.c}:hover i:nth-child(2){animation-delay:.18s}
.${v.c}:hover{${fillHover(v)}}
@keyframes ${v.c}-halo{0%{opacity:.85;transform:scale(1)}100%{opacity:0;transform:scale(1.32)}}`,
  tw: (v) => `<button type="button" class="relative inline-flex items-center rounded-${v.sh === "pill" ? "full" : "xl"} bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white transition hover:shadow-[0_0_0_8px_rgba(29,78,216,.14)]">
  Get started
</button>`
});

F({
  cat: "Buttons", slug: "btn-swap", name: "Label swap button", seed: 7,
  note: "The label slides up and out while a second copy rises to replace it — no layout shift.",
  html: (v) => `<button class="${v.c}" type="button"><span class="${v.c}-a">${BTN_LABEL[(v.i + 2) % 4]}</span><span class="${v.c}-b">Let's talk →</span></button>`,
  css: (v) => `.${v.c}{position:relative;display:inline-flex;align-items:center;justify-content:center;overflow:hidden;padding:${P(v)};
  border-radius:${R(v)};${fill(v)};font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};font-weight:600;cursor:pointer;
  transition:${DR(v)} ${EZ(v)}}
.${v.c}-a,.${v.c}-b{display:block;transition:transform ${DR(v)} ${EZ(v)},opacity ${DR(v)} ${EZ(v)};white-space:nowrap}
.${v.c}-b{position:absolute;transform:translateY(110%);opacity:0}
.${v.c}:hover{${fillHover(v)}}
.${v.c}:hover .${v.c}-a{transform:translateY(-110%);opacity:0}
.${v.c}:hover .${v.c}-b{transform:none;opacity:1}`,
  tw: (v) => `<button type="button" class="group relative inline-flex items-center overflow-hidden rounded-${v.sh === "pill" ? "full" : "xl"} bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white">
  <span class="transition-transform duration-300 group-hover:-translate-y-[110%]">View the work</span>
  <span class="absolute inset-0 grid place-items-center translate-y-[110%] opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">Let's talk →</span>
</button>`
});

F({
  cat: "Buttons", slug: "btn-magnet", name: "Magnetic label button", seed: 8,
  note: "The label leans toward the cursor as you move across the button, then snaps back on leave.",
  html: (v) => `<button class="${v.c}" type="button"><span>${BTN_LABEL[(v.i + 3) % 4]}</span></button>`,
  css: (v) => `.${v.c}{display:inline-flex;align-items:center;justify-content:center;padding:${P(v)};border-radius:${R(v)};
  ${fill(v)};font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};font-weight:600;cursor:pointer;overflow:hidden;
  transition:box-shadow ${DR(v)} ${EZ(v)}}
.${v.c} span{display:inline-block;transition:transform ${DR(v)} ${EZ(v)};will-change:transform}
.${v.c}:hover{box-shadow:0 12px 28px -14px var(--accent-glow)}`,
  wire: (v) => `var btn = root.querySelector(".${v.c}"), label = btn.querySelector("span");
btn.addEventListener("mousemove", function(e){
  var r = btn.getBoundingClientRect();
  var dx = (e.clientX - r.left - r.width / 2) * .18;
  var dy = (e.clientY - r.top - r.height / 2) * .3;
  label.style.transform = "translate(" + dx + "px," + dy + "px)";
});
btn.addEventListener("mouseleave", function(){ label.style.transform = ""; });`,
  tw: (v) => `<button type="button" class="inline-flex items-center justify-center rounded-${v.sh === "pill" ? "full" : "xl"} bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white transition-shadow hover:shadow-[0_12px_28px_-14px_rgba(29,78,216,.6)]">
  <span class="inline-block transition-transform duration-300">Get started</span>
</button>`
});

F({
  cat: "Buttons", slug: "btn-brutal", name: "Brutalist block button", seed: 9,
  note: "Uppercase, square-ish, black border 2px thick and a colour block that snaps on press.",
  html: (v) => `<div class="${v.c}-pair"><button class="${v.c}" type="button">Ship it</button><button class="${v.c}-ghost" type="button">Later</button></div>`,
  css: (v) => `.${v.c}-pair{display:flex;gap:10px;flex-wrap:wrap;justify-content:center;font-family:"Inter",system-ui,sans-serif}
.${v.c},.${v.c}-ghost{padding:${P(v)};border-radius:${R(v)};font-family:inherit;font-size:${FSZ(v)};font-weight:700;
  text-transform:uppercase;letter-spacing:.08em;cursor:pointer;border:2px solid #17191f;transition:${DR(v)} ${EZ(v)}}
.${v.c}{${fill(v)};background:var(--accent);color:var(--accent-ink);box-shadow:3px 3px 0 0 #17191f}
.${v.c}:hover{background:var(--accent-dark);transform:translate(-1px,-1px);box-shadow:5px 5px 0 0 #17191f}
.${v.c}:active{transform:translate(2px,2px);box-shadow:0 0 0 0 #17191f}
.${v.c}-ghost{background:#fffdf6;color:#17191f;box-shadow:3px 3px 0 0 var(--accent)}
.${v.c}-ghost:hover{background:var(--accent-soft);transform:translate(-1px,-1px);box-shadow:5px 5px 0 0 var(--accent)}
.${v.c}-ghost:active{transform:translate(2px,2px);box-shadow:0 0 0 0 var(--accent)}`,
  tw: (v) => `<div class="flex flex-wrap justify-center gap-2.5">
  <button class="rounded-lg border-2 border-[#17191f] bg-[#1d4ed8] px-5 py-2.5 text-sm font-bold uppercase tracking-widest text-white shadow-[3px_3px_0_0_#17191f] transition hover:-translate-x-px hover:-translate-y-px hover:shadow-[5px_5px_0_0_#17191f]">Ship it</button>
  <button class="rounded-lg border-2 border-[#17191f] bg-[#fffdf6] px-5 py-2.5 text-sm font-bold uppercase tracking-widest shadow-[3px_3px_0_0_#1d4ed8]">Later</button>
</div>`
});

F({
  cat: "Buttons", slug: "btn-duo", name: "Dual-tone split button", seed: 10,
  note: "Primary action and a secondary half share one rounded shell, divided by a hairline.",
  html: (v) => `<div class="${v.c}"><button type="button">Publish</button><button type="button" aria-label="More options">⌄</button></div>`,
  css: (v) => `.${v.c}{display:inline-flex;align-items:stretch;border-radius:${R(v)};overflow:hidden;border:1px solid var(--accent);
  font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};font-weight:600}
.${v.c} button{border:0;font:inherit;cursor:pointer;padding:${P(v)};transition:${DR(v)} ${EZ(v)}}
.${v.c} button:first-child{background:var(--accent);color:var(--accent-ink);padding-right:calc(${GP(v)} * 2)}
.${v.c} button:first-child:hover{background:var(--accent-dark)}
.${v.c} button:last-child{background:var(--accent-soft);color:var(--accent-dark);border-left:1px solid var(--accent);padding:${P(v)};font-size:13px}
.${v.c} button:last-child:hover{background:var(--accent);color:var(--accent-ink)}
.${v.c} button:active{transform:translateY(1px)}`,
  tw: (v) => `<div class="inline-flex overflow-hidden rounded-${v.sh === "pill" ? "full" : "xl"} border border-[#1d4ed8] text-sm font-semibold">
  <button class="bg-[#1d4ed8] px-5 py-2.5 text-white hover:bg-[#173f9e]">Publish</button>
  <button class="border-l border-[#1d4ed8] bg-[#e6ebfb] px-3 py-2.5 text-[#173f9e] hover:bg-[#1d4ed8] hover:text-white">⌄</button>
</div>`
});

F({
  cat: "Buttons", slug: "btn-gradrim", name: "Gradient rim button", seed: 11,
  note: "A gradient ring wraps a flat plate; the ring brightens on hover and the plate lifts slightly.",
  html: (v) => `<button class="${v.c}" type="button"><span>${BTN_LABEL[v.i % 4]}</span></button>`,
  css: (v) => `.${v.c}{display:inline-flex;padding:1px;border:0;border-radius:${R(v)};cursor:pointer;background:none;
  background:linear-gradient(140deg,var(--accent),#ffffff 40%,var(--accent) 75%,var(--accent-dark));
  font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};transition:transform ${DR(v)} ${EZ(v)},filter ${DR(v)}}
.${v.c} span{display:inline-flex;align-items:center;justify-content:center;padding:${P(v)};border-radius:calc(${R(v)} - 1px);
  background:#fffdf6;color:var(--accent-dark);font-weight:600;letter-spacing:-.01em;transition:${DR(v)} ${EZ(v)}}
.${v.c}:hover{transform:translateY(-1px);filter:saturate(1.25)}
.${v.c}:hover span{background:var(--accent);color:var(--accent-ink)}
.${v.c}:active{transform:translateY(0)}`,
  tw: (v) => `<button type="button" class="inline-flex rounded-${v.sh === "pill" ? "full" : "xl"} bg-[linear-gradient(140deg,#1d4ed8,#fff_40%,#1d4ed8_75%,#173f9e)] p-px transition hover:-translate-y-px">
  <span class="inline-flex rounded-[inherit] bg-[#fffdf6] px-5 py-2.5 text-sm font-semibold text-[#173f9e] transition hover:bg-[#1d4ed8] hover:text-white">Get started</span>
</button>`
});

F({
  cat: "Buttons", slug: "btn-spot", name: "Cursor spotlight button", seed: 12,
  note: "A soft accent spotlight follows the pointer inside the button, revealing an inverted label.",
  html: (v) => `<button class="${v.c}" type="button"><span>${BTN_LABEL[(v.i + 1) % 4]}</span></button>`,
  css: (v) => `.${v.c}{--x:50%;--y:50%;position:relative;display:inline-flex;padding:${P(v)};border-radius:${R(v)};overflow:hidden;
  ${fill(v)};font-family:"Inter",system-ui,sans-serif;font-size:${FSZ(v)};font-weight:600;cursor:pointer;isolation:isolate;
  transition:border-color ${DR(v)},color ${DR(v)}}
.${v.c}::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--accent);
  -webkit-mask-image:radial-gradient(70px 70px at var(--x) var(--y),#000 30%,transparent 72%);
  mask-image:radial-gradient(70px 70px at var(--x) var(--y),#000 30%,transparent 72%);
  opacity:.9;transition:opacity ${DR(v)}}
.${v.c}:hover{color:var(--accent-ink);border-color:var(--accent)}
.${v.c}:active{transform:scale(.99)}`,
  wire: (v) => `var btn = root.querySelector(".${v.c}");
btn.addEventListener("mousemove", function(e){
  var r = btn.getBoundingClientRect();
  btn.style.setProperty("--x", (e.clientX - r.left) + "px");
  btn.style.setProperty("--y", (e.clientY - r.top) + "px");
});`,
  tw: (v) => `<button type="button" class="group relative isolate inline-flex overflow-hidden rounded-${v.sh === "pill" ? "full" : "xl"} border border-[#e0d3b4] bg-[#fffdf6] px-5 py-2.5 text-sm font-semibold text-[#4a4438] transition hover:text-white">
  <span class="absolute inset-0 -z-10 translate-y-full bg-[#1d4ed8] transition-transform duration-300 group-hover:translate-y-0"></span>
  Get started
</button>`
});

/* ====================================================================
   Button archetypes, round two — magnetic, split-label, progress,
   icon-slide and growing underline. Each is a real control with a real
   hover state, and every one keeps the fill ladder of the category.
   ==================================================================== */

F({
  cat: "Buttons", slug: "btn-magnetic", name: "Magnetic pull button", seed: 201,
  note: "The label leans toward the pointer and springs back when it leaves.",
  html: (v) => `<div class="${v.c}">
  <button type="button" class="${v.c}-b"><span>Hover me</span></button>
  <p class="${v.c}-note">translate follows the pointer, then springs home.</p>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:300px;padding:22px;display:flex;flex-direction:column;align-items:center;gap:10px;
  border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};font-family:"Inter",system-ui,sans-serif}
.${v.c}-b{position:relative;border:1px solid var(--accent);background:var(--accent);color:var(--accent-ink);
  font:inherit;font-size:${FSZ(v)};font-weight:700;padding:${P(v)};border-radius:${R(v)};cursor:pointer;
  transition:transform .28s ${EZ(v)},box-shadow .28s ${EZ(v)};will-change:transform;
  box-shadow:0 8px 18px -12px var(--accent-glow)}
.${v.c}-b span{display:inline-block;transition:transform .28s ${EZ(v)}}
.${v.c}-b:hover{box-shadow:0 16px 30px -16px var(--accent-glow)}
.${v.c}-note{margin:0;font-size:11px;color:#6b6355;text-align:center}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var btn = box.querySelector(".${v.c}-b"), label = btn.querySelector("span");
btn.addEventListener("pointermove", function (e) {
  var r = btn.getBoundingClientRect();
  var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
  btn.style.transform = "translate(" + (x * 10).toFixed(2) + "px," + (y * 8).toFixed(2) + "px)";
  label.style.transform = "translate(" + (x * 4).toFixed(2) + "px," + (y * 3).toFixed(2) + "px)";
});
btn.addEventListener("pointerleave", function () {
  btn.style.transform = ""; label.style.transform = "";
});`,
  tw: (v) => `<div class="relative flex w-full max-w-[300px] flex-col items-center gap-2.5 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-5">
  <button type="button" class="rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-[13.5px] font-bold text-[#fffdf6] shadow-lg">Hover me</button>
  <p class="m-0 text-center text-[11px] text-[#6b6355]">translate follows the pointer, then springs home.</p>
</div>`
});

F({
  cat: "Buttons", slug: "btn-split-label", name: "Split-label swap button", seed: 202,
  note: "The label splits in two: the top half rises out as the bottom half rises in.",
  html: (v) => `<div class="${v.c}">
  <button type="button" class="${v.c}-b"><span><i>Continue</i><i>Let's go</i></span></button>
  <p class="${v.c}-note">Two stacked labels, one mask.</p>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:300px;padding:22px;display:flex;flex-direction:column;align-items:center;gap:10px;
  border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};font-family:"Inter",system-ui,sans-serif}
.${v.c}-b{border:1px solid #17191f;background:#17191f;color:#fffdf6;font:inherit;font-size:${FSZ(v)};font-weight:700;
  padding:${P(v)};border-radius:${R(v)};cursor:pointer;overflow:hidden}
.${v.c}-b span{display:block;position:relative;height:1.25em;overflow:hidden}
.${v.c}-b i{display:block;font-style:normal;line-height:1.25em;transition:transform .34s ${EZ(v)}}
.${v.c}-b i:last-child{position:absolute;left:0;top:0;transform:translateY(110%);color:var(--accent)}
.${v.c}-b:hover i:first-child{transform:translateY(-110%)}
.${v.c}-b:hover i:last-child{transform:translateY(0)}
.${v.c}-note{margin:0;font-size:11px;color:#6b6355;text-align:center}`,
  tw: (v) => `<div class="relative flex w-full max-w-[300px] flex-col items-center gap-2.5 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-5">
  <button type="button" class="rounded-xl bg-[#17191f] px-5 py-2.5 text-[13.5px] font-bold text-[#fffdf6]">Continue</button>
  <p class="m-0 text-center text-[11px] text-[#6b6355]">Two stacked labels, one mask.</p>
</div>`
});

F({
  cat: "Buttons", slug: "btn-progress", name: "Progress-fill action button", seed: 203,
  note: "Press it and the fill runs to the end while the label swaps to a check.",
  html: (v) => `<div class="${v.c}">
  <button type="button" class="${v.c}-b"><i class="${v.c}-fill"></i><span class="${v.c}-tx">Publish changes</span></button>
  <p class="${v.c}-note">Click to run the fill.</p>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:300px;padding:22px;display:flex;flex-direction:column;align-items:center;gap:10px;
  border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};font-family:"Inter",system-ui,sans-serif}
.${v.c}-b{position:relative;overflow:hidden;border:1px solid var(--accent);background:#fffdf6;color:var(--accent);
  font:inherit;font-size:${FSZ(v)};font-weight:700;padding:${P(v)};border-radius:${R(v)};cursor:pointer;min-width:170px;
  transition:color .3s}
.${v.c}-fill{position:absolute;inset:0;background:var(--accent);transform-origin:left center;transform:scaleX(0);
  transition:transform var(--t,.9s) ${EZ(v)}}
.${v.c}-tx{position:relative;z-index:2}
.${v.c}-b.is-done{color:var(--accent-ink)}
.${v.c}-note{margin:0;font-size:11px;color:#6b6355;text-align:center}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var btn = box.querySelector(".${v.c}-b"), fill = box.querySelector(".${v.c}-fill"), tx = box.querySelector(".${v.c}-tx");
btn.addEventListener("click", function (e) {
  e.stopPropagation();
  btn.style.setProperty("--t", "0.9s");
  fill.style.transform = "scaleX(1)";
  btn.classList.add("is-done");
  tx.textContent = "Published ✓";
  window.setTimeout(function () {
    btn.style.setProperty("--t", "0s");
    fill.style.transform = "scaleX(0)";
    btn.classList.remove("is-done");
    tx.textContent = "Publish changes";
    window.setTimeout(function () { btn.style.setProperty("--t", "0.9s"); }, 60);
  }, 1500);
});`,
  tw: (v) => `<div class="relative flex w-full max-w-[300px] flex-col items-center gap-2.5 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-5">
  <button type="button" class="min-w-[170px] rounded-xl border border-[#1d4ed8] px-5 py-2.5 text-[13.5px] font-bold text-[#1d4ed8]">Publish changes</button>
  <p class="m-0 text-center text-[11px] text-[#6b6355]">Click to run the fill.</p>
</div>`
});

F({
  cat: "Buttons", slug: "btn-icon-slide", name: "Icon slide-in button", seed: 204,
  note: "An arrow waits outside the copy and slides in to sit beside it on hover.",
  html: (v) => `<div class="${v.c}">
  <button type="button" class="${v.c}-b"><span>Read the case study</span><i aria-hidden="true">→</i></button>
  <p class="${v.c}-note">The icon width animates from zero.</p>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:300px;padding:22px;display:flex;flex-direction:column;align-items:center;gap:10px;
  border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};font-family:"Inter",system-ui,sans-serif}
.${v.c}-b{display:inline-flex;align-items:center;gap:0;border:1px solid var(--accent);background:transparent;color:var(--accent);
  font:inherit;font-size:${FSZ(v)};font-weight:700;padding:${P(v)};border-radius:${R(v)};cursor:pointer;transition:background .24s,color .24s}
.${v.c}-b i{display:inline-block;font-style:normal;max-width:0;opacity:0;overflow:hidden;transform:translateX(-4px);
  transition:max-width .3s ${EZ(v)},opacity .3s,transform .3s ${EZ(v)},margin-left .3s}
.${v.c}-b:hover{background:var(--accent);color:var(--accent-ink)}
.${v.c}-b:hover i{max-width:1.2em;opacity:1;transform:none;margin-left:7px}
.${v.c}-note{margin:0;font-size:11px;color:#6b6355;text-align:center}`,
  tw: (v) => `<div class="relative flex w-full max-w-[300px] flex-col items-center gap-2.5 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-5">
  <button type="button" class="group inline-flex items-center rounded-xl border border-[#1d4ed8] px-5 py-2.5 text-[13.5px] font-bold text-[#1d4ed8] hover:bg-[#1d4ed8] hover:text-[#fffdf6]">Read the case study<span class="ml-0 max-w-0 overflow-hidden transition-all group-hover:ml-1.5 group-hover:max-w-[1.2em]">→</span></button>
  <p class="m-0 text-center text-[11px] text-[#6b6355]">The icon width animates from zero.</p>
</div>`
});

F({
  cat: "Buttons", slug: "btn-underline", name: "Growing underline link", seed: 205,
  note: "A quiet text link whose underline grows from the left with a small arrow nudge.",
  html: (v) => `<div class="${v.c}">
  <a class="${v.c}-a" href="#"><span>Explore all 4,000 pieces</span><i aria-hidden="true">↗</i></a>
  <p class="${v.c}-note">Underline scaleX 0 → 1, 240 ms.</p>
</div>`,
  css: (v) => `.${v.c}{position:relative;width:100%;max-width:300px;padding:22px;display:flex;flex-direction:column;align-items:center;gap:10px;
  border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};font-family:"Inter",system-ui,sans-serif;text-align:center}
.${v.c}-a{position:relative;display:inline-flex;align-items:center;gap:5px;font-size:${FSZ(v)};font-weight:700;color:#17191f;
  text-decoration:none;padding-bottom:3px}
.${v.c}-a::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1.5px;background:var(--accent);
  transform:scaleX(0);transform-origin:left center;transition:transform .24s ${EZ(v)}}
.${v.c}-a i{font-style:normal;color:var(--accent);transition:transform .24s ${EZ(v)}}
.${v.c}-a:hover::after{transform:scaleX(1)}
.${v.c}-a:hover i{transform:translate(2px,-2px)}
.${v.c}-note{margin:0;font-size:11px;color:#6b6355}`,
  tw: (v) => `<div class="relative flex w-full max-w-[300px] flex-col items-center gap-2.5 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-5 text-center">
  <a class="inline-flex items-center gap-1 border-b border-transparent pb-0.5 text-[13.5px] font-bold text-[#17191f] hover:border-[#1d4ed8]" href="#">Explore all 4,000 pieces<span class="text-[#1d4ed8]">↗</span></a>
  <p class="m-0 text-[11px] text-[#6b6355]">Underline scaleX 0 → 1, 240 ms.</p>
</div>`
});
