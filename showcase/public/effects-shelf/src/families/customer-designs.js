import { TS, R, FSZ, EZ, DR, fill, F } from "../core/engine.js";

/* ===================== CUSTOMER DESIGNS =====================
   Social proof, built the way client pages actually use it:
   testimonials, rating strips, proof metrics, avatar stacks,
   before/after results, logo marquees, trust badges, bento walls,
   NPS panels, spotlights, carousels and live purchase tickers.
   Every family shares one surface system (csSurface) so a piece can
   be a white card, a tinted card, an outline, a dark card or glass.
   ============================================================ */

const CS_INK = "#17191f", CS_SURF = "#fffdf6", CS_LINE = "#e8dcc3", CS_MUT = "#6b6355";

function csSurface(v) {
  var out = csSurfaceRaw(v);
  return out.charAt(out.length - 1) === ";" ? out : out + ";";
}
function csSurfaceRaw(v) {
  switch (v.t) {
    case "soft": return "--cs-bg:var(--accent-soft);--cs-ink:" + CS_INK + ";--cs-mut:#474136;--cs-line:rgba(23,25,31,.10);--cs-bd:1px solid rgba(23,25,31,.06);--cs-sh:0 1px 2px rgba(23,25,31,.05)";
    case "outline": return "--cs-bg:transparent;--cs-ink:" + CS_INK + ";--cs-mut:" + CS_MUT + ";--cs-line:rgba(23,25,31,.14);--cs-bd:1.5px solid var(--accent);--cs-sh:none";
    case "gradient": return "--cs-bg:linear-gradient(150deg,var(--accent-soft)," + CS_SURF + " 78%);--cs-ink:" + CS_INK + ";--cs-mut:" + CS_MUT + ";--cs-line:rgba(23,25,31,.10);--cs-bd:1px solid rgba(23,25,31,.06);--cs-sh:0 2px 10px -4px rgba(23,25,31,.14)";
    case "glow": return "--cs-bg:" + CS_SURF + ";--cs-ink:" + CS_INK + ";--cs-mut:" + CS_MUT + ";--cs-line:" + CS_LINE + ";--cs-bd:1px solid " + CS_LINE + ";--cs-sh:0 18px 44px -26px var(--accent-glow),0 0 0 1px var(--accent-glow)";
    case "duotone": return "--cs-bg:linear-gradient(150deg,var(--accent),var(--accent-dark));--cs-ink:var(--accent-ink);--cs-mut:rgba(255,255,255,.78);--cs-line:rgba(255,255,255,.22);--cs-bd:1px solid transparent;--cs-sh:0 16px 36px -22px var(--accent-glow)";
    case "rim": return "--cs-bg:linear-gradient(#141821,#141821) padding-box,conic-gradient(from 150deg,var(--accent),#ffffff,var(--accent),#0b0f16) border-box;--cs-ink:#f4f6fb;--cs-mut:#9aa7bd;--cs-line:rgba(255,255,255,.16);--cs-bd:1.5px solid transparent;--cs-sh:0 18px 40px -24px rgba(0,0,0,.6)";
    case "ghost": return "--cs-bg:transparent;--cs-ink:" + CS_INK + ";--cs-mut:" + CS_MUT + ";--cs-line:#d5c69e;--cs-bd:1.5px dashed #d5c69e;--cs-sh:none";
    case "ink": return "--cs-bg:" + CS_INK + ";--cs-ink:" + CS_SURF + ";--cs-mut:#a9b0bd;--cs-line:rgba(255,255,255,.14);--cs-bd:1px solid " + CS_INK + ";--cs-sh:0 12px 30px -20px rgba(23,25,31,.9)";
    case "frost": return "--cs-bg:rgba(255,253,246,.62);--cs-ink:" + CS_INK + ";--cs-mut:" + CS_MUT + ";--cs-line:rgba(23,25,31,.12);--cs-bd:1px solid rgba(23,25,31,.10);--cs-sh:0 8px 30px -18px rgba(23,25,31,.4)";
    default: return "--cs-bg:" + CS_SURF + ";--cs-ink:" + CS_INK + ";--cs-mut:" + CS_MUT + ";--cs-line:" + CS_LINE + ";--cs-bd:1px solid " + CS_LINE + ";--cs-sh:0 2px 8px rgba(23,25,31,.05)";
  }
}
function csCard(v, w) {
  return "position:relative;width:100%;max-width:" + (w || "360px") + ";background:var(--cs-bg);border:var(--cs-bd);" +
    "border-radius:" + R(v) + ";box-shadow:var(--cs-sh);color:var(--cs-ink);" +
    "font-family:\"Inter\",system-ui,sans-serif;overflow:hidden;";
}
function csStars(extra) {
  return "<span style=\"color:var(--accent);letter-spacing:.08em;font-size:12px;" + (extra || "") + "\" aria-label=\"5 out of 5\">★★★★★</span>";
}
function csAv(initials, cls) {
  return "<span class=\"" + cls + "\" style=\"background:var(--accent);color:var(--accent-ink)\">" + initials + "</span>";
}

/* 1 — testimonial quote card */
F({
  cat: "Customer Designs", slug: "cs-quote", name: "Testimonial quote card", seed: 81,
  note: "The workhorse review card: avatar, name and role, five stars, the quote, and a verified line.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-top">
    ${csAv("NP", v.c + "-av")}
    <div class="${v.c}-who"><b>Nadia Prior</b><span>Head of Ops · Northwind</span></div>
    <span class="${v.c}-mark">“</span>
  </div>
  <blockquote class="${v.c}-q">We moved six spreadsheets into one view in a fortnight. Nobody has asked for the old process since.</blockquote>
  <div class="${v.c}-foot">${csStars()}<em>Verified customer · March 2026</em></div>
</article>`,
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v)}padding:18px 20px 16px;transition:transform ${DR(v)} ${EZ(v)},box-shadow ${DR(v)}}
.${v.c}:hover{transform:translateY(-3px)}
.${v.c}-top{display:flex;align-items:center;gap:10px;position:relative}
.${v.c}-av{width:38px;height:38px;border-radius:50%;display:grid;place-items:center;font-size:12.5px;font-weight:700;flex:none;letter-spacing:.02em}
.${v.c}-who{display:flex;flex-direction:column;min-width:0}
.${v.c}-who b{font-size:13px;font-weight:700;letter-spacing:-.01em}
.${v.c}-who span{font-size:10.5px;color:var(--cs-mut);letter-spacing:.02em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.${v.c}-mark{margin-left:auto;font-size:38px;line-height:.6;color:var(--accent);opacity:.35;font-family:Georgia,serif;padding-top:10px}
.${v.c}-q{margin:12px 0 12px;font-size:${FSZ(v)};line-height:1.58;color:var(--cs-ink);letter-spacing:-.005em}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;gap:10px;padding-top:10px;border-top:1px solid var(--cs-line)}
.${v.c}-foot em{font-style:normal;font-size:9.5px;letter-spacing:.04em;color:var(--cs-mut);text-transform:uppercase}`,
  tw: (v) => `<article class="w-full max-w-[360px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-5 pb-4 pt-[18px] shadow-sm transition hover:-translate-y-0.5">
  <div class="flex items-center gap-2.5">
    <span class="grid h-[38px] w-[38px] flex-none place-items-center rounded-full bg-[#1d4ed8] text-[12.5px] font-bold text-white">NP</span>
    <div class="min-w-0"><b class="block text-[13px] font-bold">Nadia Prior</b><span class="block truncate text-[10.5px] text-[#6b6355]">Head of Ops · Northwind</span></div>
    <span class="ml-auto pt-2 font-serif text-[38px] leading-[0.6] text-[#1d4ed8]/35">“</span>
  </div>
  <blockquote class="mb-3 mt-3 text-[13.5px] leading-relaxed">We moved six spreadsheets into one view in a fortnight. Nobody has asked for the old process since.</blockquote>
  <div class="flex items-center justify-between gap-2.5 border-t border-[#e8dcc3] pt-2.5">
    <span class="text-xs tracking-widest text-[#1d4ed8]">★★★★★</span>
    <em class="text-[9.5px] uppercase not-italic tracking-[0.04em] text-[#6b6355]">Verified customer · March 2026</em>
  </div>
</article>`
});

