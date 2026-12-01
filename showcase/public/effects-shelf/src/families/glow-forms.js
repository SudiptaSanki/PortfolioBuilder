import { R, P, FSZ, EZ, DR, fill, fillHover, F } from "../core/engine.js";

/* ===================== GLOW & SHADES ===================== */

F({
  cat: "Glow & Shades", slug: "glow-aura", name: "Ambient aura panel", seed: 1,
  note: "Two blurred colour blobs sit behind a frosted panel and bloom outward on hover.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-aura"></span>
  <article class="${v.c}-card">
    <em>Ambient</em><h4>Quiet light</h4><p>The glow is a blurred pseudo-element, not an image.</p>
  </article>
</div>`,
  css: (v) => `.${v.c}{position:relative;display:grid;place-items:center;width:100%;max-width:320px;padding:26px 22px;font-family:"Inter",system-ui,sans-serif;isolation:isolate}
.${v.c}-aura{position:absolute;inset:8px;border-radius:${R(v)};z-index:-1;filter:blur(26px);opacity:.75;
  background:
    radial-gradient(circle at 22% 30%,var(--accent),transparent 62%),
    radial-gradient(circle at 78% 72%,var(--accent-dark),transparent 62%);
  transition:opacity ${DR(v)} ${EZ(v)},transform ${DR(v)} ${EZ(v)}}
.${v.c}-card{position:relative;width:100%;padding:16px;border-radius:${R(v)};background:rgba(255,253,246,.88);
  backdrop-filter:blur(6px);border:1px solid rgba(255,255,255,.7);box-shadow:0 18px 40px -26px rgba(23,25,31,.6)}
.${v.c}-card em{font-style:normal;font-size:9.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:var(--accent)}
.${v.c}-card h4{margin:5px 0;font-size:15px;letter-spacing:-.02em}
.${v.c}-card p{margin:0;font-size:12px;line-height:1.55;color:#6b6355}
.${v.c}:hover .${v.c}-aura{opacity:1;transform:scale(1.06)}`,
  tw: (v) => `<div class="group relative isolate grid w-full max-w-[320px] place-items-center p-6">
  <span class="absolute inset-2 -z-10 rounded-2xl bg-[radial-gradient(circle_at_22%_30%,#1d4ed8,transparent_62%),radial-gradient(circle_at_78%_72%,#173f9e,transparent_62%)] opacity-75 blur-2xl transition group-hover:opacity-100"></span>
  <article class="w-full rounded-xl border border-white/70 bg-[#fffdf6]/90 p-4 backdrop-blur">
    <em class="text-[9.5px] font-bold uppercase not-italic tracking-[0.12em] text-[#1d4ed8]">Ambient</em>
    <h4 class="my-1 text-[15px] font-semibold">Quiet light</h4>
    <p class="text-xs leading-relaxed text-[#6b6355]">A blurred pseudo-element, not an image.</p>
  </article>
</div>`
});

F({
  cat: "Glow & Shades", slug: "glow-neu", name: "Neumorphic panel", seed: 2,
  note: "Soft twin shadows — one light, one dark — so the surface reads as pressed out of the page.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-row">
    <button type="button" class="${v.c}-btn" aria-label="Play">▶</button>
    <button type="button" class="${v.c}-btn" aria-label="Next">▶▶</button>
    <button type="button" class="${v.c}-btn ${v.c}-on" aria-label="Power">⏺</button>
  </div>
  <p class="${v.c}-cap">Neumorphic buttons</p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;padding:22px;border-radius:${R(v)};background:#efe6d0;
  box-shadow:8px 8px 18px #d8cbae,-8px -8px 18px #fffdf6;font-family:"Inter",system-ui,sans-serif;
  display:flex;flex-direction:column;align-items:center;gap:14px}
.${v.c}-row{display:flex;gap:12px}
.${v.c}-btn{width:46px;height:46px;border-radius:${v.sh === "pill" ? "50%" : "12px"};border:0;background:#efe6d0;color:#6b6355;
  font-size:13px;cursor:pointer;box-shadow:5px 5px 10px #d8cbae,-5px -5px 10px #fffdf6;
  transition:box-shadow ${DR(v)} ${EZ(v)},color ${DR(v)}}
.${v.c}-btn:hover{color:var(--accent)}
.${v.c}-btn:active,.${v.c}-on{box-shadow:inset 4px 4px 9px #d8cbae,inset -4px -4px 9px #fffdf6;color:var(--accent)}
.${v.c}-cap{margin:0;font-size:10.5px;letter-spacing:.1em;text-transform:uppercase;color:#b3a68c}`,
  tw: (v) => `<div class="flex w-full max-w-[300px] flex-col items-center gap-3.5 rounded-2xl bg-[#efe6d0] p-6 shadow-[8px_8px_18px_#d8cbae,-8px_-8px_18px_#fffdf6]">
  <div class="flex gap-3">
    <button class="size-[46px] rounded-xl bg-[#efe6d0] text-[#6b6355] shadow-[5px_5px_10px_#d8cbae,-5px_-5px_10px_#fffdf6]">▶</button>
    <button class="size-[46px] rounded-xl bg-[#efe6d0] text-[#1d4ed8] shadow-[inset_4px_4px_9px_#d8cbae,inset_-4px_-4px_9px_#fffdf6]">⏺</button>
  </div>
  <p class="text-[10.5px] uppercase tracking-[0.1em] text-[#b3a68c]">Neumorphic buttons</p>
</div>`
});

F({
  cat: "Glow & Shades", slug: "glow-layers", name: "Layered elevation", seed: 3,
  note: "Three stacked soft shadows at different spreads read as one believable depth.",
  html: (v) => `<button class="${v.c}" type="button">
  <span>Elevation 3</span>
  <em>shadow-layers</em>
</button>`,
  css: (v) => `.${v.c}{display:flex;flex-direction:column;align-items:flex-start;gap:2px;padding:${P(v)};border-radius:${R(v)};
  border:1px solid #e8dcc3;background:#fffdf6;font-family:"Inter",system-ui,sans-serif;cursor:pointer;
  box-shadow:0 1px 2px rgba(23,25,31,.06),0 6px 12px -6px rgba(23,25,31,.14),0 22px 40px -22px rgba(23,25,31,.28);
  transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)} ${EZ(v)}}
.${v.c} span{font-size:${FSZ(v)};font-weight:600;color:#17191f;letter-spacing:-.01em}
.${v.c} em{font-style:normal;font-family:ui-monospace,monospace;font-size:9.5px;color:#a99c83}
.${v.c}:hover{transform:translateY(-3px);
  box-shadow:0 2px 4px rgba(23,25,31,.06),0 12px 20px -8px var(--accent-glow),0 32px 56px -26px rgba(23,25,31,.4)}
.${v.c}:active{transform:translateY(0);box-shadow:0 1px 2px rgba(23,25,31,.08),0 4px 10px -6px rgba(23,25,31,.2)}`,
  tw: (v) => `<button class="flex flex-col items-start rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-5 py-2.5 shadow-[0_1px_2px_rgba(23,25,31,.06),0_6px_12px_-6px_rgba(23,25,31,.14),0_22px_40px_-22px_rgba(23,25,31,.28)] transition hover:-translate-y-0.5">
  <span class="text-sm font-semibold">Elevation 3</span><em class="font-mono text-[9.5px] not-italic text-[#a99c83]">shadow-layers</em>
</button>`
});

F({
  cat: "Glow & Shades", slug: "glow-inner", name: "Inner glow panel", seed: 4,
  note: "Light comes from inside the panel: an inset accent glow along the top edge and corners.",
  html: (v) => `<div class="${v.c}">
  <strong>Inner light</strong>
  <p>Inset shadows only — no external glow at all.</p>
  <div class="${v.c}-meter"><i></i></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;padding:16px;border-radius:${R(v)};background:#151a23;color:#e9eef8;
  border:1px solid #262f3d;font-family:"Inter",system-ui,sans-serif;
  box-shadow:inset 0 1px 0 rgba(255,255,255,.06),inset 0 0 30px var(--accent-glow),0 16px 30px -24px rgba(0,0,0,.8)}
.${v.c} strong{font-size:14px;letter-spacing:-.01em;display:block}
.${v.c} p{margin:5px 0 12px;font-size:12px;line-height:1.5;color:#9aa7bd}
.${v.c}-meter{height:5px;border-radius:3px;background:#0b0f16;overflow:hidden;box-shadow:inset 0 1px 3px rgba(0,0,0,.8)}
.${v.c}-meter i{display:block;height:100%;width:64%;border-radius:3px;background:var(--accent);box-shadow:0 0 12px var(--accent-glow)}`,
  tw: (v) => `<div class="w-full max-w-[300px] rounded-xl border border-[#262f3d] bg-[#151a23] p-4 text-[#e9eef8] shadow-[inset_0_1px_0_rgba(255,255,255,.06),inset_0_0_30px_rgba(29,78,216,.42)]">
  <strong class="block text-sm">Inner light</strong>
  <p class="my-1.5 text-xs leading-relaxed text-[#9aa7bd]">Inset shadows only.</p>
  <div class="h-1 overflow-hidden rounded bg-[#0b0f16]"><i class="block h-full w-2/3 rounded bg-[#1d4ed8] shadow-[0_0_12px_rgba(29,78,216,.42)]"></i></div>
</div>`
});

F({
  cat: "Glow & Shades", slug: "glow-chroma", name: "Chromatic rim", seed: 5,
  note: "Red and cyan fringes hug the edge of a dark plate — the chromatic aberration look, in pure CSS.",
  html: (v) => `<div class="${v.c}">
  <span>CHROMA</span>
  <em>rgb split on the rim</em>
</div>`,
  css: (v) => `.${v.c}{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;
  width:100%;max-width:280px;height:110px;border-radius:${R(v)};background:#0b0f16;font-family:"Inter",system-ui,sans-serif;
  border:1px solid rgba(255,255,255,.1);isolation:isolate;overflow:hidden}
.${v.c}::before,.${v.c}::after{content:"";position:absolute;inset:0;border-radius:inherit;pointer-events:none;
  border:1.5px solid;mix-blend-mode:screen;transition:transform ${DR(v)} ${EZ(v)},opacity ${DR(v)}}
.${v.c}::before{border-color:var(--accent);transform:translate(-1px,-1px)}
.${v.c}::after{border-color:#ff2d55;transform:translate(1px,1px);opacity:.55}
.${v.c}:hover::before{transform:translate(-2.5px,-1.5px)}
.${v.c}:hover::after{transform:translate(2.5px,1.5px)}
.${v.c} span{font-size:17px;font-weight:700;letter-spacing:.18em;color:#f4f7ff;text-shadow:-1px 0 var(--accent),1px 0 #ff2d55}
.${v.c} em{font-style:normal;font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:rgba(255,255,255,.4)}`,
  tw: (v) => `<div class="relative isolate grid h-[110px] w-full max-w-[280px] place-items-center overflow-hidden rounded-xl border border-white/10 bg-[#0b0f16]">
  <span class="text-[17px] font-bold tracking-[0.18em] text-[#f4f7ff] [text-shadow:-1px_0_#1d4ed8,1px_0_#ff2d55]">CHROMA</span>
  <em class="text-[10px] not-italic uppercase tracking-widest text-white/40">rgb split rim</em>
</div>`
});

F({
  cat: "Glow & Shades", slug: "glow-holo", name: "Holographic sheen", seed: 6,
  note: "A conic rainbow sheen slides across a pale card as the pointer moves — the foil-card effect.",
  tall: false,
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-foil"></span>
  <div class="${v.c}-in"><em>Foil 01</em><h4>Iridescent</h4><p>Move across the card.</p></div>
</div>`,
  css: (v) => `.${v.c}{--mx:50%;--my:50%;position:relative;width:100%;max-width:280px;height:150px;border-radius:${R(v)};overflow:hidden;
  background:#fffdf6;border:1px solid #e8dcc3;font-family:"Inter",system-ui,sans-serif;isolation:isolate}
.${v.c}-foil{position:absolute;inset:-30%;z-index:-1;
  background:conic-gradient(from 210deg at var(--mx) var(--my),#ff8fa8,#7fe6ff,#b79dff,#ffd98a,#8dffc4,#ff8fa8);
  filter:blur(16px) saturate(1.6);opacity:.9;transition:opacity ${DR(v)},filter ${DR(v)}}
.${v.c}:hover .${v.c}-foil{filter:blur(9px) saturate(2)}
.${v.c}-in{position:absolute;inset:1px;border-radius:inherit;display:flex;flex-direction:column;justify-content:flex-end;
  padding:14px;background:linear-gradient(180deg,rgba(255,253,246,0) 12%,rgba(255,253,246,.82) 62%,rgba(255,253,246,.96) 100%)}
.${v.c}-in em{font-style:normal;font-size:9.5px;font-weight:700;letter-spacing:.12em;text-transform:uppercase;color:#8d8170}
.${v.c}-in h4{margin:4px 0 2px;font-size:16px;letter-spacing:-.02em;color:#17191f}
.${v.c}-in p{margin:0;font-size:11.5px;color:#6b6355}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.addEventListener("mousemove", function(e){
  var r = box.getBoundingClientRect();
  box.style.setProperty("--mx", ((e.clientX - r.left) / r.width * 100).toFixed(1) + "%");
  box.style.setProperty("--my", ((e.clientY - r.top) / r.height * 100).toFixed(1) + "%");
});`,
  tw: (v) => `<div class="relative h-[150px] w-full max-w-[280px] overflow-hidden rounded-xl border border-[#e8dcc3] bg-[#fffdf6]">
  <span class="absolute -inset-1/3 bg-[conic-gradient(from_210deg,#ffb3c1,#c8f5ff,#d9c6ff,#ffe9b3,#b8ffd9,#ffb3c1)] opacity-55 blur-xl"></span>
  <div class="absolute inset-px flex flex-col justify-end rounded-[inherit] bg-[linear-gradient(170deg,rgba(255,253,246,.2),rgba(255,253,246,.86)_62%)] p-3.5">
    <em class="text-[9.5px] font-bold uppercase not-italic tracking-[0.12em] text-[#8d8170]">Foil 01</em>
    <h4 class="my-1 text-base font-semibold">Iridescent</h4>
  </div>
</div>`
});

F({
  cat: "Glow & Shades", slug: "glow-duo", name: "Duotone shade", seed: 7,
  note: "One image, two accent-derived shades, blended — no colour photography needed.",
  html: (v) => `<figure class="${v.c}">
  <div class="${v.c}-pic"></div>
  <figcaption><strong>Duotone</strong><span>accent + ink, blended once</span></figcaption>
</figure>`,
  css: (v) => `.${v.c}{margin:0;width:100%;max-width:300px;border-radius:${R(v)};overflow:hidden;font-family:"Inter",system-ui,sans-serif;border:1px solid #e8dcc3;background:#fffdf6}
.${v.c}-pic{position:relative;height:130px;isolation:isolate;
  background:radial-gradient(circle at 30% 25%,#f3e6c8,transparent 55%),linear-gradient(150deg,#d9c9a4,#8e8065)}
.${v.c}-pic::after{content:"";position:absolute;inset:0;background:var(--accent);mix-blend-mode:color;opacity:.92}
.${v.c}-pic::before{content:"";position:absolute;inset:0;background:linear-gradient(180deg,transparent 40%,rgba(11,15,22,.55));z-index:1}
.${v.c} figcaption{display:flex;flex-direction:column;gap:1px;padding:11px 13px}
.${v.c} figcaption strong{font-size:13px;letter-spacing:-.01em;color:#17191f}
.${v.c} figcaption span{font-size:10.5px;color:#8d8170;letter-spacing:.02em}`,
  tw: (v) => `<figure class="w-full max-w-[300px] overflow-hidden rounded-xl border border-[#e8dcc3] bg-[#fffdf6]">
  <div class="relative h-[130px] bg-[radial-gradient(circle_at_30%_25%,#f3e6c8,transparent_55%),linear-gradient(150deg,#d9c9a4,#8e8065)]">
    <div class="absolute inset-0 bg-[#1d4ed8] opacity-90 mix-blend-color"></div>
  </div>
  <figcaption class="px-3 py-2.5"><strong class="block text-[13px]">Duotone</strong><span class="text-[10.5px] text-[#8d8170]">accent + ink</span></figcaption>
</figure>`
});

/* ===================== FORMS ===================== */

F({
  cat: "Forms", slug: "fld-underline", name: "Underline field", seed: 1,
  note: "No box, just a rule that thickens and takes the accent as soon as the field has focus.",
  html: (v) => `<form class="${v.c}" onsubmit="return false">
  <label class="${v.c}-f"><span>Email address</span>
    <input type="email" placeholder="you@studio.com" aria-label="Email address">
    <i></i>
  </label>
  <button type="submit">Join the list</button>
</form>`,
  css: (v) => `.${v.c}{display:flex;flex-direction:column;gap:14px;width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-f{position:relative;display:block;padding-bottom:6px;border-bottom:1px solid #d5c69e}
.${v.c}-f span{display:block;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#a99c83;margin-bottom:3px}
.${v.c}-f input{width:100%;border:0;background:none;font:inherit;font-size:${FSZ(v)};color:#17191f;padding:3px 0;outline:none}
.${v.c}-f input::placeholder{color:#c0b39b}
.${v.c}-f i{position:absolute;left:0;bottom:-1px;height:1.5px;width:100%;background:var(--accent);transform:scaleX(0);transform-origin:left;
  transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-f:focus-within i{transform:scaleX(1)}
.${v.c} button{align-self:flex-start;border:0;border-radius:${R(v)};padding:${P(v)};${fill(v)};font:inherit;font-size:${FSZ(v)};
  font-weight:600;cursor:pointer;transition:${DR(v)} ${EZ(v)}}
.${v.c} button:hover{${fillHover(v)}}`,
  tw: (v) => `<form class="flex w-full max-w-[300px] flex-col gap-3.5">
  <label class="block border-b border-[#d5c69e] pb-1.5 focus-within:border-[#1d4ed8]">
    <span class="mb-0.5 block text-[10px] font-bold uppercase tracking-widest text-[#a99c83]">Email address</span>
    <input type="email" placeholder="you@studio.com" class="w-full border-0 bg-transparent py-1 text-sm outline-none">
  </label>
  <button class="self-start rounded-xl bg-[#1d4ed8] px-5 py-2.5 text-sm font-semibold text-white">Join the list</button>
</form>`
});

F({
  cat: "Forms", slug: "fld-box", name: "Boxed field with icon", seed: 2,
  note: "A filled field with a leading icon and a label that lifts into the border on focus.",
  html: (v) => `<div class="${v.c}">
  <label class="${v.c}-f">
    <i>⌕</i>
    <input type="text" placeholder=" " aria-label="Search the archive">
    <span>Search the archive</span>
  </label>
  <p class="${v.c}-hint">Try “typography” or “1998”</p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-f{position:relative;display:flex;align-items:center;gap:8px;background:#fffdf6;border:1px solid #e0d3b4;border-radius:${R(v)};
  padding:12px 12px 10px 34px;transition:border-color ${DR(v)},box-shadow ${DR(v)}}
.${v.c}-f:focus-within{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.${v.c}-f i{position:absolute;left:11px;top:50%;transform:translateY(-50%);font-style:normal;font-size:14px;color:var(--accent)}
.${v.c}-f input{width:100%;border:0;background:none;font:inherit;font-size:${FSZ(v)};color:#17191f;outline:none;padding-top:6px}
.${v.c}-f span{position:absolute;left:34px;top:50%;transform:translateY(-50%);font-size:${FSZ(v)};color:#a99c83;pointer-events:none;
  transition:all ${DR(v)} ${EZ(v)};background:linear-gradient(#fffdf6,#fffdf6)}
.${v.c}-f input:focus+span,.${v.c}-f input:not(:placeholder-shown)+span{
  top:2px;transform:none;font-size:9px;letter-spacing:.08em;text-transform:uppercase;color:var(--accent);padding:0 4px;left:30px}
.${v.c}-hint{margin:7px 2px 0;font-size:10.5px;color:#a99c83}`,
  tw: (v) => `<div class="w-full max-w-[300px]">
  <label class="relative flex items-center gap-2 rounded-xl border border-[#e0d3b4] bg-[#fffdf6] py-2.5 pl-8 pr-3 focus-within:border-[#1d4ed8] focus-within:ring-4 focus-within:ring-[#e6ebfb]">
    <i class="absolute left-3 top-1/2 -translate-y-1/2 not-italic text-[#1d4ed8]">⌕</i>
    <input type="text" placeholder="Search the archive" class="w-full border-0 bg-transparent text-sm outline-none">
  </label>
</div>`
});

F({
  cat: "Forms", slug: "fld-check", name: "Custom checkbox group", seed: 3,
  note: "Square checks that fill with the accent, draw a tick, and dim their label when unchecked.",
  html: (v) => `<fieldset class="${v.c}">
  <legend>Notify me about</legend>
  <label><input type="checkbox" checked><i></i><span>New releases</span></label>
  <label><input type="checkbox"><i></i><span>Field notes, monthly</span></label>
  <label><input type="checkbox"><i></i><span>Workshops &amp; events</span></label>
</fieldset>`,
  css: (v) => `.${v.c}{border:0;margin:0;padding:0;width:100%;max-width:280px;font-family:"Inter",system-ui,sans-serif;display:flex;flex-direction:column;gap:9px}
.${v.c} legend{font-size:10px;font-weight:700;letter-spacing:.11em;text-transform:uppercase;color:#a99c83;margin-bottom:4px}
.${v.c} label{display:flex;align-items:center;gap:9px;cursor:pointer;font-size:${FSZ(v)};color:#4a4438}
.${v.c} input{position:absolute;opacity:0;width:0;height:0}
.${v.c} i{width:18px;height:18px;border-radius:${v.sh === "pill" ? "50%" : "5px"};border:1.5px solid #c9ba99;background:#fffdf6;flex:none;
  position:relative;transition:background ${DR(v)},border-color ${DR(v)},box-shadow ${DR(v)}}
.${v.c} i::after{content:"";position:absolute;left:5.5px;top:2px;width:4px;height:8px;border:2px solid var(--accent-ink);
  border-top:0;border-left:0;transform:rotate(45deg) scale(0);transition:transform ${DR(v)} ${EZ(v)}}
.${v.c} input:checked+i{background:var(--accent);border-color:var(--accent);box-shadow:0 4px 10px -4px var(--accent-glow)}
.${v.c} input:checked+i::after{transform:rotate(45deg) scale(1)}
.${v.c} input:focus-visible+i{outline:2px solid var(--accent);outline-offset:2px}
.${v.c} label:hover i{border-color:var(--accent)}
.${v.c} label:has(input:not(:checked)) span{color:#8d8170}`,
  tw: (v) => `<fieldset class="flex w-full max-w-[280px] flex-col gap-2 border-0 p-0">
  <legend class="mb-1 text-[10px] font-bold uppercase tracking-widest text-[#a99c83]">Notify me about</legend>
  <label class="flex items-center gap-2.5 text-sm text-[#4a4438]"><input type="checkbox" class="size-4 rounded border-[#c9ba99] accent-[#1d4ed8]">New releases</label>
  <label class="flex items-center gap-2.5 text-sm text-[#4a4438]"><input type="checkbox" class="size-4 rounded border-[#c9ba99] accent-[#1d4ed8]">Field notes, monthly</label>
</fieldset>`
});

F({
  cat: "Forms", slug: "fld-switch", name: "Switch row", seed: 4,
  note: "A settings row with a sliding switch; the state word changes with it, not just the colour.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-row">
    <div><strong>Offline drafts</strong><span>Keep writing without a connection</span></div>
    <label class="${v.c}-sw"><input type="checkbox" checked aria-label="Offline drafts"><i></i><b></b></label>
  </div>
  <div class="${v.c}-row">
    <div><strong>Weekly digest</strong><span>One email, Friday morning</span></div>
    <label class="${v.c}-sw"><input type="checkbox" aria-label="Weekly digest"><i></i><b></b></label>
  </div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif;display:flex;flex-direction:column;gap:2px}
.${v.c}-row{display:flex;align-items:center;gap:14px;padding:11px 0;border-bottom:1px solid #e8dcc3}
.${v.c}-row div{flex:1;min-width:0}
.${v.c}-row strong{display:block;font-size:${FSZ(v)};letter-spacing:-.01em;color:#17191f}
.${v.c}-row span{display:block;font-size:10.5px;color:#8d8170;margin-top:1px}
.${v.c}-sw{position:relative;width:44px;height:24px;flex:none;cursor:pointer}
.${v.c}-sw input{position:absolute;opacity:0;width:0;height:0}
.${v.c}-sw i{position:absolute;inset:0;border-radius:999px;background:#e0d3b4;transition:background ${DR(v)} ${EZ(v)}}
.${v.c}-sw b{position:absolute;top:3px;left:3px;width:18px;height:18px;border-radius:50%;background:#fffdf6;
  box-shadow:0 2px 4px rgba(23,25,31,.25);transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-sw input:checked+i{background:var(--accent);box-shadow:0 0 12px var(--accent-glow)}
.${v.c}-sw input:checked~b{transform:translateX(20px)}
.${v.c}-sw input:focus-visible+i{outline:2px solid var(--accent);outline-offset:3px}`,
  wire: (v) => `root.querySelectorAll(".${v.c}-sw input").forEach(function(input){
  input.addEventListener("change", function(){
    var row = input.closest(".${v.c}-row");
    row.style.opacity = input.checked ? "1" : ".7";
  });
});`,
  tw: (v) => `<div class="flex w-full max-w-[330px] flex-col">
  <div class="flex items-center gap-3.5 border-b border-[#e8dcc3] py-2.5">
    <div class="flex-1"><strong class="block text-sm">Offline drafts</strong><span class="block text-[10.5px] text-[#8d8170]">Keep writing offline</span></div>
    <label class="relative inline-flex h-6 w-11 cursor-pointer items-center rounded-full bg-[#1d4ed8]"><input type="checkbox" checked class="peer sr-only"><i class="absolute left-0.5 size-[18px] translate-x-5 rounded-full bg-white transition peer-checked:translate-x-5"></i></label>
  </div>
</div>`
});

F({
  cat: "Forms", slug: "fld-otp", name: "One-time code field", seed: 5,
  note: "Six boxes that advance as you type, accept a pasted code, and fill the accent on completion.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-lab">Enter the 6-digit code</span>
  <div class="${v.c}-boxes">
    <input inputmode="numeric" maxlength="1" aria-label="Digit 1"><input inputmode="numeric" maxlength="1" aria-label="Digit 2">
    <input inputmode="numeric" maxlength="1" aria-label="Digit 3"><input inputmode="numeric" maxlength="1" aria-label="Digit 4">
    <input inputmode="numeric" maxlength="1" aria-label="Digit 5"><input inputmode="numeric" maxlength="1" aria-label="Digit 6">
  </div>
  <span class="${v.c}-done">Code complete — verifying…</span>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:330px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-lab{display:block;font-size:10px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#a99c83;margin-bottom:8px}
.${v.c}-boxes{display:flex;gap:6px}
.${v.c}-boxes input{width:100%;height:44px;text-align:center;font-family:ui-monospace,monospace;font-size:17px;color:#17191f;
  background:#fffdf6;border:1px solid #e0d3b4;border-radius:${R(v)};outline:none;transition:border-color ${DR(v)},box-shadow ${DR(v)},transform ${DR(v)}}
.${v.c}-boxes input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft);transform:translateY(-1px)}
.${v.c}.full .${v.c}-boxes input{border-color:var(--accent);background:var(--accent-soft);color:var(--accent-dark)}
.${v.c}-done{display:block;margin-top:8px;font-size:10.5px;color:var(--accent-dark);opacity:0;transition:opacity ${DR(v)}}
.${v.c}.full .${v.c}-done{opacity:1}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), inputs = [].slice.call(box.querySelectorAll("input"));
function check(){
  var full = inputs.every(function(i){ return i.value.length === 1; });
  box.classList.toggle("full", full);
}
inputs.forEach(function(inp, i){
  inp.addEventListener("input", function(){
    inp.value = inp.value.replace(/[^0-9]/g, "").slice(0, 1);
    if(inp.value && inputs[i + 1]) inputs[i + 1].focus();
    check();
  });
  inp.addEventListener("keydown", function(e){
    if(e.key === "Backspace" && !inp.value && inputs[i - 1]){ inputs[i - 1].focus(); }
  });
  inp.addEventListener("paste", function(e){
    var text = (e.clipboardData || window.clipboardData).getData("text").replace(/[^0-9]/g, "");
    if(!text) return;
    e.preventDefault();
    inputs.forEach(function(el, n){ el.value = text[n] || ""; });
    check();
    inputs[Math.min(text.length, inputs.length - 1)].focus();
  });
});`,
  tw: (v) => `<div class="w-full max-w-[330px]">
  <span class="mb-2 block text-[10px] font-bold uppercase tracking-widest text-[#a99c83]">Enter the 6-digit code</span>
  <div class="flex gap-1.5">
    <input maxlength="1" class="h-11 w-full rounded-lg border border-[#e0d3b4] bg-[#fffdf6] text-center font-mono text-lg outline-none focus:border-[#1d4ed8]">
    <input maxlength="1" class="h-11 w-full rounded-lg border border-[#e0d3b4] bg-[#fffdf6] text-center font-mono text-lg outline-none focus:border-[#1d4ed8]">
    <input maxlength="1" class="h-11 w-full rounded-lg border border-[#e0d3b4] bg-[#fffdf6] text-center font-mono text-lg outline-none focus:border-[#1d4ed8]">
  </div>
</div>`
});

F({
  cat: "Forms", slug: "fld-stepper", name: "Quantity stepper", seed: 6,
  note: "Minus and plus around a numeric field, with clamped limits and a live price line.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-ctrl">
    <button type="button" data-step="-1" aria-label="Decrease">−</button>
    <input type="number" value="1" min="1" max="9" aria-label="Quantity">
    <button type="button" data-step="1" aria-label="Increase">+</button>
  </div>
  <span class="${v.c}-total">£24.00</span>
</div>`,
  css: (v) => `.${v.c}{display:flex;align-items:center;gap:16px;font-family:"Inter",system-ui,sans-serif;padding:8px 10px;
  background:#fffdf6;border:1px solid #e8dcc3;border-radius:${R(v)}}
.${v.c}-ctrl{display:flex;align-items:center;border:1px solid #e0d3b4;border-radius:${R(v)};overflow:hidden}
.${v.c}-ctrl button{width:32px;height:32px;border:0;background:#fbf6e9;color:#4a4438;font:inherit;font-size:15px;cursor:pointer;transition:${DR(v)}}
.${v.c}-ctrl button:hover{background:var(--accent);color:var(--accent-ink)}
.${v.c}-ctrl input{width:38px;height:32px;border:0;border-left:1px solid #e0d3b4;border-right:1px solid #e0d3b4;text-align:center;
  font:inherit;font-size:13px;background:#fffdf6;color:#17191f;-moz-appearance:textfield;outline:none}
.${v.c}-ctrl input::-webkit-outer-spin-button,.${v.c}-ctrl input::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.${v.c}-total{margin-left:auto;font-size:13px;font-weight:600;color:#17191f;font-variant-numeric:tabular-nums}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), input = box.querySelector("input"), total = box.querySelector(".${v.c}-total");
var unit = 24;
function paint(){
  var n = Math.max(1, Math.min(9, Number(input.value) || 1));
  input.value = n;
  total.textContent = "£" + (n * unit).toFixed(2);
}
box.querySelectorAll("[data-step]").forEach(function(b){
  b.addEventListener("click", function(){
    input.value = Number(input.value) + Number(b.dataset.step);
    paint();
  });
});
input.addEventListener("input", paint);
paint();`,
  tw: (v) => `<div class="flex items-center gap-4 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] px-2.5 py-2">
  <div class="flex items-center overflow-hidden rounded-lg border border-[#e0d3b4]">
    <button class="size-8 bg-[#fbf6e9] text-sm">−</button>
    <input value="1" class="h-8 w-9 border-x border-[#e0d3b4] bg-[#fffdf6] text-center text-[13px]">
    <button class="size-8 bg-[#fbf6e9] text-sm">+</button>
  </div>
  <span class="ml-auto text-[13px] font-semibold">£24.00</span>
</div>`
});

F({
  cat: "Forms", slug: "fld-scale", name: "Segmented scale", seed: 7,
  note: "A 1–5 agreement scale where the chosen number locks in and the ends are labelled.",
  html: (v) => `<div class="${v.c}">
  <p class="${v.c}-q">How clear was the brief?</p>
  <div class="${v.c}-scale" role="group" aria-label="Rating 1 to 5">
    <button type="button">1</button><button type="button">2</button><button type="button" class="on">3</button><button type="button">4</button><button type="button">5</button>
  </div>
  <div class="${v.c}-ends"><span>Muddy</span><span>Crystal</span></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:300px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-q{margin:0 0 9px;font-size:${FSZ(v)};font-weight:500;color:#17191f}
.${v.c}-scale{display:flex;gap:5px}
.${v.c}-scale button{flex:1;height:36px;border:1px solid #e0d3b4;border-radius:${R(v)};background:#fffdf6;font:inherit;font-size:12.5px;
  color:#6b6355;cursor:pointer;transition:${DR(v)} ${EZ(v)}}
.${v.c}-scale button:hover{border-color:var(--accent);color:var(--accent);transform:translateY(-1px)}
.${v.c}-scale button.on{${fill(v)};font-weight:700;transform:none}
.${v.c}-ends{display:flex;justify-content:space-between;margin-top:6px;font-size:10px;letter-spacing:.04em;text-transform:uppercase;color:#a99c83}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
box.querySelectorAll("button").forEach(function(b){
  b.addEventListener("click", function(){
    box.querySelectorAll("button").forEach(function(x){ x.classList.remove("on"); });
    b.classList.add("on");
  });
});`,
  tw: (v) => `<div class="w-full max-w-[300px]">
  <p class="mb-2 text-sm font-medium">How clear was the brief?</p>
  <div class="flex gap-1.5 text-xs">
    <button class="h-9 flex-1 rounded-lg border border-[#e0d3b4] bg-[#fffdf6]">1</button>
    <button class="h-9 flex-1 rounded-lg border border-[#e0d3b4] bg-[#fffdf6]">2</button>
    <button class="h-9 flex-1 rounded-lg bg-[#1d4ed8] font-bold text-white">3</button>
    <button class="h-9 flex-1 rounded-lg border border-[#e0d3b4] bg-[#fffdf6]">4</button>
    <button class="h-9 flex-1 rounded-lg border border-[#e0d3b4] bg-[#fffdf6]">5</button>
  </div>
</div>`
});

F({
  cat: "Forms", slug: "fld-drop", name: "File drop zone", seed: 8,
  note: "Drag a file in and the zone fills with the accent; the chosen file name replaces the prompt.",
  html: (v) => `<div class="${v.c}">
  <input type="file" id="${v.c}-file" hidden>
  <label class="${v.c}-zone" for="${v.c}-file">
    <span class="${v.c}-icon">↑</span>
    <strong class="${v.c}-title">Drop a file or click to browse</strong>
    <em class="${v.c}-note">PDF, PNG or DOCX · up to 10 MB</em>
  </label>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;font-family:"Inter",system-ui,sans-serif}
.${v.c}-zone{display:flex;flex-direction:column;align-items:center;gap:5px;padding:20px 14px;border-radius:${R(v)};
  border:1.5px dashed #d5c69e;background:#fffdf6;cursor:pointer;text-align:center;transition:${DR(v)} ${EZ(v)}}
.${v.c}-zone:hover,.${v.c}-zone.over{border-color:var(--accent);background:var(--accent-soft)}
.${v.c}-icon{width:30px;height:30px;border-radius:50%;background:var(--accent-soft);color:var(--accent-dark);
  display:grid;place-items:center;font-size:14px;margin-bottom:2px}
.${v.c}-title{font-size:12.5px;font-weight:600;color:#17191f}
.${v.c}-note{font-style:normal;font-size:10.5px;color:#a99c83}
.${v.c}-zone.over .${v.c}-icon{background:var(--accent);color:var(--accent-ink)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), zone = box.querySelector(".${v.c}-zone"), title = box.querySelector(".${v.c}-title"), note = box.querySelector(".${v.c}-note"), input = box.querySelector("input");
["dragenter","dragover"].forEach(function(ev){
  zone.addEventListener(ev, function(e){ e.preventDefault(); zone.classList.add("over"); });
});
["dragleave","drop"].forEach(function(ev){
  zone.addEventListener(ev, function(e){ e.preventDefault(); zone.classList.remove("over"); });
});
zone.addEventListener("drop", function(e){
  var f = e.dataTransfer && e.dataTransfer.files[0];
  if(f){ title.textContent = f.name; note.textContent = Math.max(1, Math.round(f.size / 1024)) + " KB ready to upload"; }
});
input.addEventListener("change", function(){
  if(input.files[0]){ title.textContent = input.files[0].name; note.textContent = "Selected — click to replace"; }
});`,
  tw: (v) => `<div class="w-full max-w-[320px]">
  <label class="flex cursor-pointer flex-col items-center gap-1 rounded-xl border-[1.5px] border-dashed border-[#d5c69e] bg-[#fffdf6] px-4 py-5 text-center transition hover:border-[#1d4ed8] hover:bg-[#e6ebfb]">
    <span class="mb-0.5 grid size-[30px] place-items-center rounded-full bg-[#e6ebfb] text-[#173f9e]">↑</span>
    <strong class="text-[12.5px]">Drop a file or click to browse</strong>
    <em class="text-[10.5px] not-italic text-[#a99c83]">PDF, PNG or DOCX · 10 MB</em>
  </label>
</div>`
});

/* ====================================================================
   Form fields, round two — glowing focus, OTP group, search with a
   glow ring and a newsletter block.
   ==================================================================== */

F({
  cat: "Forms", slug: "gl-input", name: "Glow focus field", seed: 231,
  note: "The field lifts and takes a soft accent ring only while it has focus.",
  html: (v) => `<div class="${v.c}">
  <label for="${v.c}-i">Work email</label>
  <div class="${v.c}-w"><input id="${v.c}-i" type="email" placeholder="you@studio.co" autocomplete="off"></div>
  <p class="${v.c}-h">We only email about releases.</p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;padding:18px;border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif}
.${v.c} label{display:block;font-size:8.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#6b6355;margin-bottom:6px}
.${v.c}-w{position:relative}
.${v.c}-w::after{content:"";position:absolute;inset:-3px;border-radius:calc(${R(v)} + 3px);border:1.5px solid var(--accent);
  opacity:0;transition:opacity .2s;pointer-events:none}
.${v.c}-w:focus-within::after{opacity:1;box-shadow:0 0 0 4px var(--accent-soft)}
.${v.c}-w input{width:100%;box-sizing:border-box;border:1px solid #d5c69e;border-radius:${R(v)};padding:9px 11px;
  font:inherit;font-size:12px;color:#17191f;background:#fffdf6;outline:none;transition:border-color .2s}
.${v.c}-w input:focus{border-color:var(--accent)}
.${v.c}-w input::placeholder{color:#a2988a}
.${v.c}-h{margin:7px 0 0;font-size:10px;color:#6b6355}`,
  tw: (v) => `<div class="relative w-full max-w-[320px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4">
  <label class="mb-1.5 block text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#6b6355]">Work email</label>
  <input type="email" placeholder="you@studio.co" class="w-full rounded-xl border border-[#d5c69e] px-2.5 py-2 text-[12px] outline-none focus:border-[#1d4ed8]">
  <p class="mb-0 mt-2 text-[10px] text-[#6b6355]">We only email about releases.</p>
</div>`
});

F({
  cat: "Forms", slug: "gl-otp", name: "OTP code group", seed: 232,
  note: "Six single-character boxes with a caret that advances as you type; paste a code and it fills.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-k">Verify your email</span>
  <div class="${v.c}-g" role="group" aria-label="Verification code">
    <input inputmode="numeric" maxlength="1" aria-label="Digit 1"><input inputmode="numeric" maxlength="1" aria-label="Digit 2">
    <input inputmode="numeric" maxlength="1" aria-label="Digit 3"><input inputmode="numeric" maxlength="1" aria-label="Digit 4">
  </div>
  <p class="${v.c}-h">Sent to p•••@studio.co</p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:320px;padding:18px;border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-k{display:block;font-size:11.5px;font-weight:700;color:#17191f;margin-bottom:9px}
.${v.c}-g{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}
.${v.c}-g input{width:100%;box-sizing:border-box;aspect-ratio:1/1.15;text-align:center;font:inherit;font-size:16px;font-weight:800;
  color:#17191f;border:1px solid #d5c69e;border-radius:${R(v)};background:#fffdf6;outline:none;transition:border-color .18s,box-shadow .18s}
.${v.c}-g input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.${v.c}-h{margin:9px 0 0;font-size:10px;color:#6b6355}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var ins = box.querySelectorAll("input");
ins.forEach(function (el, i) {
  el.addEventListener("input", function () {
    el.value = (el.value || "").replace(/[^0-9]/g, "").slice(0, 1);
    if (el.value && ins[i + 1]) ins[i + 1].focus();
  });
  el.addEventListener("keydown", function (e) {
    if (e.key === "Backspace" && !el.value && ins[i - 1]) ins[i - 1].focus();
  });
  el.addEventListener("click", function (e) { e.stopPropagation(); });
});
ins.forEach(function (el) { el.addEventListener("focus", function () { el.select && el.select(); }); });`,
  tw: (v) => `<div class="relative w-full max-w-[320px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4">
  <span class="mb-2 block text-[11.5px] font-bold">Verify your email</span>
  <div class="grid grid-cols-4 gap-1.5">
    <input maxlength="1" class="aspect-[1/1.15] w-full rounded-xl border border-[#d5c69e] text-center text-[16px] font-extrabold outline-none focus:border-[#1d4ed8]" aria-label="Digit 1">
    <input maxlength="1" class="aspect-[1/1.15] w-full rounded-xl border border-[#d5c69e] text-center text-[16px] font-extrabold outline-none focus:border-[#1d4ed8]" aria-label="Digit 2">
    <input maxlength="1" class="aspect-[1/1.15] w-full rounded-xl border border-[#d5c69e] text-center text-[16px] font-extrabold outline-none focus:border-[#1d4ed8]" aria-label="Digit 3">
    <input maxlength="1" class="aspect-[1/1.15] w-full rounded-xl border border-[#d5c69e] text-center text-[16px] font-extrabold outline-none focus:border-[#1d4ed8]" aria-label="Digit 4">
  </div>
  <p class="mb-0 mt-2 text-[10px] text-[#6b6355]">Sent to p•••@studio.co</p>
</div>`
});

F({
  cat: "Forms", slug: "gl-search", name: "Glow search bar", seed: 233,
  note: "A search field with a live result count and a glowing focus ring on the whole bar.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-b">
    <span aria-hidden="true">⌕</span>
    <input type="search" placeholder="Search components…" aria-label="Search components">
    <kbd>⌘K</kbd>
  </div>
  <div class="${v.c}-res"><b>24</b><span>matches · cards, hover, text</span></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;padding:18px;border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-b{display:flex;align-items:center;gap:8px;border:1px solid #d5c69e;border-radius:${R(v)};padding:8px 11px;
  transition:box-shadow .2s,border-color .2s}
.${v.c}-b:focus-within{border-color:var(--accent);box-shadow:0 0 0 4px var(--accent-soft)}
.${v.c}-b span{font-size:14px;color:var(--accent);line-height:1}
.${v.c}-b input{flex:1 1 auto;min-width:0;border:0;background:none;font:inherit;font-size:12px;color:#17191f;outline:none}
.${v.c}-b input::placeholder{color:#a2988a}
.${v.c}-b kbd{font-family:inherit;font-size:9px;font-weight:700;color:#6b6355;border:1px solid #e8dcc3;border-radius:5px;padding:2px 5px}
.${v.c}-res{display:flex;align-items:baseline;gap:5px;margin-top:8px}
.${v.c}-res b{font-size:13px;font-weight:800;color:var(--accent)}
.${v.c}-res span{font-size:10px;color:#6b6355}`,
  tw: (v) => `<div class="relative w-full max-w-[340px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4">
  <div class="flex items-center gap-2 rounded-xl border border-[#d5c69e] px-3 py-2 focus-within:border-[#1d4ed8]"><span class="text-[14px] text-[#1d4ed8]">⌕</span><input type="search" placeholder="Search components…" class="min-w-0 flex-1 border-0 bg-transparent text-[12px] outline-none" aria-label="Search components"><kbd class="rounded border border-[#e8dcc3] px-1.5 text-[9px] font-bold text-[#6b6355]">⌘K</kbd></div>
  <div class="mt-2 flex items-baseline gap-1.5"><b class="text-[13px] font-extrabold text-[#1d4ed8]">24</b><span class="text-[10px] text-[#6b6355]">matches · cards, hover, text</span></div>
</div>`
});

F({
  cat: "Forms", slug: "gl-newsletter", name: "Newsletter with glow", seed: 234,
  note: "An email row with an inline submit and a ring that lights on focus.",
  html: (v) => `<div class="${v.c}">
  <b>One email, once a month</b>
  <p>New pieces, palettes and release notes.</p>
  <div class="${v.c}-row">
    <input type="email" placeholder="you@studio.co" aria-label="Email">
    <button type="button">Join</button>
  </div>
  <span class="${v.c}-tiny">No spam. Unsubscribe in one click.</span>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:340px;padding:18px;border:1px solid var(--accent);border-radius:${R(v)};
  background:linear-gradient(160deg,var(--accent-soft),#fffdf6 60%);font-family:"Inter",system-ui,sans-serif;
  box-shadow:0 10px 30px -24px var(--accent-glow)}
.${v.c} b{display:block;font-size:12px;font-weight:800;color:#17191f;letter-spacing:-.01em}
.${v.c} p{margin:3px 0 10px;font-size:10.5px;color:#6b6355;line-height:1.45}
.${v.c}-row{display:flex;gap:5px}
.${v.c}-row input{flex:1 1 auto;min-width:0;border:1px solid #d5c69e;border-radius:${R(v)};padding:8px 10px;font:inherit;font-size:11.5px;
  background:#fffdf6;color:#17191f;outline:none;transition:box-shadow .2s,border-color .2s}
.${v.c}-row input:focus{border-color:var(--accent);box-shadow:0 0 0 3px var(--accent-soft)}
.${v.c}-row button{border:1px solid var(--accent);background:var(--accent);color:var(--accent-ink);font:inherit;font-size:11px;
  font-weight:700;padding:0 13px;border-radius:${R(v)};cursor:pointer;transition:background .2s}
.${v.c}-row button:hover{background:var(--accent-dark)}
.${v.c}-tiny{display:block;margin-top:7px;font-size:9px;color:#8a7d64}`,
  tw: (v) => `<div class="relative w-full max-w-[340px] rounded-2xl border border-[#1d4ed8] bg-gradient-to-br from-[#cfe0ff] to-[#fffdf6] p-4">
  <b class="block text-[12px] font-extrabold">One email, once a month</b>
  <p class="mb-2.5 mt-1 text-[10.5px] leading-snug text-[#6b6355]">New pieces, palettes and release notes.</p>
  <div class="flex gap-1.5"><input type="email" placeholder="you@studio.co" class="min-w-0 flex-1 rounded-xl border border-[#d5c69e] px-2.5 py-2 text-[11.5px] outline-none"><button type="button" class="rounded-xl bg-[#1d4ed8] px-3 text-[11px] font-bold text-[#fffdf6]">Join</button></div>
  <span class="mt-1.5 block text-[9px] text-[#8a7d64]">No spam. Unsubscribe in one click.</span>
</div>`
});