/* 2 — video / audio quote card */
F({
  cat: "Customer Designs", slug: "cs-quote-media", name: "Video quote card", seed: 82,
  note: "A quote card with a still frame, a play control, duration and a caption track — proof you can press.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-media">
    <span class="${v.c}-grain"></span>
    <button class="${v.c}-play" type="button" aria-label="Play the customer story"><i></i></button>
    <span class="${v.c}-dur">02:14</span>
    <span class="${v.c}-wave">${Array.from({ length: 22 }).map(function (_, i) { return `<i style="height:${6 + ((i * 7) % 18)}px"></i>`; }).join("")}</span>
  </div>
  <div class="${v.c}-body">
    <blockquote>“It took one afternoon to switch. Our reps stopped emailing screenshots.”</blockquote>
    <div class="${v.c}-by">${csAv("JA", v.c + "-av")}<div><b>Jonas Achterberg</b><span>Revenue lead · Kite &amp; Co</span></div></div>
  </div>
</article>`,
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v)}transition:box-shadow ${DR(v)} ${EZ(v)}}
.${v.c}:hover{box-shadow:0 20px 40px -26px rgba(23,25,31,.5)}
.${v.c}-media{position:relative;height:112px;background:radial-gradient(circle at 26% 24%,var(--accent-glow),transparent 60%),linear-gradient(140deg,var(--accent-dark),#141821);overflow:hidden}
.${v.c}-grain{position:absolute;inset:0;background-image:repeating-linear-gradient(0deg,rgba(255,255,255,.05) 0 1px,transparent 1px 3px);opacity:.5}
.${v.c}-play{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:42px;height:42px;border-radius:50%;
  border:1px solid rgba(255,255,255,.6);background:rgba(255,255,255,.16);backdrop-filter:blur(6px);display:grid;place-items:center;
  cursor:pointer;transition:transform ${DR(v)} ${EZ(v)},background ${DR(v)}}
.${v.c}-play i{width:0;height:0;border-left:11px solid #fff;border-top:7px solid transparent;border-bottom:7px solid transparent;margin-left:3px}
.${v.c}-play:hover{transform:translate(-50%,-50%) scale(1.1);background:rgba(255,255,255,.3)}
.${v.c}-dur{position:absolute;right:10px;top:9px;font-family:var(--mono,ui-monospace);font-size:9.5px;letter-spacing:.06em;color:#fff;background:rgba(0,0,0,.45);padding:2px 6px;border-radius:5px}
.${v.c}-wave{position:absolute;left:12px;right:12px;bottom:10px;display:flex;align-items:flex-end;gap:2px;height:24px;opacity:.55}
.${v.c}-wave i{flex:1;background:var(--accent);border-radius:1px;animation:${v.c}-wave 1.6s ${EZ(v)} infinite alternate}
.${v.c}-wave i:nth-child(3n){animation-delay:.2s}.${v.c}-wave i:nth-child(4n){animation-delay:.45s}
@keyframes ${v.c}-wave{from{transform:scaleY(.35)}to{transform:scaleY(1)}}
.${v.c}-body{padding:14px 18px 16px}
.${v.c}-body blockquote{margin:0 0 12px;font-size:${FSZ(v)};line-height:1.55;color:var(--cs-ink)}
.${v.c}-by{display:flex;align-items:center;gap:9px}
.${v.c}-av{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;font-size:10.5px;font-weight:700;flex:none}
.${v.c}-by b{display:block;font-size:11.5px}
.${v.c}-by span{font-size:10px;color:var(--cs-mut)}`,
  tw: (v) => `<article class="w-full max-w-[360px] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] shadow-sm">
  <div class="relative h-28 bg-[linear-gradient(140deg,#173f9e,#141821)]">
    <span class="absolute left-1/2 top-1/2 grid h-[42px] w-[42px] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/60 bg-white/20">▶</span>
    <span class="absolute right-2.5 top-2 rounded bg-black/45 px-1.5 py-0.5 font-mono text-[9.5px] text-white">02:14</span>
  </div>
  <div class="px-[18px] pb-4 pt-3.5">
    <blockquote class="mb-3 text-[13.5px] leading-relaxed">“It took one afternoon to switch. Our reps stopped emailing screenshots.”</blockquote>
    <div class="flex items-center gap-2.5">
      <span class="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#1d4ed8] text-[10.5px] font-bold text-white">JA</span>
      <div><b class="block text-[11.5px]">Jonas Achterberg</b><span class="text-[10px] text-[#6b6355]">Revenue lead · Kite &amp; Co</span></div>
    </div>
  </div>
</article>`
});

/* 3 — star rating review strip */
F({
  cat: "Customer Designs", slug: "cs-rating", name: "Rating review strip", seed: 83,
  note: "A wide rating summary: the average, a full star row, review count, platform and a short pull quote.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-score"><b>4.9</b><span>out of 5</span></div>
  <div class="${v.c}-mid">
    ${csStars("font-size:15px")}
    <p>1,284 reviews · 96% would recommend</p>
  </div>
  <div class="${v.c}-plat"><i></i>Trustpilot</div>
</div>`,
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v, "430px")}display:flex;align-items:center;gap:16px;padding:16px 20px;flex-wrap:wrap}
.${v.c}-score{display:flex;flex-direction:column;line-height:1;padding-right:16px;border-right:1px solid var(--cs-line)}
.${v.c}-score b{font-size:34px;font-weight:800;letter-spacing:-.04em;color:var(--accent)}
.${v.c}-score span{margin-top:5px;font-size:9.5px;letter-spacing:.09em;text-transform:uppercase;color:var(--cs-mut)}
.${v.c}-mid{flex:1 1 150px;min-width:0}
.${v.c}-mid p{margin:5px 0 0;font-size:11.5px;color:var(--cs-mut)}
.${v.c}-plat{display:inline-flex;align-items:center;gap:6px;font-size:10.5px;font-weight:700;letter-spacing:.03em;color:var(--cs-ink);background:var(--cs-line);padding:5px 9px;border-radius:6px}
.${v.c}-plat i{width:7px;height:7px;border-radius:50%;background:var(--accent);box-shadow:0 0 0 3px var(--accent-glow)}`,
  tw: (v) => `<div class="flex w-full max-w-[430px] flex-wrap items-center gap-4 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-5 py-4 shadow-sm">
  <div class="border-r border-[#e8dcc3] pr-4"><b class="block text-[34px] font-extrabold leading-none tracking-[-0.04em] text-[#1d4ed8]">4.9</b><span class="mt-1 block text-[9.5px] uppercase tracking-[0.09em] text-[#6b6355]">out of 5</span></div>
  <div class="min-w-0 flex-1"><span class="text-[15px] tracking-widest text-[#1d4ed8]">★★★★★</span><p class="mt-1 text-[11.5px] text-[#6b6355]">1,284 reviews · 96% would recommend</p></div>
  <div class="inline-flex items-center gap-1.5 rounded-md bg-[#e8dcc3] px-2.5 py-1 text-[10.5px] font-bold">● Trustpilot</div>
</div>`
});

/* 4 — social proof metric bar */
F({
  cat: "Customer Designs", slug: "cs-metrics", name: "Proof metric bar", seed: 84,
  note: "Three counting figures with labels — the strip that sits under a hero to make a claim concrete.",
  html: (v) => `<div class="${v.c}">
  ${[["12", "k", "Customers on board"], ["98", "%", "Stay after year one"], ["4.9", "/5", "Average rating"]].map(function (m, i) {
    return `<div class="${v.c}-cell"><b data-n="${m[0]}">0</b><i>${m[1]}</i><span>${m[2]}</span></div>`;
  }).join("")}
</div>`,
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v, "430px")}display:grid;grid-template-columns:repeat(3,1fr);padding:18px 8px}
.${v.c}-cell{text-align:center;padding:0 10px;border-left:1px solid var(--cs-line)}
.${v.c}-cell:first-child{border-left:0}
.${v.c}-cell b{font-size:${v.sz === "lg" ? "30px" : v.sz === "sm" ? "22px" : "26px"};font-weight:800;letter-spacing:-.03em;color:var(--cs-ink);font-variant-numeric:tabular-nums}
.${v.c}-cell i{font-style:normal;font-size:13px;font-weight:700;color:var(--accent);margin-left:1px}
.${v.c}-cell span{display:block;margin-top:5px;font-size:9.5px;line-height:1.35;letter-spacing:.04em;text-transform:uppercase;color:var(--cs-mut)}`,
  wire: (v) => `var cells = root.querySelectorAll(".${v.c}-cell b");
cells.forEach(function(el){
  var target = parseFloat(el.getAttribute("data-n")), dec = target % 1 !== 0, t0 = null;
  function step(ts){
    if (!t0) t0 = ts;
    var p = Math.min((ts - t0) / 1000, 1), val = target * (1 - Math.pow(1 - p, 3));
    el.textContent = dec ? val.toFixed(1) : Math.round(val).toLocaleString("en-US");
    if (p < 1) requestAnimationFrame(step);
  }
  requestAnimationFrame(step);
});`,
  tw: (v) => `<div class="grid w-full max-w-[430px] grid-cols-3 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-2 py-4 shadow-sm">
  <div class="border-l border-[#e8dcc3] px-2.5 text-center first:border-l-0"><b class="text-[26px] font-extrabold tracking-[-0.03em]">12</b><i class="text-[13px] font-bold not-italic text-[#1d4ed8]">k</i><span class="mt-1 block text-[9.5px] uppercase tracking-[0.04em] text-[#6b6355]">Customers on board</span></div>
  <div class="border-l border-[#e8dcc3] px-2.5 text-center"><b class="text-[26px] font-extrabold tracking-[-0.03em]">98</b><i class="text-[13px] font-bold not-italic text-[#1d4ed8]">%</i><span class="mt-1 block text-[9.5px] uppercase tracking-[0.04em] text-[#6b6355]">Stay after year one</span></div>
  <div class="border-l border-[#e8dcc3] px-2.5 text-center"><b class="text-[26px] font-extrabold tracking-[-0.03em]">4.9</b><i class="text-[13px] font-bold not-italic text-[#1d4ed8]">/5</i><span class="mt-1 block text-[9.5px] uppercase tracking-[0.04em] text-[#6b6355]">Average rating</span></div>
</div>`
});

/* 5 — avatar stack with tooltips */
F({
  cat: "Customer Designs", slug: "cs-avatars", name: "Avatar stack with tooltips", seed: 85,
  note: "Overlapping customer avatars; each one reveals a name and role on hover, with a count of the rest.",
  html: (v) => {
    var people = [["AR", "Amara Reyes", "Design lead"], ["TS", "Tobias Sand", "Founder"], ["ML", "Mei Lin", "PM"], ["DK", "Dev Kapoor", "Engineer"]];
    return `<div class="${v.c}">
  <span class="${v.c}-label">Loved by 2,400+ teams</span>
  <div class="${v.c}-stack">
    ${people.map(function (p, i) { return `<span class="${v.c}-p" style="z-index:${9 - i}"><span class="${v.c}-av" style="background:var(--accent);color:var(--accent-ink)">${p[0]}</span><span class="${v.c}-tip"><b>${p[1]}</b>${p[2]}</span></span>`; }).join("")}
    <span class="${v.c}-more">+2.4k</span>
  </div>
</div>`;
  },
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v, "430px")}padding:16px 20px;display:flex;align-items:center;gap:16px;flex-wrap:wrap}
.${v.c}-label{font-size:11.5px;font-weight:600;letter-spacing:.01em;color:var(--cs-mut)}
.${v.c}-stack{display:flex;align-items:center;margin-left:auto;padding-left:6px}
.${v.c}-p{position:relative;margin-left:-10px;transition:transform ${DR(v)} ${EZ(v)}}
.${v.c}-p:hover{transform:translateY(-4px);z-index:20}
.${v.c}-av{width:34px;height:34px;border-radius:50%;display:grid;place-items:center;font-size:10.5px;font-weight:700;border:2px solid var(--cs-bg);box-shadow:0 2px 6px rgba(23,25,31,.16)}
.${v.c}-tip{position:absolute;left:50%;bottom:calc(100% + 9px);transform:translate(-50%,4px);white-space:nowrap;
  background:#17191f;color:#fffdf6;font-size:10px;line-height:1.5;padding:5px 9px;border-radius:7px;pointer-events:none;
  opacity:0;transition:opacity .16s,transform .16s ${EZ(v)};box-shadow:0 8px 20px -8px rgba(0,0,0,.5)}
.${v.c}-tip b{font-size:10.5px;font-weight:700}
.${v.c}-tip::after{content:"";position:absolute;left:50%;top:100%;width:0;height:0;transform:translateX(-50%);
  border:5px solid transparent;border-top-color:#17191f}
.${v.c}-p:hover .${v.c}-tip{opacity:1;transform:translate(-50%,0)}
.${v.c}-more{margin-left:6px;font-size:10.5px;font-weight:700;color:var(--accent);background:var(--accent-soft);padding:5px 9px;border-radius:999px;border:2px solid var(--cs-bg)}`,
  tw: (v) => `<div class="flex w-full max-w-[430px] flex-wrap items-center gap-4 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-5 py-4 shadow-sm">
  <span class="text-[11.5px] font-semibold text-[#6b6355]">Loved by 2,400+ teams</span>
  <div class="ml-auto flex items-center">
    <span class="-ml-2.5 grid h-[34px] w-[34px] place-items-center rounded-full border-2 border-[#fffdf6] bg-[#1d4ed8] text-[10.5px] font-bold text-white">AR</span>
    <span class="-ml-2.5 grid h-[34px] w-[34px] place-items-center rounded-full border-2 border-[#fffdf6] bg-[#1d4ed8] text-[10.5px] font-bold text-white">TS</span>
    <span class="-ml-2.5 grid h-[34px] w-[34px] place-items-center rounded-full border-2 border-[#fffdf6] bg-[#1d4ed8] text-[10.5px] font-bold text-white">ML</span>
    <span class="ml-1.5 rounded-full bg-[#e6ebfb] px-2.5 py-1 text-[10.5px] font-bold text-[#173f9e]">+2.4k</span>
  </div>
</div>`
});

/* 6 — before / after case study */
F({
  cat: "Customer Designs", slug: "cs-beforeafter", name: "Before / after result card", seed: 86,
  note: "The same screen, before and after — a slider wipes between the two and the result figure stays put.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-head"><b>Northwind · booking flow</b><span>9 weeks</span></div>
  <div class="${v.c}-stage">
    <div class="${v.c}-after"><i></i><span>After</span><em>8.4%</em></div>
    <div class="${v.c}-before"><i></i><span>Before</span><em>2.1%</em></div>
    <input class="${v.c}-range" type="range" min="0" max="100" value="52" aria-label="Compare before and after">
  </div>
  <div class="${v.c}-foot"><span>Conversion</span><b>+300%</b></div>
</article>`,
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v)}padding:14px 14px 12px}
.${v.c}-head{display:flex;align-items:baseline;justify-content:space-between;gap:8px;margin-bottom:10px;padding:0 3px}
.${v.c}-head b{font-size:12px;font-weight:700;letter-spacing:-.01em}
.${v.c}-head span{font-size:9.5px;letter-spacing:.07em;text-transform:uppercase;color:var(--cs-mut)}
.${v.c}-stage{position:relative;height:118px;border-radius:${v.sh === "sharp" ? "4px" : "10px"};overflow:hidden;--p:52%}
.${v.c}-after,.${v.c}-before{position:absolute;inset:0;display:grid;place-items:center}
.${v.c}-after{background:linear-gradient(140deg,var(--accent),var(--accent-dark));color:var(--accent-ink)}
.${v.c}-before{background:repeating-linear-gradient(45deg,#efe3c6 0 8px,#e7dab6 8px 16px);color:#6b6355;clip-path:inset(0 calc(100% - var(--p)) 0 0)}
.${v.c}-stage i{position:absolute;left:12px;right:12px;top:16px;height:34px;border-radius:6px;background:rgba(255,255,255,.22)}
.${v.c}-before i{background:rgba(23,25,31,.10)}
.${v.c}-stage span{position:absolute;left:12px;bottom:10px;font-size:9px;letter-spacing:.1em;text-transform:uppercase;opacity:.85}
.${v.c}-stage em{position:absolute;right:12px;bottom:6px;font-style:normal;font-size:22px;font-weight:800;letter-spacing:-.03em}
.${v.c}-range{position:absolute;left:0;right:0;bottom:0;width:100%;margin:0;height:22px;-webkit-appearance:none;appearance:none;background:transparent;cursor:ew-resize}
.${v.c}-range::-webkit-slider-thumb{-webkit-appearance:none;width:3px;height:118px;background:#fffdf6;border:0;box-shadow:0 0 0 1px rgba(23,25,31,.25);cursor:ew-resize;margin-top:0}
.${v.c}-range::-moz-range-thumb{width:3px;height:118px;background:#fffdf6;border:0;box-shadow:0 0 0 1px rgba(23,25,31,.25)}
.${v.c}-foot{display:flex;align-items:baseline;justify-content:space-between;padding:10px 3px 0}
.${v.c}-foot span{font-size:10px;letter-spacing:.08em;text-transform:uppercase;color:var(--cs-mut)}
.${v.c}-foot b{font-size:15px;font-weight:800;letter-spacing:-.02em;color:var(--accent)}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), stage = box.querySelector(".${v.c}-stage"), rng = box.querySelector(".${v.c}-range");
function set(){ stage.style.setProperty("--p", rng.value + "%"); }
rng.addEventListener("input", set); set();`,
  tw: (v) => `<article class="w-full max-w-[360px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-3.5 shadow-sm">
  <div class="mb-2.5 flex items-baseline justify-between px-1"><b class="text-xs font-bold">Northwind · booking flow</b><span class="text-[9.5px] uppercase tracking-[0.07em] text-[#6b6355]">9 weeks</span></div>
  <div class="relative h-[118px] overflow-hidden rounded-[10px] bg-[linear-gradient(140deg,#1d4ed8,#173f9e)]"><span class="absolute left-3 top-4 h-[34px] w-[calc(100%-24px)] rounded-md bg-white/20"></span><span class="absolute bottom-2 left-3 text-[9px] uppercase tracking-[0.1em] text-white/85">After</span><em class="absolute bottom-1.5 right-3 text-[22px] font-extrabold not-italic tracking-[-0.03em] text-white">8.4%</em></div>
  <div class="flex items-baseline justify-between px-1 pt-2.5"><span class="text-[10px] uppercase tracking-[0.08em] text-[#6b6355]">Conversion</span><b class="text-[15px] font-extrabold tracking-[-0.02em] text-[#1d4ed8]">+300%</b></div>
</article>`
});

/* 7 — client logo marquee */
F({
  cat: "Customer Designs", slug: "cs-logos", name: "Client logo marquee", seed: 87,
  note: "A quiet band of client wordmarks drifting sideways, pausing when you point at them.",
  html: (v) => {
    var names = ["NORTHWIND", "Kite&nbsp;&amp;&nbsp;Co", "MERIDIAN", "Halcyon", "Fieldnote", "ATLAS·9"];
    var row = names.map(function (n) { return `<span>${n}</span>`; }).join("");
    return `<div class="${v.c}">
  <span class="${v.c}-label">Trusted by product teams at</span>
  <div class="${v.c}-win"><div class="${v.c}-row">${row}${row}</div></div>
</div>`;
  },
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v, "430px")}padding:16px 0 14px}
.${v.c}-label{display:block;text-align:center;font-size:9.5px;letter-spacing:.16em;text-transform:uppercase;color:var(--cs-mut);margin-bottom:12px}
.${v.c}-win{overflow:hidden;mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000 12%,#000 88%,transparent)}
.${v.c}-row{display:flex;width:max-content;align-items:center;gap:34px;animation:${v.c}-slide ${v.mo === "swift" ? "14s" : v.mo === "spring" ? "26s" : "20s"} linear infinite}
.${v.c}:hover .${v.c}-row{animation-play-state:paused}
.${v.c}-row span{font-size:${v.sz === "lg" ? "15px" : "13px"};font-weight:800;letter-spacing:.04em;color:var(--cs-ink);opacity:.52;white-space:nowrap;transition:opacity ${DR(v)}}
.${v.c}-row span:hover{opacity:1;color:var(--accent)}
@keyframes ${v.c}-slide{from{transform:translateX(0)}to{transform:translateX(-50%)}}
@media (prefers-reduced-motion:reduce){.${v.c}-row{animation:none}}`,
  tw: (v) => `<div class="w-full max-w-[430px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] py-4 shadow-sm">
  <span class="mb-3 block text-center text-[9.5px] uppercase tracking-[0.16em] text-[#6b6355]">Trusted by product teams at</span>
  <div class="flex justify-center gap-8 overflow-hidden px-4 text-[13px] font-extrabold tracking-[0.04em] text-[#17191f]/50"><span>NORTHWIND</span><span>MERIDIAN</span><span>Halcyon</span></div>
</div>`
});

/* 8 — trust badge strip */
F({
  cat: "Customer Designs", slug: "cs-trust", name: "Trust badge strip", seed: 88,
  note: "Three reassurance badges — secure payment, no-questions refund, verified reviews — in one slim row.",
  html: (v) => `<div class="${v.c}">
  ${[["M12 2l8 4v6c0 5-3.5 8-8 10-4.5-2-8-5-8-10V6l8-4z", "Secure checkout", "256-bit TLS"],
     ["M4 12l5 5L20 6", "30-day refund", "No questions"],
     ["M12 3l2.9 6.1 6.6.9-4.8 4.6 1.2 6.6L12 18l-6 3.2 1.2-6.6L2.4 10l6.6-.9L12 3z", "4.9 verified", "1,284 reviews"]]
    .map(function (b) {
      return `<div class="${v.c}-b"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${b[0]}"/></svg><div><b>${b[1]}</b><span>${b[2]}</span></div></div>`;
    }).join("")}
</div>`,
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v, "460px")}display:grid;grid-template-columns:repeat(3,1fr);gap:4px;padding:14px 10px}
.${v.c}-b{display:flex;align-items:center;gap:8px;padding:4px 8px;border-left:1px solid var(--cs-line)}
.${v.c}-b:first-child{border-left:0}
.${v.c}-b svg{width:19px;height:19px;flex:none;fill:none;stroke:var(--accent);stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.${v.c}-b b{display:block;font-size:10.5px;font-weight:700;letter-spacing:-.01em;white-space:nowrap}
.${v.c}-b span{font-size:9px;color:var(--cs-mut);letter-spacing:.02em;white-space:nowrap}`,
  tw: (v) => `<div class="grid w-full max-w-[460px] grid-cols-3 gap-1 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-2.5 py-3.5 shadow-sm">
  <div class="flex items-center gap-2 border-l border-[#e8dcc3] px-2 first:border-l-0"><span class="text-[15px] text-[#1d4ed8]">⛨</span><div><b class="block text-[10.5px] font-bold">Secure checkout</b><span class="text-[9px] text-[#6b6355]">256-bit TLS</span></div></div>
  <div class="flex items-center gap-2 border-l border-[#e8dcc3] px-2"><span class="text-[15px] text-[#1d4ed8]">✓</span><div><b class="block text-[10.5px] font-bold">30-day refund</b><span class="text-[9px] text-[#6b6355]">No questions</span></div></div>
  <div class="flex items-center gap-2 border-l border-[#e8dcc3] px-2"><span class="text-[15px] text-[#1d4ed8]">★</span><div><b class="block text-[10.5px] font-bold">4.9 verified</b><span class="text-[9px] text-[#6b6355]">1,284 reviews</span></div></div>
</div>`
});

/* 9 — bento customer grid */
F({
  cat: "Customer Designs", slug: "cs-bento", name: "Bento proof grid", seed: 89,
  note: "One big quote tile beside a stat tile and a logo tile — proof arranged as a bento, not a list.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-big">${csStars()}<blockquote>“Our support queue dropped by half in the first month. Half.”</blockquote>
    <div class="${v.c}-by">${csAv("RM", v.c + "-av")}<div><b>Rosa Mendes</b><span>Support lead · Fieldnote</span></div></div></div>
  <div class="${v.c}-stat"><b>−52%</b><span>tickets in month one</span></div>
  <div class="${v.c}-logo"><span>FIELDNOTE</span><i>since 2019</i></div>
</div>`,
  css: (v) => `.${v.c}{${csSurface(v)}display:grid;grid-template-columns:1.5fr 1fr;grid-template-rows:1fr auto;gap:10px;width:100%;max-width:430px;padding:10px;background:var(--cs-bg);border:var(--cs-bd);border-radius:${R(v)};box-shadow:var(--cs-sh);font-family:"Inter",system-ui,sans-serif;color:var(--cs-ink)}
.${v.c}-big{grid-row:1 / span 2;background:var(--cs-bg);border:1px solid var(--cs-line);border-radius:calc(${R(v)} - 4px);padding:16px;display:flex;flex-direction:column;justify-content:space-between;gap:12px}
.${v.c}-big blockquote{margin:0;font-size:14px;line-height:1.5;font-weight:600;letter-spacing:-.01em}
.${v.c}-by{display:flex;align-items:center;gap:8px}
.${v.c}-av{width:28px;height:28px;border-radius:50%;display:grid;place-items:center;font-size:10px;font-weight:700;flex:none}
.${v.c}-by b{display:block;font-size:11px}
.${v.c}-by span{font-size:9.5px;color:var(--cs-mut)}
.${v.c}-stat{background:var(--accent);color:var(--accent-ink);border-radius:calc(${R(v)} - 4px);padding:14px 12px;display:flex;flex-direction:column;justify-content:center}
.${v.c}-stat b{font-size:24px;font-weight:800;letter-spacing:-.04em;line-height:1}
.${v.c}-stat span{margin-top:4px;font-size:9.5px;letter-spacing:.05em;text-transform:uppercase;opacity:.82}
.${v.c}-logo{background:var(--accent-soft);border-radius:calc(${R(v)} - 4px);padding:12px;display:flex;flex-direction:column;justify-content:center;gap:2px}
.${v.c}-logo span{font-size:11.5px;font-weight:800;letter-spacing:.1em;color:var(--accent-dark)}
.${v.c}-logo i{font-style:normal;font-size:8.5px;letter-spacing:.1em;text-transform:uppercase;color:var(--cs-mut)}`,
  tw: (v) => `<div class="grid w-full max-w-[430px] grid-cols-[1.5fr_1fr] grid-rows-[1fr_auto] gap-2.5 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-2.5 shadow-sm">
  <div class="col-span-1 row-span-2 flex flex-col justify-between gap-3 rounded-xl border border-[#e8dcc3] bg-[#fffdf6] p-4">
    <span class="text-xs tracking-widest text-[#1d4ed8]">★★★★★</span>
    <blockquote class="m-0 text-sm font-semibold leading-snug">“Our support queue dropped by half in the first month. Half.”</blockquote>
    <div class="flex items-center gap-2"><span class="grid h-7 w-7 place-items-center rounded-full bg-[#1d4ed8] text-[10px] font-bold text-white">RM</span><div><b class="block text-[11px]">Rosa Mendes</b><span class="text-[9.5px] text-[#6b6355]">Support lead · Fieldnote</span></div></div>
  </div>
  <div class="rounded-xl bg-[#1d4ed8] px-3 py-3.5 text-white"><b class="block text-2xl font-extrabold leading-none tracking-[-0.04em]">−52%</b><span class="mt-1 block text-[9.5px] uppercase tracking-[0.05em] opacity-80">tickets in month one</span></div>
  <div class="rounded-xl bg-[#e6ebfb] px-3 py-3"><span class="block text-[11.5px] font-extrabold tracking-[0.1em] text-[#173f9e]">FIELDNOTE</span><i class="text-[8.5px] uppercase not-italic tracking-[0.1em] text-[#6b6355]">since 2019</i></div>
</div>`
});

/* 10 — review wall */
F({
  cat: "Customer Designs", slug: "cs-wall", name: "Review wall", seed: 90,
  note: "Three short reviews staggered into a wall, each with its own stars and handle — volume as proof.",
  html: (v) => {
    var rows = [
      ["“Switched in a day. No regrets.”", "Priya S.", "2 days ago"],
      ["“The only tool my team actually opens.”", "Marcus L.", "1 week ago"],
      ["“Support answered in four minutes. Four.”", "Hana K.", "3 weeks ago"]
    ];
    return `<div class="${v.c}">${rows.map(function (r, i) {
      return `<article class="${v.c}-n" style="transform:translateY(${i === 1 ? 14 : 0}px)">${csStars()}<p>${r[0]}</p><footer><b>${r[1]}</b><span>${r[2]}</span></footer></article>`;
    }).join("")}</div>`;
  },
  css: (v) => `.${v.c}{display:grid;grid-template-columns:repeat(3,1fr);gap:9px;width:100%;max-width:460px;align-items:start;font-family:"Inter",system-ui,sans-serif}
.${v.c}-n{background:#fffdf6;border:1px solid ${CS_LINE};border-radius:${R(v)};padding:12px 13px;box-shadow:0 2px 8px rgba(23,25,31,.06);color:#17191f}
.${v.c}-n p{margin:7px 0 10px;font-size:11.5px;line-height:1.5;color:#17191f}
.${v.c}-n footer{display:flex;flex-direction:column;gap:1px;padding-top:8px;border-top:1px solid #efe3c6}
.${v.c}-n b{font-size:10px;font-weight:700}
.${v.c}-n span{font-size:9px;color:${CS_MUT}}`,
  tw: (v) => `<div class="grid w-full max-w-[460px] grid-cols-3 items-start gap-2">
  <article class="rounded-xl border border-[#e8dcc3] bg-white p-3 shadow-sm"><span class="text-[10px] tracking-widest text-[#1d4ed8]">★★★★★</span><p class="mb-2.5 mt-1.5 text-[11.5px] leading-snug">“Switched in a day. No regrets.”</p><footer class="border-t border-[#efe3c6] pt-2"><b class="block text-[10px]">Priya S.</b><span class="text-[9px] text-[#6b6355]">2 days ago</span></footer></article>
  <article class="translate-y-3.5 rounded-xl border border-[#e8dcc3] bg-white p-3 shadow-sm"><span class="text-[10px] tracking-widest text-[#1d4ed8]">★★★★★</span><p class="mb-2.5 mt-1.5 text-[11.5px] leading-snug">“The only tool my team actually opens.”</p><footer class="border-t border-[#efe3c6] pt-2"><b class="block text-[10px]">Marcus L.</b><span class="text-[9px] text-[#6b6355]">1 week ago</span></footer></article>
  <article class="rounded-xl border border-[#e8dcc3] bg-white p-3 shadow-sm"><span class="text-[10px] tracking-widest text-[#1d4ed8]">★★★★★</span><p class="mb-2.5 mt-1.5 text-[11.5px] leading-snug">“Support answered in four minutes. Four.”</p><footer class="border-t border-[#efe3c6] pt-2"><b class="block text-[10px]">Hana K.</b><span class="text-[9px] text-[#6b6355]">3 weeks ago</span></footer></article>
</div>`
});

/* 11 — NPS panel */
F({
  cat: "Customer Designs", slug: "cs-nps", name: "NPS score panel", seed: 91,
  note: "A net promoter score with a −100 to 100 scale, a needle at the live score, and the three voter bands.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-top"><div><b>72</b><span>Net promoter score</span></div><em>+11 vs Q3</em></div>
  <div class="${v.c}-scale"><span>−100</span><div class="${v.c}-track"><i style="left:86%"></i></div><span>100</span></div>
  ${[["Promoters", "78%", "78"], ["Passives", "16%", "16"], ["Detractors", "6%", "6"]].map(function (r) {
    return `<div class="${v.c}-bar"><span>${r[0]}</span><div><i style="width:${r[2]}%"></i></div><b>${r[1]}</b></div>`;
  }).join("")}
</div>`,
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v, "380px")}padding:16px 18px}
.${v.c}-top{display:flex;align-items:flex-start;justify-content:space-between;gap:10px}
.${v.c}-top b{display:block;font-size:34px;line-height:1;font-weight:800;letter-spacing:-.04em;color:var(--accent)}
.${v.c}-top span{display:block;margin-top:4px;font-size:9.5px;letter-spacing:.08em;text-transform:uppercase;color:var(--cs-mut)}
.${v.c}-top em{font-style:normal;font-size:10px;font-weight:700;color:var(--accent);background:var(--accent-soft);padding:3px 7px;border-radius:5px;white-space:nowrap}
.${v.c}-scale{display:flex;align-items:center;gap:7px;margin:12px 0 14px}
.${v.c}-scale span{font-size:8.5px;font-family:var(--mono,ui-monospace);color:var(--cs-mut)}
.${v.c}-track{position:relative;flex:1;height:5px;border-radius:3px;background:linear-gradient(90deg,#e7dab6,#d5c69e 40%,var(--accent))}
.${v.c}-track i{position:absolute;top:50%;width:3px;height:15px;border-radius:2px;background:var(--cs-ink);transform:translate(-50%,-50%);box-shadow:0 0 0 2px var(--cs-bg)}
.${v.c}-bar{display:grid;grid-template-columns:74px 1fr 34px;align-items:center;gap:9px;margin-top:7px}
.${v.c}-bar span{font-size:10px;color:var(--cs-mut)}
.${v.c}-bar div{height:6px;border-radius:3px;background:var(--cs-line);overflow:hidden}
.${v.c}-bar i{display:block;height:100%;border-radius:3px;background:var(--accent)}
.${v.c}-bar:nth-child(4) i{opacity:.55}.${v.c}-bar:nth-child(5) i{opacity:.28}
.${v.c}-bar b{font-family:var(--mono,ui-monospace);font-size:9.5px;font-weight:500;text-align:right;color:var(--cs-ink)}`,
  tw: (v) => `<div class="w-full max-w-[380px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-[18px] py-4 shadow-sm">
  <div class="flex items-start justify-between gap-2.5"><div><b class="block text-[34px] font-extrabold leading-none tracking-[-0.04em] text-[#1d4ed8]">72</b><span class="mt-1 block text-[9.5px] uppercase tracking-[0.08em] text-[#6b6355]">Net promoter score</span></div><em class="rounded bg-[#e6ebfb] px-2 py-1 text-[10px] font-bold not-italic text-[#173f9e]">+11 vs Q3</em></div>
  <div class="my-3.5 flex items-center gap-2"><span class="font-mono text-[8.5px] text-[#6b6355]">−100</span><div class="h-1 flex-1 rounded-full bg-[linear-gradient(90deg,#e7dab6,#d5c69e_40%,#1d4ed8)]"></div><span class="font-mono text-[8.5px] text-[#6b6355]">100</span></div>
  <div class="grid grid-cols-[64px_1fr_30px] items-center gap-2"><span class="text-[10px] text-[#6b6355]">Promoters</span><div class="h-1.5 rounded-full bg-[#e8dcc3]"><div class="h-full w-[78%] rounded-full bg-[#1d4ed8]"></div></div><b class="text-right font-mono text-[9.5px] font-normal">78%</b></div>
</div>`
});

/* 12 — customer spotlight */
F({
  cat: "Customer Designs", slug: "cs-spotlight", name: "Customer spotlight", seed: 92,
  note: "A big pull quote over a photo block, with the result figure as a chip and the company line beneath.",
  html: (v) => `<article class="${v.c}">
  <div class="${v.c}-photo"><span>“</span><i>MW</i></div>
  <div class="${v.c}-body">
    <blockquote>They rebuilt the thing we were scared of in three weeks, and it has not fallen over since.</blockquote>
    <div class="${v.c}-row"><div><b>Marta Weiss</b><span>CTO · Meridian Freight</span></div><em>+38% faster</em></div>
  </div>
</article>`,
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v, "360px")}display:grid;grid-template-columns:104px 1fr}
.${v.c}-photo{position:relative;background:radial-gradient(circle at 30% 20%,var(--accent-glow),transparent 62%),linear-gradient(160deg,var(--accent),var(--accent-dark));display:grid;place-items:center;color:var(--accent-ink);overflow:hidden}
.${v.c}-photo i{font-style:normal;font-size:22px;font-weight:800;letter-spacing:.02em;opacity:.92}
.${v.c}-photo span{position:absolute;left:8px;top:2px;font-family:Georgia,serif;font-size:60px;line-height:1;opacity:.3}
.${v.c}-body{padding:15px 16px}
.${v.c}-body blockquote{margin:0 0 12px;font-size:13.5px;line-height:1.5;font-weight:600;letter-spacing:-.01em;color:var(--cs-ink)}
.${v.c}-row{display:flex;align-items:center;justify-content:space-between;gap:8px;padding-top:10px;border-top:1px solid var(--cs-line)}
.${v.c}-row b{display:block;font-size:11px}
.${v.c}-row span{font-size:9.5px;color:var(--cs-mut)}
.${v.c}-row em{font-style:normal;font-size:9.5px;font-weight:700;color:var(--accent);background:var(--accent-soft);padding:3px 7px;border-radius:5px;white-space:nowrap}`,
  tw: (v) => `<article class="grid w-full max-w-[360px] grid-cols-[104px_1fr] overflow-hidden rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] shadow-sm">
  <div class="relative grid place-items-center bg-[linear-gradient(160deg,#1d4ed8,#173f9e)] text-white"><i class="text-[22px] font-extrabold not-italic">MW</i><span class="absolute left-2 top-0.5 font-serif text-[60px] leading-none opacity-30">“</span></div>
  <div class="px-4 py-3.5">
    <blockquote class="mb-3 text-[13.5px] font-semibold leading-snug tracking-[-0.01em]">They rebuilt the thing we were scared of in three weeks, and it has not fallen over since.</blockquote>
    <div class="flex items-center justify-between gap-2 border-t border-[#e8dcc3] pt-2.5"><div><b class="block text-[11px]">Marta Weiss</b><span class="text-[9.5px] text-[#6b6355]">CTO · Meridian Freight</span></div><em class="rounded bg-[#e6ebfb] px-1.5 py-0.5 text-[9.5px] font-bold not-italic text-[#173f9e]">+38% faster</em></div>
  </div>
</article>`
});

/* 13 — testimonial carousel */
F({
  cat: "Customer Designs", slug: "cs-carousel", name: "Testimonial carousel", seed: 93,
  note: "Three reviews in one card, stepped through by arrows and dots, with the author line updating.",
  html: (v) => {
    var slides = [["Ana Ruiz", "Founder · Halcyon", "We stopped losing enquiries the week we set it up."],
      ["Tim Okoro", "Ops · Atlas 9", "Every handover is in one place now, not five inboxes."],
      ["Leah Park", "PM · Kite & Co", "The team actually uses it. That is the whole review."]];
    return `<article class="${v.c}">
  <div class="${v.c}-slides">${slides.map(function (s, i) {
    return `<div class="${v.c}-s${i === 0 ? " on" : ""}">${csStars()}<blockquote>“${s[2]}”</blockquote><b>${s[0]}</b><span>${s[1]}</span></div>`;
  }).join("")}</div>
  <div class="${v.c}-nav"><button type="button" data-d="-1" aria-label="Previous review">‹</button><div class="${v.c}-dots">${slides.map(function (_, i) { return `<i class="${i === 0 ? "on" : ""}" data-i="${i}"></i>`; }).join("")}</div><button type="button" data-d="1" aria-label="Next review">›</button></div>
</article>`;
  },
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v, "360px")}padding:16px 18px 12px}
.${v.c}-slides{position:relative;min-height:124px}
.${v.c}-s{position:absolute;inset:0;opacity:0;transform:translateX(10px);transition:opacity ${DR(v)},transform ${DR(v)} ${EZ(v)};pointer-events:none}
.${v.c}-s.on{opacity:1;transform:none;pointer-events:auto;position:relative}
.${v.c}-s blockquote{margin:8px 0 10px;font-size:13.5px;line-height:1.55;color:var(--cs-ink)}
.${v.c}-s b{display:block;font-size:11.5px}
.${v.c}-s span{font-size:9.5px;color:var(--cs-mut)}
.${v.c}-nav{display:flex;align-items:center;justify-content:space-between;margin-top:10px;padding-top:9px;border-top:1px solid var(--cs-line)}
.${v.c}-nav button{width:26px;height:26px;border-radius:50%;border:1px solid var(--cs-line);background:transparent;color:var(--cs-ink);font-size:14px;line-height:1;display:grid;place-items:center;cursor:pointer;transition:all .15s}
.${v.c}-nav button:hover{background:var(--accent);border-color:var(--accent);color:var(--accent-ink)}
.${v.c}-dots{display:flex;gap:5px}
.${v.c}-dots i{width:6px;height:6px;border-radius:50%;background:var(--cs-line);cursor:pointer;transition:all .18s}
.${v.c}-dots i.on{background:var(--accent);width:16px;border-radius:3px}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var slides = box.querySelectorAll(".${v.c}-s"), dots = box.querySelectorAll(".${v.c}-dots i"), cur = 0;
function go(n){
  cur = (n + slides.length) % slides.length;
  slides.forEach(function(s, i){ s.classList.toggle("on", i === cur); });
  dots.forEach(function(d, i){ d.classList.toggle("on", i === cur); });
}
box.querySelectorAll(".${v.c}-nav button").forEach(function(b){
  b.addEventListener("click", function(){ go(cur + Number(b.dataset.d)); });
});
dots.forEach(function(d){ d.addEventListener("click", function(){ go(Number(d.dataset.i)); }); });`,
  tw: (v) => `<article class="w-full max-w-[360px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-[18px] py-4 shadow-sm">
  <span class="text-xs tracking-widest text-[#1d4ed8]">★★★★★</span>
  <blockquote class="mb-2.5 mt-2 text-[13.5px] leading-relaxed">“We stopped losing enquiries the week we set it up.”</blockquote>
  <b class="block text-[11.5px]">Ana Ruiz</b><span class="text-[9.5px] text-[#6b6355]">Founder · Halcyon</span>
  <div class="mt-2.5 flex items-center justify-between border-t border-[#e8dcc3] pt-2"><button class="h-6 w-6 rounded-full border border-[#e8dcc3]">‹</button><span class="text-[9px] tracking-[0.2em] text-[#1d4ed8]">●○○</span><button class="h-6 w-6 rounded-full border border-[#e8dcc3]">›</button></div>
</article>`
});

/* 14 — live purchase ticker */
F({
  cat: "Customer Designs", slug: "cs-ticker", name: "Live proof ticker", seed: 94,
  note: "A quiet notification that rotates recent purchases — customer, city and how long ago, fading between.",
  html: (v) => {
    var rows = [["Priya", "Pune", "the Team plan", "2 min ago"], ["Tomas", "Lisbon", "the Studio plan", "6 min ago"], ["Ife", "Lagos", "the Starter plan", "11 min ago"]];
    return `<div class="${v.c}">
  <span class="${v.c}-dot" aria-hidden="true"></span>
  <div class="${v.c}-body">${rows.map(function (r, i) {
    return `<p class="${i === 0 ? "on" : ""}"><b>${r[0]}</b> in ${r[1]} just bought ${r[2]} <em>· ${r[3]}</em></p>`;
  }).join("")}</div>
  <span class="${v.c}-live">LIVE</span>
</div>`;
  },
  css: (v) => `.${v.c}{${csSurface(v)}${csCard(v, "400px")}display:flex;align-items:center;gap:11px;padding:12px 14px}
.${v.c}-dot{width:8px;height:8px;border-radius:50%;background:var(--accent);flex:none;box-shadow:0 0 0 0 var(--accent-glow);animation:${v.c}-pulse 2s ${EZ(v)} infinite}
@keyframes ${v.c}-pulse{0%{box-shadow:0 0 0 0 var(--accent-glow)}70%{box-shadow:0 0 0 8px transparent}100%{box-shadow:0 0 0 0 transparent}}
.${v.c}-body{position:relative;flex:1;min-width:0;height:34px}
.${v.c}-body p{position:absolute;inset:0;margin:0;display:flex;align-items:center;font-size:11.5px;line-height:1.35;color:var(--cs-mut);
  opacity:0;transform:translateY(6px);transition:opacity .4s,transform .4s ${EZ(v)}}
.${v.c}-body p.on{opacity:1;transform:none}
.${v.c}-body b{color:var(--cs-ink);font-weight:700;margin-right:3px}
.${v.c}-body em{font-style:normal;color:var(--cs-mut);font-size:10px;margin-left:4px;opacity:.8}
.${v.c}-live{font-size:8.5px;font-weight:800;letter-spacing:.12em;color:var(--accent);border:1px solid var(--accent);border-radius:4px;padding:1px 5px;flex:none}
@media (prefers-reduced-motion:reduce){.${v.c}-dot{animation:none}}`,
  wire: (v) => `var box = root.querySelector(".${v.c}"), ps = box.querySelectorAll(".${v.c}-body p"), i = 0;
setInterval(function(){
  if (!box.isConnected) return;
  ps[i].classList.remove("on"); i = (i + 1) % ps.length; ps[i].classList.add("on");
}, 3200);`,
  tw: (v) => `<div class="flex w-full max-w-[400px] items-center gap-3 rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] px-3.5 py-3 shadow-sm">
  <span class="h-2 w-2 flex-none rounded-full bg-[#1d4ed8]"></span>
  <p class="m-0 flex-1 text-[11.5px] text-[#6b6355]"><b class="mr-1 font-bold text-[#17191f]">Priya</b> in Pune just bought the Team plan <em class="ml-1 text-[10px] not-italic opacity-80">· 2 min ago</em></p>
  <span class="rounded border border-[#1d4ed8] px-1.5 py-px text-[8.5px] font-extrabold tracking-[0.12em] text-[#1d4ed8]">LIVE</span>
</div>`
});

/* ====================================================================
   Customer proof, round two — logo grid, case-study metric, review card
   and a quote carousel with working dots.
   ==================================================================== */

F({
  cat: "Customer Designs", slug: "cs-logo-grid", name: "Client logo grid", seed: 261,
  note: "Eight wordmarks in a quiet grid, each greying out until hovered.",
  html: (v) => {
    var names = ["NORTHWIND", "LUMEN", "ATLAS", "FERN", "HALO", "KIN", "MERIDIAN", "ORBIT"];
    var cells = names.map(function (n) { return `<span>${n}</span>`; }).join("");
    return `<div class="${v.c}">
  <span class="${v.c}-k">Trusted by teams at</span>
  <div class="${v.c}-g">${cells}</div>
</div>`;
  },
  css: (v) => `.${v.c}{width:100%;max-width:420px;padding:16px 18px;border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-k{display:block;font-size:8.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:#6b6355;margin-bottom:10px}
.${v.c}-g{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}
.${v.c}-g span{display:grid;place-items:center;height:36px;border:1px solid #f1e7cb;border-radius:8px;
  font-size:8.5px;font-weight:800;letter-spacing:.1em;color:#a2988a;transition:color .2s,border-color .2s,background .2s}
.${v.c}-g span:hover{color:var(--accent-dark);border-color:var(--accent);background:var(--accent-soft)}`,
  tw: (v) => `<div class="relative w-full max-w-[420px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4">
  <span class="mb-2.5 block text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#6b6355]">Trusted by teams at</span>
  <div class="grid grid-cols-4 gap-2 text-center text-[8.5px] font-extrabold tracking-[0.1em] text-[#a2988a]">
    <span class="grid h-9 place-items-center rounded-lg border border-[#f1e7cb]">NORTHWIND</span><span class="grid h-9 place-items-center rounded-lg border border-[#f1e7cb]">LUMEN</span><span class="grid h-9 place-items-center rounded-lg border border-[#f1e7cb]">ATLAS</span><span class="grid h-9 place-items-center rounded-lg border border-[#f1e7cb]">FERN</span>
  </div>
</div>`
});

F({
  cat: "Customer Designs", slug: "cs-case", name: "Case study metric card", seed: 262,
  note: "A before/after metric pair with a delta badge and the customer's own sentence.",
  html: (v) => `<div class="${v.c}">
  <span class="${v.c}-k">Northwind · checkout</span>
  <div class="${v.c}-m"><div><small>before</small><b>2.8%</b></div><i aria-hidden="true">→</i><div><small>after</small><b class="${v.c}-hot">4.6%</b></div><em>+64%</em></div>
  <p>“We moved the payment step above the fold and stopped losing carts.”</p>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:380px;padding:16px 18px;border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-k{display:block;font-size:8.5px;font-weight:800;letter-spacing:.16em;text-transform:uppercase;color:var(--accent)}
.${v.c}-m{display:flex;align-items:flex-end;gap:10px;margin:8px 0 10px}
.${v.c}-m small{display:block;font-size:8px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;color:#a2988a}
.${v.c}-m b{font-size:24px;font-weight:800;letter-spacing:-.04em;color:#17191f;line-height:1.1}
.${v.c}-m i{font-style:normal;color:#a2988a;font-size:13px;padding-bottom:5px}
.${v.c}-hot{color:var(--accent)}
.${v.c}-m em{font-style:normal;margin-left:auto;font-size:10px;font-weight:800;color:var(--accent-dark);
  background:var(--accent-soft);padding:3px 8px;border-radius:999px}
.${v.c} p{margin:0;font-size:10.5px;line-height:1.5;color:#6b6355;border-top:1px solid #f1e7cb;padding-top:9px}`,
  tw: (v) => `<div class="relative w-full max-w-[380px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4">
  <span class="text-[8.5px] font-extrabold uppercase tracking-[0.16em] text-[#1d4ed8]">Northwind · checkout</span>
  <div class="my-2 flex items-end gap-2.5"><div><small class="block text-[8px] font-bold uppercase tracking-[0.14em] text-[#a2988a]">before</small><b class="text-[24px] font-extrabold tracking-[-0.04em]">2.8%</b></div><i class="pb-1 text-[13px] not-italic text-[#a2988a]">→</i><div><small class="block text-[8px] font-bold uppercase tracking-[0.14em] text-[#a2988a]">after</small><b class="text-[24px] font-extrabold tracking-[-0.04em] text-[#1d4ed8]">4.6%</b></div><em class="ml-auto rounded-full bg-[#cfe0ff] px-2 py-1 text-[10px] font-extrabold not-italic text-[#0b1220]">+64%</em></div>
  <p class="m-0 border-t border-[#f1e7cb] pt-2 text-[10.5px] leading-relaxed text-[#6b6355]">“We moved the payment step above the fold and stopped losing carts.”</p>
</div>`
});

F({
  cat: "Customer Designs", slug: "cs-review", name: "Star review card", seed: 263,
  note: "Five stars, the review sentence, and who wrote it.",
  html: (v) => `<div class="${v.c}">
  <div class="${v.c}-s" aria-label="5 out of 5">★★★★★</div>
  <p>The shelf replaced a folder of scattered snippets. The pieces already match each other.</p>
  <div class="${v.c}-u"><span class="mono">PR</span><div><b>Priya Raman</b><small>Verified customer</small></div></div>
</div>`,
  css: (v) => `.${v.c}{width:100%;max-width:360px;padding:16px 18px;border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-s{color:var(--accent);font-size:12px;letter-spacing:.14em}
.${v.c} p{margin:7px 0 12px;font-size:11.5px;line-height:1.55;color:#17191f}
.${v.c}-u{display:flex;align-items:center;gap:8px;border-top:1px solid #f1e7cb;padding-top:10px}
.${v.c}-u .mono{width:24px;height:24px;border-radius:50%;display:grid;place-items:center;background:var(--accent);color:var(--accent-ink);
  font-size:8.5px;font-weight:800;letter-spacing:.06em}
.${v.c}-u b{display:block;font-size:10.5px;font-weight:700;color:#17191f}
.${v.c}-u small{display:block;font-size:9px;color:#6b6355}`,
  tw: (v) => `<div class="relative w-full max-w-[360px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4">
  <div class="text-[12px] tracking-[0.14em] text-[#1d4ed8]">★★★★★</div>
  <p class="mb-3 mt-1.5 text-[11.5px] leading-relaxed">The shelf replaced a folder of scattered snippets. The pieces already match each other.</p>
  <div class="flex items-center gap-2 border-t border-[#f1e7cb] pt-2.5"><span class="grid h-6 w-6 place-items-center rounded-full bg-[#1d4ed8] text-[8.5px] font-extrabold text-[#fffdf6]">PR</span><div><b class="block text-[10.5px]">Priya Raman</b><small class="block text-[9px] text-[#6b6355]">Verified customer</small></div></div>
</div>`
});

F({
  cat: "Customer Designs", slug: "cs-quote-carousel", name: "Quote carousel", seed: 264,
  note: "Three quotes, one panel, dots that actually switch and a counter that follows.",
  html: (v) => {
    var quotes = [
      ["“It paid for itself in a week.”", "Priya · Northwind"],
      ["“The only library my team agreed on.”", "Sam · Atlas"],
      ["“Seven slots, one palette, done.”", "Ada · Lumen"]
    ];
    var slides = quotes.map(function (q, i) {
      return `<figure class="slide${i === 0 ? " is-on" : ""}"><blockquote>${q[0]}</blockquote><figcaption>${q[1]}</figcaption></figure>`;
    }).join("");
    var dots = quotes.map(function (_, i) { return `<button type="button" class="${i === 0 ? "is-on" : ""}" data-i="${i}" aria-label="Quote ${i + 1}"></button>`; }).join("");
    return `<div class="${v.c}">
  <div class="${v.c}-v">${slides}</div>
  <div class="${v.c}-foot"><div class="${v.c}-dots">${dots}</div><span class="${v.c}-n">1 / 3</span></div>
</div>`;
  },
  css: (v) => `.${v.c}{width:100%;max-width:380px;padding:16px 18px;border:1px solid #e8dcc3;background:#fffdf6;border-radius:${R(v)};
  font-family:"Inter",system-ui,sans-serif}
.${v.c}-v{position:relative;min-height:76px}
.${v.c}-v .slide{position:absolute;inset:0;margin:0;opacity:0;transform:translateY(5px);transition:opacity .3s,transform .3s;pointer-events:none}
.${v.c}-v .slide.is-on{opacity:1;transform:none;pointer-events:auto}
.${v.c} blockquote{margin:0 0 8px;font-size:13px;line-height:1.45;font-weight:700;letter-spacing:-.01em;color:#17191f}
.${v.c} figcaption{font-size:9.5px;color:#6b6355}
.${v.c}-foot{display:flex;align-items:center;justify-content:space-between;border-top:1px solid #f1e7cb;padding-top:9px;margin-top:6px}
.${v.c}-dots{display:flex;gap:4px}
.${v.c}-dots button{width:6px;height:6px;padding:0;border:0;border-radius:50%;background:#e0d3b4;cursor:pointer;transition:width .2s,background .2s}
.${v.c}-dots button.is-on{width:16px;border-radius:999px;background:var(--accent)}
.${v.c}-n{font-size:9px;font-weight:700;color:#6b6355;font-variant-numeric:tabular-nums}`,
  wire: (v) => `var box = root.querySelector(".${v.c}");
var slides = box.querySelectorAll(".slide"), dots = box.querySelectorAll(".${v.c}-dots button"), num = box.querySelector(".${v.c}-n");
var i = 0;
function show(k) {
  i = (k + slides.length) % slides.length;
  slides.forEach(function (s, j) { s.classList.toggle("is-on", j === i); });
  dots.forEach(function (d, j) { d.classList.toggle("is-on", j === i); });
  if (num) num.textContent = (i + 1) + " / " + slides.length;
}
dots.forEach(function (d, k) { d.addEventListener("click", function (e) { e.stopPropagation(); show(k); }); });
var timer = window.setInterval(function () { show(i + 1); }, 3200);
box.addEventListener("mouseenter", function () { window.clearInterval(timer); });
box.addEventListener("mouseleave", function () { timer = window.setInterval(function () { show(i + 1); }, 3200); });`,
  tw: (v) => `<div class="relative w-full max-w-[380px] rounded-2xl border border-[#e8dcc3] bg-[#fffdf6] p-4">
  <blockquote class="m-0 mb-2 text-[13px] font-bold leading-snug">“It paid for itself in a week.”</blockquote>
  <figcaption class="text-[9.5px] text-[#6b6355]">Priya · Northwind</figcaption>
  <div class="mt-2 flex items-center justify-between border-t border-[#f1e7cb] pt-2"><div class="flex gap-1"><span class="h-1.5 w-4 rounded-full bg-[#1d4ed8]"></span><span class="h-1.5 w-1.5 rounded-full bg-[#e0d3b4]"></span><span class="h-1.5 w-1.5 rounded-full bg-[#e0d3b4]"></span></div><span class="text-[9px] font-bold text-[#6b6355]">1 / 3</span></div>
</div>`
});
